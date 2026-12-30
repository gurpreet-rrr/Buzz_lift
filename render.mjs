// Offline build of the Studio's lacquered flower. Run with node render.mjs.
import {deflateSync,crc32} from 'node:zlib'
import {writeFileSync} from 'node:fs'
const {hypot,exp,abs,min,max,sin,cos,sqrt,pow}=Math
const clamp=x=>min(1,max(0,x))
const size=+process.argv[2]||1152
const arms=Array.from({length:8},(_,i)=>{
 const t=i*Math.PI/4+.27
 return [cos(t),sin(t),.78+.025*sin(3*t),.22*sin(3*t+.32)+.16*cos(t+.63)]
})
function surface(x,y,z){
 let d=5
 y/= .917
 x+=.09*y
 for(let i=0;i<arms.length;i++){
  const [u,v,len,w]=arms[i]
  const r=clamp(((x*u+y*v)*len+z*w)/(len*len+w*w))
  const t=r*len
  const dx=x-u*t,dy=y-v*t,dz=z-w*r
  const b=sqrt(dx*dx+dy*dy+dz*dz)-(.163+.067*r*r*(3-2*r))
  const k=.165
  const h=max(0,k-abs(b-d))/k
  d=min(d,b)-k*.25*h*h
 }
 return d
}
const band=(q,width,sharp=2)=>exp(-pow(abs(q)/width,sharp))
function shade(x,y){
 let z=.75
 for(let step=0;step<90;step++){
  const d=surface(x,y,z)
  if(d<.00006)break
  z-=d*.82
  if(z<-.65)return null
 }
 const e=.0003
 const diff=(u,v,w)=>surface(x+u,y+v,z+w)-surface(x-u,y-v,z-w)
 let a=diff(e,0,0),b=diff(0,e,0),c=diff(0,0,e)
 const mag=hypot(a,b,c)||1
 a/=mag;b/=mag;c/=mag
 const X=2*c*a,Y=2*c*b,Z=2*c*c-1
 const edge=pow(1-clamp(c),2.4)
 const wave=Y+.27*X-.14*sin(5*X+3*Z)
 const base=clamp(.62-.3*b-.2*a+.19*sin(4*wave+Z)+.19*Z+.16*z)
 const dark=band(wave-.35,.26)*.66+band(wave+.66,.22)*.32
 const rim=band(Z+.74,.12)*.53
 const soft=band(wave+.36,.27)*(.47+.35*X)+band(Z-.43,.25)*band(Y-.67,.19)*.6
 const white=band(wave+.4,.094,4)*band(X+.18,.63,6)*clamp(2*Z)
  +band(X-.73+.15*Y,.061,4)*band(Y,.45,6)*clamp(3*Z)
  +band(wave-.63,.055,4)*band(X+.21,.55,4)*clamp(-3*Z)
  +band(wave+.13,.033,4)*band(X+.34,.36,6)*clamp(2*Z)
  +band(Z+.82,.04)*clamp(1-Y)
 const light=soft+rim+.72*edge
 let ao=1
 for(const s of [.07,.18,.35])ao-=.21*clamp(1-surface(x+a*s,y+b*s,z+c*s)/s)
 const shine=clamp(white*.96)*ao
 return [1.04+.17*base,.055+.42*base*base,.21+.49*base*base].map((n,i)=>{
  const pigment=n*(1-dark)*(.59+.43*base)+light*[.64,.61,.63][i]
  return Math.round(255*clamp(pigment*ao*(1-shine)+shine))
 })
}
const stride=size*4+1
const raw=Buffer.alloc(stride*size)
for(let j=0;j<size;j++){
 for(let i=0;i<size;i++){
  const x=(i-size/2)*2.15/size,y=(j-size/2)*2.15/size
  const rgb=shade(x,y)
  if(rgb)raw.set([...rgb,255],stride*j+1+i*4)
 }
 for(let k=stride*(j+1)-1;k>=stride*j+5;k--)raw[k]-=raw[k-4]
 raw[stride*j]=1
}
function u32(x){const b=Buffer.alloc(4);b.writeUInt32BE(x);return b}
function chunk(tag,data){
 const body=Buffer.concat([Buffer.from(tag),data])
 return Buffer.concat([u32(data.length),body,u32(crc32(body))])
}
writeFileSync(size===1152?'lift.png':'.browser/sample.png',Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',Buffer.concat([u32(size),u32(size),Buffer.from([8,6,0,0,0])])),chunk('IDAT',deflateSync(raw,{level:9})),chunk('IEND',Buffer.alloc(0))]))
