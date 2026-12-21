/* Ricerca nel telefono, come la ricerca di iPhone: una parola, risultati da tutte le app.
   Rispetta le regole del gioco: niente di ciò che non è ancora sbloccato, e dei contenuti
   protetti da codice si vede solo il nome. Bilingue tramite <html lang>. */
(function(){
const EN=(document.documentElement.lang||"").toLowerCase().indexOf("en")===0;
const T=(it,en)=>EN?en:it;
let Q="",HIT=null;
const nrm=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const isLocked=e=>!!(e&&e.lock&&!S.open[e.lock]);
const vis=e=>!e.u||S.unl[e.u];
/* frammento di testo attorno alla parola, con la parola evidenziata */
function snip(text,q){const t=String(text||"").replace(/\s+/g," ").trim(),n=nrm(t),i=n.indexOf(q);
 if(i<0)return esc(t.slice(0,90))+(t.length>90?"…":"");
 const a=Math.max(0,i-38),b=Math.min(t.length,i+q.length+52);
 return (a>0?"…":"")+esc(t.slice(a,i))+"<mark>"+esc(t.slice(i,i+q.length))+"</mark>"+esc(t.slice(i+q.length,b))+(b<t.length?"…":"");}
function appName(id){return (E.names&&E.names[id])||((E.apps||[]).find(a=>a[0]===id)||[])[1]||id;}
function appIcon(id){const a=(E.apps||[]).find(x=>x[0]===id);if(!a||typeof icon!=="function")return "";
 return `<i class="sq-ic" style="background:${a[3]}">${icon(a[2])}</i>`;}
function results(q){
 const out=[];if(q.length<2)return out;
 /* app per nome */
 (E.apps||[]).forEach(a=>{if(nrm(a[1]).indexOf(q)>=0)out.push({g:"app",app:a[0],title:a[1],line:T("App","App"),go:{v:a[0]}});});
 /* messaggi: una riga per ogni messaggio che contiene la parola */
 (E.chats||[]).filter(vis).forEach(c=>{
  if(isLocked(c)){if(nrm(c.name).indexOf(q)>=0)out.push({g:"msg",title:c.name,line:T("Chat protetta da codice","Chat protected by a code"),go:{v:"msg",s:c.id}});return;}
  let any=false;
  c.m.filter(m=>!m[3]||S.unl[m[3]]).forEach(m=>{const tx=String(m[2]||"");if(nrm(tx).indexOf(q)>=0){any=true;
   out.push({g:"msg",title:c.name,meta:m[0],line:snip(tx.replace(/^\(vocale\)\s*/i,"🎤 "),q),go:{v:"msg",s:c.id,hit:tx}});}});
  if(!any&&nrm(c.name).indexOf(q)>=0)out.push({g:"msg",title:c.name,line:T("Chat","Chat"),go:{v:"msg",s:c.id}});
 });
 /* tutte le altre app con elenchi: mail, note, calendario, chiamate, social, mappe, banca... */
 Object.keys(E.lists||{}).forEach(app=>{(E.lists[app]||[]).filter(vis).forEach(e=>{
  const head=[e.title,e.g].join(" ");
  if(isLocked(e)){if(nrm(head).indexOf(q)>=0)out.push({g:app,title:e.title,line:T("Protetto da codice","Protected by a code"),go:{v:app,s:e.id}});return;}
  const parts=[e.title,e.sub,e.meta,e.body,e.g].map(x=>String(x||""));
  const k=parts.findIndex(x=>nrm(x).indexOf(q)>=0);if(k<0)return;
  out.push({g:app,title:e.title,meta:k===2?"":e.meta,line:snip(parts[k===0||k===4?(e.sub?1:3):k],q),go:e.body?{v:app,s:e.id,hit:parts[k]}:{v:app}});
 });});
 /* foto: per titolo, solo quelle già visibili */
 (E.photos||[]).filter(p=>!isLocked(p)&&vis(p)).forEach(p=>{if(nrm(p.title+" "+p.t).indexOf(q)>=0)out.push({g:"gal",title:p.title,line:esc(p.t||""),go:{v:"gal",s:p.id}});});
 return out;}
function list(q){const r=results(q);if(q.length<2)return `<p class="sq-tip">${T("Scrivi almeno due lettere: un nome, un luogo, un orario, una parola.","Type at least two letters: a name, a place, a time, a word.")}</p>`;
 if(!r.length)return `<p class="sq-tip">${T("Nessun risultato per","No results for")} «${esc(Q)}».</p>`;
 const groups=[];r.forEach(x=>{let g=groups.find(y=>y.g===x.g);if(!g){g={g:x.g,items:[]};groups.push(g);}g.items.push(x);});
 let i=0;
 return `<p class="sq-count">${r.length} ${r.length===1?T("risultato","result"):T("risultati","results")}</p>`+groups.map(g=>`<div class="sq-grp">${g.g==="app"?T("App","Apps"):esc(appName(g.g))}</div><div class="sq-list">${g.items.slice(0,40).map(x=>{const id=i++;RES[id]=x.go;
  return `<button type="button" class="sq-row" data-sq="${id}">${appIcon(x.app||g.g)}<span class="sq-t"><span class="sq-1"><b>${esc(x.title)}</b>${x.meta?`<small>${esc(x.meta)}</small>`:""}</span><span class="sq-2">${x.line}</span></span></button>`;}).join("")}</div>`).join("");}
let RES={};
function screen(){RES={};
 return `<div class="bar"><button type="button" class="back" data-act="go" data-v="home">‹ ${T("Indietro","Back")}</button><h2>${T("Cerca","Search")}</h2></div>
 <div class="sq"><div class="sq-box"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="M16 16l5.5 5.5"/></svg><input id="sqIn" type="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${T("Cerca nel telefono","Search the phone")}" aria-label="${T("Cerca nel telefono","Search the phone")}" value="${esc(Q)}">${Q?`<button type="button" class="sq-x" data-sqx aria-label="${T("Cancella","Clear")}">✕</button>`:""}</div>
 <div id="sqRes">${list(nrm(Q).trim())}</div></div>`;}
/* collega la ricerca: schermata x_search e pulsante sulla home */
function hook(){
 if(typeof HOMEP==="undefined"||!HOMEP.screen||HOMEP._sq)return false;HOMEP._sq=1;
 const oldS=HOMEP.screen;HOMEP.screen=id=>id==="search"?screen():oldS(id);
 const oldR=HOMEP.render;HOMEP.render=function(){const h=oldR.apply(this,arguments);
  const pill=`<button type="button" class="sq-pill" data-decoy="search" aria-label="${T("Cerca nel telefono","Search the phone")}"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="M16 16l5.5 5.5"/></svg>${T("Cerca","Search")}</button>`;
  const i=h.lastIndexOf('<div class="dock">');return i<0?h+pill:h.slice(0,i)+pill+h.slice(i);};
 return true;}
if(!hook())document.addEventListener("DOMContentLoaded",hook);
/* digitazione: aggiorna solo i risultati, così la tastiera non si chiude */
document.addEventListener("input",e=>{if(!e.target||e.target.id!=="sqIn")return;Q=e.target.value;const r=document.getElementById("sqRes");if(r){RES={};r.innerHTML=list(nrm(Q).trim());}
 const x=e.target.parentNode.querySelector(".sq-x");if(!Q&&x)x.remove();else if(Q&&!x)e.target.insertAdjacentHTML("afterend",`<button type="button" class="sq-x" data-sqx aria-label="${T("Cancella","Clear")}">✕</button>`);});
document.addEventListener("keydown",e=>{if(e.target&&e.target.id==="sqIn"&&e.key==="Enter"){e.preventDefault();e.target.blur();}});
document.addEventListener("click",e=>{const x=e.target.closest&&e.target.closest("[data-sqx]");if(!x)return;e.stopPropagation();Q="";const i=document.getElementById("sqIn");if(i){i.value="";i.dispatchEvent(new Event("input",{bubbles:true}));i.focus();}},true);
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-sq]");if(!b)return;e.stopPropagation();const g=RES[b.dataset.sq];if(!g)return;
 S.view=g.v;S.sub=g.s||null;S.pin="";S.spot=null;HIT=g.hit?nrm(g.hit):null;if(typeof startTimer==="function")startTimer();render();},true);
