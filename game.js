import {dress} from './tailoring.js'
import {QualityControl,profileFor,startPreset,ratio} from './quality.js'
import {closeProp} from './kit.js'
import {tour} from './tour.js'
import {assets,lighting,surface,contacts} from './light.js'
import {Motion} from './motion.js'
import {rounded,windshield,foliage,curtainWall} from './landscape.js'
import {cars,carBounds,carFloor,hood,cabin,mantleTarget,vault,colliderIndex,intersects} from './terrain.js'
import {deck,onDeck,nearby,traverse,ladders} from './roofs.js'
import {perimeter,halfWidth,halfDepth,quad,paintShadows,atmosphere,directory,accents} from './campus.js'
import {makeCrew,pose,profiles,uniform,skinColors} from './crew.js'
import {maxHP,power,recovery,damage,heal,fillHearts} from './health.js'
import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
const $=s=>document.querySelector(s), panel=$('section'), modal=$('dialog'), hud=$('#hud'), main=$('main')
const paths={pin:'M19 10q0 5-7 12Q5 15 5 10a7 7 0 1 1 14 0M14 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0',sound:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14',mute:'M3 9h4l5-5v16l-5-5H3zM16 10l5 5m0-5-5 5',help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2q-2 1-2 3M12 17v.1',user:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21q0-7 8-7t8 7',team:'M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21q0-7 7-7t7 7M17 4q6 3 0 7M18 15q4 1 4 6',plus:'M12 4v16M4 12h16',solo:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 1v4m0 14v4M1 12h4m14 0h4'}
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'
$('#place').innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h3m6 0h9M3 17h9m6 0h3"/><circle cx="9" cy="7" r="3"/><circle cx="15" cy="17" r="3"/></svg>Graphics lab'
$('#help').insertAdjacentHTML('afterbegin',icon('help'))
let audio,muted=false
function tone(f=500,d=.12){if(muted)return;try{audio??=new AudioContext();let o=audio.createOscillator(),g=audio.createGain();o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(f*1.65,audio.currentTime+d);g.gain.value=.06;g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+d);o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+d)}catch{}}
$('#sound').innerHTML=icon('sound')
$('#sound').onclick=()=>{$('#sound').innerHTML=icon((muted=!muted)?'mute':'sound');tone()}
function popup(html){modal.innerHTML=html;modal.showModal()}
$('#help').onclick=()=>popup('<h2>How to play</h2><p>Tag teammates with a toss. Each hit earns one point. Most points when time runs out wins! Start with '+maxHP+' HP. Hearts restore up to '+recovery+' HP. At zero, you respawn after three seconds. Throws lose 2% of base damage per 15 feet, up to 20%. Swings stay at full power.</p><p>Run through the east and west halls. Crouch behind the counters for cover. Face a parked car and press <b>Space</b> or tap <b>Mantle car</b> to climb on. At either end of each hall, find the yellow ladder and press <b>E</b> or tap the prompt to go up or down.</p><p><b>WASD</b> move · <b>Click</b> to enable mouse look<br><b>Click again</b> throw · <b>Space</b> jump<br><b>1–4</b> or scroll to switch<br><b>Esc</b> game menu</p><p>On touchscreens, drag Move to walk, swipe to aim and tap an item to switch.</p><p>Tap <b>Ctrl</b> to crouch or stand. Release it before pressing W. On touch, tap Crouch. Use <b>F</b>, right-click or tap Swing for a close tag with any item. The cricket bat has extra reach.</p><button class="gold" onclick="this.parentNode.close()">Got it</button>')
const syncURL=location.hostname==='grittymcduff.github.io'?'https://campus-toss-bristol.timothy-cronin554517.chatgpt.site/sync':'/sync'
let code='',name='',id=crypto.randomUUID(),game,solo=false,playing=false,paused=false,offset=0,generation=0,busy=false,shots=[],hits=[],lastRound=0,invite=location.hash.slice(1).toUpperCase(),seq=0
const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const time=()=>Date.now()+offset
const player=()=>game.players[id]
function loadPref(k,fallback){try{return JSON.parse(localStorage.getItem('ct-'+k))??fallback}catch{return fallback}}
function savePref(k,v){try{localStorage.setItem('ct-'+k,JSON.stringify(v))}catch{}}
const shirts=uniform,skins=skinColors
let outfit=loadPref('avatar',profiles[0][2]),minutes=loadPref('minutes',5),secret='',recent=loadPref('recent',null)
name=loadPref('name','')
function portrait([c,s,h,g]){
 const hat=['<path d="M23 39Q19 8 52 11Q80 9 77 39L66 28Q43 39 31 29L26 41Z" fill="#47281f"/>','<path d="M22 35Q25 8 50 9Q78 9 78 35Z" fill="'+shirts[c]+'"/><rect x="20" y="30" width="67" height="8" rx="4" fill="#173355"/>','<circle cx="50" cy="17" r="16" fill="#432822"/><path d="M22 39Q20 12 50 14Q81 15 78 39L50 26Z" fill="#432822"/>','<path d="M19 40Q20 10 50 10T81 40" fill="none" stroke="#18305b" stroke-width="6"/><path d="M19 39v15M81 39v15" stroke="'+shirts[c]+'" stroke-width="11"/>'][h]
 return '<svg class="face" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="50" fill="#beeaff"/><path d="M10 100Q12 70 50 70T90 100" fill="'+shirts[c]+'"/><path d="M36 74L50 94L64 74" stroke="#153050" stroke-width="4" fill="none"/><rect x="44" y="88" width="12" height="12" rx="2" fill="white"/><rect x="23" y="17" width="54" height="59" rx="25" fill="'+skins[s]+'"/>'+hat+'<circle cx="38" cy="46" r="3"/><circle cx="62" cy="46" r="3"/><path d="M42 60Q50 67 58 60" stroke="#542922" stroke-width="3" fill="none"/>'+(g?'<g fill="none" stroke="#18223a" stroke-width="3"><rect x="26" y="38" width="21" height="17" rx="6"/><rect x="53" y="38" width="21" height="17" rx="6"/><path d="M47 44h6"/></g>':'')+'</svg>'
}
let studioRenderer
function customize(){
 let draft=[...outfit],rig,angle=-.25,last=0,frameId,drag=null,mode=0,nextAction=0
 if(draft.length===4)draft.push(0)
 modal.classList.add('studio')
 popup(`<div class="studioTop"><h2>Choose your player</h2><button aria-label="Close" id="closeStudio">×</button></div>
 <div class="studioBody"><div class="leftPane">
 <div id="stage"><div id="model"></div><button id="zoomCrew" aria-pressed="false">Close-up</button><div class="turnInfo">Drag to rotate</div></div>
 <div class="choices" id="motion">${['Idle','Run','Duck','Throw'].map((n,i)=>'<button aria-pressed="'+(i===0)+'">'+n+'</button>').join('')}</div>
 </div><div class="wardrobe">
 <div id="people">${profiles.map(([n,job,p],i)=>'<button data-role="'+i+'"><span>'+n+'</span><small>'+job+'</small></button>').join('')}</div>
 <div class="optionLabel">Shirt color</div><div class="choices" id="dyes"></div>
 <div class="optionLabel">Skin tone</div><div class="choices" id="tones"></div>
 <div class="choices" id="hair"></div><div class="choices" id="glasses"></div>
 <button class="gold" id="saveLook">Save player</button>
 </div></div>`)
 const mount=$('#model'),stage=$('#stage'),scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,2.36,-.14,.1,16)
 camera.position.set(0,.23,6);camera.lookAt(0,0,0)
 scene.add(new T.HemisphereLight(0xf8fcff,0xffdfcd,1.78))
 const key=new T.DirectionalLight(0xffe6bd,2.13),rim=new T.DirectionalLight(0xc6eaff,2.4)
 key.position.set(3,5,4);rim.position.set(-3,3,-2);scene.add(key,rim)
 function close(){modal.close()}
 $('#closeStudio').onclick=close
 modal.addEventListener('close',()=>{
  cancelAnimationFrame(frameId);modal.classList.remove('studio')
  if(rig)dispose(rig.mesh)
  studioRenderer?.domElement.remove()
 },{once:true})
 try{
  studioRenderer??=new T.WebGLRenderer({alpha:true,antialias:true})
  mount.appendChild(studioRenderer.domElement)
 }catch{mount.textContent='Enable WebGL to see your player.'}
 const zoom=$('#zoomCrew')
 let portraitMode=false
 zoom.onpointerdown=e=>e.stopPropagation()
 zoom.onclick=()=>{
  portraitMode=!portraitMode
  zoom.setAttribute('aria-pressed',String(portraitMode))
  zoom.textContent=portraitMode?'Full body':'Close-up'
  stage.classList.toggle('portraitMode',portraitMode)
  width=0
 }
 const turn=e=>{if(drag!==null){angle+=(e.clientX-drag)*.016;drag=e.clientX}}
 stage.onpointerdown=e=>{drag=e.clientX;stage.setPointerCapture(e.pointerId)}
 stage.onpointermove=turn;stage.onlostpointercapture=()=>drag=null
 function refresh(){
  if(rig)dispose(rig.mesh)
  rig=makeCrew(draft,true);dress(rig.mesh,true);scene.add(rig.mesh)
  modal.querySelectorAll('[data-role]').forEach((b,i)=>b.setAttribute('aria-pressed',i===draft[4]))
  const opts=[[profiles[draft[4]][2][0],0,1,2,3,4,5,6,7],[0,1,2,3,4],['Hair','Cap','Bun','Headset'],['No glasses','Glasses']]
  ;['#dyes','#tones','#hair','#glasses'].forEach((key,i)=>{
   const el=$(key)
   el.innerHTML=opts[i].map((v,j)=>{
    const label=i===0?['Uniform','Orange','Teal','Purple','Gold','Red','Blue','Green','Pink'][j]:i===1?'Tone '+(j+1):v
    const style=i<2?' style="background:'+(i?skins:shirts)[v]+'"':''
    return '<button title="'+label+'" aria-label="'+label+'" aria-pressed="'+(draft[i]===(i<2?v:j))+'"'+style+'>'+(i>=2?label:'')+'</button>'
   }).join('')
   el.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>{draft[i]=i<2?opts[i][j]:j;refresh()})
  })
 }
 modal.querySelectorAll('[data-role]').forEach((b,i)=>b.onclick=()=>{draft=[...profiles[i][2]];refresh()})
 $('#motion').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
  mode=i;nextAction=0
  $('#motion').querySelectorAll('button').forEach((x,j)=>x.setAttribute('aria-pressed',j===mode))
 })
 $('#saveLook').onclick=()=>{outfit=draft;savePref('avatar',outfit);$('#custom').innerHTML=portrait(outfit)+'Customize';close()}
 refresh()
 let width=0,height=0
 function draw(now){
  frameId=requestAnimationFrame(draw)
  if(now-last<30||!studioRenderer)return
  if(width!==mount.clientWidth||height!==mount.clientHeight){
   width=mount.clientWidth;height=mount.clientHeight
   if(!width||!height)return
   camera.top=portraitMode?2.27:2.36
   camera.bottom=portraitMode?1.24:-.14
   camera.right=(camera.top-camera.bottom)*.5*width/height
   camera.left=-camera.right;camera.updateProjectionMatrix()
   studioRenderer.setPixelRatio(Math.min(devicePixelRatio,1.5));studioRenderer.setSize(width,height,false)
  }
  if(mode===3&&now>nextAction){rig.throwing=.55;nextAction=now+1400}
  pose(rig,Math.min(.05,(now-last)*.001),now*.001,mode===1?5.8:0,mode===2?1:0)
  camera.position.y=.23+(portraitMode?rig.root.position.y-1.02-.34*rig.bend:0)
  rig.mesh.rotation.y=angle
  studioRenderer.render(scene,camera);last=now
 }
 frameId=requestAnimationFrame(draw)
}
function remember(){
 if(!solo&&code){
 recent={code,at:Date.now()};savePref('recent',recent);savePref('room-'+code,{id,secret,name})
 history.replaceState(null,'',location.pathname+'#'+code)
 }
}
function duration(){return game.duration||120000}
function home(join=false,error=''){
 $('#place').hidden=false
 panel.innerHTML='<div class="row profile"><label for="name">Your name</label><button id="custom">'+portrait(outfit)+'Customize</button></div><label><div class="field">'+icon('user')+'<input id="name" autocomplete="nickname" maxlength="16" placeholder="Enter your name"></div></label>'+(join?'<label>Room code<input id="code" maxlength="5" placeholder="ABCDE" style="text-transform:uppercase"></label><button class="gold" id="enter">'+icon('team')+'Join Room</button><button class="plain" id="back">Back</button>':'<button class="gold" id="create">'+icon('plus')+'Create Room</button><button id="join">'+icon('team')+'Join Room</button><button class="plain" id="solo">'+icon('solo')+'Solo Practice</button>')+'<b id="error" hidden></b>'
 $('#custom').onclick=customize
 if(!join&&recent&&Date.now()-recent.at<86400000){
 panel.insertAdjacentHTML('beforeend','<button class="return" id="return">Rejoin '+escapeText(recent.code)+'</button>')
 $('#return').onclick=()=>{invite=recent.code;home(true);enter('join')}
 }
 $('#name').value=name;$('#name').oninput=e=>name=e.target.value
 if(error){$('#error').hidden=false;$('#error').textContent=error}
 if(join){$('#code').value=invite
 if(loadPref('room-'+invite,null))$('#enter').innerHTML=icon('team')+'Rejoin Room'
 $('#enter').onclick=()=>enter('join');$('#back').onclick=()=>{invite='';location.hash='';home()}}
 else{$('#create').onclick=()=>enter('create');$('#join').onclick=()=>home(true);$('#solo').onclick=()=>enter('solo')}
 panel.onkeydown=e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT')$(join?'#enter':'#create').click()}
}
home(/^[A-Z0-9]{5}$/.test(invite))
function enter(action){
 tone();name=name.trim()||'Player '+(10+Math.floor(Math.random()*90))
 savePref('name',name);solo=action==='solo';offset=0;seq=0;shots=[];hits=[]
 id=crypto.randomUUID();secret=crypto.randomUUID()
 if(solo){
 game={host:id,players:{[id]:{name,look:outfit,score:0},a:{name:'Casey',look:profiles[1][2],score:0},b:{name:'Morgan',look:profiles[2][2],score:0},c:{name:'Sloane',look:profiles[4][2],score:0}},duration:minutes*60000,end:Date.now()+minutes*60000+3000}
 start();return}
 code=action==='join'?$('#code').value.trim().toUpperCase():Array.from(crypto.getRandomValues(new Uint8Array(5)),v=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[v%32]).join('')
 if(!/^[A-Z0-9]{5}$/.test(code))return home(true,'Enter the five-character room code.')
 const saved=loadPref('room-'+code,null)
 if(action==='join'&&saved){id=saved.id;secret=saved.secret}
 panel.innerHTML='<h2>Connecting…</h2>';sync(action)
}
let crouch=false,duck=0,air=0,ping=0,lastHud='',swing=0
function position(){
 return [...cam.position.toArray(),yaw,duck].map(v=>Math.round(v*1000)/1000)
}
function nearHeart(){
 return playing&&air<1.5&&player()?.hp<maxHP&&game.hearts?.some(h=>h.ready<=time()&&Math.hypot(cam.position.x-h.x,cam.position.z-h.z)<1.45)
}
let timer,queued='',failures=0
async function sync(action='poll'){
 if(busy){if(action!=='poll')queued=action;return}
 clearTimeout(timer);busy=true
 let gen=generation,begin=Date.now(),delay=500
 try{
 let r=await fetch(syncURL,{method:'POST',body:JSON.stringify({modern:true,code,id,secret,name,action,minutes,look:outfit,pos:playing?position():null,tick:Math.round(performance.timeOrigin+lastFrame),pickup:!!nearHeart(),shots,hits}),signal:AbortSignal.timeout(5000)})
 let data=await r.json()
 if(gen!==generation)return
 if(!r.ok){if(r.status===404||r.status===403){
 savePref('room-'+code,null);if(recent?.code===code){recent=null;savePref('recent',null)}
 }
 if(r.status===503)throw Error();return leave(data,action==='join')}
 failures=0;game=data
 if(action==='create'||action==='join'){seq=player()?.last||0;remember()}
 if(recent&&Date.now()-recent.at>60000)remember()
 const rtt=Date.now()-begin
 ping=ping ? .8*ping+.2*rtt:rtt
 const clock=data.now-begin-rtt/2
 offset=playing?offset*.92+clock*.08:clock
 if(game.end>time()&&lastRound!==game.end){if(playing)stop();start();if(!playing)return}
 if(playing){network();delay=Math.max(2,60-(Date.now()-begin))}
 else lobby()
 }catch(e){if(gen!==generation)return
 if(++failures>8||!game)return leave('Connection lost. Rejoin with your room code.',false,true)
 if(playing)flash('Reconnecting…');delay=500
 }finally{if(gen===generation){busy=false;timer=setTimeout(()=>{let a=queued||'poll';queued='';sync(a)},queued?0:delay)}}
}
async function copyInvite(e){let url=location.origin+location.pathname+'#'+code;try{await navigator.clipboard.writeText(url);e.target.textContent='Link copied!';setTimeout(()=>e.target.textContent='Copy invite link',2000)}catch{prompt('Copy this link',url)}}
let signature=''
function lobby(){
 $('#place').hidden=true
 let host=game.host===id,over=game.end>0,players=Object.entries(game.players).sort((a,b)=>b[1].score-a[1].score)
 let sig=JSON.stringify([host,over,players.map(([k,v])=>[k,v.name,v.score])]);if(sig===signature)return;signature=sig
 panel.innerHTML='<h2>'+(over?'Time’s up!':'Room '+code)+'</h2>'+(solo?'':'<button id="copy">Copy invite link'+(over?' · '+code:'')+'</button>')+'<div class="row"><b>'+(over?'Final scores':'Players · '+players.length+'/8')+'</b></div><div class="list">'+players.map(([k,v])=>'<div class="row"><span class="who">'+portrait(v.look||[1,1,0,0])+escapeText(v.name)+(k===id?' (you)':'')+'</span><b>'+(over?v.score:k===game.host?'Host':'')+'</b></div>').join('')+'</div>'+(host?'<button class="gold" id="start">'+(over?'Play Again':'Start Round')+'</button>':'<p>Waiting for the host to start…</p>')+'<button class="plain" id="leave">Leave</button>'
 if(host){
 $('#start').insertAdjacentHTML('beforebegin','<div id="length" class="choices"><span>Round</span>'+[2,5,10].map(n=>'<button data-time="'+n+'" aria-pressed="'+(n===minutes)+'">'+n+' min</button>').join('')+'</div>')
 $('#length').querySelectorAll('button').forEach(b=>b.onclick=()=>{minutes=Number(b.dataset.time);savePref('minutes',minutes);$('#length').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))})
 }
 if(!solo)$('#copy').onclick=copyInvite
 if(host)$('#start').onclick=()=>solo?enter('solo'):sync('start')
 $('#leave').onclick=()=>leave()
}
function leave(message='',join=false,dropped=false){
 if(!solo&&!dropped&&game&&!message){
 savePref('room-'+code,null)
 if(recent?.code===code){recent=null;savePref('recent',null)}
 }
 if(!solo&&game&&!dropped&&!message)fetch(syncURL,{method:'POST',body:JSON.stringify({id,code,secret,action:'leave'}),keepalive:true}).catch(()=>{})
 generation++;busy=false;failures=0;queued='';clearTimeout(timer);stop();game=null;id=crypto.randomUUID();signature='';lastRound=0;invite='';history.replaceState(null,'',location.pathname);home(join,message)
}
let renderer,cam,scene,held,world,blocks=[],avatars={},balls=[],effects=[],yaw=0,pitch=0,vy=0,index=0,cool=0,keys={},joy=[0,0],touch=matchMedia('(pointer:coarse)').matches
const V=T.Vector3,up=new T.Vector3(0,1,0),pi=Math.PI,colors=[0xff7139,0x19bbbc,0xb674ef,0xffbe17,0xed4873,0x3677ec,0x92ce35,0xed76c9]
function mesh(parent,geo,color,x,y,z){
 let o=new T.Mesh(geo,new T.MeshLambertMaterial({color,flatShading:false}));o.position.set(x,y,z);parent.add(o);return o
}
function box(p,c,x,y,z,w,h,d){return mesh(p,new T.BoxGeometry(w,h,d),c,x,y,z)}
function oval(p,c,x,y,z,w,h=w,d=w,detail=1){let o=mesh(p,new T.IcosahedronGeometry(1,detail),c,x,y,z);o.scale.set(w,h,d);return o}
function group(p,x=0,y=0,z=0){let g=new T.Group();p.add(g);g.position.set(x,y,z);return g}
// Retain indexed vertices. Bake the fixed daylight into static scenery on
// software renderers so the GPU only transforms positions and colors.
const scenery=[],compactSectors=[]
const visibleArea=new T.Frustum(),viewMatrix=new T.Matrix4()
function combine(g,bake=false,study=false){
 const geos=[],trim=[]
 g.updateWorldMatrix(true,true)
 const inv=g.matrixWorld.clone().invert()
 const sun=new V(21,43,16).normalize(),key=new T.Color(0xffefd3).multiplyScalar(2.24/pi)
 const sky=new T.Color(0xe0f1ff),ground=new T.Color(0xffdecb),light=new T.Color(),normal=new V()
 g.traverse(o=>{
  if(!o.isMesh)return
  let a=o.geometry.clone()
  if(bake&&a.type==='BoxGeometry'&&a.attributes.position.count>24){
   // Bevelled metal trims collapse to their exact bounding boxes on the low path.
   a.computeBoundingBox()
   const d=a.boundingBox.getSize(new V())
   if(Math.min(d.x,d.y,d.z)<.29||d.length()<1.25){
    const p=a.boundingBox.getCenter(new V())
    a.dispose()
    a=new T.BoxGeometry(d.x,d.y,d.z).translate(p.x,p.y,p.z)
   }
  }
  a.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld))
  const n=a.attributes.position.count,c=new Float32Array(n*3)
  if(!a.index)a.setIndex(Array.from({length:n},(_,k)=>k))
  for(let i=0;i<n;i++){
   if(bake){
    normal.fromBufferAttribute(a.attributes.normal,i)
    light.copy(ground).lerp(sky,.5+.5*normal.y).multiplyScalar(1.68/pi)
    const direct=Math.max(0,normal.dot(sun))
    light.r+=key.r*direct;light.g+=key.g*direct;light.b+=key.b*direct
    light.multiply(o.material.color).toArray(c,i*3)
   }else o.material.color.toArray(c,i*3)
  }
  if(a.attributes.tone){
   const tone=a.attributes.tone
   for(let i=0;i<n;i++)for(let k=0;k<3;k++)c[i*3+k]*=tone.getX(i)
   a.deleteAttribute('tone')
  }
  a.setAttribute('color',new T.BufferAttribute(c,3))
  if(study)a.setAttribute('finish',new T.BufferAttribute(new Float32Array(n).fill(surface(o.material.color.getHex())),1))
  a.deleteAttribute('uv')
  if(bake)a.deleteAttribute('normal')
  if(bake)a.computeBoundingBox()
  const size=bake&&a.boundingBox.getSize(new V())
  // Broad horizontal caps complete the cover silhouette even at low detail.
  const cap=bake&&size.y<=.23&&Math.min(size.x,size.z)>.4
  if(bake&&!cap&&((size.length()<3.4&&Math.min(size.x,size.y,size.z)<.19)||size.length()<.65))trim.push(a)
  else geos.push(a)
  o.geometry.dispose();o.material.dispose()
 })
 const material=bake?new T.MeshBasicMaterial({vertexColors:true}):new T.MeshLambertMaterial({vertexColors:true})
 const merged=mergeGeometries(geos.concat(trim))
 if(bake&&trim.length&&geos.length){
 merged.computeBoundingSphere()
 merged.userData.distantCount=geos.reduce((n,a)=>n+a.index.count,0)
 scenery.push(merged)
 }
 g.clear();g.add(new T.Mesh(merged,material))
}
// Paint surfaces once, then share them across the campus.
function painted(width,height,draw){
 const c=document.createElement('canvas');c.width=width;c.height=height
 let seed=1941
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 draw(c.getContext('2d'),rand)
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace
 tex.anisotropy=software?1:4
 return tex
}
function grounds(){
 const lawn=painted(2048,2048,quad)
 const labels=[]
 function label(index,x,y,z,w,h,rot){
 const a=new T.PlaneGeometry(w,h)
 const uv=a.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setY(i,1-(index+.99-.98*uv.getY(i))/10)
 a.rotateY(rot);a.translate(x,y,z);labels.push(a)
 }
 const grass=new T.Mesh(new T.PlaneGeometry(96,96),new T.MeshLambertMaterial({map:lawn}))
 grass.rotation.x=-pi/2;grass.receiveShadow=true;scene.add(grass)
 const glass=painted(1024,256,curtainWall)
 glass.wrapS=glass.wrapT=T.RepeatWrapping
 const panes=[],buildings=[]
 function glazing(x,z,w,d,h){
 buildings.push([x,z,w,d,h])
 for(let y=1.6;y<h;y+=3)for(let j=0;j<4;j++){
 const size=j%2?d:w
 const a=new T.PlaneGeometry(size,2).toNonIndexed()
 const uv=a.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*size/14)
 a.translate(0,y,(j%2?w:d)*.5+.085);a.rotateY(j*pi/2);a.translate(x,0,z)
 panes.push(a)
 }
 }
 for(const i of [-1,1])for(const j of [-1,1])for(const k of [-1,1]){
 const pane=new T.PlaneGeometry(6.77,2.03).toNonIndexed()
 pane.rotateY(Math.PI*j/2);pane.translate(34*i+5.29*j,2.34,5.4*k)
 panes.push(pane)
 }
 return {glazing,label,lawn,grass,buildings,finish(){
 const signs=new T.Mesh(mergeGeometries(labels),new T.MeshBasicMaterial({map:painted(1024,1280,directory)}))
 scene.add(signs)
 const windows=new T.Mesh(mergeGeometries(panes),new T.MeshBasicMaterial({map:glass}));this.windows=windows;scene.add(windows)
 }}
}
function leatherBall(g,deluxe=false){
 const texture=deluxe?painted(1024,512,(ctx,rand)=>{
  ctx.fillStyle='#672617';ctx.fillRect(0,0,1024,512)
  for(let row=0;row<104;row++)for(let i=0;i<180;i++){
   const x=i*5.8+row%2*2.9+rand()*.86,y=row*5+rand()*.73
   ctx.fillStyle=['#974023','#9b3b21','#a34628','#a44323'][(rand()*4)|0]
   ctx.beginPath();ctx.ellipse(x,y,2.9,2.51,rand()*.28,0,2*pi);ctx.fill()
   ctx.fillStyle='#f9914d88';ctx.fillRect(x-1.5,y-1.9,2.8,1.15)
  }
  ctx.fillStyle='#ffe8c4'
  for(const y of [127,360])ctx.fillRect(0,y,1024,25)
  for(let x=0;x<1024;x+=256){
   ctx.fillStyle='#4d1b13';ctx.fillRect(x-2,0,5,512)
   ctx.fillStyle='#dc7846';ctx.fillRect(x+3,0,1,512)
   for(let y=5;y<510;y+=9)for(const sign of [-1,1])ctx.fillRect(x+sign*6,y,1.5,5)
  }
  ctx.translate(308,256);ctx.rotate(-pi/2)
  ctx.fillStyle='#ffd696';ctx.font='italic 900 21px sans-serif';ctx.textAlign='center'
  ctx.fillText('CAMPUS',0,0)
 }):painted(512,256,(ctx,rand)=>{
 ctx.fillStyle='#a64024';ctx.fillRect(0,0,512,256)
 for(let i=0;i<23000;i++){
 ctx.fillStyle=i%2?'#4b1c1980':'#ffbc844d';ctx.fillRect(rand()*512,rand()*256,1.3,1.2)
 }
 ctx.fillStyle='#fff1d8';for(let y of [61,183])ctx.fillRect(0,y,512,12)
 ctx.fillStyle='#56221a';for(let x of [0,128,256,384])ctx.fillRect(x,0,2,256)
 })
 const geo=new T.SphereGeometry(1,deluxe?76:software?16:36,deluxe?56:software?12:28)
 const pos=geo.attributes.position
 for(let i=0;i<pos.count;i++){
 let y=pos.getY(i),r=.149*(1-.32*y*y)
 pos.setXYZ(i,pos.getX(i)*r,.248*y,pos.getZ(i)*r)
 }
 geo.rotateZ(-pi/2);geo.rotateX(-.58);geo.computeVertexNormals()
 const ball=new T.Mesh(geo,new T.MeshPhongMaterial({map:texture,bumpMap:texture,bumpScale:.0023,specular:0x363334,shininess:24}));g.add(ball)
 const seam=group(g);seam.rotation.x=-.58
 for(let i=-4;i<=4;i++){
 let x=i*.023,z=.151-.149*.82*(x/.248)**2
 oval(seam,0xfff5df,x,0,z,.007,.026,.005,deluxe?3:1)
 }
 oval(seam,0xfff6df,0,0,.15,.112,.006,.005,2)
 combine(seam)
}

