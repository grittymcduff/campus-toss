import {facadeMirror} from './facade.js'
import {campusDetails} from './terrace.js'
import {cinema} from './cinema.js'
import {autumn} from './autumn.js'
import {trim} from './detailing.js'
import * as T from 'three'
import {HDRLoader} from 'three/examples/jsm/loaders/HDRLoader.js'
import {cars} from './terrain.js'
import {plant,plantLite} from './grove.js'

const paint=new Set(cars.map(c=>c.color))
const brick=new Set([0xb96342,0xcf8051,0xac6145,0xad573a])
const shrub=new Set([0x387b48,0x327c44,0x488f33,0x3c883a,0x275942,0x358b54])
export function surface(color){
 if(brick.has(color))return 1
 if(paint.has(color))return 2
 if(color===0x27637e||color===0x5695ab)return 3
 if(color===0xfffbce||color===0xffeda1||color===0xffffdb)return 5
 if(shrub.has(color))return 4
 return 0
}

// Only download the maps for a preset when the player chooses it.
export async function assets(detailRoot=''){
 const loader=new T.TextureLoader()
 const names=['leafy_grass','asphalt_02','brushed_concrete','brick_wall_001','bark_brown_01']
 const load=async(file,repeat=false,linear=false)=>{
  const t=await loader.loadAsync(file)
  if(repeat){t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4}
  if(!linear)t.colorSpace=T.SRGBColorSpace
  return t
 }
 const [masonry,panorama,baked,...crowns]=await Promise.all([load('brick_wall_001.jpg',true),
  ...['sky-lite','lightmap','crown0','crown1','crown2'].map(n=>load(n+'.webp'))])
 let scenery,relief
 const tex={masonry,panorama,baked,crowns,
  ready:mode=>mode<2||!!(tex.sky&&(mode===2||tex.normals)),
  async prepare(mode){
   if(mode<2)return
   scenery??=Promise.all([new HDRLoader().loadAsync(detailRoot+'sky.hdr'),
    ...[0,1,2,4].map(i=>load(detailRoot+names[i]+'.jpg',true))])
    .then(([sky,grass,road,stone,bark])=>Object.assign(tex,{sky,grass,road,stone,bark}))
    .catch(e=>{scenery=null;throw e})
   if(mode===3)relief??=Promise.all(names.slice(0,4).map(n=>load(detailRoot+n+'_nor.jpg',true,true)))
    .then(maps=>{tex.normals=maps}).catch(e=>{relief=null;throw e})
   await Promise.all([scenery,mode===3&&relief])
  }
 }
 return tex
}

