// Campus Toss crew. Mesh profiles are in metres, facing +Z, with Y up.
import * as T from 'three'
export const profiles=[
 ['Alex','IT Systems Engineer',[8,1,0,1,0]],
 ['Casey','Broadcast Director',[9,1,0,0,1]],
 ['Morgan','Sports Studio Anchor',[10,4,0,0,2]],
 ['Rico','Live Truck A/V Tech',[11,2,0,0,3]],
 ['Sloane','Creative Tech Producer',[12,3,0,0,4]]
]
export const uniform=['#ff7139','#19bbbc','#b674ef','#ffbe17','#ed4873','#3677ec','#92ce35','#ed76c9','#388987','#303e55','#233450','#52677c','#969aa5']
export const skinColors=['#ffe0bb','#f5ba8f','#cf885c','#935232','#6e3c28']
const V=T.Vector3,pi=Math.PI
export function makeCrew(look,detail=false){
 const [shirt,tone,hairStyle,glasses,role=0]=look
 const slim=role===1||role===4,vest=role===1,jacket=role===2||role===4,tech=role===3
 const skin=skinColors[tone],cloth=uniform[shirt],hair=['#322326','#261c20','#201b1e','#352b29','#281d21'][role]
 const pants=['#1c2940','#323844','#c6ad85','#755941','#213853'][role],shoe=['#f1eee0','#454859','#354357','#513927','#292d39'][role]
 const ink='#172135',ivory='#fff4df',accent='#49bfc2',metal='#b5c7cf',lining=vest?'#9da5b0':jacket?'#192838':cloth
 const parts=[],bones=[],coords=[],ids=[],weights=[],colors=[],points=[],indices=[]
 const steps=detail?20:10
 function bone(name,parent,x,y,z=0){
  const b=new T.Bone(),p=new V(x,y,z)
  b.name=name;b.position.copy(p);b.userData.slot=bones.length
  if(parent){b.position.sub(coords[parent.userData.slot]);parent.add(b)}
  bones.push(b);coords.push(p);return b
 }
 const root=bone('Pelvis',null,0,1.02),chest=bone('Spine',root,0,1.13),head=bone('Head',chest,0,1.748)
 const baseColor=new T.Color()
 function vertex(x,y,z,c,b,shade=1){
  points.push(x,y,z)
  baseColor.set(c).multiplyScalar(shade)
  colors.push(baseColor.r,baseColor.g,baseColor.b)
  const [a,d,w]=typeof b==='function'?b(y):[b,b,0]
  ids.push(a.userData.slot,d.userData.slot,0,0);weights.push(1-w,w,0,0)
 }
 function blend(top,lower,y,width=.068){
  return h=>[top,lower,T.MathUtils.smoothstep(y-h,-width,width)]
 }
 // Closed, shaped elliptical sections. Each row is height, half width,
 // half depth, optional centre offsets and an ambient shading multiplier.
 function form(b,c,x,z,rows,n=steps){
  const first=points.length/3
  for(let k=0;k<rows.length;k++){
   let [y,rx,rz,dx=0,dz=0,light=1]=rows[k]
   for(let j=0;j<n;j++){
    const a=2*pi*j/n,m=Math.cos(a)
    vertex(x+dx+rx*Math.sin(a),y,z+dz+rz*m,c,b,light*(.92+.08*m))
    if(k){
     let p=first+(k-1)*n+j,q=first+(k-1)*n+(j+1)%n
     indices.push(p,q,p+n,q,q+n,p+n)
    }
   }
  }
  let end=first+(rows.length-1)*n
  for(let j=1;j<n-1;j++)indices.push(first,first+j+1,first+j,end,end+j,end+j+1)
 }
 const trimIndices=[]
 function add(b,c,geo,x,y,z,rz=0,rx=0,ry=0){
  const offset=points.length/3
  geo.rotateX(rx);geo.rotateY(ry);geo.rotateZ(rz);geo.translate(x,y,z)
  let a=geo.attributes.position
  for(let i=0;i<a.count;i++)vertex(a.getX(i),a.getY(i),a.getZ(i),c,b)
  geo.computeBoundingSphere()
  const dest=!detail&&geo.boundingSphere.radius<.094?trimIndices:indices
  for(let i=0;i<(geo.index?.count||a.count);i++)dest.push(offset+(geo.index?geo.index.getX(i):i))
  geo.dispose()
 }
 const orb=(b,c,x,y,z,w,h,d,rz=0,rx=0,round=false)=>add(b,c,new T.SphereGeometry(1,round?(detail?16:10):(detail?9:6),round?(detail?10:7):(detail?6:4)).scale(w,h,d),x,y,z,rz,rx)
 const box=(b,c,x,y,z,w,h,d,rz=0,rx=0,ry=0)=>add(b,c,new T.BoxGeometry(w,h,d),x,y,z,rz,rx,ry)
 function trim(b,c,path,r,n=detail?5:3){
  let curve=new T.CatmullRomCurve3(path.map(x=>new V(...x)))
  add(b,c,new T.TubeGeometry(curve,(path.length-1)*(detail?3:1),r,n,false),0,0,0)
 }
 function patch(b,c,arr){
  let i=points.length/3
  for(let p of arr)vertex(...p,c,b)
  for(let j=1;j<arr.length-1;j++)indices.push(i,i+j,i+j+1,i,i+j+1,i+j)
 }
 const waist=slim?.162:.205,shoulder=slim?.202:.239
 const spine=blend(chest,root,1.13,.131)
 // Tailored layers, collar, rolled cuffs and badge.
 form(root,pants,0,0,[[.925,.174,.105],[.99,.211,.14],[1.095,waist,.133]])
 let hem=jacket?.926:vest?1.005:tech?1.093:1.014
 form(spine,cloth,0,0,[[hem,waist+.038,.158,0,0,.71],[hem+.025,waist+.037,.16],[1.16,waist,.138],[1.208,waist+.004,.144],[1.24,waist,.14],[1.43,shoulder+.006,.157],[1.5,shoulder+.009,.161],[1.605,shoulder+.011,.137],[1.652,shoulder,.116],[1.71,.09,.086]])
 form(head,skin,0,0,[[1.653,.082,.084,0,0,.55],[1.808,.079,.082,0,0,.74],[1.86,.083,.09]])
 form(chest,lining,0,0,[[1.651,.115,.11],[1.719,.105,.104]])
 if(jacket||vest){
  patch(spine,lining,[[-.099,1.691,.105],[-.076,1.492,.166],[-.056,1.116,.155],[-.083,hem,.17],[.083,hem,.17],[.056,1.116,.155],[.076,1.492,.166],[.099,1.691,.105]])
  if(jacket)for(let j of [-1,1]){
   patch(chest,role===2?'#354963':'#b9bdc2',[[.087*j,1.697,.116],[.174*j,1.611,.117],[.128*j,1.577,.15],[.176*j,1.553,.139],[.055*j,1.272,.157]])
   box(spine,cloth,.14*j,1.115,.121,.099,.045,.023,0,0,j*.53)
  }
 }else{
  trim(spine,cloth,[[0,hem,.163],[0,1.22,.149],[0,1.5,.166],[0,1.63,.136]],.01)
  for(let y of [1.12,1.22,1.33,1.44,1.55,1.63])orb(spine,ivory,0,y,y<1.27?.155:y>1.6?.14:.169,.007,.007,.006)
 }
 for(let j of [-1,1]){
  if(role!==4)patch(chest,lining,[[j*.091,1.723,.06],[j*.131,1.656,.116],[j*.082,1.578,.155],[0,1.648,.15]])
  trim(chest,ink,[[j*.1,1.7,.08],[j*.085,1.587,.153],[j*.063,1.47,.18],[j*.009,1.306,.169]],.009)
  if(tech||vest||(!jacket&&j===-1)){
   let x=j*.139
   box(chest,cloth,x,1.439,.134,.108,.126,.025,0,0,j*.42)
   box(chest,vest?ink:cloth,x,1.49,.148,.11,.03,.02,0,0,j*.42)
   if(vest){
    box(chest,metal,x,1.61,.119,.124,.026,.02,0,0,j*.42)
    box(spine,ink,x,1.21,.114,.1,.123,.046,0,0,j*.58)
    if(j===-1)for(let m=0;m<3;m++)box(chest,['#d55634',ivory,'#258fc4'][m],x+m*.021,1.491,.17,.009,.061,.01)
   }
  }
 }
 box(chest,metal,0,1.302,.18,.027,.033,.018)
 box(chest,ivory,0,1.236,.18,.09,.116,.012)
 box(chest,'#367d9b',0,1.282,.189,.089,.018,.005)
 box(chest,ink,0,1.201,.189,.064,.009,.006)
 box(chest,cloth,0,1.22,.19,.041,.022,.005)
 orb(chest,skin,0,1.244,.193,.015,.019,.006)
 if(tech){
  form(root,'#483629',0,0,[[1.026,.223,.151],[1.1,.213,.149]])
  box(root,'#bca27b',0,1.065,.16,.087,.052,.019)
  box(root,ink,.223,1.044,0,.07,.156,.093)
  box(root,ink,.24,1.17,0,.012,.113,.012)
  box(root,'#59412a',-.214,1.005,0,.06,.163,.132)
 }
 const joints=[]
 for(let j of [-1,1]){
  let x=.113*j,side=j<0?'R':'L',a=shoulder*j
  const thigh=bone('Thigh_'+side,root,x,1.02),shin=bone('Shin_'+side,thigh,x,.55,.018),foot=bone('Foot_'+side,shin,x,.123)
  const arm=bone('UpperArm_'+side,chest,a,1.592),fore=bone('Forearm_'+side,arm,a+j*.055,1.287),hand=bone('Hand_'+side,fore,a+j*.07,.997,.03)
  joints.push({j,thigh,shin,foot,arm,fore,hand})
  const leg=blend(thigh,shin,.55,.095),w=slim?.093:.109
  form(leg,pants,x,0,[[.118,.072,.078],[.166,.078,.081],[.18,.073,.074,0,0,.7],[.226,.069,.072],[.356,.077,.09,0,-.01],[.49,.079,.078,0,.006],[.519,.081,.087,0,.009,.78],[.56,.081,.092,0,.015],[.598,.079,.09,0,.012],[.73,w,.109],[.91,w,.134],[1.01,w,.13]])
  if(tech||vest)box(thigh,pants,x+j*.095,.758,.006,.05,.166,.149)
  form(foot,shoe,x,0,[[.038,.088,.155,0,.048],[.091,.089,.156,0,.05],[.137,.078,.105,0,.014],[tech?.215:.164,.073,.08]])
  form(foot,tech?'#322824':'#e7e6dd',x,0,[[.012,.085,.155,0,.05],[.049,.092,.163,0,.05]],10)
  if(detail)for(let n=0;n<3;n++)box(foot,tech?'#ad8559':'#faf2e1',x,.142-n*.009,.079+n*.025,.091,.009,.01)
  let rolled=role!==2
  const sleeve=blend(arm,fore,1.287,.068)
  let bottom=rolled?1.229:1.01
  form(sleeve,vest?lining:cloth,a,0,[[bottom,.066,.069,j*.06,rolled?0:.03],[bottom+.048,.079,.081,j*.059],[1.279,.071,.072,j*.054,0,.72],[1.32,.076,.079,j*.054],[1.36,.072,.074,j*.05],[1.52,.087,.093,j*.024],[1.59,.085,.086,j*.01],[1.64,.064,.074,-j*.009],[1.657,.041,.055,-j*.025]],detail?14:8)
  if(rolled){
   form(fore,skin,a,0,[[.982,.04,.046,j*.07,.032],[1.16,.061,.067,j*.064,.01],[1.254,.058,.062,j*.055,0,.66]],10)
   form(fore,role===4?'#ced1cf':vest?lining:cloth,a,0,[[1.221,.074,.077,j*.058],[1.25,.08,.084,j*.057],[1.27,.074,.079,j*.056]],10)
  }
  if(j===1){
   form(fore,ink,a+j*.07,.027,[[1.015,.049,.055],[1.054,.052,.056]],9)
   box(fore,'#273541',a+j*.119,1.036,.027,.019,.051,.047)
  }
  orb(hand,skin,a+j*.07,.919,.038,.047,.103,.057,0,0,true)
  orb(hand,skin,a+j*.048,.931,.083,.024,.052,.028,j*.36)
 }
 // Face, hair and accessories.
 const jaw=slim?.115:.133
 form(head,skin,0,.006,[[1.76,.051,.064,0,.061,.68],[1.782,jaw*.74,.092,0,.042,.8],[1.849,jaw,.119,0,.02],[1.912,.151,.148],[1.988,.151,.145],[2.054,.136,.133],[2.096,.094,.099],[2.106,.037,.06]])
 for(let j of [-1,1]){
  orb(head,skin,j*.147,1.892,.009,.027,.047,.032)
  orb(head,'#fff9f1',j*.061,1.93,.144,.035,.019,.011,j*.03)
  orb(head,'#382324',j*.059,1.93,.153,.017,.018,.007)
  if(detail)orb(head,ivory,j*.059-.004,1.936,.16,.004,.004,.002)
  orb(head,hair,j*.061,1.964,.14,.04,.008,.008,-j*.125)
  if(glasses)trim(head,ink,[[j*.012,1.949,.17],[j*.023,1.9,.17],[j*.096,1.9,.152],[j*.113,1.949,.153],[j*.012,1.949,.17]],.0065)
 }
 if(glasses)box(head,ink,0,1.937,.17,.035,.01,.008)
 orb(head,skin,0,1.89,.149,.021,.031,.021,0,0,true)
 trim(head,slim?'#873932':'#642e28',[[-.041,1.836,.137],[0,1.829,.146],[.041,1.837,.137]],.005)
 if(tech)trim(head,'#674434',[[-.13,1.868,.071],[-.088,1.795,.108],[0,1.776,.133],[.088,1.795,.108],[.13,1.868,.071]],.014)
 orb(head,hair,0,1.992,-.038,.163,.152,.142,0,0,true)
 orb(head,hair,0,2.063,.005,.159,.086,.153,0,0,true)
 if(role===2){
  orb(head,hair,0,2.034,-.015,.157,.094,.167,0,0,true)
 }else if(slim){
  for(let j of [-1,1])orb(head,hair,j*.104,2.035,.057,.069,.118,.083,j*.56)
  if(role===4){
   for(let k=-3;k<=3;k++){
    let x=k*.037
    trim(head,'#442b25',[[x,2.038,.124-Math.abs(x)*.43],[x,2.149-Math.abs(x)*.36,0],[x*.84,2.05,-.143],[x*.22,1.914,-.177]],.018)
   }
  }
  if(hairStyle!==2){
   orb(head,hair,0,1.917,-.152,.074,.074,.075)
   for(let k=-1;k<=1;k++)trim(head,hair,[[0,1.936,-.161],[k*.041,1.84,-.204],[k*.041+.023,1.717,-.209],[k*.03+.06,1.571,-.201]],.036)
  }
 }else{
  for(let k=0;k<4;k++)orb(head,hair,-.095+k*.053,2.077+.013*k,.081,.078,.056,.076,.44)
 }
 if(hairStyle===1){
  orb(head,cloth,0,2.079,-.012,.187,.119,.19,0,0,true)
  orb(head,cloth,0,2.043,.152,.169,.019,.121)
 }
 if(hairStyle===2)orb(head,hair,0,2.104,-.14,.099,.101,.094,0,0,true)
 if(vest||hairStyle===3){
  const up=hairStyle===3,b=up?head:chest
  for(let j of [-1,1]){
   const x=j*(up?.167:.138),y=up?1.909:1.683,z=up?0:.105
   orb(b,ink,x,y,z,.058,.085,.077)
   orb(b,'#4f6776',x+j*.04,y,z,.028,.062,.056)
  }
  if(up)trim(b,ink,[[-.175,1.94,0],[-.146,2.105,0],[0,2.168,0],[.146,2.105,0],[.175,1.94,0]],.017)
  else trim(b,ink,[[-.14,1.68,.12],[-.144,1.7,-.062],[0,1.72,-.128],[.144,1.7,-.062],[.14,1.68,.12]],.021)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(points,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(ids,4))
 geo.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4))
 geo.userData.distantCount=indices.length
 geo.setIndex(indices.concat(trimIndices));geo.computeVertexNormals()
 const mesh=new T.SkinnedMesh(geo,new T.MeshLambertMaterial({vertexColors:true}))
 mesh.name=profiles[role][0]
 mesh.add(root);mesh.bind(new T.Skeleton(bones))
 mesh.frustumCulled=false
 mesh.addEventListener('removed',()=>mesh.skeleton.dispose())
 return {mesh,joints,root,chest,head,phase:0,pace:0,bend:0,flight:0,throwing:0,swing:0}
}

