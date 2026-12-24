// Reusable components and helpers.
const esc=x=>String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const peso=n=>"₱"+Math.round(n).toLocaleString("en-PH");
const P={home:"M3 11l9-8 9 8M5 10v10h14V10",cal:"M4 6h16v14H4zM4 10h16M8 3v5M16 3v5",wallet:"M3 7h16v12H3zM3 7l13-3v3M16 13h3",
 book:"M5 4h14v16H5zM9 4v16",cart:"M3 4h3l2 11h10l2-8H7M9 20h.01M17 20h.01",tag:"M3 12V3h9l9 9-9 9zM8 8h.01",calc:"M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01",
 box:"M3 8l9-5 9 5v9l-9 5-9-5zM3 8l9 5 9-5M12 13v9",heart:"M12 20s-8-5-8-11a4 4 0 018-2 4 4 0 018 2c0 6-8 11-8 11z",gear:"M12 9a3 3 0 100 6 3 3 0 000-6zM12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3",more:"M5 12h.01M12 12h.01M19 12h.01",search:"M11 4a7 7 0 100 14 7 7 0 000-14zM16 16l5 5"};
const icon=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const btn=(a,v,t,c="",extra="")=>`<button type="button" class="btn ${c}" data-a="${a}" data-v="${esc(v)}" ${extra}>${t}</button>`;
const card=(body,title="",action="",cls="")=>`<section class="card ${cls}">${title?`<div class="head"><h2>${title}</h2>${action}</div>`:""}${body}</section>`;
const empty=(text,action="")=>`<div class="empty"><p>${text}</p>${action}</div>`;
const bar=(v,max)=>`<div class="bar ${v>max?"over":""}" role="progressbar" aria-valuenow="${Math.round(v)}" aria-valuemax="${max}"><i style="width:${Math.min(100,max?v/max*100:v?100:0)}%"></i></div>`;
const stat=(label,value,note="",cls="")=>`<div class="stat ${cls}"><span>${label}</span><b>${value}</b><small>${note}</small></div>`;
const chips=(items,a,isOn)=>`<div class="chips">${items.map(([v,t])=>btn(a,v,esc(t),"chip "+(isOn(v)?"on":""),`aria-pressed="${isOn(v)}"`)).join("")}</div>`;
const field=(label,control)=>`<label class="field"><span>${label}</span>${control}</label>`;
const columns=data=>{const m=Math.max(1,...data.map(d=>d[1]));return `<div class="cols">${data.map(([l,v])=>`<div><small>${v?peso(v):""}</small><i style="height:${v/m*120}px"></i><span>${esc(l)}</span></div>`).join("")}</div>`};
const spark=v=>{if(v.length<2)return "";const a=Math.min(...v),b=Math.max(...v),pts=v.map((y,i)=>`${i*100/(v.length-1)},${b===a?12:22-(y-a)/(b-a)*20}`).join(" ");return `<svg class="spark" viewBox="0 0 100 24" preserveAspectRatio="none"><polyline points="${pts}"/></svg>`};