// Use the actual playfield markings as a mask. All fine detail repeats in
// metres so a player looking straight down still sees individual blades.
function paving(tex,lawn,ultra=false){
 const m=ultra?new T.MeshPhongMaterial({map:lawn,specular:0x323234,shininess:18}):new T.MeshLambertMaterial({map:lawn})
 if(ultra)m.defines={TERRACE:1}
 m.onBeforeCompile=s=>{
  for(const k of ['grass','road','stone'])s.uniforms[k]={value:tex[k]}
  s.fragmentShader='uniform sampler2D grass, road, stone;\n'+s.fragmentShader.replace('#include <map_fragment>',`
  #include <map_fragment>
  vec2 p=vMapUv*96.0;
  vec3 ink=diffuseColor.rgb;
  float lawnMask=smoothstep(.015,.105,ink.g-max(ink.r,ink.b));
  float tarMask=smoothstep(.025,.085,ink.b-ink.g)*(1.0-step(.15,ink.r));
  vec3 base=texture2D(stone,p*.37).rgb;
  vec3 leaf=texture2D(grass,p*.42).rgb;
  vec3 tar=texture2D(road,p*.24).rgb;
  float wash=texture2D(stone,p*.036).g;
  vec3 path=ink*clamp(.38+base*3.65,.24,1.2)*vec3(.78,.83,.9);
  path*=clamp(.76+texture2D(stone,p*1.35).g*1.6,.69,1.3);
  vec3 asphalt=ink*clamp(.32+tar*4.,.23,1.58)*vec3(.94,.83,.72);
  vec3 turf=clamp(leaf*vec3(.93,2.04,1.04),.02,.68)*vec3(.76,.86,.72);
  turf*=clamp(ink.g*1.65,.22,1.12)*(.75+wash*1.6);
  #ifdef TERRACE
   vec2 edge=abs(abs(p-48.)-12.*clamp(round(abs(p-48.)/12.),0.,1.));
   float run=min(edge.x,edge.y);
   if(run<1.69&&abs(p.y-48.)<15.7&&abs(p.x-48.)<22.65&&dot(p-48.,p-48.)>7.05){
    vec2 xy=abs(p-48.);
    float crossline=edge.x<edge.y?xy.y:xy.x;
    float t=fract(crossline*.5);
    float a=fwidth(t)*.2+.002;
    float joint=smoothstep(.003,.003+a,min(t,1.-t));
    float curb=smoothstep(1.43,1.45,run);
    vec3 border=vec3(.42,.235,.124)*(.71+base.g*2.);
    float inset=smoothstep(.015,.03,abs(run-1.44));
    vec3 slab=vec3(.68,.607,.509)*(.56+base*2.69);
    path=mix(slab,border,curb)*(.58+.42*joint*inset);
   }
  #endif
  diffuseColor.rgb=mix(mix(path,asphalt,tarMask),turf,lawnMask);
  #ifdef TERRACE
   // Warm spill from the rows of path lights and cooler shaded stone.
   vec2 ground=abs(p-48.);
   vec2 lampDistance=ground-vec2(1.79,3.+6.*clamp(round((ground.y-3.)/6.),0.,2.));
   float pool=exp(-1.42*dot(lampDistance,lampDistance));
   totalEmissiveRadiance+=vec3(.184,.092,.028)*pool;
   diffuseColor.rgb*=.96+.08*smoothstep(.09,.35,wash);
  #endif
  `)
  if(ultra){
   for(const [i,k] of ['turfN','tarN','paverN'].entries())s.uniforms[k]={value:tex.normals[i]}
   s.fragmentShader='uniform sampler2D turfN,tarN,paverN;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>',`
    vec3 nt=texture2D(turfN,p*.42).xyz*2.-1.;
    vec3 na=texture2D(tarN,p*.24).xyz*2.-1.;
    vec3 np=texture2D(paverN,p*.37).xyz*2.-1.;
    vec3 local=mix(mix(np,na,tarMask),nt,lawnMask);
    float strength=mix(.68,.43,lawnMask)*(1.-smoothstep(5.,26.,length(vViewPosition)));
    normal=normalize(mat3(viewMatrix)*vec3(local.x*strength,1.,-local.y*strength));
    specularStrength*=mix(.36,.91,tarMask)*(1.-lawnMask);
   `)
  }
 }
 return m
}

