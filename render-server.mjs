import {agency} from './server.mjs'
import {localGeminiOptions} from './gemini-local.mjs'

const previewOrigin=new URL(process.env.RENDER_EXTERNAL_URL)
if(previewOrigin.protocol!=='https:'||!previewOrigin.hostname.endsWith('.onrender.com')){
 throw new Error('Expected Render’s public HTTPS URL.')
}
const assistant=localGeminiOptions({key:process.env.GEMINI_API_KEY,freeTierConfirmed:true})
const {server}=agency(':memory:',assistant,{previewOrigin})
server.listen(Number(process.env.PORT||10000),'0.0.0.0')
