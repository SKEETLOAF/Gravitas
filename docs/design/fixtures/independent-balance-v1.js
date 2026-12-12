// Standalone design-only arithmetic; Node.js, no game or external dependencies.
// Synthetic fixtures, not a calibrated combat simulator.
function score(m) {
 const refs={damage:100,survival:1000,support:50,break:10};
 const weights={damage:.40,survival:.25,support:.20,break:.15};
 let result=0;
 for (const k of Object.keys(refs)) {if(!Number.isFinite(m[k])||m[k]<0)throw Error("invalid "+k);result+=weights[k]*m[k]/refs[k];}
 return Math.round(1000*result);
}

function effective(m) {
 const paidFraction=m.paidCostPerSecond===0?1:Math.min(1,m.energyRecovery/m.paidCostPerSecond);
 return {damage:m.coreDps+m.paidDps*paidFraction,survival:m.effectiveHp,support:m.freeSupport+m.paidSupport*paidFraction,break:m.coreBreak+m.paidBreak*paidFraction};
}

function relicCost(items,capacity) {
 if(!Number.isInteger(capacity)||capacity<0)throw Error("capacity");
 if(new Set(items.map(x=>x.id)).size!==items.length||items.filter(x=>x.cost===5).length>1)return {legal:false};
 let total=items.reduce((a,b)=>a+b.cost,0);
 const groups={};
 for(const x of items)if(x.element!==null)(groups[x.element]??=[]).push(x);
 for(const g of Object.values(groups))if(g.length>=2&&Math.max(...g.map(x=>x.cost))>1)total--;
 const usable=Math.min(12,capacity),overflow=Math.max(0,capacity-12);
 return {legal:total<=usable,total,usable,overflow,multiplier:1+overflow/(overflow+6)};
}
const builds={
  "striker": {
    "coreDps": 55,
    "paidDps": 85,
    "effectiveHp": 800,
    "freeSupport": 0,
    "paidSupport": 0,
    "coreBreak": 5,
    "paidBreak": 4,
    "energyRecovery": 6,
    "paidCostPerSecond": 6
  },
  "defender": {
    "coreDps": 40,
    "paidDps": 45,
    "effectiveHp": 1700,
    "freeSupport": 5,
    "paidSupport": 15,
    "coreBreak": 5,
    "paidBreak": 8,
    "energyRecovery": 6,
    "paidCostPerSecond": 6
  },
  "support": {
    "coreDps": 35,
    "paidDps": 30,
    "effectiveHp": 950,
    "freeSupport": 10,
    "paidSupport": 70,
    "coreBreak": 3,
    "paidBreak": 3,
    "energyRecovery": 6,
    "paidCostPerSecond": 6
  },
  "hybrid": {
    "coreDps": 50,
    "paidDps": 55,
    "effectiveHp": 1150,
    "freeSupport": 5,
    "paidSupport": 30,
    "coreBreak": 5,
    "paidBreak": 5,
    "energyRecovery": 6,
    "paidCostPerSecond": 6
  }
};
const catalog=[
  {
    "id": "keeper_knot",
    "cost": 1,
    "element": "Water"
  },
  {
    "id": "ember_seal",
    "cost": 2,
    "element": "Fire"
  },
  {
    "id": "bulwark_shard",
    "cost": 2,
    "element": "Earth"
  },
  {
    "id": "tidal_lens",
    "cost": 3,
    "element": "Water"
  },
  {
    "id": "fracture_idol",
    "cost": 3,
    "element": "Force"
  },
  {
    "id": "stillpoint",
    "cost": 5,
    "element": null
  }
];
function run() {
 const rows=Object.entries(builds).map(([id,b])=>({id,normal:score(effective(b)),starved:score(effective({...b,energyRecovery:3})),metrics:effective(b)}));
 const counts=[6,8,12,36].map(c=>({capacity:c,legal:Array.from({length:2**catalog.length},(_,mask)=>catalog.filter((_,i)=>mask&(1<<i))).filter(a=>relicCost(a,c).legal).length,output:relicCost([],c).multiplier}));
 const asserts=[
  ["role score nonzero",rows.every(r=>r.normal>0)],
  ["starvation cannot inflate",rows.every(r=>r.starved<=r.normal)],
  ["irrelevant attribute not counted",score(effective({...builds.striker,unusedMATK:999999}))===rows[0].normal],
  ["duplicate relic illegal",!relicCost([catalog[0],catalog[0]],6).legal],
  ["element pair discount",relicCost([catalog[0],catalog[3]],6).total===3],
  ["overflow independent of discount",relicCost([catalog[0],catalog[3]],36).multiplier===1.8],
  ["two secrets illegal",!relicCost([catalog[5],{...catalog[5],id:"other"}],12).legal],
  ["hard capacity remains 12",relicCost([],36).usable===12],
  ["solo reference exact",score({damage:100,survival:1000,support:50,break:10})===1000]
 ];
 if(asserts.some(a=>!a[1]))throw Error(JSON.stringify(asserts));
 return {rows,counts,asserts,guildSmallFiveVsReference31_25:{linear:31.25/5,sqrt:Math.sqrt(31.25/5)}};
}
console.log(JSON.stringify(run(),null,2));