const environment=`
 uniform samplerCube campus;
 varying vec3 vSite;
 vec3 reflectedCampus(vec3 n,vec3 viewDir){
  vec3 r=reflect(-viewDir,n);
  #ifdef RELIEF
   // Box projection gives the car paint and windshields local parallax.
   vec3 ray=sign(r+vec3(.00001))*max(abs(r),vec3(.0001));
   vec3 t=(sign(ray)*vec3(30.,15.,43.)-vSite)/ray;
   float farHit=min(min(t.x,t.y),t.z);
   if(farHit>0.)r=normalize(vSite+farHit*ray-vec3(0.,2.5,3.));
  #endif
  return textureCube(campus,r).rgb;
 }
`
function architecture(tex,probe,ultra=false){
 const m=new T.MeshPhongMaterial({vertexColors:true,specular:0x242424,shininess:48})
 if(ultra)m.defines={RELIEF:1}
 m.onBeforeCompile=s=>{
  s.uniforms.campus=probe
  if(ultra)s.uniforms.brickN={value:tex.normals[3]}
  for(const k of ['stone','masonry','grass'])s.uniforms[k]={value:tex[k]}
  s.vertexShader='attribute float finish; varying float vFinish; varying vec3 vSite;\n'+s.vertexShader
   .replace('#include <begin_vertex>','#include <begin_vertex>\nvFinish=finish; vSite=(modelMatrix*vec4(position,1.)).xyz;')
  s.fragmentShader=environment+'uniform sampler2D brickN,stone,masonry,grass; varying float vFinish;\n'+s.fragmentShader
   .replace('#include <color_fragment>',`
    #include <color_fragment>
    vec3 n=normalize(inverseTransformDirection(normalize(vNormal),viewMatrix));
    vec2 wall=abs(n.x)>.7?vSite.zy:vSite.xy;
    if(abs(n.y)>.7)wall=vSite.xz;
    vec3 grain=texture2D(stone,wall*.42).rgb;
    vec3 brick=texture2D(masonry,wall*vec2(.39,.44)).rgb;
    vec3 greenery=texture2D(grass,wall*.56).rgb;
    vec3 col=diffuseColor.rgb;
    if(vFinish>.5&&vFinish<1.5)col=brick*vec3(1.9,1.6,1.52);
    else if(vFinish>3.5&&vFinish<4.5)col=greenery*vec3(.32,1.14,.52);
    else if(vFinish<.5)col*=clamp(.71+grain*1.72,.45,1.17);
    col=mix(col,vec3(dot(col,vec3(.26,.64,.10))),.075);
    diffuseColor.rgb=col*mix(.51,1.,smoothstep(.0,1.15,vSite.y));
   `)
   .replace('#include <normal_fragment_maps>',`
    #ifdef RELIEF
     vec3 delta=texture2D(brickN,wall*vec2(.39,.44)).xyz*2.-1.;
     if(vFinish>.5&&vFinish<1.5){
      vec3 tang=abs(n.x)>.7?vec3(0.,0.,1.):vec3(1.,0.,0.);
      vec3 bitang=abs(n.y)>.7?vec3(0.,0.,1.):vec3(0.,1.,0.);
      normal=normalize(mat3(viewMatrix)*(n+.87*(tang*delta.x+bitang*delta.y)));
     }
    #endif
   `)
   .replace('#include <opaque_fragment>',`
   if(vFinish>1.5&&vFinish<3.5){
    vec3 eye=normalize(cameraPosition-vSite);
    float fres=pow(1.-max(0.,dot(n,eye)),4.);
    bool glass=vFinish>2.5;
    vec3 light=reflectedCampus(n,eye);
    #ifdef RELIEF
     vec3 sunbeam=normalize(vec3(65.,42.,-32.));
     float sparkle=pow(max(0.,dot(normalize(eye+sunbeam),n)),132.);
     vec3 clearCoat=light*vec3(.91,1.01,1.09);
     if(glass)clearCoat*=vec3(.49,.72,.84);
     vec3 finishColor=glass?outgoingLight*.27+vec3(.004,.014,.022):outgoingLight*.99;
     outgoingLight=mix(finishColor,clearCoat,(glass?.34:.13)+fres*.51);
     outgoingLight+=vec3(1.6,1.32,.86)*sparkle;
    #else
     outgoingLight=mix(outgoingLight*(glass?.43:.94),light,(glass?.41:.105)+.47*fres);
    #endif
   }
   if(vFinish>4.5)outgoingLight+=vec3(2.,1.48,.71);
   #ifdef RELIEF
    vec3 lightOffset=abs(vSite)-vec3(1.79,.81,3.+6.*clamp(round((abs(vSite.z)-3.)/6.),0.,2.));
    outgoingLight+=vec3(.094,.051,.016)*exp(-5.*dot(lightOffset,lightOffset));
    if(vFinish>.5&&vFinish<1.5){
     outgoingLight*=.84+.16*smoothstep(.05,.93,vSite.y)+.06*sin(vSite.y*1.82+grain.g);
    }
   #endif
   #include <opaque_fragment>`)
 }
 return m
}