function init(){
 const test=document.createElement('canvas').getContext('webgl2')
 const ext=test?.getExtension('WEBGL_debug_renderer_info')
 const aa=profileFor(ext?test.getParameter(ext.UNMASKED_RENDERER_WEBGL):'')==='discrete'
 test?.getExtension('WEBGL_lose_context')?.loseContext()
 renderer=new T.WebGLRenderer({antialias:aa,powerPreference:"high-performance"});document.body.prepend(renderer.domElement)
 const gl=renderer.getContext?.(),debug=gl?.getExtension('WEBGL_debug_renderer_info')
 profile=profileFor(debug?gl.getParameter(debug.UNMASKED_RENDERER_WEBGL):'')
 software=profile==='software';compact=profile!=='discrete';qualityControl=new QualityControl(profile)
 if(software)scale=.33
 scene=new T.Scene();cam=new T.PerspectiveCamera(70,1,.025,150);cam.rotation.order='YXZ';scene.add(cam)
 scene.background=new T.Color(0x78c7f9);scene.fog=new T.FogExp2(0xd1e9fc,.011)
 const hemi=new T.HemisphereLight(0xe0f1ff,0xffdecb,1.68);scene.add(hemi);let sun=new T.DirectionalLight(0xffefd3,2.24);sun.position.set(21,43,16);scene.add(sun)
 const sky=new T.Mesh(new T.SphereGeometry(114,32,16),new T.MeshBasicMaterial({map:painted(2048,1024,atmosphere),side:T.BackSide,depthWrite:false,fog:false}))
 scene.add(sky)
 if(renderer.shadowMap){
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
 renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true
 sun.castShadow=true;sun.shadow.mapSize.set(software?1024:compact||touch?2048:4096,software?1024:compact||touch?2048:4096)
 Object.assign(sun.shadow.camera,{left:-60,right:60,bottom:-60,top:60,near:1,far:106})
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.045;sun.shadow.bias=-.00015
 }
 const trees=[],beds=[],flowers=[],lowWalls=[],real=group(scene),classicTrees=group(scene),original=new Set(),crowns=new Set()
 world=group(scene)
 const B=(...a)=>box(world,...a)
 const O=(c,x,y,z,w,h,d,detail=1)=>{
  const o=oval(world,c,x,y,z,w,h,d,compact?detail:Math.max(1,detail))
  if(!detail&&compact)o.geometry.attributes.normal.copy(o.geometry.attributes.position)
  if(w>.32)beds.push([x,y,z,w,h,d])
  else flowers.push([x,y,z,c])
  original.add(o)
  return o
 }
 const R=(c,x,y,z,w,h,d,r)=>compact&&!r&&Math.min(w,h,d)<.18?B(c,x,y,z,w,h,d):mesh(world,rounded(w,h,d,r),c,x,y,z)
 const surfaces=grounds()
 function tree(x,z,palette){
 trees.push([x,z,palette])
 const first=world.children.length
 const colors=[[0xc54b20,0xf47818,0xffad19,0xffce39],[0x327936,0x57a32d,0x84c432,0xb5dc3c],[0x9f3231,0xdd4329,0xf86128,0xff9134]][palette]
 mesh(world,new T.CylinderGeometry(.17,.32,3.45,7),0x74412b,x,1.725,z)
 for(let j of [-1,1])mesh(world,new T.CylinderGeometry(.072,.17,1.9,7),0x784531,x+j*.48,2.83,z).rotation.z=-j*.65
 const count=compact?6:13
 for(let n=0;n<count;n++){
 const a=n*2.4+x,t=n/count,r=n?1.62*Math.sqrt(1-t):0,y=n?3.35+t*2.62:4.36
 const l=n?1.15+.18*Math.sin(n*5):1.97
 const crown=mesh(world,foliage(a,compact),colors[n?Math.min(3,Math.floor(t*3.55+.32*Math.sin(a)+.35)):0],x+r*Math.cos(a),y,z+r*Math.sin(a))
 crown.scale.set(l*1.17,l,l)
 crowns.add(crown);crown.rotation.y=a
 }
 for(const o of world.children.slice(first))original.add(o)
 }
 function satellite(x,z,height,r,side,angle){
 // Local +Y is the focus axis, with the receiver supported from three rim points.
 const mount=group(world,x-side*r*.44*Math.sin(angle),height,z)
 mount.rotation.z=angle*side
 const bowl=new T.SphereGeometry(r,software?16:28,6,0,2*pi,0,1.2)
 const back=mesh(mount,bowl,0xfaf8ef,0,0,0)
 back.scale.y=.44;back.rotation.z=pi
 const liner=bowl.clone()
 liner.scale(-1,1,1);liner.computeVertexNormals()
 const face=mesh(mount,liner,0xe8f5ff,0,.04,0)
 face.scale.copy(back.scale);face.rotation.copy(back.rotation)
 const edge=-r*.44*Math.cos(1.2),radius=r*Math.sin(1.2)
 mesh(mount,new T.CylinderGeometry(radius+.04,radius+.04,.12,software?16:28,1,true),0xa4b8c7,0,edge,0)
 for(let n=0;n<3;n++){
 const t=n*2*pi/3
 const arm=new T.Vector3(radius*Math.cos(t),edge-1.31,radius*Math.sin(t))
 const strut=box(mount,0x5c7181,arm.x/2,1.31+arm.y/2,arm.z/2,.064,arm.length(),.064)
 strut.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),arm.normalize())
 }
 mesh(mount,new T.CylinderGeometry(.21,.31,.53,10),0xffffff,0,1.36,0)
 mesh(mount,new T.CylinderGeometry(.23,.23,.09,10),0x21657d,0,1.56,0)
 blocks.push([x,z,.7,.7,height-1.015,height-2.165])
 // Narrow slices follow the tilt of the satellite reflector.
 for(let n=-3;n<=3;n++){
 const localX=n*radius/3.5
 const halfZ=Math.sqrt(radius*radius-localX*localX)
 const cx=mount.position.x+localX*Math.cos(angle)-edge*Math.sin(angle)*side
 const y=height+localX*Math.sin(angle)*side+edge*Math.cos(angle)
 blocks.push([cx,z,2*radius/7,halfZ*1.85,y+.18,Math.max(1.95,y-.67)])
 }
 B(0x5b778a,x,height-1.59,z,.7,1.15,.7)
 B(0x21788e,x,1.65,z,r===3?1.84:1.31,.22,r===3?1.84:1.31)
 }
 let wing=0
 function building(x,z,w,d,h){
 const idx=wing++,accent=accents[idx]
 surfaces.glazing(x,z,w,d,h);blocks.push([x,z,w+.36,d+.36,h+.41]);R(idx%2?0xb96342:0xcf8051,x,h/2,z,w,h,d)
 for(let y=1.6;y<h;y+=3){
 R(0xffeed5,x,y-1,z,w+.39,.16,d+.39)
 R(0x225068,x,y+1.04,z,w+.32,.17,d+.32)
 }
 for(const a of [-1,1])for(const b of [-1,1])R(0xf6e9d4,x+a*(w/2-.25),h/2,z+b*(d/2-.25),.86,h,.86,.24)
 R(0xfffbee,x,h,z,w+.7,.4,d+.7);R(0x426075,x,h+.4,z,w+.22,.42,d+.22)
 R(0xbbcbd5,x,h+.7,z,w*.5,1.3,d*.58)
 const angle=idx===0?0:idx===3?pi:-Math.sign(x)*pi/2
 const wide=idx<4,span=wide?11:4.8,depth=(Math.sin(angle)**2>.5?w:d)/2
 const front=group(world,x,0,z);front.rotation.y=angle
 const F=(c,u,y,v,b,a,l)=>{
 const o=!software&&l>.16?mesh(front,rounded(b,a,l,.11),c,u,y,depth+v):box(front,c,u,y,depth+v,b,a,l)
 const along=Math.round(Math.cos(angle)),across=Math.round(Math.sin(angle))
 if(l>.1)blocks.push([x+along*u+across*(depth+v),z-across*u+along*(depth+v),across?l:b,across?b:l,y+a/2,y-a/2])
 return o
 }
 const top=wide?h+.33:4.65
 F(0x122e4c,0,top,.23,span+.2,span/7+.15,.46)
 surfaces.label(idx,x+Math.sin(angle)*(depth+.48),top,z+Math.cos(angle)*(depth+.48),span,span/7,angle)
 F(0x1a3953,0,1.45,.17,span*.73,2.9,.22)
 for(const j of [-1,1]){
 F(0x5695ab,j*.66,1.41,.31,1.22,2.64,.08)
 F(0xf9e4bf,j*.15,1.3,.39,.055,.72,.065)
 F(accent,j*span*.39,1.48,.21,.29,2.96,.44)
 if(wide){
 F(0xb96342,j*7,h/2,.12,1.48,h,.48)
 F(0xffeedb,j*7,h-.5,.4,1.56,.24,.12)
 F(accent,j*7,h*.61,.4,.82,3.6,.12)
 }
 }
 F(0x183a50,0,3.04,.74,span,.34,1.86)
 F(accent,0,3.16,1.68,span,.18,.09)
 F(0xfff3d3,0,2.86,1.3,span*.92,.06,.44)
 }
 building(0,-48,42,10,12);building(-53,0,8,36,9);building(54,2,10,34,6);building(2,48,36,10,9)
 perimeter(B,blocks,surfaces.label,tree,O,R)
 for(let i of [-1,1])for(let j of [-1,1]){
 building(19*i,7*j,6,6,6)
 for(let k of [0,1]){
 let x=(6+k*4)*i,z=(6+k*2)*j
 R(0xdbc3a2,x,.44,z,2.53,.88,2.53)
 B(0x9c795e,x,.17,z,2.55,.12,2.55)
 R(0xfff0d2,x,.84,z,2.6,.18,2.6)
 R(0x327c44,x,1,z,2.34,.52,2.34)
 for(let a of [-1,0,1])for(let b of [-1,0,1]){
 O([0x498c31,0x73ae36,0x86c746][(a*b+i*j+3)%3],x+a*.76,1.13,z+b*.76,.61,.37,.61,0)
 }
 blocks.push([x,z,2.65,2.65,1.44])
 if(!k){blocks.push([x,z,.55,.6,3.5]);tree(x,z,i*j>0?0:1)
 }
 for(let n=0;n<12;n++)O([0xff526a,0xffc134,0xffefbe][n%3],x+Math.sin(n*pi/6)*1.03,1.42,z+Math.cos(n*pi/6)*1.03,.17,.16,.17,0)
 }
 let x=i*18,z=j*14;blocks.push([x,z,2,2,3]);B(0xd3dcdc,x,1.4,z,1.8,2.8,1.8)
 satellite(x,z,4.22,3,i,.65)
 }
 for(let i=0;i<(software?40:64);i++){
 let a=software?i*pi/20:i*.61,x=Math.sin(a)*63,z=Math.cos(a)*63
 mesh(world,foliage(i,true,software),[0xe88925,0x83b737,0x34794f][i%3],x,4,z).scale.set(6,5+i%6,6);original.add(world.children.at(-1));crowns.add(world.children.at(-1))
 }
 for(let x of [-8,8])for(let z of [-14,14,0]){
 B(0x275942,x,.44,z,4,.85,1);B(0x488f33,x,.92,z,4.06,.52,1.12)
 for(let n=0;n<7;n++)O(n%2?0x6ab338:0x88c338,x-1.71+n*.57,1.04,z,.49,.33,.65,0)
 blocks.push([x,z,4.28,1.22,1.32])
 }
 const brick=new T.MeshLambertMaterial({map:painted(1024,320,(c,rand)=>{
 c.fillStyle='#d6a78b';c.fillRect(0,0,1024,320)
 for(let i=0;i<5;i++)for(let j=-1;j<8;j++){
 let x=j*128+(i%2)*64,y=i*64
 c.fillStyle=['#af523b','#c96b47','#b55a40','#c06345','#ad5134'][Math.floor(rand()*5)]
 c.fillRect(x+2,y+2,124,60)
 c.fillStyle='#ffcd9170';c.fillRect(x+2,y+59,124,3)
 c.fillStyle='#68271a70';c.fillRect(x+2,y+2,124,4)
 }
 for(let i=0;i<14000;i++){
 c.fillStyle=i%2?'#ffc89227':'#6e30272d';c.fillRect(rand()*1024,rand()*320,rand()*6,2)
 }
 })})
 // Low campus walls and tall freestanding notice boards.
 for(let i of [-1,1]){
 for(let j of [-1,1]){
 let x=3.6*i,z=8*j
 const masonry=new T.BoxGeometry(4.2,1.3,.62)
 const uv=masonry.attributes.uv
 for(let k=0;k<uv.count;k++)uv.setX(k,uv.getX(k)*(k<8?.15:1))
 const wall=new T.Mesh(masonry,brick)
 wall.position.set(x,.65,z);wall.castShadow=wall.receiveShadow=true;scene.add(wall);lowWalls.push(wall)
 B(0x733d32,x,1.26,z,4.24,.075,.65)
 B(0xc6ac90,x,.095,z,4.27,.19,.68)
 R(0xf6ecce,x,1.34,z,4.34,.13,.72)
 blocks.push([x,z,4.34,.72,1.405])
 x=i*14.5;z=j*3.5
 R(0x184c66,x,1.36,z,.55,2.72,3.5)
 B(0x23a7aa,x,1.5,z,.58,1.92,3.2)
 B(0xffd851,x,2.68,z,.62,.13,3.58)
 for(const k of [-1,1]){
 const tile=group(world,x+k*.31,0,z);tile.rotation.y=k*pi/2
 box(tile,0x122e4c,0,1.5,0,2.86,1.68,.05)
 for(let n=0;n<3;n++)surfaces.label(n===0?0:n===1?3:4+(i>0?2:0)+(j>0?1:0),x+k*.347,2-n*.51,z,2.72,.43,k*pi/2)
 }
 blocks.push([x,z,.62,3.58,2.75])
 }
 }
 // The approach road wraps around a planted island at the south entrance.
 B(0xf5f5ee,0,3.6,20,.13,7,.13)
 B(0x138d98,1.12,6.25,20,2.24,1.18,.065)
 B(0xffca43,.47,6.25,20,.28,1.19,.075)
 blocks.push([0,20,.2,.2,7],[1.12,20,2.24,.07,6.84,5.66])
 for(let i=0;i<14;i++){
 let a=2*pi*i/14,x=Math.cos(a)*2.9,z=20+Math.sin(a)*2.9
 blocks.push([x,z,1.22,1.22,.73])
 O(0x358b54,x,.35,z,.75,.42,.72)
 O([0xf8c335,0xf56880,0xffffff][i%3],x,.7,z,.19,.17,.19,0)
 }
 for(let sign of [-1,1]){
 for(let z of [-16,-6,6,16]){
 const x=sign*22.8
 B(0x233f56,x,2,z,.115,4,.115);B(0x233f56,x-.35*sign,4,z,.9,.14,.28)
 B(0xffffdb,x-.53*sign,3.92,z,.54,.08,.27)
 blocks.push([x,z,.16,.16,4],[x-.35*sign,z,.9,.28,4.08,3.84])
 }
 }
 // Striped employee parking along the glass wing.
 for(const {x,z,color:c} of cars){
 mesh(world,rounded(4,.68,1.84,.19,software?3:5),c,x,.65,z)
 mesh(world,windshield(software),0x27637e,x+.14,1.225,z)
 R(c,x+.195,1.49,z,1.97,.10,1.56)
 B(0x102e46,x+.195,1.43,z,1.93,.041,1.55)
 B(0x9cdbed,x-1.06,1.117,z,.044,.105,1.59).rotation.z=-.77
 B(0xe9f7fc,x-2.012,.922,z,.035,.047,1.3)
 for(let a of [.65,.76,.87])B(0x456074,x-2.05,a,z,.02,.031,.96)
 R(0x213951,x+2.02,.47,z,.1,.16,1.8)
 B(0xfaffde,x+2.015,.75,z,.04,.19,.5)
 R(0xdee8ee,x-2,.52,z,.12,.16,1.74)
 B(0x173045,x-2,.76,z,.09,.25,1.03)
 B(0xfcecd7,x-2.055,.68,z,.04,.16,.49)
 R(0x22384b,x,.38,z,3.95,.15,1.86)

 for(let j of [-1,1]){
 R(0xfffbce,x-2,.82,z+j*.68,.09,.2,.37)
 R(0xd83e38,x+2,.84,z+j*.63,.08,.21,.51)
 B(0x153747,x+.23,1.22,z+j*.817,.098,.5,.06).rotation.x=-j*.22
 for(let k of [-1,1]){
 const trim=B(c,x+.17+k*1.09,1.22,z+j*.81,.1,.65,.08)
 trim.rotation.set(-j*.21,0,k*(k<0?.76:.62))
 }
 B(0xd4e8e8,x+.14,.992,z+j*.88,2.67,.043,.048)
 B(0x284559,x+.24,.65,z+j*.922,.024,.62,.022)
 B(0xeffbff,x+.91,.87,z+j*.93,.23,.055,.043)
 B(0x132e47,x-1.51,hood+.002,z+j*.58,.74,.01,.021)
 R(0x1b3445,x-.74,1.09,z+j*.945,.23,.14,.18)
 B(0xe2eaef,x+.06,.87,z+j*.93,.23,.055,.043)
 for(let k of [-1,1]){
 mesh(world,software?new T.CylinderGeometry(.365,.365,.23,12):new T.LatheGeometry([[.21,-.115],[.32,-.115],[.365,-.071],[.365,.071],[.32,.115],[.21,.115]].map(([r,y])=>new T.Vector2(r,y)),22),0x1d2c40,x+1.29*k,.4,z+.88*j).rotation.x=pi/2
 mesh(world,new T.CylinderGeometry(.229,.229,.25,software?12:22),0xc3d1da,x+1.29*k,.4,z+.88*j).rotation.x=pi/2
 }
 }
 for(let k of [-1,1])for(let j of [-1,1]){
 mesh(world,new T.CylinderGeometry(.135,.135,.03,6),0x364960,x+1.29*k,.4,z+1.012*j).rotation.x=pi/2
 }
 blocks.push(...carBounds({x,z}))
 }
 // Autumn tree walk and satellite courtyard.
 for(let [x,z] of [[-25,-14],[-25,-6],[-25,6],[-25,14],[-21,-23],[21,-23],[-21,23],[21,23],[-8,-24],[8,-24]]){
 blocks.push([x,z,.46,.48,3.3])
 tree(x,z,(Math.abs(z)+(x>0?1:0))%3)
 }
 for(let i of [-1,1]){
 for(let j of [-1,1]){
 let x=17*i,z=23*j
 B(0xf0e6cf,x,.11,z,4.2,.22,3.8);blocks.push([x,z,4.2,3.8,.22,0,'step']);B(0xbecfdb,x,1.18,z,1.26,2.18,1.26)
 blocks.push([x,z,1.26,1.26,2.3])
 satellite(x,z,3.79,2.65,i,.68)
 }
 }
 // Low perimeter hedges mark the playable boundary.
 for(let sign of [-1,1]){
 R(0x387b48,0,.56,sign*(halfDepth+.25),halfWidth*2+1,1.12,.55)
 R(0x387b48,sign*(halfWidth+.25),.56,0,.55,1.12,halfDepth*2)
 }
 surfaces.finish()
 for(let i of [-1,1]){
 for(let j of [-1,1]){
 let x=i*3.8,z=j*12
 for(let k of [-1,1])B(0x27394b,x+k*.86,.33,z,.09,.64,.5)
 for(let y of [.62,.86,1.08])B(0xba6233,x,y,z-j*.22,2.24,.17,.083)
 B(0xe69144,x,.55,z,2.24,.095,.56)
 blocks.push([x,z,2.24,.56,1.18])
 for(let q of [3,9,15]){
 B(0x1c394d,i*1.79,.44,j*q,.14,.88,.14)
 B(0xffeda1,i*1.79,.81,j*q,.16,.17,.16)
 blocks.push([i*1.79,j*q,.14,.14,.91])
 }
 }
 }
 localBlocks=colliderIndex(blocks)
 if(compact){
  const ctx=surfaces.lawn.image.getContext('2d')
  ctx.resetTransform()
  paintShadows(ctx,blocks,true)
 }
 // Batch nearby geometry together so off-camera wings are culled as units.
 const sectors=new Map()
 for(const obj of [...world.children]){
 const key=Math.round(obj.position.x/14)+','+Math.round(obj.position.z/14)
 if(!sectors.has(key))sectors.set(key,group(world))
 sectors.get(key).add(obj)
 }
 for(const sector of sectors.values()){
 const variant=group(real)
 for(const o of sector.children)if(!original.has(o))variant.add(o.clone())
 if(variant.children.length){
  combine(variant,false,true)
  variant.children[0].castShadow=variant.children[0].receiveShadow=true
 }
 const old=group(classicTrees)
 for(const o of [...sector.children])if(crowns.has(o))old.add(o)
 if(old.children.length){
  combine(old,compact)
  old.children[0].castShadow=old.children[0].receiveShadow=true
 }
 if(!sector.children.length)continue
 combine(sector,compact)
 const shell=sector.children[0]
 shell.castShadow=shell.receiveShadow=true
 if(compact){shell.geometry.computeBoundingBox();compactSectors.push(shell)}
 }
 const fresh=painted(2048,2048,quad)
 contacts(fresh,blocks)
 applyStyle=lighting({renderer,cam,scene,world,classicTrees,real,sun,hemi,sky,surfaces:{...surfaces,lawn:fresh},trees,beds,flowers,tex:studyTextures,software,lowWalls,compact})
 held=group(cam);resize()
}
let scale=1,software=false,profile,compact,qualityControl,sampleAt=0,samples=0,slowFrames=0,prevFrame=0
function resize(){
 if(!renderer)return
 cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()
 renderer.setPixelRatio(ratio(profile,innerWidth,innerHeight,devicePixelRatio,nativeSize,scale))
 renderer.setSize(innerWidth,innerHeight)
}
function startMeter(now=performance.now()){
 sampleAt=now;samples=0;prevFrame=0;slowFrames=0
 qualityControl?.reset()
}
function monitor(now){
 if(document.hidden||paused){startMeter(now);return}
 if(prevFrame&&now-prevFrame>1000/30+.5)slowFrames++
 prevFrame=now
 const elapsed=now-sampleAt
 samples++
 if(elapsed<850)return
 const rate=samples*1000/elapsed,fraction=slowFrames/samples
 fpsLabel.textContent=Math.round(rate)+' FPS · '+styles[style]+(touch?'':' [G] · '+renderer.domElement.width+'×'+renderer.domElement.height)
 updateMeter(rate)
 fpsLabel.style.color=rate<30?'#ffcb60':'#e1fff2'
 samples=0;sampleAt=now;slowFrames=0
 if(nativeSize||viewing||pendingMode!==null)return
 const next=qualityControl.update(style,scale,rate,fraction)
 if(next.mode!==style){setMode(next.mode);flash(styles[style]+' · Auto')}
 if(next.scale!==scale){scale=next.scale;resize()}
}
addEventListener('resize',()=>{resize();startMeter();refresh()})
document.addEventListener('visibilitychange',()=>startMeter())
function item(parent,k){
 let g=group(parent)
 if(k===0){
 oval(g,0xad4822,0,0,0,.245,.149,.149,software?2:4)
 for(let i of [-1,1])oval(g,0xfff6e6,i*.158,0,0,.019,.119,.119,software?1:3)
 box(g,0xf7dfb1,0,.121,.084,.16,.012,.014)
 for(let j=-3;j<=3;j++)box(g,0xffffff,j*.021,.121,.084,.009,.012,.052).rotation.x=.63
 }else if(k===1){
 box(g,0xb2c3d4,0,0,0,.55,.025,.36);box(g,0x25384b,0,.015,-.05,.48,.01,.18);box(g,0x788a9b,0,.014,.105,.14,.01,.09)
 let lid=group(g,0,0,-.17);lid.rotation.x=-.22;box(lid,0x172335,0,.17,0,.55,.34,.024);box(lid,0x36b3ed,0,.17,.014,.51,.29,.008);box(lid,0xffffff,0,.17,.02,.08,.08,.01).rotation.z=.78
 }else if(k===3){
 box(g,0x153859,0,-.035,0,.066,.42,.064)
 for(let i=0;i<5;i++)box(g,0x28c3b8,0,-.19+i*.055,0,.07,.024,.07)
 box(g,0xffcf75,0,.37,0,.18,.53,.075)
 box(g,0x0c8394,0,.49,0,.184,.18,.081)
 box(g,0xff7040,0,.38,0,.185,.035,.082)
 box(g,0xffefab,0,.63,0,.185,.035,.082)
 }else{oval(g,0xffffff,0,0,0,.11,.084,.17,software?1:3);box(g,0x223445,0,.076,-.038,.023,.036,.07);box(g,0x334557,0,.058,-.09,.005,.032,.08)}
 return g
}
function dispose(g){g.removeFromParent();g.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()})}
const equipment=[]
function showProp(k){
 const slot=equipment[k]
 if(!slot)return
 if(style===3&&!slot.deluxe){
  const model=slot.deluxe=closeProp(k,painted)
  if(k===0)leatherBall(model,true)
  model.rotation.copy(slot.basic.rotation)
  slot.add(model)
 }
 slot.basic.visible=style!==3
 if(slot.deluxe)slot.deluxe.visible=style===3
}
function select(k){
 if(swing>0)return
 index=(k+4)%4;swing=0;$('#throw').textContent=index===3?'Swing':'Toss';held.clear()
 if(equipment[index])held.add(equipment[index])
 else{
 const slot=equipment[index]=group(held)
 let g
 if(index===0){g=group(slot);leatherBall(g);g.rotation.set(.12,-.39,.32)}
 else{g=item(slot,index);combine(g);g.rotation.set(.25,-.45,.21)}
 if(index===3)g.rotation.set(-.45,-.2,.12)
 slot.basic=g
 let y=[-.15,-.075,-.09,-.09][index]
 // Build one continuous grip and tapered cuff around the original item pivot.
 const grip=group(slot),skin=skins[outfit[1]],fabric=outfit[4]===1?'#9da5b0':shirts[outfit[0]]
 // The laptop is supported under the near edge of the keyboard.
 if(index===1)grip.position.set(-.025,-.025,.095)
 const wrist=new V(.06,y-.029,.146),elbow=new V(.164,y-.108,.454)
 const axis=elbow.clone().sub(wrist).normalize()
 function band(c,t0,t1,r0,r1){
  const pos=wrist.clone().lerp(elbow,(t0+t1)/2)
  const piece=mesh(grip,new T.CylinderGeometry(r1,r0,wrist.distanceTo(elbow)*(t1-t0),software?12:24),c,pos.x,pos.y,pos.z)
  piece.quaternion.setFromUnitVectors(up,axis)
 }
 oval(grip,skin,.043,y,.086,.088,.075,.101,2)
 band(skin,-.14,.48,.067,.079)
 band(fabric,.35,1,.089,.116)
 band(new T.Color(fabric).multiplyScalar(.59),.29,.37,.088,.092)
 band(new T.Color(fabric).multiplyScalar(1.22),.31,.425,.091,.095)
 band(fabric,.43,.49,.096,.094)
 const thumb=oval(grip,skin,-.015,y+.055,.134,.036,.076,.04,2)
 thumb.rotation.z=.51
 oval(grip,skin,-.043,y+.103,.135,.033,.044,.034,2).rotation.z=.4
 oval(grip,new T.Color(skin).lerp(new T.Color('#ffe6ce'),.29),-.049,y+.11,.162,.019,.024,.006,1).rotation.z=.41
 for(let j=0;j<4;j++){
  const ball=index===0
  const finger=oval(grip,skin,ball?.119-j*.041:.082,y+(ball?.056:.048-j*.029),ball?-.046:-.005,.022,.048,.034,2)
  finger.rotation.x=ball?-.46:1.25
 }
 combine(grip)
 }
 showProp(index)
 $('#items').innerHTML=['Football','Laptop','Mouse','Cricket bat'].map((n,i)=>'<span style="color:'+(i===index?'#ffce32':'white')+'">'+(i+1)+' '+n+'<small>'+power[i]+' BASE</small></span>').join('')
 $('#items').childNodes.forEach((s,i)=>s.onclick=()=>select(i))
}
function character(look){
 const rig=makeCrew(look,false,software)
 rig.look=look
 rig.mesh.layers.enable(3)
 if(compact){
  // An animated rig can crouch, lunge or extend a hand past its rest pose.
  rig.mesh.boundingSphere=new T.Sphere(new V(0,1.06,0),1.68)
  rig.mesh.frustumCulled=true
 }
 rig.standard=rig.mesh.geometry
 const g=group(scene);g.add(rig.mesh)
 g.addEventListener('removed',()=>{
  rig.mesh.skeleton.dispose()
  if(rig.mesh.tailoredMaterial){
   const unused=rig.mesh.material===rig.mesh.tailoredMaterial?rig.mesh.standardMaterial:rig.mesh.tailoredMaterial
   unused.dispose()
  }
  if(rig.close)(rig.mesh.geometry===rig.close?rig.standard:rig.close).dispose()
 })
 let shade=mesh(g,new T.CircleGeometry(.54,16),0x173c36,0,.128,0)
 shade.rotation.x=-pi/2;shade.material.transparent=true;shade.material.opacity=.2;shade.material.depthWrite=false
 return {g,rig}
}
function characterDetail(v){
 const range=v.g.position.distanceToSquared(cam.position)
 const small=range>(software?49:compact&&style<2?196:625)
 const refined=style===3&&range<625
 dress(v.rig.mesh,refined)
 if(!v.rig.close&&(!compact||style>=2||software)){
  const high=makeCrew(v.rig.look,!software).mesh
  v.rig.close=high.geometry
  high.material.dispose();high.skeleton.dispose()
 }
 if(v.rig.close){
  const closeLimit=compact&&style<2&&!software?0:(v.rig.mesh.geometry===v.rig.close?7:6)*(style===3?2:1)
  v.rig.mesh.geometry=range<closeLimit**2&&(software||scale>.62)?v.rig.close:v.rig.standard
 }
 const body=v.rig.mesh.geometry
 body.setDrawRange(0,small?body.userData.distantCount:Infinity)
}
function avatar(k,a,i){
 const {g,rig}=character(a.look||profiles[i%5][2])
 const tag=document.createElement('div')
 tag.className='nameTag';tag.textContent=a.name;tag.hidden=true
 $('#labels').appendChild(tag)
 let bat=group(rig.joints[0].hand,0,-.078,.026)
 bat.visible=false;bat.scale.setScalar(1.2)
 let prop=item(bat,3);prop.rotation.x=1.38
 return avatars[k]={g,tag,bat,prop,propIndex:3,rig,travel:new V(),target:new V(),predicted:new V(),motion:new Motion(),last:0,ready:0,duck:0,swing:0}
}
let drops=[],spawnPoint,previousHP=maxHP,knockout=0
function heartPickup(){
 const g=group(scene)
 // Continuous silhouette with a rounded cleft and a soft point.
 const heart=new T.Shape()
 heart.moveTo(0,.145)
 heart.bezierCurveTo(-.055,.145,-.078,.303,-.215,.303)
 heart.bezierCurveTo(-.398,.303,-.448,.082,-.305,-.074)
 heart.bezierCurveTo(-.209,-.18,-.04,-.302,0,-.348)
 heart.bezierCurveTo(.04,-.302,.209,-.18,.305,-.074)
 heart.bezierCurveTo(.448,.082,.398,.303,.215,.303)
 heart.bezierCurveTo(.078,.303,.055,.145,0,.145)
 const shell=new T.ExtrudeGeometry(heart,{curveSegments:software?5:9,depth:.10,
  bevelThickness:.064,bevelSize:.038,bevelSegments:software?2:4})
 mesh(g,shell,0xff1748,0,0,-.05)
 const plus=new T.Shape()
 plus.moveTo(-.052,.159)
 for(const [x,y] of [[.052,.159],[.052,.052],[.159,.052],[.159,-.052],[.052,-.052],
  [.052,-.159],[-.052,-.159],[-.052,-.052],[-.159,-.052],[-.159,.052],[-.052,.052]])plus.lineTo(x,y)
 plus.closePath()
 mesh(g,new T.ExtrudeGeometry(plus,{depth:.016,bevelEnabled:false}),0xffffff,0,0,.11)
 let ring=mesh(g,new T.TorusGeometry(.51,.032,software?4:6,software?16:32),0xffefae,0,-.87,0)
 ring.rotation.x=pi/2;combine(g)
 return g
}
function updateHealth(t){
 let a=player(),now=time()
 if(solo&&air<1.5&&game.end-now<=duration())heal(a,game.hearts,cam.position.x,cam.position.z,now)
 let out=a.out>now,hp=out?0:a.hp||maxHP
 if(out&&knockout!==a.out){
 ride=null;knockout=a.out;shooting=contact=false;swing=0;vy=0;cam.position.copy(spawnPoint);air=0;duck=0;crouch=false;$('#duck').textContent='Crouch';pitch=0;yaw=Math.atan2(spawnPoint.x,spawnPoint.z)
 }
 if(hp>previousHP&&previousHP>0){flash('+'+(hp-previousHP)+' HP');tone(720)}
 if(hp!==previousHP||!$('#life').textContent){
 const life=$('#life')
 if(!life.firstElementChild)life.innerHTML='<b>✚</b><div><i></i></div><strong></strong>'
 life.querySelector('strong').textContent=hp+' HP'
 life.style.setProperty('--hp',hp+'%')
 life.style.setProperty('--tint',hp<=25?'#ff5773':hp<=50?'#ffbe32':'#43edb2')
 life.setAttribute('aria-valuenow',hp)
 }
 previousHP=hp
 for(let [i,h] of (game.hearts||[]).entries()){
 let g=drops[i]??=heartPickup()
 g.visible=h.ready<=now
 g.position.set(h.x,1+.09*Math.sin(t*3+i),h.z)
 // Keep the symbol readable even when approaching from the side.
 g.rotation.y=Math.atan2(cam.position.x-h.x,cam.position.z-h.z)+.16*Math.sin(t*2+i)
 }
 return out
}
function network(){
 let ack=player()?.shots||[]
 shots=shots.filter(s=>!ack.some(a=>a[0]===s[0]))
 hits=hits.filter(([n,k])=>{
  const confirmed=ack.find(a=>a[0]===n&&a[8]===k)
  if(confirmed?.[10])showTag(k,confirmed[10])
  return !confirmed
 })
 for(let k in avatars)if(!game.players[k]){avatars[k].tag.remove();dispose(avatars[k].g);delete avatars[k]}
 Object.entries(game.players).forEach(([k,a],i)=>{
 if(k===id||!a.pos)return
 if(avatars[k]&&avatars[k].style!==JSON.stringify(a.look)){
 avatars[k].tag.remove();dispose(avatars[k].g);delete avatars[k]
 }
 let v=avatars[k]||avatar(k,a,i);v.style=JSON.stringify(a.look)
 const visible=!(a.out>time())
 if(solo||v.motion.push(a,performance.now(),visible&&!v.g.visible)){
  v.duck=a.pos[4]||0
  v.target.fromArray(a.pos);v.target.y-=1.65-.84*v.duck
  v.g.position.copy(v.target)
  v.g.rotation.y=a.pos[3]+pi
  v.height=1-.445*v.duck
 }
 v.g.visible=visible
 if(solo)v.ready=performance.now()+5000+i*1100
 for(let s of a.shots||[])if(s[0]>v.last){
 v.last=s[0]
 if(s[1]>=3){
 let which=s[1]===3?3:s[1]-4
 if(which!==v.propIndex&&which>=0&&which<4){
 dispose(v.prop);v.prop=item(v.bat,which);v.prop.rotation.x=1.38;v.propIndex=which
 }
 v.rig.swing=.36
 }
 else {v.rig.throwing=.55;if(!s[8])launch(s,k)}
 }
 for(let s of a.shots||[])if(s[8]===id&&s[0]>(v.tagged||0)){v.tagged=s[0];flash(a.name+' tagged you!');tone(180)}
 })
}
// Link a second navigation layer to the ground at each ladder.
const gridX=Math.ceil(halfWidth),stride=gridX*2+1,layer=stride*(halfDepth*2+1)
let routes,walkable,routeTime=0
const connections=new Map()
function cell(p,upper=false){
 return Math.round(p.z+halfDepth)*stride+Math.round(p.x+gridX)+(upper?layer:0)
}
function neighbors(k){
 const list=[k-stride,k+stride,k-1,k+1]
 if(connections.has(k))list.push(connections.get(k).next)
 return list
}
function routeMap(){
 if(!walkable){
 walkable=Array.from({length:layer*2},(_,i)=>{
 const x=i%stride-gridX,z=Math.floor(i%layer/stride)-halfDepth
 return i<layer?!walkingBlocked(x,z,0):onDeck(x,z)&&!walkingBlocked(x,z,deck)
 })
 for(const ladder of ladders){
 const a=cell({x:ladder.x,z:ladder.end*10}),b=cell({x:ladder.x,z:ladder.end*8},true)
 connections.set(a,{ladder,next:b});connections.set(b,{ladder,next:a})
 }
 }
 routes=new Int16Array(walkable.length).fill(9999)
 const upper=air>=deck&&onDeck(cam.position.x,cam.position.z)
 let start=cell(cam.position,upper)
 if(!walkable[start])start=neighbors(start).find(n=>walkable[n])??start
 const queue=[start]
 routes[start]=0
 for(let i=0;i<queue.length;i++){
 const k=queue[i]
 for(const n of neighbors(k))if(walkable[n]&&routes[n]===9999){routes[n]=routes[k]+1;queue.push(n)}
 }
}
function practiceMove(v,j,t,dt){
 if(v.ride){
  if(traverse(v.target,v.ride,dt))v.ride=null
  return false
 }
 let a=t*.52+j*2.1,pos=v.g.position,p=cam.position
 const upper=pos.y>=deck
 let distance=Math.hypot(pos.x-p.x,pos.z-p.z)
 let target=new V(p.x+Math.cos(a)*(5+j*2),pos.y,p.z+Math.sin(a)*(5+j*2))
 let eye=pos.clone();eye.y+=1.5
 let visible=clearPath(eye,p)
 if(!visible||distance>14||upper!==(air>=deck&&onDeck(p.x,p.z))){
  const k=cell(pos,upper)
  const next=neighbors(k).reduce((a,b)=>routes[b]<routes[a]?b:a,k)
  if(connections.get(k)?.next===next){
   const {ladder}=connections.get(k)
   v.ride=mountLadder(ladder,pos,upper)
   v.g.rotation.y=ladder.end>0?pi:0
   return false
  }
  if(next!==k)target.set(next%stride-gridX,pos.y,Math.floor(next%layer/stride)-halfDepth)
 }
 let step=target.sub(pos).clampLength(0,dt*(2.35+j*.43))
 v.target.copy(pos)
 for(let axis of ['x','z']){
 v.target[axis]+=step[axis]
 if((upper&&!onDeck(v.target.x,v.target.z))||walkingBlocked(v.target.x,v.target.z,pos.y))v.target[axis]=pos[axis]
 }
 v.g.lookAt(p.x,pos.y,p.z)
 return visible&&distance<24
}
const guide=$('#guide'),fpsLabel=$('#fps')
let guideUntil=0,lastGuide=0,warmed=false
function showGuide(){
 let controls=touch?[['Move','Walk'],['Swipe','Look'],['Toss','Throw'],['Swing','Melee'],['Crouch','Duck'],['Item','Switch']]:[['W A S D','Move'],['Mouse','Look'],['Ctrl','Crouch'],['Click','Throw'],['Space','Jump'],['F','Melee'],['1 – 4','Switch'],['Esc','Menu']]
 guide.innerHTML='<div class="heading">Get ready <b id="seconds">3</b></div><div class="bindings">'+controls.map(([key,label])=>'<div><kbd>'+key+'</kbd>'+label+'</div>').join('')+'</div>'
 guide.hidden=false;guideUntil=performance.now()+3000;lastGuide=3
}
let lastFrame=0,raf,flashTime=0,shooting=false
function flash(s){$('#flash').textContent=s;flashTime=performance.now()+850}
function start(){
 if(software&&!nativeSize&&style>=2)setMode(1)
 scale=software?.33:1
 cam.fov=70;resize()
 try{if(!renderer)init()}catch(e){console.error(e);leave('3D graphics unavailable. Enable WebGL and try again.');return}
 modal.close();main.hidden=$('nav').hidden=$('#place').hidden=true;hud.hidden=renderer.domElement.hidden=false;$('#touch').hidden=!touch
 ride=null;held.visible=true;ladderButton.hidden=true;contact=false;duck=air=swing=0;crouch=false;lastHud='';$('#duck').textContent='Crouch';playing=true;lastRound=game.end;paused=false;keys={};shots=[];hits=[];pitch=vy=cool=0;signature=''
 let i=Object.keys(game.players).indexOf(id)
 let [x,z]=solo?[0,10]:[[0,28],[0,-28],[34,0],[-34,0],[24,23],[-24,-23],[24,-23],[-24,23]][i]||[0,10]
 cam.position.set(x,1.65,z);spawnPoint=cam.position.clone();previousHP=maxHP;knockout=0;$("#life").textContent="";yaw=Math.atan2(x,z)
 const savedPos=player()?.pos
 if(!solo&&savedPos&&savedPos.every(Number.isFinite)){
 const [x,y,z,angle]=savedPos
 const level=y>deck&&onDeck(x,z)?deck:carFloor(x,z)
 if(!walkingBlocked(x,z,level)){
 air=level;cam.position.set(x,1.65+air,z);yaw=angle
 }
 }
 select(0)
 if(solo){routeTime=0;game.hearts=fillHearts();for(let a of Object.values(game.players))a.hp=maxHP;let j=0;for(let k of ['a','b','c'])game.players[k].pos=[(j++-1)*4,1.65,-4,pi];network()}
 // Upload scene resources before starting the controls countdown.
 cam.rotation.set(pitch,yaw,0,'YXZ')
 held.position.set(Math.min(.49,cam.aspect*.31),-.25,-.68)
 updateHealth(0)
 if(!warmed){
 // Wait once for uploads and shader compilation before the timed round.
 drawScene(performance.now())
 const gl=renderer.getContext?.()
 if(gl)gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4))
 warmed=true
 }
 if(solo)game.end=time()+duration()+3000
 if(game.end-time()>duration())showGuide()
 else{guide.hidden=true;guideUntil=0}
 startMeter();fpsLabel.textContent=''
 freeLook=false;lastFrame=performance.now();raf=requestAnimationFrame(frame)
}
function stop(){
 playing=false;freeLook=false;shooting=false;cancelAnimationFrame(raf);document.exitPointerLock?.();modal.close()
 if(renderer)renderer.domElement.hidden=true
 main.hidden=$('nav').hidden=$('#place').hidden=false;hud.hidden=true
 for(let v of Object.values(avatars)){v.tag.remove();dispose(v.g)}
 for(let o of [...balls,...effects])dispose(o.g)
 for(const g of equipment)if(g)dispose(g)
 equipment.length=0
 for(let g of drops)dispose(g);drops=[];avatars={};balls=[];effects=[];joy=[0,0];flashTime=0
}
let freeLook=false
function lock(){
 if(!playing||paused||touch||document.pointerLockElement)return
 freeLook=true
 try{renderer.domElement.requestPointerLock?.()?.catch(()=>{})}catch{}
}
function standings(){
 return Object.entries(game.players).sort(([,a],[,b])=>b.score-a.score).map(([k,v])=>'<div class="row"><span class="who">'+portrait(v.look||[1,1,0,0])+escapeText(v.name)+(k===id?' (you)':'')+'</span><b>'+v.score+'</b></div>').join('')
}
function pause(){
 if(!playing||paused)return
 paused=true;freeLook=false;shooting=false;keys={};document.exitPointerLock?.()
 popup('<h2>'+(solo?'Practice':'Room '+code)+'</h2><div class="list">'+standings()+'</div><p>Round timer is running.</p>'+(solo?'':'<button id="invite">Copy invite link</button>')+'<button class="gold" id="resume">Resume</button><button id="quit">Leave Round</button>')
 $('#resume').insertAdjacentHTML('beforebegin','<button id="changeMode" class="plain"></button>')
 const toggle=$('#changeMode')
 const describe=()=>toggle.textContent='Graphics · '+styles[style]+'  ⇄'
 describe();toggle.onclick=async()=>{toggle.textContent='Loading…';await setMode(((pendingMode??style)+1)%styles.length);describe()}
 toggle.insertAdjacentHTML('afterend','<button class="plain" id="resolution"></button>')
 const quality=$('#resolution')
 const sizeText=()=>quality.textContent=(nativeSize?'Native':'Auto')+' · '+renderer.domElement.width+' × '+renderer.domElement.height+'  ⇄'
 sizeText();quality.onclick=()=>{$('#density').click();sizeText()}
 if(!solo)$('#invite').onclick=copyInvite
 $('#resume').onclick=()=>{modal.close();paused=false;lock()};$('#quit').onclick=()=>leave()
}
$('#pause').onclick=pause;modal.oncancel=e=>{if(playing)e.preventDefault()}
document.addEventListener('pointerlockchange',()=>{
 if(document.pointerLockElement){
  if(!playing||paused)document.exitPointerLock()
  else freeLook=true
 }else if(playing&&freeLook)pause()
})
addEventListener('keydown',e=>{
 if(!playing||paused)return
 if(e.code==='ControlLeft'||e.code==='ControlRight'){
 e.preventDefault?.();if(!e.repeat)crouch=!crouch
 return
 }
 if(e.ctrlKey&&['KeyW','KeyA','KeyS','KeyD','KeyF','Digit1','Digit2','Digit3','Digit4'].includes(e.code))e.preventDefault?.()
 keys[e.code]=true
 if(e.code==='Escape'||e.code==='KeyP')pause()
 if(e.key>='1'&&e.key<='4')select(+e.key-1)
 if(e.code==='KeyF'&&!e.repeat)toss(true)
 if(e.code==='KeyE'&&!e.repeat)useLadder()
 if(e.code==='Space'&&!ride&&grounded()&&!duck&&!e.repeat){
 e.preventDefault()
 if(ladderHere()?.car)useLadder()
 else vy=6.4
 }
})
addEventListener('keyup',e=>keys[e.code]=false)
addEventListener('blur',()=>{keys={};shooting=false})
addEventListener('wheel',e=>{if(playing&&!paused)select(index+Math.sign(e.deltaY))})
function look(dx,dy){yaw-=dx*.003;pitch=T.MathUtils.clamp(pitch-dy*.003,-1.4,1.4)}
let swipe
addEventListener('pointerdown',e=>{
 if(!playing||paused||e.target!==renderer.domElement)return
 if(e.pointerType!=='mouse'){swipe=e.pointerId;return}
 if(e.button===2){toss(true);return}
 if(e.button!==0)return
 if(touch){touch=false;$('#touch').hidden=true}
 if(!freeLook){lock();return}
 shooting=true;toss()
})
// Locked mouse movement is delivered as mousemove across desktop browsers.
document.addEventListener('mousemove',e=>{
 if(playing&&!paused&&freeLook)look(e.movementX,e.movementY)
})
addEventListener('pointermove',e=>{
 if(playing&&!paused&&swipe===e.pointerId)look(e.movementX,e.movementY)
})
function release(e){
 if(e.pointerId===swipe)swipe=null
 if(e.pointerType==='mouse')shooting=false
}
addEventListener('pointerup',release)
addEventListener('pointercancel',release)
addEventListener('mouseup',()=>shooting=false)
addEventListener('contextmenu',e=>{if(playing&&!paused)e.preventDefault()})
$('#melee').onpointerdown=()=>toss(true)
$('#throw').onpointerdown=()=>{shooting=true;toss()};$('#throw').onpointerup=$('#throw').onpointercancel=()=>shooting=false
$('#duck').onclick=()=>{crouch=!crouch;$('#duck').textContent=crouch?'Stand':'Crouch'}
let stick=$('#stick')
stick.onpointerdown=e=>{stick.setPointerCapture(e.pointerId);steer(e)}
function steer(e){let r=stick.getBoundingClientRect();joy=[(e.clientX-r.x-42)/38,(e.clientY-r.y-42)/38]}
stick.onpointermove=e=>{if(stick.hasPointerCapture(e.pointerId))steer(e)}
stick.onlostpointercapture=()=>joy=[0,0]
const pool=[[],[],[]]
function recycle(b){
 if(pool[b.type].length<10){b.g.removeFromParent();pool[b.type].push(b.g)}
 else dispose(b.g)
 return false
}
function launch(s,k){
 let [n,type,x,y,z,dx,dy,dz]=s
 if(!Number.isInteger(type)||type<0||type>2)return
 let g=pool[type].pop()
 if(!g){g=item(scene,type);combine(g)}
 else scene.add(g)
 g.rotation.set(0,0,0);g.position.set(x,y,z)
 balls.push({n,g,k,type,release:new V(x,y,z),vel:new V(dx,dy,dz),age:0})
}
let contact=false
function toss(melee=false){
 if(!solo&&failures)return
 if(!playing||paused||ride||swing>0||player().out>time()||cool>0||game.end-time()>duration())return
 if(index===3||melee){
 swing=.36;cool=index===3 ? .61:.68;tone(165);contact=true
 return
 }
 let d=cam.getWorldDirection(new V()).multiplyScalar([28,21,34][index]);d.y+=[1.55,1.9,1.15][index]
 let s=[++seq,index,...cam.position.toArray(),...d.toArray()]
 launch(s,id);if(!solo)shots.push(s);tone([260,140,640][index]);cool=[.51,.76,.26][index]
}
function swingContact(){
 contact=false
 let aim=cam.getWorldDirection(new V()),n=++seq
 if(!solo)shots.push([n,index===3?3:4+index,...cam.position.toArray(),...aim.toArray()])
 let best=index===3?2.55:1.89,hit
 for(let [k,v] of Object.entries(avatars)){
 if(!v.g.visible)continue
 let point=v.g.position.clone();point.y+=1.33*v.height
 let delta=point.clone().sub(cam.position),dist=delta.length()
 if(dist<best&&delta.normalize().dot(aim)>.48&&clearPath(cam.position,point)){
 best=dist;hit=[k,point]
 }
 }
 if(hit)tagPlayer(n,...hit,index===3?3:4+index)
}
// Air is the absolute height of the feet. A roof is a separate walking
// plane, so its obstacles never obstruct movement in the hall below.
const ladderButton=$('#ladder')
let ride=null
function footing(x,z){
 if(Math.abs(Math.abs(x)-17)<2.1&&Math.abs(Math.abs(z)-23)<1.9)return .22
 return carFloor(x,z)
}
function grounded(){return vy===0&&(air===deck||air===footing(cam.position.x,cam.position.z))}
function ladderHere(){
 if(paused||ride||!grounded()||player().out>time())return null
 const l=nearby(cam.position,air===deck)
 if(l||air>=cabin)return l
 const car=mantleTarget(cam.position,yaw)
 if(!car)return null
 // A post or wall between the player and the vehicle must not be bypassed.
 for(let n=1;n<=10;n++){
 const x=cam.position.x+(car.x-cam.position.x)*n/10,z=cam.position.z+(car.z-cam.position.z)*n/10
 if(localBlocks(x,z).some(b=>b[6]!=='car'&&intersects([b],x,z,.37,0,3.3)))return null
 }
 return car
}
function mountLadder(l,p,down){
 return {...l,elapsed:0,startX:p.x,startZ:p.z,down}
}
function useLadder(){
 if(!playing||swing>0)return
 const l=ladderHere()
 if(!l)return
 ride={...mountLadder(l,cam.position,air===deck),startY:air}
 shooting=crouch=false;$('#duck').textContent='Crouch'
 tone(440,.055)
}
ladderButton.onclick=useLadder
let localBlocks
function outside(x,z,r){return Math.abs(x)>halfWidth-r||Math.abs(z)>halfDepth-r}
function walkingBlocked(x,z,y){
 // Keep cover solid while jumping. Cars provide two independent landing surfaces.
 const floor=y>=deck?deck:0
 const list=localBlocks(x,z)
 if(outside(x,z,.38))return true
 for(const b of list){
 if(Math.abs(x-b[0])>=b[2]/2+.38||Math.abs(z-b[1])>=b[3]/2+.38)continue
 if(b[6]==='step')continue
 if(b[6]==='car'){
 if(y<carFloor(x,z))return true
 }else if(b[4]>floor&&(b[5]||0)<Math.max(floor+1.86,y+1.75))return true
 }
 return false
}
function movePlayer(p,v,dt){
 if(ride){
 const done=ride.car?vault(p,ride,dt):traverse(p,ride,dt)
 air=p.y
 if(done){ride=null;tone(640,.07)}
 }else{
 for(const axis of ['x','z']){
 const last=p[axis];p[axis]+=v[axis]
 // Check a clear landing before allowing a step or jump beyond the eaves.
 if(walkingBlocked(p.x,p.z,air)||
    (air>=deck&&!onDeck(p.x,p.z)&&walkingBlocked(p.x,p.z,0))||
    (air>3&&air<deck&&onDeck(p.x,p.z)))p[axis]=last
 }
 const floor=air>=deck&&onDeck(p.x,p.z)?deck:footing(p.x,p.z)
 // Protect heads at the bench canopies and below the projecting signs.
 if(vy>0){
 for(const [x,z,w,d,,base] of localBlocks(p.x,p.z)){
 if(base>air+1.7&&base<air+1.92+vy*dt&&Math.abs(p.x-x)<w/2+.2&&Math.abs(p.z-z)<d/2+.2){
 vy=0;break
 }
 }
 }
 vy-=17*dt;air=Math.max(floor,air+vy*dt)
 if(air===floor)vy=0
 }
 p.y=1.65+air-.84*duck
}
function blocked(p,r){
 return outside(p.x,p.z,r)||intersects(localBlocks(p.x,p.z),p.x,p.z,r,p.y-r,p.y+r)
}
function clearPath(from,to){
 const dx=to.x-from.x,dy=to.y-from.y,dz=to.z-from.z
 const list=Math.max(Math.abs(dx),Math.abs(dz))<.59?localBlocks(from.x,from.z):blocks
 const x0=Math.min(from.x,to.x),x1=Math.max(from.x,to.x),z0=Math.min(from.z,to.z),z1=Math.max(from.z,to.z)
 const y0=Math.min(from.y,to.y),y1=Math.max(from.y,to.y)
 // Clip each segment against the three slabs without allocating temporary vectors.
 for(let i=0;i<list.length;i++){
 const b=list[i],x=b[0],z=b[1],w=b[2]*.5,d=b[3]*.5,base=b[5]||0
 if(x+w<x0||x-w>x1||z+d<z0||z-d>z1||b[4]<y0||base>y1)continue
 let lo=0,hi=1
 if(dx){
 const u=(x-w-from.x)/dx,v=(x+w-from.x)/dx
 lo=Math.max(lo,Math.min(u,v));hi=Math.min(hi,Math.max(u,v))
 }
 if(dz){
 const u=(z-d-from.z)/dz,v=(z+d-from.z)/dz
 lo=Math.max(lo,Math.min(u,v));hi=Math.min(hi,Math.max(u,v))
 }
 if(lo>hi)continue
 if(dy){
 const u=(base-from.y)/dy,v=(b[4]-from.y)/dy
 lo=Math.max(lo,Math.min(u,v));hi=Math.min(hi,Math.max(u,v))
 }
 if(lo<=hi)return false
 }
 return true
}
function showTag(key,amount){
 flash('+1  '+(game.players[key]?.name||'Tag')+' · −'+amount+' HP')
}
function tagPlayer(n,k,p,type,range=0){
 if(solo){
  const taken=damage(game.players[k],time(),type,range)
  if(!taken)return
  player().score++
  showTag(k,taken)
 }else hits.push([n,k])
 burst(p);tone(850)
}
function burst(p){
 for(let i=0;i<8;i++){let g=box(scene,colors[i%8],p.x,p.y,p.z,.038,.066,.025);effects.push({g,v:new V(Math.random()*8-4,Math.random()*6,Math.random()*8-4),age:0})}
}
function physics(dt){
 balls=balls.filter(b=>{
 let p=b.g.position,origin=p.clone();b.age+=dt;b.vel.y-=7*dt;p.addScaledVector(b.vel,dt);b.g.rotation.x+=dt*9;b.g.rotation.z+=dt*4
 if(p.y<.05||blocked(p,[.14,.21,.09][b.type])||b.age>3||(dt>.012&&!clearPath(origin,p)))return recycle(b)
 if(b.k===id){
 for(let [k,v] of Object.entries(avatars)){
 if(!v.g.visible)continue
 let t=v.g.position
 let high=2.16*v.height
 if(p.y<t.y+high+.1&&p.y>t.y-.1&&Math.hypot(p.x-t.x,p.z-t.z)<[.61,.76,.54][b.type]&&clearPath(p,new V(t.x,Math.min(t.y+high,p.y),t.z))){
 tagPlayer(b.n,k,p,b.type,b.release.distanceTo(new V(t.x,t.y+1.65-.84*v.duck,t.z)));return recycle(b)
 }
 }
 }else if(solo&&p.distanceTo(cam.position)<.68&&p.y<cam.position.y+.42&&clearPath(p,cam.position)&&damage(player(),time(),b.type,b.release.distanceTo(cam.position))){game.players[b.k].score++;flash(game.players[b.k].name+' tagged you!');burst(p);return recycle(b)}
 return true})
 effects=effects.filter(o=>{o.g.position.addScaledVector(o.v,dt);o.v.y-=12*dt;o.g.rotation.z+=dt*10;if((o.age+=dt)>.55)return dispose(o.g),false;return true})
}
function frame(now){
 let dt=T.MathUtils.clamp((now-lastFrame)/1000,0,.07);lastFrame=now
 let remaining=game.end-time(),seconds=Math.ceil(Math.min(duration(),remaining)/1000)
 if(remaining<=0){stop();lobby();return}
 let t=now/1000,count=Math.ceil((remaining-duration())/1000)
 monitor(now)
 if(!guide.hidden){
 const n=Math.min(3,Math.ceil((guideUntil-now)/1000))
 if(n<=0)guide.hidden=true
 else if(lastGuide!==n){lastGuide=n;$('#seconds').textContent=n}
 }
 let status=(solo?'Practice':code)+' &nbsp; · &nbsp; <b>'+Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')+'</b> &nbsp; · &nbsp; '+player().score+' pts'+(solo?'':' · '+Math.round(ping)+' ms')+(duck>.5?' · Low':'')
 if(status!==lastHud){$('#bar').innerHTML=status;lastHud=status}
 const available=ladderHere()
 const hint=!guide.hidden||ride||available?'':failures?'Reconnecting…':touch?'':!freeLook?'Click to enable mouse look':!document.pointerLockElement?'Mouse look limited to window  ·  Esc for menu':remaining>duration()-6000?'Ctrl crouch  ·  F melee  ·  1–4 switch  ·  Esc menu':''
 if($('#hint').textContent!==hint)$('#hint').textContent=hint
 let out=updateHealth(t)
 ladderButton.hidden=!available||!guide.hidden
 if(available){
 const caption=(touch?'':'E  ·  ')+(available.car?'Mantle car':air===deck?'Climb down':'Climb to roof')
 if(ladderButton.textContent!==caption)ladderButton.textContent=caption
 }
 if(out)$('#flash').textContent='Respawning in '+Math.ceil((player().out-time())/1000)
 else if(count>0&&guide.hidden)$('#flash').textContent=count
 else if(now>flashTime)$('#flash').textContent=''
 cool=Math.max(0,cool-dt)
 if(!paused&&!out){
 if(shooting)toss()
 duck=T.MathUtils.clamp(duck+(crouch?1:-1)*8*dt,0,1)
 let v=new V((+!!keys.KeyD)-(+!!keys.KeyA)+joy[0],0,(+!!keys.KeyS)-(+!!keys.KeyW)+joy[1]).clampLength(0,1).applyAxisAngle(new V(0,1,0),yaw).multiplyScalar((7-4*duck)*dt)
 let p=cam.position
 movePlayer(p,v,dt)
 cam.rotation.set(pitch,yaw,0,'YXZ')
 swing=Math.max(0,swing-dt)
 if(contact&&swing<=.195)swingContact()
 const u=1-swing/.36,arc=Math.sin(pi*u),sweep=arc*(u*2.55-.38)
 held.rotation.set(-arc*.78,arc*.32,sweep*.92)
 held.visible=!ride
 held.position.set(Math.min(.49,cam.aspect*.31)-sweep*.48,-.25+Math.sin(t*8)*Math.min(1,v.length()*8)*.009+arc*.102-(index===3||swing?0:Math.min(.29,cool*.74)),-.68-arc*.24)
 }
 cam.updateMatrixWorld()
 if(solo&&now>=routeTime){routeMap();routeTime=now+420}
 let j=0
 const labels=[]
 for(let [k,v] of Object.entries(avatars)){
 if(solo){
 v.g.visible=!(game.players[k].out>time())
 if(!v.g.visible){v.tag.hidden=true;j++;continue}
 let canThrow=count<=0&&practiceMove(v,j,t,dt)
 if(canThrow&&now>v.ready){v.rig.throwing=.55;v.ready=now+3400+Math.random()*2300+j*600;let p=v.g.position.clone();p.y+=1.5;let d=cam.position.clone().sub(p);let len=d.length();d.normalize().multiplyScalar(14);d.y+=len*.25;d.x+=Math.random()*2-1;launch([0,j,...p.toArray(),...d.toArray()],k)}j++
 }
 let goal=v.target
 if(!solo){
 const pose=v.motion.read(now)
 goal.set(pose.x,pose.y,pose.z)
 if(pose.dx||pose.dz){
  const predicted=v.predicted.set(pose.x+pose.dx,pose.y,pose.z+pose.dz)
  if(!walkingBlocked(predicted.x,predicted.z,predicted.y+.01)&&clearPath(goal,predicted))goal=predicted
 }
 v.g.rotation.y=pose.yaw+pi
 v.duck=pose.duck;v.height=1-.445*v.duck
 }
 const factor=solo?1:1-Math.exp(-36*dt)
 v.travel.subVectors(goal,v.g.position);v.travel.y=0
 const speed=dt>0?v.travel.length()*factor/dt:0
 v.travel.normalize().applyAxisAngle(up,-v.g.rotation.y)
 v.g.position.lerp(goal,factor)
 characterDetail(v)
 const feet=v.g.position.y,roof=onDeck(v.g.position.x,v.g.position.z)&&feet>deck-.3
 pose(v.rig,dt,t,speed,v.duck,Math.max(0,feet-(roof?deck:footing(v.g.position.x,v.g.position.z))),v.travel.x,v.travel.z)
 if(!roof&&feet>.05&&feet<deck&&nearby(v.g.position,false)){
  for(const {j,arm,fore,thigh,shin} of v.rig.joints){
   const reach=j*Math.sin(feet*8)
   arm.rotation.set(-2.48+reach*.42,0,j*.18)
   fore.rotation.x=-.34
   thigh.rotation.x=-.54-reach*.4
   shin.rotation.x=.7+reach*.56
  }
 }
 v.bat.visible=v.rig.swing>0
 v.bat.rotation.set(0,.68*Math.sin(pi*v.rig.swing/.36),0)
 const head=v.g.position.clone();head.y+=1.88*v.height
 const point=head.clone();point.y+=.48*v.height;point.project(cam)
 const show=v.g.visible&&guide.hidden&&point.z>0&&point.z<1&&Math.abs(point.x)<1&&Math.abs(point.y)<1&&clearPath(cam.position,head)
 if(v.tag.hidden===show)v.tag.hidden=!show
 if(show){
 const x=Math.round((point.x+1)*innerWidth*.5),half=Math.min(74,14+v.tag.textContent.length*4.5)
 let y=Math.round((1-point.y)*innerHeight*.5)
 while(labels.some(l=>Math.abs(l.x-x)<half+l.half&&Math.abs(l.y-y)<25))y-=25
 labels.push({x,y,half})
 v.tag.style.transform='translate3d('+x+'px,'+y+'px,0) translate(-50%,-100%)'
 }
 }
 for(let s=0;s<5;s++)physics(dt/5)
 drawScene(now);raf=requestAnimationFrame(frame)
}

