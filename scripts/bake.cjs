// Render static textures for the low-power path from the actual Three.js scene.
// Run node scripts/bake.cjs with the local server running on PORT (default 3000).
const {chromium}=require('playwright'),{build}=require('esbuild'),fs=require('node:fs')
const override={name:'bake',setup(b){
 b.onLoad({filter:/\/(game|light)\.js$/},({path})=>{
  let src=fs.readFileSync(path,'utf8')
  if(path.endsWith('game.js'))src=src.replace('antialias:aa','alpha:true,antialias:false').replace('await setMode(startPreset(profile))','await setMode(2)').replace('  closeLab()\n  $(\'#loading\')', '  window.prepared=true\n  $(\'#loading\')').replaceAll('software?1024:compact','software?2048:compact')
  else src=src.replace(' return apply\n',`
 window.bake=(kind)=>{
  const size=kind<0?2048:512, radius=kind<0?48:4.5
  const eye=new T.OrthographicCamera(-radius,radius,radius,-radius,.01,150)
  renderer.setPixelRatio(1);renderer.setSize(size,size)
  scene.background=null;scene.fog=null
  renderer.setClearColor(0x000000,0)
  if(kind<0){
   eye.position.set(0,70,0);eye.up.set(0,0,-1);eye.lookAt(0,0,0)
   // Build the shadow map while all objects remain visible.
   renderer.render(scene,eye)
   for(const o of scene.children)o.visible=o.isLight||o===grass
  }else{
   grass.visible=false;real.visible=true
   const which=trees.findIndex(t=>t[2]===kind)
   const [x,z]=trees[which]
   eye.position.set(x,4.5,z+8);eye.lookAt(x,4.5,z)
   const crown=real.children.filter(o=>o.renderOrder===4)[which]
   for(const o of real.children)o.visible=o===crown
  }
  renderer.render(scene,eye)
  return renderer.domElement.toDataURL('image/webp',.94)
 }
 return apply\n`)
  return {contents:src,loader:'js'}
 })
}}
;(async()=>{
 const bundle=await build({entryPoints:['game.js'],bundle:true,format:'esm',write:false,plugins:[override]})
 const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--enable-unsafe-swiftshader']})
 try{
  const p=await browser.newPage()
  p.on('pageerror',err=>console.log(err.message))
  p.on('console',m=>console.log(m.text().slice(0,500)))
  await p.route('**/game.js*',r=>r.fulfill({body:bundle.outputFiles[0].text,contentType:'text/javascript'}))
  await p.goto('http://localhost:'+(process.env.PORT||3000))
  await p.waitForFunction(()=>window.prepared,null,{timeout:90000})
  for(let n=-1;n<3;n++){
   const out=await p.evaluate(k=>window.bake(k),n)
   console.log(n,out.length)
   fs.writeFileSync('public/'+(n<0?'lightmap':'crown'+n)+'.webp',Buffer.from(out.split(',')[1],'base64'))
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
