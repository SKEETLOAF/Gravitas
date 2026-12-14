// Display-only synthetic comparison; no layout, latency, or device performance measured.
function audit(){
 const events=[]; const add=(t,k,target,amount=0,owner="self",effect=k)=>events.push({id:events.length,t,k,target,amount,owner,effect});
 for(let t=0;t<240;t+=2){add(t,"hit",t%3,100);add(t,"dot",0,12,"self","burn");add(t,"dot",1,8,"self","decay");add(t,"hit",2,80,"ally");if(t%10===0)add(t,"crit",0,250);if(t%40===0)add(t,"super",0,400);if(t%30===0)add(t,"block",1,50);if(t%60===0)add(t,"resist",1);if(t%40===10)add(t,"status",0);if(t%80===20)add(t,"break",0)}
 const trace=events.slice();for(let i=0;i<24;i++)add(120,i%3===0?"super":"crit",i%4,500+i);
 const p={hit:1,dot:0,block:2,resist:2,status:2,crit:3,super:4,break:5};
 function sim(input,mode){
  let active=[],pending=new Map(),represented=new Set(),full=new Set(),created=0,merged=0,evicted=0,peak=0,skipped=0,updates=0;
  const critical=e=>e.k==="crit"||e.k==="super";
  const routine=e=>e.k==="hit"||e.k==="dot";
  const key=e=>[e.target,e.owner,e.k,e.effect].join("/");
  function show(e,t){
   const pri=p[e.k],life=pri>=3?22:pri===2?14:10;
   if(mode==="burstAware"){
    // Group only identical target/source/outcome/effect; never sum different critical tiers.
    // A recent group may remain readable briefly after the last update, with a bounded total life.
    const match=active.find(a=>a.key===key(e)&&t-a.start<=10&&a.end-t>=4);
    if(match){match.ids.push(...e.ids);match.amount+=e.amount;match.end=Math.min(match.start+26,Math.max(match.end,t+8));updates++;merged+=e.ids.length;for(const id of e.ids)represented.add(id);return}
    if(pri<3&&(active.length>=4||active.filter(a=>a.target===e.target&&a.p<3).length>=2)){skipped+=e.ids.length;return}
    if(active.length>=8){
      const victim=active.findIndex(a=>a.p<3&&a.p<pri);
      if(victim<0){skipped+=e.ids.length;return}
      active.splice(victim,1);evicted++;
    }
   }else if(mode==="lanes"){
    const match=active.find(a=>a.key===key(e)&&t-a.start<=10&&a.end-t>=4);
    if(match){match.ids.push(...e.ids);match.amount+=e.amount;updates++;merged+=e.ids.length;for(const id of e.ids)represented.add(id);return}
    const limit=pri>=3?8:4;
    if(active.length>=limit||active.filter(a=>a.target===e.target&&a.p<3).length>=2&&pri<3){skipped+=e.ids.length;return}
   }else if(active.length>=8){
    let victim=active.reduce((best,x,i)=>x.p<pri&&(best===-1||x.p<active[best].p||x.p===active[best].p&&x.start<active[best].start)?i:best,-1);
    if(victim<0){skipped+=e.ids.length;return}active.splice(victim,1);evicted++;
   }
   active.push({key:key(e),target:e.target,p:pri,start:t,end:t+life,ids:[...e.ids],amount:e.amount});created++;for(const id of e.ids)represented.add(id);peak=Math.max(peak,active.length)
  }
  for(let t=0;t<280;t++){
   active=active.filter(a=>{if(a.end<=t){for(const id of a.ids)full.add(id);return false}return true});
   for(const e of input.filter(e=>e.t===t).sort((a,b)=>p[b.k]-p[a.k]||a.id-b.id)){
    if(e.owner==="ally"){skipped++;continue}
    if(routine(e)){let k=key(e);if(pending.has(k)){pending.get(k).amount+=e.amount;pending.get(k).ids.push(e.id);merged++}else pending.set(k,{...e,ids:[e.id]})}
    else show({...e,ids:[e.id]},t)
   }
   if(t%5===4){for(const e of pending.values())show(e,t);pending.clear()}
  }
  const crits=input.filter(critical);return {mode,events:input.length,created,merged,updates,evicted,peak,notRepresented:input.length-represented.size,critRepresented:crits.filter(e=>represented.has(e.id)).length,critTotal:crits.length,critNaturalExpiry:crits.filter(e=>full.has(e.id)).length}
 }
 return [trace,events].flatMap((a,i)=>["focused","lanes","burstAware"].map(m=>({trace:i?"burst":"baseline",...sim(a,m)})));
}
console.table(audit());
