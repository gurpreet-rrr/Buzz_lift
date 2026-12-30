import {DatabaseSync} from 'node:sqlite'
import {createServer} from 'node:http'
import {createHash,randomBytes,randomUUID,scryptSync,timingSafeEqual} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {createAssistant} from './assistant.mjs'

const file=name=>readFileSync(new URL(name,import.meta.url))
const token=()=>randomBytes(32).toString('hex')
const requireOK=(ok,msg='Check the required fields.',code=400)=>{
 if(!ok)throw Object.assign(new Error(msg),{code})
}
const allow=ok=>requireOK(ok,'Access denied.',403)
const fresh=ok=>requireOK(ok,'This record changed. Reload before trying again.',409)
function field(v,max=3000,min=1){
 requireOK(typeof v==='string'&&v.trim().length>=min&&v.trim().length<=max&&!/[\x00-\x08\x0b-\x1f]/.test(v),'Enter '+min+'–'+max+' characters.')
 return v.trim()
}
function address(v,existing=false){
 const email=field(v,254).toLowerCase()
 requireOK(/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email),'Enter a complete email address.')
 if(!existing){
  const [local,domain]=email.split('@')
  requireOK(local.length<=64&&/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(local)&&
   !local.startsWith('.')&&!local.endsWith('.')&&!local.includes('..')&&
   domain.split('.').every(s=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(s)),
   'Check the email address and domain.')
 }
 return email
}
function day(v){
 requireOK(typeof v==='string'&&/^\d{4}-\d\d-\d\d$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().startsWith(v),'Choose a valid date.')
 return v
}
function id(v){
 requireOK((typeof v==='number'||typeof v==='string')&&/^[1-9]\d*$/.test(v)&&Number.isSafeInteger(Number(v)),'Choose a valid record.')
 return Number(v)
}
function choice(v,list){requireOK(list.includes(v),'Choose an available option.');return v}
const services=['Strategy','Content creation','Social management','Reporting','Paid social','Help me choose']
export function agency(path='buzz.sqlite',assistantOptions={}, {demo=false,previewOrigin}={}){
 const assistant=createAssistant(assistantOptions)
 const cookieName=demo?'buzz_demo':'buzz'
 const db=new DatabaseSync(path)
 db.exec(file('schema.sql').toString())
 const statements=new Map()
 function statement(sql){
  if(!statements.has(sql))statements.set(sql,db.prepare(sql))
  return statements.get(sql)
 }
 const one=(q,...p)=>statement(q).get(...p)
 const all=(q,...p)=>statement(q).all(...p)
 const run=(q,...p)=>statement(q).run(...p).lastInsertRowid
 const sessions=new Map(), limits=new Map()
 function limit(key,count){
  const now=Date.now()
  for(const [k,v] of limits)if(v.until<=now)limits.delete(k)
  if(!limits.has(key))limits.set(key,{until:now+600000,count:0})
  requireOK(++limits.get(key).count<=count,'Too many attempts. Try again in ten minutes.',429)
 }
 function log(actor,org,action,target,recipient=null){
  const event=run('INSERT INTO audit_events(actor,org,action,target) VALUES(?,?,?,?)',actor,org,action,target)
  if(org)run('INSERT INTO notifications(event,user) SELECT ?,user FROM memberships WHERE org=? AND user<>? AND (? IS NULL OR user=?)',event,org,actor,recipient,recipient)
  return event
 }
 function transaction(fn){
  db.exec('BEGIN IMMEDIATE')
  try{
   const result=fn()
   db.exec('COMMIT')
   return result
  }catch(e){db.exec('ROLLBACK');throw e}
 }
 function fileInquiry(body){
  const requestId=body.requestId===undefined?randomUUID():body.requestId
  requireOK(typeof requestId==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(requestId),'Invalid inquiry request ID.')
  return transaction(()=>{
   const previous=one('SELECT reference,payload_digest FROM inquiry_receipts WHERE request_id=?',requestId)
   if(!previous)limit('inquiry',6)
   const fields=[field(body.name,80),address(body.email),field(body.business,100),choice(body.service,services),field(body.message,2000,10)]
   const digest=createHash('sha256').update(JSON.stringify(fields)).digest('hex')
   if(previous){
    requireOK(previous.payload_digest===digest,'This request ID was already used for different inquiry details. Review the form and send again.',409)
    return {code:200,reference:previous.reference}
   }
   const reference='BL-'+randomBytes(9).toString('hex').toUpperCase()
   const lead=run('INSERT INTO inquiries(name,email,business,service,message) VALUES(?,?,?,?,?)',...fields)
   run('INSERT INTO inquiry_receipts(inquiry,request_id,payload_digest,reference) VALUES(?,?,?,?)',lead,requestId,digest,reference)
   run("INSERT INTO lead_history(lead,stage) VALUES(?,'new')",lead)
   log(null,null,'inquiry',lead)
   return {code:201,reference}
  })
 }
 function setup(email,password,admin=false){
  email=address(email,!admin)
  requireOK(password.length>=12&&password.length<=128,'Use 12–128 characters.')
  const salt=token(),hash=salt+':'+scryptSync(password,salt,64).toString('hex')
  transaction(()=>{
   if(admin){
    const count=one('SELECT count(*) n FROM users WHERE admin=1').n
    if(admin==='second-admin')requireOK(count===1,'Exactly one existing admin is required.')
    else requireOK(admin===true&&count===0,'Admin already exists.')
    requireOK(!one('SELECT id FROM users WHERE email=?',email),'Account already exists.')
    run('INSERT INTO users(email,hash,admin) VALUES(?,?,1)',email,hash)
   }else{
    requireOK(one('SELECT u.id FROM users u JOIN memberships m ON m.user=u.id JOIN organizations o ON o.id=m.org WHERE u.email=? AND u.hash IS NULL AND o.closed=0',email),'No pending account with active project access.')
    run('UPDATE users SET hash=? WHERE email=?',hash,email)
   }
   log(null,null,admin==='second-admin'?'second admin activated':'account activated',one('SELECT id FROM users WHERE email=?',email).id)
  })
 }
 const revision=org=>one("SELECT coalesce(max(id),0) rev FROM audit_events WHERE org=? AND action='profile'",org).rev
 function activity(params){
  const project=params.get('project')?id(params.get('project')):null
  const action=params.get('action')?field(params.get('action'),80):null
  const before=params.get('before')?id(params.get('before')):null
  const from=params.get('from')?day(params.get('from')):null
  const through=params.get('through')?day(params.get('through')):null
  requireOK(!from||!through||from<=through,'Choose an end date on or after the start date.')
  const rows=all(`SELECT e.*,p.name project_name,d.previous_day,d.next_day FROM audit_events e
   LEFT JOIN projects p ON p.org=e.org LEFT JOIN task_date_changes d ON d.event=e.id
   WHERE (? IS NULL OR p.id=?) AND (? IS NULL OR e.action=?) AND (? IS NULL OR e.id<?)
   AND (? IS NULL OR e.created>=?) AND (? IS NULL OR e.created<=?)
   ORDER BY e.id DESC LIMIT 41`,
   project,project,action,action,before,before,from,from,through,through?through+' 23:59:59':null)
  const more=rows.length>40
  return {rows:rows.slice(0,40),next:more?rows[39].id:null}
 }
 function snapshot(u){
  const admin=!!u.admin
  const projects=all(`SELECT p.*,o.name business,o.closed,m.role FROM projects p JOIN organizations o ON p.org=o.id LEFT JOIN memberships m ON m.org=o.id AND m.user=? WHERE ? OR (m.user IS NOT NULL AND o.closed=0)`,u.id,u.admin)
  for(const p of projects){
   const staff=admin||p.role==='team'
   p.revision=revision(p.org)
   p.delivery=one('SELECT delivery FROM project_dates WHERE project=?',p.id)?.delivery??null
   p.milestones=all('SELECT id,name,day FROM milestones WHERE project=? ORDER BY day,id',p.id)
   if(admin)p.people=all('SELECT user,role,email,hash IS NOT NULL active FROM memberships JOIN users ON users.id=user WHERE org=?',p.org)
   p.assets=all('SELECT id,name FROM assets WHERE project=?',p.id)
   p.campaigns=all('SELECT * FROM campaigns WHERE project=?',p.id)
   for(const c of p.campaigns){
    if(staff)c.tasks=all('SELECT * FROM tasks WHERE campaign=? AND (? OR owner=?)',c.id,u.admin,u.id)
    c.reports=all('SELECT * FROM reports WHERE campaign=? ORDER BY id DESC',c.id)
    for(const r of c.reports)r.metrics=all('SELECT m.*,i.title FROM report_metrics rm JOIN metrics m ON m.id=rm.metric JOIN versions v ON v.id=m.version JOIN items i ON i.id=v.item WHERE report=?',r.id)
    c.items=all(`SELECT * FROM items WHERE campaign=? AND (? OR (? AND owner=?) OR (? AND status IN ('client','approved','changes','scheduled','failed','published') AND EXISTS(SELECT 1 FROM versions v JOIN approvals a ON a.version=v.id WHERE v.item=items.id AND a.phase='internal' AND a.decision='approve' AND v.id=(SELECT max(id) FROM versions WHERE item=items.id)))) ORDER BY day`,c.id,u.admin,+staff,u.id,+!staff)
    for(const i of c.items){
     i.versions=all("SELECT * FROM versions WHERE item=? AND (? OR id IN(SELECT version FROM approvals WHERE phase='internal' AND decision='approve')) ORDER BY id DESC",i.id,+staff)
     for(const v of i.versions){
      v.comments=all('SELECT * FROM comments WHERE version=?',v.id)
      v.approvals=all('SELECT a.*,r.body reason FROM approvals a LEFT JOIN review_reasons r ON r.approval=a.id WHERE a.version=?',v.id)
      const review=one('SELECT cr.reviewer, cr.due, cr.revision, u.email FROM client_reviews cr JOIN users u ON u.id=cr.reviewer WHERE cr.version=?',v.id)
      if(review)v.review=admin?review:{due:review.due,assignedToYou:review.reviewer===u.id,revision:review.revision}
      v.publications=all('SELECT * FROM publications WHERE version=? ORDER BY id',v.id)
      if(staff){
       v.internalComments=all('SELECT * FROM internal_comments WHERE version=?',v.id)
       v.metrics=all('SELECT * FROM metrics WHERE version=?',v.id)
      }
     }
    }
   }
  }
  const result={user:u,projects,demo,notifications:all(`SELECT e.action,e.created,o.name, t.id task, i.id item
   FROM notifications n
   JOIN audit_events e ON e.id=n.event JOIN organizations o ON o.id=e.org
   JOIN memberships m ON m.org=o.id AND m.user=n.user
   LEFT JOIN tasks t ON e.action IN ('task','assignTask','rescheduleTask') AND t.id=e.target
   LEFT JOIN versions v ON e.action IN ('item','changes','failed','cancelSchedule','clientReview') AND v.id=e.target
   LEFT JOIN items i ON i.id=CASE WHEN e.action='assign' THEN e.target ELSE v.item END
   LEFT JOIN campaigns nc ON nc.id=coalesce(t.campaign,i.campaign)
   LEFT JOIN projects np ON np.id=nc.project AND np.org=e.org
   WHERE n.user=? AND o.closed=0 AND (
    e.action IN ('profile','asset','campaign','report','approve','schedule','published')
    OR (m.role='reviewer' AND np.id IS NOT NULL AND e.action='clientReview' AND i.status='client'
      AND v.id=(SELECT max(id) FROM versions WHERE item=i.id)
      AND EXISTS(SELECT 1 FROM client_reviews cr WHERE cr.version=v.id AND cr.reviewer=n.user))
    OR (m.role='team' AND np.id IS NOT NULL AND coalesce(t.owner,i.owner)=n.user)
   )
   ORDER BY n.id DESC LIMIT 30`,u.id)}
  if(admin){
   result.leads=all('SELECT i.*, r.reference FROM inquiries i LEFT JOIN inquiry_receipts r ON r.inquiry=i.id ORDER BY i.id DESC')
   result.leadOwners=all('SELECT id,email FROM users WHERE admin=1 AND hash IS NOT NULL ORDER BY email')
   for(const l of result.leads){
    l.history=all('SELECT stage,created FROM lead_history WHERE lead=? ORDER BY id',l.id)
    l.followups=all('SELECT f.id,f.owner,f.due,f.created,u.email FROM lead_followups f LEFT JOIN users u ON u.id=f.owner WHERE f.lead=? ORDER BY f.id DESC',l.id)
    l.notes=all('SELECT id,body,created FROM lead_notes WHERE lead=? ORDER BY id DESC',l.id)
   }
   const page=activity(new URLSearchParams())
   result.audit=page.rows
   result.auditNext=page.next
   result.auditActions=all('SELECT DISTINCT action FROM audit_events ORDER BY action').map(entry=>entry.action)
  }
  return result
 }
 function change(u,b){
  const a=b.action, me=u.id, admin=!!u.admin
  if(a==='leadFollowup'||a==='leadNote'){
   allow(admin)
   const lead=one('SELECT id,stage FROM inquiries WHERE id=?',id(b.lead))
   fresh(lead&&lead.stage===b.previous)
   if(a==='leadNote'){
    run('INSERT INTO lead_notes(lead,body,actor) VALUES(?,?,?)',lead.id,field(b.body,1500),me)
   }else{
    fresh(!['won','lost'].includes(lead.stage))
    const last=one('SELECT id,owner,due FROM lead_followups WHERE lead=? ORDER BY id DESC LIMIT 1',lead.id)
    fresh(String(last?.id??'')===String(b.revision??''))
    const nextOwner=b.owner?id(b.owner):null
    const due=b.due?day(b.due):null
    if(nextOwner)allow(one('SELECT id FROM users WHERE id=? AND admin=1 AND hash IS NOT NULL',nextOwner))
    requireOK(nextOwner!==(last?.owner??null)||due!==(last?.due??null),'Change the owner or follow-up date.')
    run('INSERT INTO lead_followups(lead,owner,due,actor) VALUES(?,?,?,?)',lead.id,nextOwner,due,me)
   }
   return log(me,null,a,lead.id)
  }
  if(a==='stage'){
   allow(admin)
   const l=one('SELECT * FROM inquiries WHERE id=?',id(b.lead))
   fresh(l&&l.stage===b.previous&&l.stage!=='won')
   const stage=choice(b.stage,['contacted','qualified','lost','won'])
   requireOK(stage!==l.stage,'Choose a different lead stage.')
   let project=null,org=null
   if(stage==='won'){
    requireOK(l.stage==='qualified','Qualify this lead first.')
    org=run('INSERT INTO organizations(name) VALUES(?)',l.business)
    project=run('INSERT INTO projects(org,name) VALUES(?,?)',org,field(b.name,100))
   }
   run('UPDATE inquiries SET stage=?,project=? WHERE id=?',stage,project,l.id)
   run('INSERT INTO lead_history(lead,stage,actor) VALUES(?,?,?)',l.id,stage,me)
   if(stage==='lost'&&b.reason)run('INSERT INTO lead_notes(lead,body,actor) VALUES(?,?,?)',l.id,'Loss reason — '+field(b.reason,500),me)
   return log(me,org,'lead '+stage,l.id)
  }
  const p=one('SELECT p.*,m.role FROM projects p JOIN organizations o ON o.id=p.org LEFT JOIN memberships m ON m.org=p.org AND m.user=? WHERE p.id=? AND o.closed=0',me,id(b.project))
  allow(p&&(admin||p.role))
  const staff=admin||p.role==='team'
  const record=(target,action=a,recipient=null)=>log(me,p.org,action,target,recipient)
  const owner=()=>{const n=id(b.owner);allow(one("SELECT user FROM memberships WHERE org=? AND role='team' AND user=?",p.org,n));return n}
  if(a==='close'){
   allow(admin)
   const unfinished=one(`SELECT
    (SELECT count(*) FROM tasks t JOIN campaigns c ON c.id=t.campaign WHERE c.project=? AND coalesce(t.done,0)=0) openTasks,
    (SELECT count(*) FROM items i JOIN campaigns c ON c.id=i.campaign WHERE c.project=? AND i.status='scheduled') scheduledPosts`,p.id,p.id)
   requireOK(unfinished.openTasks===0&&unfinished.scheduledPosts===0,
    'Finish all open tasks and resolve every scheduled post before archiving.',409)
   run('UPDATE organizations SET closed=1 WHERE id=?',p.org)
   return record(p.id)
  }
  if(a==='member'){
   allow(admin)
   const role=choice(b.role,['team','reviewer','remove']),email=address(b.email,role==='remove')
   if(role!=='remove')run('INSERT OR IGNORE INTO users(email) VALUES(?)',email)
   const person=one('SELECT id FROM users WHERE email=? AND admin=0',email)
   requireOK(person,'Choose a non-admin account.')
   if(role!=='team')requireOK(!one('SELECT 1 FROM campaigns c JOIN items i ON i.campaign=c.id WHERE project=? AND owner=? UNION SELECT 1 FROM campaigns c JOIN tasks t ON t.campaign=c.id WHERE project=? AND owner=?',p.id,person.id,p.id,person.id),'Reassign their posts and tasks first.')
   if(role==='remove'){
    requireOK(one('SELECT 1 FROM memberships WHERE org=? AND user=?',p.org,person.id),'This person is not a project member.')
    run('DELETE FROM memberships WHERE org=? AND user=?',p.org,person.id)
   }
   else run('INSERT OR REPLACE INTO memberships(org,user,role) VALUES(?,?,?)',p.org,person.id,role)
   return record(person.id,'membership '+role)
  }
  if(a==='profile'){
   fresh(([undefined,0,"0"].includes(b.revision)?0:id(b.revision))===revision(p.org))
   run('UPDATE projects SET goals=?,brand=? WHERE id=?',field(b.goals),field(b.brand),p.id)
   return record(p.id)
  }
  if(a==='asset'){
   const name=field(b.name,100)
   requireOK(/^[\w .-]+\.(png|jpg|jpeg)$/i.test(name)&&typeof b.data==='string','Use a PNG or JPEG with a simple filename.')
   const bytes=Buffer.from(b.data,'base64')
   requireOK(bytes.length>16&&bytes.length<=2097152&&bytes.toString('base64')===b.data&&
    (/png$/i.test(name)?bytes.subarray(0,8).toString('hex')==='89504e470d0a1a0a'&&bytes.subarray(-8).toString('hex')==='49454e44ae426082':bytes.subarray(0,3).toString('hex')==='ffd8ff'&&bytes.subarray(-2).toString('hex')==='ffd9'),'Invalid image or over 2 MiB.')
   return record(run('INSERT INTO assets(project,name,bytes,actor) VALUES(?,?,?,?)',p.id,name,bytes,me))
  }
  if(a==='campaign'){
   allow(staff)
   return record(run('INSERT INTO campaigns(project,name,brief) VALUES(?,?,?)',p.id,field(b.name,100),field(b.brief)))
  }
  if(a==='projectDelivery'||a==='milestone'){
   allow(admin)
   if(a==='projectDelivery'){
    const previous=one('SELECT delivery FROM project_dates WHERE project=?',p.id)?.delivery??''
    fresh(b.previous===previous)
    if(b.day)run('INSERT INTO project_dates(project,delivery) VALUES(?,?) ON CONFLICT(project) DO UPDATE SET delivery=excluded.delivery',p.id,day(b.day))
    else run('DELETE FROM project_dates WHERE project=?',p.id)
    return record(p.id)
   }
   return record(run('INSERT INTO milestones(project,name,day) VALUES(?,?,?)',p.id,field(b.name,100),day(b.day)))
  }
  if(a==='bulkAssign'){
   allow(admin)
   const assignee=owner()
   requireOK(Array.isArray(b.entries)&&b.entries.length>=1&&b.entries.length<=30,'Select between 1 and 30 open assignments.')
   const seen=new Set()
   for(const entry of b.entries){
    requireOK(entry&&typeof entry==='object','Check the selected assignments.')
    const key=entry.type+':'+id(entry.id)
    requireOK(!seen.has(key),'Select each assignment once.')
    seen.add(key)
    if(entry.type==='task'){
     const t=one('SELECT t.* FROM tasks t JOIN campaigns c ON c.id=t.campaign WHERE t.id=? AND c.project=?',id(entry.id),p.id)
     allow(t)
     fresh(!t.done&&t.owner===id(entry.owner)&&t.day===entry.day)
     requireOK(t.owner!==assignee,'A selected task already belongs to that owner.')
     run('UPDATE tasks SET owner=? WHERE id=?',assignee,t.id)
     record(t.id,'assignTask',assignee)
    }else{
     requireOK(entry.type==='post','Check the selected assignments.')
     const i=one('SELECT i.*, (SELECT max(id) FROM versions WHERE item=i.id) version FROM items i JOIN campaigns c ON c.id=i.campaign WHERE i.id=? AND c.project=?',id(entry.id),p.id)
     allow(i)
     fresh(i.status!=='published'&&i.status===entry.status&&i.owner===id(entry.owner)&&i.version===id(entry.version))
     requireOK(i.owner!==assignee,'A selected post already belongs to that owner.')
     run('UPDATE items SET owner=? WHERE id=?',assignee,i.id)
     record(i.id,'assign',assignee)
    }
   }
   return
  }
  const c=id(b.campaign)
  allow(one('SELECT id FROM campaigns WHERE id=? AND project=?',c,p.id))
  if(a==='report'){
   allow(admin)
   const r=run('INSERT INTO reports(campaign,summary,actor) VALUES(?,?,?)',c,field(b.summary),me)
   run('INSERT INTO report_metrics SELECT ?,m.id FROM metrics m JOIN versions v ON v.id=m.version JOIN items i ON i.id=v.item WHERE i.campaign=?',r,c)
   return record(r)
  }
  if(a==='task'||a==='item'){
   allow(staff)
   const n=owner()
   allow(admin||n===me)
   const args=[c,field(b.title,100),n,day(b.day)]
   if(a==='task')return record(run('INSERT INTO tasks(campaign,title,owner,day) VALUES(?,?,?,?)',...args),a,n)
   const i=run('INSERT INTO items(campaign,title,owner,day,channel) VALUES(?,?,?,?,?)',...args,field(b.channel,60))
   return version(i,n)
  }
  if(a==='done'||a==='assignTask'||a==='rescheduleTask'){
   const t=one('SELECT * FROM tasks WHERE campaign=? AND id=?',c,id(b.task))
   allow(t&&(admin||(staff&&t.owner===me)))
   if(a==='rescheduleTask'){
    allow(admin)
    fresh(!t.done&&t.day===b.previous)
    const next=day(b.day)
    requireOK(next!==t.day,'Choose a different due date.')
    run('UPDATE tasks SET day=? WHERE id=?',next,t.id)
    const event=record(t.id,a,t.owner)
    run('INSERT INTO task_date_changes(event,previous_day,next_day) VALUES(?,?,?)',event,t.day,next)
    return
   }else if(a==='done'){fresh(!t.done);run('UPDATE tasks SET done=1 WHERE id=?',t.id)}
   else {allow(admin);run('UPDATE tasks SET owner=? WHERE id=?',owner(),t.id)}
   return record(t.id,a,a==='assignTask'?id(b.owner):t.owner)
  }
  const i=one('SELECT * FROM items WHERE campaign=? AND id=?',c,id(b.item))
  allow(i&&(admin||!staff||i.owner===me))
  if(a==='assign'){
   allow(admin)
   const assignee=owner()
   run('UPDATE items SET owner=? WHERE id=?',assignee,i.id)
   return record(i.id,a,assignee)
  }
  const v=one('SELECT max(id) id FROM versions WHERE item=?',i.id).id
  if(!staff)allow(one("SELECT id FROM approvals WHERE version=? AND phase='internal' AND decision='approve'",v))
  fresh(v===id(b.version)&&i.status===b.status)
  if(['scheduled','failed'].includes(i.status)&&!['comment','internalComment'].includes(a)){
   const latest=one('SELECT max(id) id FROM publications WHERE version=?',v)
   fresh(b.publication!==undefined&&id(b.publication)===latest.id)
  }
  const status=s=>run('UPDATE items SET status=? WHERE id=?',s,i.id)
  function version(item,recipient=null){
   const asset=b.asset?id(b.asset):null
   if(asset)allow(one('SELECT id FROM assets WHERE id=? AND project=?',asset,p.id))
   return record(run('INSERT INTO versions(item,body,asset,actor) VALUES(?,?,?,?)',item,field(b.body),asset,me),a,recipient)
  }
  const publication=(state,detail)=>run('INSERT INTO publications(version,actor,state,detail) VALUES(?,?,?,?)',v,me,state,detail)
  if(a==='comment'){
   return record(run('INSERT INTO comments(version,actor,body) VALUES(?,?,?)',v,me,field(b.body)))
  }
  if(a==='internalComment'){
   allow(staff)
   const note=run('INSERT INTO internal_comments(version,actor,body) VALUES(?,?,?)',v,me,field(b.body,1500))
   return log(me,null,a,note)
  }
  if(a==='edit'){
   allow(staff&&i.status!=='published')
   if(i.status==='scheduled')publication('cancelled','Revised')
   status('draft')
   return version(i.id)
  }
  function setClientReview(){
   const reviewer=id(b.reviewer)
   allow(one("SELECT u.id FROM memberships m JOIN users u ON u.id=m.user WHERE m.org=? AND m.role='reviewer' AND m.user=? AND u.hash IS NOT NULL",p.org,reviewer))
   const due=day(b.due)
   const previous=one('SELECT revision FROM client_reviews WHERE version=?',v)?.revision??0
   fresh(String(previous)===String(b.reviewRevision??0))
   run(`INSERT INTO client_reviews(version,reviewer,due) VALUES(?,?,?)
    ON CONFLICT(version) DO UPDATE SET reviewer=excluded.reviewer,due=excluded.due,revision=client_reviews.revision+1`,v,reviewer,due)
   record(v,'clientReview',reviewer)
  }
  if(a==='reviewAssignment'){
   allow(admin&&i.status==='client')
   return setClientReview()
  }
  if(a==='submit'){
   allow(staff&&i.status==='draft')
   status('internal')
  }else if(a==='approve'||a==='changes'){
   allow((admin&&i.status==='internal')||(!staff&&i.status==='client'))
   if(!staff){
    const assignment=one('SELECT reviewer,revision FROM client_reviews WHERE version=?',v)
    if(assignment){
     allow(assignment.reviewer===me)
     fresh(String(assignment.revision)===String(b.reviewRevision??''))
    }
   }
   if(admin&&a==='approve'&&(b.reviewer||b.due))setClientReview()
   const reason=a==='changes'?field(b.reason,1500):null
   const approval=run('INSERT INTO approvals(version,actor,phase,decision) VALUES(?,?,?,?)',v,me,i.status,a)
   if(reason)run('INSERT INTO review_reasons(approval,body) VALUES(?,?)',approval,reason)
   status(a==='changes'?'changes':admin?'client':'approved')
  }else if(a==='schedule'){
   allow(staff&&['approved','failed'].includes(i.status))
   const date=day(b.day),time=field(b.time,60)
   requireOK(/^(?:[01]\d|2[0-3]):[0-5]\d (?:[A-Za-z]{2,8}|(?:UTC)?[+-](?:0\d|1[0-4]):[0-5]\d|[A-Za-z_]+(?:\/[A-Za-z_+-]+)+)$/.test(time),'Use a 24-hour time and zone, such as 14:00 IST.')
   run('UPDATE items SET day=? WHERE id=?',date,i.id)
   publication('scheduled',date+' '+time)
   status('scheduled')
  }else if(a==='published'||a==='failed'){
   allow(staff&&i.status==='scheduled')
   publication(a,field(b.detail,500))
   status(a)
  }else if(a==='cancelSchedule'){
   allow(staff&&i.status==='scheduled')
   publication('cancelled',field(b.detail,500))
   status('approved')
  }else if(a==='metric'){
   allow(staff&&i.status==='published')
   requireOK(['string','number'].includes(typeof b.value)&&/^\d{1,12}$/.test(b.value),'Use a nonnegative whole number.')
   return record(run('INSERT INTO metrics(version,name,value,day,actor) VALUES(?,?,?,?,?)',v,field(b.name,80),Number(b.value),day(b.day),me))
  }else allow(false)
  const recipient=['changes','failed','cancelSchedule'].includes(a)?i.owner:null
  record(v,a,recipient)
 }
 const server=createServer(async(req,res)=>{
  const send=(data,code=200,type='application/json',headers={})=>{
   res.writeHead(code,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'self'; frame-ancestors 'none'; object-src 'none'; base-uri 'none'; form-action 'self'","Referrer-Policy":"no-referrer",...headers})
   res.end(req.method==='HEAD'?undefined:Buffer.isBuffer(data)?data:JSON.stringify(data))
  }
  try{
   const host=req.headers.host
   const url=req.url
   if(previewOrigin&&req.method==='GET'&&url==='/healthz')return send({ok:true})
   allow(previewOrigin?host===previewOrigin.host:['127.0.0.1','localhost'].some(name=>host===name+':'+server.address().port))
   if(req.method==='GET'&&url==='/assistant/status'){
    limit('assistant-status',60)
    return send(assistant.status)
   }
   const pages={'/':'index.html','/studio':'studio.html','/style.css':'style.css','/public.css':'public.css','/site.js':'site.js','/studio.js':'studio.js','/bloom.svg':'bloom.svg','/lift.png':'lift.png','/buzz-reel.mp4':'buzz-reel.mp4','/buzz-reel-poster.jpg':'buzz-reel-poster.jpg','/buzz-assistant.jpg':'buzz-assistant.jpg'}
   const staticPath=url.split('?',1)[0]
   if(previewOrigin&&(staticPath==='/studio'||staticPath==='/studio.js'||
      (!['GET','HEAD'].includes(req.method)&&!(req.method==='POST'&&url==='/assistant')))){
    return send({error:'Unavailable in this preview.'},404)
   }
   if((req.method==='GET'||req.method==='HEAD')&&Object.hasOwn(pages,staticPath)){
    const name=pages[staticPath]
    const type=({html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',svg:'image/svg+xml',png:'image/png',jpg:'image/jpeg',mp4:'video/mp4'})[name.split('.')[1]]
    let bytes=file(name)
    if(previewOrigin&&name==='index.html'){
     bytes=Buffer.from(bytes.toString()
      .replace(/<a class="portal" href="\/studio">[^<]*<\/a>/,'')
      .replace(/<li><a href="\/studio">[^<]*<\/a><\/li>/,'')
      .replace(/<section class="wrap block contact" id="contact">[\s\S]*?<\/section>/,
       '<section class="wrap block contact" id="contact"><div><h2>Buzz Lift preview</h2><p>Explore our Instagram Reels services and ask Buzz a question. Online inquiries and Studio access are closed during this preview.</p></div></section>'))
    }
    if(type==='video/mp4'){
     const headers={'Accept-Ranges':'bytes','Cache-Control':'public, max-age=3600'}
     if(req.headers.range){
      const match=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range)
      const invalid=()=>send(Buffer.alloc(0),416,type,{...headers,'Content-Range':'bytes */'+bytes.length})
      if(!match||(!match[1]&&!match[2]))return invalid()
      const start=match[1]?Number(match[1]):Math.max(0,bytes.length-Number(match[2]))
      const end=match[1]&&match[2]?Math.min(Number(match[2]),bytes.length-1):bytes.length-1
      if(!Number.isSafeInteger(start)||start>end||start>=bytes.length)return invalid()
      return send(bytes.subarray(start,end+1),206,type,{
       ...headers,'Content-Length':end-start+1,'Content-Range':`bytes ${start}-${end}/${bytes.length}`
      })
     }
     return send(bytes,200,type,{...headers,'Content-Length':bytes.length})
    }
    return send(bytes,200,type,{'Content-Length':bytes.length})
   }
   let b={}
   if(req.method==='POST'){
    allow(req.headers.origin===(previewOrigin?.origin??'http://'+host)&&req.headers['content-type']==='application/json')
    if(url==='/assistant')limit('assistant',60)
    else if(url!=='/logout')limit('post',180)
    let size=0,chunks=[]
    const maxSize=url==='/assistant'?2048:url==='/change'?2850000:24000
    for await(const chunk of req){size+=chunk.length;requireOK(size<=maxSize,'Request too large.',413);chunks.push(chunk)}
    try{b=JSON.parse(Buffer.concat(chunks))}catch{requireOK(false,'Invalid JSON.')}
    requireOK(b&&typeof b==='object'&&!Array.isArray(b))
   }else allow(req.method==='GET')
   const route=req.method+' '+url
   if(route==='POST /assistant'){
    const disconnect=new AbortController()
    res.once('close',()=>disconnect.abort())
    const result=await assistant.ask(b,disconnect.signal)
    if(!res.destroyed)send(result.body,result.code)
    return
   }
   if(route==='POST /inquire'){
    const {code,reference}=fileInquiry(b)
    return send({ok:true,reference},code)
   }
   const sid=req.headers.cookie?.match(new RegExp('(?:^|; *)'+cookieName+'=([a-f0-9]{64})(?:;|$)'))?.[1]
   const cookie=(s,age)=>res.setHeader('Set-Cookie',cookieName+'='+s+'; Path=/; HttpOnly; SameSite=Strict; Max-Age='+age)
   for(const [k,v] of sessions)if(v.until<Date.now())sessions.delete(k)
   if(route==='POST /login'){
    limit('login',15)
    const user=one('SELECT * FROM users WHERE email=?',address(b.email,true))
    const [salt,hash]=user?.hash?.split(':')||['empty','0'.repeat(128)]
    requireOK(typeof b.password==='string'&&b.password.length<=128&&timingSafeEqual(scryptSync(b.password,salt,64),Buffer.from(hash,'hex'))&&user?.hash,'Check your email and password.',401)
    const key=token()
    sessions.delete(sid)
    sessions.set(key,{user:user.id,until:Date.now()+28800000})
    cookie(key,28800)
    log(user.id,null,'login',null)
    return send({ok:true})
   }
   const session=sessions.get(sid)
   requireOK(session,'Sign in to continue.',401)
   const u=one('SELECT id,email,admin FROM users WHERE id=?',session.user)
   if(route==='POST /logout'){sessions.delete(sid);cookie('',0);log(u.id,null,'logout',null);return send({ok:true})}
   if(route==='GET /state')return send(snapshot(u))
   if(req.method==='GET'&&staticPath==='/activity'){
    allow(u.admin===1)
    return send(activity(new URLSearchParams(url.slice(staticPath.length))))
   }
   if(route==='POST /change'){
    transaction(()=>change(u,b))
    return send({ok:true})
   }
   if(/^GET \/asset\/\d+$/.test(route)){
    const asset=one('SELECT a.*,p.org FROM assets a JOIN projects p ON p.id=a.project JOIN organizations o ON o.id=p.org LEFT JOIN memberships m ON m.org=p.org AND m.user=? WHERE a.id=? AND (? OR (m.user IS NOT NULL AND o.closed=0))',u.id,id(url.slice(7)),u.admin)
    allow(asset)
    log(u.id,asset.org,'download',asset.id)
    res.setHeader('Content-Disposition','attachment; filename="'+asset.name+'"')
    return send(Buffer.from(asset.bytes),200,'application/octet-stream')
   }
   send({error:'Not found'},404)
  }catch(e){
   const known=Number.isInteger(e.code)&&e.code>=400&&e.code<500
   send({error:known?e.message:'Request failed. Check your connection and retry.'},known?e.code:500)
  }
 })
 return {server,db,setup}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const app=agency()
 const [, ,mode,email]=process.argv
 if(mode){
  requireOK(['admin','second-admin','activate'].includes(mode)&&email,'Specify admin, second-admin or activate and email.')
  process.stdout.write('New password (12–128 characters): ')
  const input=process.stdin
  input.setRawMode(true)
  input.setEncoding('utf8')
  let pass=''
  input.on('data',chunk=>{
   for(const ch of chunk){
    if(ch==='\u0003')process.exit(1)
    if(ch==='\r'||ch==='\n'){
     try{app.setup(email,pass,mode==='second-admin'?mode:mode==='admin');console.log('\nAccount ready.');process.exit(0)}
     catch(e){console.error('\n'+e.message);process.exit(1)}
    }
    if(ch==='\x7f'||ch==='\b')pass=pass.slice(0,-1)
    else if(ch>=' ')pass+=ch
   }
  })
 }else app.server.listen(3030,'127.0.0.1',()=>console.log('http://127.0.0.1:3030'))
}
