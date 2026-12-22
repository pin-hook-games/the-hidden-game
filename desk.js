/* Menu «scrivania del detective».
   Scrivania: giornale (caso del giorno), tesserino (grado e traguardi), taccuino (caso di prova), telefono (caso in corso)
   e il fascicolo aperto del caso scelto, con GIOCA.
   Schedario di metallo: 4 cassetti, uno per tipo di caso. Si tira un cassetto e dentro ci sono le 20 cartelle sospese:
   si tocca una cartella e il fascicolo si apre sulla scrivania.
   Foto dei materiali in img/ui/ (desk.jpg, cabinet.jpg, drawer.jpg, folder.png, dossier.png, map.png): se mancano,
   restano i materiali disegnati qui sotto. Bilingue tramite <html lang>. Si carica dopo engine.js e rank.js. */
(function(){
const EN=(document.documentElement.lang||"").toLowerCase().indexOf("en")===0;
const T=(it,en)=>EN?en:it;
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const N3=n=>String(((n-1)%20)+1).padStart(3,"0");
let VIEW="desk",DRAWER=null,SEL=null,PICKED=false,ANIM="";
const catOf=n=>CATS.find(c=>n>=c.from&&n<c.from+20);
const epsIn=c=>Array.from({length:20},(_,i)=>c.from+i);
const lvl=n=>window.RANK?RANK.level(n):0;
const lvName=l=>l?T("Livello ","Level ")+l:T("Livello base","Base level");
/* il caso suggerito: quello in corso, altrimenti il primo da aprire della categoria più avanti */
function suggested(){if(SAVE.cur&&EPISODES[SAVE.cur.ep]&&SAVE.cur.ep<=80)return SAVE.cur.ep;
 let pick=null;CATS.forEach(c=>{const ns=epsIn(c).filter(n=>EPISODES[n]);const nx=ns.find(n=>canPlay(n)&&!isDone(n));const d=ns.filter(isDone).length;if(nx&&(!pick||d>pick.d))pick={n:nx,d};});
 return pick?pick.n:1;}
function photoOf(n){const t=typeof thumb==="function"?thumb(n):"";return t;}
/* ---------- pezzi della scrivania ---------- */
function news(){const n=window.DAILY&&DAILY.today();if(!n)return "";const s=SEASON[n-1]||[];const done=DAILY.doneToday&&DAILY.doneToday(),st=DAILY.streakAlive?DAILY.streakAlive():0;
 const d=new Date(),day=d.toLocaleDateString(EN?"en-GB":"it-IT",{weekday:"long",day:"numeric",month:"long"});
 const mid=new Date(d);mid.setHours(24,0,0,0);const left=Math.max(0,mid-d),hh=Math.floor(left/36e5),mm=Math.floor(left%36e5/6e4);
 return `<button type="button" class="dk-news" data-act="play" data-n="${n}" aria-label="${T("Caso del giorno","Daily case")}: ${esc(s[0])}">
 <span class="dk-mast">${T("La Notte","The Night Post")}</span><span class="dk-dl"><span>${esc(day)}</span><span>${T("caso del giorno","daily case")}</span></span>
 <span class="dk-kick">${esc((s[2]||"").toUpperCase())}</span><span class="dk-head">${esc(s[0]||"")}</span>
 <span class="dk-ph">${photoOf(n)}</span><span class="dk-txt">${esc(s[1]||"")}. ${T("Uguale per tutti, cambia a mezzanotte.","Same for everyone, changes at midnight.")}</span>
 <span class="dk-foot"><span>${st?"🔥 "+T("serie ","streak ")+st+" · ":""}${T("nuovo tra","new in")} ${hh}h ${String(mm).padStart(2,"0")}m</span><span class="dk-cta">${done?T("RIGIOCA","REPLAY"):T("GIOCA","PLAY")} ›</span></span></button><span class="dk-pin" style="left:46%;top:-6px"></span>`;}
function badge(){const st=window.RANK?RANK.stars():0,i=window.RANK?RANK.rankOf(st):0,nx=window.RANK&&RANK.RANKS[i+1];
 const nm=window.RANK?T(RANK.RANKS[i][1],RANK.RANKS[i][2]):"";const pct=nx?Math.round((st-RANK.RANKS[i][0])/(nx[0]-RANK.RANKS[i][0])*100):100;
 return `<button type="button" class="dk-badge" data-rkach aria-label="${T("Grado e traguardi","Rank and milestones")}"><svg class="dk-shield" viewBox="0 0 40 48" aria-hidden="true"><defs><linearGradient id="dkg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe7a3"/><stop offset=".5" stop-color="#d4a017"/><stop offset="1" stop-color="#7a5608"/></linearGradient></defs><path d="M20 2 L37 9 V24 C37 35 29 42 20 46 C11 42 3 35 3 24 V9 Z" fill="url(#dkg)" stroke="#5c4006" stroke-width="1.2"/><path d="M20 13 l2.6 6 6.4.5-4.9 4.2 1.6 6.3L20 26.6 14.3 30l1.6-6.3L11 19.5l6.4-.5z" fill="#7a5608"/></svg>
 <span class="dk-card"><small>${T("GRADO","RANK")}</small><b>${esc(nm.toUpperCase())}</b><i><em style="width:${pct}%"></em></i><span>${st}★ · ${window.RANK?RANK.got().length+"/"+RANK.ACH.length:""}</span></span></button>`;}
function note(){if(!EPISODES[81])return "";return `<button type="button" class="dk-note" data-act="play" data-n="81"><b>${T("Come si gioca","How to play")}</b><span>${T("caso di prova · 2 min","practice case · 2 min")}${isDone(81)?" ✓":""}</span></button>`;}
function phone(){const c=SAVE.cur&&EPISODES[SAVE.cur.ep]&&curOf(SAVE.cur.ep);const d=new Date();
 if(!c)return `<div class="dk-phone" aria-hidden="true"><span class="dk-scr"><small>${d.toLocaleDateString(EN?"en-GB":"it-IT",{weekday:"long"})}</small><b class="dk-clock">${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}</b></span></div>`;
 const n=c.ep,s=SEASON[n-1]||[],E2=EPISODES[n];
 return `<button type="button" class="dk-phone" data-act="play" data-n="${n}" aria-label="${T("Riprendi","Resume")}: ${esc(s[0])}"><span class="dk-scr"><small>${T("RIPRENDI","RESUME")}</small><b>${esc(s[0])}</b><span class="dk-q">${T("Domanda","Question")} ${Math.min(c.qi+1,E2.qs.length)} ${T("di","of")} ${E2.qs.length}${E2.timer?" · "+fmt(Math.max(0,c.left|0)):""}</span><span class="dk-go">${T("Continua","Continue")} ›</span></span></button>`;}
function dossier(n){const ep=EPISODES[n];if(!ep)return "";const s=SEASON[n-1]||[],c=catOf(n),ok=canPlay(n),b=best(n),cu=curOf(n);
 const pf=SAVE.pf&&SAVE.pf[n],min=ep.timer?Math.round(ep.timer/60):0;
 return `<div class="dk-dos ${ANIM}" role="group" aria-label="${T("Fascicolo","Case file")} ${N3(n)}">
 <div class="dk-dl-l"><span class="dk-clip" aria-hidden="true"></span><span class="dk-polar">${photoOf(n)}</span><span class="dk-hand">${esc(c?c.name:"")}</span></div>
 <div class="dk-dl-r"><small>${T("CASO","CASE")} ${N3(n)}</small><b>${esc(s[0]||"")}</b><p>${esc(s[1]||"")}</p>
 <dl><dt>${T("Luogo","Place")}</dt><dd>${esc(s[2]||"")}</dd><dt>${T("Difficoltà","Difficulty")}</dt><dd><span class="lv lv${lvl(n)}">${lvName(lvl(n))}</span></dd>${min?`<dt>${T("Tempo","Time")}</dt><dd>${min} min</dd>`:""}${b?`<dt>${T("Risultato","Best")}</dt><dd class="dk-stars">${"★".repeat(b)}${"☆".repeat(3-b)}${pf&&pf.h===0?" · "+T("senza aiuti","no hints"):""}</dd>`:""}</dl>
 ${ok?`<button type="button" class="dk-play" data-act="play" data-n="${n}">${cu?T("RIPRENDI","RESUME"):b?T("RIGIOCA","REPLAY"):T("GIOCA","PLAY")} ›</button>`:`<span class="dk-lock">🔒 ${T("Chiudi prima il caso","Close case")} ${N3(n-1)}${EN?" first":""}</span>`}
 ${isDone(n)?`<span class="dk-stamp">${T("CHIUSO","CLOSED")}</span>`:""}</div></div>`;}
function cabinetFront(){const c=SEL&&catOf(SEL);return `<button type="button" class="dk-cabfront" data-dk="cab" aria-label="${T("Apri lo schedario dei casi","Open the case cabinet")}"><span class="dk-holder">${T("Schedario casi","Case cabinet")}</span><span class="dk-handle"></span><small>${T("TIRA PER SCEGLIERE UN CASO","PULL TO PICK A CASE")}</small></button>`;}
function desk(){if(!PICKED||!EPISODES[SEL])SEL=suggested();
 return `<div class="dk dk-deskv"><div class="dk-top"><div class="dk-brand">DETECTIVE ON <span>DUTY</span><small>${T("AGENZIA INVESTIGATIVA · INCARICHI RISERVATI","PRIVATE INVESTIGATIONS · CLASSIFIED CASES")}</small></div>${badge()}</div>
 <div class="dk-row"><div class="dk-newsw">${news()}</div><div class="dk-side">${note()}${phone()}</div></div>
 <div class="dk-open"><span class="dk-map" aria-hidden="true"></span>${dossier(SEL)}</div>
 ${cabinetFront()}</div>`;}
/* ---------- schedario ---------- */
function cabinet(){return `<div class="dk dk-cabv"><div class="dk-bar"><button type="button" class="dk-back" data-dk="desk">‹ ${T("Scrivania","Desk")}</button><b>${T("Schedario","Cabinet")}</b></div>
 <div class="dk-cab">${CATS.map((c,i)=>{const ns=epsIn(c).filter(n=>EPISODES[n]),d=ns.filter(isDone).length,st=ns.reduce((a,n)=>a+best(n),0);
  return `<button type="button" class="dk-drw" data-dk="drawer:${c.id}" style="--i:${i}"><span class="dk-holder"><b>${esc(c.name)}</b><small>${d}/${ns.length} · ${st}★</small></span><span class="dk-handle"></span></button>`;}).join("")}</div>
 <p class="dk-hint">${T("Tira un cassetto: dentro ci sono i fascicoli","Pull a drawer: the case files are inside")}</p></div>`;}
function drawer(id){const c=CATS.find(x=>x.id===id);if(!c)return cabinet();const ns=epsIn(c);
 return `<div class="dk dk-drv"><div class="dk-bar"><button type="button" class="dk-back" data-dk="cab">‹ ${T("Schedario","Cabinet")}</button><b>${esc(c.name)}</b></div>
 <div class="dk-in" role="list">${ns.map((n,k)=>{const ep=EPISODES[n],s=SEASON[n-1]||[],ok=canPlay(n),b=best(n),cu=curOf(n);
  const state=!ep?`<i class="dk-soon">${T("in arrivo","coming")}</i>`:cu?`<i class="dk-st blue">${T("IN CORSO","IN PROGRESS")}</i>`:isDone(n)?`<i class="dk-st">${T("CHIUSO","CLOSED")} ${"★".repeat(b)}</i>`:ok?`<i class="dk-st green">${T("DA APRIRE","NEW")}</i>`:`<i class="dk-st lock">🔒</i>`;
  return `<button type="button" role="listitem" class="dk-hf${ok?"":" locked"}${SEL===n?" sel":""}" data-dk="pick:${n}" ${ep?"":"disabled"} style="--k:${k}"><span class="dk-tab" style="left:${8+(k%4)*22}%">${N3(n)}</span><span class="dk-hft"><b>${esc(s[0]||T("In preparazione","Coming soon"))}</b><small>${esc(s[2]||"")} · ${lvName(lvl(n))}</small></span>${state}</button>`;}).join("")}</div>
 <div class="dk-drfront"><span class="dk-holder">${esc(c.name)}</span><span class="dk-handle"></span></div></div>`;}
/* ---------- disegno nel menu ---------- */
function paint(){const m=document.getElementById("menu"),inn=m&&m.querySelector(".menu-in");if(!inn)return;
 m.classList.add("dk-on");let host=document.getElementById("desk");
 if(!host){host=document.createElement("div");host.id="desk";const sv=document.getElementById("saves");inn.insertBefore(host,sv);}
 host.innerHTML=VIEW==="cab"?cabinet():VIEW.startsWith("drawer:")?drawer(VIEW.slice(7)):desk();ANIM="";}
const oldMenu=window.renderMenu;
window.renderMenu=function(){const r=oldMenu.apply(this,arguments);try{paint();}catch(e){console.error(e);}return r;};
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-dk]");if(!b)return;e.stopPropagation();
 const a=b.dataset.dk;
 if(a==="desk"||a==="cab"){VIEW=a;}
 else if(a.startsWith("drawer:")){VIEW=a;}
 else if(a.startsWith("pick:")){const n=+a.slice(5);if(!EPISODES[n])return;SEL=n;PICKED=true;VIEW="desk";ANIM="dk-in-anim";}
 try{if(window.SOUND)SOUND.sfx(a.startsWith("drawer")?"tap":"tap");}catch(x){}
 paint();const m=document.getElementById("menu");if(m)m.scrollTop=0;},true);