// Drive the skeleton in actor space. Blend walking, running and airborne poses,
// then layer the upper body action on top without interrupting the gait.
export function pose(r,dt,time,speed=0,duck=0,air=0,side=0,forward=1){
 const ease=1-Math.exp(-14*dt),{root,chest,head}=r
 r.pace+=(Math.min(1,speed/5.4)-r.pace)*ease
 r.bend+=(duck-r.bend)*ease
 r.flight+=(Math.min(1,air*5)-r.flight)*ease
 const crouch=r.bend,jump=r.flight,pace=r.pace*(1-jump)
 r.phase+=dt*(5+pace*8)*Math.min(1,r.pace*5)
 const cycle=Math.sin(r.phase),bob=Math.abs(Math.cos(r.phase)),idle=Math.sin(time*2.3)
 r.throwing=Math.max(0,r.throwing-dt);r.swing=Math.max(0,r.swing-dt)
 const throwT=1-r.throwing/.55,swingT=1-r.swing/.36
 const toss=Math.sin(throwT*pi),swipe=Math.sin(swingT*pi)
 const lean=.035+.17*pace+1.04*crouch+.1*jump
 root.position.set(.016*cycle*pace,1.02-.479*crouch-.066*pace*bob-.095*jump,-.228*crouch)
 root.rotation.y=cycle*.088*pace
 chest.rotation.set(lean+idle*.012,.2*cycle*pace-.64*Math.sin(2*pi*throwT)+.83*Math.sin(2*pi*swingT),-.05*pace*side)
 head.rotation.set(-lean*.9-.014*idle,-chest.rotation.y*.5,.02*Math.sin(time*1.3))
 for(const {j,thigh,shin,foot,arm,fore,hand} of r.joints){
  const step=cycle*j*pace,back=Math.max(0,-j*Math.cos(r.phase))*pace
  const fold=1.98*crouch+(.15+.96*back)*pace+jump*(j===1?.86:1.5)
  thigh.rotation.set(-1.24*crouch-.55*step*forward-.3*back-.16*pace-jump*(j===1?1.12:.27),0,j*.036+.48*step*side)
  shin.rotation.x=fold
  foot.rotation.x=-(thigh.rotation.x+fold)*.82+.25*back
  const action=j===-1?1:.26
  arm.rotation.set(.18+step*.64-.4*crouch-.32*jump-action*(toss*(2.86-1.4*throwT)+swipe*1.38),j*.08+action*swipe*.88,j*(.092+.055*idle+.11*pace+.4*jump+action*(.63*swipe+.56*toss)))
  fore.rotation.x=-.24-.86*pace-.31*crouch-action*(.7*swipe+.91*toss*(1-throwT))
  hand.rotation.z=j*.07
 }
}
