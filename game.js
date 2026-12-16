import {damage,heal,fillHearts} from './health.js'
import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
const $=s=>document.querySelector(s), panel=$('section'), modal=$('dialog'), hud=$('#hud'), main=$('main')
const paths={pin:'M19 10q0 5-7 12Q5 15 5 10a7 7 0 1 1 14 0M14 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0',sound:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14',mute:'M3 9h4l5-5v16l-5-5H3zM16 10l5 5m0-5-5 5',help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2q-2 1-2 3M12 17v.1',user:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21q0-7 8-7t8 7',team:'M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21q0-7 7-7t7 7M17 4q6 3 0 7M18 15q4 1 4 6',plus:'M12 4v16M4 12h16',solo:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 1v4m0 14v4M1 12h4m14 0h4'}
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'
$('#place').innerHTML=icon('pin')+'Bristol Campus'
$('#help').insertAdjacentHTML('afterbegin',icon('help'))
let audio,muted=false
function tone(f=500,d=.12){if(muted)return;try{audio??=new AudioContext();let o=audio.createOscillator(),g=audio.createGain();o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(f*1.65,audio.currentTime+d);g.gain.value=.06;g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+d);o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+d)}catch{}}
$('#sound').innerHTML=icon('sound')
$('#sound').onclick=()=>{$('#sound').innerHTML=icon((muted=!muted)?'mute':'sound');tone()}
function popup(html){modal.innerHTML=html;modal.showModal()}
$('#help').onclick=()=>popup('<h2>How to play</h2><p>Tag teammates with a toss. Each hit earns one point. Most points in two minutes wins! Walk through a floating heart to recover one life. Lose all three and you respawn after three seconds.</p><p><b>WASD</b> move · <b>Click</b> to enable mouse look<br><b>Click again</b> throw · <b>Space</b> jump<br><b>1–4</b> or scroll to switch<br><b>Esc</b> game menu</p><p>On touchscreens, drag Move to walk, swipe to aim and tap an item to switch.</p><p>Hold <b>C</b> to duck behind low walls. On touch, tap Crouch. Choose <b>4</b> for a close-range cricket bat tag.</p><button class="gold" onclick="this.parentNode.close()">Got it</button>')
const syncURL=location.hostname==='grittymcduff.github.io'?'https://campus-toss-bristol.timothy-cronin554517.chatgpt.site/sync':'/sync'
let code='',name='',id=crypto.randomUUID(),game,solo=false,playing=false,paused=false,offset=0,generation=0,busy=false,shots=[],hits=[],lastRound=0,invite=location.hash.slice(1).toUpperCase(),seq=0
const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const time=()=>Date.now()+offset
const player=()=>game.players[id]
function home(join=false,error=''){
 panel.innerHTML='<label>Your name<div class="field">'+icon('user')+'<input id="name" autocomplete="nickname" maxlength="16" placeholder="Enter your name"></div></label>'+(join?'<label>Room code<input id="code" maxlength="5" placeholder="ABCDE" style="text-transform:uppercase"></label><button class="gold" id="enter">'+icon('team')+'Join Room</button><button class="plain" id="back">Back</button>':'<button class="gold" id="create">'+icon('plus')+'Create Room</button><button id="join">'+icon('team')+'Join Room</button><button class="plain" id="solo">'+icon('solo')+'Solo Practice</button>')+'<b id="error" hidden></b>'
 $('#name').value=name;$('#name').oninput=e=>name=e.target.value
 if(error){$('#error').hidden=false;$('#error').textContent=error}
 if(join){$('#code').value=invite;$('#enter').onclick=()=>enter('join');$('#back').onclick=()=>{invite='';location.hash='';home()}}
 else{$('#create').onclick=()=>enter('create');$('#join').onclick=()=>home(true);$('#solo').onclick=()=>enter('solo')}
 panel.onkeydown=e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT')$(join?'#enter':'#create').click()}
}
home(/^[A-Z0-9]{5}$/.test(invite))
function enter(action){
 tone();name=name.trim()||'Player '+(10+Math.floor(Math.random()*90))
 solo=action==='solo';offset=0
 if(solo){
 game={host:id,players:{[id]:{name,score:0},a:{name:'Sunny',score:0},b:{name:'Chip',score:0},c:{name:'Pip',score:0}},end:Date.now()+123000}
 start();return}
 code=action==='join'?$('#code').value.trim().toUpperCase():Array.from(crypto.getRandomValues(new Uint8Array(5)),v=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[v%32]).join('')
 if(!/^[A-Z0-9]{5}$/.test(code))return home(true,'Enter the five-character room code.')
 panel.innerHTML='<h2>Connecting…</h2>';sync(action)
}
let crouch=false,duck=0,air=0,ping=0,lastHud='',swing=0
function position(){
 return [...cam.position.toArray(),yaw,duck].map(v=>Math.round(v*1000)/1000)
}
function nearHeart(){
 return playing&&player()?.hp<3&&game.hearts?.some(h=>h.ready<=time()&&Math.hypot(cam.position.x-h.x,cam.position.z-h.z)<1.45)
}
let timer,queued='',failures=0
async function sync(action='poll'){
 if(busy){if(action!=='poll')queued=action;return}
 clearTimeout(timer);busy=true
 let gen=generation,begin=Date.now(),delay=500
 try{
 let r=await fetch(syncURL,{method:'POST',body:JSON.stringify({code,id,name,action,pos:playing?position():null,pickup:!!nearHeart(),shots,hits}),signal:AbortSignal.timeout(5000)})
 let data=await r.json()
 if(gen!==generation)return
 if(!r.ok){if(r.status===503)throw Error();return leave(data,action==='join')}
 failures=0;game=data
 const rtt=Date.now()-begin
 ping=ping ? .8*ping+.2*rtt:rtt
 const clock=data.now-begin-rtt/2
 offset=playing?offset*.92+clock*.08:clock
 if(game.end>time()&&lastRound!==game.end)start()
 if(playing){network();delay=Math.max(2,60-(Date.now()-begin))}
 else lobby()
 }catch(e){if(gen!==generation)return
 if(++failures>5||!game)return leave('Connection failed. Try again.')
 if(playing)flash('Reconnecting…');delay=300
 }finally{if(gen===generation){busy=false;timer=setTimeout(()=>{let a=queued||'poll';queued='';sync(a)},queued?0:delay)}}
}
let signature=''
function lobby(){
 let host=game.host===id,over=game.end>0,players=Object.entries(game.players).sort((a,b)=>b[1].score-a[1].score)
 let sig=JSON.stringify([host,over,players.map(([k,v])=>[k,v.name,v.score])]);if(sig===signature)return;signature=sig
 panel.innerHTML='<h2>'+(over?'Time’s up!':'Room '+code)+'</h2>'+(solo?'':'<button id="copy">Copy invite link'+(over?' · '+code:'')+'</button>')+'<div class="row"><b>'+(over?'Final scores':'Players · '+players.length+'/8')+'</b></div><div class="list">'+players.map(([k,v])=>'<div class="row"><span>'+escapeText(v.name)+(k===id?' (you)':'')+'</span><b>'+(over?v.score:k===game.host?'Host':'')+'</b></div>').join('')+'</div>'+(host?'<button class="gold" id="start">'+(over?'Play Again':'Start Round')+'</button>':'<p>Waiting for the host to start…</p>')+'<button class="plain" id="leave">Leave</button>'
 if(!solo)$('#copy').onclick=async e=>{let url=location.origin+location.pathname+'#'+code;try{await navigator.clipboard.writeText(url);e.target.textContent='Link copied!';setTimeout(()=>e.target.textContent='Copy invite link',2000)}catch{prompt('Copy this link',url)}}
 if(host)$('#start').onclick=()=>solo?enter('solo'):sync('start')
 $('#leave').onclick=()=>leave()
}
function leave(message='',join=false){
 if(!solo&&game)fetch(syncURL,{method:'POST',body:JSON.stringify({id,code,action:'leave'}),keepalive:true}).catch(()=>{})
 generation++;busy=false;failures=0;queued='';clearTimeout(timer);stop();game=null;id=crypto.randomUUID();signature='';lastRound=0;invite='';history.replaceState(null,'',location.pathname);home(join,message)
}
let renderer,cam,scene,held,world,blocks=[],avatars={},balls=[],effects=[],yaw=0,pitch=0,vy=0,index=0,cool=0,keys={},joy=[0,0],touch=matchMedia('(pointer:coarse)').matches
const V=T.Vector3,pi=Math.PI,colors=[0xff7139,0x19bbbc,0xb674ef,0xffbe17,0xed4873,0x3677ec,0x92ce35,0xed76c9]
function mesh(parent,geo,color,x,y,z){
 let o=new T.Mesh(geo,new T.MeshLambertMaterial({color,flatShading:true}));o.position.set(x,y,z);parent.add(o);return o
}
function box(p,c,x,y,z,w,h,d){return mesh(p,new T.BoxGeometry(w,h,d),c,x,y,z)}
function oval(p,c,x,y,z,w,h=w,d=w,detail=1){let o=mesh(p,new T.IcosahedronGeometry(1,detail),c,x,y,z);o.scale.set(w,h,d);return o}
function group(p,x=0,y=0,z=0){let g=new T.Group();p.add(g);g.position.set(x,y,z);return g}
function combine(g){
 let geos=[]
 g.updateMatrixWorld(true)
 g.traverse(o=>{if(!o.isMesh)return;let a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();a.applyMatrix4(o.matrixWorld);let n=a.attributes.position.count,c=new Float32Array(n*3);for(let i=0;i<n;i++)o.material.color.toArray(c,i*3);a.setAttribute('color',new T.BufferAttribute(c,3));geos.push(a);o.geometry.dispose();o.material.dispose()})
 g.clear();g.add(new T.Mesh(mergeGeometries(geos),new T.MeshLambertMaterial({vertexColors:true,flatShading:true})))
}
function init(){
 renderer=new T.WebGLRenderer({antialias:true});document.body.prepend(renderer.domElement)
 scene=new T.Scene();cam=new T.PerspectiveCamera(70,1,.025,150);cam.rotation.order='YXZ';scene.add(cam)
 scene.background=new T.Color(0x83d7ff);scene.fog=new T.FogExp2(0xc1eafa,.013)
 scene.add(new T.HemisphereLight(0xfffaff,0xffe4cf,1.85));let sun=new T.DirectionalLight(0xfff4da,2);sun.position.set(8,16,6);scene.add(sun)
 world=group(scene)
 const B=(...a)=>box(world,...a),O=(...a)=>oval(world,...a)
 B(0x80bf49,0,-.2,0,150,.38,150)
 for(let i=-6;i<=6;i++)B(i%2?0x8ac752:0x80bb46,i*4,-.06,0,4,.1,44)
 for(let i of [-1,1]){
 B(0xdcd5bc,12*i,0,0,3,.04,44);B(0xdcd5bc,0,0,12*i,50,.04,3)
 B(0x697888,0,.01,i*19,52,.05,6)
 for(let x=-25;x<26;x+=3)B(0xfffcde,x,.045,i*19,1.5,.01,.1)
 }
 B(0xe7dfc8,0,0,0,3,.05,35);B(0xe7dfc8,0,0,0,42,.05,3)
 function building(x,z,w,d,h){
 blocks.push([x,z,w,d,h]);B(0xc48155,x,h/2,z,w,h,d)
 for(let y=1.6;y<h;y+=3){
 B(0x207390,x,y,z,w+.12,2,d+.12);B(0x51a8b5,x,y+.56,z,w+.15,.64,d+.15);B(0xe8e4d8,x,y-1,z,w+.48,.15,d+.48)
 }
 for(let i=-w/2;i<=w/2;i+=2)B(0xd3e4df,x+i,h/2,z,.11,h,d+.21)
 for(let i=-d/2;i<=d/2;i+=2)B(0xd3e4df,x,h/2,z+i,w+.21,h,.11)
 B(0xfffbee,x,h,z,w+.7,.4,d+.7);B(0xa4afae,x,h+.7,z,w*.5,1.3,d*.6)
 }
 building(0,-28,38,10,12);building(-29,0,8,32,9);building(30,2,10,30,6);building(2,28,32,10,9)
 for(let i of [-1,1])for(let j of [-1,1]){
 building(19*i,7*j,6,6,6)
 for(let k of [0,1]){
 let x=(6+k*4)*i,z=(6+k*2)*j
 B(0xf5eddb,x,.46,z,2.6,.92,2.6);B(0x42934b,x,1,z,2.4,.6,2.4);blocks.push([x,z,2.6,2.6,1.3])
 if(!k){blocks.push([x,z,.55,.6,3.5]);B(0x6f4935,x,2,z,.55,3,.6);O(i*j>0?0xff9c24:0x75bd31,x,4,z,2.25,2.3,2.25);O(i*j>0?0xf57524:0x4fa638,x-1,3.6,z,1.6);O(0x659642,x,.04,z,3,.01,2.4)}
 }
 let x=i*18,z=j*14;blocks.push([x,z,2,2,3]);B(0xd3dcdc,x,1.4,z,1.8,2.8,1.8)
 let dish=mesh(world,new T.SphereGeometry(3,24,10,0,pi*2,0,1.2),0xffffff,x,4.2,z);dish.scale.y=.46;dish.rotation.z=pi+i*.65;dish.material.side=T.DoubleSide
 B(0xabb8c1,x-i*.6,4.15,z,.1,3,.1).rotation.z=i*.65;O(0xffffff,x-i*1.45,5.3,z,.36)
 }
 for(let i=0;i<60;i++){let a=i*.61,x=Math.sin(a)*38,z=Math.cos(a)*38;O([0xf28c26,0x89b832,0x378646][i%3],x,4,z,5,5+i%5,5,0);if(i%4===0)O(0xffffff,x,18+i%9,z,8,2,4)}
 for(let x of [-8,8])for(let z of [-14,14,0]){
 B(0x275942,x,.44,z,4,.85,1);B(0x62ad39,x,.96,z,4.1,.56,1.16);blocks.push([x,z,4.1,1.16,1.24])
 }
 // Low campus walls and tall freestanding notice boards.
 for(let i of [-1,1]){
 for(let j of [-1,1]){
 let x=3.6*i,z=8*j
 B(0xba6747,x,.65,z,4.2,1.3,.62)
 for(let y of [.27,.54,.81,1.08])B(0xe4ac83,x,y,z,4.21,.028,.63)
 B(0xf6ecce,x,1.34,z,4.34,.13,.72)
 blocks.push([x,z,4.34,.72,1.405])
 x=i*14.5;z=j*3.5
 B(0x184c66,x,1.36,z,.55,2.72,3.5)
 B(0x23a7aa,x,1.5,z,.58,1.92,3.2)
 B(0xffd851,x,2.68,z,.62,.13,3.58)
 for(let n of [-1,0,1])B(0xffffea,x,1.52+n*.38,z,.61,.095,1.95)
 blocks.push([x,z,.62,3.58,2.75])
 }
 }
 combine(world)
 held=group(cam);resize()
}
function resize(){if(!renderer)return;cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();renderer.setPixelRatio(Math.min(1.6,devicePixelRatio));renderer.setSize(innerWidth,innerHeight)}
addEventListener('resize',resize)
function item(parent,k){
 let g=group(parent)
 if(k===0){
 oval(g,0xad4822,0,0,0,.245,.149,.149,4)
 for(let i of [-1,1])oval(g,0xfff6e6,i*.158,0,0,.019,.119,.119,3)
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
 }else{oval(g,0xffffff,0,0,0,.11,.084,.17,3);box(g,0x223445,0,.076,-.038,.023,.036,.07);box(g,0x334557,0,.058,-.09,.005,.032,.08)}
 return g
}
function dispose(g){g.removeFromParent();g.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()})}
function select(k){
 index=(k+4)%4;swing=0;$('#throw').textContent=index===3?'Swing':'Toss';while(held.children.length)dispose(held.children[0])
 let g=item(held,index);g.rotation.set(.25,-.45,.21)
 if(index===3)g.rotation.set(-.45,-.2,.12)
 let y=[-.15,-.075,-.09,-.09][index]
 oval(held,0xf6a466,.04,y,.054,.15,.096,.119);oval(held,0xf6a466,-.075,y+.06,.10,.045,.092,.048)
 box(held,0x0a9e9c,.064,y-.05,.28,.19,.18,.35)
 $('#items').innerHTML=['Football','Laptop','Mouse','Cricket bat'].map((n,i)=>'<span style="color:'+(i===index?'#ffce32':'white')+'">'+(i+1)+' '+n+'</span>').join('')
 $('#items').childNodes.forEach((s,i)=>s.onclick=()=>select(i))
}
function avatar(k,a,i){
 let g=group(scene),c=colors[i%8],skin=[0xffbc80,0xa86139,0xe19a63][i%3]
 box(g,c,0,1,0,.67,.79,.45);oval(g,skin,0,1.69,0,.4,.43,.4,2);oval(g,0x432725,0,1.96,-.06,.43,.26,.435)
 for(let j of [-1,1]){box(g,0x223156,.19*j,.38,0,.27,.63,.31);box(g,0xffffff,.19*j,.11,.05,.29,.18,.41);oval(g,skin,.43*j,.96,.1,.115,.31,.135);oval(g,0x201d31,.148*j,1.7,.366,.044,.055,.025)}
 box(g,0xffffff,0,1,.235,.17,.2,.02)
 let canvas=document.createElement('canvas');canvas.width=512;canvas.height=96
 let ctx=canvas.getContext('2d');ctx.fillStyle='#102649';ctx.beginPath();ctx.roundRect(0,0,512,96,44);ctx.fill();ctx.fillStyle='white';ctx.textAlign='center';ctx.font='bold 52px sans-serif';ctx.fillText(a.name,256,66,475)
 let texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace
 let tag=new T.Sprite(new T.SpriteMaterial({map:texture}));tag.scale.set(2.65,.5,1);tag.position.y=2.6;g.add(tag)
 let bat=item(g,3);bat.visible=false;bat.scale.setScalar(1.45);bat.position.set(-.5,1,.46)
 return avatars[k]={g,tag,bat,target:new V(),velocity:new V(),last:0,ready:0,duck:0,swing:0}
}
let drops=[],spawnPoint,previousHP=3,knockout=0
function heartPickup(){
 let g=group(scene),red=0xff174f
 for(let i of [-1,1])oval(g,red,.17*i,.12,0,.229,.229,.15,2)
 box(g,red,0,-.045,0,.495,.495,.19).rotation.z=pi/4
 oval(g,0xffffff,-.22,.22,.125,.065,.04,.025)
 let ring=mesh(g,new T.TorusGeometry(.51,.032,6,32),0xffefae,0,-.87,0)
 ring.rotation.x=pi/2
 return g
}
function updateHealth(t){
 let a=player(),now=time()
 if(solo&&game.end-now<=120000)heal(a,game.hearts,cam.position.x,cam.position.z,now)
 let out=a.out>now,hp=out?0:a.hp||3
 if(out&&knockout!==a.out){
 knockout=a.out;shooting=false;vy=0;cam.position.copy(spawnPoint);air=0;duck=0;crouch=false;$('#duck').textContent='Crouch';pitch=0;yaw=Math.atan2(spawnPoint.x,spawnPoint.z)
 }
 if(hp>previousHP&&previousHP>0){flash('+1 life');tone(720)}
 if(hp!==previousHP||!$('#life').textContent){
 $('#life').innerHTML='<span style="color:#ff5276">'+'♥'.repeat(hp)+'</span>'+'♡'.repeat(3-hp)
 $('#life').setAttribute('aria-label',hp+' of 3 lives')
 }
 previousHP=hp
 for(let [i,h] of (game.hearts||[]).entries()){
 let g=drops[i]??=heartPickup()
 g.visible=h.ready<=now
 g.position.set(h.x,1+.09*Math.sin(t*3+i),h.z)
 g.rotation.y=t*1.65+i
 }
 return out
}
function network(){
 let ack=player()?.shots||[]
 shots=shots.filter(s=>!ack.some(a=>a[0]===s[0]));hits=hits.filter(s=>!ack.some(a=>a[0]===s[0]&&a[8]))
 for(let k in avatars)if(!game.players[k]){dispose(avatars[k].g);delete avatars[k]}
 Object.entries(game.players).forEach(([k,a],i)=>{
 if(k===id||!a.pos)return
 let v=avatars[k]||avatar(k,a,i)
 let next=new V(...a.pos)
 v.duck=a.pos[4]||0;next.y-=1.65-.84*v.duck
 let elapsed=(a.time-(v.stamp||0))/1000
 if(elapsed>0){
 v.velocity.subVectors(next,v.target).divideScalar(elapsed)
 v.velocity.y=0
 if(elapsed>.35||v.velocity.length()>9)v.velocity.set(0,0,0)
 v.target.copy(next);v.stamp=a.time;v.received=performance.now()
 }
 v.g.scale.y=1-v.duck*.49
 if(!v.ready)v.g.position.copy(v.target)
 v.g.visible=!(a.out>time());v.ready=1;v.g.rotation.y=a.pos[3]+pi
 for(let s of a.shots||[])if(s[0]>v.last){
 v.last=s[0]
 if(s[1]===3)v.swing=.34
 else if(!s[8])launch(s,k)
 }
 for(let s of a.shots||[])if(s[8]===id&&s[0]>(v.tagged||0)){v.tagged=s[0];flash(a.name+' tagged you!');tone(180)}
 })
}
let lastFrame=0,raf,flashTime=0,shooting=false
function flash(s){$('#flash').textContent=s;flashTime=performance.now()+850}
function start(){
 try{if(!renderer)init()}catch(e){console.error(e);leave('3D graphics unavailable. Enable WebGL and try again.');return}
 main.hidden=$('nav').hidden=$('#place').hidden=true;hud.hidden=renderer.domElement.hidden=false;$('#touch').hidden=!touch
 duck=air=swing=0;crouch=false;lastHud='';$('#duck').textContent='Crouch';playing=true;lastRound=game.end;paused=false;keys={};shots=[];hits=[];pitch=vy=cool=0;signature=''
 let i=Object.keys(game.players).indexOf(id)
 let [x,z]=[[0,10],[0,-10],[12,0],[-12,0],[12,12],[-12,-12],[12,-12],[-12,12]][i]||[0,10]
 cam.position.set(x,1.65,z);spawnPoint=cam.position.clone();previousHP=3;knockout=0;$("#life").textContent="";yaw=Math.atan2(x,z);select(0)
 if(solo){game.hearts=fillHearts();for(let a of Object.values(game.players))a.hp=3;let j=0;for(let k of ['a','b','c'])game.players[k].pos=[(j++-1)*4,1.65,-4,pi];network()}
 freeLook=false;lastFrame=performance.now();raf=requestAnimationFrame(frame)
}
function stop(){
 playing=false;freeLook=false;shooting=false;cancelAnimationFrame(raf);document.exitPointerLock?.();modal.close()
 if(renderer)renderer.domElement.hidden=true
 main.hidden=$('nav').hidden=$('#place').hidden=false;hud.hidden=true
 for(let v of Object.values(avatars))dispose(v.g)
 for(let o of [...balls,...effects])dispose(o.g)
 for(let g of drops)dispose(g);drops=[];avatars={};balls=[];effects=[];joy=[0,0];flashTime=0
}
let freeLook=false
function lock(){
 if(!playing||paused||touch||document.pointerLockElement)return
 freeLook=true
 try{renderer.domElement.requestPointerLock?.()?.catch(()=>{})}catch{}
}
function pause(){
 if(!playing||paused)return
 paused=true;freeLook=false;shooting=false;keys={};document.exitPointerLock?.()
 popup('<h2>Game menu</h2><p>Round timer is running.</p><button class="gold" id="resume">Resume</button><button id="quit">Leave Round</button>')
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
 keys[e.code]=true
 if(e.code==='Escape'||e.code==='KeyP')pause()
 if(e.key>='1'&&e.key<='4')select(+e.key-1)
 if(e.code==='Space'&&!air&&!duck)vy=6.4
})
addEventListener('keyup',e=>keys[e.code]=false)
addEventListener('blur',()=>{keys={};shooting=false})
addEventListener('wheel',e=>{if(playing&&!paused)select(index+Math.sign(e.deltaY))})
function look(dx,dy){yaw-=dx*.003;pitch=T.MathUtils.clamp(pitch-dy*.003,-1.4,1.4)}
let swipe
addEventListener('pointerdown',e=>{
 if(!playing||paused||e.target!==renderer.domElement)return
 if(e.pointerType!=='mouse'){swipe=e.pointerId;return}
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
$('#throw').onpointerdown=()=>{shooting=true;toss()};$('#throw').onpointerup=$('#throw').onpointercancel=()=>shooting=false
$('#duck').onclick=()=>{crouch=!crouch;$('#duck').textContent=crouch?'Stand':'Crouch'}
let stick=$('#stick')
stick.onpointerdown=e=>{stick.setPointerCapture(e.pointerId);steer(e)}
function steer(e){let r=stick.getBoundingClientRect();joy=[(e.clientX-r.x-42)/38,(e.clientY-r.y-42)/38]}
stick.onpointermove=e=>{if(stick.hasPointerCapture(e.pointerId))steer(e)}
stick.onlostpointercapture=()=>joy=[0,0]
function launch(s,k){
 let [n,type,x,y,z,dx,dy,dz]=s,g=item(scene,type);g.position.set(x,y,z)
 balls.push({n,g,k,type,vel:new V(dx,dy,dz),age:0})
}
function toss(){
 if(!playing||paused||player().out>time()||cool>0||game.end-time()>120000)return
 if(index===3){
 swing=.34;cool=.63;tone(165)
 let aim=cam.getWorldDirection(new V()),n=++seq
 if(!solo)shots.push([n,3,...cam.position.toArray(),...aim.toArray()])
 let best=2.55,hit
 for(let [k,v] of Object.entries(avatars)){
 if(!v.g.visible)continue
 let point=v.g.position.clone();point.y+=1.33*v.g.scale.y
 let delta=point.clone().sub(cam.position),dist=delta.length()
 if(dist<best&&delta.normalize().dot(aim)>.48&&clearPath(cam.position,point)){
 best=dist;hit=[k,point]
 }
 }
 if(hit)tagPlayer(n,...hit)
 return
 }
 let d=cam.getWorldDirection(new V()).multiplyScalar([28,21,34][index]);d.y+=[1.55,1.9,1.15][index]
 let s=[++seq,index,...cam.position.toArray(),...d.toArray()]
 launch(s,id);if(!solo)shots.push(s);tone([260,140,640][index]);cool=[.51,.76,.26][index]
}
function blocked(p,r){
 return Math.abs(p.x)>24.6-r||Math.abs(p.z)>22.5-r||blocks.some(([x,z,w,d,h])=>p.y<h+r&&Math.abs(p.x-x)<w/2+r&&Math.abs(p.z-z)<d/2+r)
}
function clearPath(from,to){
 let delta=to.clone().sub(from)
 for(let [x,z,w,d,h] of blocks){
 let lo=0,hi=1
 for(let [a,b,min,max] of [[from.x,delta.x,x-w/2,x+w/2],[from.z,delta.z,z-d/2,z+d/2],[from.y,delta.y,0,h]]){
 if(Math.abs(b)<1e-6){if(a<min||a>max){lo=2;break}continue}
 let u=(min-a)/b,v=(max-a)/b
 lo=Math.max(lo,Math.min(u,v));hi=Math.min(hi,Math.max(u,v))
 if(lo>hi)break
 }
 if(lo<=hi)return false
 }
 return true
}
function tagPlayer(n,k,p){
 if(solo){if(!damage(game.players[k],time()))return;player().score++}else hits.push([n,k])
 burst(p);flash('+1  '+game.players[k].name);tone(850)
}
function burst(p){
 for(let i=0;i<13;i++){let g=box(scene,colors[i%8],p.x,p.y,p.z,.085,.15,.06);effects.push({g,v:new V(Math.random()*8-4,Math.random()*6,Math.random()*8-4),age:0})}
}
function physics(dt){
 balls=balls.filter(b=>{
 let p=b.g.position;b.age+=dt;b.vel.y-=7*dt;p.addScaledVector(b.vel,dt);b.g.rotation.x+=dt*9;b.g.rotation.z+=dt*4
 if(p.y<.05||blocked(p,[.14,.21,.09][b.type])||b.age>3)return dispose(b.g),false
 if(b.k===id){
 for(let [k,v] of Object.entries(avatars)){
 if(!v.g.visible)continue
 let t=v.g.position
 let high=2.16*v.g.scale.y
 if(p.y<t.y+high+.1&&p.y>t.y-.1&&Math.hypot(p.x-t.x,p.z-t.z)<[.61,.76,.54][b.type]&&clearPath(p,new V(t.x,Math.min(t.y+high,p.y),t.z))){
 tagPlayer(b.n,k,p);dispose(b.g);return false
 }
 }
 }else if(solo&&p.distanceTo(cam.position)<.68&&p.y<cam.position.y+.42&&clearPath(p,cam.position)&&damage(player(),time())){game.players[b.k].score++;flash(game.players[b.k].name+' tagged you!');burst(p);dispose(b.g);return false}
 return true})
 effects=effects.filter(o=>{o.g.position.addScaledVector(o.v,dt);o.v.y-=12*dt;o.g.rotation.z+=dt*10;if((o.age+=dt)>.55)return dispose(o.g),false;return true})
}
function frame(now){
 let dt=Math.min(.07,(now-lastFrame)/1000);lastFrame=now
 let remaining=game.end-time(),seconds=Math.ceil(Math.min(120000,remaining)/1000)
 if(remaining<=0){stop();lobby();return}
 let t=now/1000,count=Math.ceil((remaining-120000)/1000)
 let status=(solo?'Practice':code)+' &nbsp; · &nbsp; <b>'+Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')+'</b> &nbsp; · &nbsp; '+player().score+' pts'+(solo?'':' · '+Math.round(ping)+' ms')+(duck>.5?' · Low':'')
 if(status!==lastHud){$('#bar').innerHTML=status;lastHud=status}
 $('#hint').textContent=touch?'':!freeLook?'Click to enable mouse look':!document.pointerLockElement?'Mouse look limited to window  ·  Esc for menu':remaining>114000?'WASD move  ·  C crouch  ·  1–4 switch  ·  Esc menu':''
 let out=updateHealth(t)
 if(out)$('#flash').textContent='Respawning in '+Math.ceil((player().out-time())/1000)
 else if(count>0)$('#flash').textContent=count
 else if(now>flashTime)$('#flash').textContent=''
 cool=Math.max(0,cool-dt)
 if(!paused&&!out){
 if(shooting)toss()
 duck=T.MathUtils.clamp(duck+(crouch||keys.KeyC?1:-1)*8*dt,0,1)
 let v=new V((+!!keys.KeyD)-(+!!keys.KeyA)+joy[0],0,(+!!keys.KeyS)-(+!!keys.KeyW)+joy[1]).clampLength(0,1).applyAxisAngle(new V(0,1,0),yaw).multiplyScalar((7-4*duck)*dt)
 let p=cam.position
 for(let axis of ['x','z']){p[axis]+=v[axis];if(blocked(new V(p.x,0,p.z),.38))p[axis]-=v[axis]}
 vy-=17*dt;air=Math.max(0,air+vy*dt);if(!air)vy=0
 p.y=1.65+air-.84*duck
 cam.rotation.set(pitch,yaw,0,'YXZ')
 swing=Math.max(0,swing-dt)
 let arc=Math.sin(pi*swing/.34)
 held.rotation.set(-arc*.79,arc*.75,arc*1.25)
 held.position.set(Math.min(.36,cam.aspect*.28)-arc*.32,-.225+Math.sin(t*8)*v.length*.12-(index===3?0:Math.min(.45,cool*1.1)),-.68)
 }
 let j=0
 for(let [k,v] of Object.entries(avatars)){
 if(solo){
 v.g.visible=!(game.players[k].out>time())
 if(!v.g.visible){j++;continue}
 let a=t*.57+j*2.1;v.target.set(Math.sin(a)*4,0,-4+j*4+Math.cos(a)*1.7)
 v.g.lookAt(cam.position.x,0,cam.position.z)
 if(count<=0&&now>v.ready){v.ready=now+3400+Math.random()*2300+j*600;let p=v.g.position.clone();p.y=1.5;let d=cam.position.clone().sub(p);let len=d.length();d.normalize().multiplyScalar(14);d.y+=len*.25;d.x+=Math.random()*2-1;launch([0,j,...p.toArray(),...d.toArray()],k)}j++
 }
 let goal=v.target
 if(!solo){
 let predicted=v.target.clone().addScaledVector(v.velocity,Math.min(.14,Math.max(0,(now-v.received+ping*.5)/1000)))
 if(!blocked(predicted,.36)&&clearPath(goal,predicted))goal=predicted
 }
 v.g.position.lerp(goal,1-Math.exp(-23*dt))
 v.swing=Math.max(0,v.swing-dt);v.bat.visible=v.swing>0;v.bat.rotation.z=-Math.sin(pi*v.swing/.34)*1.55
 v.tag.visible=clearPath(cam.position,v.g.position.clone().add(new V(0,1.88*v.g.scale.y,0)))
 }
 for(let s=0;s<5;s++)physics(dt/5)
 renderer.render(scene,cam);raf=requestAnimationFrame(frame)
}
