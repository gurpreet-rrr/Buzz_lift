// Use the original local illustration when an older server lacks the new image route.
const app=document.querySelector('#app'),notice=document.querySelector('#notice')
app.addEventListener?.("error",event=>{
 const image=event.target
 if(image.matches?.('.spin img')&&!image.src.endsWith('/bloom.svg'))image.src='/bloom.svg'
},true)
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const list=(xs,fn)=>xs.map(fn).join('')
const box=(key,title,html,open=false)=>`<details id="${key}"${open?' open':''}><summary>${title}</summary>${html}</details>`
const input=(key,label,type='text',value='',max=100)=>`<label>${label}<input required name="${key}" type="${type}" value="${esc(value)}" maxlength="${max}" ${type==='number'?'min="0" max="999999999999"':''}></label>`
const area=(key,label,value='')=>`<label>${label}<textarea required name="${key}" maxlength="3000">${esc(value)}</textarea></label>`
const select=(key,label,options,current)=>`<label>${label}<select name="${key}">${list(options,([v,l])=>`<option value="${esc(v)}" ${v===current?'selected':''}>${esc(l)}</option>`)}</select></label>`
const form=(action,button,params={},fields='')=>`<form method="post" data-action="${action}">${Object.entries(params).map(([k,v])=>`<input type="hidden" name="${k}" value="${esc(v)}">`).join('')}${fields}<button>${button}</button></form>`
const date=(d='')=>input('day','Date','date',d)
const optionalDate=(name,label,value='')=>`<label>${label}<input type="date" name="${name}" value="${esc(value)}"></label>`
const metric=m=>`<p>${esc(m.title)} · ${m.day} · ${esc(m.name)} = ${m.value} (manual)</p>`
const asset=a=>a?`<a href="/asset/${a.id}">Download ${esc(a.name)}</a>`:''
let user,admin
function post(p,c,i,staff,owners,attachment){
 const v=i.versions[0],s=i.status
 const params={project:p.id,campaign:c.id,item:i.id,version:v.id,status:s,publication:v.publications.at(-1)?.id??'',reviewRevision:v.review?.revision??0}
 const action=(a,label,fields)=>form(a,label,params,fields)
 const history=list(i.versions,(x,n)=>box('v'+x.id,(n?'Earlier':'Current')+' version #'+x.id+' · '+x.created,
  `<p>${esc(x.body)}</p>`+asset(p.assets.find(a=>a.id===x.asset))+
  list(x.approvals,a=>`<small>${a.phase} · ${a.decision} by #${a.actor} · ${a.created}</small>${a.reason?'<p>'+esc(a.reason)+'</p>':''}`)+
  list(x.publications,r=>`<small>${r.state} · ${esc(r.detail)} · ${r.created}</small>`)+
  list(x.comments,r=>`<p>#${r.actor} · ${r.created} — ${esc(r.body)}</p>`)+
  (x.internalComments?.length?'<h4>Internal notes</h4>'+list(x.internalComments,r=>`<p>#${r.actor} · ${r.created} — ${esc(r.body)}</p>`):'')+
  list(x.metrics||[],metric),n===0))
 let controls=action('comment','Add shared comment',area('body','Feedback on version #'+v.id))
 if(staff)controls+=action('internalComment','Add internal note','<label>Visible to the agency team on this post<textarea name="body" maxlength="1500" required></textarea></label>')
 if(admin)controls+=action('assign','Reassign post',owners(i.owner))
 if(staff&&s!=='published')controls+=box('edit'+i.id,'Revise and restart review',action('edit','Save new draft',area('body','New copy',v.body)+attachment(v.asset)))
 if(staff&&s==='draft')controls+=action('submit','Submit for internal review')
 const reviewers=admin?p.people.filter(m=>m.role==='reviewer'&&m.active):[]
 const reviewFields=()=>select('reviewer','Client reviewer',[['','Choose reviewer'],...reviewers.map(m=>[m.user,m.email])],v.review?.reviewer??'')+
  optionalDate('due','Review deadline',v.review?.due)
 const changeReason='<label>Reason for changes<textarea name="reason" maxlength="1500" required></textarea></label>'
 if(admin&&s==='internal')controls+=action('approve','Approve for client review',reviewers.length?reviewFields():'')+action('changes','Request changes',changeReason)
 if(admin&&s==='client'&&reviewers.length)controls+=action('reviewAssignment','Save review assignment',reviewFields())
 if(!staff&&s==='client'&&(!v.review||v.review.assignedToYou))controls+=action('approve','Approve version #'+v.id)+action('changes','Request changes',changeReason)
 if(s==='client'&&v.review){
  const assigned=admin?v.review.email:staff?'Client reviewer':v.review.assignedToYou?'Assigned to you':'Assigned to another reviewer'
  controls=`<p>${esc(assigned)} · Review due <time datetime="${esc(v.review.due)}">${esc(v.review.due)}</time></p>`+controls
 }
 if(staff&&['approved','failed'].includes(s))controls+=action('schedule','Schedule locally',date(i.day)+input('time','Time and time zone (e.g. 14:00 IST)','text','',60))
 if(staff&&s==='scheduled'){
  controls+=action('published','Record published',input('detail','External post link or reference','text','',500))
  controls+=action('failed','Record failure',input('detail','Reason','text','',500))
  controls+=action('cancelSchedule','Cancel local schedule',input('detail','Cancellation reason and external confirmation, if applicable','text','',500))
 }
 if(staff&&s==='published')controls+=action('metric','Record manual metric',date()+input('name','Metric name','text','',80)+input('value','Value','number'))
 return box('i'+i.id,`${i.day} · ${esc(i.title)} / ${esc(i.channel)} <span class="tag">${s}</span>`,history+controls)
}
function campaign(p,c,staff){
 const params={project:p.id,campaign:c.id}
 const people=admin?p.people.filter(m=>m.role==='team'):staff?[{user:user.id,email:user.email}]:[]
 const owners=n=>select('owner','Assigned team member',people.map(m=>[m.user,m.email]),n)
 const attachment=n=>select('asset','Brand asset',[['','None'],...p.assets.map(a=>[a.id,a.name])],n)
 const fields=input('title','Title')+date()+owners()
 let work=''
 if(staff){
  work='<h3>Assignments</h3>'+list(c.tasks,t=>{
   const task={...params,task:t.id}
   const complete=t.done?'Completed':form('done','Complete task',task)
   const schedule=admin&&!t.done?form('rescheduleTask','Change due date',{...task,previous:t.day},input('day','Task due date','date',t.day)):''
   const afterDelivery=!t.done&&p.delivery&&t.day>p.delivery?' <strong class="late">After project delivery</strong>':''
   return box('t'+t.id,esc(t.title)+' · '+t.day+(t.done?' ✓':'')+afterDelivery,complete+schedule+(admin?form('assignTask','Reassign task',task,owners(t.owner)):''))
  })
  work+=people.length?box('new'+c.id,'Add task or draft',form('task','Add task',params,fields)+form('item','Create draft',params,fields+input('channel','Channel','text','',60)+area('body','Post copy')+attachment())):'Assign a team member in People first.'
 }
 return box('c'+c.id,esc(c.name),`<h3>Campaign brief</h3><p>${esc(c.brief)}</p>`+work+
 '<h3>Content calendar</h3><small>Local planning only. Publishing and metrics are recorded manually.</small>'+list(c.items,i=>post(p,c,i,staff,owners,attachment))+
 '<h3>Shared reports</h3>'+list(c.reports,r=>box('r'+r.id,'Report · '+r.created,'<p>'+esc(r.summary)+'</p>'+list(r.metrics,metric)))+
 (admin?form('report','Share report with all campaign metrics',params,area('summary','Report summary')):''))
}
function project(p,summary=''){
 const params={project:p.id},staff=admin||p.role==='team'
 let html=box('profile'+p.id,'Onboarding & brand assets',form('profile','Save profile',{...params,revision:p.revision},area('goals','Goals',p.goals)+area('brand','Brand guidelines',p.brand))+list(p.assets,a=>'<p>'+asset(a)+'</p>')+form('asset','Upload to project',params,'<label>PNG or JPEG, up to 2 MiB<input type="file" name="file" required accept="image/png,image/jpeg"></label>'))
 if(admin)html+=box('members'+p.id,'People & access',list(p.people,m=>`<p>#${m.user} ${esc(m.email)} · ${m.role} · ${m.active?'active':'pending local activation'}</p>`)+form('member','Update access',params,input('email','New or existing email','email','',254)+select('role','Project access',[['reviewer','Client reviewer'],['team','Team member'],['remove','Remove access']])))
 const milestones=p.milestones||[]
 if(admin||p.delivery||milestones.length){
  const milestoneList=list(milestones,m=>{
   const later=staff?p.campaigns.flatMap(c=>c.tasks||[]).filter(task=>!task.done&&task.day>m.day):[]
   const tasks=list(later,t=>`<li>${viewButton('projects',esc(t.title)+' · '+esc(t.day),'data-open="t'+t.id+'"')}</li>`)
   return box('milestone'+m.id,esc(m.name)+' · '+esc(m.day),tasks?'<p>Open tasks dated after this milestone</p><ul>'+tasks+'</ul>':'<p>Milestone date '+esc(m.day)+'</p>')
  })
  html+=box('milestones'+p.id,'Delivery & milestones',(p.delivery?'<p>Project delivery · '+esc(p.delivery)+'</p>':'')+milestoneList+
   (admin?form('projectDelivery','Save delivery date',{...params,previous:p.delivery||''},optionalDate('day','Project delivery date',p.delivery||''))+
    form('milestone','Add milestone',params,input('name','Milestone name')+input('day','Milestone date','date')):''))
 }
 html+='<h3>Campaigns</h3>'+list(p.campaigns,c=>campaign(p,c,staff))
 if(staff)html+=box('plan'+p.id,'Plan a campaign',form('campaign','Save campaign',params,input('name','Campaign name')+area('brief','Brief')))
 if(admin&&!p.closed){
  const people=p.people.filter(m=>m.role==='team'&&m.active).map(m=>[m.user,m.email])
  const labels=new Map(people)
  const rows=p.campaigns.flatMap(c=>
   [...c.tasks.filter(t=>!t.done).map(t=>({type:'task',title:t.title,id:t.id,owner:t.owner,day:t.day})),
    ...c.items.filter(i=>i.status!=='published').map(i=>({type:'post',title:i.title,id:i.id,owner:i.owner,status:i.status,version:i.versions[0].id}))]
    .map(entry=>`<label class="bulk-option"><input type="checkbox" name="selection" value="${esc(JSON.stringify(entry))}"> ${esc(c.name)} · ${esc(entry.title)} · ${esc(labels.get(entry.owner)||'Pending activation')}</label>`))
  if(people.length>1&&rows.length)html+=box('bulk'+p.id,'Bulk reassignment',form('bulkAssign','Preview reassignment',params,
   select('owner','New assignee',[['','Choose team member'],...people],'')+`<fieldset><legend>Open assignments</legend>${rows.join('')}</fieldset>`))
 }
 if(admin)html+=box('end'+p.id,'Offboarding','<p>Finish open tasks and resolve scheduled posts first. If a post was queued on a social platform, cancel it there before cancelling it here.</p>'+form('close','Archive and revoke project access',params,'<label><input type="checkbox" required> I understand this permanently closes the project. Records remain available to the admin.</label>'))
 return box('p'+p.id,'<span class="initial">'+esc(p.business.slice(0,1))+'</span><span>'+esc(p.business)+'<small>'+esc(p.name)+'</small>'+summary+'</span><span class="tag">'+(p.closed?'archived':admin?'active':p.role)+'</span>',p.closed?'<p>Archived. Archived data is retained in SQLite.</p>'+list(p.assets,asset):html)
}
function lead(l,owners){
 const options=['contacted','qualified'].filter(s=>s!==l.stage)
 const params={lead:l.id,previous:l.stage}
 const history=l.followups||[],followup=history[0]
 const closed=['lost','won'].includes(l.stage)
 const nextContact=`<small>${esc(followup?.email||'Unassigned')}${!closed&&followup?.due?' · Follow-up '+esc(followup.due):''}</small>`
 const followups=closed?'':form('leadFollowup','Save follow-up',{...params,revision:followup?.id??''},
  select('owner','Inquiry owner',[['','Unassigned'],...owners.map(a=>[a.id,a.email])],followup?.owner??'')+
  optionalDate('due','Next contact date',followup?.due))
 const notes=list(l.notes||[],note=>`<p><small>${esc(note.created)}</small> ${esc(note.body)}</p>`)
 const stage=l.project?viewButton('projects','Open project #'+l.project,'data-open="p'+l.project+'"'):
  form('stage','Update stage',params,select('stage','Lead stage',options.map(s=>[s,s])))
 const loss=closed?'':form('stage','Mark lost',{...params,stage:'lost'},'<label>Loss reason (optional)<input name="reason" maxlength="500"></label>')
 return box('l'+l.id,`<span>${esc(l.business)}<small>${esc(l.name)} · ${esc(l.service)} · ${esc(l.created.slice(0,10))}</small></span><span class="tag">${esc(l.stage)}</span>`,`<p>${esc(l.name)} · ${esc(l.email)} · ${esc(l.service)}</p><p>${esc(l.message)}</p>`+
 (l.reference?`<p>Reference <strong>${esc(l.reference)}</strong></p>`:'')+
 list(l.history,h=>'<small>'+h.created+' · '+h.stage+'</small>')+
 '<h3>Follow-up</h3>'+nextContact+followups+
 (history.length?box('leadHistory'+l.id,'Follow-up history',list(history,h=>`<p>${esc(h.created)} · ${esc(h.email||'Unassigned')} · ${esc(h.due||'No date')}</p>`)):'')+
 '<h3>Agency notes</h3>'+notes+form('leadNote','Add note',params,'<label>Private agency note<textarea name="body" maxlength="1500" required></textarea></label>')+
 stage+loss+(l.stage==='qualified'?form('stage','Mark won & create client project',{...params,stage:'won'},input('name','Project name')):''))
}
async function api(path,body){
 const response=await fetch('/'+path,body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})
 const data=await response.json()
 if(!response.ok)throw Object.assign(new Error(data.error),{code:response.status})
 return data
}
function message(text,bad=false){
 notice.className=bad?'bad':''
 notice.textContent=text
}
function login(){
 return `<div class="login">
 <div class="cover"><div class="label"><i></i>Buzz Lift Studio</div>
 <h1>Behind the <em>buzz.</em></h1>
 <p>Plan campaigns, review content and keep track of what’s next.</p><div class="cosmos" aria-hidden="true">
<div class="orbit"></div><div class="orbit second"></div>
<div class="spin"><img width="1152" height="1152" src="/lift.png" alt="" fetchpriority="high"></div>
<div class="spark s1"></div><div class="spark s2"></div><div class="spark s3"></div>
</div></div>
 <section class="panel"><div class="eyebrow">Client &amp; agency access</div>
 <h2>Sign in</h2><p>Enter your Studio account details.</p>
 ${form('login','Sign in <b aria-hidden="true">↗</b>',{},'<label>Email<input name="email" type="email" maxlength="254" required autocomplete="username"></label><label>Password<input name="password" type="password" required autocomplete="current-password"></label>')}
 <small>Need access? Contact your Buzz Lift project lead.</small></section></div>`
}
let current='overview'
const viewButton=(key,label,extra='')=>`<button type="button" data-view="${key}" ${extra}>${label}</button>`
const icons={
 deadlines:'M3 5h18v16H3z M3 10h18 M7 3v4 M17 3v4 M7 14h3 M14 14h3 M7 17h3',
 approvals:'M3 3h18v18H3z M7 12l4 4 6-8',
 overview:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 projects:'M2 5h8l2 3h10v12H2z M2 11h20',
 inquiries:'M2 5h20v14H2z M2 6l10 8 10-8',
 activity:'M2 12h5l3-8 4 16 3-8h5'
}
const icon=key=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="${icons[key]}"/></svg>`
// All dates on work records are calendar days, not UTC timestamps.
function localDay(date){
 return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-')
}
function adminWork(posts,tasks,now=new Date()){
 const today=localDay(now)
 const upcoming=new Date(now)
 upcoming.setDate(now.getDate()+7)
 const limit=localDay(upcoming)
 const work=[...tasks,...posts.filter(({i})=>i.status!=='published')]
  .sort((a,b)=>a.i.day.localeCompare(b.i.day))
  .map(({i,c,p})=>({
   i,c,p,owner:p.people.find(m=>m.user===i.owner)?.email||'Unassigned',
   when:i.day<today?'Overdue':i.day===today?'Today':i.day<=limit?'Next 7 days':'Later'
  }))
 const approvals=work.filter(({i})=>['internal','client','changes'].includes(i.status))
  .map(entry=>({...entry,reviewDue:entry.i.status==='client'?entry.i.versions?.[0]?.review?.due:undefined,today}))
  .sort((a,b)=>(a.reviewDue||a.i.day).localeCompare(b.reviewDue||b.i.day))
 return {work,approvals,today}
}
const stageNames={internal:'Internal review',client:'With client',changes:'Changes requested',approved:'Approved',draft:'Draft',scheduled:'Scheduled',failed:'Failed'}
const noticeLabels={task:'New task assigned',assignTask:'Task reassigned to you',rescheduleTask:'Task due date changed',item:'Post assigned to you',assign:'Post reassigned to you',changes:'Changes requested on your post',failed:'Publication failed on your post',cancelSchedule:'Schedule cancelled for your post',clientReview:'Post assigned to you for review'}
function workLink({i,p,c,when,owner,reviewDue,today}){
 const label=i.status?stageNames[i.status]:'Task'
 const version=i.status?' · v#'+i.versions[0].id:''
 const timing=when==='Overdue'||when==='Today'?when+' · ':''
 return viewButton('projects',`<span class="work-title"><strong>${esc(i.title)}</strong>
 <small>${esc(p.business)} / ${esc(p.name)} / ${esc(c.name)}</small>
 <small>${esc(owner)}${version}</small></span>
 <span class="work-meta"><span class="tag" data-stage="${esc(i.status)}">${esc(label)}</span>
 ${reviewDue?`<time class="${reviewDue<today?'late':''}">Review due ${esc(reviewDue)}</time><small>Post date ${esc(i.day)}</small>`:
  `<time class="${when==='Overdue'?'late':''}">${timing}${esc(i.day)}</time>`}</span>`,
 'class="work-link" data-open="'+(i.status?'i':'t')+i.id+'"')
}
function adminOverview(state,active,{work,approvals,today}){
 const fresh=state.leads.filter(l=>l.stage==='new')
 const internal=approvals.filter(({i})=>i.status==='internal')
 const overdue=work.filter(w=>w.when==='Overdue')
 const stats=[
  ['inquiries',fresh.length,'New inquiries','new'],
  ['projects',active.length,'Active projects','Active'],
  ['deadlines',overdue.length,'Overdue items','Overdue'],
  ['approvals',internal.length,'Internal reviews','Internal review']
 ]
 const cards=list(stats,([key,count,label,filter])=>viewButton(key,
  `<span>${label}</span><strong>${count}</strong>${icon(key)}`,'data-preset="'+filter+'"'))
 const panel=(key,name,html,empty)=>`<section class="board"><div class="board-title"><h2>${name}</h2>
 ${viewButton(key,'View all →','aria-label="View all '+name.toLowerCase()+'"')}</div>
 ${html||'<p class="empty">'+empty+'</p>'}</section>`
 const pipeline=list(['new','contacted','qualified','won','lost'],s=>viewButton('inquiries',
  `<span>${s}</span><strong>${state.leads.filter(l=>l.stage===s).length}</strong>`,'data-preset="'+s+'"'))
 const missed=state.leads.filter(l=>missedFollowup(l,today)).length
 const leads=list(state.leads.filter(l=>!['lost','won'].includes(l.stage)).slice(0,4),l=>
  viewButton('inquiries',`<span><strong>${esc(l.business)}</strong><small>${esc(l.service)} · ${esc(l.created.slice(0,10))}</small></span><span class="tag">${esc(l.stage)}</span>`,'class="work-link" data-open="l'+l.id+'"'))
 return `<div class="desk-date"><span>Agency admin · ${today}</span>${viewButton('calendar','Content calendar ↓')}</div>
 <div class="totals">${cards}</div>
 <div class="boards">
 ${panel('deadlines','Deadlines',list(work.slice(0,4),workLink),'No open tasks or unpublished posts.')}
 ${panel('approvals','Approvals',list(approvals.slice(0,4),workLink),'No pending reviews or revision requests.')}
 </div>
 ${panel('inquiries','Inquiries','<div class="pipeline">'+pipeline+'</div>'+(missed?viewButton('inquiries',missed+' missed follow-ups','data-preset="Missed follow-up"'):'')+(leads||'<p class="empty">No open inquiries.</p>'))}`
}
// Filter existing nodes so unfinished forms and file selections survive navigation.
function directory(records,filters,searchLabel,render){
 const entries=list(records,r=>`<div data-entry="${esc(r.tags.join('|'))}" data-search="${esc(r.search)}">${render(r)}</div>`)
 return `<div class="directory"><div class="filters">
 <label>Search<input type="search" placeholder="${searchLabel}" autocomplete="off"></label>
 <label>Filter<select><option value="">All</option>${list(filters,v=>`<option value="${esc(v)}">${esc(v)} (${records.filter(r=>r.tags.includes(v)).length})</option>`)}</select></label>
 <output aria-live="polite">${records.length} shown</output></div>${entries}
 <p class="empty" ${records.length?'hidden':''}>No matching records.</p></div>`
}
function filterDirectory(dir,preset){
 const input=dir.querySelector('input[type=search]'),select=dir.querySelector('.filters select')
 if(preset!==undefined){input.value='';select.value=preset}
 const term=input.value.toLowerCase().trim()
 let count=0
 for(const row of dir.querySelectorAll('[data-entry]')){
  row.hidden=!row.dataset.search.toLowerCase().includes(term)||!!select.value&&!row.dataset.entry.split('|').includes(select.value)
  if(!row.hidden)count++
 }
 dir.querySelector('output').textContent=count+' shown'
 dir.querySelector(':scope > .empty').hidden=count>0
}
app.oninput=e=>{
 if(e.target.closest('.filters'))filterDirectory(e.target.closest('.directory'))
}
function projectDirectory(projects,work){
 const records=projects.map(p=>{
  const entries=work.filter(w=>w.p===p)
  const late=entries.filter(w=>w.when==='Overdue').length
  const tags=p.closed?['Archived']:['Active',...(late?['Overdue']:[])]
  return {p,late,next:entries[0]?.i.day,tags,search:[p.business,p.name,...p.campaigns.map(c=>c.name)].join(' ')}
 })
 return directory(records,['Active','Overdue','Archived'],'Client, project or campaign',({p,late,next})=>
  project(p,p.closed?'':`<small>${p.campaigns.length} campaigns · ${p.people.length} members · ${next?'Next due '+esc(next):'No open dates'}${late?' · <strong class="late">'+late+' overdue</strong>':''}</small>`))
}
function missedFollowup(l,today){
 const due=l.followups?.[0]?.due
 return !!due&&due<today&&!['lost','won'].includes(l.stage)
}
function leadDirectory(leads,owners,today){
 return directory(leads.map(l=>({l,tags:[l.stage,...(missedFollowup(l,today)?['Missed follow-up']:[])],search:[l.business,l.name,l.email,l.service,l.reference,l.followups?.[0]?.email].join(' ')})),
  ['new','contacted','qualified','won','lost','Missed follow-up'],'Client, contact, owner, service or reference',({l})=>lead(l,owners))
}
function workDirectory(entries,review){
 const records=entries.map(w=>({...w,tags:[w.when,w.i.status?'Post':'Task',stageNames[w.i.status]||'Task'],
  search:[w.p.business,w.p.name,w.c.name,w.i.title,w.owner,w.i.day,w.reviewDue,w.i.channel].join(' ')}))
 const options=review?['Internal review','With client','Changes requested']:['Overdue','Today','Next 7 days','Later','Task','Post','Scheduled','Failed']
 return directory(records,options,'Project, item, owner or date',workLink)
}
function workload(entries){
 const totals=new Map()
 for(const {i,owner} of entries){
  const start=new Date(i.day+'T12:00:00')
  start.setDate(start.getDate()-(start.getDay()+6)%7)
  const week=localDay(start),key=week+' '+owner
  if(!totals.has(key))totals.set(key,{week,owner,tasks:0,posts:0})
  const row=totals.get(key)
  if(i.status)row.posts++
  else row.tasks++
 }
 const rows=[...totals.values()].sort((a,b)=>a.week.localeCompare(b.week)||a.owner.localeCompare(b.owner))
 return box('workload','Open workload by week',rows.length?`<ul>${list(rows,r=>
  `<li>Week of ${esc(r.week)} · ${esc(r.owner)} · ${r.tasks} tasks · ${r.posts} posts</li>`)}</ul>`:'<p>No open work.</p>')
}
function auditRows(rows){
 return list(rows,a=>`<li><time>${esc(a.created)}</time><span>${a.actor?'#'+a.actor:'System'} · ${esc(a.action)} ${esc(a.target)}${a.project_name?' · '+esc(a.project_name):''}${a.previous_day?' · '+esc(a.previous_day)+' → '+esc(a.next_day):''}</span></li>`)
}
function auditPanel(state){
 const projects=[['','All projects'],...state.projects.map(p=>[p.id,p.name])]
 const actions=[['','All actions'],...(state.auditActions||[]).map(action=>[action,action])]
 return `<form data-audit-filter>${select('project','Project',projects,'')}${select('action','Action',actions,'')}
  ${optionalDate('from','From (UTC)')}${optionalDate('through','Through (UTC)')}
  <button type="submit">Filter activity</button></form>
  <ul data-audit-rows>${auditRows(state.audit)||'<li>No activity yet.</li>'}</ul>
  <button type="button" data-audit-more data-next="${esc(state.auditNext)}" ${state.auditNext?'':'hidden'}>Load older activity</button>`
}
function dashboard(state){
 const active=state.projects.filter(p=>!p.closed)
 const campaigns=active.flatMap(p=>p.campaigns.map(c=>({p,c})))
 const posts=campaigns.flatMap(({p,c})=>c.items.map(i=>({p,c,i})))
 const reviews=posts.filter(({p,i})=>admin?i.status==='internal':
  p.role==='reviewer'&&i.status==='client'&&(!i.versions[0]?.review||i.versions[0].review.assignedToYou))
 const tasks=campaigns.flatMap(({p,c})=>(c.tasks||[]).filter(t=>!t.done).map(t=>({p,c,i:t})))
 const queue=[...reviews,...tasks].sort((a,b)=>a.i.day.localeCompare(b.i.day))
 const desk=admin?adminWork(posts,tasks):null
 const views=[['overview','Overview'],...(admin?[['inquiries','Inquiries']]:[]),['projects','Projects'],...(admin?[['deadlines','Deadlines'],['approvals','Approvals']]:[]),['activity',admin?'Activity':'Notifications']]
 const stats=[['projects',active.length,'Active projects'],['projects',campaigns.length,'Campaigns'],['calendar',posts.length,'Visible posts']]
 const activity=admin?auditPanel(state):
  list(state.notifications,n=>{
   const shortcut=n.task?viewButton('projects','Open task','data-open="t'+n.task+'"'):
    n.item?viewButton('projects','Open post','data-open="i'+n.item+'"'):''
   return `<li><time>${esc(n.created)}</time><span>${esc(n.name)} · ${esc(noticeLabels[n.action]||n.action)}</span>${shortcut}</li>`
  })
 const rows=(entries,task)=>list(entries,({p,c,i})=>viewButton('projects',
  `<span><strong>${esc(i.title)}</strong><small>${esc(p.business)} / ${esc(c.name)}</small></span><time>${esc(i.day)}</time><span class="tag">${task?'Task':esc(i.status)}</span><b aria-hidden="true">↗</b>`,
  'data-open="'+(task?'t':'i')+i.id+'"'))
 const hasTeam=admin||active.some(p=>p.role==='team')
 return `${state.demo?'<p class="demo-banner"><strong>Practice Studio</strong> · All records here are fictional. Changes reset when the demo restarts.</p>':''}<div class="shell ${admin?'agency':''}"><aside>
 <div class="eyebrow">Studio</div>
 <nav aria-label="Studio">${list(views,([key,label])=>viewButton(key,icon(key)+label,'aria-pressed="'+(key===current)+'"'))}</nav>
 <div class="account"><strong>${admin?'Agency admin':'Studio member'} · #${user.id}</strong>
 <small>${esc(user.email)}</small>${form('logout','Sign out')}</div></aside>
 <div class="panes">
 <section data-pane="overview" ${current==='overview'?'':'hidden'}>
 <div class="welcome"><div class="label"><i></i>Buzz Lift Studio</div><h1 tabindex="-1">${admin?'Agency overview':'Overview'}<em>.</em></h1><div class="cosmos" aria-hidden="true">
