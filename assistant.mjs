import {sources} from './public-knowledge.mjs'

// Route visitor language locally. The provider receives approved topics and passages.
const topics=[
 ['services','What services does Buzz Lift offer?',/^(?:services?|social media services|(?:(?:what|which)(?: kind of)? services? (?:(?:do )?you(?: guys)?|does buzz lift) (?:offer|provide|have))|what (?:(?:do )?you(?: guys)? (?:offer|do)|does buzz lift do)|how can you help|what are your services|(?:list|show me) (?:all |your )?services|how can (?:you|buzz lift) help (?:me|my brand|my business))$/],
 ['strategy','How does social strategy work?',/^(?:(?:social(?: media)? )?strategy|brand voice|channel selection|audience planning|content planning)$/],
 ['creation','What content does Buzz Lift create?',/^(?:content(?: creation)?|short form video(?: concepts)?|videos?|carousel(?:s| designs?)?|captions?|posts?|what (?:type of |kind of )?content do you (?:create|make)|do you (?:make|create|write|design) (?:videos?|posts?|carousels?|captions?))$/],
 ['management','What does social management cover?',/^(?:(?:social(?: media)?|community) management|publishing|content calendar|community replies|do you (?:manage social media|respond to comments))$/],
 ['paid','What support does Buzz Lift offer for paid campaigns?',/^(?:(?:paid )?social(?: media)? (?:ads|advertising)|paid (?:social|advertising|ads)(?: planning)?|advertising|(?:do you|can you) (?:offer|run|manage|plan) (?:paid social|paid ads|social ads|ads|meta ads))$/],
 ['reporting','How does Buzz Lift report on social content?',/^(?:performance reviews?|analytics|reports?|reporting|social(?: media)? reporting|metrics|do you (?:offer|provide|include) (?:analytics|reports?|reporting)|how do you (?:measure|track|report) (?:results|performance|success))$/],
 ['process','How do planning, reviews and approvals work?',/^(?:process|approvals?|reviews?|onboarding|campaign planning|how (?:do you work|does it work|do (?:reviews|approvals) work)|who approves (?:the |my |our )?(?:content|posts)|what is your process)$/],
 ['about','Who is Buzz Lift?',/^(?:buzz lift|about|who (?:are you|is buzz lift)|what is buzz lift)$/],
 ['contact','How can a visitor inquire?',/^(?:contact|inquiry|how (?:do|can) i (?:get in touch|contact (?:you|buzz lift)|start a project|get started|send an inquiry))$/]
]
const greeting=/^(?:(?:hi|hey|hello|ello)(?:[ ,]+(?:there|buzz))?|good (?:morning|afternoon|evening))(?=$|[\s,.!?])[\s,.!?]*/
const thanks=/^(?:thanks|thank you)(?:[ ,]+buzz)?[.!?]*$/
const privateRequest=/\b(?:bank(?:ing)? (?:account|details)|(?:routing|account|card) (?:number|no)|password|otp|pin code|private (?:files|records|data)|client brief)\b/
const smallTalk=/^(?:how are (?:you|you doing)(?: today)?|how(?:'s| is) it going|how(?:'s| is) your day|how do you feel)$/
const detailRequest=/^(?:(?:can|could|would) you )?(?:please )?(?:explain|describe|expand on|tell me (?:more )?about) (?:these |those |the |your )?(services?|this|that|it|them)(?: (?:a )?(?:little |bit |little bit )?more| in (?:more )?detail)?$/
const generalFollowup=/^(?:(?:can|could|would) you )?(?:please )?(?:tell me more|explain more|go into (?:more )?detail|elaborate(?: on (?:that|this|it))?|what does (?:that|this|it) mean)$/
const webBuild=/^(?:website (?:design|development)|(?:(?:do|can|could|would) you )?(?:build|make|design|create|develop) (?:me )?(?:a |my |our )?(?:websites?|web sites?|sites?)(?: in (?:one|1|a) minute)?)$/
const normalize=question=>question.trim().toLowerCase().replace(greeting,'').replace(/[?.!]+$/,'').replace(/[–—\s-]+/g,' ').replace(/’/g,"'")
const topicNames=new Set(topics.map(([topic])=>topic))
export function retrieve(question,previousTopic){
 if(typeof question!=='string'||question.length>400)return null
 const text=normalize(question).replace(/^(?:(?:please )?(?:can|could|would) you |please |i (?:want|would like) to know )/,'').replace(/,? please$/,'')
 const subject=text.replace(/^(?:(?:please )?(?:tell me (?:more )?about|explain|describe)|what is(?: included in)?|how does) (?:your |the )?/,'').replace(/ work$/,'')
 const detail=detailRequest.exec(text)
 const topicHint=detail?.[1].startsWith('service')?'services':((detail||generalFollowup.test(text))?previousTopic:null)
 const reels=/^(?:(?:(?:do you|can you) (?:make|create|plan|edit|film)|plan|make) )?(?:short )?(?:instagram )?reels?(?: concepts?)?$/
 const instagram=/^(?:instagram(?: marketing| management)?|(?:do you|can you) manage instagram)$/
 const matchedTopic=topicHint||(reels.test(text)?'creation':instagram.test(text)?'management':null)
 const match=topics.find(([topic,,pattern])=>matchedTopic?topic===matchedTopic:pattern.test(text)||pattern.test(subject))
 if(!match)return null
 const [topic,intent]=match
 const required=topic==='services'?['strategy','creation','management','reporting']:[topic]
 const related={strategy:['about'],creation:['process'],management:['process'],paid:['creation'],reporting:['process'],process:['about'],about:['process']}
 const candidates=[...required,...(related[topic]||[])]
 return {topic,intent,detail:!!topicHint,required,passages:candidates.map(id=>sources.find(s=>s.id===id))}
}

