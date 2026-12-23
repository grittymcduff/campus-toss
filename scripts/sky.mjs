// Build the small sky used for Balanced from the same HDR as the high presets.
// Run with node scripts/sky.mjs and ImageMagick's convert executable.
import {readFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {HDRLoader} from 'three/examples/jsm/loaders/HDRLoader.js'
import {FloatType} from 'three'

const LinearToSRGB=x=>x<.0031308?12.92*x:1.055*Math.pow(x,1/2.4)-.055
const source=readFileSync('public/sky.hdr')
const {width,height,data}=new HDRLoader().setDataType(FloatType).parse(source.buffer.slice(source.byteOffset,source.byteOffset+source.byteLength))
const bytes=Buffer.alloc(width*height*3)
let at=0
for(let i=0;i<data.length;i+=4){
 if(data[i+1]>data[at+1])at=i
 // Three.js NeutralToneMapping at exposure 1, baked to display color.
 const x=Math.min(data[i],data[i+1],data[i+2])
 const offset=x<.08?x-6.25*x*x:.04
 const peak=Math.max(data[i],data[i+1],data[i+2])-offset
 const compressed=peak<.76?peak:1-.24*.24/(peak+.24-.76)
 const mix=1-1/(.15*(peak-compressed)+1)
 for(let j=0;j<3;j++){
  const c=(data[i+j]-offset)*(compressed/(peak||1))
  bytes[i/4*3+j]=Math.round(255*LinearToSRGB(c*(1-mix)+mix*compressed))
 }
}
const rotation=(.5-at/4%width/width)*Math.PI*2-.32
execFileSync('convert',['-size',width+'x'+height,'-depth','8','rgb:-','-resize','2048x1024','-quality','89','public/sky-lite.webp'],{input:bytes})
console.log('Balanced sky rotation',rotation)