<div class="orbit"></div><div class="orbit second"></div>
<div class="spin"><img width="1152" height="1152" src="/lift.png" alt="" fetchpriority="high"></div>
<div class="spark s1"></div><div class="spark s2"></div><div class="spark s3"></div>
</div></div>
 ${admin?adminOverview(state,active,desk):`<div class="stats">${list(stats,([key,n,title])=>viewButton(key,`<strong>${n}</strong><span>${title}</span><b aria-hidden="true">↗</b>`))}</div>

 <div class="queue"><h2>Needs attention</h2><p>Pending reviews${hasTeam?' and open tasks':''}</p>
 ${queue.length?queue.map(entry=>rows([entry],!entry.i.status)).join(''):'<p class="empty">Nothing waiting for you.</p>'}</div>`}
 <div class="queue"><h2 tabindex="-1" id="calendar">Content calendar</h2><p>Visible posts by date</p>
 ${rows(posts.sort((a,b)=>a.i.day.localeCompare(b.i.day)),false)||'<p class="empty">No posts to show yet.</p>'}</div>
 </section>
 <section data-pane="projects" ${current==='projects'?'':'hidden'}>
 <h1 tabindex="-1">Projects</h1><p>Open a project for onboarding, assets and campaigns.</p>
 ${admin?projectDirectory(state.projects,desk.work):list(state.projects,p=>project(p))||'<p class="empty">No projects yet.</p>'}</section>
 ${admin?`<section data-pane="inquiries" ${current==='inquiries'?'':'hidden'}><h1 tabindex="-1">Inquiries</h1><p>${state.leads.length} total · Review each brief and update its stage.</p>${leadDirectory(state.leads,state.leadOwners||[],desk.today)}</section>
 <section data-pane="deadlines" ${current==='deadlines'?'':'hidden'}><h1 tabindex="-1">Deadlines</h1>
 <p>Open task deadlines and unpublished post dates, earliest first. Dates use your local calendar.</p>
 ${workload(desk.work)}${workDirectory(desk.work,false)}</section>
 <section data-pane="approvals" ${current==='approvals'?'':'hidden'}><h1 tabindex="-1">Approvals</h1>
 <p>Open the current version to review it. Only client reviewers can give final approval.</p>
 ${workDirectory(desk.approvals,true)}</section>`:''}
 <section data-pane="activity" ${current==='activity'?'':'hidden'}><h1 tabindex="-1">${admin?'Activity':'Notifications'}</h1><p>Recent updates · UTC</p>${admin?activity:`<ul>${activity||'<li>No activity yet.</li>'}</ul>`}</section>
 </div></div>`
}
app.onclick=e=>{
 const more=e.target.closest('[data-audit-more]')
 if(more&&!busy){loadActivity(more);return}
 const button=e.target.closest('button[data-view]')
 if(!button||busy)return
 if(button.dataset.view==='calendar'){
  const heading=document.getElementById('calendar')
  heading.focus({preventScroll:true})
  heading.scrollIntoView({block:'start'})
  return
 }
 current=button.dataset.view
 for(const el of app.querySelectorAll('[data-pane]'))el.hidden=el.dataset.pane!==current
 for(const el of app.querySelectorAll('nav button'))el.setAttribute('aria-pressed',String(el.dataset.view===current))
 const directory=app.querySelector('[data-pane]:not([hidden]) .directory')
 if(directory)filterDirectory(directory,button.dataset.preset||'')
 const item=document.getElementById(button.dataset.open||'')
 if(item?.id.startsWith('i')){
  const version=item.querySelector('details[id^=v]')
  if(version)version.open=true
 }
 for(let node=item;node;node=node.parentElement.closest('details'))node.open=true
 const target=item?.querySelector('summary')||app.querySelector('[data-pane]:not([hidden]) h1')
 target.focus({preventScroll:true})
 target.scrollIntoView({block:'start'})
}
async function refresh(){
 const opened=[...document.querySelectorAll('details[open]')].map(d=>d.id)
 let state
 try{state=await api('state')}catch(e){
  if(e.code!==401)throw e
  current='overview'
  app.innerHTML=login()
  return
 }
 user=state.user
 admin=!!user.admin
 app.innerHTML=dashboard(state)
 for(const key of opened){const d=document.getElementById(key);if(d)d.open=true}
}
let busy=false
async function loadActivity(trigger){
 const filter=app.querySelector('[data-audit-filter]')
 const more=app.querySelector('[data-audit-more]')
 const rows=app.querySelector('[data-audit-rows]')
 const params=new URLSearchParams(trigger===more?more.dataset.filters||'':new FormData(filter))
 if(trigger===more)params.set('before',more.dataset.next)
 busy=true
 trigger.disabled=true
 try{
  const result=await api('activity?'+params)
  const html=auditRows(result.rows)
  if(trigger===more)rows.insertAdjacentHTML('beforeend',html)
  else{
   rows.innerHTML=html||'<li>No matching activity.</li>'
   more.dataset.filters=params.toString()
  }
  more.dataset.next=result.next??''
  more.hidden=!result.next
  message(result.rows.length+' activity entries loaded.')
  if(trigger===more&&more.hidden)notice.focus()
 }catch(error){message(error.message,true)}
 finally{trigger.disabled=false;busy=false}
}
function changed(form){
 return [...form.elements].some(el=>{
  if(el.type==='checkbox')return el.checked!==el.defaultChecked
  if(el.type==='select-one'){
   const initial=[...el.options].findIndex(o=>o.defaultSelected)
   return el.selectedIndex!==Math.max(0,initial)
  }
  return el.defaultValue!==undefined&&el.value!==el.defaultValue
 })
}
app.onsubmit=async e=>{
 e.preventDefault()
 const f=e.target,action=f.dataset.action,button=f.querySelector('button'),key=f.closest('details')?.id
 if(busy||button.disabled)return
 if(f.hasAttribute?.('data-audit-filter')){await loadActivity(button);return}
 if([...app.querySelectorAll('form')].some(other=>other!==f&&!other.hasAttribute?.('data-audit-filter')&&changed(other))&&
    !confirm('Continuing will discard unsaved changes in another form. Continue?'))return
 const fields=new FormData(f),data=Object.fromEntries(fields)
 if(action==='bulkAssign'){
  const entries=fields.getAll('selection').map(value=>JSON.parse(value))
  if(!data.owner||!entries.length||entries.length>30){message('Choose a team member and select between 1 and 30 assignments.',true);return}
  if(entries.some(entry=>String(entry.owner)===data.owner)){message('Deselect work already assigned to that team member.',true);return}
  const assignee=f.elements.owner.selectedOptions[0].textContent
  if(!confirm('Assign the following work to '+assignee+'?\n\n'+entries.map(entry=>'• '+entry.title).join('\n')))return
  delete data.selection
  data.entries=entries
 }
 busy=true
 app.inert=true
 button.disabled=true
 const success=action==='login'?'Signed in.':action==='logout'?'Signed out.':'Saved.'
 message(action==='login'?'Signing in…':action==='logout'?'Signing out…':'Saving…')
 let saved=false
 try{
  if(data.file){
   if(data.file.size>2097152)throw Error('Choose an image up to 2 MiB.')
   data.name=data.file.name
   data.data=await new Promise((resolve,reject)=>{
    const r=new FileReader()
    r.onload=()=>resolve(r.result.split(',')[1])
    r.onerror=()=>reject(Error('Could not read file.'))
    r.readAsDataURL(data.file)
   })
   delete data.file
  }
  await api(['login','logout'].includes(action)?action:'change',{...data,action})
  saved=true
  if(action==='logout'||action==='login')app.replaceChildren()
  await refresh()
  message(success)
  const parent=document.getElementById(key)
  app.inert=false
  if(parent)parent.querySelector('summary').focus()
  else notice.focus()
 }catch(err){
  const unconfirmed=action==='login'?'Could not confirm sign-in. Check your connection and try again.':
   action==='logout'?'Could not confirm sign-out. Check your connection and try again.':
   'Save unconfirmed. Your input is preserved. Check before retrying.'
  message(saved?success+' Reload to refresh the view.':err instanceof TypeError?unconfirmed:err.message,true)
  notice.focus({preventScroll:true})
 }finally{
  app.inert=false
  busy=false
  if(!saved)button.disabled=false
 }
}
refresh().catch(()=>message('Could not load the studio. Reload to retry.',true))
