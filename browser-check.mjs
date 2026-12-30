// Build an offline test fixture from the real pages, with a simulated studio session.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
const read=f=>readFileSync(f,'utf8')
const pages=['index.html','studio.html','studio.html'].map((file,index)=>read(file)
 .replace('/bloom.svg','data:image/svg+xml;base64,'+Buffer.from(read('bloom.svg')).toString('base64'))
 .replace(/<link rel="stylesheet" href="\/((?:style|public)\.css)">/g,(_,sheet)=>'<style>'+read(sheet)+'</style>')
 .replace(/<script.*?<\/script>/,'')
 .replace('</body>',index?`<script>
 window.fetch=async()=>${index===2?"({status:401,ok:false,json:async()=>({error:'Sign in'})})":"fixture()"}
 const fixture=()=>({ok:true,json:async()=>({user:{admin:1,email:'fixture@example.test',id:1},leads:[{id:1,business:'Fixture lead',name:'Test contact',email:'lead@example.test',stage:'new',service:'Strategy',created:'2026-12-01 10:00:00',history:[]}],audit:[],projects:[{id:1,name:'Example',business:'Test',people:[{user:2,email:'writer@example.test',role:'team'}],assets:[],campaigns:[{id:1,name:'Plan',brief:'Brief',tasks:[{id:1,owner:2,title:'Test assignment',day:'2026-12-01',done:0}],items:[{id:1,owner:2,title:'Post',day:'2027-01-01',channel:'Social',status:'internal',versions:[{id:1,body:'Draft',comments:[],approvals:[],publications:[]}]}],reports:[]}]}]})})
 ${read('studio.js')}
 </script></body>`:`<script>
 window.fetch=async()=>({ok:false,json:async()=>({error:'Fixture rejection'})})
 ${read('site.js')}
 </script></body>`)
 .replace(/\/(lift\.png|buzz-reel(?:-poster)?\.(?:mp4|jpg)|buzz-assistant\.jpg)/g,'../$1')
 .replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;'))
mkdirSync('.browser',{recursive:true})
writeFileSync('.browser/check.html','<!doctype html><meta charset="utf-8"><title>Pending</title>'+
 [320,390,768,1024,1440].map(w=>pages.map(page=>'<iframe width="'+w+'" height="760" srcdoc="'+page+'"></iframe>').join('')).join('')+
 `<script>
 onload=async()=>{
  let count=0
  const failures=[]
  for(const frame of document.querySelectorAll('iframe')){
   const d=frame.contentDocument
   const check=(pass,label)=>{count++;if(!pass)failures.push(frame.width+' '+(d.querySelector('.login')?'login':d.querySelector('#app')?'dashboard':'home')+' '+label+' '+d.documentElement.scrollWidth)}
   const login=d.querySelector('form[data-action=login]')
   const win=frame.contentWindow
   const reduced=win.matchMedia('(prefers-reduced-motion:reduce)').matches
   const cosmos=d.querySelector('.cosmos')
   if(cosmos){
    const animation=win.getComputedStyle(cosmos).animationName
    check(reduced?animation==='none':animation==='unfurl','motion preference')
   }
   check(win.getComputedStyle(d.querySelector('.top')).position==='sticky','navigation')
   const panel=d.querySelector('article')
   if(panel){
    check(win.getComputedStyle(panel).position==='static','service grid')
    check([...d.querySelectorAll('#services .deck > article')].map(article=>article.id).join(',')==='strategy,creation,management,reporting','four core service panels')
    check(d.querySelector('#paid.service-extra a')?.hash==='#contact','paid planning is a separate inquiry')
    check(d.querySelector('.hero .hot')?.hash==='#contact'&&d.querySelector('.hero .under')?.hash==='#work','homepage conversion and proof links')
    for(const title of d.querySelectorAll('article h3')){
     check(title.scrollWidth<=title.clientWidth,'service heading fit')
     title.closest('article').scrollIntoView({block:'start'})
     const rect=title.getBoundingClientRect()
     check(rect.top>=d.querySelector('.top').getBoundingClientRect().bottom&&rect.bottom<=win.innerHeight,'heading clears header')
    }
    win.scrollTo(0,0)
    if(reduced)check(!d.getAnimations().length,'no animations')
   }
   if(cosmos)check(d.querySelector('.spin img').naturalWidth===1152,'flower')
   check(d.documentElement.scrollWidth<=d.documentElement.clientWidth,'initial overflow')
   if(d.querySelector('.shell')){
    d.querySelector('button[data-view="calendar"]').click()
    check(d.activeElement.id==='calendar','calendar focus')
    const adminNav=key=>d.querySelector('aside nav [data-view="'+key+'"]').click()
    const pane=key=>d.querySelector('[data-pane="'+key+'"]')
    d.querySelector('button[data-preset=new]').click()
    check(pane('inquiries').querySelector('select').value==='new','lead stage shortcut')
    const search=pane('inquiries').querySelector('input[type=search]')
    search.value='absent'
    search.dispatchEvent(new win.Event('input',{bubbles:true}))
    check(d.querySelector('#l1').parentElement.hidden,'lead search')
    adminNav('deadlines')
    const filter=pane('deadlines').querySelector('select')
    filter.value='Task'
    filter.dispatchEvent(new win.Event('input',{bubbles:true}))
    check(pane('deadlines').querySelector('[data-open=i1]').parentElement.hidden,'post filtered out')
    pane('deadlines').querySelector('[data-open=t1]').click()
    check(d.querySelector('#t1').open&&d.querySelector('[data-action=rescheduleTask]'),'task navigation')
    adminNav('approvals')
    check(pane('approvals').querySelector('[data-open=i1]').textContent.includes('Internal review'),'internal review label')
    const jump=pane('approvals').querySelector('[data-open="i1"]')
    jump.focus()
    check(d.activeElement===jump,'review link focus')
    jump.click()
    check(d.querySelector('#i1').open&&d.activeElement===d.querySelector('#i1 summary'),'review navigation')
    check(d.querySelector('#v1').open,'current copy expanded')
    for(const tab of d.querySelectorAll('aside nav button')){
     tab.click()
     check(d.documentElement.scrollWidth<=d.documentElement.clientWidth,'pane width '+tab.dataset.view)
     check(!d.querySelector('[data-pane="'+tab.dataset.view+'"]').hidden,'navigation')
    }
    d.querySelector('nav [data-view="projects"]').click()
   }
   for(const el of d.querySelectorAll('details'))el.open=true
   check(d.documentElement.scrollWidth<=d.documentElement.clientWidth,'overflow')
   if(login)check(!login.checkValidity(),'empty login')
   else if(d.querySelector('#app')){
    check(d.body.textContent.includes('Approve for client review')&&d.querySelector('#i1'),'studio')
    check(d.querySelector('[name=revision]'),'profile revision field')
   }
   else {
    check(!d.querySelector('form').checkValidity(),'empty form')
    check(!d.querySelector('form[action="/inquire"] button').disabled,'inquiry initialized')
    check(d.querySelector('img').naturalWidth>0,'illustration loaded')
    check(d.querySelector('a').hash==='#main','skip link')
   }
   for(const el of d.querySelectorAll('input:not([type=hidden]),select,textarea,button,summary,a')){
    if(!el.getClientRects().length)continue
    el.focus({preventScroll:true})
    check(d.activeElement===el&&el.tabIndex>=0,'focus '+el.tagName)
    if(el.labels)check(el.labels.length||el.tagName==='BUTTON'&&el.textContent.trim(),'label')
   }
   const app=d.querySelector('#app')
   if(login)continue
   if(app){
    let writes=0
    frame.contentWindow.fetch=async(path)=>{
     if(path==='/state')throw Error('Offline')
     writes++
     return {ok:true,json:async()=>({ok:true})}
    }
    const target=d.querySelector('form[data-action=approve]')
    await app.onsubmit({target,preventDefault(){}})
    await app.onsubmit({target,preventDefault(){}})
    check(writes===1&&target.querySelector('button').disabled&&d.querySelector('#notice').textContent.includes('Reload'),'committed save retry')
   }else{
    const form=d.querySelector('form')
    form.elements.message.value='Preserve this input.'
    await form.onsubmit({preventDefault(){}})
    check(form.elements.message.value==='Preserve this input.'&&!form.elements.message.disabled&&d.querySelector('strong').textContent==='Fixture rejection','inquiry rejection')
    const launch=d.querySelector('#ask-buzz'),dialog=d.querySelector('#buzz-chat')
    const video=d.querySelector('#buzz-reel')
    check(!!video&&video.muted&&video.playsInline&&video.src.endsWith('/buzz-reel.mp4'),'inline silent film')
    check(video.poster.endsWith('/buzz-reel-poster.jpg')&&!d.querySelector('#reel-toggle').hidden,'visible film controls and poster')
    check(!reduced||video.paused,'reduced motion leaves film paused')
    check(!d.querySelector('header').contains(launch)&&win.getComputedStyle(launch).position==='fixed','floating AI launcher')
    check(d.querySelectorAll('#work .work-card').length===2&&d.querySelectorAll('footer a').length>=8,'work and footer links')
    const chat=dialog.querySelector('form'),question=chat.querySelector('textarea')
    const status=dialog.querySelector('[role=status]')
    const tick=()=>new Promise(resolve=>setTimeout(resolve,0))
    const escape=()=>dialog.dispatchEvent(new win.KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}))
    const calls=[]
    let available=false,answer
    win.fetch=async(path,opts)=>{
     calls.push({path,opts})
     if(path==='/assistant/status')return {ok:true,json:async()=>({available,disclosure:'Test only'})}
     if(answer)return {ok:true,json:async()=>answer}
     throw new TypeError('Test connection failure')
    }
    launch.focus()
    launch.click()
    check(dialog.open&&d.activeElement.id==='buzz-close','close focus found '+d.activeElement.tagName+' '+d.activeElement.id)
    const panel=dialog.getBoundingClientRect()
    check(panel.width<=420&&panel.height<win.innerHeight&&d.documentElement.clientWidth-panel.right<=16&&panel.bottom<=launch.getBoundingClientRect().top,'compact corner panel above launcher')
    await tick()
    check(d.activeElement===dialog.querySelector('#buzz-close'),'focus after status request')
    check(chat.hidden&&status.textContent.includes('unavailable')&&calls.length===1,'unavailable with no message')
    check(dialog.scrollWidth<=dialog.clientWidth,'unavailable fits')
    escape()
    check(!dialog.open&&d.activeElement===launch,'Escape restores focus')
    available=true
    launch.click()
    await tick()
    const send=chat.querySelector('[type=submit]'),thread=dialog.querySelector('#buzz-thread')
    const welcome=dialog.querySelector('.chat-welcome'),scroll=dialog.querySelector('.chat-scroll')
    check(!chat.hidden&&send.disabled,'empty composer with disabled send')
    check(dialog.scrollWidth<=dialog.clientWidth,'composer fits')
    check(send.getAttribute('aria-label')==='Send message','labelled send action')
    const starter=dialog.querySelector('[data-prompt="How do approvals work?"]')
    starter.click()
    check(question.value==='How do approvals work?'&&!send.disabled&&d.activeElement===question,'starter question fills composer')
    for(const control of dialog.querySelectorAll('input,textarea,button,a')){
     control.focus()
     check(d.activeElement===control&&control.tabIndex>=0,'chat keyboard controls')
    }
    question.value='x'.repeat(400)
    question.dispatchEvent(new win.Event('input'))
    const countLabel=chat.querySelector('#buzz-count')
    check(!countLabel.hidden&&countLabel.textContent==='400 / 400','character limit feedback')
    question.value=''
    chat.requestSubmit()
    check(calls.length===2,'empty question stays local')
    question.value='How do approvals work?'
    chat.requestSubmit()
    const typing=dialog.querySelector('#buzz-typing')
    check(!typing.hidden&&status.textContent.includes('preparing a reply'),'pending reply shows typing dots')
    await tick()
    check(calls.length===3&&calls.every(c=>c.opts.credentials==='omit'),'chat omits credentials')
    check(typing.hidden&&status.textContent.includes('unavailable')&&!question.disabled&&question.value,'failed request hides typing dots and retains text')
    const beforeEnter=calls.length
    question.dispatchEvent(new win.KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}))
    await tick()
    check(calls.length===beforeEnter+1&&status.textContent.includes('unavailable'),'Enter sends without losing a failed draft')
    check(welcome.hidden&&thread.children.length===1,'retry reuses the visitor message')
    answer={kind:'answer',topic:'process',sources:[{href:'#process',title:'Our process',text:'Our team reviews drafts first. '.repeat(55)}]}
    question.dispatchEvent(new win.KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}))
    await tick()
    check(thread.querySelector('.from-buzz a')?.getAttribute('href')==='#process'&&question.value===''&&send.disabled&&!status.textContent,'reply shows a source and resets the composer')
    const writtenReply=thread.lastElementChild
    check(writtenReply.classList.contains('chat-writing')!==reduced,'reply animation respects motion preference')
    const footerTop=chat.getBoundingClientRect().top
    scroll.scrollTop=scroll.scrollHeight
    check(scroll.scrollTop>0&&chat.getBoundingClientRect().top===footerTop,'long replies scroll independently of the composer')
    answer={kind:'message',text:'Hi! Ask me about Buzz Lift.'}
    question.value='hello'
    question.dispatchEvent(new win.Event('input'))
    chat.requestSubmit()
    await tick()
    check(thread.lastElementChild.textContent.includes(answer.text)&&!status.textContent,'greeting displays as a chat reply')
    check(JSON.parse(calls.at(-1).opts.body).topic==='process','follow-up carries approved topic')
    check(!writtenReply.classList.contains('chat-writing')&&win.getComputedStyle(writtenReply.querySelector('a')).visibility==='visible','sending another message completes the previous reveal')
    if(!reduced){
     await new Promise(resolve=>setTimeout(resolve,520))
     check(!thread.lastElementChild.querySelector('.chat-writing-preview'),'greeting finishes revealing its text')
    }
    dialog.querySelector('#buzz-clear').click()
    check(!question.value&&!thread.children.length&&!welcome.hidden&&d.activeElement===question,'new chat restores suggestions')
    question.value='Private fixture'
    dialog.querySelector('a[href="#contact"]').click()
    check(!dialog.open&&d.activeElement.id==='contact'&&form.elements.message.value==='Preserve this input.','manual handoff')
    check(!question.value,'closing clears chat')
    const requests=[]
    win.fetch=async(path,opts)=>{
     requests.push(JSON.parse(opts.body))
     if(requests.length===1)throw new TypeError('Lost inquiry response')
     return {ok:true,json:async()=>({ok:true,reference:'BL-BROWSER-TEST'})}
    }
    await form.onsubmit({preventDefault(){}})
    check(form.elements.message.value==='Preserve this input.','unconfirmed inquiry keeps the draft')
    await form.onsubmit({preventDefault(){}})
    check(typeof requests[0].requestId==='string'&&requests[0].requestId===requests[1].requestId,'inquiry retry reuses request ID')
    check(!form.elements.message.value&&form.querySelector('strong').textContent.includes('BL-BROWSER-TEST'),'inquiry displays receipt and clears the form')
   }
  }
  document.title=failures.length?'FAIL '+failures.slice(0,8).join(','):'PASS '+count+' checks '+(matchMedia('(prefers-reduced-motion:reduce)').matches?'reduced':'normal')
 }
 </script>`)