/* dalla vecchia vista di categoria (es. «Riprendi»): torna alla scrivania */
const css=`
.menu.dk-on{background:#1c120b url(img/ui/desk.jpg) center top/cover no-repeat;background-color:#2b1a0f}
.menu.dk-on::before{content:"";position:fixed;inset:0;pointer-events:none;background:radial-gradient(ellipse 80% 55% at 40% 28%,rgba(255,190,110,.22),rgba(0,0,0,0) 60%),radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 50%,rgba(0,0,0,.65) 100%)}
.menu.dk-on .menu-in>*:not(#desk):not(#saves):not(.langsw){display:none!important}
.menu.dk-on .menu-in{position:relative;z-index:1}
.dk{position:relative;color:#f1ece2;font-family:"IBM Plex Sans",sans-serif}
.dk button{font:inherit;color:inherit;cursor:pointer}
.dk-top{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:12px}
.dk-brand{font-family:"Bricolage Grotesque",sans-serif;font-weight:800;font-size:30px;letter-spacing:.5px;line-height:1;text-shadow:0 2px 8px rgba(0,0,0,.6)}
.dk-brand span{color:#e5383b}.dk-brand small{display:block;margin-top:6px;font-family:"IBM Plex Mono",monospace;font-weight:400;font-size:10.5px;letter-spacing:.6px;color:#d8c9ad}
.dk-badge{flex:none;position:relative;width:136px;height:84px;border:1px dashed rgba(230,200,160,.35);outline:2px solid #2a170d;border-radius:9px;background:#3b2214 linear-gradient(145deg,rgba(255,255,255,.08),rgba(0,0,0,.25));transform:rotate(3deg);box-shadow:0 10px 18px rgba(0,0,0,.55);padding:0;text-align:left}
.dk-shield{position:absolute;left:8px;top:16px;width:36px;height:44px}
.dk-card{position:absolute;right:7px;top:7px;width:78px;height:68px;border-radius:4px;padding:6px;color:#222;background:#efe6d2}
.dk-card small{display:block;font-family:"IBM Plex Mono",monospace;font-size:8.5px;color:#7a6b55}.dk-card b{display:block;font-family:"Bricolage Grotesque";font-size:12px;margin:1px 0 4px;line-height:1.05}
.dk-card i{display:block;height:4px;background:#d9cdb5;border-radius:2px;margin-bottom:4px}.dk-card em{display:block;height:100%;background:#b3261e;border-radius:2px}.dk-card>span{font-size:9.5px;color:#5f513e}
.dk-row{display:flex;gap:12px;align-items:flex-start}
.dk-newsw{position:relative;flex:1.35;min-width:0}
.dk-news{display:block;width:100%;text-align:left;border:0;padding:9px 10px 34px;background:#efe6d2 url(img/ui/paper.jpg) center/cover;color:#1c1a16!important;transform:rotate(-2.5deg);box-shadow:0 10px 18px rgba(0,0,0,.55);position:relative;overflow:hidden}
.dk-mast{display:block;text-align:center;font-family:Georgia,"Times New Roman",serif;font-weight:700;font-size:18px;border-bottom:2px solid #1c1a16;padding-bottom:2px}
.dk-dl{display:flex;justify-content:space-between;font-family:"IBM Plex Mono",monospace;font-size:8.5px;border-bottom:1px solid #1c1a16;padding:2px 0;margin-bottom:5px;text-transform:uppercase}
.dk-kick{display:block;font-size:9px;font-weight:600;color:#b3261e;letter-spacing:1px}
.dk-head{display:block;font-family:Georgia,serif;font-weight:700;font-size:18px;line-height:1.05;margin:2px 0 6px}
.dk-ph{float:left;width:42%;aspect-ratio:4/3;margin:2px 7px 2px 0;overflow:hidden;filter:grayscale(1) contrast(1.15) sepia(.15)}
.dk-ph img,.dk-ph svg{width:100%;height:100%;object-fit:cover;display:block}
.dk-txt{display:block;font-family:Georgia,serif;font-size:10.5px;line-height:1.3;color:#2c2924}
.dk-foot{position:absolute;left:10px;right:8px;bottom:7px;display:flex;justify-content:space-between;align-items:center;font-family:"IBM Plex Mono",monospace;font-size:9px;color:#6a5f4e}
.dk-cta{font-family:"IBM Plex Sans";font-weight:600;font-size:11px;background:#b3261e;color:#fff;padding:4px 9px;border-radius:2px}
.dk-pin{position:absolute;width:13px;height:13px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#ff7a6e,#c1121f 60%,#6d0a10);box-shadow:2px 3px 3px rgba(0,0,0,.5);z-index:3}
.dk-side{flex:1;display:flex;flex-direction:column;gap:14px;min-width:0}
.dk-note{position:relative;border:0;text-align:left;padding:16px 10px 8px 14px;background:#f6f1e2;background-image:repeating-linear-gradient(transparent 0 15px,rgba(80,120,190,.35) 15px 16px);border-left:3px solid rgba(200,70,70,.45);transform:rotate(-4deg);box-shadow:0 8px 14px rgba(0,0,0,.5);color:#1d3c8a!important}
.dk-note::before{content:"";position:absolute;left:0;right:0;top:-6px;height:11px;background:repeating-linear-gradient(90deg,transparent 0 6px,#9aa0a6 6px 9px,transparent 9px 14px)}
.dk-note b{display:block;font-family:"Comic Relief","Comic Sans MS","Segoe Print",cursive;font-size:15px}.dk-note span{font-family:"Comic Relief","Comic Sans MS",cursive;font-size:11px}
.dk-phone{display:block;width:100%;max-width:150px;align-self:center;aspect-ratio:9/13;border-radius:18px;background:#0b0b0d;padding:6px;border:1px solid #333;transform:rotate(6deg);box-shadow:0 12px 20px rgba(0,0,0,.6);text-align:left}
.dk-scr{display:flex;flex-direction:column;height:100%;border-radius:13px;background:linear-gradient(170deg,#1d2c44,#0c1220);padding:12px 9px;color:#fff;box-shadow:0 0 22px rgba(90,150,255,.22)}
.dk-scr small{font-size:8.5px;color:#9fb3d1;letter-spacing:.6px;text-transform:uppercase}.dk-scr b{font-size:13px;margin:3px 0 6px;line-height:1.15}.dk-clock{font-size:30px!important;font-weight:300;margin-top:8px!important}
.dk-q{font-size:9px;color:#c6d3e6}.dk-go{margin-top:auto;background:#e5383b;border-radius:99px;text-align:center;font-size:10px;font-weight:600;padding:5px 0}
.dk-open{position:relative;margin:22px 0 18px;min-height:250px}
.dk-map{position:absolute;inset:-10px -6px auto auto;width:62%;height:180px;background:url(img/ui/map.png) center/contain no-repeat;opacity:.55;transform:rotate(6deg)}
.dk-dos{position:relative;display:flex;border-radius:4px 8px 8px 4px;background:#c9a45f url(img/ui/dossier.png) center/100% 100% no-repeat;box-shadow:0 14px 26px rgba(0,0,0,.6);transform:rotate(-1deg);min-height:240px;color:#1c1712}
.dk-dos::after{content:"";position:absolute;left:50%;top:6px;bottom:6px;width:2px;background:rgba(80,50,10,.25)}
.dk-dl-l{position:relative;flex:1;padding:22px 10px 12px}
.dk-polar{display:block;width:92%;aspect-ratio:4/3;margin:0 auto;border:5px solid #f3efe6;border-bottom-width:14px;transform:rotate(-3deg);box-shadow:0 3px 7px rgba(0,0,0,.45);overflow:hidden;background:#222}
.dk-polar img,.dk-polar svg{width:100%;height:100%;object-fit:cover;display:block;filter:sepia(.2) contrast(1.05)}
.dk-clip{position:absolute;left:30%;top:8px;width:12px;height:30px;border:2.5px solid #c2c5ca;border-radius:7px;border-bottom-color:transparent;z-index:2;transform:rotate(-3deg)}
.dk-hand{display:block;margin-top:10px;font-family:"Comic Relief","Comic Sans MS",cursive;font-weight:700;font-size:15px;text-align:center;color:#1d1a15}
.dk-dl-r{position:relative;flex:1.15;padding:16px 12px 12px 14px;font-family:"IBM Plex Mono",monospace}
.dk-dl-r small{font-size:10px;letter-spacing:1px;color:#5a4a30}.dk-dl-r>b{display:block;font-size:15px;line-height:1.15;margin:3px 0 4px}
.dk-dl-r p{margin:0 0 6px;font-size:11px;line-height:1.3;color:#3d3326}
.dk-dl-r dl{display:grid;grid-template-columns:auto 1fr;gap:2px 7px;margin:0 0 10px;font-size:10.5px}.dk-dl-r dt{color:#7a6a50}.dk-dl-r dd{margin:0}
.dk-stars{color:#b3261e}
.dk-play{display:inline-block;border:0;background:#b3261e;color:#fff!important;font-family:"IBM Plex Sans";font-weight:600;font-size:14px;letter-spacing:.5px;padding:9px 16px;border-radius:3px;box-shadow:0 3px 0 #6d140f}
.dk-lock{display:inline-block;font-size:11px;background:rgba(0,0,0,.12);padding:6px 8px;border-radius:3px}
.dk-stamp{position:absolute;right:10px;top:12px;border:2px solid #b3261e;color:#b3261e;font-weight:700;font-size:11px;padding:1px 5px;transform:rotate(12deg);opacity:.85}
.dk-cabfront{position:relative;margin-top:8px;display:block;width:100%;height:96px;border:0;border-top:2px solid #e7e9ec;border-radius:6px;background:url(img/ui/cabinet-front.jpg) center/cover,linear-gradient(180deg,#d3d6da,#9a9ea4 10%,#b8bbc0 55%,#8e9298);box-shadow:0 -6px 20px rgba(0,0,0,.55),0 10px 20px rgba(0,0,0,.5);z-index:4}
.dk-holder{position:absolute;left:50%;top:12px;transform:translateX(-50%);min-width:170px;height:30px;padding:0 12px;border:2px solid #74787e;border-radius:3px;background:#efe6d2;font-family:"Comic Relief","Comic Sans MS",cursive;font-size:15px;line-height:26px;text-align:center;color:#1d1a15;box-shadow:inset 0 2px 3px rgba(0,0,0,.25);white-space:nowrap}
.dk-handle{position:absolute;left:50%;top:52px;transform:translateX(-50%);width:118px;height:16px;border-radius:9px;background:linear-gradient(180deg,#f1f2f4,#8f949b);box-shadow:0 4px 6px rgba(0,0,0,.45)}
.dk-cabfront small{position:absolute;left:0;right:0;bottom:6px;font-size:9.5px;font-weight:600;letter-spacing:1px;color:#33363b;text-align:center}
.dk-bar{display:flex;align-items:center;gap:12px;margin-bottom:14px}.dk-bar b{font-family:"Bricolage Grotesque";font-size:22px;font-weight:800;letter-spacing:.5px}
.dk-back{border:1px solid rgba(255,255,255,.3);background:rgba(0,0,0,.3);border-radius:99px;padding:6px 12px;font-size:13px}
.dk-cab{display:flex;flex-direction:column;gap:6px;padding:10px;border-radius:6px;background:url(img/ui/cabinet.jpg) center/cover,linear-gradient(90deg,#7d8188,#c4c7cc 6%,#aeb2b8 50%,#c4c7cc 94%,#7d8188);box-shadow:0 18px 34px rgba(0,0,0,.65)}
.dk-drw{position:relative;height:112px;border:0;border-radius:4px;background:linear-gradient(180deg,#d6d9dd,#a0a4aa);box-shadow:inset 0 -3px 0 #6c7076,0 2px 0 rgba(255,255,255,.4);transition:transform .2s}
.dk-drw:active{transform:translateY(4px)}
.dk-drw .dk-holder{height:40px;line-height:1.1;padding-top:3px}.dk-drw .dk-holder b{display:block;font-size:16px}.dk-drw .dk-holder small{display:block;font-family:"IBM Plex Mono",monospace;font-size:10px;color:#5a4a30}
.dk-drw .dk-handle{top:66px}
.dk-hint{text-align:center;font-size:12.5px;color:#d8c9ad;margin:12px 0 0}
.dk-drv{animation:dkpull .35s cubic-bezier(.2,.9,.3,1)}
@keyframes dkpull{from{transform:translateY(40px);opacity:.3}to{transform:none;opacity:1}}
.dk-in{position:relative;padding:18px 12px 14px;border-radius:6px 6px 0 0;background:url(img/ui/drawer.jpg) center/cover,linear-gradient(90deg,#6d7178,#b9bcc2 5%,#9ea2a8 50%,#b9bcc2 95%,#6d7178);box-shadow:inset 0 18px 30px rgba(0,0,0,.55);display:flex;flex-direction:column;gap:2px}
.dk-hf{position:relative;display:flex;align-items:center;gap:10px;width:100%;min-height:62px;margin-top:16px;padding:12px 12px 10px;border:0;border-radius:2px;background:#c9a45f url(img/ui/folder.png) center/100% 100% no-repeat;color:#1c1712!important;text-align:left;box-shadow:0 -6px 12px rgba(0,0,0,.35);transition:transform .15s}
.dk-hf:active,.dk-hf.sel{transform:translateY(-6px)}
.dk-hf.sel{outline:3px solid #e5383b}
.dk-hf.locked{filter:brightness(.8) saturate(.7)}
.dk-tab{position:absolute;top:-17px;height:20px;padding:0 9px;border-radius:4px 4px 0 0;background:rgba(255,255,255,.92);border:1px solid rgba(0,0,0,.25);font-family:"IBM Plex Mono",monospace;font-size:11px;line-height:18px;color:#1d1a15}
.dk-hft{flex:1;min-width:0}.dk-hft b{display:block;font-family:"IBM Plex Mono",monospace;font-size:13.5px;line-height:1.15}.dk-hft small{font-size:11px;color:#5a4a30}
.dk-st{font-style:normal;font-family:"IBM Plex Mono",monospace;font-weight:600;font-size:10.5px;color:#b3261e;border:2px solid #b3261e;padding:1px 5px;transform:rotate(-5deg);white-space:nowrap}
.dk-st.green{color:#2e6b34;border-color:#2e6b34}.dk-st.blue{color:#1d3c8a;border-color:#1d3c8a}.dk-st.lock{border:0;font-size:15px}
.dk-soon{font-size:11px;color:#5a4a30}
.dk-drfront{position:relative;height:84px;border-radius:0 0 6px 6px;background:linear-gradient(180deg,#d6d9dd,#9ea2a8);border-bottom:3px solid #6c7076;box-shadow:0 12px 24px rgba(0,0,0,.6)}
.dk-drfront .dk-handle{top:50px}
.dk-in-anim{animation:dkdrop .45s cubic-bezier(.2,.9,.3,1.2)}
@keyframes dkdrop{from{transform:translateY(-60px) rotate(-6deg) scale(.9);opacity:0}to{transform:rotate(-1deg);opacity:1}}
.menu.dk-on #saves{background:rgba(20,14,10,.75);border-radius:10px}
@media(prefers-reduced-motion:reduce){.dk-drv,.dk-in-anim{animation:none}}
`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
window.DESK={paint,open:(n)=>{SEL=n;PICKED=true;VIEW="desk";paint();}};
if(typeof onMenu==="function"&&onMenu())try{renderMenu();}catch(e){}
})();
