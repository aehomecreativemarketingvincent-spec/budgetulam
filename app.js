const KEY="budgetUlam.v1"; // same key as V1 so saved data carries over
const DEF={v:2,people:2,budget:2000,offCuisines:[],exclude:[],pantry:[],prices:{},custom:[],extras:[],checked:[],plan:null,
 expenses:[],history:{},favorites:[],photos:{}};
// Cleans saved or imported data so a bad file cannot crash the app or inject HTML.
function clean(s){
 const n=v=>Number.isFinite(+v)?Math.max(0,+v):0, a=v=>Array.isArray(v)?v:[], o=v=>v&&typeof v==="object"&&!Array.isArray(v)?v:{};
 const txt=v=>String(v??""), map=(v,f)=>Object.fromEntries(Object.entries(o(v)).map(([k,x])=>[k,f(x)]));
 for(const k of ["offCuisines","exclude","pantry","checked","favorites"])s[k]=a(s[k]).map(txt);
 s.people=Math.max(1,n(s.people)); s.budget=n(s.budget);
 s.prices=map(s.prices,n); s.photos=o(s.photos);
 s.history=map(s.history,h=>a(h).map(x=>({d:txt(x?.d).replace(/[<>&"]/g,""),p:n(x?.p)})));
 s.custom=a(s.custom).filter(r=>r&&r.name).map(r=>({name:txt(r.name),cuisine:txt(r.cuisine||"My Recipes"),meals:a(r.meals),steps:a(r.steps).map(txt),min:n(r.min)||30,
  ing:Object.fromEntries(Object.entries(o(r.ing)).filter(([i])=>Object.hasOwn(ING,i)).map(([i,q])=>[i,n(q)]))}));
 s.extras=a(s.extras).filter(Boolean).map(x=>({name:txt(x.name),cost:n(x.cost)}));
 s.expenses=a(s.expenses).filter(Boolean).map(x=>({date:txt(x.date).replace(/[^0-9-]/g,""),label:txt(x.label),amount:n(x.amount)}));
 s.plan=Array.isArray(s.plan)&&s.plan.length===7?s.plan.map(d=>Object.fromEntries(SLOTS.map(k=>[k,d?.[k]?.name?{name:txt(d[k].name),lock:!!d[k].lock}:null]))):null;
 return s;
}
function migrate(d){
 const s={...structuredClone(DEF),...d};
 if(d.v!==2){
  const nm=n=>RENAMED[n]||n, cu=c=>c==="Pinoy"?"Filipino":c;
  if(s.plan)s.plan.forEach(day=>SLOTS.forEach(k=>day[k]&&(day[k].name=nm(day[k].name))));
  s.offCuisines=s.offCuisines.map(cu); s.custom.forEach(r=>r.cuisine=cu(r.cuisine==="Akin"?"My Recipes":r.cuisine)); s.v=2;
 }
 return clean(s);
}
let S=structuredClone(DEF);
try{const raw=localStorage.getItem(KEY); if(raw){const d=JSON.parse(raw); if(d.v!==2)localStorage.setItem(KEY+".before-v2",raw); S=migrate(d)}}catch(e){try{const raw=localStorage.getItem(KEY); if(raw)localStorage.setItem(KEY+".broken",raw)}catch(_){}}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));return true}catch(e){alert("Could not save. Browser storage may be full; try removing a few photos.");return false}};

const $=id=>document.getElementById(id);
const DAYS=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"], MEAL={b:"Breakfast",l:"Lunch",d:"Dinner"};
const PAGES=[["dash","Dashboard","home"],["plan","Meal Planner","cal"],["budget","Budget Tracker","wallet"],["recipes","Recipes","book"],["list","Grocery List","cart"],["prices","Price Monitor","tag"],["calc","Cost Calculator","calc"],["pantry","Pantry","box"],["favs","Favorites","heart"],["settings","Settings","gear"]];
const CATS={"Meat and Seafood":"pork bagnet chicken beef ground longganisa tocino hotdog oxtail liverspread pigblood tapa cornedbeef porksausage tripe tuna sardines tuyo daing bangus tilapia galunggong shrimp","Vegetables and Fruit":"banana calamansi radish bellpepper sayote camote chili lemongrass onion garlic tomato ginger eggplant ampalaya squash okra sitaw kangkong pechay malunggay saluyot cabbage carrot potato papaya beansprout cucumber bamboo mushroom","Dairy, Eggs and Bread":"egg pandesal bread milk cheese tofu","Condiments":"soy vinegar oil fishsauce bagoong oyster tamarind curry gochujang miso mayo tomsauce"};
const catOf=i=>Object.keys(CATS).find(c=>CATS[c].split(" ").includes(i))||"Pantry Staples";
const ingSorted=()=>Object.keys(ING).sort((a,b)=>ING[a][0].localeCompare(ING[b][0]));
const cuisines=()=>[...new Set(allRecipes(S).map(r=>r.cuisine))].sort();
const usable=r=>!Object.keys(r.ing).some(i=>S.exclude.includes(i));
// Value of ingredients actually used (not rounded up to pack sizes).
const useCost=(ing,factor=1)=>Object.entries(ing).reduce((a,[i,q])=>a+(ING[i]?q*factor*price(S,i):0),0);
const perServing=r=>useCost(r.ing)/2;

const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const monday=d=>{const x=new Date(d);x.setHours(12,0,0,0);x.setDate(x.getDate()-(x.getDay()+6)%7);return x};
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const short=d=>d.toLocaleDateString("en-PH",{month:"short",day:"numeric"});
const today=()=>(new Date().getDay()+6)%7;
const spentIn=start=>{const a=iso(start),b=iso(addDays(start,6));return S.expenses.filter(e=>e.date>=a&&e.date<=b).reduce((t,e)=>t+e.amount,0)};

let page="dash", recipe=null, step=null, planView="week", day=today(), q="", fCui="", fMeal="", fCat="", fMax="", fTime="", serv=0, draft={}, calc={rows:[{i:"rice",q:.25}],servings:2};

const photo=r=>{const p=S.photos[r.name];return p&&p.startsWith("data:image/")?`<img class="photo" src="${esc(p)}" alt="${esc(r.name)}">`:`<div class="photo ph"><span>${esc(r.name)}</span></div>`};
const fav=r=>btn("fav",r.name,icon("heart"),"round "+(S.favorites.includes(r.name)?"on":""),`aria-label="Favorite" aria-pressed="${S.favorites.includes(r.name)}"`);
const recipeCard=r=>`<article class="rcard">${photo(r)}<div class="rbody"><h3>${esc(r.name)}</h3><p class="muted">${esc(r.cuisine)} · ${r.min} min · about ${peso(perServing(r))}/serving</p><div class="row">${btn("open",r.name,"View recipe","line grow")}${fav(r)}</div></div></article>`;
const grid=(list,none)=>list.length?`<div class="grid">${list.map(recipeCard).join("")}</div>`:card(empty(none));

function mealRow(d,k,full=true){
 const m=S.plan[d][k], r=m&&findRecipe(S,m.name);
 if(!r)return `<div class="meal"><span class="tag">${MEAL[k]}</span><span class="muted">No recipe matches your filters</span></div>`;
 return `<div class="meal"><span class="tag">${MEAL[k]}</span><button type="button" class="link" data-a="open" data-v="${esc(r.name)}">${esc(r.name)}</button>${full?`<div class="row">${btn("swap",d+k,"Swap","small line")}${btn("lock",d+k,m.lock?"Locked":"Lock","small "+(m.lock?"":"line"))}</div>`:""}</div>`;
}
const genBtn=t=>btn("gen","",t);

const V={
 dash(){
  const cost=S.plan?total(S,S.plan):0, start=monday(new Date()), spent=spentIn(start), items=S.plan?shopping(S,S.plan):[];
  const done=items.filter(x=>S.checked.includes(x.id)).length;
  const picks=allRecipes(S).filter(r=>usable(r)&&!S.offCuisines.includes(r.cuisine)).sort((a,b)=>perServing(a)-perServing(b)).slice(0,4);
  return `<section class="hero"><div><p class="eyebrow">Week of ${short(start)}</p><h2>${S.plan?(cost>S.budget?"Your plan is "+peso(cost-S.budget)+" over budget":"Your week is planned within budget"):"Plan a week of meals on your budget"}</h2>
   <p>${S.plan?"Estimated grocery cost "+peso(cost)+" of "+peso(S.budget)+".":"Set a budget, then generate meals and a costed grocery list."}</p>${S.plan?btn("nav","plan","Open meal planner","light"):genBtn("Generate my plan")}</div></section>
  <div class="stats">${stat("Weekly budget",peso(S.budget),S.people+" people")}${stat("Planned groceries",peso(cost),"Estimate")}${stat("Spent this week",peso(spent),"From your expense log")}${stat("Remaining",peso(S.budget-spent),"Budget less spending",spent>S.budget?"bad":"good")}</div>
 <div class="two">${card(`${bar(spent,S.budget)}<p class="muted">${S.budget?Math.round(spent/S.budget*100):0}% of this week's budget spent</p>`,"Spending progress",btn("nav","budget","Add expense","small line"))}
  ${card(S.plan?`${bar(done,items.length||1)}<p class="muted">${done} of ${items.length} items purchased</p>`:empty("No grocery list yet."),"Grocery activity",btn("nav","list","Open list","small line"))}</div>
  ${card(S.plan?SLOTS.map(k=>mealRow(today(),k,false)).join(""):empty("No meals planned yet."),"Today's meals",btn("nav","plan","This week","small line"))}
  <div class="head"><h2>Affordable picks</h2>${btn("nav","recipes","All recipes","small line")}</div>${grid(picks,"No recipes match your filters.")}
  ${card(`<div class="row">${btn("nav","calc","Cost calculator","line")}${btn("nav","prices","Update prices","line")}${btn("nav","pantry","Check my pantry","line")}</div>`,"Quick actions")}`;
 },
 plan(){
  if(!S.plan)return card(empty("You have no plan yet.",genBtn("Generate my plan")));
  const start=monday(new Date()), cost=total(S,S.plan);
  const dayCard=d=>card(SLOTS.map(k=>mealRow(d,k)).join(""),`${DAYS[d]} <small>${short(addDays(start,d))}</small>`,"",d===today()?"today":"");
  return `<div class="row between"><div class="row">${btn("view","week","Week","small "+(planView==="week"?"":"line"))}${btn("view","day","Day","small "+(planView==="day"?"":"line"))}</div>${genBtn("New plan (keeps locked meals)")}</div>
  <p class="${cost>S.budget?"warn":"muted"}">Estimated groceries: ${peso(cost)} of ${peso(S.budget)}</p>`+
  (planView==="week"?`<div class="week">${DAYS.map((_,d)=>dayCard(d)).join("")}</div>`:chips(DAYS.map((n,d)=>[d,n.slice(0,3)]),"day",v=>+v===day)+dayCard(day));
 },
 budget(){
  const start=monday(new Date()), spent=spentIn(start), items=S.plan?shopping(S,S.plan):[], by={};
  items.forEach(x=>by[catOf(x.id)]=(by[catOf(x.id)]||0)+x.cost);
  const list=[...S.expenses].map((e,i)=>({...e,i})).sort((a,b)=>b.date.localeCompare(a.date));
  return `<div class="stats">${stat("Weekly budget",peso(S.budget))}${stat("Spent this week",peso(spent))}${stat("Remaining",peso(S.budget-spent),"",spent>S.budget?"bad":"good")}</div>
  ${card(bar(spent,S.budget),"Budget progress",btn("nav","settings","Change budget","small line"))}
  ${card(`<div class="form">${field("Date",`<input type="date" id="ed" value="${iso(new Date())}">`)}${field("Description",`<input id="el" placeholder="Public market">`)}${field("Amount (₱)",`<input type="number" id="ea" min="0" step="any">`)}${btn("addexp","","Add expense")}</div>`,"Log an expense")}
  <div class="two">${card(columns([5,4,3,2,1,0].map(n=>{const s=addDays(start,-7*n);return [short(s),spentIn(s)]})),"Spending, last 6 weeks")}
  ${card(Object.keys(by).length?Object.entries(by).sort((a,b)=>b[1]-a[1]).map(([c,v])=>`<div class="line-item"><span>${c}</span><b>${peso(v)}</b></div>${bar(v,Math.max(...Object.values(by)))}`).join(""):empty("Generate a plan to see this."),"Planned groceries by category")}</div>
  ${card(list.length?list.map(e=>`<div class="line-item"><span>${esc(e.label)}<br><small class="muted">${esc(e.date)}</small></span><b>${peso(e.amount)}</b>${btn("delexp",e.i,"Remove","small danger")}</div>`).join(""):empty("No expenses logged yet."),"Expense history")}`;
 },
 recipes(){
  const t=q.toLowerCase();
  const all=catalogItems(), list=all.filter(x=>{const r=x.r;
   return (!t||(x.name+" "+(r?(r.orig||"")+" "+Object.keys(r.ing).map(i=>ING[i]?.[0]).join(" "):"")).toLowerCase().includes(t))
    &&(!fMeal||x.meals.includes(fMeal))&&(!fCat||x.cats.includes(fCat))&&(!fCui||r?.cuisine===fCui)
    &&(!fMax||(r&&perServing(r)<=+fMax))&&(!fTime||(r&&r.min<=+fTime))});
  const have=list.filter(x=>x.r), soon=list.filter(x=>!x.r);
  const sel=(id,label,opts,v)=>field(label,`<select data-f="${id}">${opts.map(([k,n])=>`<option value="${esc(k)}" ${k===v?"selected":""}>${esc(n)}</option>`).join("")}</select>`);
  return `${chips([["","All meals"],["b","Breakfast"],["l","Lunch"],["d","Dinner"],["m","Merienda"]],"fmeal",v=>v===fMeal)}
  <div class="form">${sel("cat","Food category",[["","All categories"],...Object.entries(CAT)],fCat)}${sel("cui","Cuisine",[["","All cuisines"],...cuisines().map(c=>[c,c])],fCui)}
  ${sel("max","Budget per serving",[["","Any price"],["30","Up to ₱30"],["50","Up to ₱50"],["80","Up to ₱80"],["120","Up to ₱120"]],fMax)}${sel("time","Total time",[["","Any time"],["20","Up to 20 min"],["45","Up to 45 min"],["90","Up to 90 min"]],fTime)}</div>
  <p class="muted">${list.length} dishes${q?` matching "${esc(q)}"`:""}: ${have.length} with recipes, ${soon.length} coming soon. Prices are estimates. Recipes are not yet kitchen-tested.</p>
  ${have.length?`<div class="grid">${have.map(x=>recipeCard(x.r)).join("")}</div>`:""}
  ${soon.length?card(`<div class="soon">${soon.map(x=>`<div><b>${esc(x.name)}</b><small>Recipe coming soon</small></div>`).join("")}</div>`,"Coming soon"):""}
  ${list.length?"":card(empty("Nothing found. Try other filters."))}
  <details class="card" ${Object.keys(draft).length?"open":""}><summary>Add your own recipe</summary><div class="form">${field("Name",`<input id="rn">`)}${field("Cuisine",`<input id="rc" placeholder="Filipino">`)}</div>
  <div class="row">${SLOTS.map(k=>`<label><input type="checkbox" class="rm" value="${k}" checked> ${MEAL[k]}</label>`).join("")}</div>
  <div class="form">${field("Ingredient (for 2 servings)",`<select id="ri">${ingSorted().map(i=>`<option value="${i}">${ING[i][0]} (${ING[i][1]})</option>`).join("")}</select>`)}${field("Quantity",`<input id="rq" type="number" step="any" min="0">`)}${btn("adding","","Add ingredient","line")}</div>
  <p class="muted" id="rl">${draftText()}</p>${field("Instructions, one step per line",`<textarea id="rs" rows="5"></textarea>`)}${btn("saver","","Save recipe")}</details>`;
 },
 list(){
  const items=S.plan?shopping(S,S.plan):[];
  const line=(key,label,cost,extra="")=>`<div class="line-item ${S.checked.includes(key)?"done":""}"><label><input type="checkbox" data-a="check" data-v="${esc(key)}" ${S.checked.includes(key)?"checked":""}> <span>${label}</span></label><b>${peso(cost)}</b>${extra}</div>`;
  const groups={}; items.forEach(x=>(groups[catOf(x.id)]??=[]).push(x));
  return `<div class="stats">${stat("Estimated total",peso(S.plan?total(S,S.plan):S.extras.reduce((a,x)=>a+x.cost,0)))}${stat("Purchased",items.filter(x=>S.checked.includes(x.id)).length+S.extras.filter(x=>S.checked.includes("x:"+x.name)).length,"of "+(items.length+S.extras.length)+" items")}</div>
  <div class="row">${btn("copy","","Copy list","line")}${btn("uncheck","","Reset checkmarks","line")}</div>
  ${items.length?Object.entries(groups).map(([c,x])=>card(x.map(i=>line(i.id,`${esc(i.name)} <small class="muted">${i.qty} ${i.unit} at ${peso(price(S,i.id))}</small>`,i.cost)).join(""),c)).join(""):card(empty("Generate a plan to build your list.",genBtn("Generate my plan")))}
  ${card(S.extras.map((x,i)=>line("x:"+x.name,esc(x.name),x.cost,btn("delx",i,"Remove","small danger"))).join("")+`<div class="form">${field("Item",`<input id="xn">`)}${field("Price (₱)",`<input id="xc" type="number" min="0" step="any">`)}${btn("addx","","Add item")}</div>`,"Other items")}`;
 },
 prices(){
  const t=q.toLowerCase();
  return `<p class="muted">Starting prices are samples, not verified market prices. Enter your own. History is recorded each time you change a price.</p>
  ${card(ingSorted().filter(i=>ING[i][0].toLowerCase().includes(t)).map(i=>{const h=S.history[i]||[],p=price(S,i),prev=h.length>1?h[h.length-2].p:null,ch=prev?(p-prev)/prev*100:0;
   return `<div class="price"><div class="grow"><b>${ING[i][0]}</b><br><small class="muted">per ${ING[i][1]} · sample ${peso(ING[i][2])}</small></div>${spark(h.map(x=>x.p))}<span class="delta ${ch>0?"up":ch<0?"down":""}">${ch?(ch>0?"+":"")+ch.toFixed(1)+"%":""}</span><input type="number" min="0" step="any" data-price="${i}" value="${p}" aria-label="Price of ${ING[i][0]}">
   ${h.length>1?`<details><summary>History</summary>${[...h].reverse().map(x=>`<div class="muted">${esc(x.d)}: ₱${+x.p}</div>`).join("")}</details>`:""}</div>`}).join("")||empty("No ingredient matches your search."))}`;
 },
 calc(){
  const tot=calc.rows.reduce((a,r)=>a+r.q*price(S,r.i),0), n=Math.max(1,calc.servings);
  return `<div class="stats">${stat("Total cost",peso(tot),"Estimate")}${stat("Servings",n)}${stat("Cost per serving","₱"+(tot/n).toFixed(2))}</div>
  ${card(`<div class="form">${field("Start from a recipe",`<select id="cr"><option value="">Choose a recipe</option>${allRecipes(S).map(r=>`<option>${esc(r.name)}</option>`).join("")}</select>`)}${field("Servings",`<input type="number" id="cs" min="1" value="${n}">`)}</div>
  ${calc.rows.map((r,x)=>`<div class="line-item calc"><select data-ci="${x}" aria-label="Ingredient">${ingSorted().map(i=>`<option value="${i}" ${i===r.i?"selected":""}>${ING[i][0]}</option>`).join("")}</select><span><input type="number" min="0" step="any" data-cq="${x}" value="${r.q}" aria-label="Quantity"> ${ING[r.i][1]}</span><b>₱${(r.q*price(S,r.i)).toFixed(2)}</b>${btn("cdel",x,"Remove","small danger")}</div>`).join("")}
  ${btn("cadd","","Add ingredient","line")}<p class="muted">Counts only the amount used. The grocery list rounds up to the amount you can buy, so it can be higher.</p>`,"Ingredients")}`;
 },
 pantry(){
  const have=S.pantry, found=allRecipes(S).filter(usable).map(r=>{const k=Object.keys(r.ing);return {r,miss:k.filter(i=>!have.includes(i)),hit:k.filter(i=>have.includes(i)).length/k.length}}).filter(x=>x.hit>0).sort((a,b)=>b.hit-a.hit).slice(0,8);
  return `<p class="muted">Select what you already have. These are left out of your grocery list.</p>${card(chips(ingSorted().map(i=>[i,ING[i][0]]),"pantry",v=>have.includes(v)))}
  ${card(found.length?found.map(x=>`<div class="line-item"><span><button type="button" class="link" data-a="open" data-v="${esc(x.r.name)}">${esc(x.r.name)}</button><br><small class="muted">${x.miss.length?"Missing: "+x.miss.map(i=>ING[i][0]).join(", "):"You have everything"}</small></span></div>`).join(""):empty("Select ingredients to see suggestions."),"What you can cook")}`;
 },
 favs(){return grid(allRecipes(S).filter(r=>S.favorites.includes(r.name)),"No favorites yet. Tap the heart on any recipe.")},
 settings(){
  return card(`<div class="form">${field("People eating",`<input type="number" min="1" data-set="people" value="${+S.people}">`)}${field("Weekly budget (₱)",`<input type="number" min="0" data-set="budget" value="${+S.budget}">`)}</div>`,"Household")+
  card(chips(cuisines().map(c=>[c,c]),"cui",v=>!S.offCuisines.includes(v)),"Cuisines to include")+
  card(chips(ingSorted().map(i=>[i,ING[i][0]]),"ex",v=>S.exclude.includes(v)),"Ingredients to avoid")+
  card(`<div class="row">${btn("export","","Export backup","line")}<label class="btn line">Import backup<input type="file" id="imp" accept=".json" hidden></label></div>`,"Backup");
 }
};
const CAT={F:"Filipino Specialties",I:"Ilocano Dishes",V:"Vegetable Dishes",E:"Meat Dishes",S:"Seafood",P:"Soups",R:"Desserts"};
const MEATS="pork bagnet chicken beef ground longganisa tocino hotdog tapa cornedbeef porksausage tripe oxtail liverspread pigblood".split(" "), SEA="bangus tilapia galunggong shrimp tuna sardines tuyo daing".split(" ");
function catalogItems(){
 const used=new Set(), make=(name,tags,r)=>{
  const cats=[...tags].filter(c=>CAT[c]), meals=[...tags].filter(c=>"BLDM".includes(c)).map(c=>c.toLowerCase());
  if(r){const k=Object.keys(r.ing); if(k.some(i=>MEATS.includes(i)))cats.push("E"); if(k.some(i=>SEA.includes(i)))cats.push("S"); if(r.cuisine==="Ilocano")cats.push("I"); meals.push(...r.meals)}
  return {name,r,cats,meals}};
 const list=CATALOG.map(c=>{const r=findRecipe(S,c.name)||findRecipe(S,ALIAS[c.name]); if(r){if(used.has(r.name))return null; used.add(r.name)} return make(r?r.name:c.name,c.tags,r)}).filter(Boolean);
 return list.concat(allRecipes(S).filter(r=>!used.has(r.name)).map(r=>make(r.name,"",r)));
}
const amount=(q,u)=>u==="kg"?(q<1?+(q*1000).toFixed(q<.01?1:0)+" g":+q.toFixed(2)+" kg"):u==="L"?(q<1?Math.round(q*1000)+" mL":+q.toFixed(2)+" L"):+q.toFixed(2)+" "+u;
const dietTags=r=>{const k=Object.keys(r.ing), t=[];
 if(!k.some(i=>MEATS.includes(i)||SEA.includes(i)||["fishsauce","bagoong","oyster","tamarind","miso","gochujang","curry"].includes(i)))t.push("No meat or fish");
 if(k.includes("egg"))t.push("Contains egg"); if(k.some(i=>["milk","cheese","butter"].includes(i)))t.push("Contains dairy"); if(k.includes("peanutbutter"))t.push("Contains peanuts"); return t};
function draftText(){return Object.entries(draft).map(([i,n])=>`${n} ${ING[i][1]} ${ING[i][0]}`).join(", ")}
function recipeView(){
 const r=findRecipe(S,recipe); if(!r){recipe=null;return V[page]()}
 if(step!==null)return `${btn("stop","","Exit cooking mode","line")}${card(`<p class="eyebrow">Step ${step+1} of ${r.steps.length}</p><p class="big">${esc(r.steps[step])}</p>${bar(step+1,r.steps.length)}<div class="row">${btn("prev","","Previous","line")}${step<r.steps.length-1?btn("next","","Next"):btn("stop","","Finish")}</div>`,esc(r.name))}`;
 const yld=serv||(r.baked?r.yld:S.people), f=yld/2;
 const cost=useCost(r.ing,f), full=!!r.steps&&!!r.desc;
 return `${btn("back","","Back","line")}<div class="detail">${photo(r)}<div><p class="eyebrow">${full?esc(r.orig):"Quick recipe"}</p><h2>${esc(r.name)}</h2>
 <p>${full?esc(r.desc):""}</p><p class="muted">${esc(r.cuisine)} · ${r.meals.map(k=>MEAL[k]||"Merienda").join(", ")}${full?" · "+r.level:""}</p>
 ${chips(dietTags(r).map(t=>[t,t]),"none",()=>false)}
 <div class="stats">${r.timeText?stat("Time",esc(r.timeText)):full?stat("Prep time",r.prep+" min")+stat("Cooking time",r.cook+" min"):stat("Total time",r.min+" min")}${stat("Total recipe cost",peso(cost),"Estimate")}${stat("Cost per serving","₱"+(cost/yld).toFixed(2),"Estimate")}</div>
 ${field("Servings",`<input type="number" id="serv" min="1" value="${yld}">`)}
 <div class="row">${btn("start","","Start cooking")}${fav(r)}<label class="btn line">Add photo<input type="file" id="pic" accept="image/*" hidden></label>${S.photos[r.name]?btn("delpic",r.name,"Remove photo","line"):""}${S.custom.includes(r)?btn("delr",r.name,"Delete recipe","danger"):""}</div></div></div>
 <p class="muted">Recipe ID: ${esc(recipeId(r))}. Not yet kitchen-tested. Prices are estimates. Cooking times do not change with the number of servings.</p>
 ${r.list?card(`<ul>${r.list.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><p class="muted">Cookbook estimate: ${esc(r.pdfCost)}</p>`,"Cookbook ingredients (2 servings)"):""}
 <div class="two">${card(Object.entries(r.ing).map(([i,n])=>`<div class="line-item"><span>${amount(n*f,ING[i][1])} ${ING[i][0]}<br><small class="muted">₱${+price(S,i)} per ${ING[i][1]}${PACK[i]?" · "+PACK[i]:""}</small></span><b>₱${(n*f*price(S,i)).toFixed(2)}</b></div>`).join(""),"Ingredients",btn("nav","prices","Update prices","small line"))}
 ${card(`<ol>${r.steps.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>${r.tip?`<h3>Cook's tip</h3><p>${esc(r.tip)}</p>`:""}${r.store?`<h3>Storage</h3><p>${esc(r.store)}</p>`:""}`,"Instructions")}</div>`;
}
const recipeId=r=>S.custom.includes(r)?"MY-"+(S.custom.indexOf(r)+1):"NE-"+String(RECIPES.indexOf(r)+1).padStart(3,"0");
let more=false;
function render(){
 const navBtn=([k,t,i])=>btn("nav",k,icon(i)+`<span>${t}</span>`,"nav "+(k===page?"on":""),k===page?'aria-current="page"':"");
 $("side").innerHTML=PAGES.map(navBtn).join("");
 const main=["dash","plan","recipes","list"];
 $("tabs").innerHTML=PAGES.filter(p=>main.includes(p[0])).map(([k,t,i])=>navBtn([k,t.replace("Meal ","").replace(" List",""),i])).join("")+btn("more","",icon("more")+"<span>More</span>","nav "+(more||!main.includes(page)?"on":""));
 $("sheet").hidden=!more; $("sheet").innerHTML=PAGES.filter(p=>!main.includes(p[0])).map(navBtn).join("");
 $("title").textContent=recipe?"Recipe":PAGES.find(p=>p[0]===page)[1];
 $("view").innerHTML=recipe?recipeView():V[page]();
}
const go=p=>{page=p;recipe=null;step=null;more=false;draft={};render();scrollTo(0,0)};
const toggle=(a,v)=>a.includes(v)?a.splice(a.indexOf(v),1):a.push(v);
const num=id=>Math.max(0,+$(id).value||0);

document.addEventListener("click",e=>{
 const el=e.target.closest("[data-a]"); if(!el)return;
 const a=el.dataset.a, v=el.dataset.v;
 if(a==="nav"){q="";$("q").value="";return go(v)}
 if(a==="more"){more=!more;return render()}
 if(a==="open"){recipe=v;step=null;serv=0;render();return scrollTo(0,0)}
 if(a==="back"){recipe=null;return render()}
 if(a==="adding"){const n=num("rq"); if(n){draft[$("ri").value]=n;$("rl").textContent=draftText()} return}
 if(a==="saver"){
  const name=$("rn").value.trim(), steps=$("rs").value.split("\n").map(x=>x.trim()).filter(Boolean), meals=[...document.querySelectorAll(".rm:checked")].map(x=>x.value);
  if(!name||!steps.length||!meals.length||!Object.keys(draft).length)return alert("Please enter a name, meal type, ingredients and instructions.");
  if(findRecipe(S,name))return alert("A recipe with that name already exists.");
  S.custom.push({name,meals,cuisine:$("rc").value.trim()||"My Recipes",ing:draft,steps,min:30}); draft={};
 }
 if(a==="copy"){const t=(S.plan?shopping(S,S.plan).map(x=>`${x.name} - ${x.qty} ${x.unit}`):[]).concat(S.extras.map(x=>x.name)).join("\n");
  navigator.clipboard?.writeText(t).then(()=>alert("Copied."),()=>alert("Could not copy.")); return}
 if(a==="export"){const l=document.createElement("a");l.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:"application/json"}));l.download="neateat-backup.json";l.click();return}
 if(a==="gen"){S.plan=generate(S);S.checked=[]}
 if(a==="view")planView=v;
 if(a==="day")day=+v;
 if(a==="lock"){const m=S.plan[+v[0]][v[1]];m.lock=!m.lock}
 if(a==="swap"){const d=+v[0],k=v[1],m=S.plan[d][k],c=eligible(S,k).filter(r=>r.name!==m.name); if(c.length)S.plan[d][k]={name:c[Math.floor(Math.random()*c.length)].name,lock:false}}
 if(a==="fav")toggle(S.favorites,v);
 if(a==="start")step=0;
 if(a==="stop")step=null;
 if(a==="prev")step=Math.max(0,step-1);
 if(a==="next")step++;
 if(a==="fmeal")fMeal=v;
 if(a==="fcui")fCui=v;
 if(a==="check")toggle(S.checked,v);
 if(a==="pantry")toggle(S.pantry,v);
 if(a==="cui")toggle(S.offCuisines,v);
 if(a==="ex")toggle(S.exclude,v);
 if(a==="uncheck")S.checked=[];
 if(a==="addx"){const n=$("xn").value.trim(); if(!n)return; S.extras.push({name:n,cost:num("xc")})}
 if(a==="delx")S.extras.splice(+v,1);
 if(a==="addexp"){const amount=num("ea"),date=$("ed").value; if(!amount||!date)return alert("Please enter a date and an amount."); S.expenses.push({date,label:$("el").value.trim()||"Groceries",amount})}
 if(a==="delexp"){if(!confirm("Remove this expense?"))return; S.expenses.splice(+v,1)}
 if(a==="cadd")calc.rows.push({i:"rice",q:0});
 if(a==="cdel")calc.rows.splice(+v,1);
 if(a==="delpic")delete S.photos[v];
 if(a==="delr"){if(!confirm("Delete this recipe?"))return; S.custom=S.custom.filter(r=>r.name!==v); S.favorites=S.favorites.filter(n=>n!==v); delete S.photos[v]; recipe=null}
 save();render();
});
document.addEventListener("change",e=>{
 const el=e.target, d=el.dataset;
 if(d.price){const i=d.price,old=price(S,i),p=Math.max(0,+el.value||0); if(p===old)return;
  const h=S.history[i]??=[{d:"Before first change",p:old}]; h.push({d:iso(new Date()),p}); S.prices[i]=p}
 else if(d.f){if(d.f==="cat")fCat=el.value;if(d.f==="cui")fCui=el.value;if(d.f==="max")fMax=el.value;if(d.f==="time")fTime=el.value}
 else if(el.id==="serv")serv=Math.max(1,Math.round(+el.value)||1);
 else if(d.set)S[d.set]=Math.max(d.set==="people"?1:0,+el.value||0);
 else if(d.ci!==undefined)calc.rows[+d.ci].i=el.value;
 else if(d.cq!==undefined)calc.rows[+d.cq].q=Math.max(0,+el.value||0);
 else if(el.id==="cs")calc.servings=Math.max(1,+el.value||1);
 else if(el.id==="cr"){const r=findRecipe(S,el.value); if(!r)return; calc={servings:S.people,rows:Object.entries(r.ing).map(([i,n])=>({i,q:+(n*S.people/2).toFixed(2)}))}}
 else if(el.id==="imp"){el.files[0]?.text().then(t=>{try{const x=JSON.parse(t); if(!Array.isArray(x.custom))throw 0; const next=migrate(x); if(!confirm("Replace your current data with this backup?"))return; S=next; save(); render()}catch(err){alert("That is not a valid backup file.")}});return}
 else if(el.id==="pic"){const f=el.files[0]; if(!f)return; const name=recipe, img=new Image(), url=URL.createObjectURL(f);
  img.onload=()=>{const c=document.createElement("canvas"),k=Math.min(1,640/img.width);c.width=img.width*k;c.height=img.height*k;c.getContext("2d").drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);
   S.photos[name]=c.toDataURL("image/jpeg",.75); if(!save())delete S.photos[name]; render()};
  img.onerror=()=>alert("Could not read that image."); img.src=url; return}
 else return;
 save();render();
});
$("searchform").addEventListener("submit",e=>{e.preventDefault();q=$("q").value.trim();go(page==="prices"?"prices":"recipes")});
render();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("sw.js");
