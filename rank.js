/* Grado da detective e traguardi.
   - Grado: dalle stelle totali dei casi 1-80 (massimo 240).
   - Traguardi: dalle stelle e dal miglior risultato di ogni caso (SAVE.pf[n] = {h: suggerimenti, w: errori, t: % di tempo rimasto}).
   - Sulle schede dei casi: il livello di difficoltà (base, 1, 2, 3, come in hard.js).
   - A fine caso: nuovo grado e traguardi appena ottenuti.
   Bilingue tramite <html lang>. Si carica dopo engine.js. */
(function(){
const EN=(document.documentElement.lang||"").toLowerCase().indexOf("en")===0;
const T=(it,en)=>EN?en:it;
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
/* il miglior risultato per caso: lo legge dal salvataggio (engine.js salva tutto l'oggetto SAVE) */
try{const r=JSON.parse(localStorage.getItem(SAVE_KEY)||"null");if(r&&r.pf&&typeof r.pf==="object")SAVE.pf=r.pf;if(r&&r.ach&&typeof r.ach==="object")SAVE.ach=r.ach;}catch(e){}
SAVE.pf=SAVE.pf||{};SAVE.ach=SAVE.ach||{};
const better=(a,b)=>!a||b.h<a.h||b.w<a.w||b.t>a.t;
function keepBest(n,o){const a=SAVE.pf[n];if(!a){SAVE.pf[n]=o;return true;}let ch=false;
 if(o.h<a.h){a.h=o.h;ch=true;}if(o.w<a.w){a.w=o.w;ch=true;}if(o.t>a.t){a.t=o.t;ch=true;}return ch;}
const RANKS=[[0,"Recluta","Rookie"],[6,"Agente","Agent"],[15,"Investigatore","Investigator"],[30,"Detective","Detective"],[50,"Ispettore","Inspector"],[80,"Commissario","Chief Inspector"],[120,"Vicequestore","Superintendent"],[170,"Questore","Commander"],[220,"Leggenda","Legend"]];
const stars=()=>{let s=0;for(let n=1;n<=80;n++)s+=Math.min(3,+SAVE.done[n]||0);return s;};
const closed=()=>{let c=0;for(let n=1;n<=80;n++)if((+SAVE.done[n]||0)>0)c++;return c;};
function rankOf(st){let i=0;RANKS.forEach((r,k)=>{if(st>=r[0])i=k;});return i;}
const rname=i=>T(RANKS[i][1],RANKS[i][2]);
const level=n=>{const k=((n-1)%20)+1;return k<=5?0:k<=10?1:k<=15?2:3;};
const lvName=l=>l?T("Livello ","Level ")+l:T("Livello base","Base level");
const catName=i=>(typeof CATS!=="undefined"&&CATS[i]&&CATS[i].name)||[T("Tradimenti","Affairs"),T("Omicidi","Murders"),T("Furti","Thefts"),T("Intrighi politici","Political intrigue")][i];
const inCat=i=>Array.from({length:20},(_,k)=>i*20+k+1);
const pfs=()=>Object.keys(SAVE.pf).map(Number).filter(n=>n>=1&&n<=80&&(+SAVE.done[n]||0)>0).map(n=>[n,SAVE.pf[n]]);
/* i traguardi: id, titolo, descrizione, condizione */
const ACH=[
 ["first","🔍",T("Primo caso","First case"),T("Chiudi il tuo primo caso.","Close your first case."),()=>closed()>=1],
 ["three","⭐",T("Tre stelle","Three stars"),T("Chiudi un caso con tre stelle.","Close a case with three stars."),()=>Object.keys(SAVE.done).some(n=>n<=80&&+SAVE.done[n]>=3)],
 ["nohint","🦅",T("Occhio di falco","Eagle eye"),T("Chiudi un caso senza suggerimenti.","Close a case without hints."),()=>pfs().some(([n,p])=>p.h===0)],
 ["nowrong","🎯",T("Infallibile","Flawless"),T("Chiudi un caso senza risposte sbagliate.","Close a case without wrong answers."),()=>pfs().some(([n,p])=>p.w===0)],
 ["perfect","💎",T("Caso perfetto","Perfect case"),T("Nessun suggerimento e nessun errore nello stesso caso.","No hints and no mistakes in the same case."),()=>pfs().some(([n,p])=>p.h===0&&p.w===0)],
 ["fast","⏱️",T("Contro il tempo","Against the clock"),T("Chiudi un caso con più di metà del tempo rimasto.","Close a case with more than half the time left."),()=>pfs().some(([n,p])=>p.t>=50)],
 ["hard","🧠",T("Mente lucida","Sharp mind"),T("Chiudi un caso di livello 3 senza suggerimenti.","Close a level 3 case without hints."),()=>pfs().some(([n,p])=>level(n)===3&&p.h===0)],
 ["allcats","🗂️",T("A tutto campo","All-rounder"),T("Chiudi almeno un caso per ogni tipo.","Close at least one case of every type."),()=>[0,1,2,3].every(i=>inCat(i).some(n=>(+SAVE.done[n]||0)>0))],
 ["ten","📁",T("Dieci fascicoli","Ten files"),T("Chiudi 10 casi.","Close 10 cases."),()=>closed()>=10],
 ["forty","🗄️",T("Archivio pieno","Full archive"),T("Chiudi 40 casi.","Close 40 cases."),()=>closed()>=40],
 ["cat0","💔",T("Tutti i ","All ")+catName(0),T("Chiudi tutti i 20 casi di ","Close all 20 cases of ")+catName(0)+".",()=>inCat(0).every(n=>(+SAVE.done[n]||0)>0)],
 ["cat1","🔪",T("Tutti gli ","All ")+catName(1),T("Chiudi tutti i 20 casi di ","Close all 20 cases of ")+catName(1)+".",()=>inCat(1).every(n=>(+SAVE.done[n]||0)>0)],
 ["cat2","💰",T("Tutti i ","All ")+catName(2),T("Chiudi tutti i 20 casi di ","Close all 20 cases of ")+catName(2)+".",()=>inCat(2).every(n=>(+SAVE.done[n]||0)>0)],
 ["cat3","🏛️",T("Tutti gli ","All ")+catName(3),T("Chiudi tutti i 20 casi di ","Close all 20 cases of ")+catName(3)+".",()=>inCat(3).every(n=>(+SAVE.done[n]||0)>0)],
 ["catfull","🏅",T("Categoria perfetta","Perfect category"),T("Tre stelle in tutti i 20 casi di un tipo.","Three stars in all 20 cases of one type."),()=>[0,1,2,3].some(i=>inCat(i).every(n=>(+SAVE.done[n]||0)>=3))],
 ["all","🏆",T("Tutto il gioco","The whole game"),T("Chiudi tutti gli 80 casi.","Close all 80 cases."),()=>closed()>=80],
 ["legend","👑",T("Leggenda","Legend"),T("Raggiungi il grado più alto.","Reach the highest rank."),()=>rankOf(stars())===RANKS.length-1]];
const XA=["nohint","nowrong","perfect","fast","hard"];
const got=()=>ACH.filter(a=>{try{return !!SAVE.ach[a[0]]||a[4]();}catch(e){return false;}});
/* ricorda i traguardi ottenuti, così restano anche passando ad altri dispositivi */
function remember(){let ch=false;got().forEach(a=>{if(!SAVE.ach[a[0]]){SAVE.ach[a[0]]=1;ch=true;}});return ch;}
/* ---------- distintivi: uno per grado, disegnati in SVG (bronzo, argento, oro) ---------- */
const MOTTO=[[ "Appena arrivato in centrale.","Just arrived at the station."],["Primi fascicoli sulla scrivania.","First files on your desk."],["Sai dove guardare.","You know where to look."],
 ["Il distintivo d'argento.","The silver badge."],["I colleghi ti chiedono un parere.","Colleagues ask for your view."],["Guidi la squadra.","You lead the squad."],
 ["Il distintivo d'oro.","The gold badge."],["La città conta su di te.","The city counts on you."],["Il tuo nome resta negli archivi.","Your name stays in the archives."]];
const METAL=[["#f6d2ab","#c07c42","#6b3a17","#3b1f0b"],["#ffffff","#b9c1ca","#5b636d","#2b3138"],["#fff4b8","#e0aa2c","#7a5208","#3e2903"]];
let UID=0;
const starP=(cx,cy,r)=>{let p="";for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,rr=k%2?r*.42:r;p+=(k?"L":"M")+(cx+rr*Math.cos(a)).toFixed(1)+" "+(cy+rr*Math.sin(a)).toFixed(1);}return p+"Z";};
function insignia(i,cls){const id="rki"+(++UID),m=METAL[i<3?0:i<6?1:2],leg=i===RANKS.length-1;
 const fill=`url(#${id}m)`,field=leg?"#7d1016":"#141a24";
 let inner="";
 if(i<3){/* bronzo: galloni a V */
  for(let k=0;k<i;k++){const y=70+k*13;inner+=`<path d="M30 ${y} L50 ${y+12} L70 ${y} L70 ${y+7} L50 ${y+19} L30 ${y+7}Z" fill="${fill}"/>`;}
  inner+=`<circle cx="50" cy="${i?50:62}" r="${i?11:14}" fill="none" stroke="${fill}" stroke-width="4"/><circle cx="50" cy="${i?50:62}" r="${i?4:5}" fill="${fill}"/>`;}
 else{const n=leg?1:(i%3)+1,big=leg;
  const xs=n===1?[50]:n===2?[38,62]:[30,50,70];
  xs.forEach((x,k)=>{inner+=`<path d="${starP(x,big?60:(n===3&&k===1?56:62),big?20:n===3?10:12)}" fill="${fill}"/>`;});
  if(i>=6){/* oro: rami d'alloro ai lati */
   for(let k=0;k<6;k++){const t=118+k*14,r=t*Math.PI/180,x=50+27*Math.cos(r),y=66+27*Math.sin(r);
    inner+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="3" ry="7" transform="rotate(${t} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${fill}"/>`;
    inner+=`<ellipse cx="${(100-x).toFixed(1)}" cy="${y.toFixed(1)}" rx="3" ry="7" transform="rotate(${180-t} ${(100-x).toFixed(1)} ${y.toFixed(1)})" fill="${fill}"/>`;}}
  if(leg)[[30,36],[50,30],[70,36]].forEach(([x,y])=>{inner+=`<path d="${starP(x,y,5)}" fill="${fill}"/>`;});}
 return `<svg class="rk-ins ${cls||""}" viewBox="0 0 100 124" aria-hidden="true"><defs>
  <linearGradient id="${id}m" x1="0" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="${m[0]}"/><stop offset=".45" stop-color="${m[1]}"/><stop offset="1" stop-color="${m[2]}"/></linearGradient>
  <linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="0"><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset=".7" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
  <path d="M50 3 L90 17 C91 64 77 96 50 121 C23 96 9 64 10 17Z" fill="${fill}" stroke="${m[3]}" stroke-width="1.5"/>
  <path d="M50 12 L81 23 C81 63 70 88 50 109 C30 88 19 63 19 23Z" fill="${field}" stroke="${m[3]}" stroke-width="1.2"/>
  <path d="M50 12 L81 23 C81 40 79 52 76 62 C60 50 40 50 24 62 C21 52 19 40 19 23Z" fill="#fff" opacity=".05"/>
  <path d="M50 16.5 L77 26 C77 62 67 85 50 103.5 C33 85 23 62 23 26Z" fill="none" stroke="${fill}" stroke-width="1.6" opacity=".9"/>
  ${inner}
  <path d="M50 3 L90 17 C91 64 77 96 50 121 C23 96 9 64 10 17Z" fill="url(#${id}s)" class="rk-shine" opacity="0"/>
  <rect x="34" y="-2" width="32" height="13" rx="3" fill="${m[3]}" stroke="${fill}" stroke-width="1.2"/>
  <text x="50" y="8.6" text-anchor="middle" font-family="Anton,Arial Narrow,sans-serif" font-size="9" fill="${m[0]}">${["I","II","III","IV","V","VI","VII","VIII","IX"][i]}</text></svg>`;}
/* quadro del grado nel menu classico */
function card(){const st=stars(),i=rankOf(st),nx=RANKS[i+1],g=got().length;
 const pct=nx?Math.round((st-RANKS[i][0])/(nx[0]-RANKS[i][0])*100):100;
 return `<div class="rk" role="group" aria-label="${T("Il tuo grado","Your rank")}"><div class="rk-top"><span class="rk-badge">${insignia(i)}</span><span class="rk-txt"><small>${T("Il tuo grado","Your rank")}</small><b>${rname(i)}</b></span><button type="button" class="rk-ach" data-rkach>${T("Traguardi","Milestones")} ${g}/${ACH.length}</button></div>
 <div class="rk-bar"><i style="width:${pct}%"></i></div><small class="rk-next">${nx?`${st} ${T("stelle","stars")} · ${T(`ancora ${nx[0]-st} per diventare`,`${nx[0]-st} more to become`)} <b>${T(nx[1],nx[2])}</b>`:`${st} ${T("stelle","stars")} · ${T("grado massimo","top rank")}`}</small></div>`;}
/* medaglia di un traguardo */
const medal=(a,on,cls)=>`<span class="rk-med${on?" on":""} ${cls||""}" aria-hidden="true"><i>${on?a[1]:"🔒"}</i></span>`;
/* pannello: fascicolo personale con distintivo, carriera e traguardi */
function panel(){const ok=new Set(got().map(a=>a[0])),st=stars(),i=rankOf(st),nx=RANKS[i+1],cl=closed();
 const pct=nx?Math.round((st-RANKS[i][0])/(nx[0]-RANKS[i][0])*100):100;
 return `<div class="rk-pan" role="dialog" aria-modal="true" aria-label="${T("Grado e traguardi","Rank and milestones")}"><div class="rk-in">
 <div class="rk-h"><b>${T("Fascicolo personale","Personnel file")}</b><button type="button" class="rk-x" data-rkx aria-label="${T("Chiudi","Close")}">✕</button></div>
 <div class="rk-id">
  <div class="rk-idbadge">${insignia(i)}</div>
  <div class="rk-idtx"><small>${T("GRADO","RANK")} ${["I","II","III","IV","V","VI","VII","VIII","IX"][i]} / IX</small><b>${rname(i)}</b><em>${T(MOTTO[i][0],MOTTO[i][1])}</em>
   <div class="rk-idbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div>
   <span class="rk-idnext">${nx?T(`Ancora <b>${nx[0]-st}★</b> per <b>${nx[1]}</b>`,`<b>${nx[0]-st}★</b> more for <b>${nx[2]}</b>`):T("Hai raggiunto il grado più alto","You reached the top rank")}</span></div>
  <span class="rk-stamp">${T("IN SERVIZIO","ON DUTY")}</span>
 </div>
 <div class="rk-stats"><span><b>${st}</b><small>${T("stelle","stars")} / 240</small></span><span><b>${cl}</b><small>${T("casi chiusi","cases closed")} / 80</small></span><span><b>${ok.size}</b><small>${T("traguardi","milestones")} / ${ACH.length}</small></span></div>
 <h4 class="rk-sec">${T("Carriera","Career")}</h4>
 <div class="rk-ladder" role="list">${RANKS.map((r,k)=>`<span role="listitem" class="rk-step${k<i?" done":k===i?" now":" next"}" aria-label="${T(r[1],r[2])}, ${r[0]}★${k===i?" — "+T("grado attuale","current rank"):k>i?" — "+T("da raggiungere","to reach"):""}">
   ${k===i?`<em>${T("SEI QUI","YOU")}</em>`:""}${insignia(k)}<b>${T(r[1],r[2])}</b><small>${k>i?"🔒 ":""}${r[0]}★</small></span>`).join("")}</div>
 <h4 class="rk-sec">${T("Traguardi","Milestones")} <small>${ok.size}/${ACH.length}</small></h4>
 <ul class="rk-meds">${ACH.map(a=>`<li class="${ok.has(a[0])?"on":""}">${medal(a,ok.has(a[0]))}<span><b>${esc(a[2])}</b><small>${esc(a[3])}</small></span></li>`).join("")}</ul></div></div>`;}
/* promozione / traguardi nuovi: scena a tutto schermo dopo il finale del caso */
let PROMO=null,seenFin=false;
const snd=(f,at,len,vol)=>{try{if(typeof tone==="function")tone(f,at,len,vol);}catch(e){}};
function promoShow(){const P=PROMO;PROMO=null;if(!P||document.querySelector(".rk-promo"))return;
 const up=P.after>P.before,RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
 const el=document.createElement("div");el.className="rk-promo"+(RM?" rm":"")+(up?" up":"");el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");
 el.setAttribute("aria-label",up?T("Promozione","Promotion"):T("Traguardo sbloccato","Milestone unlocked"));
 el.innerHTML=`<div class="rk-pin">
  ${up?`<div class="rk-pbadge">${insignia(P.after,"big")}</div><div class="rk-pstamp">${T("PROMOSSO","PROMOTED")}</div>
  <small class="rk-pfrom">${rname(P.before)} → </small><b class="rk-pname">${rname(P.after)}</b><em class="rk-pmotto">${T(MOTTO[P.after][0],MOTTO[P.after][1])}</em>`
  :`<div class="rk-pstamp small">${P.nw.length>1?T("TRAGUARDI SBLOCCATI","MILESTONES UNLOCKED"):T("TRAGUARDO SBLOCCATO","MILESTONE UNLOCKED")}</div>`}
  ${P.nw.length?`<ul class="rk-pmeds">${P.nw.map((a,k)=>`<li style="--k:${k}">${medal(a,true)}<span><b>${esc(a[2])}</b><small>${esc(a[3])}</small></span></li>`).join("")}</ul>`:""}
  <button type="button" class="rk-pgo" data-rkpgo>${T("Continua","Continue")} ›</button></div>`;
 document.body.appendChild(el);
 if(!RM){if(up){snd(392,0,.18,.2);snd(523,.16,.18,.2);snd(659,.32,.22,.22);snd(784,.5,.5,.25);}else{snd(880,0,.12,.15);snd(1175,.12,.3,.15);}}
 try{if(typeof buzz==="function")buzz(up?[60,60,120]:[40]);}catch(e){}
 const b=el.querySelector(".rk-pgo");if(b)b.focus({preventScroll:true});}
setInterval(()=>{if(!PROMO)return;if(Date.now()-PROMO.t>180000){PROMO=null;return;}
 if(document.querySelector(".fin")){seenFin=true;return;}
 const v=document.getElementById("verdict");if(!v||!v.classList.contains("on"))return;
 if(!seenFin&&Date.now()-PROMO.t<2500)return;promoShow();},350);
document.addEventListener("click",e=>{const g=e.target.closest&&e.target.closest("[data-rkpgo]");if(!g)return;e.stopPropagation();
 const el=g.closest(".rk-promo");if(el){el.classList.add("out");setTimeout(()=>el.remove(),240);}},true);
/* menu: quadro del grado in cima ai tipi di caso, livello su ogni scheda di caso */
const oldMenu=window.renderMenu;
window.renderMenu=function(){const r=oldMenu.apply(this,arguments);try{
 const eps=document.getElementById("eps");if(!eps)return r;
 if(!MENU_CAT){const old=eps.querySelector(".rk");if(old)old.remove();eps.insertAdjacentHTML("afterbegin",card());}
 else eps.querySelectorAll('.ep[data-n]').forEach(b=>{const n=+b.dataset.n;if(n<1||n>80||b.querySelector(".lv"))return;const l=level(n);
  const bb=b.querySelector("b");if(bb)bb.insertAdjacentHTML("afterend",`<span class="lv lv${l}">${lvName(l)}</span>`);});
 }catch(e){}return r;};
/* fine caso: registra il risultato, mostra grado nuovo e traguardi nuovi */
const oldFinish=window.finish;
window.finish=function(){const n=E&&E.n,before=rankOf(stars()),had=new Set(got().map(a=>a[0]));
 const r=oldFinish.apply(this,arguments);
 try{if(n>=1&&n<=80){
  keepBest(n,{h:S.hints|0,w:S.wrong|0,t:E.timer?Math.round(Math.max(0,S.left)/E.timer*100):0});
  remember();if(typeof store==="function")store();if(typeof cloudPush==="function")cloudPush();
  const after=rankOf(stars()),nw=got().filter(a=>!had.has(a[0]));
  let h="";
  if(after>before)h+=`<div class="rk-up"><small>${T("Nuovo grado","New rank")}</small><b>${rname(after)}</b></div>`;
  if(after>before||nw.length){PROMO={before,after,nw,t:Date.now()};seenFin=false;}
  nw.forEach(a=>{h+=`<div class="rk-new"><span aria-hidden="true">${a[1]}</span><span><small>${T("Traguardo sbloccato","Milestone unlocked")}</small><b>${esc(a[2])}</b></span></div>`;});
  const c=document.getElementById("card");if(h&&c){const acts=c.querySelector(".acts");(acts?acts:c).insertAdjacentHTML(acts?"beforebegin":"beforeend",`<div class="rk-fin">${h}</div>`);}
 }}catch(e){}
 return r;};
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-rkach]");if(!b)return;e.stopPropagation();
 document.body.insertAdjacentHTML("beforeend",panel());const x=document.querySelector(".rk-x");if(x)x.focus();
 const ld=document.querySelector(".rk-ladder"),nw=ld&&ld.querySelector(".rk-step.now");if(ld&&nw)ld.scrollLeft=Math.max(0,nw.offsetLeft-(ld.clientWidth-nw.clientWidth)/2);},true);
document.addEventListener("click",e=>{const p=e.target.closest&&(e.target.closest("[data-rkx]")||(e.target.classList&&e.target.classList.contains("rk-pan")&&e.target));if(!p)return;e.stopPropagation();
 document.querySelectorAll(".rk-pan").forEach(x=>x.remove());},true);
document.addEventListener("keydown",e=>{if(e.key==="Escape")document.querySelectorAll(".rk-pan,.rk-promo").forEach(x=>x.remove());});
const css=`.rk{background:linear-gradient(135deg,#1b2433,#2b1d2b);color:#fff;border-radius:16px;padding:14px 16px 12px;margin:0 0 14px;box-shadow:0 8px 24px rgba(0,0,0,.25)}
.rk-top{display:flex;align-items:center;gap:12px}
.rk-badge{flex:none;width:42px;height:52px;display:flex}.rk-badge .rk-ins{width:100%;height:100%}
.rk-txt{flex:1;min-width:0;display:flex;flex-direction:column}.rk-txt small{font-size:11.5px;opacity:.7;text-transform:uppercase;letter-spacing:.08em}.rk-txt b{font-size:21px;line-height:1.15}
.rk-ach{flex:none;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.08);color:#fff;border-radius:999px;padding:7px 12px;font-size:12.5px;font-weight:600;cursor:pointer;text-align:center}
.rk-bar{height:6px;border-radius:99px;background:rgba(255,255,255,.15);margin:12px 0 6px;overflow:hidden}.rk-bar i{display:block;height:100%;background:linear-gradient(90deg,#f5c542,#f08a24);border-radius:99px}
.rk-next{font-size:12.5px;opacity:.85}
.lv{display:inline-block;margin:2px 0 1px;padding:1px 7px;border-radius:99px;font-size:10.5px;font-weight:700;letter-spacing:.02em;font-style:normal}
.lv0{background:#e3efe3;color:#2e6b34}.lv1{background:#fff1cc;color:#8a6100}.lv2{background:#ffe0cc;color:#a14a00}.lv3{background:#ffd6d6;color:#a01d1d}
.ep .lv{display:table}
.dk-hat.dk-ins{border:0;border-radius:0;width:6.6cqw;height:8.2cqw}.dk-hat.dk-ins .rk-ins{width:100%;height:100%}
.dk-ranktx b{font-size:min(3.15cqw,calc(31cqw / var(--len,8)))!important;overflow:visible!important;text-overflow:clip!important}.dk-rank .dk-ranktx small{white-space:nowrap;letter-spacing:.25cqw}.dk-ranktx small .dk-rankstars{font-style:normal;font-size:inherit;letter-spacing:0;color:#f2be3c}
.dk-profilerank .dk-hat.dk-ins{width:30px;height:38px}
.rk-ins{display:block;overflow:visible;filter:drop-shadow(0 3px 4px rgba(0,0,0,.55))}
.rk-pan{position:fixed;inset:0;z-index:9000;background:rgba(4,3,2,.72);display:flex;align-items:flex-end;justify-content:center;animation:rkfade .2s ease-out}
.rk-in{position:relative;width:min(480px,100%);max-height:90vh;overflow-y:auto;border-radius:18px 18px 0 0;padding:16px 14px calc(22px + env(safe-area-inset-bottom));color:#f2e9d6;
 background:linear-gradient(180deg,rgba(20,14,9,.9),rgba(10,7,4,.97)),url(img/ui/home-desk-v5.jpg) center 40%/cover;border:1px solid rgba(232,214,178,.22);box-shadow:0 -18px 44px rgba(0,0,0,.8);animation:rkup .32s cubic-bezier(.2,.9,.3,1)}
@media(min-width:600px){.rk-pan{align-items:center}.rk-in{border-radius:18px}}
.rk-h{display:flex;align-items:center;gap:10px;margin-bottom:12px}
.rk-h b{font-family:Anton,"Arial Narrow",sans-serif;font-weight:400;font-size:23px;letter-spacing:.5px;text-transform:uppercase}
.rk-x{margin-left:auto;flex:none;width:34px;height:34px;border-radius:50%;border:1px solid rgba(244,236,220,.35);background:rgba(255,255,255,.07);color:#f4ecdc;cursor:pointer;padding:0;font-size:14px}
.rk-id{position:relative;display:flex;gap:14px;align-items:center;padding:16px 14px 14px;border-radius:6px 12px 6px 6px;color:#241a10;
 background:linear-gradient(165deg,rgba(255,238,200,.12),rgba(80,52,20,.18) 80%),url(img/ui/folder-tan.jpg) center/cover;box-shadow:0 12px 24px rgba(0,0,0,.6),inset 0 2px 0 rgba(255,246,224,.5)}
.rk-idbadge{flex:none;width:92px;height:114px}.rk-idbadge .rk-ins{width:100%;height:100%}
.rk-idtx{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.rk-idtx small{font-family:"IBM Plex Mono",monospace;font-weight:700;font-size:11px;letter-spacing:1.6px;color:#6b5434}
.rk-idtx>b{font-family:Anton,"Arial Narrow",sans-serif;font-weight:400;font-size:30px;line-height:1.02;text-transform:uppercase;letter-spacing:.3px}
.rk-idtx em{font-style:italic;font-size:13px;color:#4d3d27}
.rk-idbar{height:8px;border-radius:99px;background:rgba(40,26,12,.22);box-shadow:inset 0 1px 2px rgba(0,0,0,.3);margin:9px 0 5px;overflow:hidden}
.rk-idbar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#9c171e,#e0353b)}
.rk-idnext{font-size:12.5px;color:#3a2c18}.rk-idnext b{font-weight:700}
.rk-stamp{position:absolute;right:10px;top:8px;transform:rotate(6deg);border:2px solid rgba(156,23,30,.75);color:rgba(156,23,30,.85);font-family:"IBM Plex Mono",monospace;font-weight:700;font-size:10px;letter-spacing:1.5px;padding:2px 6px;border-radius:3px}
.rk-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0 4px}
.rk-stats span{display:flex;flex-direction:column;align-items:center;padding:9px 4px;border-radius:10px;background:rgba(255,255,255,.05);border:1px solid rgba(232,214,178,.16);text-align:center}
.rk-stats b{font-family:Anton,"Arial Narrow",sans-serif;font-weight:400;font-size:24px;line-height:1.05;color:#f2be3c}
.rk-stats small{font-size:10.5px;color:#cdbd9c}
.rk-sec{margin:16px 2px 8px;font-family:"IBM Plex Mono",monospace;font-size:11.5px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#d9c9a6;display:flex;justify-content:space-between}
.rk-sec small{font-size:11.5px;color:#a8977a}
.rk-ladder{display:flex;gap:6px;overflow-x:auto;padding:16px 4px 10px;scroll-snap-type:x proximity;scrollbar-width:thin;scrollbar-color:#8a6f45 transparent}
.rk-step{position:relative;flex:0 0 74px;display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 2px 8px;border-radius:10px;text-align:center;scroll-snap-align:center}
.rk-step .rk-ins{width:46px;height:57px}
.rk-step b{font-size:11px;line-height:1.15;font-weight:700}.rk-step small{font-family:"IBM Plex Mono",monospace;font-size:10px;color:#bba98a}
.rk-step.next .rk-ins{filter:grayscale(1) brightness(.38) contrast(1.1)}.rk-step.next b{color:#8c7f6a}
.rk-step.now{background:rgba(229,56,59,.12);box-shadow:inset 0 0 0 1.5px rgba(229,56,59,.7)}
.rk-step.now em{position:absolute;top:-9px;left:50%;transform:translateX(-50%);font-style:normal;font-family:"IBM Plex Mono",monospace;font-size:8.5px;font-weight:700;letter-spacing:1px;color:#fff;background:#b3261e;padding:2px 6px;border-radius:99px;white-space:nowrap}
.rk-meds{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:8px}
.rk-meds li,.rk-pmeds li{display:flex;gap:9px;align-items:center;padding:9px 9px;border-radius:10px;background:rgba(255,255,255,.04);border:1px solid rgba(232,214,178,.12)}
.rk-meds li.on{background:rgba(242,190,60,.08);border-color:rgba(242,190,60,.35)}
.rk-meds li b,.rk-pmeds li b{display:block;font-size:13px;line-height:1.2}.rk-meds li small,.rk-pmeds li small{display:block;font-size:11px;line-height:1.3;color:#bfae8e;margin-top:1px}
.rk-meds li:not(.on) b{color:#a3957d}.rk-meds li:not(.on) small{color:#857862}
.rk-med{flex:none;position:relative;width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;
 background:radial-gradient(circle at 50% 50%,#2a2118 52%,transparent 54%),conic-gradient(from 0deg,#6b6157,#3a332c,#6b6157,#3a332c,#6b6157);box-shadow:0 3px 6px rgba(0,0,0,.6)}
.rk-med i{font-style:normal;font-size:17px;line-height:1;filter:grayscale(1) opacity(.55)}
.rk-med.on{background:radial-gradient(circle at 50% 50%,#3a240c 52%,transparent 54%),conic-gradient(from 20deg,#fff4b8,#d9a426,#7a5208,#e0aa2c,#fff4b8,#a8770e,#fff4b8)}
.rk-med.on i{filter:none}
.rk-med.on::after{content:"";position:absolute;inset:4px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(255,236,180,.45)}
@media(max-width:360px){.rk-meds{grid-template-columns:1fr}.rk-idbadge{width:74px;height:92px}.rk-idtx b{font-size:25px}}
@keyframes rkfade{from{opacity:0}to{opacity:1}}
@keyframes rkup{from{transform:translateY(40px);opacity:.3}to{transform:none;opacity:1}}
.rk-fin{display:flex;flex-direction:column;gap:8px;margin:12px 0}
.rk-up{background:linear-gradient(135deg,#1b2433,#2b1d2b);color:#fff;border-radius:12px;padding:10px 14px;text-align:center}.rk-up small{display:block;font-size:11px;opacity:.75;text-transform:uppercase;letter-spacing:.08em}.rk-up b{font-size:20px}
.rk-new{display:flex;gap:10px;align-items:center;background:#fff7df;border:1px solid #f1dfa6;border-radius:12px;padding:8px 12px}.rk-new>span:first-child{font-size:22px}.rk-new small{display:block;font-size:11px;color:#8a6100;text-transform:uppercase;letter-spacing:.06em}.rk-new b{font-size:14.5px}
.rk-promo{position:fixed;inset:0;z-index:9600;display:flex;align-items:center;justify-content:center;padding:20px;color:#f4ecdc;
 background:radial-gradient(ellipse 70% 50% at 50% 38%,rgba(255,190,110,.22),rgba(0,0,0,0) 60%),#070403;animation:rkfade .3s ease-out}
.rk-promo.out{animation:rkfade .24s reverse forwards}
.rk-pin{width:min(400px,100%);display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;max-height:100%;overflow-y:auto}
.rk-pbadge{position:relative;width:150px;height:186px;margin-bottom:4px;animation:rkdrop .9s cubic-bezier(.2,1.25,.35,1) .15s backwards}
.rk-pbadge::before{content:"";position:absolute;inset:-40px;border-radius:50%;background:radial-gradient(circle,rgba(255,214,140,.35),rgba(255,214,140,0) 65%);animation:rkglow 2.4s ease-in-out 1s infinite alternate}
.rk-pbadge .rk-ins{position:relative;width:100%;height:100%;filter:drop-shadow(0 14px 18px rgba(0,0,0,.75))}
.rk-promo .rk-shine{animation:rkshine 1.4s ease-in-out 1.05s 1 forwards}
@keyframes rkshine{0%{opacity:0;transform:translateX(-60px)}35%{opacity:1}100%{opacity:0;transform:translateX(60px)}}
@keyframes rkdrop{0%{transform:scale(2.3) rotate(-14deg);opacity:0}60%{opacity:1}100%{transform:none}}
@keyframes rkglow{from{opacity:.55;transform:scale(.92)}to{opacity:1;transform:scale(1.05)}}
.rk-pstamp{position:relative;z-index:2;margin-top:-26px;background:rgba(8,5,3,.82);font-family:"IBM Plex Mono",monospace;font-weight:700;font-size:22px;letter-spacing:4px;color:#e5383b;border:3px solid #e5383b;padding:4px 14px;border-radius:4px;transform:rotate(-5deg);
 text-shadow:0 0 12px rgba(229,56,59,.45);animation:rkstamp .45s cubic-bezier(.3,1.6,.5,1) .85s backwards}
.rk-pstamp.small{font-size:15px;letter-spacing:2.5px;animation-delay:.1s;margin:0 0 8px}
@keyframes rkstamp{from{transform:rotate(-5deg) scale(2.6);opacity:0}to{transform:rotate(-5deg) scale(1);opacity:1}}
.rk-pfrom{margin-top:10px;font-size:13px;color:#cdbd9c;animation:rkfade .5s 1.2s backwards}
.rk-pname{font-family:Anton,"Arial Narrow",sans-serif;font-weight:400;font-size:40px;line-height:1;letter-spacing:.5px;text-transform:uppercase;animation:rkfade .5s 1.3s backwards}
.rk-pmotto{font-size:14px;color:#d8c9ad;animation:rkfade .5s 1.45s backwards}
.rk-pmeds{list-style:none;margin:14px 0 0;padding:0;display:flex;flex-direction:column;gap:8px;width:100%;text-align:left}
.rk-pmeds li{background:rgba(242,190,60,.08);border-color:rgba(242,190,60,.35);animation:rkup .45s cubic-bezier(.2,.9,.3,1) backwards;animation-delay:calc(1.6s + var(--k)*.2s)}
.rk-promo:not(.up) .rk-pmeds li{animation-delay:calc(.35s + var(--k)*.2s)}
.rk-pgo{margin-top:18px;border:0;border-radius:999px;padding:12px 26px;background:linear-gradient(180deg,#d92b31,#9c171e);color:#fff;font-family:Anton,"Arial Narrow",sans-serif;font-size:17px;letter-spacing:.8px;cursor:pointer;box-shadow:0 4px 0 #5f0810,0 10px 20px rgba(0,0,0,.5);animation:rkfade .4s 1.7s backwards}
.rk-promo:not(.up) .rk-pgo{animation-delay:.6s}
.rk-promo.rm *,.rk-promo.rm{animation:none!important}
@media(prefers-reduced-motion:reduce){.rk-pan,.rk-in{animation:none}}
`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
const oldMake=window.makeCode,oldRead=window.readCode;
window.makeCode=function(){const c=oldMake.apply(this,arguments);const m=XA.reduce((v,id,i)=>v|(got().some(a=>a[0]===id)?1<<i:0),0);return m?c+"-"+m.toString(36).toUpperCase():c;};
window.readCode=function(txt){const t=String(txt).toUpperCase().replace(/\s+/g,"");const i=t.lastIndexOf("-");
 if(i<0)return oldRead.call(this,txt);
 const ok=oldRead.call(this,t.slice(0,i));if(!ok)return false;
 const m=parseInt(t.slice(i+1),36);if(m>=0&&m<32){XA.forEach((id,k)=>{if(m&(1<<k))SAVE.ach[id]=1;});if(typeof store==="function")store();if(typeof cloudPush==="function")cloudPush();}
 return true;};
window.RANK={stars,rankOf,got,ACH,RANKS,level,insignia,
 mergeAch(o){let ch=false;Object.keys(o).forEach(k=>{if(o[k]&&!SAVE.ach[k]){SAVE.ach[k]=1;ch=true;}});return ch;},
 achDiff(o){return Object.keys(SAVE.ach).some(k=>SAVE.ach[k]&&!o[k]);},
 mergePf(o){let ch=false;Object.keys(o).forEach(n=>{const p=o[n];if(p&&typeof p==="object"&&keepBest(n,{h:+p.h||0,w:+p.w||0,t:+p.t||0}))ch=true;});return ch;},
 pfDiff(o){return Object.keys(SAVE.pf).some(n=>!o[n]||better(o[n],SAVE.pf[n]));}};
try{if(remember()&&typeof store==="function")store();}catch(e){}
if(typeof onMenu==="function"&&onMenu())try{renderMenu();}catch(e){}
})();
