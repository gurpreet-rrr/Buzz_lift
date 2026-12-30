import test from 'node:test'
import assert from 'node:assert/strict'
import {geminiAdapter} from './gemini.mjs'
import {createAssistant,retrieve} from './assistant.mjs'
import {sources} from './public-knowledge.mjs'
import {localGeminiOptions,readHiddenKey,readStoredGeminiKey,storeGeminiKey} from './gemini-local.mjs'
import {EventEmitter} from 'node:events'
import {readFileSync} from 'node:fs'
const config=transport=>({transport,model:'gemini-offline-fixture',disclosure:'Offline contract test'})
const probe=transport=>createAssistant({enabled:true,provider:geminiAdapter(config(transport))})
const envelope=text=>({candidates:[{finishReason:'STOP',content:{parts:[{text}]}}]})
const captions='Buzz Lift develops captions, carousel designs, and short-form video concepts for your sign-off.'
const composed=(ids,text=captions)=>envelope(JSON.stringify({ids,text}))
test('Gemini is not wired in and requires explicit model, disclosure and transport',()=>{
 assert.throws(()=>geminiAdapter())
 assert.throws(()=>geminiAdapter({...config(()=>{}),model:'https://invalid.example/'}))
 assert.equal(createAssistant({provider:geminiAdapter(config(()=>{}))}).status.available,false)
})
test('offline Gemini contract uses canonical topics, limited context, approved citations and no raw question',async()=>{
 let calls=0
 const adapter=probe(async({request,signal})=>{
  calls++
  assert.equal(signal.aborted,false)
  assert.equal(request.generationConfig.maxOutputTokens,520)
  assert.doesNotMatch(JSON.stringify(request),/Do you write captions|client brief|password|cookie|apiKey/i)
  const input=JSON.parse(request.contents[0].parts[0].text)
  assert.deepEqual(input.passages.map(s=>s.id),['creation','process'])
  return composed(['creation'])
 })
 const {body}=await adapter.ask({question:'Do you write captions?',consent:true})
 assert.deepEqual(body,{kind:'answer',topic:'creation',sources:[sources[1]],text:captions})
 assert.equal((await adapter.ask({question:'What are your prices?',consent:true})).body.kind,'handoff')
 assert.equal(calls,1)
})
test('canonical mapping covers every public topic and rejects unapproved caller content',async()=>{
 for(const topic of ['services','strategy','creation','management','paid','reporting','process','about','contact']){
  const examples={creation:'content creation',management:'community management',paid:'paid social'}
  const result=retrieve(examples[topic]||topic)
  let sent
  const adapter=geminiAdapter(config(async x=>{sent=x;return envelope('{"ids":[]}')}))
  await adapter.generate({...result,passages:result.passages.map(s=>({...s,text:'NEVER_SEND'}))})
  assert.ok(sent,topic)
  assert.doesNotMatch(JSON.stringify(sent),/NEVER_SEND/)
 }
})
test('blocked, malformed and unsafe provider text cannot reach a visitor',async()=>{
 const request={question:'social strategy',consent:true}
 for(const result of [null,envelope('provider prose'),composed(['paid']),composed(['strategy'],'Click https://example.test for a quote'),envelope('{"ids":["strategy"],"answer":"unsolicited"}'),
   {promptFeedback:{blockReason:'SAFETY'},...envelope('{"ids":["strategy"]}')},
   {candidates:[{finishReason:'MAX_TOKENS',content:{parts:[{text:'{"ids":["strategy"]}'}]}}]}]){
  const {body}=await probe(async()=>result).ask(request)
  assert.deepEqual(body,{kind:'handoff'})
 }
 assert.equal((await probe(async()=>{throw Error('transport unavailable')}).ask(request)).code,503)
})

test('local Gemini launcher requires free-tier confirmation and sends approved evidence through the official endpoint',async()=>{
 const key='offline-fixture-only-not-an-api-key'
 assert.throws(()=>localGeminiOptions({key}),/Free Tier/)
 let calls=0
 const options=localGeminiOptions({key,freeTierConfirmed:true,fetchImpl:async(url,init)=>{
  calls++
  assert.equal(url,'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent')
  assert.equal(init.headers['x-goog-api-key'],key)
  assert.equal(init.redirect,'error')
  assert.ok(init.signal)
  const body=JSON.parse(init.body)
  assert.equal(body.generationConfig.thinkingConfig.thinkingLevel,'MINIMAL')
  assert.doesNotMatch(init.body,/Do you write captions|offline-fixture-only/)
  return Response.json(composed(['creation']))
 }})
 const assistant=createAssistant(options)
 assert.equal(calls,0)
 assert.equal((await assistant.ask({question:'Do you write captions?',consent:false})).code,400)
 assert.equal(calls,0)
 assert.deepEqual((await assistant.ask({question:'Do you write captions?',consent:true})).body,{kind:'answer',topic:'creation',sources:[sources[1]],text:captions})
 assert.equal(calls,1)
})

test('hidden key prompt shows paste progress without echoing the key and supports corrections',async()=>{
 const input=new EventEmitter()
 input.setEncoding=()=>{}
 input.setRawMode=()=>{}
 input.pause=()=>{}
 input.resume=()=>{}
 let shown=''
 const pending=readHiddenKey(input,{write:value=>{shown+=value}})
 const key='AIzaSyExampleKey1234567890_test'
 input.emit('data',key.slice(0,8))
 input.emit('data','\u007f'+key.slice(7)+'\r')
 assert.equal(await pending,key)
 assert.equal((shown.match(/\*/g)||[]).length,key.length+1)
 assert.ok(shown.includes('\b \b'))
 assert.doesNotMatch(shown,/AIzaSyExampleKey/)
})

test('saved Gemini key crosses only a hidden pipe to the Windows DPAPI store',()=>{
 const fixture='offline-fixture-secret-not-live'
 const calls=[]
 const powershell=(file,args,options)=>{
  calls.push({file,args,options})
  return args.includes('Read')?{status:0,stdout:fixture}:{status:0,stdout:''}
 }
 storeGeminiKey(fixture,powershell)
 assert.equal(calls[0].file,'powershell.exe')
 assert.equal(calls[0].options.input,fixture)
 assert.doesNotMatch(calls[0].args.join(' '),/offline-fixture-secret/)
 assert.equal(readStoredGeminiKey(powershell),fixture)
 assert.equal(readStoredGeminiKey((file,args)=>({status:2,stdout:''})),null)
 const script=readFileSync(new URL('./gemini-key-store.ps1',import.meta.url),'utf8')
 assert.match(script,/Add-Type -AssemblyName System\.Security/)
 assert.match(script,/DataProtectionScope\]::LocalMachine/)
 assert.match(script,/GetFolderPath\('LocalApplicationData'\)/)
 assert.doesNotMatch(script,/Read-Host|Write-Host.*\$key/i)
})

test('the Gemini launcher falls back to approved sources on quota errors and oversized responses',async()=>{
 for(const response of [
  new Response('upstream quota', {status:429}),
  new Response('x'.repeat(32769))
 ]){
  const assistant=createAssistant(localGeminiOptions({
   key:'offline-fixture-only-not-an-api-key',freeTierConfirmed:true,fetchImpl:async()=>response
  }))
  assert.deepEqual(await assistant.ask({question:'Do you write captions?',consent:true}),
   {code:200,body:{kind:'answer',topic:'creation',sources:[sources[1]]}})
 }
})