function windows(probe,mirror){
 const ultra=!!mirror
 const m=new T.MeshBasicMaterial()
 if(ultra)m.defines={INTERIOR:1}
 m.onBeforeCompile=s=>{
  s.uniforms.campus=probe
  if(mirror)Object.assign(s.uniforms,mirror.uniforms)
  const data='varying vec3 vFacade; varying vec2 vPanel;\n'
  s.vertexShader=data+'varying vec3 vSite;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   vSite=(modelMatrix*vec4(position,1.)).xyz;
   vFacade=mat3(modelMatrix)*normal;vPanel=uv;
  `)
  s.fragmentShader=data+environment+`
   #ifdef INTERIOR
    uniform sampler2D reflectedView;
    uniform mat4 intoMirror;
    uniform vec4 activePlane;
    uniform float liveAmount;
   #endif
  `+s.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 eye=normalize(cameraPosition-vSite);
   vec2 tile=vPanel*vec2(8.,1.);
   vec2 f=fract(tile);
   float id=fract(sin(dot(floor(tile)+floor((vSite.y+.15)/3.),vec2(41.33,19.17)))*2631.);
   vec3 n=normalize(vFacade+vec3(.009*id,.012*id+.0008*sin(f.x*6.28),.014*id));
   float fres=pow(1.-max(0.,dot(n,eye)),3.);
   vec3 mirrored=reflectedCampus(n,eye);
   float blinds=step(.78,id)*smoothstep(.46,.55,f.y);
   float strip=step(.795,f.y)*step(f.y,.811)*step(.2,f.x)*step(f.x,.8);
   vec3 inside=mix(vec3(.008,.032,.048),vec3(.14,.16,.16)*(.83+.17*sin(f.y*112.)),blinds);
   #ifdef INTERIOR
    if(liveAmount>.0&&abs(dot(activePlane,vec4(vSite,1.)))<.035){
     vec4 q=intoMirror*vec4(vSite,1.);
     vec2 coord=q.xy/q.w*.5+.5+vec2(.0006,.0003)*sin(f*6.283);
     vec3 live=texture2D(reflectedView,clamp(coord,.001,.999)).rgb;
     mirrored=mix(mirrored,live,liveAmount);
    }
    // Intersect a virtual room behind each pane. This keeps the ceiling,
    // back wall and partitions in perspective while the viewer moves.
    vec3 ray=-vec3(dot(eye,vec3(n.z,0.,-n.x)),eye.y,dot(eye,n));
    vec3 origin=vec3(f-.5,.5);
    vec3 hit=(sign(ray)*.5-origin)/(ray+vec3(.000001));
    float dist=min(hit.z,min(hit.x,hit.y));
    vec3 room=origin+ray*dist;
    float ceiling=step(.498,room.y);
    float divider=step(.498,abs(room.x));
    float frame=step(.46,abs(room.z));
    float tube=(1.-smoothstep(.034,.054,abs(room.z+.11)))*(1.-smoothstep(.22,.26,abs(room.x)));
    vec3 lamp=mix(vec3(1.45,.84,.33),vec3(1.12,1.38,1.5),step(.46,id));
    vec3 office=lamp*(.016+id*.042)*(1.+.46*room.y);
    office+=ceiling*(.016+lamp*tube*1.69);
    office+=divider*vec3(.025,.035,.04)*(.62+room.z*.47);
    office*=1.-.34*frame*divider;
    float slats=.7+.3*smoothstep(-.24,.35,sin(f.y*112.));
    float desk=(1.-step(.026,abs(room.y+.147)))*(1.-step(.41,abs(room.x)));
    float screen=(1.-step(.093,abs(room.y+.018)))*(1.-step(.153,abs(room.x+.063)));
    if(room.z<-.497&&id>.3){
     office=mix(office,vec3(.036,.021,.014),desk);
     office=mix(office,vec3(.021,.121,.164)*(.7+id),screen);
    }
    inside=mix(office,inside*slats,blinds);
    mirrored*=vec3(1.04,1.24,1.33);
   #else
    inside+=strip*vec3(.6,.56,.43);
   #endif
   vec3 pane=inside+mirrored*mix(vec3(.24,.41,.51),vec3(.85,.9,.94),fres)*(.65+id*.45);
   pane*=.59+.41*smoothstep(.0,.147,1.-f.y);
   float seam=min(abs(f.x-.5)*-1.+.5,min(min(f.y,1.-f.y),abs(f.y-.72)));
   float aa=max(.002,.5*fwidth(seam));
   vec3 rail=mix(vec3(.018,.036,.05),vec3(.37,.43,.47),smoothstep(.008,.016,seam));
   outgoingLight=mix(rail,pane,smoothstep(.014-aa,.014+aa,seam));
   #include <opaque_fragment>`)
 }
 return m
}

