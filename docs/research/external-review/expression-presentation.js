// Synthetic appearance invariants. Run node expression-presentation.js
function test(){
 const assets={coat:{rig:"R6",owned:true,channels:{primary:"#8EAABB",trim:"#C5A063",warning:"#FF5555"},editable:["primary","trim"]},cape:{rig:"R6",owned:false,channels:{}},staffSkin:{rig:"R6",owned:true,family:"Staff",channels:{primary:"#EEEEEE"},editable:["primary"]}};
 const gameplay={weapon:"Sword",attack:125,hitbox:"sword-v1",cooldown:2,element:"Fire"};
 const initial={version:1,revision:2,outfit:"coat",colors:{primary:"#8EAABB",trim:"#C5A063"},weaponSkin:null};
 const clone=x=>JSON.parse(JSON.stringify(x));
 function resolve(d,g){
  const a=assets[d.outfit];if(!a?.owned||a.rig!=="R6")return {ok:false};
  const colors={...a.channels};
  for(const [k,v] of Object.entries(d.colors||{})){if(a.editable.includes(k)&&typeof v==="string"&&/^#[0-9a-f]{6}$/i.test(v))colors[k]=v.toUpperCase()}
  const skin=assets[d.weaponSkin];
  return {ok:true,colors,skin:skin?.owned&&skin.family===g.weapon?d.weaponSkin:null,gameplay:clone(g)};
 }
 const checks=[];const assert=(n,b)=>{if(!b)throw Error(n);checks.push(n)};
 const draft=clone(initial);draft.colors.primary="#658678";draft.colors.warning="#000000";
 const preview=resolve(draft,gameplay);
 assert("Independent draft does not mutate saved appearance",initial.colors.primary==="#8EAABB");
 assert("Primary tint retains independent trim",preview.colors.primary==="#658678"&&preview.colors.trim==="#C5A063");
 assert("Protected warning channel cannot be recolored",preview.colors.warning==="#FF5555");
 assert("Appearance resolution preserves supplied combat state",JSON.stringify(preview.gameplay)===JSON.stringify(gameplay));
 assert("Unowned outfit cannot resolve",!resolve({...draft,outfit:"cape"},gameplay).ok);
 const incompatible={...draft,weaponSkin:"staffSkin"};
 assert("Incompatible skin falls back without deleting selection",resolve(incompatible,gameplay).skin===null&&incompatible.weaponSkin==="staffSkin");
 assert("Compatible skin returns when weapon family changes",resolve(incompatible,{...gameplay,weapon:"Staff"}).skin==="staffSkin");
 assert("Old save missing colors uses asset defaults",resolve({...initial,colors:undefined},gameplay).colors.primary==="#8EAABB");
 assert("Malformed color falls back safely",resolve({...initial,colors:{trim:"not-color"}},gameplay).colors.trim==="#C5A063");
 function commit(saved,draft,expected){if(saved.revision!==expected||!resolve(draft,gameplay).ok)return {ok:false,saved};return {ok:true,saved:{...clone(draft),revision:saved.revision+1}}}
 const committed=commit(initial,draft,2);
 assert("Stale preview cannot overwrite newer appearance",!commit(committed.saved,initial,2).ok);
 assert("Successful save changes appearance revision only in fixture",committed.ok&&committed.saved.revision===3&&initial.revision===2);
 const profile={outfit:clone(initial),title:"",publicFields:["portrait"]};draft.colors.trim="#000000";
 assert("Saved portrait snapshot does not follow draft changes",profile.outfit.colors.trim==="#C5A063");
 return {passed:checks.length,checks,limits:"Toy pure resolver with fabricated asset/ownership data. Not Roblox implementation, real entitlement verification, security audit, attachment/clipping, performance, persistence or human test."};
}
console.log(JSON.stringify(test(),null,2));
