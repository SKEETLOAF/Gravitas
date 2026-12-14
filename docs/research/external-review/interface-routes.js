// Synthetic route graph, no GUI, input focus, server, or unlock validation.
// Illustrative unlock fixture: do not use as production feature registry.
function evaluate(){
 const defs=[
 ["Play","root",0],["Inventory","root",1],["Base","root",10],["Menu","root",0],
 ["Atlas","menu",1],["Activities","menu",1],["Profile","identity",1],["Journal","menu",1],["Codex","menu",1],["Party","menu",1],["Settings","menu",0],
 ["Skills","facility",5],["Forge","facility",8],["Production","facility",10],["Construction","facility",10],["Companions","facility",15],["Talents","facility",20],["Classes","facility",1],["Loadouts","facility",40],["Mounts","facility",85],["Relics","facility",200],["Summoning","facility",5],
 ["Guild","menu",15],["Trade","menu",Infinity],["Shop","menu",Infinity],["Raids","menu",Infinity]
 ];
 const cases=[{name:"onboarding",level:0,floor:1},{name:"early",level:8,floor:1},{name:"base",level:10,floor:1},{name:"dual",level:40,floor:2},{name:"mature",level:400,floor:45}];
 // Level thresholds used only as illustrative fixture; actual feature flags from canonical registry.
 const results=[];
 for(const c of cases){
 const known=defs.filter(d=>d[2]<=c.level);
 const roots=known.filter(d=>d[1]==="root").map(d=>d[0]);
 const facilities=known.filter(d=>d[1]==="facility").map(d=>d[0]);
 const destinations=known.map(d=>d[0]);
 const edges=Object.fromEntries(destinations.map(d=>[d,new Set()]));
 for(const from of destinations){
 for(const root of roots)if(from!==root)edges[from].add(root);
 if(known.some(d=>d[0]==="Profile")&&from!=="Profile")edges[from].add("Profile");
 }
 for(const [name,type] of known){
 if(type==="menu"||type==="facility")edges.Menu.add(name);
 }
 if(roots.includes("Base"))for(const from of ["Base",...facilities])for(const to of ["Base",...facilities])if(from!==to)edges[from].add(to);
 function dist(a,b){let q=[[a,0]],seen=new Set([a]);while(q.length){let [n,d]=q.shift();if(n===b)return d;for(const v of edges[n])if(!seen.has(v)){seen.add(v);q.push([v,d+1])}}return Infinity}
 let pairs=0,max=0;
 for(const from of destinations)for(const to of destinations){
 let d=dist(from,to);if(d>2)throw Error(from+"->"+to+" "+d);max=Math.max(max,d);pairs++;
 if(to==="Play"&&from!==to&&d!==1)throw Error("Play route");
 }
 if(roots.includes("Base"))for(const from of facilities)for(const to of facilities)if(from!==to&&dist(from,to)!==1)throw Error("Sibling route");
 results.push({case:c.name,rootCount:roots.length,availableDestinations:destinations.length,facilityCount:facilities.length,orderedPairs:pairs,maxActivations:max});
 }
 return results;
}
console.table(evaluate());

// Task-level route budgets: scripted examples, not measured usability.
function taskAudit(){
 // Explicit illustrative action sequences, not observed users.
 const tasks=[
  ["Drop to legal equip",["Inventory","Find drop","Inspect","Equip"],["Inspect drop","Equip"]],
  ["Pinned goal ready to upgrade",["Base","Forge","Enhance","Select slot","Apply"],["Open ready goal","Apply"]],
  ["Missing material to farm",["Back","Play","Menu","Atlas","Find stage","Farm"],["Source","Select eligible source","Farm"]],
  ["Stall to revised build and retry",["Base","Training","Loadouts","Choose preset","Apply","Play","Retry"],["Review result","Choose preset","Apply","Retry"]],
  ["Return to previously selected item",["Inventory","Choose category","Restore filter","Find item"],["Return to Inventory"]],
  ["Review missed reward",["Menu","Journal","History","Find receipt","Inspect"],["Notification history","Inspect receipt"]]
 ];
 const flows=tasks.map(([task,ordinary,direct])=>({task,ordinary:ordinary.length,direct:direct.length,saved:ordinary.length-direct.length}));
 // A stale context should never apply to another selection or execute implicitly.
 const state={item:"slotA",filter:"Rare",scroll:18,balance:12,version:1,pending:null,receipts:{}};
 const snapshot=()=>({item:state.item,filter:state.filter,scroll:state.scroll});
 function apply(intent){
  if(state.receipts[intent.id])return state.receipts[intent.id];
  if(intent.version!==state.version||intent.item!==state.item||intent.cost>state.balance||intent.cost<0)return "rejected";
  state.balance-=intent.cost;state.version++;return state.receipts[intent.id]="applied";
 }
 const context=snapshot();state.item="slotB";state.filter="All";state.scroll=0;Object.assign(state,context);
 if(state.item!=="slotA"||state.filter!=="Rare"||state.scroll!==18||state.balance!==12)throw Error("return context");
 const intent={id:"one",version:1,item:"slotA",cost:5};
 if(apply(intent)!=="applied"||apply(intent)!=="applied"||state.balance!==7)throw Error("repeat debit");
 if(apply({...intent,id:"two"})!=="rejected"||state.balance!==7)throw Error("stale");
 if(apply({id:"three",version:2,item:"slotB",cost:1})!=="rejected")throw Error("wrong target");
 return {flows,ordinaryTotal:flows.reduce((n,x)=>n+x.ordinary,0),directTotal:flows.reduce((n,x)=>n+x.direct,0),checks:"context restore, no duplicate debit, stale version and wrong target rejected"};
}
console.log(JSON.stringify(taskAudit(),null,2));