// Graphics lab. The comparison shares one camera, simulation and set of colliders.
let viewing=false,style=1,pendingMode=null,modeTicket=0,nativeSize=false,studyTextures,applyStyle,labFrame,viewIndex=0
const styles=['Classic','Balanced','Realistic','Ultra']
const views=[
 ['Central quad',[-.38,1.60,7.05],[.22,2.6,-9]],
 ['East Hall',[20.6,1.65,2.42],[29.8,1.94,-3.6]],
 ['Studio gardens',[-1.55,1.55,3.12],[-8.1,1.83,6.2]],
 ['Broadcast roof',[31.4,6.725,1.47],[3,.2,-1]],
 ['South drive',[-7,1.65,23.8],[5,2.9,16]],
 ['Autumn walk',[-26.9,1.55,-.65],[-16,4.2,-6.1]]
]
const lab=$('#lab')
// A first-person view plus seven local rigs represents a full room's
// rendering work. These actors never join the network simulation.
function createTeam(){
 const lanes=[[-4.3,.15,.76,0],[4.3,.15,.76,0],[-2.15,-.74,.67,0],[2.15,-.74,.67,0],
  [-.8,-3.3,0,1.28],[.8,-3.3,0,1.28],[0,1.43,1.07,0]]
 const people=lanes.map((_,i)=>{
  const look=profiles[i%5][2].slice()
  if(i>=5)look[0]=i===5?0:1
  const actor=character(look)
  actor.rig.phase=1.42*i
  return actor
 })
 let previous=0
 return {
  advance(elapsed){
   const t=elapsed/1000,dt=Math.min(.07,Math.max(0,t-previous));previous=t
   cam.position.set(Math.sin(.9*t)*.8,1.64+.035*Math.cos(7*t),6.93+.32*Math.sin(t))
   cam.lookAt(Math.sin(1.23*t)*.87,1.23,-2.9)
   people.forEach((v,i)=>{
    const [x,z,sx,sz]=lanes[i],a=2.35*t+i*2.1
    const step=Math.sin(a),speed=Math.cos(a)*2.35
    v.g.position.set(x+sx*step,0,z+sz*step)
    v.g.rotation.y=-x*.12
    const action=(t+.45*i)%3.4
    if(action<.55)v.rig.throwing=.55-action
    pose(v.rig,dt,t,Math.abs(speed)*(sx+sz),i%3===1&&action>2.72?1:0,0,
     sx?Math.sign(speed):0,sz?Math.sign(speed):0)
    characterDetail(v)
   })
  },
  dispose(){for(const v of people)dispose(v.g)}
 }
}
let sweepTest,showcase=null,crewIndex=0
const crewButton=$('#crewView')
function showCrew(i){
 if(showcase)dispose(showcase.actor.g)
 crewIndex=(i+profiles.length)%profiles.length
 const [name,role,look]=profiles[crewIndex]
 const actor=character(look)
 actor.g.rotation.y=1.41
 showcase={actor,last:performance.now()}
 crewButton.setAttribute('aria-pressed','true')
 crewButton.textContent='Campus'
 $('#shot').textContent=name
 $('#idx').textContent='0'+(crewIndex+1)+' / 0'+profiles.length
 $('#caption').textContent=role
 $('#tipText').textContent='Drag to rotate'
 $('#previous').ariaLabel='Previous character';$('#next').ariaLabel='Next character'
 cam.position.set(1.28,1.72,.36);cam.lookAt(0,1.714,0)
 refresh()
}
function exitCrew(){
 if(!showcase)return
 dispose(showcase.actor.g);showcase=null
 crewButton.setAttribute('aria-pressed','false')
 crewButton.textContent='Crew'
 $('#caption').textContent='Bristol Campus'
 $('#tipText').textContent='Drag to look around'
 $('#previous').ariaLabel='Previous viewpoint';$('#next').ariaLabel='Next viewpoint'
 setView(viewIndex)
}
crewButton.onclick=()=>{
 sweepTest.reset()
 if(showcase)exitCrew();else showCrew(crewIndex)
}
let labUntil=0,needsSample=true
document.addEventListener('visibilitychange',()=>{if(viewing&&!document.hidden){refresh();startMeter()}})
function refresh(){needsSample=true;labUntil=performance.now()+3400}
function setView(i){
 refresh()
 viewIndex=(i+views.length)%views.length
 const [name,eye,focus]=views[viewIndex]
 cam.position.fromArray(eye);cam.lookAt(...focus)
 $('#shot').textContent=name
 $('#idx').textContent='0'+(viewIndex+1)+' / 0'+views.length
}
function updateMeter(rate){
 if(viewing&&rate)needsSample=false
 const c=renderer.domElement
 $('#meter').textContent=rate?Math.round(rate)+' FPS':'— FPS'
 $('#meter').classList.toggle('slow',!!rate&&rate<30)
 $('#pixels').textContent=c.width+' × '+c.height
}
function drawScene(now){
 if(compact&&style<=1){
  cam.updateMatrixWorld()
  visibleArea.setFromProjectionMatrix(viewMatrix.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
  for(const shell of compactSectors)shell.visible=visibleArea.intersectsBox(shell.geometry.boundingBox)
 }
 for(const geo of scenery){
 const distant=cam.position.distanceToSquared(geo.boundingSphere.center)>18*18
 geo.setDrawRange(0,distant?geo.userData.distantCount:Infinity)
 }
 if(style===3)applyStyle.draw(now,playing||!!showcase||!!sweepTest?.withCrew,nativeSize||scale>=.8,!!showcase)
 else renderer.render(scene,cam)
}
async function setMode(mode){
 const ticket=++modeTicket
 sweepTest?.reset()
 const status=$('#assetStatus')
 pendingMode=null;status.hidden=true
 if(!studyTextures.ready(mode)){
  pendingMode=mode
  status.textContent='Loading '+styles[mode]+'…';status.hidden=false
  try{await studyTextures.prepare(mode)}
  catch(e){
   if(ticket!==modeTicket)return
   console.warn('Preset unavailable',e)
   status.textContent=styles[mode]+' could not load. Using Balanced.'
   mode=1
  }
  if(ticket!==modeTicket)return
  if(mode!==1)status.hidden=true
  else setTimeout(()=>{if(ticket===modeTicket)status.hidden=true},4000)
  pendingMode=null;sweepTest?.reset()
 }
 style=mode
 applyStyle(mode)
 showProp(index)
 $('#ultra').setAttribute('aria-pressed',mode===3)
 $('#high').setAttribute('aria-pressed',mode===2)
 $('#mid').setAttribute('aria-pressed',mode===1)
 $('#classic').setAttribute('aria-pressed',mode===0)
 startMeter()
 updateMeter();refresh()
}
function present(){
 paused=false;viewing=true;main.hidden=$('nav').hidden=$('#place').hidden=true
 renderer.domElement.hidden=lab.hidden=false
 scale=software?.88:1
 cam.fov=58;resize();setView(viewIndex);updateMeter()
 startMeter()
 function draw(now){
  if(!viewing)return
  sweepTest.advance(now)
  if(now<labUntil||needsSample||sweepTest.active||(style===3||showcase)&&!software){
   if(showcase){
    const {actor,last}=showcase
    characterDetail(actor)
    pose(actor.rig,Math.min(.065,Math.max(0,(now-last)*.001)),now*.001)
    showcase.last=now
   }
   sweepTest.beginGPU()
   try{drawScene(now)}finally{sweepTest.endGPU()}
   monitor(now)
  }else{
   // Stop drawing a stationary view. Leave the last FPS sample on screen.
   sampleAt=now;samples=0
  }
  labFrame=requestAnimationFrame(draw)
 }
 labFrame=requestAnimationFrame(draw)
}
function closeLab(){
 sweepTest?.reset();exitCrew()
 viewing=false;cancelAnimationFrame(labFrame);lab.hidden=true
 renderer.domElement.hidden=true
 main.hidden=$('nav').hidden=$('#place').hidden=false
}
async function setup(){
 try{
  // Both hosts share the same optional high-resolution maps on Pages.
  // Keep the base set local so Balanced also works without cross-site access.
  const shared=location.hostname==='campus-toss-bristol.timothy-cronin554517.chatgpt.site'
  studyTextures=await assets(shared?'https://grittymcduff.github.io/campus-toss/docs/':'')
  init()
  sweepTest=tour({lab,views,camera:cam,renderer,mode:()=>styles[style],select:setView,index:()=>viewIndex,createTeam,onStart:exitCrew,ready:()=>pendingMode===null})
  await setMode(startPreset(profile))
  closeLab()
  $('#loading').hidden=true
 }catch(e){
  console.error(e)
  $('#loading').textContent='Couldn’t load the campus. Check your connection and WebGL, then reload.'
  return
 }
 $('#classic').onclick=()=>setMode(0)
 $('#mid').onclick=()=>setMode(1)
 $('#high').onclick=()=>setMode(2)
 $('#ultra').onclick=()=>setMode(3)
 const jump=step=>{sweepTest.reset();if(showcase)showCrew(crewIndex+step);else setView(viewIndex+step)}
 $('#previous').onclick=()=>jump(-1)
 $('#next').onclick=()=>jump(1)
 $('#density').onclick=()=>{
  sweepTest.reset()
  nativeSize=!nativeSize
  $('#density span').textContent=nativeSize?'Native':'Auto'
  $('#density span').toggleAttribute('data-native',nativeSize)
  resize();updateMeter();refresh();startMeter()
 }
 $('#practice').onclick=()=>{closeLab();enter('solo')}
 $('#lobby').onclick=closeLab
 $('#place').onclick=()=>{if(!game)present()}
 addEventListener('keydown',e=>{
  if(e.repeat||e.ctrlKey||e.altKey||e.metaKey||paused)return
  if((viewing||playing)&&e.code==='KeyG')setMode(((pendingMode??style)+1)%styles.length)
  if((viewing||playing)&&e.code==='KeyN')$('#density').click()
  if(!viewing)return
  if(e.code==='KeyB')sweepTest.start(e.shiftKey)
  if(e.code==='KeyC')crewButton.click()
  if(e.code==='Escape'){sweepTest.reset();exitCrew()}
  if(e.code==='ArrowRight'||e.code==='ArrowLeft')jump(e.code==='ArrowRight'?1:-1)
 })
 const canvas=renderer.domElement
 canvas.onpointerdown=e=>{if(viewing){sweepTest.reset();canvas.setPointerCapture(e.pointerId)}}
 canvas.onpointermove=e=>{
  if(!viewing||!canvas.hasPointerCapture(e.pointerId))return
  refresh()
  if(showcase){showcase.actor.g.rotation.y+=e.movementX*.012;return}
  cam.rotation.y-=e.movementX*.003
  cam.rotation.x=T.MathUtils.clamp(cam.rotation.x-e.movementY*.003,-1.36,1.36)
 }
}
setup()
