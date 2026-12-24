const KEY="budgetUlam.v1";
const DEF={people:2,budget:2000,offCuisines:[],exclude:[],pantry:[],prices:{},custom:[],extras:[],checked:[],plan:null};
let S=structuredClone(DEF);
try{S={...S,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch(e){}
let tab="plan", cooking=null;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){alert("Hindi ma-save sa browser na ito.")}};
const esc=x=>String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const peso=n=>"₱"+Math.round(n).toLocaleString();
const view=document.getElementById("view");
const DAYS=["Lunes","Martes","Miyerkules","Huwebes","Biyernes","Sabado","Linggo"], MEAL={b:"Almusal",l:"Tanghalian",d:"Hapunan"};
const TABS={plan:"Plan",list:"Bilihin",ref:"Nasa Ref",recipes:"Recipes",prices:"Presyo",set:"Settings"};
const btn=(a,v,t,c="")=>`<button class="${c}" data-a="${a}" data-v="${esc(v)}">${t}</button>`;
const cuisines=()=>[...new Set(allRecipes(S).map(r=>r.cuisine))];
const ingSorted=()=>Object.keys(ING).sort((a,b)=>ING[a][0].localeCompare(ING[b][0]));

const V={
 plan(){
  if(!S.plan)return `<div class="card">Wala pang plan. I-set ang budget sa Settings, tapos mag-generate.</div>${btn("gen","","Gumawa ng plan","p")}`;
  return btn("gen","","Bagong plan (mananatili ang naka-lock)","p")+S.plan.map((day,d)=>`<div class="card"><b>${DAYS[d]}</b>`+SLOTS.map(k=>{
   const m=day[k]; return `<div class="row"><div class="grow"><span class="m">${MEAL[k]}</span><br>${m?esc(m.name):"Walang pasok sa filters mo"}</div>`+
   (m?btn("cook",m.name,"Luto")+btn("swap",d+k,"Palit")+btn("lock",d+k,m.lock?"Naka-lock":"Lock",m.lock?"on":""):"")+`</div>`}).join("")+`</div>`).join("");
 },
 list(){
  const items=S.plan?shopping(S,S.plan):[];
  const line=(key,label,cost,extra="")=>`<div class="row"><input type="checkbox" data-a="check" data-v="${esc(key)}" ${S.checked.includes(key)?"checked":""}>
   <div class="grow ${S.checked.includes(key)?"done":""}">${label}</div><b>${peso(cost)}</b>${extra}</div>`;
  return `<div class="card">${items.map(x=>line(x.id,`${esc(x.name)} <span class="m">${x.qty} ${x.unit}</span>`,x.cost)).join("")||"Gumawa muna ng plan."}</div>
  <h2>Dagdag na bilihin</h2><div class="card">${S.extras.map((x,i)=>line("x:"+x.name,esc(x.name),x.cost,btn("delx",i,"Alisin","del"))).join("")}
  <div class="row"><input id="xn" class="grow" placeholder="Item"><input id="xc" type="number" min="0" placeholder="Presyo">${btn("addx","","Idagdag")}</div></div>
  ${btn("uncheck","","I-reset ang checklist")} ${btn("copy","","Kopyahin ang listahan")}`;
 },
 ref(){
  const have=S.pantry;
  const found=allRecipes(S).filter(r=>!Object.keys(r.ing).some(i=>S.exclude.includes(i))).map(r=>{const k=Object.keys(r.ing);
   return {r,miss:k.filter(i=>!have.includes(i)),hit:k.filter(i=>have.includes(i)).length/k.length}}).filter(x=>x.hit>0).sort((a,b)=>b.hit-a.hit).slice(0,8);
  return `<p class="m">Piliin ang meron ka na. Hindi na ito isasama sa bilihin.</p><div class="card chips">${ingSorted().map(i=>btn("pantry",i,ING[i][0],have.includes(i)?"on":"")).join("")}</div>
  <h2>Puwedeng lutuin</h2>${found.map(x=>`<div class="card"><div class="row"><div class="grow"><b>${esc(x.r.name)}</b><br><span class="m">${x.miss.length?"Kulang: "+x.miss.map(i=>ING[i][0]).join(", "):"Kumpleto"}</span></div>${btn("cook",x.r.name,"Luto")}</div></div>`).join("")||"<p>Pumili muna ng ingredients.</p>"}`;
 },
 recipes(){
  return `${allRecipes(S).map(r=>`<div class="card"><div class="row"><div class="grow"><b>${esc(r.name)}</b><br><span class="m">${esc(r.cuisine)} · ${r.min} min</span></div>
   ${btn("cook",r.name,"Buksan")}${S.custom.includes(r)?btn("delr",r.name,"Burahin","del"):""}</div></div>`).join("")}
  <h2>Sariling recipe</h2><div class="card"><input class="w" id="rn" placeholder="Pangalan"><input class="w" id="rc" placeholder="Cuisine (hal. Pinoy)">
  <div class="chips">${SLOTS.map(k=>`<label><input type="checkbox" class="rm" value="${k}" checked> ${MEAL[k]}</label>`).join("")}</div>
  <p class="m">Ingredients para sa 2 tao</p><div class="row"><select id="ri">${ingSorted().map(i=>`<option value="${i}">${ING[i][0]} (${ING[i][1]})</option>`).join("")}</select>
  <input id="rq" type="number" step="any" min="0" placeholder="Dami">${btn("adding","","Idagdag")}</div><div id="rl" class="m"></div>
  <textarea id="rs" rows="5" placeholder="Isang hakbang bawat linya (puwedeng i-paste mula sa website)"></textarea>${btn("saver","","I-save ang recipe","p")}</div>`;
 },
 prices(){
  return `<p class="m">Sample prices lang ang nakalagay. Palitan ng presyo sa inyo.</p><div class="card">${ingSorted().map(i=>`<div class="row"><div class="grow">${ING[i][0]} <span class="m">per ${ING[i][1]}</span></div>
  <input type="number" min="0" data-price="${i}" value="${price(S,i)}"></div>`).join("")}</div>`;
 },
 set(){
  return `<div class="card"><div class="row"><div class="grow">Ilan ang kakain</div><input type="number" min="1" data-set="people" value="${S.people}"></div>
  <div class="row"><div class="grow">Weekly budget (₱)</div><input type="number" min="0" data-set="budget" value="${S.budget}"></div></div>
  <h2>Cuisine na isasama</h2><div class="card chips">${cuisines().map(c=>btn("cui",c,esc(c),S.offCuisines.includes(c)?"":"on")).join("")}</div>
  <h2>Bawal o ayaw</h2><div class="card chips">${ingSorted().map(i=>btn("ex",i,ING[i][0],S.exclude.includes(i)?"on":"")).join("")}</div>
  <h2>Backup</h2><div class="card">${btn("export","","I-export")} <label class="btn">I-import<input type="file" id="imp" accept=".json" hidden></label></div>`;
 }
};
function cookView(){
 const r=findRecipe(S,cooking.name); if(!r){cooking=null;return V[tab]()}
 return `${btn("back","","Bumalik")}<h2>${esc(r.name)}</h2><div class="card"><b>Ingredients (${S.people} tao)</b>${Object.entries(r.ing).map(([i,q])=>`<div>${+(q*S.people/2).toFixed(2)} ${ING[i][1]} ${ING[i][0]}</div>`).join("")}</div>
 <div class="card"><b>Hakbang ${cooking.step+1} ng ${r.steps.length}</b><p style="font-size:19px">${esc(r.steps[cooking.step])}</p>${btn("prev","","Nakaraan")} ${btn("next","","Susunod","p")}</div>`;
}
let draft={};
function render(){
 view.innerHTML=cooking?cookView():V[tab]();
 const t=S.plan?total(S,S.plan):0;
 document.getElementById("sum").innerHTML=`Budget ${peso(S.budget)}`+(S.plan?` · Gastos ${peso(t)} · <span class="${t>S.budget?"over":""}">${t>S.budget?"Lampas ng "+peso(t-S.budget):"Sobra "+peso(S.budget-t)}</span>`:"");
 document.getElementById("nav").innerHTML=Object.entries(TABS).map(([k,v])=>btn("tab",k,v,k===tab?"on":"")).join("");
}
const toggle=(a,v)=>a.includes(v)?a.splice(a.indexOf(v),1):a.push(v);
const $=id=>document.getElementById(id);
document.addEventListener("click",e=>{
 const el=e.target.closest("[data-a]"); if(!el)return;
 const a=el.dataset.a, v=el.dataset.v;
 if(a==="adding"){const q=+$("rq").value; if(q>0){draft[$("ri").value]=q; $("rl").textContent=Object.entries(draft).map(([i,n])=>`${n} ${ING[i][1]} ${ING[i][0]}`).join(", ")} return}
 if(a==="saver"){
  const name=$("rn").value.trim(), steps=$("rs").value.split("\n").map(x=>x.trim()).filter(Boolean), meals=[...document.querySelectorAll(".rm:checked")].map(x=>x.value);
  if(!name||!steps.length||!meals.length||!Object.keys(draft).length)return alert("Kumpletuhin ang pangalan, meal, ingredients at hakbang.");
  if(findRecipe(S,name))return alert("May recipe na sa pangalang iyan.");
  S.custom.push({name,meals,cuisine:$("rc").value.trim()||"Akin",ing:draft,steps,min:30}); draft={};
 }
 if(a==="copy"){const t=(S.plan?shopping(S,S.plan).map(x=>`${x.name} - ${x.qty} ${x.unit}`):[]).concat(S.extras.map(x=>x.name)).join("\n");
  navigator.clipboard?.writeText(t).then(()=>alert("Nakopya."),()=>alert("Hindi makopya.")); return}
 if(a==="export"){const l=document.createElement("a"); l.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:"application/json"})); l.download="budget-ulam-backup.json"; l.click(); return}
 if(a==="tab"){tab=v;cooking=null;draft={}}
 if(a==="gen"){S.plan=generate(S);S.checked=[]}
 if(a==="lock"){const m=S.plan[+v[0]][v[1]];m.lock=!m.lock}
 if(a==="swap"){const d=+v[0],k=v[1],m=S.plan[d][k],c=eligible(S,k).filter(r=>r.name!==m.name);
  if(c.length)S.plan[d][k]={name:c[Math.floor(Math.random()*c.length)].name,lock:false}}
 if(a==="cook")cooking={name:v,step:0};
 if(a==="back")cooking=null;
 if(a==="prev")cooking.step=Math.max(0,cooking.step-1);
 if(a==="next")cooking.step=Math.min(findRecipe(S,cooking.name).steps.length-1,cooking.step+1);
 if(a==="check")toggle(S.checked,v);
 if(a==="pantry")toggle(S.pantry,v);
 if(a==="cui")toggle(S.offCuisines,v);
 if(a==="ex")toggle(S.exclude,v);
 if(a==="uncheck")S.checked=[];
 if(a==="addx"){const n=$("xn").value.trim(); if(!n)return; S.extras.push({name:n,cost:Math.max(0,+$("xc").value||0)})}
 if(a==="delx")S.extras.splice(+v,1);
 if(a==="delr"){if(!confirm("Burahin ang recipe?"))return; S.custom=S.custom.filter(r=>r.name!==v)}
 save();render();
});
document.addEventListener("change",e=>{
 const el=e.target;
 if(el.dataset.price){S.prices[el.dataset.price]=Math.max(0,+el.value||0)}
 else if(el.dataset.set){S[el.dataset.set]=Math.max(el.dataset.set==="people"?1:0,+el.value||0)}
 else if(el.id==="imp"){el.files[0]?.text().then(t=>{try{const d=JSON.parse(t); if(!Array.isArray(d.custom))throw 0; S={...structuredClone(DEF),...d}; save(); render()}catch(x){alert("Hindi valid na backup file.")}});return}
 else return;
 save();render();
});
render();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("sw.js");
