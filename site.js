const form=document.querySelector('form[action="/inquire"]')
let inquiryAttempt
if(form)form.onsubmit=async event=>{
 event.preventDefault()
 const button=form.querySelector('button'), status=form.querySelector('strong')
 if(button.disabled)return
 button.disabled=true
 const inputs=Array.from(form.elements||[]).filter(el=>el!==button&&!el.disabled)
 status.textContent='Sending…'
 try{
  const fields=Object.fromEntries(new FormData(form))
  const signature=JSON.stringify(Object.entries(fields).map(([name,value])=>[
   name,name==='email'?value.trim().toLowerCase():value.trim()
  ]))
  if(inquiryAttempt?.signature!==signature){
   inquiryAttempt={signature,requestId:globalThis.crypto?.randomUUID?.()}
  }
  const body=JSON.stringify({...fields,requestId:inquiryAttempt.requestId})
  for(const el of inputs)el.disabled=true
  const response=await fetch('/inquire',{method:'POST',headers:{'Content-Type':'application/json'},body})
  const data=await response.json()
  if(response.ok){
   form.reset()
   inquiryAttempt=undefined
   status.textContent=data.reference?
    'Thanks! Your inquiry is saved for review. Reference '+data.reference+'.':
    'Thanks! Your inquiry is saved for review.'
  }else{
   if(response.status===409)inquiryAttempt=undefined
   status.textContent=data.error
  }
 }catch{status.textContent='Could not confirm receipt. Your details are still here. Check your connection and retry.'}
 finally{for(const el of inputs)el.disabled=false;button.disabled=false}
}
if(form)form.querySelector('button').disabled=false
const reel=document.querySelector('#buzz-reel')
if(reel?.tagName==='VIDEO')installReel(reel)

function installReel(video){
 const toggle=document.querySelector('#reel-toggle')
 const icon=toggle.querySelector('[aria-hidden]')
 const action=toggle.querySelector('.reel-action')
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)')
 const sync=()=>{
  const playing=!video.paused&&!video.ended
  action.textContent=video.ended?'Replay film':playing?'Pause film':'Play film'
  icon.textContent=playing?'Ⅱ':'▶'
 }
 const play=()=>video.play().catch(sync)
 for(const event of ['play','pause','ended'])video.addEventListener(event,sync)
 video.addEventListener('error',()=>{
  action.textContent='Film unavailable'
  icon.textContent=''
  toggle.disabled=true
  toggle.classList.add('failed')
 })
 toggle.hidden=false
 toggle.addEventListener('click',()=>{
  if(video.paused||video.ended){
   if(video.ended)video.currentTime=0
   play()
  }else video.pause()
 })
 reduced.addEventListener('change',event=>{if(event.matches)video.pause()})
 if(!reduced.matches)play()
}
const dialog=document.querySelector('#buzz-chat')
if(dialog?.showModal)installAssistant(dialog)

