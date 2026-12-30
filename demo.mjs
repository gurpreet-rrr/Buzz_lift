import {once} from 'node:events'
import {readFileSync} from 'node:fs'
import {randomUUID} from 'node:crypto'
import {pathToFileURL} from 'node:url'
import {agency} from './server.mjs'

const password='BuzzLiftPractice2026!'
const accounts={
 admin:'admin@buzz-demo.test',
 creator:'creator@buzz-demo.test',
 reviewer:'reviewer@buzz-demo.test',
 otherReviewer:'other-reviewer@buzz-demo.test'
}

function dayOffset(offset){
 const date=new Date()
 date.setDate(date.getDate()+offset)
 const month=String(date.getMonth()+1).padStart(2,'0')
 const day=String(date.getDate()).padStart(2,'0')
 return `${date.getFullYear()}-${month}-${day}`
}

export async function startDemo(port=3031){
 const app=agency(':memory:',{}, {demo:true})
 try{
  app.server.listen(port,'127.0.0.1')
  await once(app.server,'listening')
  const origin='http://127.0.0.1:'+app.server.address().port
  async function request(path,{body,cookie,code=200}={}){
   const response=await fetch(origin+path,{
    method:body?'POST':'GET',
    headers:{origin,...(body?{'Content-Type':'application/json'}:{}),...(cookie?{cookie}:{})},
    body:body?JSON.stringify(body):undefined
   })
   const result=await response.json()
   if(response.status!==code)throw Error(`Demo seed ${path} ${body?.action||''} returned ${response.status}. ${result.error||''}`)
   return {result,cookie:response.headers.get('set-cookie')?.split(';')[0]}
  }
  const login=async name=>(await request('/login',{body:{email:accounts[name],password}})).cookie
  app.setup(accounts.admin,password,true)
  const admin=await login('admin')
  const state=async (cookie=admin)=>(await request('/state',{cookie})).result
  const change=async (action,fields,cookie=admin)=>request('/change',{body:{action,...fields},cookie})

  const samples=[
   ['Paper Kite Bakery','Social management','We need a one-channel Instagram pilot for our bakery launch, using our supplied photos. We want captions and a small calendar that we can approve before publishing.','won'],
   ['Quiet Harbor Books','Strategy','We want to plan a small reading campaign for next month.','won'],
   ['Moss Street Cafe','Social management','We need help planning posts for a fictional cafe.','new'],
   ['Copper Finch Ceramics','Paid social','We want to discuss an optional campaign for a small workshop.','contacted'],
   ['Orbit Garden Supply','Strategy','We would like a simple campaign brief for a sample event.','qualified']
  ]
  for(const [business,service,message,stage] of samples){
   const {result}=await request('/inquire',{
    body:{name:'Sample contact',email:'visitor@buzz-demo.test',business,service,message,requestId:randomUUID()},
    code:201
   })
   const lead=(await state()).leads.find(lead=>lead.reference===result.reference)
   if(business==='Paper Kite Bakery'){
    await change('leadFollowup',{lead:lead.id,previous:'new',owner:(await state()).user.id,due:dayOffset(-1)})
    await change('leadNote',{lead:lead.id,previous:'new',body:'Fictional pilot scope: one Instagram account, supplied photos, two graphics, one carousel, captions, review in Studio, and a short results review. The sample client accepted the scope in writing and the sample agency owner approved the start. No payment was collected.'})
   }
   if(stage!=='new')await change('stage',{lead:lead.id,previous:'new',stage:stage==='won'?'qualified':stage})
   if(stage==='won')await change('stage',{lead:lead.id,previous:'qualified',stage:'won',name:'Demo · '+business})
  }

  const projects=(await state()).projects
  const bakery=projects.find(p=>p.business==='Paper Kite Bakery')
  const books=projects.find(p=>p.business==='Quiet Harbor Books')
  for(const [account,project,role] of [['creator',bakery.id,'team'],['reviewer',bakery.id,'reviewer'],['otherReviewer',books.id,'reviewer']]){
   await change('member',{project,email:accounts[account],role})
   app.setup(accounts[account],password)
  }
  const creator=await login('creator')
  const reviewer=await login('reviewer')
  const project=bakery.id
  await change('profile',{project,revision:0,goals:'Help people nearby discover the bakery and understand when to visit.',brand:'Fictional bakery. Use a welcoming tone and the photos the client supplies.'},reviewer)
  await change('projectDelivery',{project,previous:'',day:dayOffset(10)})
  await change('milestone',{project,name:'Client review of the launch content',day:dayOffset(2)})
  await change('asset',{project,name:'sample-brand-image.jpg',data:readFileSync(new URL('./buzz-reel-poster.jpg',import.meta.url)).toString('base64')},creator)
  await change('campaign',{project,name:'First week launch',brief:'Practice the Instagram pilot: plan posts from supplied photos, write captions, collect approval in Studio, record a mock publication, and review the available native metrics. The extra drafts in this demo let you try different review and scheduling states.'})
  await change('campaign',{project:books.id,name:'Sample reading campaign',brief:'Separate client workspace for checking access.'})

  const bakeryState=(await state()).projects.find(p=>p.id===project)
  const campaign=bakeryState.campaigns[0].id
  const owner=bakeryState.people.find(m=>m.email===accounts.creator).user
  const clientReviewer=bakeryState.people.find(m=>m.email===accounts.reviewer).user
  const asset=bakeryState.assets[0].id
  await change('task',{project,campaign,owner,title:'Check the launch captions',day:dayOffset(-1)})
  await change('task',{project,campaign,owner,title:'Choose an image for week two',day:dayOffset(5)})

  async function post(title,target,offset,body=`Sample caption for ${title}. Keep it friendly and use a clear next step.`){
   await change('item',{project,campaign,title,owner,asset,day:dayOffset(offset),channel:'Instagram',body})
   async function current(){
    const snapshot=await state()
    return snapshot.projects.find(p=>p.id===project).campaigns.find(c=>c.id===campaign).items.find(i=>i.title===title)
   }
   async function step(action,cookie,extra={}){
    const item=await current()
    const version=item.versions[0]
    const publication=version.publications.at(-1)?.id
    await change(action,{project,campaign,item:item.id,version:version.id,status:item.status,publication,reviewRevision:version.review?.revision,...extra},cookie)
   }
   if(target==='draft')return
   await step('submit',creator)
   if(target==='internal')return
   await step('approve',admin,{reviewer:clientReviewer,due:dayOffset(2)})
   if(target==='client')return
   if(target==='changes'){
    await step('comment',reviewer,{body:'Sample feedback. Please make the opening line shorter.'})
    await step('changes',reviewer,{reason:'Please make the opening line shorter.'})
    return
   }
   await step('approve',reviewer)
   if(target==='approved')return
   await step('schedule',creator,{day:dayOffset(offset),time:'14:00 IST'})
   if(target==='scheduled')return
   if(target==='failed')await step('failed',admin,{detail:'Sample incident. No social platform was contacted.'})
   if(target==='published'){
    await step('published',creator,{detail:'DEMO-POST-001 · Fictional publication record only'})
    await step('metric',creator,{name:'Views',day:dayOffset(0),value:120})
   }
  }

  await post('Behind the scenes','draft',3,'Reel concept using supplied bakery footage. Open on the first tray coming out of the oven. Cut to the team setting up the counter, then finish on the bakery name and opening hours. Caption draft: A little flour, a lot of early mornings. Come see what came out of the oven.')
  await post('Opening day carousel','internal',1,'Slide 1: Your new neighborhood bakery is opening. Slide 2: Meet the team behind the counter. Slide 3: Save our opening hours. Caption draft: Paper Kite Bakery is getting ready to welcome you. Save this post so you know when to stop by.')
  await post('Meet the bakery team','client',2)
  await post('Weekend menu','changes',4)
  await post('First week reminder','approved',5)
  await post('Opening hours update','scheduled',6)
  await post('Practice retry','failed',0)
  await post('Welcome post','published',-2)
  await change('report',{project,campaign,summary:'The welcome post recorded 120 sample views. In the next round, try a clearer opening hook and compare views and saves once enough data is available. All metrics are fictional.'})
  return {origin,server:app.server,db:app.db,accounts,password}
 }catch(error){
  await new Promise(resolve=>app.server.close(resolve))
  app.db.close()
  throw error
 }
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const demo=await startDemo()
 console.log('Buzz Lift Practice Studio '+demo.origin+'/studio')
 console.log('Admin login '+demo.accounts.admin)
 console.log('Practice password '+demo.password)
}
