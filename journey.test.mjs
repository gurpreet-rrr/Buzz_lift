import test from 'node:test'
import assert from 'node:assert/strict'
import {agency} from './server.mjs'
import {randomUUID} from 'node:crypto'
import {once} from 'node:events'
import {runInNewContext} from 'node:vm'
import {mkdtempSync,readFileSync,rmdirSync,unlinkSync} from 'node:fs'
import {join} from 'node:path'
import {DatabaseSync} from 'node:sqlite'
import {startDemo} from './demo.mjs'
const lead={name:'Tester',business:'Fixture',email:'person@example.test',service:'Strategy',message:'Plan the first campaign.'}
async function start(t,path=':memory:'){
 const app=agency(path)
 app.server.listen(0,'127.0.0.1')
 await once(app.server,'listening')
 t.after(async()=>{
  await new Promise(resolve=>app.server.close(resolve))
  app.db.close()
 })
 const origin='http://127.0.0.1:'+app.server.address().port
 const call=async(path,body,cookie='',expected=200,source=origin)=>{
  const r=await fetch(origin+'/'+path,{headers:{cookie,origin:source,'content-type':'application/json'},method:body?'POST':'GET',body:body&&JSON.stringify(body)})
  assert.equal(r.status,expected,path+' '+(body?.action||'')+' got '+r.status)
  if(path==='login'&&r.ok)return r.headers.get('set-cookie').split(';')[0]
  return r.headers.get('content-type').includes('json')?r.json():r.arrayBuffer()
 }
 return {...app,call}
}
test('second admin requires an existing owner and cannot overwrite accounts or add a third',async t=>{
 const {setup,db}=await start(t)
 const password=randomUUID()
 assert.throws(()=>setup('second@example.test',password,'second-admin'),/Exactly one/)
 setup('owner@example.test',randomUUID(),true)
 const original=db.prepare('SELECT hash FROM users WHERE admin=1').get().hash
 assert.throws(()=>setup('owner@example.test',password,'second-admin'),/already exists/)
 setup('second@example.test',password,'second-admin')
 assert.throws(()=>setup('third@example.test',randomUUID(),'second-admin'),/Exactly one/)
 assert.equal(db.prepare('SELECT hash FROM users WHERE id=1').get().hash,original)
 assert.equal(db.prepare('SELECT count(*) n FROM users WHERE admin=1').get().n,2)
})
test('validation, anonymous boundaries, origin and abuse limits',async t=>{
 const {call}=await start(t)
 for(const file of ['','studio','studio.js','site.js','style.css','bloom.svg'])await call(file)
 const image=Buffer.from(await call('lift.png'))
 assert.equal(image.subarray(0,8).toString('hex'),'89504e470d0a1a0a')
 for(const path of ['state','buzz.sqlite','asset/1'])await call(path,null,'',401)
 const tagged=await call('?utm_source=referral&utm_medium=social')
 assert.match(Buffer.from(tagged).toString(),/<title>Buzz Lift/)
 for(const file of ['studio?ref=home','style.css?v=1'])await call(file)
 for(const path of ['buzz.sqlite?download=1','state?utm_source=referral','schema.sql?x=1'])await call(path,null,'',401)
 await call('change',{},'',401)
 await call('inquire',lead,'',403,'http://elsewhere.invalid')
 for(const invalid of [{email:'a@b'},{business:' '},{message:'tiny'},{service:'other'},{name:[]}]){
  await call('inquire',{...lead,...invalid},'',400)
 }
 await call('inquire',lead,'',201)
 await call('inquire',lead,'',429)
})
test('inquiry receipt stays stable across retries, concurrency and restart',async t=>{
 const directory=mkdtempSync(join(process.cwd(),'.buzz-inquiry-test-'))
 const path=join(directory,'fixture.sqlite')
 const legacy=new DatabaseSync(path)
 legacy.exec(readFileSync('schema.sql','utf8').replace(/CREATE TABLE IF NOT EXISTS inquiry_receipts\([\s\S]+?\);\r?\n/,''))
 legacy.prepare('INSERT INTO inquiries(name,email,business,service,message) VALUES(?,?,?,?,?)')
  .run('Legacy','legacy@example.test','Legacy','Strategy','Existing inquiry')
 legacy.close()
 t.after(()=>{unlinkSync(path);rmdirSync(directory)})
 const body={...lead,requestId:randomUUID()}
 let reference
 await t.test('first submit and overlapping retry share one receipt even with the lead quota exhausted',async t=>{
  const {server,call,db}=await start(t,path)
  const origin='http://127.0.0.1:'+server.address().port
  const responses=await Promise.all(Array.from({length:2},()=>fetch(origin+'/inquire',{
   method:'POST',headers:{origin,'content-type':'application/json'},body:JSON.stringify(body)
  })))
  assert.deepEqual(responses.map(r=>r.status).sort(),[200,201])
  const receipts=await Promise.all(responses.map(r=>r.json()))
  assert.deepEqual(receipts[0],receipts[1])
  reference=receipts[0].reference
  assert.match(reference,/^BL-[0-9A-F]{18}$/)
  assert.equal(db.prepare('SELECT count(*) n FROM inquiries').get().n,2)
  assert.equal(db.prepare('SELECT count(*) n FROM lead_history').get().n,1)
  assert.equal(db.prepare("SELECT count(*) n FROM audit_events WHERE action='inquiry'").get().n,1)
  for(let n=0;n<5;n++)await call('inquire',{...lead,requestId:randomUUID()},'',201)
  await call('inquire',{...lead,requestId:randomUUID()},'',429)
  assert.deepEqual(await call('inquire',{...body,email:body.email.toUpperCase(),message:' '+body.message+' '}),{ok:true,reference})
 })
 await t.test('reopen preserves legacy lead and hides request metadata from Studio', async t=>{
  const {call,setup}=await start(t,path)
  await call('inquire',{...body,message:'Different campaign details'},'',409)
  await call('inquire',{...body,requestId:'invalid'},'',400)
  assert.deepEqual(await call('inquire',body),{ok:true,reference})
  const email='owner@example.test',password=randomUUID()
  setup(email,password,true)
  const session=await call('login',{email,password})
  const {leads}=await call('state',null,session)
  assert.equal(leads.find(l=>l.business==='Legacy').reference,null)
  assert.ok(leads.some(l=>l.reference===reference))
  assert.ok(leads.every(l=>!('request_id' in l)&&!('payload_digest' in l)))
 })
})
test('the homepage serves its mascot film and accessible Buzz assistant shell',async t=>{
 const {server,call}=await start(t)
 const page=Buffer.from(await call('')).toString()
 assert.match(page,/<video[^>]+src="\/buzz-reel\.mp4"/)
 assert.match(page,/<video[^>]+\sloop\b/)
 assert.match(page,/<footer class="public-footer">/)
 assert.match(page,/<dialog id="buzz-chat" aria-labelledby="buzz-title" aria-describedby="buzz-purpose">/)
 assert.match(page,/<div id="buzz-status" role="status" aria-live="polite"/)
 assert.match(page,/data-prompt="What services do you offer\?"/)
 assert.match(page,/data-prompt="How do approvals work\?"/)
 assert.doesNotMatch(page,/id="buzz-(?:privacy|provider)"/)
 assert.doesNotMatch(page,/chat-consent|I agree to AI processing/)
 assert.match(page,/id="buzz-thread" class="chat-thread" role="log"/)
 assert.match(page,/<button type="submit" aria-label="Send message"/)
 assert.match(Buffer.from(await call('site.js')).toString(),/data-prompt/)
 assert.match(Buffer.from(await call('site.js')).toString(),/event\.key==='Enter'&&!event\.shiftKey/)
 for(const path of ['public.css','buzz-reel-poster.jpg','buzz-assistant.jpg'])await call(path)
 const url='http://127.0.0.1:'+server.address().port+'/buzz-reel.mp4'
 const head=await fetch(url,{method:'HEAD'})
 const length=Number(head.headers.get('content-length'))
 assert.equal(head.headers.get('content-type'),'video/mp4')
 assert.ok(length>0)
 const partial=await fetch(url,{headers:{range:'bytes=0-15'}})
 assert.equal(partial.status,206)
 assert.equal(partial.headers.get('content-range'),`bytes 0-15/${length}`)
 assert.ok(Buffer.from(await partial.arrayBuffer()).includes('ftyp'))
 const tail=await fetch(url,{headers:{range:'bytes=-8'}})
 assert.equal(tail.status,206)
 assert.equal((await tail.arrayBuffer()).byteLength,8)
 const invalid=await fetch(url,{headers:{range:`bytes=${length}-`}})
 assert.equal(invalid.status,416)
 assert.equal(invalid.headers.get('content-range'),`bytes */${length}`)
})
test('practice Studio seeds multiple work states, keeps client scopes separate and shows actionable notices',async t=>{
 const demo=await startDemo(0)
 t.after(async()=>{
  await new Promise(resolve=>demo.server.close(resolve))
  demo.db.close()
 })
 async function signIn(account){
  const login=await fetch(demo.origin+'/login',{
   method:'POST',
   headers:{origin:demo.origin,'Content-Type':'application/json'},
   body:JSON.stringify({email:demo.accounts[account],password:demo.password})
  })
  assert.equal(login.status,200)
  const cookie=login.headers.get('set-cookie').split(';')[0]
  assert.match(cookie,/^buzz_demo=/)
  return cookie
 }
 async function snapshot(cookie){
  const response=await fetch(demo.origin+'/state',{headers:{cookie}})
  const state=await response.json()
  assert.equal(state.demo,true)
  return state
 }
 const [adminCookie,creatorCookie,reviewerCookie,otherCookie]=await Promise.all(['admin','creator','reviewer','otherReviewer'].map(signIn))
 const admin=await snapshot(adminCookie)
 const creator=await snapshot(creatorCookie)
 const reviewer=await snapshot(reviewerCookie)
 const other=await snapshot(otherCookie)
 assert.equal(admin.leads.length,5)
 const bakery=admin.projects.find(p=>p.business==='Paper Kite Bakery')
 const campaign=bakery.campaigns[0]
 const lead=admin.leads.find(l=>l.business===bakery.business)
 assert.match(lead.notes[0].body,/accepted the scope in writing/)
 assert.equal(bakery.milestones[0].name,'Client review of the launch content')
 assert.equal(campaign.items.length,8)
 assert.equal(campaign.tasks.length,2)
 assert.equal(campaign.reports[0].metrics[0].value,120)
 for(const action of ['changes','failed'])assert.ok(creator.notifications.some(n=>n.action===action&&n.item))
 assert.ok(creator.notifications.some(n=>n.action==='task'&&n.task))
 assert.deepEqual(reviewer.projects.map(p=>p.business),['Paper Kite Bakery'])
 assert.deepEqual(other.projects.map(p=>p.business),['Quiet Harbor Books'])
 assert.ok(reviewer.projects[0].campaigns[0].items.every(i=>i.status!=='internal'&&i.status!=='draft'))
 const item=campaign.items.find(i=>i.title==='Behind the scenes')
 const params={project:bakery.id,campaign:campaign.id,item:item.id,version:item.versions[0].id}
 const act=async(cookie,action,fields={})=>{
  const response=await fetch(demo.origin+'/change',{method:'POST',
   headers:{cookie,origin:demo.origin,'Content-Type':'application/json'},body:JSON.stringify({...params,...fields,action})})
  assert.equal(response.status,200,'practice '+action+' '+await response.text())
 }
 await act(creatorCookie,'submit',{status:'draft'})
 await act(adminCookie,'approve',{status:'internal',reviewer:reviewer.user.id,due:bakery.delivery})
 await act(reviewerCookie,'approve',{status:'client',reviewRevision:1})
 await act(creatorCookie,'schedule',{status:'approved',day:item.day,time:'14:00 IST'})
 const scheduled=(await snapshot(creatorCookie)).projects[0].campaigns[0].items.find(i=>i.id===item.id)
 await act(creatorCookie,'published',{status:'scheduled',publication:scheduled.versions[0].publications.at(-1).id,detail:'Fictional Instagram publication for the rehearsal'})
 await act(creatorCookie,'metric',{status:'published',day:item.day,name:'Saves',value:12})
 await act(adminCookie,'report',{summary:'Fictional review: the behind-the-scenes reel recorded 12 sample saves.'})
 const report=(await snapshot(reviewerCookie)).projects[0].campaigns[0].reports[0]
 assert.ok(report.metrics.some(metric=>metric.title===item.title&&metric.name==='Saves'&&metric.value===12))
})
test('intake through archive, role boundaries, files, revisions, rollback and reporting',async t=>{
 const {setup,db,call}=await start(t)
 async function login(name){
  const password=randomUUID(),email=name+'@example.test'
  setup(email,password,name==='admin')
  return call('login',{email,password})
 }
 const admin=await login('admin')
 const state=cookie=>call('state',null,cookie)
 const act=(cookie,action,fields,code)=>call('change',{action,project:1,campaign:1,...fields},cookie,code)
 for(const n of [1,2]){
  await call('inquire',{...lead,business:'Fixture '+n},'',201)
  await act(admin,'stage',{lead:n,stage:'qualified',previous:'new'})
  await act(admin,'stage',{lead:n,stage:'qualified',previous:'qualified'},400)
  await act(admin,'stage',{lead:n,stage:'won',previous:'qualified',name:'Test'})
 }
 assert.equal((await state(admin)).leads[0].history.length,3)
 for(const [name,role] of [['writer','team'],['peer','team'],['client','reviewer']]){
  await act(admin,'member',{email:name+'@example.test',role})
 }
 const team=await login('writer'),other=await login('peer'),client=await login('client')
 async function renderStudio(cookie){
  const snapshot=await state(cookie)
  const app={},notice={}
  const document={querySelector:s=>s==='#app'?app:notice,querySelectorAll:()=>[]}
  const fetch=async()=>({ok:true,json:async()=>snapshot})
  await runInNewContext(readFileSync('studio.js','utf8'),{document,fetch})
  assert.match(app.innerHTML,/data-pane="overview"/)
  return app.innerHTML
 }
 const overview=await renderStudio(admin)
 for(const pane of ['inquiries','deadlines','approvals']){
  assert.ok(overview.includes('data-pane="'+pane+'"'))
  for(const cookie of [team,client])assert.ok(!(await renderStudio(cookie)).includes('data-pane="'+pane+'"'))
 }
 assert.doesNotMatch(await renderStudio(client),/data-pane="inquiries"|People &amp; access|data-action="member"/)
 assert.equal((await state(team)).projects.length,1)
 assert.equal((await state(team)).projects[0].people,undefined)
 assert.equal((await state(client)).notifications.some(n=>n.action.startsWith('membership')),false)
 assert.equal((await state(client)).leads,undefined)
 await act(client,'profile',{goals:'Goals',brand:'Brand'})
 await act(team,'profile',{goals:'Stale',brand:'Old',revision:0},409)
 const profile=(await state(client)).projects[0]
 assert.equal(profile.goals,'Goals')
 await act(team,'profile',{goals:'Updated',brand:'New',revision:profile.revision})
 await act(team,'profile',{project:true,goals:'Test',brand:'Test'},400)
 await act(team,'profile',{project:2},403)
 await act(team,'member',{},403)
 await act(client,'campaign',{},403)
 const png={name:'logo.png',data:'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII='}
 await act(client,'asset',{...png,data:'abcd'},400)
 await act(client,'asset',{...png,name:'../unsafe.png'},400)
 await act(client,'asset',{...png,data:png.data+'!'},400)
 await act(client,'asset',{...png,data:Buffer.alloc(2097153).toString('base64')},400)
 await act(client,'asset',png)
 await act(admin,'asset',{...png,project:2})
 assert.deepEqual(Buffer.from(await call('asset/1',null,team)),Buffer.from(png.data,'base64'))
 await call('asset/2',null,client,403)
 await act(admin,'campaign',{name:'Campaign',brief:'Brief'})
 const day='2027-02-13',fields={title:'Post',owner:2,day,channel:'Social',body:'Private draft',asset:1}
 await act(admin,'task',fields)
 assert.ok((await state(team)).notifications.some(n=>n.action==='task'&&n.task===1))
 assert.ok(!(await state(other)).notifications.some(n=>n.action==='task'))
 assert.ok(!(await state(client)).notifications.some(n=>n.action==='task'))
 await act(admin,'close',{},409)
 const changeDate={task:1,previous:day,day:'2027-02-22'}
 for(const cookie of [client,team,other])await act(cookie,'rescheduleTask',changeDate,403)
 await act(admin,'rescheduleTask',{...changeDate,project:2},403)
 await act(admin,'rescheduleTask',{...changeDate,day:'2027-02-30'},400)
 await act(admin,'rescheduleTask',changeDate)
 assert.ok((await state(team)).notifications.some(n=>n.action==='rescheduleTask'))
 await act(admin,'rescheduleTask',changeDate,409)
 assert.match(await renderStudio(admin),/data-open="t1"/)
 assert.equal((await state(team)).projects[0].campaigns[0].tasks[0].day,changeDate.day)
 assert.ok((await state(admin)).audit.some(a=>a.action==='rescheduleTask'&&a.target===1))
 await act(other,'done',{task:1},403)
 await act(team,'done',{task:1})
 await act(admin,'rescheduleTask',{...changeDate,previous:changeDate.day,day},409)
 assert.doesNotMatch(await renderStudio(admin),/data-open="t1"|data-action="rescheduleTask"/)
 await act(team,'done',{task:1},409)
 await act(admin,'member',{email:'absent@example.test',role:'remove'},400)
 await act(admin,'member',{email:'writer@example.test',role:'remove'},400)
 await act(team,'item',{...fields,asset:2},403)
 await act(team,'item',fields)
 await act(team,'item',{...fields,day:'2027-02-29'},400)
 await act(team,'item',{...fields,owner:[2]},400)
 const items=async cookie=>(await state(cookie)).projects[0].campaigns[0].items
 assert.equal((await items(other)).length,0)
 assert.equal((await items(client)).length,0)
 assert.doesNotMatch(await renderStudio(client),/Private draft|data-open="i1"/)
 assert.doesNotMatch(await renderStudio(other),/Private draft|data-open="i1"/)
 assert.match(await renderStudio(team),/data-open="i1"/)
 let version=1
 const post=(cookie,action,status,code=200,extra={})=>{
  const publication=db.prepare('SELECT max(id) id FROM publications WHERE version=?').get(version).id
  return act(cookie,action,{item:1,version,status,publication,...extra},code)
 }
 await post(other,'submit','draft',403)
 await post(client,'comment','draft',403,{body:'no'})
 async function approve(){
  await post(team,'submit','draft')
  await post(team,'approve','internal',403)
  await post(client,'approve','internal',403)
  await post(admin,'approve','internal')
  assert.match(await renderStudio(client),/data-action="approve"/)
  await post(admin,'approve','client',403)
  await post(client,'comment','client',200,{body:'Reviewed'})
  await post(client,'approve','client')
  await post(team,'schedule','approved',400,{day,time:'99:90 UTC'})
  await post(team,'schedule','approved',200,{day,time:'10:00 UTC'})
 }
 await approve()
 await post(team,'edit','scheduled',400,{body:''})
 assert.equal((await items(team))[0].status,'scheduled')
 await post(team,'edit','scheduled',200,{body:'Revision'})
 await post(client,'approve','client',403)
 await post(team,'submit','draft',409,{version:1})
 version++
 await post(team,'schedule','draft',403)
 await approve()
 await post(team,'failed','scheduled',200,{detail:'Manual issue'})
 const last=(await items(team))[0].versions[0].publications.at(-1).id
 await post(team,'schedule','failed',200,{day,time:'14:00 UTC'})
 await act(admin,'close',{},409)
 await post(admin,'cancelSchedule','scheduled',200,{detail:'No external job is queued.'})
 assert.ok((await state(team)).notifications.some(n=>n.action==='cancelSchedule'&&n.item===1))
 assert.ok(!(await state(other)).notifications.some(n=>n.action==='cancelSchedule'))
 await post(team,'schedule','approved',200,{day,time:'14:00 UTC'})
 await post(team,'published','scheduled',409,{detail:'Stale response',publication:last-1})
 await post(team,'published','scheduled',200,{detail:'Reference'})
 const finished=await renderStudio(admin)
 for(const pane of ['deadlines','approvals']){
  const html=finished.split('data-pane="'+pane+'"')[1].split('</section>')[0]
  assert.doesNotMatch(html,/data-open="i1"/)
 }
 await post(team,'metric','published',400,{day,name:'Test',value:[1]})
 await post(team,'metric','published',200,{day,name:'Test',value:1})
 await act(admin,'report',{summary:'Fixture report'})
 await post(team,'metric','published',200,{day,name:'Later',value:2})
 const c=(await state(client)).projects[0].campaigns[0]
 assert.equal(c.reports[0].metrics.length,1)
 assert.equal(c.reports[0].metrics[0].source,'manual')
 assert.equal(c.items[0].versions[1].publications[1].state,'cancelled')
 assert.equal(db.prepare('PRAGMA foreign_key_check').all().length,0)
 assert.doesNotMatch(JSON.stringify((await state(admin)).audit),/Private draft|iVBOR/)
 await act(admin,'member',{email:'pending@example.test',role:'reviewer'})
 await act(admin,'member',{email:'pending@example.test',role:'remove',project:2},400)
 await act(admin,'close',{})
 await act(admin,'rescheduleTask',changeDate,403)
 assert.doesNotMatch(await renderStudio(client),/data-open="i1"|Fixture 1/)
 assert.throws(()=>setup('pending@example.test',randomUUID()),/No pending account/)
 await call('asset/1',null,team,403)
 assert.equal((await state(client)).projects.length,0)
 await call('logout',{},team)
 await call('state',null,team,401)
})
test('Studio tracks inquiry follow-ups, nominated reviews, milestones, workload changes and audit history',async t=>{
 const {setup,db,call}=await start(t)
 async function login(email,admin=false){
  const password=randomUUID()
  setup(email,password,admin)
  return call('login',{email,password})
 }
 const admin=await login('owner@example.test',true)
 const state=cookie=>call('state',null,cookie)
 const act=(cookie,action,fields,code)=>call('change',{action,project:1,campaign:1,...fields},cookie,code)
 await call('inquire',lead,'',201)
 const followup={lead:1,previous:'new',revision:'',owner:1,due:'2026-01-10'}
 await act(admin,'leadFollowup',followup)
 await act(admin,'leadFollowup',{...followup,due:'2026-01-12'},409)
 await act(admin,'leadNote',{lead:1,previous:'new',body:'Sales-only follow-up note.'})
 const saved=(await state(admin)).leads[0]
 assert.equal(saved.followups[0].email,'owner@example.test')
 assert.match(saved.notes[0].body,/Sales-only/)
 await act(admin,'leadFollowup',{...followup,revision:saved.followups[0].id,due:'2026-01-12'})
 assert.equal((await state(admin)).leads[0].followups.length,2)
 await act(admin,'stage',{lead:1,previous:'new',stage:'lost',reason:'Scope timing changed.'})
 assert.match((await state(admin)).leads[0].notes[0].body,/Scope timing changed/)
 await act(admin,'stage',{lead:1,previous:'lost',stage:'qualified'})
 await act(admin,'stage',{lead:1,previous:'qualified',stage:'won',name:'Launch'})

 const sessions={}
 for(const [name,role] of [['maker','team'],['editor','team'],['riley','reviewer'],['sam','reviewer']]){
  const email=name+'@example.test'
  await act(admin,'member',{email,role})
  sessions[name]=await login(email)
 }
 const {maker,editor,riley,sam}=sessions
 const [makerId,editorId,rileyId,samId]=await Promise.all([maker,editor,riley,sam].map(async cookie=>(await state(cookie)).user.id))
 assert.equal((await state(riley)).leads,undefined)
 assert.equal((await state(maker)).leadOwners,undefined)
 await act(riley,'leadNote',{lead:1,previous:'won',body:'Unauthorized'},403)
 await act(editor,'projectDelivery',{previous:'',day:'2027-01-08'},403)
 await act(admin,'projectDelivery',{previous:'',day:'2027-01-08'})
 await act(admin,'projectDelivery',{previous:'',day:'2027-01-09'},409)
 await act(admin,'milestone',{name:'Send first draft',day:'2027-01-05'})
 assert.equal((await state(riley)).projects[0].milestones[0].name,'Send first draft')

 await act(admin,'campaign',{name:'First week',brief:'An approved campaign brief.'})
 const day='2027-01-10'
 await act(admin,'task',{title:'Prepare content',owner:makerId,day})
 await act(admin,'item',{title:'Launch draft',owner:makerId,day,channel:'Social',body:'A sample caption.'})
 const post={item:1,version:1},task={type:'task',id:1,owner:makerId,day}
 const entry={type:'post',id:1,owner:makerId,version:1,status:'draft'}
 await act(maker,'bulkAssign',{owner:editorId,entries:[task]},403)
 await act(admin,'bulkAssign',{owner:editorId,entries:[task,{...entry,version:2}]},409)
 assert.equal((await state(admin)).projects[0].campaigns[0].tasks[0].owner,makerId)
 await act(admin,'bulkAssign',{owner:editorId,entries:[task,entry]})
 assert.equal((await state(editor)).projects[0].campaigns[0].items[0].owner,editorId)
 await act(admin,'rescheduleTask',{task:1,previous:day,day:'2027-01-12'})
 const activity=await call('activity?project=1&action=rescheduleTask',null,admin)
 assert.deepEqual(activity.rows.map(row=>[row.previous_day,row.next_day]),[[day,'2027-01-12']])
 await call('activity',null,riley,403)
 const seed=db.prepare("INSERT INTO audit_events(actor,action) VALUES(1,'fixture')")
 for(let index=0;index<42;index++)seed.run()
 const page=await call('activity?action=fixture',null,admin)
 const older=await call('activity?action=fixture&before='+page.next,null,admin)
 assert.equal(page.rows.length,40)
 assert.equal(older.rows.length,2)
 assert.ok(older.rows.every(row=>row.id<page.next))

 await act(editor,'submit',{...post,status:'draft'})
 await act(editor,'internalComment',{...post,status:'internal',body:'Agency-only review note.'})
 assert.equal((await state(editor)).projects[0].campaigns[0].items[0].versions[0].internalComments[0].body,'Agency-only review note.')
 await act(admin,'changes',{...post,status:'internal'},400)
 await act(admin,'approve',{...post,status:'internal',reviewer:rileyId,due:'2027-01-07'})
 const clientReview={...post,status:'client',reviewRevision:1}
 const released=(await state(riley)).projects[0].campaigns[0].items[0].versions[0]
 assert.equal(released.review.assignedToYou,true)
 assert.equal(released.internalComments,undefined)
 await act(riley,'internalComment',{...clientReview,body:'Unauthorized'},403)
 assert.ok((await state(riley)).notifications.some(n=>n.action==='clientReview'&&n.item===1))
 await act(sam,'approve',clientReview,403)
 await act(admin,'reviewAssignment',{...clientReview,reviewer:samId,due:'2027-01-09'})
 await act(riley,'approve',clientReview,403)
 await act(sam,'approve',clientReview,409)
 await act(sam,'approve',{...clientReview,reviewRevision:2})
 await act(editor,'edit',{...post,status:'approved',body:'Updated copy.'})
 assert.equal((await state(admin)).projects[0].campaigns[0].items[0].versions[0].review,undefined)
})