function installAssistant(dialog){
 const launch=document.querySelector('#ask-buzz')
 const scroll=dialog.querySelector('.chat-scroll')
 const welcome=dialog.querySelector('.chat-welcome')
 const avatar=dialog.querySelector('.chat-identity img')
 const reset=dialog.querySelector('#buzz-clear')
 const status=dialog.querySelector('#buzz-status')
 const typing=dialog.querySelector('#buzz-typing')
 const thread=dialog.querySelector('#buzz-thread')
 const compose=dialog.querySelector('form')
 const question=compose.querySelector('textarea')
 const submit=compose.querySelector('[type=submit]')
 const prompts=dialog.querySelector('#buzz-prompts')
 const counter=compose.querySelector('#buzz-count')
 const unavailable='AI is unavailable. Browse our services or use the inquiry form to reach a person.'
 const handoff='I can help with Buzz Lift’s services, approvals, and how to get started. For quotes, timelines, or project advice, select “Talk to our team” below.'
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 let pending,failedDraft,finishWriting,topic=null
 motion.addEventListener('change',()=>{if(motion.matches)finishWriting?.()})
 function updateComposer(){
  counter.textContent=question.value.length+' / '+question.maxLength
  counter.hidden=question.value.length<question.maxLength-40
  question.readOnly=!!pending
  submit.disabled=!!pending||!question.value.trim()
 }
 function report(text='',className=''){
  status.className=className
  status.textContent=text
  typing.hidden=className!=='is-typing'
 }
 function clear(){
  pending?.abort()
  pending=null
  finishWriting?.()
  failedDraft=undefined
  topic=null
  compose.reset()
  updateComposer()
  report()
  thread.replaceChildren()
  welcome.hidden=false
  scroll.scrollTop=0
 }
 function writeReply(message){
  if(motion.matches)return
  const paragraphs=Array.from(message.querySelectorAll('p'),paragraph=>{
   const original=document.createElement('span')
   original.textContent=paragraph.textContent
   const visual=document.createElement('span')
   visual.className='chat-writing-preview'
   visual.setAttribute('aria-hidden','true')
   paragraph.replaceChildren(original,visual)
   return {original,visual,characters:Array.from(original.textContent)}
  })
  const length=paragraphs.reduce((total,{characters})=>total+characters.length,0)
  if(!length)return
  const duration=Math.min(1700,Math.max(450,length*8))
  const start=performance.now()
  let timer
  message.classList.add('chat-writing')
  finishWriting=()=>{
   clearTimeout(timer)
   message.classList.remove('chat-writing')
   for(const {visual} of paragraphs)visual.remove()
   finishWriting=undefined
  }
  function frame(){
   let visible=Math.max(1,Math.floor((performance.now()-start)*length/duration))
   if(visible>=length){finishWriting();return}
   for(const {visual,characters} of paragraphs){
    const count=Math.max(0,Math.min(visible,characters.length))
    visual.textContent=characters.slice(0,count).join('')
    visual.classList.toggle('has-caret',visible>0&&visible<characters.length)
    visible-=characters.length
   }
   timer=setTimeout(frame,24)
  }
  frame()
 }
 function addMessage(who,text,sources=[]){
  const message=document.createElement('div')
  const visitor=who==='You'
  message.className='chat-message '+(visitor?'from-visitor':'from-buzz')
  const reply=document.createElement('div')
  reply.className='chat-reply'
  const byline=document.createElement('strong')
  byline.textContent=who
  if(visitor)byline.className='chat-sr-only'
  else{
   const icon=avatar.cloneNode()
   icon.className='chat-avatar'
   icon.width=icon.height=30
   message.append(icon)
  }
  reply.append(byline)
  if(text){
   const paragraph=document.createElement('p')
   paragraph.textContent=text
   reply.append(paragraph)
  }
  for(const source of sources){
   const card=document.createElement('div')
   card.className='chat-source'
   const link=document.createElement('a')
   if(!text){
    const excerpt=document.createElement('p')
    excerpt.textContent=source.text
    card.append(excerpt)
   }
   link.textContent=source.title+' ↗'
   link.href=source.href
   card.append(link)
   reply.append(card)
  }
  message.append(reply)
  const following=scroll.scrollHeight-scroll.scrollTop-scroll.clientHeight<32
  if(!visitor)writeReply(message)
  thread.append(message)
  if(!visitor&&following){
   const top=message.getBoundingClientRect().top-scroll.getBoundingClientRect().top
   const bottom=top+message.offsetHeight-scroll.clientHeight+12
   scroll.scrollTop+=Math.max(0,Math.min(bottom,top-12))
  }
 }
 async function request(path,body,draft){
  if(pending)return
  const controller=pending=new AbortController()
  const timer=setTimeout(()=>controller.abort(),15000)
  updateComposer()
  if(body)report('Buzz is preparing a reply…','is-typing')
  else report('Connecting to Buzz…','is-loading')
  if(body)scroll.scrollTop=scroll.scrollHeight
  const fail=(message)=>{
   report(message,'is-error')
   if(body){
    failedDraft=body.question
    question.value=draft
    scroll.scrollTop=scroll.scrollHeight
   }
  }
  try{
   const response=await fetch(path,{credentials:'omit',cache:'no-store',signal:controller.signal,
    ...(body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})})
   if(pending!==controller)return
   if(response.status===429){
    fail('Buzz is busy. Try again in a moment.')
    return
   }
   if(!response.ok)throw Error()
   const data=await response.json()
   if(pending!==controller)return
   if(!body){
    if(data.available!==true||!data.disclosure)throw Error()
    compose.hidden=false
    prompts.hidden=false
    reset.hidden=false
    report()
    return
   }
   if(data.kind==='handoff'){
    report()
    addMessage('Buzz',handoff)
    return
   }
   if(data.kind==='message'&&typeof data.text==='string'&&data.text.trim()){
    report()
    addMessage('Buzz',data.text)
    return
   }
   if(data.kind!=='answer'||!Array.isArray(data.sources)||!data.sources.length)throw Error()
   for(const source of data.sources){
    if(!source||!/^#(strategy|creation|management|reporting|paid|process|about|contact)$/.test(source.href)||
       typeof source.title!=='string'||typeof source.text!=='string')throw Error()
   }
   if(typeof data.topic==='string')topic=data.topic
   report()
   addMessage('Buzz',typeof data.text==='string'?data.text:'',data.sources)
  }catch{
   if(pending!==controller)return
   fail(body?'Buzz is unavailable right now. Try sending again.':unavailable)
  }finally{
   clearTimeout(timer)
   if(pending===controller){
    pending=null
    updateComposer()
   }
  }
 }
 launch.hidden=false
 launch.onclick=()=>{
  clear()
  compose.hidden=true
  prompts.hidden=true
  reset.hidden=true
  dialog.showModal()
  dialog.querySelector('#buzz-close').focus({preventScroll:true})
  request('/assistant/status')
 }
 function closeChat(){
  clear()
  if(dialog.open)dialog.close()
 }
 dialog.querySelector('#buzz-close').onclick=closeChat
 dialog.onclose=()=>{if(!dialog.open)clear()}
 dialog.addEventListener('keydown',event=>{
  if(event.key==='Escape'){event.preventDefault();closeChat()}
 })
 window.addEventListener('pagehide',closeChat)
 dialog.addEventListener('click',event=>{
  const link=event.target.closest('a')
  if(!link)return
  const target=document.getElementById(link.hash.slice(1))
  if(target)event.preventDefault()
  closeChat()
  if(target){
   target.tabIndex=-1
   target.focus({preventScroll:true})
   target.scrollIntoView({block:'start'})
  }
 })
 reset.onclick=()=>{clear();question.focus()}
 question.addEventListener('input',updateComposer)
 question.addEventListener('keydown',event=>{
  if(event.key==='Enter'&&!event.shiftKey&&!event.isComposing){
   event.preventDefault()
   if(!submit.disabled)compose.requestSubmit()
  }
 })
 prompts.addEventListener('click',event=>{
  const button=event.target.closest('[data-prompt]')
  if(!button||pending)return
  question.value=button.dataset.prompt
  updateComposer()
  question.focus()
 })
 compose.onsubmit=event=>{
  event.preventDefault()
  if(pending||compose.hidden)return
  const draft=question.value
  if(!draft.trim()){question.focus();return}
  const body={question:draft.trim(),consent:true,topic}
  finishWriting?.()
  welcome.hidden=true
  if(failedDraft!==body.question)addMessage('You',body.question)
  failedDraft=undefined
  question.value=''
  question.focus({preventScroll:true})
  request('/assistant',body,draft)
 }
}
