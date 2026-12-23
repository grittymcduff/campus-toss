import {build} from 'esbuild'
import {mkdirSync,writeFileSync,readFileSync,readdirSync,cpSync} from 'node:fs'
await build({entryPoints:['game.js'],bundle:true,minify:true,outfile:'public/game.js',format:'esm'})
mkdirSync('dist/server',{recursive:true})
cpSync('drizzle','dist/drizzle',{recursive:true})
let files={}
for(let f of readdirSync('public'))files['/'+f]=[({html:'text/html',js:'text/javascript',jpg:'image/jpeg',hdr:'application/octet-stream',webp:'image/webp',woff2:'font/woff2'})[f.split('.').pop()]||'text/plain',readFileSync('public/'+f,'base64')]
const server=await build({entryPoints:['server.js'],bundle:true,format:'esm',write:false})
writeFileSync('dist/server/index.js',server.outputFiles[0].text+`
const files=${JSON.stringify(files)}
export default {async fetch(req,env){
let path=new URL(req.url).pathname
if(path==='/sync'&&req.method==='POST'){
 const response=await sync(req,env.DB)
 if(req.headers.get('Origin')==='https://grittymcduff.github.io'){
  response.headers.set('Access-Control-Allow-Origin','https://grittymcduff.github.io')
  response.headers.set('Vary','Origin')
 }
 return response
}
let file=files[path==='/'?'/index.html':path]
if(!Array.isArray(file))return new Response('Missing',{status:404})
return new Response(Uint8Array.from(atob(file[1]),c=>c.charCodeAt(0)),{headers:{'Content-Type':file[0]}})
}}`)
cpSync('public','docs',{recursive:true})
writeFileSync('docs/.nojekyll','')
// GitHub Pages serves the main branch root. Keep the room hash on the share URL.
writeFileSync('index.html',readFileSync('docs/index.html','utf8').replace('<title>', '<base href="./docs/"><title>'))