const unavailable={code:503,body:{kind:'unavailable'}}
const handoff={code:200,body:{kind:'handoff'}}
const message=text=>({code:200,body:{kind:'message',text}})
const answer=(topic,sources,text)=>({code:200,body:{kind:'answer',topic,sources,...(text?{text}:{})}})
export function validReply(text){
 return typeof text==='string'&&text.trim().length>=10&&text.length<=1800&&
  !/[<>@\[\]`]|https?:|www\.|\b\d{2,}\b|[$€£₹]/i.test(text)
}

// Trusted server configuration only. Provider code receives neither HTTP nor DB objects.
export function createAssistant({enabled=false,provider,timeoutMs=8000,publicFallback=false,providerLimit=10}={}){
 const active=enabled===true&&typeof provider?.generate==='function'&&
  typeof provider.disclosure==='string'&&provider.disclosure.trim().length>0&&provider.disclosure.length<=500
 const status=Object.freeze(active?{available:true,disclosure:provider.disclosure}:{available:false})
 let running=0,requests=0,resetAt=0
 async function ask(body,disconnect){
  if(!active)return unavailable
  if(!body||Object.keys(body).some(key=>!['question','consent','topic'].includes(key))||
     (body.topic!=null&&!topicNames.has(body.topic))||body.consent!==true||typeof body.question!=='string'||
     !body.question.trim()||body.question.length>400)return {code:400,body:{kind:'invalid'}}
  if(disconnect?.aborted)return unavailable
  const text=body.question.trim().toLowerCase()
  if(greeting.test(text)&&!text.replace(greeting,'')){
   return message('Hi! I’m Buzz. Ask me about our social media services, how approvals work, or how to get started.')
  }
  if(thanks.test(text)){
   return message('You’re welcome! Ask away if you have another question about Buzz Lift.')
  }
  const normalized=normalize(body.question)
  if(smallTalk.test(normalized))return message('I’m doing well, thanks for asking! What would you like to know about Buzz Lift?')
  if(/\bbank(?:ing)? (?:account|details)\b/.test(normalized)){
   return message('I can’t see your bank account number. You can find it in your bank’s official app or by contacting your bank.')
  }
  if(privateRequest.test(normalized))return message('I can only look up public information about Buzz Lift. I can’t access passwords, account details, or private client records.')
  if(webBuild.test(normalized))return message('Buzz Lift focuses on social media strategy, content, publishing and performance reviews. Website builds are outside our service scope.')
  const result=retrieve(body.question,body.topic)
  if(!result&&(detailRequest.test(normalized)||generalFollowup.test(normalized))){
   return message('Happy to explain. Which service or part of the process would you like to know more about?')
  }
  if(!result)return handoff
  const {topic,intent,detail,passages,required}=result
  const fallback=answer(topic,passages.filter(source=>required.includes(source.id)))
  const now=Date.now()
  if(now>=resetAt){requests=0;resetAt=now+600000}
  if(running>=2||requests>=providerLimit)return publicFallback?fallback:{code:429,body:{kind:'busy'}}
  const controller=new AbortController()
  const stop=()=>controller.abort()
  const timer=setTimeout(stop,timeoutMs)
  disconnect?.addEventListener('abort',stop,{once:true})
  running++
  requests++
  try{
   // A timed-out adapter that ignores cancellation retains its slot until settled.
   const cancelled=new Promise(resolve=>controller.signal.addEventListener('abort',()=>resolve(null),{once:true}))
   const call=Promise.resolve().then(()=>provider.generate({
    intent,detail,passages:passages.map(({id,title,text})=>({id,title,text})),
    signal:controller.signal,maxOutputTokens:520
   })).finally(()=>{running--})
   const output=await Promise.race([call,cancelled])
   if(controller.signal.aborted)return publicFallback&&!disconnect?.aborted?fallback:unavailable
   const ids=output?.ids
   if(!Array.isArray(ids)||Object.keys(output).some(key=>key!=='ids'&&key!=='text')||
      (Object.hasOwn(output,'text')&&!validReply(output.text))||ids.length>passages.length||
      !required.every(id=>ids.includes(id))||
      new Set(ids).size!==ids.length||!ids.every(id=>passages.some(p=>p.id===id)))return publicFallback?fallback:handoff
   return answer(topic,ids.map(id=>passages.find(p=>p.id===id)),output.text?.trim())
  }catch{return publicFallback&&!disconnect?.aborted?fallback:unavailable}
  finally{
   clearTimeout(timer)
   disconnect?.removeEventListener('abort',stop)
  }
 }
 return {ask,status}
}
