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
/* quadro del grado nel menu principale */
function card(){const st=stars(),i=rankOf(st),nx=RANKS[i+1],g=got().length;
 const pct=nx?Math.round((st-RANKS[i][0])/(nx[0]-RANKS[i][0])*100):100;
 return `<div class="rk" role="group" aria-label="${T("Il tuo grado","Your rank")}"><div class="rk-top"><span class="rk-badge" aria-hidden="true">${"★".repeat(Math.min(3,Math.ceil((i+1)/3)))}</span><span class="rk-txt"><small>${T("Il tuo grado","Your rank")}</small><b>${rname(i)}</b></span><button type="button" class="rk-ach" data-rkach>${T("Traguardi","Milestones")} ${g}/${ACH.length}</button></div>
 <div class="rk-bar"><i style="width:${pct}%"></i></div><small class="rk-next">${nx?`${st} ${T("stelle","stars")} · ${T(`ancora ${nx[0]-st} per diventare`,`${nx[0]-st} more to become`)} <b>${T(nx[1],nx[2])}</b>`:`${st} ${T("stelle","stars")} · ${T("grado massimo","top rank")}`}</small></div>`;}
function panel(){const ok=new Set(got().map(a=>a[0]));
 return `<div class="rk-pan" role="dialog" aria-modal="true" aria-label="${T("Traguardi","Milestones")}"><div class="rk-in"><div class="rk-h"><b>${T("Traguardi","Milestones")}</b><span>${ok.size}/${ACH.length}</span><button type="button" class="rk-x" data-rkx aria-label="${T("Chiudi","Close")}">✕</button></div>
 <div class="rk-ranks">${RANKS.map((r,k)=>`<span class="${stars()>=r[0]?"on":""}">${T(r[1],r[2])}<small>${r[0]}★</small></span>`).join("")}</div>
 <ul>${ACH.map(a=>`<li class="${ok.has(a[0])?"on":""}"><span class="rk-ic" aria-hidden="true">${ok.has(a[0])?a[1]:"🔒"}</span><span><b>${esc(a[2])}</b><small>${esc(a[3])}</small></span></li>`).join("")}</ul></div></div>`;}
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
  nw.forEach(a=>{h+=`<div class="rk-new"><span aria-hidden="true">${a[1]}</span><span><small>${T("Traguardo sbloccato","Milestone unlocked")}</small><b>${esc(a[2])}</b></span></div>`;});
  const c=document.getElementById("card");if(h&&c){const acts=c.querySelector(".acts");(acts?acts:c).insertAdjacentHTML(acts?"beforebegin":"beforeend",`<div class="rk-fin">${h}</div>`);}
 }}catch(e){}
 return r;};
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-rkach]");if(!b)return;e.stopPropagation();
 document.body.insertAdjacentHTML("beforeend",panel());const x=document.querySelector(".rk-x");if(x)x.focus();},true);
document.addEventListener("click",e=>{const p=e.target.closest&&(e.target.closest("[data-rkx]")||(e.target.classList&&e.target.classList.contains("rk-pan")&&e.target));if(!p)return;e.stopPropagation();
 document.querySelectorAll(".rk-pan").forEach(x=>x.remove());},true);
