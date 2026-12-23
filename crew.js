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
export function makeCrew(look,detail=false,distant=false){
 const [shirt,tone,hairStyle,glasses,role=0]=look
 const slim=role===1||role===4,vest=role===1,jacket=role===2||role===4,tech=role===3
 const skin=skinColors[tone],cloth=uniform[shirt],hair=['#422729','#281922','#241b23','#45302a','#301f2a'][role]
 const pants=['#1c2940','#323844','#c6ad85','#755941','#213853'][role],shoe=['#f1eee0','#454859','#354357','#513927','#292d39'][role]
 const ink='#172135',ivory='#fff4df',accent='#49bfc2',metal='#b5c7cf',lining=vest?'#9da5b0':jacket?'#192838':cloth
 const bones=[],coords=[],ids=[],weights=[],finishes=[],colors=[],points=[],indices=[]
 const steps=detail?28:10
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
  finishes.push(finishMap.get(c)??0)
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
 function form(b,c,x,z,rows,n=steps,{angles,open=false}={}){
  // Refine curves between the authored rings without moving seam edges.
  if(!detail&&rows.length>2&&rows[0][0]>.1&&rows.at(-1)[0]<1.75){
   // Preserve seams and joint rings while dropping shallow sub-pixel folds.
   rows=rows.filter((row,k)=>!k||k===rows.length-1||row[0]-rows[k-1][0]>.031)
  }
  if(distant){
   n=Math.min(6,n)
   if(rows.length>4)rows=rows.filter((_,k)=>k%2===0||k===rows.length-1)
  }
  if(detail&&rows.length>2){
   const line=rows.map(([y,w,d,u=0,v=0,l=1])=>[y,w,d,u,v,l])
   rows=[]
   for(let k=0;k<line.length-1;k++){
    const a=line[k],b=line[k+1],prev=line[k-1]||a,next=line[k+2]||b
    rows.push(a,a.map((val,j)=>j===0?(val+b[j])/2:(9*(val+b[j])-prev[j]-next[j])/16))
   }
   rows.push(line.at(-1))
  }
  const first=points.length/3
  for(let k=0;k<rows.length;k++){
   let [y,rx,rz,dx=0,dz=0,light=1]=rows[k]
   for(let j=0;j<n;j++){
    const a=angles?angles[j]:2*pi*j/n,m=Math.cos(a)
    vertex(x+dx+rx*Math.sin(a),y,z+dz+rz*m,c,b,light*(.92+.08*m))
    if(k){
     let p=first+(k-1)*n+j,q=first+(k-1)*n+(j+1)%n
     indices.push(p,q,p+n,q,q+n,p+n)
    }
   }
  }
  // Duplicate flat caps so their normals do not crease the curved surface.
  for(const side of open?[0]:[0,1]){
   const start=first+side*(rows.length-1)*n,cap=points.length/3
   for(let j=0;j<n;j++){
    let t=(start+j)*3
    vertex(points[t],points[t+1],points[t+2],c,b,side?1:.68)
   }
   for(let j=1;j<n-1;j++)indices.push(cap,cap+j+1-side,cap+j+side)
  }
  if(open)return {start:first+(rows.length-1)*n,count:n}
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
  if(distant)return
  let curve=new T.CatmullRomCurve3(path.map(x=>new V(...x)))
  add(b,c,new T.TubeGeometry(curve,(path.length-1)*(detail?3:1),r,n,false),0,0,0)
 }
 function patch(b,c,arr){
  for(const face of [arr,arr.slice().reverse()]){
   let i=points.length/3
   for(let p of face)vertex(...p,c,b)
   for(let j=1;j<face.length-1;j++)indices.push(i,i+j,i+j+1)
  }
 }
 const waist=slim?.173:.207,shoulder=slim?.216:.25
 const warm=new T.Color(skin)
 const lip=warm.clone().multiply(new T.Color('#d16c66'))
 const blush=warm.clone().multiply(new T.Color('#faad97'))
 const hairLight=new T.Color(hair).multiplyScalar(role===2?1.42:1.84)
 const iris=['#68442e','#542e22','#40251d','#335969','#64382b'][role]
 const finishMap=new Map()
 for(const [id,set] of [[1,[cloth,pants,lining,ink,shoe]],[2,[skin,lip,blush]],[3,[hair,hairLight]],
  [4,[iris,'#fffbef','#20161d','#130e19','#ffffff']],[5,[metal,'#f5b752','#bca27b','#171728']]]){
  for(const c of set)finishMap.set(c,id)
 }
 const spine=blend(chest,root,1.13,.131)
 // Tailored layers, collar, rolled cuffs and badge.
 form(root,pants,0,0,[[.882,.063,.059,0,0,.69],[.917,.141,.096],[.979,.198,.121],[1.035,.207,.137],[1.095,waist,.131]])
 let hem=jacket?.926:vest?1.005:tech?1.093:1.014
 const yoke=form(spine,cloth,0,0,[[hem,jacket?.249:waist+.035,jacket?.182:.16,0,0,.63],[hem+.019,jacket?.251:waist+.034,jacket?.18:.161],[hem+.041,jacket?.249:waist+.03,jacket?.179:.154],[1.145,waist+.007,.142],[1.208,waist+.004,.144],[1.24,waist,.14],[1.395,shoulder-.011,.159],[1.5,shoulder+.015,.166],[1.56,shoulder+.014,.152]],detail?32:16,{open:true})
 // Continue the shirt right to the neckline. The neck starts at that same
 // rim, so there's no flat cap poking out from under the folded collar.
 const scoop=role===4,opening=scoop?.055:tech?.106:.09
 function ring(start,n,point,join=true){
  const offset=points.length/3
  for(let i=0;i<n;i++){
   point(2*pi*i/n)
   if(join){
    const next=(i+1)%n
    // Mirror the diagonals at the placket. A single winding direction
    // across the dipped neckline makes one half bulge through the lapel.
    if(i<n/2)indices.push(start+i,start+next,offset+next,start+i,offset+next,offset+i)
    else indices.push(start+i,start+next,offset+i,start+next,offset+next,offset+i)
   }
  }
  return offset
 }
 const {start,count}=yoke
 // Carry the inset shirt up through the yoke without a jacket-colored seam.
 const fabric=(x,z)=>(vest||jacket)&&z>0&&Math.abs(x)<(scoop?.128:.11)?lining:cloth
 if(vest||jacket)for(let i=start;i<start+count;i++){
  const k=i*3
  if(fabric(points[k],points[k+2])===lining)baseColor.set(lining).toArray(colors,k)
 }
 const notch=a=>scoop?Math.max(0,Math.cos(a))**1.8:Math.max(0,1-Math.abs(Math.sin(a))/.72)*Math.max(0,Math.cos(a))
 const rim=a=>[.09*Math.sin(a),1.701-opening*notch(a),.087*Math.cos(a)+.053*notch(a)]
 let edge=start
 for(const [w,y,d,drop] of [[shoulder-.009,1.63,.125,.48],[.165,1.671,.102,.8],[.09,1.701,.087,1]]){
  edge=ring(edge,count,a=>{
   const f=notch(a),u=w*Math.sin(a),front=Math.cos(a)
   const c=fabric(u,front)
   vertex(u,y-opening*drop*f,d*front+.053*drop*drop*f,c,chest,.98-.12*drop)
  })
 }
 // Separate normals at the fabric edge, blended skin weights at the jaw.
 const neck=blend(head,chest,1.748,.049)
 edge=ring(edge,count,a=>vertex(...rim(a),skin,chest,.79),false)
 for(const [y,w,d,shade] of [[1.724,.081,.078,.92],[1.768,.077,.078,.88],[1.821,.083,.082,.63]]){
  edge=ring(edge,count,a=>vertex(w*Math.sin(a),y,d*Math.cos(a),skin,neck,shade))
 }
 // Each pair of points runs from the neckline to the outer edge of a
 // folded leaf. A shallow rolled edge continues around the back.
 if(scoop){
  let band=0
  for(const [k,shade] of [[1,1.04],[.34,1.24],[0,.66]]){
   band=ring(band,count,a=>{
    const [x,y,z]=rim(a)
    vertex(x*(1.01+.19*k),y+.004-.016*k,z+(.002+.007*k)*Math.cos(a),lining,chest,shade)
   },k!==1)
  }
 }else{
  const leaf=vest||jacket?lining:cloth
  const point=tech?1.55:1.571
  const rows=[
   [[.007,1.701-opening+.012,.145],[.067,point,.159]],
   [[.033,1.666,.117],[.1,1.619,.136]],
   [[.052,1.692,.089],[.116,1.65,.098]],
   [[.077,1.705,.055],[.132,1.672,.05]],
   [[.092,1.712,0],[.133,1.677,0]],
   [[.079,1.714,-.049],[.115,1.672,-.058]],
   [[.046,1.715,-.084],[.067,1.666,-.098]],
   [[0,1.715,-.097],[0,1.664,-.11]]
  ]
  for(const side of [-1,1]){
   const base=points.length/3
   for(const [i,[inner,outer]] of rows.entries()){
    for(const [j,t] of [0,.16,.72,1].entries()){
     const [x,y,z]=inner.map((p,k)=>p+(outer[k]-p)*t)
     const lift=Math.sin(pi*t)
     vertex(side*x,y+.004*lift,z+Math.sign(z)*.005*lift,leaf,chest,[.93,1.38,1.25,1.12][j])
     if(i&&j){
      const q=base+4*i+j
      if(side<0)indices.push(q-5,q-1,q,q-5,q,q-4)
      else indices.push(q-5,q,q-1,q-5,q-4,q)
     }
    }
   }
   // The folded edge has a shallow, shaded underside. Duplicate its
   // vertices to keep the face of the leaf smooth and the fold sharp.
   if(!distant){
    const border=[0,1,2,3,7,11,15,19,23,27,31]
    for(const [i,k] of border.entries()){
     const t=(base+k)*3, x=points[t],y=points[t+1],z=points[t+2]
     const q=points.length/3
     vertex(x,y,z,leaf,chest,.83)
     vertex(.99*x,y-.004,z*.975,leaf,chest,.61)
     if(i){
      if(side>0)indices.push(q-2,q-1,q,q,q-1,q+1)
      else indices.push(q-2,q,q-1,q,q+1,q-1)
     }
    }
   }
  }
 }
 const contrast=new T.Color(cloth).multiplyScalar(1.42)
 const seam=new T.Color(cloth).multiplyScalar(.54)
 finishMap.set(contrast,1);finishMap.set(seam,1)
 if(jacket||vest){
  for(const j of [-1,1]){
   trim(spine,seam,[[j*.078,hem+.01,.172],[j*.06,1.146,.142],[j*.069,1.436,.167],[j*.08,1.54,.146]],.006)
  }
 }else{
  for(const j of [-1,1])trim(chest,seam,[[0,1.584,-.148],[j*.115,1.589,-.132],[j*.209,1.584,-.095]],.004)
 }
 if(jacket||vest){
  const panels=[[hem,.069,.188],[1.12,.055,.162],[1.28,.062,.158],[1.49,.078,.173],[1.56,.087,.1525]]
  for(let k=1;k<panels.length;k++){
   const [y,w,z]=panels[k-1],[h,u,v]=panels[k]
   patch(spine,lining,[[-w,y,z],[w,y,z],[u,h,v],[-u,h,v]])
  }
  if(jacket)for(let j of [-1,1]){
   const lapel=shirt<8?contrast:role===2?'#354963':'#b9bdc2'
   finishMap.set(lapel,1)
   const v=(x,y,z)=>[j*x,y,z]
   const fold=v(.08,1.594,.151),notch=v(.126,1.592,.134)
   const inside=v(.073,1.475,.177),outside=v(.127,1.475,.156)
   patch(chest,lapel,[v(.084,1.645,.124),v(.09,1.69,.059),v(.137,1.657,.094),v(.168,1.613,.11),notch,fold])
   patch(chest,lapel,[fold,notch,v(.164,1.574,.13),outside,inside])
   patch(chest,lapel,[inside,outside,v(.055,1.272,.171)])
   box(spine,cloth,.14*j,1.115,.121,.099,.045,.023,0,0,j*.53)
  }
 }else{
  trim(spine,cloth,[[0,hem,.163],[0,1.22,.149],[0,1.5,.166],[0,1.597,.148]],.01)
  for(let y of [1.12,1.22,1.33,1.44,1.55])orb(spine,ivory,0,y,y<1.27?.155:y>1.6?.14:.169,.007,.007,.006)
 }
 for(let j of [-1,1]){
  // Hide the end under the turned collar and let the strap rest against
  // the lapel on the way down to the ID clip.
  trim(chest,ink,[[j*.096,1.694,.027],[j*.103,1.674,scoop?.085:.072],
   [j*.119,1.631,.126],[j*.102,1.57,.159],[j*.068,1.47,.184],[j*.009,1.306,.169]],.007)
  if(tech||vest||(!jacket&&j===-1)){
   let x=j*.139
   box(chest,seam,x,1.433,.145,.114,.118,.023,0,0,j*.42)
   box(chest,vest?ink:contrast,x,1.49,.155,.118,.031,.02,0,0,j*.42)
   orb(chest,metal,x,1.48,.168,.007,.007,.006)
   if(vest){
    box(chest,metal,j*.151,1.601,.113,.096,.022,.015,0,0,j*.42)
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
  form(root,'#483629',0,0,[[1.017,.224,.164],[1.103,.223,.161]])
  box(root,'#bca27b',0,1.065,.173,.087,.052,.019)
  box(root,ink,.223,1.044,0,.07,.156,.093)
  box(root,ink,.24,1.17,0,.012,.113,.012)
  box(root,'#59412a',-.214,1.005,0,.06,.163,.132)
 }
 const joints=[]
 for(let j of [-1,1]){
  let x=.112*j,side=j<0?'R':'L',a=shoulder*j
  const thigh=bone('Thigh_'+side,root,x,1.02),shin=bone('Shin_'+side,thigh,x,.55,.018),foot=bone('Foot_'+side,shin,x,.123)
  const arm=bone('UpperArm_'+side,chest,a,1.592),fore=bone('Forearm_'+side,arm,a+j*.055,1.287),hand=bone('Hand_'+side,fore,a+j*.07,.997,.03)
  joints.push({j,thigh,shin,foot,arm,fore,hand})
  const leg=blend(thigh,shin,.55,.095),w=slim?.093:.109
  form(leg,pants,x,0,[[.115,.069,.072],[.154,.079,.084],[.194,.082,.086,0,0,.76],[.213,.073,.074],[.263,.071,.076,0,-.002],[.38,.087,.099,0,-.014],[.46,.085,.087,0,-.009],[.49,.079,.081,0,.006],[.519,.081,.087,0,.009,.78],[.56,.081,.092,0,.015],[.598,.079,.09,0,.012],[.743,w+.006,.111],[.86,w+.003,.125,-j*.009],[.936,jacket?.093:w,.109,-j*.023],[1.01,.094,.10,-j*.027,0,.79]])
  const edging=new T.Color(pants).multiplyScalar(.59)
  if(tech||vest){
   form(thigh,pants,x+j*.092,.004,[[.66,.022,.064],[.69,.038,.089],[.807,.037,.093],[.834,.026,.078]],detail?12:6)
   box(thigh,edging,x+j*.119,.798,.009,.031,.046,.167)
   box(thigh,tech?'#b89254':'#57bbb7',x+j*.136,.79,.026,.006,.02,.043)
  }
  if(detail){
   trim(shin,edging,[[x+j*.08,.186,0],[x+j*.074,.271,0],[x+j*.088,.382,-.01],[x+j*.079,.49,.009]],.003)
   trim(thigh,edging,[[x+j*.069,.549,.059],[x+j*.016,.543,.109],[x-j*.062,.57,.078]],.003)
  }
  form(foot,shoe,x,0,[[.042,.093,.162,0,.052],[.077,.098,.166,0,.05],[.106,.092,.148,0,.034],[.138,.085,.103,0,.005],[tech?.213:.169,.075,.086]])
  form(foot,tech?'#322824':'#e7e6dd',x,0,[[.005,.087,.157,0,.047],[.019,.098,.171,0,.05],[.049,.1,.17,0,.05],[.06,.098,.168,0,.05]],detail?24:12)
  if(detail){
   for(let n=0;n<4;n++){
    const y=.146-n*.01,z=.09+n*.026
    trim(foot,tech?'#ad8559':role===0?'#7e899f':ivory,[[x-.049,y-.008,z-.009],[x,y+.004,z],[x+.049,y-.008,z-.009]],.004)
   }
   trim(foot,role===0?ink:contrast,[[x+j*.098,.071,.092],[x+j*.095,.081,.047],[x+j*.085,.118,-.004]],.01)
  }
  let rolled=role!==2
  const sleeve=blend(arm,fore,1.287,.068)
  let bottom=rolled?1.229:.983
  form(sleeve,vest?lining:cloth,a,0,[[bottom,.066,.069,j*.06,rolled?0:.03],[bottom+.048,.079,.081,j*.059],[1.279,.071,.072,j*.054,0,.72],[1.32,.076,.079,j*.054],[1.36,.072,.074,j*.05],[1.459,.091,.096,j*.029],[1.546,.1,.105,j*.017],[1.6,.094,.099,j*.005],[1.641,.073,.082,-j*.015],[1.666,.046,.063,-j*.048]],detail?20:9)
  if(rolled){
   form(fore,skin,a,0,[[.967,.047,.051,j*.07,.032],[1.039,.048,.053,j*.069,.025],[1.128,.065,.069,j*.069,.014],[1.179,.068,.074,j*.064,.01],[1.254,.062,.065,j*.055,0,.66]],detail?18:10)
   form(fore,role===4?'#ced1cf':vest?lining:cloth,a,0,[[1.221,.074,.077,j*.058],[1.25,.08,.084,j*.057],[1.27,.074,.079,j*.056]],detail?20:10)
   form(fore,vest?metal:contrast,a,0,[[1.237,.08,.084,j*.057],[1.245,.082,.086,j*.057]],detail?18:9)
  }
  if(j===1){
   form(fore,ink,a+j*.07,.027,[[1.015,.053,.059],[1.054,.056,.062]],9)
   box(fore,'#273541',a+j*.119,1.036,.027,.019,.051,.047)
  }
  const palm=a+j*.07
  form(hand,skin,palm,.034,[[.881,.039,.057],[.909,.047,.068],[.957,.047,.063],[.986,.043,.052],[1.018,.041,.047]],detail?16:8)
  if(!detail)orb(hand,skin,palm,.865,.04,.043,.048,.058)
  else for(let f=0;f<4;f++){
   const y=.846+.008*Math.abs(f-1),z=.078-f*.03
   form(hand,skin,palm,z,[[y,.009,.01,-j*.014],[y+.012,.017,.015,-j*.006],[.881,.02,.016,j*.013],[.908,.018,.016,j*.009]],detail?10:5)
  }
  orb(hand,skin,palm-j*.034,.924,.086,.024,.052,.024,-j*.51)
 }
 // Facial planes narrow below the cheekbones. Offset the lower lip and chin
 // forward and shade the temples, sockets and jaw in the vertex colors.
 const jaw=[.123,.111,.133,.135,.115][role]
 // Concentrate a few additional meridians around the nose. Its bridge,
 // tip and nostril wings all share vertices, normals and pigment with the face.
 const around=distant?6:detail?36:14
 const meridians=Array.from({length:around},(_,k)=>2*pi*k/around)
 const extra=distant?[]:detail?[.034,.069,.112,.244]:[.105,.233]
 for(const angle of extra)meridians.push(angle,2*pi-angle)
 meridians.sort((a,b)=>a-b)
 const faceStart=points.length/3
 form(head,skin,0,0,[
 [1.759,.045,.057,0,.057,.66],[1.771,.072,.081,0,.045,.82],
 [1.803,jaw*.91,.105,0,.038,.94],[1.84,jaw,.122,0,.025],
 ...(detail?[[1.863,.136,.134,0,.016],[1.873,.14,.138,0,.0134]]:[]),
 [1.88,.143,.141,0,.011],[1.888,.146,.144,0,.008],[1.902,.149,.147,0,.004],
 [1.927,.149,.146,0,.002],[1.962,.151,.151],[2.009,.148,.149],
 [2.06,.129,.13],[2.095,.094,.092],[2.112,.036,.045]],meridians.length,{angles:meridians})
 for(let k=faceStart*3;k<points.length;k+=3){
  const x=Math.abs(points[k]),y=points[k+1],z=points[k+2]
  const spot=(u,v,w,h)=>Math.exp(-(((x-u)/w)**2+((y-v)/h)**2))
  const cheek=spot(.087,1.881,.042,.037),socket=spot(.066,1.933,.046,.024)
  if(z>.05){
   const bridge=.008*spot(0,1.914,.017,.035)
   const tip=.015*spot(0,1.889,.016,.0135)
   const wing=.004*spot(.015,1.883,.010,.008)
   points[k+2]+=bridge+tip+wing+.006*cheek-.008*socket+.005*spot(0,1.795,.05,.021)
   colors[k+1]*=1-.18*cheek;colors[k+2]*=1-.17*cheek
  }
  const beard=tech?.55*T.MathUtils.smoothstep(1.867+x*.33-y,0,.043):0
  for(let m=0;m<3;m++)colors[k+m]*=(1-beard)*(1-.3*socket)
 }
 // The same swept curves form tapered locks, brows and fabric piping.
 function sweep(b,c,path,r,taper=.75,sides=detail?9:4){
  if(distant&&r<.035)return
  const curve=new T.CatmullRomCurve3(path.map(v=>new V(...v)))
  const count=(path.length-1)*(detail?5:1)
  const tube=new T.TubeGeometry(curve,count,r,sides,false),p=tube.attributes.position
  for(let k=0;k<=count;k++){
   const t=k/count,center=curve.getPointAt(t)
   const factor=(1-taper)+taper*Math.pow(Math.sin(pi*t),.54)
   for(let q=0;q<=sides;q++){
    const n=k*(sides+1)+q
    p.setXYZ(n,center.x+(p.getX(n)-center.x)*factor,center.y+(p.getY(n)-center.y)*factor,center.z+(p.getZ(n)-center.z)*factor)
   }
  }
  add(b,c,tube,0,0,0)
 }
 const eyeY=1.924
 for(const j of [-1,1]){
  orb(head,skin,j*.146,1.895,.002,.028,.048,.033,0,0,true)
  if(detail)orb(head,blush,j*.156,1.897,.025,.013,.029,.009)
  // Tilt the eyes into the curve of the skull.
  function eye(c,u,v,z,w,h,d){
   add(head,c,new T.SphereGeometry(1,detail?18:8,detail?12:5).scale(w,h,d),j*u,eyeY+v,z,j*.052,0,j*.38)
  }
  eye('#fffbef',.064,0,.13,.043,.024,.015)
  eye('#20161d',.061,0,.144,.021,.022,.007)
  eye(iris,.061,-.0008,.146,.018,.019,.007)
  if(detail)eye('#130e19',.061,.001,.15,.011,.013,.005)
  orb(head,'#ffffff',j*.061-.005,eyeY+.009,.155,.0055,.0055,.003)
  sweep(head,hair,[[j*.021,1.924,.148],[j*.04,1.943,.148],[j*.066,1.948,.136],[j*.093,1.941,.122],[j*(slim?.114:.106),1.93,.105]],slim?.005:.0036,.9)
  sweep(head,hair,[[j*.019,1.967,.154],[j*.04,1.971,.151],[j*.079,1.978,.133],[j*.106,1.965,.112]],slim?.007:.01,.66)
  if(detail&&slim)orb(head,'#f5b752',j*.151,1.859,.024,.009,.01,.008)
  if(glasses){
   trim(head,'#171728',[[j*.012,1.949,.172],[j*.02,1.898,.17],[j*.054,1.891,.164],[j*.102,1.899,.15],[j*.118,1.948,.143],[j*.071,1.955,.16],[j*.012,1.949,.172]],.0065)
   trim(head,ink,[[j*.116,1.944,.144],[j*.15,1.937,.08],[j*.15,1.933,0]],.006)
  }
 }
 if(glasses)box(head,ink,0,1.937,.171,.035,.01,.008)
 // Curved smile with a recessed dark edge, lip and tooth line.
 sweep(head,lip,[[-.043,1.843,.14],[-.02,1.822,.148],[.01,1.819,.149],[.047,1.845,.139]],.007,.94)
 sweep(head,'#542329',[[-.048,1.844,.139],[-.023,1.836,.148],[.013,1.833,.15],[.041,1.842,.142],[.052,1.85,.136]],.012,.98)
 sweep(head,'#fff4e1',[[-.042,1.842,.145],[-.022,1.838,.155],[.012,1.836,.157],[.041,1.844,.146]],.0065,.94)
 // Skull-fitting hair shell with a low nape and cut-in temples.
 const capStart=points.length/3,lon=detail?42:distant?8:14,lat=detail?13:distant?3:5
 for(let k=0;k<=lat;k++)for(let m=0;m<lon;m++){
  const a=m*2*pi/lon,f=Math.cos(a),v=k/lat
  const border=2.18-1.06*T.MathUtils.smoothstep(f,-.45,.74)+.043*Math.sin(5*a)
  const t=border*(1-v)+.005*v
  const r=role===2?.165:.17
  vertex(r*Math.sin(t)*Math.sin(a),1.968+Math.cos(t)*(role===2?.165:.18),-.006+r*Math.sin(t)*f,hair,head,.66+.45*v)
  if(k){
   const i=capStart+(k-1)*lon+m,j=capStart+(k-1)*lon+(m+1)%lon
   indices.push(i,j,i+lon,j,j+lon,i+lon)
  }
 }
 // Return the hairline into the scalp at the temples.
 for(let k=0;k<lon;k++){
  const q=(capStart+k)*3
  vertex(points[q]*.81,points[q+1]+.015,points[q+2]*.81,hair,head,.63)
  const a=capStart+k,b=capStart+(k+1)%lon,offset=(lat+1)*lon
  indices.push(a+offset,b+offset,a,b+offset,b,a)
 }
 if(hairStyle!==1){
  if(role===2){
   if(detail)for(let k=-5;k<=5;k++){
    const x=k*.023,h=Math.sqrt(1-(x/.163)**2)
    sweep(head,hairLight,[[x,1.963+.097*h,.109*h],[x,1.968+.156*h,.047*h],[x,1.968+.155*h,-.05*h],[x,1.968+.11*h,-.097*h]],.004)
   }
  }else if(role===4){
   for(let k=-5;k<=5;k+=detail?1:2){
    const x=k*.03,h=Math.sqrt(1-(x/.171)**2)
    sweep(head,k%2?hairLight:hair,[[x*.89,1.97+.081*h,.12*h],[x,1.968+.123*h,.124*h],[x,1.968+.177*h,.028*h],[x*.93,1.974+.162*h,-.077*h],[x*.67,2.02,-.135],[x*.23,1.934,-.168]],.019,.62)
   }
  }else if(vest){
   for(const j of [-1,1]){
    for(let k=0;k<3;k++)sweep(head,k===1?hairLight:hair,[[.024,2.056+k*.022,.123-k*.029],[j*.082,2.045+k*.028,.131-k*.024],[j*(.142+k*.008),1.993+k*.02,.077-k*.027],[j*.131,1.916,-.076]],.035,.63)
    sweep(head,hair,[[j*.085,2.056,.105],[j*.136,1.974,.09],[j*.142,1.89,.066],[j*.133,1.832,.087]],.015,.94)
   }
  }else{
   orb(head,hair,.002,2.069,.049,.16,.094,.115,0,0,true)
   for(let k=0;k<5;k+=detail?1:2){
    const t=k/4
    sweep(head,k%2?hairLight:hair,[[-.125,1.989+.064*t,.077-.089*t],[-.054,2.055+.083*t,.156-.118*t],[.064,2.099+.056*t,.135-.126*t],[.146,2.074+.027*t,.065-.091*t],[.132,2.014,-.012-.049*t]],tech?.035:.041,.92)
   }
   for(const j of [-1,1])sweep(head,hair,[[j*.14,1.92,.042],[j*.143,1.993,.064],[j*.154,2.034,.012],[j*.127,2.055,-.093]],.027,.93)
  }
 }
 if(slim&&hairStyle!==2){
  orb(head,ink,0,1.95,-.168,.064,.052,.046)
  for(let k=-2;k<=2;k+=detail?1:2)sweep(head,k%2?hairLight:hair,[[0,1.955,-.173],[k*.027,1.867,-.22],[k*.029+.028,1.723,-.201],[k*.018+.06,1.569+.015*k,-.214]],.035,.76)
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
 geo.setAttribute('finishIDIn',new T.Uint8BufferAttribute(finishes,1))
 geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(ids,4))
 geo.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4))
 geo.userData.distantCount=indices.length
 geo.setIndex(indices.concat(trimIndices));geo.computeVertexNormals()
 const mesh=new T.SkinnedMesh(geo,detail?new T.MeshPhongMaterial({vertexColors:true,specular:0x191722,shininess:17}):new T.MeshLambertMaterial({vertexColors:true}))
 mesh.name=profiles[role][0]
 mesh.add(root);mesh.bind(new T.Skeleton(bones))
 mesh.frustumCulled=false
 mesh.addEventListener('removed',()=>mesh.skeleton.dispose())
 return {mesh,joints,root,chest,head,phase:0,pace:0,bend:0,flight:0,throwing:0,swing:0}
}

// Drive the skeleton in actor space. Blend walking, running and airborne poses,
// then layer the upper body action on top without interrupting the gait.
export function pose(r,dt,time,speed=0,duck=0,air=0,side=0,forward=1){
 const blink=r.mesh.material.userData.blink
 if(blink){
  const cycle=(time+r.mesh.id*.239)%4.37
  blink.value=1-T.MathUtils.smoothstep(Math.abs(cycle-.089),.006,.088)
 }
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
