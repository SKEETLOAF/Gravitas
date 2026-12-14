// TOAT presentation-only deterministic fixture. Run: node reward-presentation.js
function runRewardPresentationChecks(){
  // Presentation-only model: input events represent already settled receipts.
  const make=()=>({seen:new Map(),pending:new Set(),presented:new Set(),goals:new Set(),totals:new Map(),warnings:new Set()});
  function receive(s,e){
    if(s.seen.has(e.id))return false;
    s.seen.set(e.id,e);
    const key=e.run+":"+e.kind;
    s.totals.set(key,(s.totals.get(key)||0)+(e.amount||1));
    s.pending.add(e.id);
    if(e.goalReady)s.goals.add(e.goalReady);
    return true;
  }
  function show(s,{run,mode="Focused",safe=true,explicit=false}){
    if(!safe&&!explicit)return null;
    const entries=[...s.pending].map(id=>s.seen.get(id)).filter(e=>e.run===run);
    if(!entries.length)return null;
    if(mode==="Quiet"&&!explicit)return null;
    const rank=e=> e.kind==="milestone"?100:e.goalReady?85:e.kind==="new"?70:e.kind==="rare"?60:e.kind==="level"?30:e.kind==="copy"?10:0;
    const lead=[...entries].sort((a,b)=>rank(b)-rank(a)||a.id.localeCompare(b.id))[0];
    for(const e of entries){s.pending.delete(e.id);s.presented.add(e.id)}
    return {lead:lead.id,ids:entries.map(e=>e.id),levelDelta:entries.filter(e=>e.kind==="level").reduce((n,e)=>n+e.amount,0),goals:[...new Set(entries.map(e=>e.goalReady).filter(Boolean))]};
  }
  const e=(id,kind,amount=1,run="Adventure",goalReady)=>({id,kind,amount,run,goalReady});
  const events=[e("a","coins",100),e("b","coins",20),e("c","level",1),e("d","level",2),e("e","new"),e("f","copy"),e("g","material",8,"Adventure","Forge"),e("h","milestone"),e("i","coins",200,"Dungeon"),e("j","new",1,"Dungeon")];
  const s=make(),checks=[];
  function assert(name,condition){if(!condition)throw Error(name);checks.push(name)}
  events.forEach(v=>receive(s,v));
  assert("Duplicate receipt ignored",!receive(s,events[0])&&s.totals.get("Adventure:coins")===120);
  assert("Unsafe beat defers entire celebration",show(s,{run:"Adventure",safe:false})===null&&s.pending.size===10);
  const f=show(s,{run:"Adventure"});
  assert("Milestone leads mixed bundle",f.lead==="h"&&f.ids.length===8);
  assert("Levels coalesce",f.levelDelta===3);
  assert("Goal remains actionable",f.goals[0]==="Forge"&&s.goals.has("Forge"));
  assert("Run separation",s.pending.size===2&&s.totals.get("Dungeon:coins")===200);
  assert("No repeat celebration",show(s,{run:"Adventure"})===null);
  assert("Complete persistent ledger",s.seen.size===10&&s.presented.size===8);
  assert("Quiet defers optional card",show(s,{run:"Dungeon",mode:"Quiet"})===null&&s.pending.size===2);
  const d=show(s,{run:"Dungeon",mode:"Quiet",explicit:true});
  assert("Quiet can retrieve complete result",d.ids.length===2&&d.lead==="j"&&s.pending.size===0);
  const g=make();receive(g,e("rare","rare"));receive(g,e("material","material",1,"Adventure","Forge"));
  assert("Actual goal readiness can outrank rare routine find",show(g,{run:"Adventure"}).lead==="material");
  const reconnect=make();events.forEach(v=>receive(reconnect,v));events.forEach(v=>receive(reconnect,v));
  assert("Replay has same totals and receipt count",JSON.stringify([...reconnect.totals])===JSON.stringify([...s.totals])&&reconnect.seen.size===s.seen.size);
  return {checks:checks.length,passed:checks,syntheticReceipts:events.length,focusedMixedBundle:f,quietExplicitBundle:d,limits:"Already-settled events only. Not a grant engine, durable store, scheduler, renderer, animation test or human study. Quiet pending queue simplified; production needs bounded summary with indexed history."};
}
console.log(JSON.stringify(runRewardPresentationChecks(),null,2));