// Soft contact shading for stationary cover, including overcast sides.
export function contacts(lawn,blocks){
 const c=lawn.image.getContext('2d')
 c.save();c.resetTransform();c.scale(2048/96,2048/96);c.translate(48,48)
 for(const [x,z,w,d,h,y] of blocks){
  if(y||h<.2||w<.11||d<.11)continue
  c.shadowColor='#142231af';c.shadowBlur=13;c.fillStyle='#15233777'
  c.fillRect(x-w*.48,z-d*.48,w*.96,d*.96)
 }
 c.restore();lawn.needsUpdate=true
}

export function lighting({renderer,cam,scene,world,classicTrees,real,sun,hemi,sky,surfaces,trees,beds,flowers,tex,software,lowWalls,compact}){
 if(software)for(const t of Object.values(tex))if(t.isTexture)t.anisotropy=1
 const target=new T.WebGLCubeRenderTarget(software?128:384,{generateMipmaps:true,minFilter:T.LinearMipMapLinearFilter})
 const capture=new T.CubeCamera(.16,148,target),probe={value:null}
 const walls=architecture(tex,probe)
 const surfaces3D=[]
 real.traverse(o=>{if(o.isMesh){o.material=walls;surfaces3D.push(o)}})
 const grass=surfaces.grass,glass=surfaces.windows
 const oldGrass=grass.material,oldGlass=glass.material
 const path=paving(tex,surfaces.lawn),pane=windows(probe)
 const oldFog=scene.fog,newFog=new T.FogExp2(0xb4c5d7,.0085)
 const dome=new T.SphereGeometry(118,48,24)
 const panorama=new T.Mesh(dome,new T.MeshBasicMaterial({map:tex.panorama,side:T.BackSide,depthWrite:false,fog:false,toneMapped:false}))
 panorama.scale.x=-1;panorama.renderOrder=9;panorama.rotation.y=-.9458641614573415
 const oldSun=sun.position.clone(),heading=.32
 let cloud,azimuth,lightPos,elev,longitude,windswept,still,sway
 const breeze={value:0}
 function prepareScene(){
  cloud=new T.Mesh(dome,new T.MeshBasicMaterial({map:tex.sky,side:T.BackSide,depthWrite:false,fog:false}))
  cloud.scale.x=-1;cloud.renderOrder=9
  const {data,width,height}=tex.sky.image
  let peak=0,at=0
  for(let i=0;i<data.length;i+=4)if(data[i+1]>peak){peak=data[i+1];at=i/4}
  elev=(.5-Math.floor(at/width)/height)*Math.PI
  longitude=at%width/width*Math.PI*2
  azimuth=Math.PI-longitude
  lightPos=new T.Vector3(Math.cos(heading)*Math.cos(elev),Math.sin(elev),Math.sin(heading)*Math.cos(elev)).multiplyScalar(85)
  real.add(cloud)
  trim(real,surfaces.buildings)
  plant(real,trees,beds,flowers,tex,software)
  windswept=real.children.filter(o=>o.renderOrder===4)
  still=windswept[0].material
 }
 const wallMat=lowWalls[0].material
 const red=new T.MeshLambertMaterial({map:tex.masonry.clone(),color:0xffdfc5})
 red.map.repeat.set(1.72,.58);red.map.needsUpdate=true
 const lite=new T.Group();scene.add(lite)
 plantLite(lite,trees,tex.crowns)
 const ground=new T.MeshBasicMaterial({map:tex.baked,toneMapped:false})
 lite.add(panorama)
 let mirror,ultraWalls,ultraGlass,ultraPath,brickDetail
 function prepareUltra(){
  mirror=facadeMirror(renderer,scene,cam,glass,surfaces.buildings)
  ultraWalls=architecture(tex,probe,true);ultraGlass=windows(probe,mirror);ultraPath=paving(tex,surfaces.lawn,true)
  brickDetail=new T.MeshPhongMaterial({map:red.map,normalMap:tex.normals[3].clone(),normalScale:new T.Vector2(.93,.93),specular:0x242224})
  brickDetail.normalMap.repeat.copy(red.map.repeat)
  sway=still.clone()
  sway.customProgramCacheKey=()=>'wind'
  sway.onBeforeCompile=shader=>{
   still.onBeforeCompile(shader)
   shader.uniforms.breeze=breeze
   shader.vertexShader='uniform float breeze;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    float angle=position.x*.48+position.z*.33+breeze*1.4;
    float weight=smoothstep(.25,5.,position.y);
    transformed.x+=weight*(.063*sin(angle)+.017*cos(position.y*4.+angle*2.));
    transformed.z+=weight*.035*cos(angle*1.2+position.z);
   `)
  }
 }
 let captured=false,detail,post
 const lateSun=new T.Vector3(65,42,-32).normalize().multiplyScalar(85)
 const grade=new T.FogExp2(0xc6cdd8,.0067)
 function apply(mode){
  const on=mode>=2,balanced=mode===1,ultra=mode===3
  if(on&&!cloud)prepareScene()
  if(ultra&&!detail){
   prepareUltra()
   detail=autumn(tex,surfaces.lawn,trees,software,breeze)
   detail.add(campusDetails(surfaces.buildings,trees,breeze))
   real.add(detail)
   post=cinema(renderer,scene,cam,sun,software)
  }
  if(detail?.visible&&!ultra){post.release();mirror.release()}
  if(detail)detail.visible=ultra
  for(const o of surfaces3D)o.material=ultra?ultraWalls:walls
  if(on)for(const o of windswept)o.material=ultra?sway:still
  lite.visible=balanced
  world.visible=!on;classicTrees.visible=sky.visible=mode===0;real.visible=on
  renderer.toneMapping=mode?T.NeutralToneMapping:T.NoToneMapping
  renderer.toneMappingExposure=ultra?1.21:on?1.10:1
  scene.fog=ultra?grade:mode?newFog:oldFog
  hemi.color.set(ultra?0xc4ddff:on?0xc2daff:0xe0f1ff)
  hemi.groundColor.set(ultra?0xe3b495:on?0xe2bfa1:0xffdecb)
  hemi.intensity=ultra?1.58:on?1.51:1.68
  sun.color.set(ultra?0xffdbab:on?0xffe4bf:0xffefd3);sun.intensity=ultra?3.95:on?3.24:2.24
  sun.position.copy(ultra?lateSun:on?lightPos:oldSun)
  if(on)cloud.rotation.y=ultra?longitude-Math.atan2(lateSun.z,lateSun.x):azimuth-heading
  if(on)cloud.scale.y=ultra?Math.tan(Math.asin(lateSun.y/85))/Math.tan(elev):1
  grass.material=ultra?ultraPath:on?path:balanced?ground:oldGrass
  glass.material=ultra?ultraGlass:on?pane:oldGlass
  for(const o of lowWalls)o.material=ultra?brickDetail:mode?red:wallMat
  Object.assign(sun.shadow.camera,{left:-61,right:61,top:61,bottom:-61,near:1,far:on?171:106})
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.normalBias=on?.026:.045;sun.shadow.bias=on?-.00008:-.00015
  renderer.shadowMap.enabled=sun.castShadow=on||(!compact&&!balanced)
  renderer.shadowMap.needsUpdate=true
  if(on&&!captured){
   capture.position.set(0,2.5,3)
   glass.visible=false
   capture.update(renderer,scene)
   glass.visible=true;probe.value=target.texture;captured=true
   renderer.shadowMap.needsUpdate=true
  }
 }
 apply.draw=(now,actors,live,portrait)=>{
  breeze.value=now*.001
  mirror.draw(live&&!software&&!portrait)
  post(actors,portrait)
 }
 return apply
}
