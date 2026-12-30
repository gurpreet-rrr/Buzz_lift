import {once} from 'node:events'
import {spawnSync} from 'node:child_process'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {geminiAdapter} from './gemini.mjs'
import {agency} from './server.mjs'

const model='gemini-3.1-flash-lite'
const endpoint='https://generativelanguage.googleapis.com/v1beta/models/'+model+':generateContent'
const responseLimit=32768
const keyStoreScript=fileURLToPath(new URL('./gemini-key-store.ps1',import.meta.url))

function keyStore(mode,key,spawn=spawnSync){
 const result=spawn('powershell.exe',[
  '-NoLogo','-NoProfile','-NonInteractive','-ExecutionPolicy','Bypass','-File',keyStoreScript,'-Mode',mode
 ],{input:key,encoding:'utf8',windowsHide:true,timeout:8000,maxBuffer:8192})
 if(mode==='Read'&&result.status===2)return null
 if(result.error||result.status!==0)throw Error('Could not use the Windows encrypted key store.')
 return result.stdout
}
export function readStoredGeminiKey(spawn){return keyStore('Read',undefined,spawn)}
export function storeGeminiKey(key,spawn){keyStore('Write',key,spawn)}

export function localGeminiOptions({key,freeTierConfirmed=false,fetchImpl=fetch}={}){
 if(!freeTierConfirmed)throw Error('Confirm that the Gemini project is on the Free Tier before testing.')
 if(typeof key!=='string'||!/^[a-zA-Z0-9._-]{20,512}$/.test(key))throw Error('Enter a valid Gemini API key.')
 const provider=geminiAdapter({
  model,
  disclosure:'Google Gemini receives only matched public Buzz Lift information. Keep personal and client details out of chat.',
  async transport({request,signal}){
   const response=await fetchImpl(endpoint,{
    method:'POST',
    headers:{'Content-Type':'application/json','x-goog-api-key':key},
    redirect:'error',
    signal,
    body:JSON.stringify({
     ...request,
     generationConfig:{...request.generationConfig,thinkingConfig:{thinkingLevel:'MINIMAL'}}
    })
   })
   if(!response.ok){
    await response.body?.cancel()
    throw Error('Gemini request failed.')
   }
   if(!response.body)throw Error('Gemini returned an empty response.')
   const reader=response.body.getReader()
   let size=0
   const chunks=[]
   try{
    while(true){
     const {value,done}=await reader.read()
     if(done)break
     size+=value.byteLength
     if(size>responseLimit){
      await reader.cancel()
      throw Error('Gemini response exceeded the limit.')
     }
     chunks.push(Buffer.from(value))
    }
   }finally{reader.releaseLock()}
   return JSON.parse(Buffer.concat(chunks).toString('utf8'))
  }
 })
 return {enabled:true,provider,publicFallback:true,timeoutMs:12000}
}

export function readHiddenKey(input,output){
 return new Promise((resolve,reject)=>{
  let key=''
  function finish(error){
   input.off('data',onData)
   input.off('end',onEnd)
   input.setRawMode(false)
   input.pause()
   output.write('\n')
   if(error)reject(error)
   else resolve(key.trim())
  }
  const onEnd=()=>finish(Error('Key entry ended.'))
  function onData(text){
   for(const character of text){
    if(character==='\u0003')return finish(Error('Test cancelled.'))
    if(character==='\r'||character==='\n')return finish()
   if(character==='\u007f'||character==='\b'){
    if(key.length){key=key.slice(0,-1);output.write('\b \b')}
   }
   else if(character>=' '&&key.length<513){key+=character;output.write('*')}
   }
  }
  output.write('Paste your new Gemini key and press Enter. You will see one masked mark per character; the key itself stays hidden. ')
  input.setEncoding('utf8')
  input.setRawMode(true)
  input.on('data',onData)
  input.once('end',onEnd)
  input.resume()
 })
}

async function run(){
 const input=process.stdin
 if(!input.isTTY)throw Error('Run node gemini-local.mjs in your own PowerShell window.')
 let key=readStoredGeminiKey()
 let saved=false
 if(key){
  try{localGeminiOptions({key,freeTierConfirmed:true})}
  catch{key=null}
 }
 if(!key){
  key=await readHiddenKey(input,process.stdout)
  try{localGeminiOptions({key,freeTierConfirmed:true})}
  catch{throw Error('No valid key was received. Paste the key at the hidden prompt, then press Enter. The key must be 20–512 letters, numbers, dots, underscores or hyphens.')}
  storeGeminiKey(key)
  saved=true
 }
 const app=agency(fileURLToPath(new URL('./buzz.sqlite',import.meta.url)),localGeminiOptions({key,freeTierConfirmed:true}))
 try{
  app.server.listen(3030,'127.0.0.1')
  await once(app.server,'listening')
  console.log('Buzz Lift is running at http://127.0.0.1:3030/ with the existing database. The key is DPAPI-protected on this Windows machine and stays in memory while the server runs.'+(saved?' First-run key saved securely.':' Saved key unlocked.')+' Press Ctrl+C to stop.')
 }catch(error){
  app.db.close()
  if(error.code==='EADDRINUSE')throw Error('Port 3030 is already in use. Stop the other Buzz Lift server and try again.')
  throw Error('Could not start the local test.')
 }
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 try{await run()}
 catch(error){console.error(error.message);process.exitCode=1}
}