test('malformed email addresses do not become leads',async t=>{
 const {call,db}=await start(t)
 for(const email of ['a@b..c','a@-b.test','a@b.test.','a@b.test,','a..b@example.test']){
  await call('inquire',{...lead,email},'',400)
 }
 assert.equal(db.prepare('SELECT count(*) n FROM inquiries').get().n,0)
})
test('admin queues use local dates, distinguish reviews and skip published work',()=>{
 const app={},notice={}
 const document={querySelector:s=>s==='#app'?app:notice,querySelectorAll:()=>[]}
 const desk=runInNewContext(readFileSync('studio.js','utf8')+'\n;adminWork',{document,fetch:()=>new Promise(()=>{})})
 const entry=(day,status)=>({p:{people:[{user:7,email:'writer@example.test'}]},i:{owner:7,day,status}})
 const posts=[entry('2026-12-01','published'),entry('2027-01-04','client'),entry('2027-01-05','changes'),entry('2026-12-27','internal')]
 const {work,approvals}=desk(posts,[entry('2026-12-28')],new Date(2026,11,28,0,1))
 assert.deepEqual(Array.from(work,e=>e.when),['Overdue','Today','Next 7 days','Later'])
 assert.deepEqual(Array.from(approvals,e=>e.i.status),['internal','client','changes'])
 assert.equal(work[0].owner,'writer@example.test')
})
test('logout still revokes sessions when the shared write limit is exhausted',async t=>{
 const {setup,call}=await start(t)
 const email='user@example.test',password=randomUUID()
 setup(email,password,true)
 const session=await call('login',{email,password})
 await call('state',null,session+'extra',401)
 for(let i=1;i<180;i++)await call('change',{},'',401)
 await call('change',{},session,429)
 await call('logout',{},session)
 await call('state',null,session,401)
})
test('inquiry retains input through network failure and retries',async()=>{
 let resets=0,button={},status={},online=false
 const requests=[]
 const form={querySelector:s=>s==='button'?button:status,reset:()=>resets++}
 const fetch=async(path,options)=>{
  requests.push(JSON.parse(options.body))
  if(!online)throw TypeError()
  return {ok:true,json:async()=>({ok:true,reference:'BL-FIXTURE'})}
 }
 runInNewContext(readFileSync('site.js','utf8'),{document:{querySelector:()=>form},FormData:class{constructor(){return Object.entries(lead)}},fetch,crypto:{randomUUID}})
 const submit=()=>form.onsubmit({preventDefault(){}})
 await submit()
 assert.equal(resets,0)
 assert.equal(button.disabled,false)
 assert.match(status.textContent,/retry/)
 online=true
 await submit()
 assert.equal(resets,1)
 assert.match(status.textContent,/BL-FIXTURE/)
 assert.equal(requests[0].requestId,requests[1].requestId)
 await submit()
 assert.notEqual(requests[2].requestId,requests[1].requestId)
})
test('only one inquiry can be pending at a time',async()=>{
 const button={},status={},input={}
 let finish,calls=0
 const form={elements:[input,button],querySelector:s=>s==='button'?button:status}
 const fetch=()=>new Promise(resolve=>{calls++;finish=resolve})
 runInNewContext(readFileSync('site.js','utf8'),{document:{querySelector:()=>form},FormData:class{constructor(){return Object.entries(lead)}},fetch})
 const first=form.onsubmit({preventDefault(){}})
 form.onsubmit({preventDefault(){}})
 assert.equal(calls,1)
 assert.equal(input.disabled,true)
 finish({ok:false,json:async()=>({error:'Check your input.'})})
 await first
 assert.equal(input.disabled,false)
 assert.equal(status.textContent,'Check your input.')
})
test('studio announces the pending action while waiting for the server',async()=>{
 const app={querySelectorAll:()=>[]},notice={focus(){}}
 const document={querySelector:s=>s==='#app'?app:notice,querySelectorAll:()=>[]}
 let finish
 const rejected={ok:false,status:401,json:async()=>({error:'Sign in required.'})}
 const fetch=path=>path==='/state'?Promise.resolve(rejected):new Promise(resolve=>{finish=resolve})
 runInNewContext(readFileSync('studio.js','utf8'),{document,fetch,FormData:Map})
 await new Promise(resolve=>setImmediate(resolve))
 assert.match(app.innerHTML,/data-action="login"/)
 for(const [action,label] of [['login','Signing in…'],['logout','Signing out…'],['profile','Saving…']]){
  const button={}
  const target=Object.assign([],{dataset:{action},querySelector:()=>button,closest:()=>null})
  const pending=app.onsubmit({target,preventDefault(){}})
  assert.equal(notice.textContent,label)
  finish(rejected)
  await pending
  assert.equal(notice.textContent,'Sign in required.')
  assert.equal(button.disabled,false)
 }
})
