import {gpuTimer} from './timing.js'
// Replay the same shots at a fixed render size. Measure animation timestamps
// after warmup, including transitions between shots and any long frames.
export function tourStats(samples){
 const frames=samples.slice().sort((a,b)=>a-b)
 const duration=frames.reduce((a,v)=>a+v,0)
 return {fps:Math.round(1000*frames.length/duration),p95:frames[Math.ceil(frames.length*.95)-1],
  slow:100*frames.filter(f=>f>1000/30).length/frames.length}
}

export function tour({lab,views,camera,renderer,mode,select,index,createTeam,onStart,ready}){
 const test=lab.querySelector('#test'),label=test.querySelector('span'),card=lab.querySelector('#result')
 const team=lab.querySelector('#teamTest'),teamLabel=team.querySelector('span')
 const text=card.querySelector('span'),close=card.querySelector('#dismiss'),copy=card.querySelector('#copyResult')
 copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(text.textContent);copy.textContent='Copied'}
  catch{window.getSelection()?.selectAllChildren(text);copy.textContent='Selected'}
 }
 const duration=views.length*2000
 let run=null
 function reset(){
  if(run){
   run.timer?.discard()
   run.crew?.dispose()
   select(run.view)
   camera.position.copy(run.eye);camera.quaternion.copy(run.angle)
   run=null
  }
  label.textContent='Test FPS';test.setAttribute('aria-pressed','false')
  teamLabel.textContent='Team test';team.setAttribute('aria-pressed','false')
  copy.hidden=card.hidden=true;copy.textContent='Copy'
 }
 function start(withCrew=false){
  if(!ready())return
  const stop=run&&!!run.crew===withCrew
  reset()
  if(stop)return
  onStart()
  const canvas=renderer.domElement
  run={timer:gpuTimer(renderer.getContext()),samples:[],start:null,last:null,view:index(),shot:-1,eye:camera.position.clone(),angle:camera.quaternion.clone(),
    crew:withCrew?createTeam():null,preset:mode(),size:canvas.width+' × '+canvas.height}
  const button=withCrew?team:test
  button.setAttribute('aria-pressed','true')
  button.querySelector('span').textContent='Stop test'
  card.hidden=false;text.textContent=withCrew?'Warming up · 7 players on the quad':'Warming up…'
  if(withCrew){select(0);run.crew.advance(0)}
 }
 test.onclick=()=>start();team.onclick=()=>start(true);close.onclick=reset
 addEventListener('resize',reset)
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&run)reset()})
 function advance(now){
  if(!run)return
  if(run.start===null)run.start=now+1300
  const elapsed=now-run.start
  if(elapsed<0){run.crew?.advance(0);return}
  if(run.last!==null&&now>run.last)run.samples.push(now-run.last)
  run.last=now
  if(elapsed>=duration&&run.samples.length){
   const stats=tourStats(run.samples)
   const gpu=run.timer?.result()
   const line=(run.crew?'Team':'Campus')+' · '+run.preset+' · '+run.size+'  |  '+stats.fps+' FPS avg  ·  '+stats.p95.toFixed(1)+' ms p95  ·  '+stats.slow.toFixed(1)+'% over 33.3 ms'+(gpu?' · GPU median '+gpu.toFixed(2)+' ms':'')
   reset();text.textContent=line;card.hidden=copy.hidden=false
   return
  }
  if(run.crew){
   run.crew.advance(elapsed)
   const time=Math.ceil((duration-elapsed)/1000)
   if(run.shot!==time){
    run.shot=time
    text.textContent=run.preset+' · '+run.size+' · 7 animated players · '+time+' s'
   }
   return
  }
  const shot=Math.min(views.length-1,Math.floor(elapsed/2000))
  if(run.shot!==shot){
   run.shot=shot;select(shot)
   text.textContent=run.preset+'  ·  '+run.size+'  ·  '+(shot+1)+' / '+views.length
  }
  const [,eye,focus]=views[shot],u=elapsed/2000-shot
  const sweep=Math.sin((u-.5)*Math.PI)
  camera.position.fromArray(eye)
  camera.position.x+=sweep*.55
  camera.position.z-=.41*sweep
  camera.lookAt(focus[0]+sweep*1.26,focus[1]+.18*Math.sin(u*Math.PI),focus[2])
 }
 function beginGPU(){if(run?.last!=null)run.timer?.begin()}
 function endGPU(){run?.timer?.end()}
 return {reset,start,advance,beginGPU,endGPU,get active(){return !!run},get withCrew(){return !!run?.crew}}
}
