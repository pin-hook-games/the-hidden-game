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
 <span class="dk-dph">${photoOf(n)}</span>
 <div class="dk-dtx"><small>${T("CASO","CASE")} ${N3(n)}${min?" · "+min+" MIN":""}</small><b>${esc(s[0]||"")}</b><p>${esc(s[1]||"")}</p>
 <dl><dt>${T("Luogo","Place")}</dt><dd>${esc(s[2]||"")}</dd><dt>${T("Livello","Level")}</dt><dd><span class="lv lv${lvl(n)}">${lvName(lvl(n))}</span></dd>${b?`<dt>${T("Esito","Best")}</dt><dd class="dk-stars">${"★".repeat(b)}${"☆".repeat(3-b)}${pf&&pf.h===0?" · "+T("senza aiuti","no hints"):""}</dd>`:""}</dl>
 ${ok?`<button type="button" class="dk-play" data-act="play" data-n="${n}">${cu?T("RIPRENDI","RESUME"):b?T("RIGIOCA","REPLAY"):T("GIOCA","PLAY")} ›</button>`:`<span class="dk-lock">🔒 ${T("Chiudi prima il caso","Close case")} ${N3(n-1)}${EN?" first":""}</span>`}
 ${isDone(n)?`<span class="dk-stamp">${T("CHIUSO","CLOSED")}</span>`:""}</div></div>`;}
function cabinetFront(){return `<button type="button" class="dk-cabfront" data-dk="cab" aria-label="${T("Apri lo schedario dei casi","Open the case cabinet")}"><span class="dk-tape">${T("Schedario casi","Case cabinet")}</span><small>${T("TIRA PER SCEGLIERE UN CASO","PULL TO PICK A CASE")}</small></button>`;}
function desk(){if(!PICKED||!EPISODES[SEL])SEL=suggested();
 return `<div class="dk dk-deskv"><div class="dk-top"><div class="dk-brand">DETECTIVE ON <span>DUTY</span><small>${T("AGENZIA INVESTIGATIVA · INCARICHI RISERVATI","PRIVATE INVESTIGATIONS · CLASSIFIED CASES")}</small></div>${badge()}</div>
 <div class="dk-row"><div class="dk-newsw">${news()}</div><div class="dk-side">${note()}${phone()}</div></div>
 <div class="dk-open"><span class="dk-map" aria-hidden="true"></span>${dossier(SEL)}</div>
 ${cabinetFront()}</div>`;}
/* ---------- schedario ---------- */
const DRW=[[6.8,28.6],[29.5,51.5],[52.7,74.7],[75.9,97.7]];
function cabinet(){return `<div class="dk dk-cabv"><div class="dk-bar"><button type="button" class="dk-back" data-dk="desk">‹ ${T("Scrivania","Desk")}</button><b>${T("Schedario","Cabinet")}</b></div>
 <div class="dk-cab2">${CATS.slice(0,4).map((c,i)=>{const ns=epsIn(c).filter(n=>EPISODES[n]),d=ns.filter(isDone).length,st=ns.reduce((a,n)=>a+best(n),0),r=DRW[i];
  return `<button type="button" class="dk-drw2" data-dk="drawer:${c.id}" style="top:${r[0]}%;height:${r[1]-r[0]}%" aria-label="${esc(c.name)}: ${d}/${ns.length}"><span class="dk-tape"><b>${esc(c.name)}</b><small>${d}/${ns.length} · ${st}★</small></span></button>`;}).join("")}</div>
 <p class="dk-hint">${T("Tira un cassetto: dentro ci sono i fascicoli","Pull a drawer: the case files are inside")}</p></div>`;}
function drawer(id){const c=CATS.find(x=>x.id===id);if(!c)return cabinet();const ns=epsIn(c);
 return `<div class="dk dk-drv"><div class="dk-bar"><button type="button" class="dk-back" data-dk="cab">‹ ${T("Schedario","Cabinet")}</button><b>${esc(c.name)}</b></div>
 <div class="dk-drhead"><span class="dk-tape">${esc(c.name)}</span></div><div class="dk-in" role="list">${ns.map((n,k)=>{const ep=EPISODES[n],s=SEASON[n-1]||[],ok=canPlay(n),b=best(n),cu=curOf(n);
  const state=!ep?`<i class="dk-soon">${T("in arrivo","coming")}</i>`:cu?`<i class="dk-st blue">${T("IN CORSO","IN PROGRESS")}</i>`:isDone(n)?`<i class="dk-st">${T("CHIUSO","CLOSED")} ${"★".repeat(b)}</i>`:ok?`<i class="dk-st green">${T("DA APRIRE","NEW")}</i>`:`<i class="dk-st lock">🔒</i>`;
  return `<button type="button" role="listitem" class="dk-hf${ok?"":" locked"}${SEL===n?" sel":""}" data-dk="pick:${n}" ${ep?"":"disabled"} style="--k:${k}"><span class="dk-tab">${N3(n)}</span><span class="dk-hft"><b>${esc(s[0]||T("In preparazione","Coming soon"))}</b><small>${esc(s[2]||"")} · ${lvName(lvl(n))}</small></span>${state}</button>`;}).join("")}</div></div>`;}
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
.dk-stars{color:#b3261e}
.dk-lock{display:inline-block;font-size:11px;background:rgba(0,0,0,.12);padding:6px 8px;border-radius:3px}
.dk-holder{position:absolute;left:50%;top:12px;transform:translateX(-50%);min-width:170px;height:30px;padding:0 12px;border:2px solid #74787e;border-radius:3px;background:#efe6d2;font-family:"Comic Relief","Comic Sans MS",cursive;font-size:15px;line-height:26px;text-align:center;color:#1d1a15;box-shadow:inset 0 2px 3px rgba(0,0,0,.25);white-space:nowrap}
.dk-handle{position:absolute;left:50%;top:52px;transform:translateX(-50%);width:118px;height:16px;border-radius:9px;background:linear-gradient(180deg,#f1f2f4,#8f949b);box-shadow:0 4px 6px rgba(0,0,0,.45)}
.dk-bar{display:flex;align-items:center;gap:12px;margin-bottom:14px}.dk-bar b{font-family:"Bricolage Grotesque";font-size:22px;font-weight:800;letter-spacing:.5px}
.dk-back{border:1px solid rgba(255,255,255,.3);background:rgba(0,0,0,.3);border-radius:99px;padding:6px 12px;font-size:13px}
.dk-hint{text-align:center;font-size:12.5px;color:#d8c9ad;margin:12px 0 0}
.dk-drv{animation:dkpull .35s cubic-bezier(.2,.9,.3,1)}
@keyframes dkpull{from{transform:translateY(40px);opacity:.3}to{transform:none;opacity:1}}
.dk-hf.locked{filter:brightness(.8) saturate(.7)}
.dk-hft{flex:1;min-width:0}.dk-hft b{display:block;font-family:"IBM Plex Mono",monospace;font-size:13.5px;line-height:1.15}.dk-hft small{font-size:11px;color:#5a4a30}
.dk-st{font-style:normal;font-family:"IBM Plex Mono",monospace;font-weight:600;font-size:10.5px;color:#b3261e;border:2px solid #b3261e;padding:1px 5px;transform:rotate(-5deg);white-space:nowrap}
.dk-st.green{color:#2e6b34;border-color:#2e6b34}.dk-st.blue{color:#1d3c8a;border-color:#1d3c8a}.dk-st.lock{border:0;font-size:15px}
.dk-soon{font-size:11px;color:#5a4a30}
.dk-in-anim{animation:dkdrop .45s cubic-bezier(.2,.9,.3,1.2)}
@keyframes dkdrop{from{transform:translateY(-60px) rotate(-6deg) scale(.9);opacity:0}to{transform:rotate(-1deg);opacity:1}}
.menu.dk-on #saves{background:rgba(20,14,10,.75);border-radius:10px}
@media(prefers-reduced-motion:reduce){.dk-drv,.dk-in-anim{animation:none}}

.menu.dk-on{background:#140b06 url(img/ui/desk.jpg) center top/100% auto no-repeat}
@media(min-width:700px){.menu.dk-on{background-size:cover;background-attachment:fixed}}
.dk-tape{position:absolute;display:block;padding:3px 12px 4px;background:rgba(244,236,214,.94);font-family:"Comic Relief","Comic Sans MS",cursive;color:#1d1a15;text-align:center;line-height:1.1;box-shadow:0 2px 4px rgba(0,0,0,.45);white-space:nowrap}
.dk-tape::before,.dk-tape::after{content:"";position:absolute;top:-5px;width:26px;height:13px;background:rgba(226,214,180,.75);transform:rotate(-8deg)}.dk-tape::before{left:-8px}.dk-tape::after{right:-8px;transform:rotate(9deg)}
.dk-tape b{display:block;font-size:16px}.dk-tape small{display:block;font-family:"IBM Plex Mono",monospace;font-size:10.5px;color:#5a4a30}
.dk-open{position:relative;margin:26px 0 20px}
.dk-map{position:absolute;right:-18px;top:-34px;width:62%;aspect-ratio:1;background:url(img/ui/map.webp) center/contain no-repeat;transform:rotate(8deg);filter:brightness(.8) drop-shadow(0 8px 10px rgba(0,0,0,.5))}
.dk-dos{position:relative;width:104%;margin-left:-2%;aspect-ratio:1000/648;background:url(img/ui/dossier.webp) center/100% 100% no-repeat;filter:drop-shadow(0 14px 18px rgba(0,0,0,.6));transform:rotate(-1.5deg);color:#1c1712}
.dk-dph{position:absolute;left:10.4%;top:11.6%;width:33.6%;height:71.4%;overflow:hidden;background:#222;box-shadow:inset 0 0 0 1px rgba(0,0,0,.2)}
.dk-dph img,.dk-dph svg{width:100%;height:100%;object-fit:cover;display:block;filter:sepia(.18) contrast(1.05)}
.dk-dtx{position:absolute;left:53%;top:7%;width:38.5%;height:86%;padding:5% 5% 3%;overflow:hidden;font-family:"IBM Plex Mono",monospace;display:flex;flex-direction:column}
.dk-dtx small{font-size:8.5px;letter-spacing:.6px;color:#6a5a40}.dk-dtx>b{font-size:13px;line-height:1.12;margin:2px 0 3px}
.dk-dtx p{margin:0 0 3px;font-size:9px;line-height:1.2;color:#3d3326}
.dk-dtx dl{display:grid;grid-template-columns:auto 1fr;gap:0 5px;margin:0 0 4px;font-size:8.5px;line-height:1.2}.dk-dtx dt{color:#7a6a50}.dk-dtx dd{margin:0}.dk-dtx .lv{font-size:8.5px;padding:0 5px}
.dk-play{margin-top:auto;align-self:flex-start;flex:none;white-space:nowrap;border:0;background:#b3261e;color:#fff!important;font-family:"IBM Plex Sans";font-weight:600;font-size:12px;letter-spacing:.5px;padding:5px 10px;border-radius:3px;box-shadow:0 3px 0 #6d140f}
.dk-dtx .dk-lock{margin-top:auto;font-size:9.5px}
.dk-stamp{position:absolute;right:6%;top:6%;border:2px solid #b3261e;color:#b3261e;font-weight:700;font-size:10px;padding:0 4px;transform:rotate(12deg);opacity:.85}
@media(min-width:560px){.dk-dtx>b{font-size:17px}.dk-dtx p{font-size:12px}.dk-dtx dl{font-size:11.5px}.dk-dtx small{font-size:10.5px}.dk-play{font-size:15px;padding:9px 16px}}
.dk-cabfront{position:relative;display:block;width:100%;height:150px;margin-top:6px;border:0;border-radius:4px;background:url(img/ui/cabinet.jpg) 50% 9%/128% auto no-repeat;box-shadow:0 -6px 20px rgba(0,0,0,.55),0 10px 20px rgba(0,0,0,.5)}
.dk-cabfront .dk-tape{left:50%;top:17%;transform:translateX(-50%) rotate(-2deg);font-size:15px}
.dk-cabfront small{position:absolute;left:0;right:0;bottom:4px;font-size:9.5px;font-weight:600;letter-spacing:1px;color:#e8dcc4;text-shadow:0 1px 3px #000;text-align:center}
.dk-cab2{position:relative;width:min(100%,430px);margin:0 auto;aspect-ratio:1000/1778;background:url(img/ui/cabinet.jpg) center/100% 100% no-repeat;border-radius:4px;box-shadow:0 18px 34px rgba(0,0,0,.65)}
.dk-drw2{position:absolute;left:14.6%;width:71%;border:0;background:none;padding:0;border-radius:3px;transition:transform .18s,box-shadow .18s}
.dk-drw2:hover,.dk-drw2:focus-visible{box-shadow:0 0 0 2px rgba(229,56,59,.7)}
.dk-drw2:active{transform:translateY(6px) scale(1.01)}
.dk-drw2 .dk-tape{left:50%;top:24%;transform:translate(-50%,-50%) rotate(-2deg);min-width:58%}
.dk-drhead{position:relative;height:200px;border-radius:6px 6px 0 0;background:url(img/ui/drawer.jpg) center 52%/cover no-repeat;box-shadow:0 10px 24px rgba(0,0,0,.6)}
.dk-drhead .dk-tape{left:50%;bottom:14px;transform:translateX(-50%) rotate(-2deg);font-size:18px}
.dk-in{position:relative;padding:34px 8px 18px;background:linear-gradient(90deg,#3a3026,#6d5a44 4%,#4d4031 50%,#6d5a44 96%,#3a3026);box-shadow:inset 0 18px 30px rgba(0,0,0,.6);display:flex;flex-direction:column}
.dk-hf{position:relative;display:block;width:100%;height:112px;margin-top:-36px;padding:0;border:0;background:url(img/ui/folder.webp) center top/100% auto no-repeat;color:#1c1712!important;text-align:left;filter:drop-shadow(0 -5px 6px rgba(0,0,0,.4));transition:transform .18s;container-type:inline-size}
.dk-hf:first-child{margin-top:0}
.dk-hf:hover,.dk-hf:focus-visible{transform:translateY(-8px)}.dk-hf.sel{transform:translateY(-4px)}
.dk-hf.sel .dk-tab{background:#ffe2a8}
.dk-hf.locked{filter:drop-shadow(0 -5px 6px rgba(0,0,0,.4)) brightness(.78) saturate(.7)}
.dk-tab{position:absolute;left:9.4%;top:0;width:29.6%;height:7.2cqw;min-height:20px;display:flex;align-items:center;justify-content:center;font-family:"IBM Plex Mono",monospace;font-weight:600;font-size:12px;color:#3a2e1c}
.dk-hft{position:absolute;left:6%;right:28%;top:max(30px,10.5cqw)}
.dk-hf .dk-st,.dk-hf .dk-soon{position:absolute;right:6%;top:max(30px,10.5cqw)}
`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
window.DESK={paint,open:(n)=>{SEL=n;PICKED=true;VIEW="desk";paint();}};
if(typeof onMenu==="function"&&onMenu())try{renderMenu();}catch(e){}
})();
