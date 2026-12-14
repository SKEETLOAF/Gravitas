// TOAT synthetic presentation budget. Run node combat-presentation.js
function run(){
 const events=[]; let id=0;
 const emit=(t,kind,actor,action,extra={})=>events.push({id:"e"+(++id),t,kind,actor,action,...extra});
 // 10-second synthetic four-player raid, companion and boss. No combat simulation.
 for(let t=0;t<10000;t+=100){for(let p=0;p<4;p++)emit(t+p*9,"contact",p===0?"self":"ally"+p,"a"+p+":"+t,{confirmed:true});if(t%300===0)emit(t+3,"ambient","companion","c"+t,{confirmed:true});}
 for(let t=0;t<10000;t+=900)emit(t+60,"heavy","self","h"+t,{confirmed:true});
 emit(2000,"warning","boss","charge1",{duration:1800});emit(2800,"break","boss","charge1",{confirmed:true});emit(2800,"interrupt","boss","charge1",{confirmed:true});
 emit(6000,"warning","boss","charge2",{duration:1600});emit(7600,"warningEnd","boss","charge2");
 emit(1300,"cancel","self","canceled");emit(1350,"contact","self","canceled",{confirmed:false});
 events.sort((a,b)=>a.t-b.t);
 const replay=[...events,events[10],events[20]].sort((a,b)=>a.t-b.t);
 function route(mode){
  const seen=new Set(),cancelled=new Set(),warnings=new Map(),essential=[],active=[];let peak=0,accepted=0,dropped=0,duplicate=0,invalid=0,evicted=0;
  const cap=mode==="Reduced"?3:mode==="Focused"?8:Infinity;
  for(const e of replay){
   if(seen.has(e.id)){duplicate++;continue}seen.add(e.id);
   for(let i=active.length-1;i>=0;i--)if(active[i].end<=e.t)active.splice(i,1);
   for(const [a,end] of warnings)if(end<=e.t)warnings.delete(a);
   if(e.kind==="cancel"){cancelled.add(e.action);continue}
   if(e.kind==="warning"){warnings.set(e.action,e.t+e.duration);essential.push(e.id);continue}
   if(e.kind==="warningEnd"||e.kind==="interrupt"){warnings.delete(e.action);essential.push(e.id);continue}
   if(e.kind==="break"){essential.push(e.id);continue}
   if(!e.confirmed||cancelled.has(e.action)){invalid++;continue}
   // This budget counts transient decorative objects, not actual particles or sounds.
   const priority=e.kind==="heavy"?3:e.actor==="self"?2:e.kind==="ambient"?0:1;
   if((mode==="Reduced"&&priority<2)||(warnings.size&&priority<2&&mode!=="Unbounded")){dropped++;continue}
   if(active.length>=cap){let low=active.findIndex(a=>a.priority<priority);if(low<0){dropped++;continue}active.splice(low,1);evicted++}
   active.push({end:e.t+(e.kind==="heavy"?350:180),priority});accepted++;peak=Math.max(peak,active.length);
  }
  return {mode,peakDecorative:peak,accepted,dropped,evicted,duplicate,invalid,essential,warningsAtEnd:warnings.size};
 }
 const rows=["Unbounded","Focused","Reduced"].map(route);const checks=[];
 const assert=(n,b)=>{if(!b)throw Error(n);checks.push(n)};
 assert("Same protected event IDs across modes",rows.every(r=>JSON.stringify(r.essential)===JSON.stringify(rows[0].essential)));
 assert("All five protected events retained",rows.every(r=>r.essential.length===5));
 assert("No active warning after interrupt/end",rows.every(r=>r.warningsAtEnd===0));
 assert("Duplicate events ignored",rows.every(r=>r.duplicate===2));
 assert("Unconfirmed cancelled contact suppressed",rows.every(r=>r.invalid===1));
 assert("Focused decorative cap respected",rows[1].peakDecorative<=8);
 assert("Reduced decorative cap respected",rows[2].peakDecorative<=3);
 assert("Reduced removes more decoration",rows[2].accepted<rows[1].accepted);
 return {sourceEvents:events.length,checks,rows,limits:"Toy scheduling only. No network latency, camera, spatial occlusion, actual particles, haptics, animation, sound, server action resolution or human readability tested. Essential event routing is not proof of visibility."};
}
console.log(JSON.stringify(run(),null,2));
