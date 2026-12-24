// Planning and costing. No DOM here.
const SLOTS = ["b","l","d"];
const price = (s,id) => s.prices[id] ?? ING[id][2];
const allRecipes = s => RECIPES.concat(s.custom);
function eligible(s,slot){
  return allRecipes(s).filter(r => r.meals.includes(slot) && !s.offCuisines.includes(r.cuisine)
    && !Object.keys(r.ing).some(i=>s.exclude.includes(i)));
}
const findRecipe = (s,n) => allRecipes(s).find(r=>r.name===n);
function needs(s,plan){
  const t={};
  plan.forEach(day=>SLOTS.forEach(k=>{const r=day[k]&&findRecipe(s,day[k].name); if(!r)return;
    for(const[i,q] of Object.entries(r.ing)) t[i]=(t[i]||0)+q*s.people/2;}));
  return t;
}
function shopping(s,plan){
  return Object.entries(needs(s,plan)).filter(([i])=>!s.pantry.includes(i)).map(([i,q])=>{
    const step=ING[i][3], buy=+(Math.ceil(q/step-1e-9)*step).toFixed(2);
    return {id:i,name:ING[i][0],unit:ING[i][1],qty:buy,cost:buy*price(s,i)};
  }).sort((a,b)=>a.name.localeCompare(b.name));
}
const total = (s,plan) => shopping(s,plan).reduce((a,x)=>a+x.cost,0) + s.extras.reduce((a,x)=>a+x.cost,0);
function generate(s){
  const old=s.plan||[], plan=[], used={};
  for(let d=0;d<7;d++){
    const day={};
    SLOTS.forEach(k=>{
      if(old[d]?.[k]?.lock && findRecipe(s,old[d][k].name)){day[k]=old[d][k];}
      else{
        const c=eligible(s,k); if(!c.length){day[k]=null;return;}
        const low=Math.min(...c.map(r=>used[r.name]||0));
        const p=c.filter(r=>(used[r.name]||0)===low);
        day[k]={name:p[Math.floor(Math.random()*p.length)].name,lock:false};
      }
      used[day[k].name]=(used[day[k].name]||0)+1;
    });
    plan.push(day);
  }
  // Over budget: apply the single swap that saves the most (with a penalty for repeats) until it fits.
  for(let n=0;n<80 && total(s,plan)>s.budget;n++){
    const now=total(s,plan); let best=null;
    const count={}; plan.forEach(d=>SLOTS.forEach(k=>d[k]&&(count[d[k].name]=(count[d[k].name]||0)+1)));
    plan.forEach((day,d)=>SLOTS.forEach(k=>{
      const cur=day[k]; if(!cur||cur.lock)return;
      eligible(s,k).forEach(r=>{
        if(r.name===cur.name)return;
        day[k]={name:r.name,lock:false};
        const save=now-total(s,plan), score=save/(1+(count[r.name]||0));
        if(save>0&&(!best||score>best.score))best={d,k,name:r.name,score};
        day[k]=cur;
      });
    }));
    if(!best)break;
    plan[best.d][best.k]={name:best.name,lock:false};
  }
  return plan;
}
