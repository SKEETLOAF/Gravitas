// TOAT synthetic combat feedback density study. Node.js; no packages.
// Display-only events, arbitrary workload and candidate time/slot settings. Not a performance benchmark.
function runStudy(){
  // Synthetic display events only; integer time in 50ms steps.
  const events=[];
  const add=(t,kind,target,owner,amount=0,element="none")=>events.push({id:events.length,t,kind,target,owner,amount,element});
  for(let t=0;t<240;t+=2){
    add(t,"hit",t%3,"self",100,"physical");
    add(t,"dot",0,"self",12,"fire");
    add(t,"dot",1,"self",8,"necrotic");
    add(t,"hit",2,"ally",80,"lightning");
    if(t%10===0)add(t,"crit",0,"self",250,"physical");
    if(t%40===0)add(t,"super",0,"self",400,"physical");
    if(t%30===0)add(t,"block",1,"self",50,"physical");
    if(t%60===0)add(t,"resist",1,"self",0,"cold");
    if(t%40===10)add(t,"status",0,"self",0,"fire");
    if(t%80===20)add(t,"break",0,"self");
  }
  events.sort((a,b)=>a.t-b.t||a.id-b.id);
  const priority={hit:1,dot:0,crit:3,super:4,block:2,resist:2,status:2,break:5};
  const report={events:events.length,amount:events.reduce((a,e)=>a+e.amount,0),critical:events.filter(e=>e.kind==="crit"||e.kind==="super").length};
  function simulate(mode){
    const cap=mode==="raw"?Infinity:8;let active=[],peak=0,created=0,merged=0,suppressed=0,evicted=0,critVisible=new Set(),critFull=new Set(),pending=new Map();
    function show(e,t){
      let p=priority[e.kind], life=mode==="raw"?18: p>=3?22:p===2?14:10;
      if(active.length>=cap){
        let victim=active.reduce((best,x,i)=>x.p<p&&(best===-1||x.p<active[best].p||x.p===active[best].p&&x.start<active[best].start)?i:best,-1);
        if(victim===-1){suppressed++;return}
        active.splice(victim,1);evicted++;
      }
      active.push({p,start:t,end:t+life,id:e.id,kind:e.kind});created++;
      if(e.kind==="crit"||e.kind==="super")critVisible.add(e.id);
      peak=Math.max(peak,active.length);
    }
    let k=0;
    for(let t=0;t<=280;t++){
      active=active.filter(x=>{if(x.end<=t){if(x.kind==="crit"||x.kind==="super")critFull.add(x.id);return false}return true});
      // Process high priority first at the same timestamp.
      let now=[];while(k<events.length&&events[k].t===t)now.push(events[k++]);
      now.sort((a,b)=>priority[b.kind]-priority[a.kind]||a.id-b.id);
      for(const e of now){
        if(mode==="raw"){show(e,t);continue}
        if(e.owner==="ally"){suppressed++;continue}
        if(mode==="quiet"&&["hit","dot"].includes(e.kind)){suppressed++;continue}
        if(["hit","dot"].includes(e.kind)){
          const key=[e.target,e.owner,e.kind,e.element].join("/");
          if(pending.has(key)){pending.get(key).amount+=e.amount;merged++}
          else pending.set(key,{...e});
        }else show(e,t);
      }
      if(t%5===4){for(const e of pending.values())show(e,t);pending.clear()}
    }
    return {mode,created,merged,suppressed,evicted,peak,criticalShown:critVisible.size,criticalFullLifetime:critFull.size};
  }
  const results=["raw","focused","quiet"].map(simulate);
  if(results[1].peak>8||results[2].peak>8)throw Error("cap");
  if(results.some(r=>r.criticalShown!==report.critical))throw Error("critical lost");
  return {report,results};
}
console.log(JSON.stringify(runStudy(),null,2));
