// Offline preparation only. No default transport, key, endpoint, model or activation.
// A separately approved transport must bound the response, honor signal and return
// parsed JSON. Never pass a request, user, session or database into this factory.
import {retrieve,validReply} from './assistant.mjs'

// Match the retriever's fixed intent labels, never interpret arbitrary model prompts.
const knownIntents=new Map(['services','strategy','content creation','community management',
 'paid social','reporting','process','about','contact'].map(label=>{
 const context=retrieve(label)
 return [context.intent,context]
}))

export function geminiAdapter({model,transport,disclosure}={}){
 if(typeof model!=='string'||!/^gemini-[a-z0-9.-]{1,80}$/.test(model)||
    typeof transport!=='function'||typeof disclosure!=='string'||!disclosure.trim()||disclosure.length>500){
  throw new Error('An approved Gemini model, transport and disclosure are required.')
 }
 return Object.freeze({
  disclosure,
  async generate({intent,detail,passages,signal,maxOutputTokens}){
   if(signal?.aborted)throw Error('Cancelled')
   const expected=knownIntents.get(intent)
   if(!expected||expected.intent!==intent||!Array.isArray(passages)||
      passages.length!==expected.passages.length||!expected.passages.every((s,index)=>s.id===passages[index]?.id)){
    return {ids:[]}
   }
   // Reconstruct every field from the approved corpus even if an adapter caller
   // attaches arbitrary text to a valid source ID.
   const approved=expected.passages.map(({id,title,text})=>({id,title,text}))
   const request={
    systemInstruction:{parts:[{text:'You are Buzz, a public guide to Buzz Lift. Answer the canonical intent in conversational, plain English using only the supplied facts. Keep every condition or exclusion that affects the answer, including when a service is included or agreed separately. For a service overview, name every service in a short answer. When detail is requested, use a short paragraph per service to explain the agency’s work and any customer approvals described in the passages. Return the supporting passage IDs in reading order. Do not invent examples, channels, prices, dates, promises, or customer details. Do not include URLs, Markdown, or contact details. Return an empty ids array and an empty text string if the evidence is inadequate.'}]},
    contents:[{role:'user',parts:[{text:JSON.stringify({intent:expected.intent,detail:detail===true,passages:approved})}]}],
    generationConfig:{
     temperature:.25,candidateCount:1,maxOutputTokens:Math.min(520,Number.isInteger(maxOutputTokens)&&maxOutputTokens>0?maxOutputTokens:520),
     responseMimeType:'application/json',
     responseSchema:{type:'OBJECT',properties:{ids:{type:'ARRAY',items:{type:'STRING',enum:approved.map(s=>s.id)}},text:{type:'STRING'}},required:['ids','text']}
    }
   }
   const result=await transport({model,request,signal})
   if(signal?.aborted)throw Error('Cancelled')
   const candidate=result?.candidates?.[0]
   const parts=candidate?.content?.parts
   if(result?.promptFeedback?.blockReason||result?.candidates?.length!==1||candidate?.finishReason!=='STOP'||
      !Array.isArray(parts)||parts.length!==1||parts[0]?.thought||parts[0]?.functionCall)return {ids:[]}
   const text=parts[0]?.text
   if(typeof text!=='string'||text.length>4200)return {ids:[]}
   try{
    const parsed=JSON.parse(text)
    const ids=parsed.ids
    if(!Array.isArray(ids)||Object.keys(parsed).length!==2||!validReply(parsed.text)||ids.length>approved.length||
       !ids.every(id=>approved.some(s=>s.id===id)))return {ids:[]}
    return {ids,text:parsed.text}
   }catch{return {ids:[]}}
  }
 })
}
