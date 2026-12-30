// Characterization of the reviewed version. Observed gaps are evidence, not desired requirements.
// Run with node docs/audit-check.mjs. Uses synthetic identities and a fresh, disposable database.
import {agency} from '../server.mjs'
import {mkdtempSync,rmSync} from 'node:fs'
import {join} from 'node:path'
import {once} from 'node:events'
import {randomUUID} from 'node:crypto'
import assert from 'node:assert/strict'

const dir=mkdtempSync(join(process.cwd(),'.buzz-audit-'))
const path=join(dir,'fixture.sqlite')
let app,origin
async function open(){
 app=agency(path)
 app.server.listen(0,'127.0.0.1')
 await once(app.server,'listening')
 origin='http://127.0.0.1:'+app.server.address().port
}
async function stop(){
 if(app.server.listening)await new Promise(resolve=>app.server.close(resolve))
 app.db.close()
}
async function http(endpoint,cookie='',body=null,code=200){
 const res=await fetch(origin+'/'+endpoint,{method:body?'POST':'GET',headers:{cookie,origin,'content-type':'application/json'},body:body?JSON.stringify(body):undefined})
 assert.equal(res.status,code,endpoint+' '+(body?.action||'')+' actual '+res.status)
 if(endpoint==='login')return res.headers.get('set-cookie').split(';')[0]
 return res.json()
}
const state=cookie=>http('state',cookie)
const action=(cookie,action,fields={},code)=>http('change',cookie,{action,project:1,campaign:1,...fields},code)
const account=async(name,admin=false)=>{
 const email=name+'@example.test',password=randomUUID()
 app.setup(email,password,admin)
 return http('login','',{email,password})
}
const member=(email,role,project=1,code)=>action(owner,'member',{email:email+'@example.test',role,project},code)
const probe=(key,value)=>console.log(key+' '+JSON.stringify(value))
const one=sql=>app.db.prepare(sql).get()
let owner
try{
 await open()
 owner=await account('owner',true)
 const lead={name:'Sample',email:'sample@example.test',business:'Sample org',service:'Strategy',message:'Example campaign goals'}
 for(const n of [1,2]){
  const ack=await http('inquire','',lead,201)
  if(n===1)probe('A01 receipt keys',Object.keys(ack))
  await action(owner,'stage',{lead:n,previous:'new',stage:'qualified'})
  await action(owner,'stage',{lead:n,previous:'qualified',stage:'won',name:'Work '+n})
 }
 probe('A01 identical submissions, won without contracts or AM',one('SELECT count(*) leads,count(project) conversions FROM inquiries'))
 await member('maker','team')
 await member('review','reviewer')
 await member('other','reviewer',2)
 await member('second','reviewer')
 const maker=await account('maker'),review=await account('review'),other=await account('other'),second=await account('second')
 await action(owner,'campaign',{name:'Launch',brief:'Brief for first org'})
 const image={name:'shared.png',data:'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII='}
 await action(maker,'asset',image)
 await action(owner,'asset',{...image,project:2,name:'other.png'})
 await http('asset/2',review,null,403)
 await http('asset/1',other,null,403)
 await action(other,'profile',{goals:'sample',brand:'sample'},403)
 await action(other,'profile',{project:2,goals:'Org two',brand:'Another brand'})
 await action(review,'campaign',{name:'Unauthorized'},403)
 await action(review,'profile',{project:2,goals:'sample',brand:'sample'},403)
 await action(owner,'campaign',{project:2,name:'Other',brief:'Other brief'})
 const task={title:'First task',owner:2,day:'2027-01-01'}
 await action(owner,'task',task)
 const fields={...task,title:'Sample content',channel:'Social',body:'Copy',asset:1}
 await action(maker,'item',fields)
 await action(maker,'item',{...fields,title:'Second'})
 const post=(actor,actionName,status,extra={},code,item=1)=>action(actor,actionName,{item,version:item,status,...extra},code)
 await post(other,'comment','draft',{body:'x'},403)
 await post(other,'comment','draft',{project:2,campaign:2,body:'x'},403)
 const otherState=await state(other)
 assert.equal(otherState.projects.length,1)
 assert.equal(otherState.projects[0].id,2)
 assert.doesNotMatch(JSON.stringify(otherState),/Brief for first org|shared.png|Sample content/)
 assert.doesNotMatch(JSON.stringify(await state(review)),/Other brief|other.png|Org two/)
 probe('A02 two real reviewer sessions separate orgs and files','denied both directions')
 probe('A03 client before review', {assets:(await state(review)).projects[0].assets.length,posts:(await state(review)).projects[0].campaigns[0].items.length})
 probe('A04 assignment notices returned to assigned maker',(await state(maker)).notifications.map(n=>n.action))
 await member('maker','remove',1,400)
 await member('other','remove',2)
 assert.equal((await state(other)).projects.length,0)
 await action(other,'profile',{project:2,goals:'sample',brand:'sample'},403)
 await http('asset/2',other,null,403)
 await member('other','reviewer',2)
 probe('A05 blocked assigned removal, removed client denied then same session on regrant',(await state(other)).projects.length)
 await post(maker,'comment','draft',{body:'Shared fixture comment'})
 await post(maker,'submit','draft')
 await post(owner,'approve','internal')
 const v=(await state(review)).projects[0].campaigns[0].items[0].versions[0]
 probe('A06 pre-release comments shown after release',v.comments.length)
 await post(other,'approve','client',{},403)
 const results=await Promise.all([review,second].map(async cookie=>{
  const r=await fetch(origin+'/change',{method:'POST',headers:{cookie,origin,'content-type':'application/json'},body:JSON.stringify({project:1,campaign:1,item:1,version:1,status:'client',action:'approve'})})
  await r.text()
  return r.status
 }))
 assert.deepEqual(results.sort(),[200,409])
 probe('A07 concurrent client approvals',results)
 const schedule={day:'2027-02-01',time:'10:00 IST'}
 await post(maker,'schedule','approved',schedule)
 await post(maker,'published','scheduled',{publication:1,detail:'recorded'})
 const metric={name:'Example',day:task.day,value:0}
 for(let n=0;n<2;n++)await post(maker,'metric','published',metric)
 await action(owner,'report',{summary:'Fixture'})
 probe('A08 date changed and arbitrary success reference',one('SELECT day,detail FROM items JOIN versions ON item=items.id JOIN publications ON version=versions.id WHERE state=\'published\''))
 probe('A09 duplicate observations on shared report',(await state(review)).projects[0].campaigns[0].reports[0].metrics.length)
 await post(maker,'submit','draft',{},200,2)
 await post(owner,'approve','internal',{},200,2)
 await post(second,'changes','client',{},400,2)
 await post(second,'changes','client',{reason:'Please use the approved product description.'},200,2)
 probe('A10 change reason enforced and maker notices',{status:one('SELECT status FROM items WHERE id=2').status,actions:(await state(maker)).notifications.map(n=>n.action)})
 await member('maker','team',2)
 await post(maker,'edit','changes',{body:'New revision'},200,2)
 for(const [actor,actionName,status,otherFields] of [[maker,'submit','draft'],[owner,'approve','internal'],[second,'approve','client'],[maker,'schedule','approved',schedule]]){
  await post(actor,actionName,status,{version:3,...otherFields},200,2)
 }
 await action(owner,'close',{},409)
 const planned=one('SELECT max(id) id FROM publications WHERE version=3').id
 await post(owner,'cancelSchedule','scheduled',{version:3,publication:planned,detail:'Practice only. No external schedule exists.'},200,2)
 await action(maker,'done',{task:1})
 await action(owner,'close')
 await http('asset/1',review,null,403)
 assert.equal((await state(review)).projects.length,0)
 probe('A11 archived org',one("SELECT (SELECT count(*) FROM items WHERE status='scheduled') scheduled,(SELECT count(*) FROM tasks WHERE done=0) openTasks,(SELECT count(*) FROM memberships WHERE org=1) grants"))
 await stop()
 await open()
 await http('state',owner,null,401)
 assert.equal(one('SELECT count(*) n FROM inquiries').n,2)
 assert.equal(app.db.prepare('PRAGMA foreign_key_check').all().length,0)
 probe('A12 file database reopen, old session rejected',one('SELECT (SELECT count(*) FROM versions) versions,(SELECT count(*) FROM reports) reports,(SELECT count(*) FROM assets) assets'))
 const landing=await fetch(origin+'/?utm_source=fixture')
 probe('A13 anonymous tagged home HTTP status',landing.status)
 await landing.text()
 // Synthetic scale sample. Direct fixture seeding isolates read cost from write throttling.
 const observer=await account('observer','second-admin')
 const insert=app.db.prepare("INSERT INTO items(campaign,title,channel,day,owner) VALUES(2,'Synthetic','Social','2027-03-01',2)")
 const version=app.db.prepare("INSERT INTO versions(item,body,actor) VALUES(?,'Example',2)")
 let n=0
 for(const target of [0,100,500]){
  app.db.exec('BEGIN')
  while(n<target){version.run(insert.run().lastInsertRowid);n++}
  app.db.exec('COMMIT')
  const durations=[]
  let bytes
  for(let j=0;j<5;j++){
   const start=performance.now()
   const response=await fetch(origin+'/state',{headers:{cookie:observer}})
   assert.equal(response.status,200)
   bytes=(await response.arrayBuffer()).byteLength
   durations.push(performance.now()-start)
  }
  probe('A14 synthetic GET state',{additionalDrafts:n,bytes,medianMs:+durations.sort((a,b)=>a-b)[2].toFixed(1)})
 }
}finally{
 if(app?.db.isOpen)await stop()
 rmSync(dir,{recursive:true,force:true})
}
