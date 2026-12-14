// Presentation-only fixtures; run node progression-presentation.js
function check(){
 const checks=[]; const assert=(name,b)=>{if(!b)throw Error(name);checks.push(name)};
 const receipt={id:"draw-1",pool:"Skills",ticketDebit:3,results:[{id:"s1",rarity:"Normal"},{id:"s2",rarity:"Legendary"},{id:"s1",rarity:"Normal"}],after:{tickets:7,misses:1,focusDebt:false}};
 function present(r,mode){return {id:r.id,pool:r.pool,results:r.results.map(x=>({...x})),after:{...r.after},debit:r.ticketDebit,animation:mode==="Full"?"pool-reveal":mode==="Short"?"brief":"none"}}
 const full=present(receipt,"Full"),short=present(receipt,"Short"),skip=present(receipt,"Skip");
 const stable=x=>JSON.stringify([x.id,x.pool,x.results,x.after,x.debit]);
 assert("Reveal style cannot change settled outcome",stable(full)===stable(short)&&stable(full)===stable(skip));
 assert("Duplicates remain separate committed outcomes",skip.results.length===3&&skip.results.filter(x=>x.id==="s1").length===2);
 assert("Skip has complete actual guarantee state",skip.after.misses===1&&skip.after.focusDebt===false&&skip.after.tickets===7);
 assert("No assumed Mythic or Secret from earned standard draw",receipt.results.every(x=>["Normal","Rare","Legendary"].includes(x.rarity)));
 const group=events=>{const map=new Map();for(const e of events){const k=e.track+":"+e.entity;if(!map.has(k))map.set(k,{...e});else map.get(k).after=e.after}return [...map.values()]};
 const grouped=group([{track:"Character Level",entity:"save",before:19,after:20},{track:"Class Mastery",entity:"Warrior",before:4,after:5},{track:"Character Level",entity:"save",before:20,after:21},{track:"Class Mastery",entity:"Mage",before:1,after:2}]);
 assert("Group consecutive character level changes",grouped[0].before===19&&grouped[0].after===21);
 assert("Do not merge different mastery tracks",grouped.length===3&&grouped[1].entity==="Warrior"&&grouped[2].entity==="Mage");
 function available(s){return [s.level>=15?"Talent preview":null,s.level>=20?"Talent access":null,s.level>=21&&s.tp>0?"Talent spend":null,s.level>=40?"Second class":null,s.floor45?"Third class":null].filter(Boolean)}
 assert("Talent preview does not imply access",JSON.stringify(available({level:15,tp:0,floor45:false}))===JSON.stringify(["Talent preview"]));
 assert("Talent access does not imply spend",!available({level:20,tp:0,floor45:false}).includes("Talent spend"));
 assert("Third class requires actual eligible Floor 45 clear, not Prestige",!available({level:250,tp:10,prestige:9,floor45:false}).includes("Third class")&&available({level:250,tp:10,prestige:6,floor45:true}).includes("Third class"));
 const before={level:81,prestige:1,gearRank:12,mastery:8},after={...before,prestige:2};
 assert("Prestige example retains level, gear and mastery",before.level===after.level&&before.gearRank===after.gearRank&&before.mastery===after.mastery);
 const disciplines=["Warrior"],promoted=[...disciplines,"Berserker"];
 assert("Promotion example retains parent",promoted.includes("Warrior")&&promoted.includes("Berserker"));
 const comparison={draws:40,oneRevealSeconds:4,batches:4,batchRevealSeconds:4,individualSeconds:160,batchSeconds:16,avoidedSeconds:144};
 assert("Illustrative timing arithmetic",comparison.draws*comparison.oneRevealSeconds-comparison.batches*comparison.batchRevealSeconds===comparison.avoidedSeconds);
 return {checks:checks.length,passed:checks,comparison,limits:"Synthetic presentation fixtures and arithmetic, not acquisition RNG, entitlement validation, progression resolver, performance or user testing. Level anchors are working design fixtures, not new rules."};
}
console.log(JSON.stringify(check(),null,2));