/* dopo l'apertura: porta in vista il messaggio o il testo trovato e lo fa lampeggiare */
const oldRender=window.render;
if(typeof oldRender==="function")window.render=function(){const r=oldRender.apply(this,arguments);
 if(HIT){const h=HIT;HIT=null;setTimeout(()=>{const v=document.getElementById("view");if(!v)return;
  const key=h.replace(/^\(vocale\)\s*/,"").slice(0,40);
  const el=[...v.querySelectorAll(".bub,.rc-b,p,.row,.sys,div")].reverse().find(x=>x.children.length<6&&nrm(x.textContent).indexOf(key)>=0);
  if(el){el.scrollIntoView({block:"center"});el.classList.add("sq-flash");setTimeout(()=>el.classList.remove("sq-flash"),1900);}},60);}
 return r;};
/* stile */
const css=`.sq-pill{display:flex;align-items:center;justify-content:center;gap:6px;margin:6px auto 10px;padding:7px 16px;border:0;border-radius:999px;background:rgba(255,255,255,.28);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);color:#fff;font-size:13.5px;font-weight:600;cursor:pointer;text-align:center;box-shadow:0 2px 10px rgba(0,0,0,.12)}
.sq{padding:10px 12px 30px;background:#f2f2f7;min-height:100%}
.sq-box{display:flex;align-items:center;gap:8px;background:#e3e3e8;border-radius:11px;padding:8px 10px;color:#8e8e93;position:sticky;top:0;z-index:3}
.sq-box input{flex:1;min-width:0;border:0;outline:0;background:none;font-size:16px;color:#111}
.sq-box input::-webkit-search-cancel-button{display:none}
.sq-x{border:0;background:#aeaeb2;color:#fff;width:18px;height:18px;border-radius:50%;font-size:10px;line-height:18px;padding:0;text-align:center;cursor:pointer;flex:none}
.sq-tip{color:#8e8e93;font-size:14px;text-align:center;margin:28px 16px}
.sq-count{color:#8e8e93;font-size:12.5px;margin:12px 4px 0}
.sq-grp{font-size:13px;font-weight:700;color:#111;margin:16px 4px 6px}
.sq-list{background:#fff;border-radius:12px;overflow:hidden}
.sq-row{display:flex;gap:10px;align-items:flex-start;width:100%;border:0;background:#fff;padding:10px 12px;text-align:left;cursor:pointer;border-bottom:1px solid #ececf0;color:#111}
.sq-row:last-child{border-bottom:0}
.sq-ic{flex:none;width:30px;height:30px;border-radius:8px;display:grid;place-items:center;color:#fff;font-style:normal}
.sq-ic svg,.sq-ic span{width:18px;height:18px;font-size:18px}
.sq-t{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.sq-1{display:flex;justify-content:space-between;gap:8px}.sq-1 b{font-size:14.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sq-1 small{color:#8e8e93;font-size:12px;flex:none}
.sq-2{font-size:13.5px;color:#3c3c43;line-height:1.35;overflow-wrap:anywhere}
.sq-2 mark{background:#ffe066;color:#111;border-radius:3px;padding:0 1px}
@keyframes sqflash{0%,100%{box-shadow:none}20%,60%{box-shadow:0 0 0 3px #ffcc00}}
.sq-flash{animation:sqflash 1.8s ease-out}`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
/* apre un punto del telefono (usato anche dai suggerimenti) e fa lampeggiare il testo */
function open(g){if(!g)return;if(typeof setTab==="function")setTab("phone");S.view=g.v;S.sub=g.s||null;S.pin="";S.spot=g.spot||null;HIT=g.hit?nrm(g.hit):null;if(typeof startTimer==="function")startTimer();render();}
window.PHONESEARCH={results,open,appName};
})();