document.addEventListener("keydown",e=>{if(e.key==="Escape")document.querySelectorAll(".rk-pan").forEach(x=>x.remove());});
const css=`.rk{background:linear-gradient(135deg,#1b2433,#2b1d2b);color:#fff;border-radius:16px;padding:14px 16px 12px;margin:0 0 14px;box-shadow:0 8px 24px rgba(0,0,0,.25)}
.rk-top{display:flex;align-items:center;gap:12px}
.rk-badge{flex:none;width:46px;height:46px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffe9a8,#d4a017 60%,#8a6508);color:#4a3200;display:flex;align-items:center;justify-content:center;font-size:12px;letter-spacing:-1px;box-shadow:inset 0 -3px 6px rgba(0,0,0,.25)}
.rk-txt{flex:1;min-width:0;display:flex;flex-direction:column}.rk-txt small{font-size:11.5px;opacity:.7;text-transform:uppercase;letter-spacing:.08em}.rk-txt b{font-size:21px;line-height:1.15}
.rk-ach{flex:none;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.08);color:#fff;border-radius:999px;padding:7px 12px;font-size:12.5px;font-weight:600;cursor:pointer;text-align:center}
.rk-bar{height:6px;border-radius:99px;background:rgba(255,255,255,.15);margin:12px 0 6px;overflow:hidden}.rk-bar i{display:block;height:100%;background:linear-gradient(90deg,#f5c542,#f08a24);border-radius:99px}
.rk-next{font-size:12.5px;opacity:.85}
.lv{display:inline-block;margin:2px 0 1px;padding:1px 7px;border-radius:99px;font-size:10.5px;font-weight:700;letter-spacing:.02em;font-style:normal}
.lv0{background:#e3efe3;color:#2e6b34}.lv1{background:#fff1cc;color:#8a6100}.lv2{background:#ffe0cc;color:#a14a00}.lv3{background:#ffd6d6;color:#a01d1d}
.ep .lv{display:table}
.rk-pan{position:fixed;inset:0;z-index:9000;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center}
.rk-in{background:#f7f4ee;color:#1d1b18;width:min(460px,100%);max-height:86vh;overflow-y:auto;border-radius:18px 18px 0 0;padding:16px 16px calc(20px + env(safe-area-inset-bottom))}
@media(min-width:600px){.rk-pan{align-items:center}.rk-in{border-radius:18px}}
.rk-h{display:flex;align-items:center;gap:10px;margin-bottom:10px}.rk-h b{font-size:19px}.rk-h span{color:#8a8378;font-size:14px}
.rk-x{margin-left:auto;border:0;background:#e6e1d8;width:30px;height:30px;border-radius:50%;cursor:pointer;text-align:center;padding:0;font-size:14px}
.rk-ranks{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px}.rk-ranks span{font-size:12px;padding:4px 9px;border-radius:99px;background:#e9e4da;color:#9a9285}.rk-ranks span.on{background:#1b2433;color:#fff}.rk-ranks small{margin-left:4px;opacity:.7}
.rk-in ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:7px}
.rk-in li{display:flex;gap:11px;align-items:center;background:#fff;border-radius:12px;padding:9px 11px;opacity:.55}.rk-in li.on{opacity:1}
.rk-ic{flex:none;width:34px;height:34px;border-radius:10px;background:#f0ebe2;display:flex;align-items:center;justify-content:center;font-size:18px}
.rk-in li b{display:block;font-size:14.5px}.rk-in li small{display:block;font-size:12.5px;color:#6d665b}
.rk-fin{display:flex;flex-direction:column;gap:8px;margin:12px 0}
.rk-up{background:linear-gradient(135deg,#1b2433,#2b1d2b);color:#fff;border-radius:12px;padding:10px 14px;text-align:center}.rk-up small{display:block;font-size:11px;opacity:.75;text-transform:uppercase;letter-spacing:.08em}.rk-up b{font-size:20px}
.rk-new{display:flex;gap:10px;align-items:center;background:#fff7df;border:1px solid #f1dfa6;border-radius:12px;padding:8px 12px}.rk-new>span:first-child{font-size:22px}.rk-new small{display:block;font-size:11px;color:#8a6100;text-transform:uppercase;letter-spacing:.06em}.rk-new b{font-size:14.5px}`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
const oldMake=window.makeCode,oldRead=window.readCode;
window.makeCode=function(){const c=oldMake.apply(this,arguments);const m=XA.reduce((v,id,i)=>v|(got().some(a=>a[0]===id)?1<<i:0),0);return m?c+"-"+m.toString(36).toUpperCase():c;};
window.readCode=function(txt){const t=String(txt).toUpperCase().replace(/\s+/g,"");const i=t.lastIndexOf("-");
 if(i<0)return oldRead.call(this,txt);
 const ok=oldRead.call(this,t.slice(0,i));if(!ok)return false;
 const m=parseInt(t.slice(i+1),36);if(m>=0&&m<32){XA.forEach((id,k)=>{if(m&(1<<k))SAVE.ach[id]=1;});if(typeof store==="function")store();if(typeof cloudPush==="function")cloudPush();}
 return true;};
window.RANK={stars,rankOf,got,ACH,RANKS,level,
 mergeAch(o){let ch=false;Object.keys(o).forEach(k=>{if(o[k]&&!SAVE.ach[k]){SAVE.ach[k]=1;ch=true;}});return ch;},
 achDiff(o){return Object.keys(SAVE.ach).some(k=>SAVE.ach[k]&&!o[k]);},
 mergePf(o){let ch=false;Object.keys(o).forEach(n=>{const p=o[n];if(p&&typeof p==="object"&&keepBest(n,{h:+p.h||0,w:+p.w||0,t:+p.t||0}))ch=true;});return ch;},
 pfDiff(o){return Object.keys(SAVE.pf).some(n=>!o[n]||better(o[n],SAVE.pf[n]));}};
try{if(remember()&&typeof store==="function")store();}catch(e){}
if(typeof onMenu==="function"&&onMenu())try{renderMenu();}catch(e){}
})();
