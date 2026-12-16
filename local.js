import './build.js'
import worker from './dist/server/index.js'
import {DatabaseSync} from 'node:sqlite'
import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
const db=new DatabaseSync(':memory:')
db.exec(readFileSync('drizzle/0000_rooms.sql','utf8'))
const DB={prepare:q=>({bind:(...args)=>({first:()=>db.prepare(q).get(...args),run:()=>({meta:db.prepare(q).run(...args)})})})}
createServer(async(req,res)=>{
try{let body='';for await(let c of req)body+=c
let response=await worker.fetch(new Request('http://localhost'+req.url,{method:req.method,body:body||undefined}),{DB})
res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()))}catch(e){console.error(e);res.end()}
}).listen(+(process.argv[process.argv.indexOf('--port')+1])||3000,'127.0.0.1')
