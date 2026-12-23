/* Menu «scrivania del detective» v3 — home fotorealistica come il video prototipo approvato da Francesco:
   piastra generata img/ui/home-desk-v3.jpg (scrivania noir dall'alto, lampada, caffè, mappa con fili rossi,
   chiavi, posacenere, cassetto in alluminio aperto con linguette vuote) con sopra, veri e interattivi,
   titolo enorme, grado reale, 4 fascicoli caso grandi sovrapposti, telefono che si illumina,
   linguette categoria dentro il cassetto aperto e targa CASE FILES.
   Dati reali soltanto: titoli/città/foto da SEASON/thumb, difficoltà da RANK.level, stato da
   canPlay/isDone/best/curOf, grado/stelle/traguardi da RANK. Niente livello/energia inventati.
   Bilingue tramite <html lang>. Si carica dopo engine.js e rank.js. */
(function(){
const EN=(document.documentElement.lang||"").toLowerCase().indexOf("en")===0;
const T=(it,en)=>EN?en:it;
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const N3=n=>String(((n-1)%20)+1).padStart(3,"0");
let VIEW="desk",SEL=null,CAT=null,PROFILE=false,ANIM="dk-anim",lastMenuCat=undefined;
const catOf=n=>CATS.find(c=>n>=c.from&&n<c.from+20);
const catById=id=>CATS.find(c=>c.id===id);
const epsIn=c=>Array.from({length:20},(_,i)=>c.from+i);
const lvl=n=>window.RANK?RANK.level(n):0;
const lvName=l=>l?T("Livello ","Level ")+l:T("Livello base","Base level");
const diffName=l=>[T("Facile","Easy"),T("Media","Medium"),T("Difficile","Hard"),T("Esperto","Expert")][l]||"";
const photoOf=n=>typeof thumb==="function"?thumb(n):"";
/* il caso suggerito in una categoria: quello in corso, altrimenti il primo da aprire, altrimenti l'ultimo */
function suggestedIn(c){const ns=epsIn(c).filter(n=>EPISODES[n]);
 if(SAVE.cur&&ns.includes(SAVE.cur.ep)&&curOf(SAVE.cur.ep))return SAVE.cur.ep;
 return ns.find(n=>canPlay(n)&&!isDone(n))||ns.find(n=>!isDone(n))||ns[ns.length-1]||c.from;}
function suggested(){if(SAVE.cur&&EPISODES[SAVE.cur.ep]&&SAVE.cur.ep<=80&&curOf(SAVE.cur.ep))return SAVE.cur.ep;
 let pick=null;CATS.forEach(c=>{const ns=epsIn(c).filter(n=>EPISODES[n]);const nx=ns.find(n=>canPlay(n)&&!isDone(n));const d=ns.filter(isDone).length;if(nx&&(!pick||d>pick.d))pick={n:nx,d};});
 return pick?pick.n:1;}
/* finestra di 4 fascicoli reali della categoria, attorno al caso scelto/suggerito, senza duplicati */
function window4(c,focus){const ns=epsIn(c);let i=ns.indexOf(focus);if(i<0)i=ns.indexOf(suggestedIn(c));if(i<0)i=0;
 const start=Math.max(0,Math.min(i-1,ns.length-4));return ns.slice(start,start+4);}
function ensureState(){
 if(typeof MENU_CAT!=="undefined"&&MENU_CAT!==lastMenuCat){lastMenuCat=MENU_CAT;
  if(MENU_CAT&&catById(MENU_CAT)){CAT=MENU_CAT;if(!SEL||!catOf(SEL)||catOf(SEL).id!==CAT)SEL=suggestedIn(catById(CAT));}}
 if(!SEL||!EPISODES[SEL])SEL=suggested();
 if(!CAT||!catById(CAT))CAT=catOf(SEL)?catOf(SEL).id:CATS[0].id;
}
/* ---------- icone SVG ---------- */
const IC={
 bell:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a5.5 5.5 0 0 1 5.5 5.5c0 4 1.2 5.6 2.3 6.9H4.2C5.3 14.1 6.5 12.5 6.5 8.5A5.5 5.5 0 0 1 12 3zm-2.2 14.6a2.3 2.3 0 0 0 4.4 0z" fill="currentColor"/></svg>',
 gear:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.2 2.6h3.6l.7 3.1c.8.3 1.6.8 2.3 1.4l3-1 1.8 3.1-2.4 2.1c.1.8.1 1.6 0 2.4l2.4 2.1-1.8 3.1-3-1c-.7.6-1.5 1.1-2.3 1.4l-.7 3.1h-3.6l-.7-3.1c-.8-.3-1.6-.8-2.3-1.4l-3 1L2.4 15.8l2.4-2.1a7.6 7.6 0 0 1 0-2.4L2.4 9.2 4.2 6.1l3 1c.7-.6 1.5-1.1 2.3-1.4z" fill="currentColor"/><circle cx="12" cy="12" r="3.2" fill="#17110c"/></svg>',
 hat:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 10.5 9 4.8c.1-.6.7-1 1.3-.9l3.4.5c.6.1 1.1.6 1.1 1.2l.4 5.2c2.9.3 5.3 1.2 6.3 2.3.4.5.1 1.3-.6 1.4-3.3.5-6.6.8-9.9.8S4.4 14.9 1.1 14.4c-.7-.1-1-.9-.6-1.4 1-1.1 3.4-2 6.3-2.3z" fill="currentColor"/></svg>',
 home:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l9 8h-2.6v9h-4.8v-6H10.4v6H5.6v-9H3z" fill="currentColor"/></svg>',
 folder:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H10l2 2.5h7.5A1.5 1.5 0 0 1 21 9v8.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z" fill="currentColor"/></svg>',
 star:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.8 6 6.6.8-4.9 4.5 1.3 6.5L12 17.2l-5.8 3.2 1.3-6.5L2.6 9.4l6.6-.8z" fill="currentColor"/></svg>',
 book:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5.6C10.3 4.2 7.8 3.6 4.5 3.9v14.2c3.3-.3 5.8.3 7.5 1.7 1.7-1.4 4.2-2 7.5-1.7V3.9c-3.3-.3-5.8.3-7.5 1.7zm0 12.2V7.4" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>',
 user:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="currentColor"/><path d="M4 21c.8-3.8 4-5.7 8-5.7s7.2 1.9 8 5.7z" fill="currentColor"/></svg>',
 pin:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-5.3-6.5-10A6.5 6.5 0 0 1 12 4.5 6.5 6.5 0 0 1 18.5 11C18.5 15.7 12 21 12 21z" fill="currentColor"/><circle cx="12" cy="11" r="2.3" fill="#1c1712"/></svg>',
 lock:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="9.5" rx="2" fill="currentColor"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="15.2" r="1.7" fill="#1c1712"/></svg>',
 keys:'<svg viewBox="0 0 48 40" aria-hidden="true"><circle cx="13" cy="11" r="7" fill="none" stroke="#c9a45c" stroke-width="3"/><path d="M18 16l15 15M28 26l5-5M32 30l4-4" stroke="#c9a45c" stroke-width="3.4" stroke-linecap="round"/><circle cx="35" cy="9" r="5.5" fill="none" stroke="#a98a4e" stroke-width="2.6"/><path d="M32 14L20 30" stroke="#a98a4e" stroke-width="3" stroke-linecap="round"/></svg>'
};
/* ---------- pezzi della scrivania ---------- */
function header(){const dn=window.DAILY&&DAILY.today(),done=window.DAILY&&DAILY.doneToday&&DAILY.doneToday();
 return `<div class="dk-head">
  <div class="dk-brand" aria-label="Detective on Duty"><span class="dk-b1">DETECTIVE</span><span class="dk-b2"><small>ON</small><b>DUTY<i class="dk-bpin" aria-hidden="true"></i></b></span></div>
  <div class="dk-headbtns">
   ${dn?`<button type="button" class="dk-round" data-act="play" data-n="${dn}" aria-label="${T("Caso del giorno","Daily case")}">${IC.bell}${done?"":'<i class="dk-dot" aria-hidden="true"></i>'}</button>`:""}
   <button type="button" class="dk-round" data-dk="profile" aria-label="${T("Profilo e impostazioni","Profile and settings")}">${IC.gear}</button>
  </div>
  <p class="dk-tag">${T("OGNI INDIZIO RACCONTA UNA STORIA","EVERY CLUE TELLS A STORY")}</p>
 </div>`;}
function rankStrip(){const st=window.RANK?RANK.stars():0,i=window.RANK?RANK.rankOf(st):0,nx=window.RANK&&RANK.RANKS[i+1];
 const nm=window.RANK?T(RANK.RANKS[i][1],RANK.RANKS[i][2]):"";const pct=nx?Math.round((st-RANK.RANKS[i][0])/(nx[0]-RANK.RANKS[i][0])*100):100;
 const closed=CATS.reduce((a,c)=>a+epsIn(c).filter(n=>EPISODES[n]&&isDone(n)).length,0);
 const total=CATS.reduce((a,c)=>a+epsIn(c).filter(n=>EPISODES[n]).length,0);
 const streak=window.DAILY&&DAILY.streakAlive?DAILY.streakAlive():0;
 return `<button type="button" class="dk-rank" data-rkach aria-label="${T("Grado e traguardi","Rank and milestones")}">
   <span class="dk-rankrow"><span class="dk-hat" aria-hidden="true">${IC.hat}</span><span class="dk-ranktx"><small>${T("GRADO","RANK")}</small><b>${esc(nm.toUpperCase())}</b></span><span class="dk-rankstars">${st}★</span></span>
   <span class="dk-rankbar" aria-hidden="true"><i style="width:${pct}%"></i></span>
   <span class="dk-rankrow dk-ranksub"><span>${closed}/${total} ${T("casi chiusi","cases closed")}</span><span>${window.RANK?RANK.got().length+"/"+RANK.ACH.length+" "+T("traguardi","milestones"):""}${streak?" · 🔥 "+streak:""}</span></span>
  </button><span class="dk-note2" aria-hidden="true">${T("CHI CI GUADAGNA?","WHO BENEFITS?")}</span>`;}
function card(n,k){const ep=EPISODES[n],s=SEASON[n-1]||[],ok=!!ep&&canPlay(n),b=best(n),cu=ep&&curOf(n),l=lvl(n);
 const badge=!ep?"":cu?`<span class="dk-badge2 blue">${T("IN CORSO","IN PROGRESS")}</span>`:isDone(n)?`<span class="dk-badge2 dark">${T("CHIUSO","CLOSED")} ${"★".repeat(b)}</span>`:ok?`<span class="dk-badge2 red">${T("NUOVO","NEW")}</span>`:"";
 const play=!ep?`<span class="dk-play off">${T("IN ARRIVO","COMING")}</span>`
  :ok?`<button type="button" class="dk-play" data-act="play" data-n="${n}">${cu?T("RIPRENDI","RESUME"):b||isDone(n)?T("RIGIOCA","REPLAY"):T("GIOCA","PLAY")} <span aria-hidden="true">›</span></button>`
  :`<button type="button" class="dk-play locked" data-dk="sel:${n}" aria-label="${T("Bloccato: chiudi prima il caso","Locked: close case")} ${N3(n-1)}${EN?" first":""}">${IC.lock}${T("BLOCCATO","LOCKED")}</button>`;
 return `<article class="dk-card${k%2?" dark":""}${SEL===n?" sel":""}${ok?"":" is-locked"}" style="--k:${k};--r:${[-1.6,1.8,-1.2,1.4][k]}deg">
  <span class="dk-ctab">${T("CASO","CASE")} ${N3(n)}${ok?"":' <i aria-hidden="true">🔒</i>'}</span><span class="dk-cpin" aria-hidden="true"></span><span class="dk-clip" aria-hidden="true"></span>
  <button type="button" class="dk-cmain" data-dk="sel:${n}" aria-label="${T("Fascicolo","Case file")} ${N3(n)}: ${esc(s[0]||"")}">
   <span class="dk-cph">${photoOf(n)}${badge}${ok?"":'<span class="dk-clockic" aria-hidden="true">'+IC.lock+"</span>"}</span>
   <span class="dk-ctitle">${esc(s[0]||T("In preparazione","Coming soon"))}</span>
   <span class="dk-cdiff">${T("Difficoltà:","Difficulty:")} ${diffName(l)} <span class="dk-dots" aria-hidden="true">${[0,1,2,3].map(d=>`<i class="${d<=l?"on":""}"></i>`).join("")}</span></span>
  </button>
  <div class="dk-cfoot"><span class="dk-cplace">${IC.pin}${esc(s[2]||"")}</span>${play}</div>
 </article>`;}
function phone(){const d=new Date(),clock=String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0");
 const date=d.toLocaleDateString(EN?"en-GB":"it-IT",{weekday:"short",day:"numeric",month:"long"});
 const cu=SAVE.cur&&EPISODES[SAVE.cur.ep]&&SAVE.cur.ep<=80&&curOf(SAVE.cur.ep);
 let n,label,sub,cta;
 if(cu){n=cu.ep;label=T("RIPRENDI","RESUME");sub=T("Domanda","Question")+" "+Math.min(cu.qi+1,EPISODES[n].qs.length)+" "+T("di","of")+" "+EPISODES[n].qs.length;cta=T("Continua","Continue");}
 else{n=window.DAILY?DAILY.today():suggested();label=T("CASO DEL GIORNO","DAILY CASE");
  const streak=window.DAILY&&DAILY.streakAlive?DAILY.streakAlive():0,done=window.DAILY&&DAILY.doneToday&&DAILY.doneToday();
  sub=done?T("Chiuso oggi","Solved today"):(streak?"🔥 "+T("serie di ","streak: ")+streak:T("Nuovo a mezzanotte","New at midnight"));cta=done?T("Rigioca","Replay"):T("Gioca","Play");}
 const s=SEASON[n-1]||[];
 return `<button type="button" class="dk-phone" data-act="play" data-n="${n}" aria-label="${label}: ${esc(s[0]||"")}">
  <span class="dk-pscr"><small class="dk-pdate">${esc(date)}</small><b class="dk-clock">${clock}</b>
  <span class="dk-plabel"><i class="dk-pdot" aria-hidden="true"></i>${label}</span>
  <span class="dk-ptitle">${esc(s[0]||"")}</span><span class="dk-psub">${esc(sub)}</span>
  <span class="dk-pcta">${cta} ›</span><span class="dk-pfinger" aria-hidden="true">◎</span></span></button>`;}
function tabs(){return `<div class="dk-tabs" role="tablist" aria-label="${T("Tipi di caso","Case types")}">${CATS.slice(0,4).map((c,k)=>{
 const ns=epsIn(c).filter(n=>EPISODES[n]),done=ns.filter(isDone).length;
 return `<button type="button" role="tab" aria-selected="${CAT===c.id}" class="dk-tab${CAT===c.id?" on":""}" style="--k:${k}" data-dk="cat:${c.id}"><span>${esc(c.name)}</span><small>${done}/${ns.length} ${T("chiusi","closed")}</small></button>`;}).join("")}</div>`;}
function drawerUnit(){const c=catById(CAT);
 return `<div class="dk-drawerunit">${tabs()}
  <button type="button" class="dk-front" data-dk="drawer" aria-label="${T("Apri il cassetto","Open the drawer")}: ${esc(c?c.name:"")}, 20 ${T("casi","cases")}">
   <span class="dk-plate">CASE FILES</span>
   <span class="dk-frontsub">${esc(c?c.name:"")} · 20 ${T("fascicoli — tira per aprire","files — pull to open")}</span>
  </button></div>`;}
function board(){const c=catById(CAT),ns=window4(c,SEL);
 return `<div class="dk-board ${ANIM}">
  <svg class="dk-strings" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M61 14.5 L33 25 L76 26.5 L62 48 L24 46.5 L33 25 M76 26.5 L62 48" fill="none" stroke="#c1121f" stroke-width=".32" opacity=".85"/></svg>
  ${ns.map((n,k)=>card(n,k)).join("")}
 </div>`;}
let ENTERED=false;
function desk(){const enter=ENTERED?"":" dk-enter";ENTERED=true;
 return `<div class="dk dk-home${enter}"><div class="dk-scene" aria-hidden="true"></div>${header()}${rankStrip()}${board()}${phone()}${drawerUnit()}</div>`;}
/* ---------- cassetto aperto: i 20 fascicoli della categoria ---------- */
function drawerView(){const c=catById(CAT),ns=epsIn(c);
 return `<div class="dk dk-drawerv">
  <div class="dk-bar"><button type="button" class="dk-back" data-dk="desk">‹ ${T("Scrivania","Desk")}</button><b>${esc(c.name)}</b><span class="dk-barcount">${ns.filter(n=>EPISODES[n]&&isDone(n)).length}/${ns.filter(n=>EPISODES[n]).length}</span></div>
  ${tabs()}
  <div class="dk-open-drawer">
   <div class="dk-front open" aria-hidden="true"><span class="dk-rivet tl"></span><span class="dk-rivet tr"></span><span class="dk-plate">CASE FILES</span><span class="dk-handle"></span></div>
   <div class="dk-files" role="list">${ns.map((n,k)=>{const ep=EPISODES[n],s=SEASON[n-1]||[],ok=!!ep&&canPlay(n),b=best(n),cu=ep&&curOf(n);
    const state=!ep?`<i class="dk-st soon">${T("IN ARRIVO","COMING")}</i>`:cu?`<i class="dk-st blue">${T("IN CORSO","IN PROGRESS")}</i>`:isDone(n)?`<i class="dk-st">${T("CHIUSO","CLOSED")} ${"★".repeat(b)}</i>`:ok?`<i class="dk-st green">${T("DA APRIRE","NEW")}</i>`:`<i class="dk-st lock">🔒</i>`;
    return `<button type="button" role="listitem" class="dk-file${ok?"":" locked"}${SEL===n?" sel":""}" data-dk="pick:${n}" ${ep?"":"disabled"} style="--k:${k}">
     <span class="dk-ftab">${N3(n)}</span><span class="dk-fph">${photoOf(n)}</span>
     <span class="dk-ftx"><b>${esc(s[0]||T("In preparazione","Coming soon"))}</b><small>${esc(s[2]||"")} · ${lvName(lvl(n))}${ok?"":" · "+T("chiudi prima il caso","close case")+" "+N3(n-1)}</small></span>${state}</button>`;}).join("")}
   </div>
  </div>
  <p class="dk-hint">${T("Tocca un fascicolo: si apre sulla scrivania","Tap a file: it opens on the desk")}</p>
 </div>`;}
/* ---------- barra inferiore e profilo ---------- */
function bottomNav(){const item=(act,icon,label,on,extra)=>`<button type="button" class="dk-navb${on?" on":""}" ${extra||`data-dk="${act}"`} aria-label="${label}">${icon}<span>${label}</span></button>`;
 return `<nav class="dk-nav" aria-label="${T("Navigazione","Navigation")}">
  ${item("desk",IC.home,T("Home","Home"),VIEW==="desk"&&!PROFILE)}
  ${item("drawer",IC.folder,T("Casi","Cases"),VIEW==="drawer"&&!PROFILE)}
  ${item("",IC.star,T("Grado","Rank"),false,"data-rkach")}
  ${item("",IC.book,T("Guida","Guide"),false,'data-act="play" data-n="81"')}
  ${item("profile",IC.user,T("Profilo","Profile"),PROFILE)}
 </nav>`;}
function profileOverlay(){if(!PROFILE)return `<div class="dk-hidden-slot" aria-hidden="true"><span class="dk-saves-slot"></span><span class="dk-lang-slot"></span></div>`;
 const st=window.RANK?RANK.stars():0,i=window.RANK?RANK.rankOf(st):0;
 return `<div class="dk-profile" role="dialog" aria-modal="true" aria-label="${T("Profilo e impostazioni","Profile and settings")}">
  <div class="dk-profile-in">
   <div class="dk-profile-h"><b>${T("Profilo e impostazioni","Profile & settings")}</b><button type="button" class="dk-x" data-dk="closeprofile" aria-label="${T("Chiudi","Close")}">✕</button></div>
   <button type="button" class="dk-profilerank" data-rkach><span class="dk-hat" aria-hidden="true">${IC.hat}</span><span><small>${T("IL TUO GRADO","YOUR RANK")}</small><b>${window.RANK?esc(T(RANK.RANKS[i][1],RANK.RANKS[i][2])):""}</b></span><span>${st}★ · ${window.RANK?RANK.got().length+"/"+RANK.ACH.length:""}</span></button>
   <div class="dk-langrow"><span>${T("Lingua","Language")}</span><span class="dk-lang-slot"></span></div>
   <div class="dk-saves-slot"></div>
  </div></div>`;}
/* ---------- disegno nel menu ---------- */
function paint(){const m=document.getElementById("menu"),inn=m&&m.querySelector(".menu-in");if(!inn)return;
 ensureState();m.classList.add("dk-on");
 let host=document.getElementById("desk");
 if(!host){host=document.createElement("div");host.id="desk";inn.insertBefore(host,inn.firstChild);}
 /* salvataggi e lingua vivono nel pannello Profilo: si staccano prima di ridisegnare, poi si rimettono */
 const saves=document.getElementById("saves"),lang=inn.querySelector(".langsw");
 if(saves&&saves.parentNode)saves.parentNode.removeChild(saves);
 if(lang&&lang.parentNode)lang.parentNode.removeChild(lang);
 host.innerHTML=(VIEW==="drawer"?drawerView():desk())+profileOverlay()+bottomNav();ANIM="";
 const ss=host.querySelector(".dk-saves-slot"),ls=host.querySelector(".dk-lang-slot");
 if(ss&&saves)ss.appendChild(saves);
 if(ls&&lang)ls.appendChild(lang);
}
const oldMenu=window.renderMenu;
window.renderMenu=function(){const r=oldMenu.apply(this,arguments);try{paint();}catch(e){console.error(e);}return r;};
document.addEventListener("click",e=>{
 if(e.target.closest&&e.target.closest("[data-act],[data-rkach]"))return;
 const prof=e.target.closest&&e.target.closest(".dk-profile");
 if(prof&&e.target===prof){PROFILE=false;paint();return;}
 const b=e.target.closest&&e.target.closest("[data-dk]");if(!b||b.disabled)return;e.stopPropagation();
 const a=b.dataset.dk;let scroll=false;
 if(a==="desk"){VIEW="desk";PROFILE=false;scroll=true;}
 else if(a==="drawer"){VIEW="drawer";PROFILE=false;ANIM="dk-anim";scroll=true;}
 else if(a.startsWith("cat:")){const id=a.slice(4);if(catById(id)&&id!==CAT){CAT=id;SEL=suggestedIn(catById(id));ANIM="dk-anim";}}
 else if(a.startsWith("pick:")){const n=+a.slice(5);if(!EPISODES[n])return;SEL=n;CAT=catOf(n).id;VIEW="desk";ANIM="dk-anim";scroll=true;}
 else if(a.startsWith("sel:")){const n=+a.slice(4);if(EPISODES[n])SEL=n;}
 else if(a==="profile"){PROFILE=true;}
 else if(a==="closeprofile"){PROFILE=false;}
 try{if(window.SOUND)SOUND.sfx("tap");}catch(x){}
 paint();if(scroll){const m=document.getElementById("menu");if(m)m.scrollTop=0;}
 if(PROFILE){const x=document.querySelector(".dk-profile .dk-x");if(x)x.focus({preventScroll:true});}
},true);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&PROFILE){PROFILE=false;paint();}});
setInterval(()=>{const el=document.querySelector(".dk-clock");if(!el)return;const d=new Date();
 el.textContent=String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0");},20000);
const fl=document.createElement("link");fl.rel="stylesheet";
fl.href="https://fonts.googleapis.com/css2?family=Anton&family=Caveat:wght@600&display=swap";document.head.appendChild(fl);
const css=`.menu.dk-on{padding:0;background:#060302}
.menu.dk-on::before{content:"";position:fixed;inset:0;pointer-events:none;z-index:0;
 background:linear-gradient(rgba(5,3,1,.82),rgba(5,3,1,.9)),url(img/ui/home-desk-v3.jpg) center/cover no-repeat;filter:blur(2px)}
.menu.dk-on .menu-in{position:relative;z-index:1;max-width:none;gap:0}
.menu.dk-on .menu-in>*:not(#desk){display:none!important}
.dk{position:relative;color:#f4ecdc;font-family:"IBM Plex Sans",sans-serif}
.dk button{font:inherit;color:inherit;cursor:pointer;text-align:center}
.dk .dk-cmain,.dk .dk-rank,.dk .dk-file,.dk .dk-phone,.dk .dk-profilerank{text-align:left}
.dk-hidden-slot{display:none}
/* ---------- scena fotorealistica (piastra) ---------- */
.dk-home{container-type:inline-size;overflow:hidden;margin:0 auto;background:#0a0603;
 width:min(100%,calc((100dvh - 58px)*.4643));height:calc(100dvh - 58px);
 box-shadow:0 0 70px rgba(0,0,0,.9)}
.dk-scene{position:absolute;inset:0;background:url(img/ui/home-desk-v3.jpg) center/cover no-repeat;filter:brightness(1.22) contrast(1.02)}
.dk-scene::after{content:"";position:absolute;inset:0;
 background:radial-gradient(ellipse 78% 46% at 46% 30%,rgba(255,190,110,.10),rgba(0,0,0,0) 46%,rgba(0,0,0,.3) 100%),
 linear-gradient(90deg,rgba(0,0,0,.16),rgba(0,0,0,0) 14%,rgba(0,0,0,0) 86%,rgba(0,0,0,.34)),
 linear-gradient(180deg,rgba(0,0,0,.34),rgba(0,0,0,0) 16%,rgba(0,0,0,0) 78%,rgba(0,0,0,.12))}
.dk-home.dk-enter{animation:dkcamera 2.6s cubic-bezier(.25,.7,.3,1) backwards}
@keyframes dkcamera{from{transform:scale(1.07);transform-origin:50% 36%}to{transform:scale(1);transform-origin:50% 36%}}
/* ---------- testata ---------- */
.dk-head{position:absolute;left:0;right:0;top:1%;height:14.5%;z-index:6;pointer-events:none}
.dk-head button{pointer-events:auto}
.dk-brand{position:absolute;left:10.5%;top:0;transform:rotate(-1.4deg);transform-origin:left top;line-height:.9;
 font-family:"Anton","Arial Narrow",sans-serif;color:#efe6d2;filter:drop-shadow(0 3px 3px rgba(0,0,0,.65)) drop-shadow(0 10px 22px rgba(0,0,0,.7))}
.dk-b1{display:block;font-size:12.9cqw;letter-spacing:.25cqw;
 background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.55' numOctaves='3'/%3E%3CfeColorMatrix values='0 0 0 0 .16 0 0 0 0 .11 0 0 0 0 .05 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E"),linear-gradient(178deg,#f9f1de 18%,#e6d7ba 52%,#bfa87f 80%,#ecdfc2);
 -webkit-background-clip:text;background-clip:text;color:transparent}
.dk-b2{display:flex;align-items:baseline;gap:2.6cqw;margin-left:8cqw}
.dk-b2 small{font-size:7.6cqw;letter-spacing:.6cqw;color:#f2e9d5}
.dk-b2 b{position:relative;font-size:14.4cqw;font-style:italic;letter-spacing:.2cqw;transform:skewX(-7deg);
 background:linear-gradient(176deg,#ff3b30 8%,#d81f26 48%,#8f0f16 92%);
 -webkit-background-clip:text;background-clip:text;color:transparent}
.dk-bpin{position:absolute;right:-4.6cqw;top:1cqw;width:3.8cqw;height:3.8cqw;border-radius:50%;
 background:radial-gradient(circle at 35% 32%,#ff8a7a,#c1121f 58%,#5f0810);box-shadow:2px 4px 5px rgba(0,0,0,.65)}
.dk-bpin::after{content:"";position:absolute;left:3cqw;top:3cqw;width:6cqw;height:.55cqw;background:#9aa0a6;transform:rotate(38deg);transform-origin:left}
.dk-headbtns{position:absolute;right:3%;top:4%;display:flex;gap:2.4cqw}
.dk-round{position:relative;width:10.5cqw;height:10.5cqw;border-radius:50%;border:.45cqw solid rgba(240,226,198,.6);
 background:rgba(14,10,7,.55);color:#f4ecdc;display:inline-flex;align-items:center;justify-content:center;padding:0;
 box-shadow:0 6px 16px rgba(0,0,0,.6);backdrop-filter:blur(2px)}
.dk-round svg{width:5.4cqw;height:5.4cqw}
.dk-dot{position:absolute;right:.4cqw;top:.2cqw;width:2.6cqw;height:2.6cqw;border-radius:50%;background:#e5383b;border:.55cqw solid #17110c}
.dk-tag{position:absolute;left:33%;top:89%;margin:0;font-size:2.15cqw;font-weight:600;letter-spacing:.62cqw;
 color:#ecdfc6;text-shadow:0 1px 5px #000,0 2px 10px rgba(0,0,0,.8);white-space:nowrap}
/* ---------- box grado + nota sulla mappa ---------- */
.dk-rank{position:absolute;left:2%;top:15.3%;z-index:6;width:35.5%;padding:1.6cqw 2.2cqw 1.8cqw;border-radius:2.6cqw;
 border:.35cqw solid rgba(240,226,198,.42);background:linear-gradient(160deg,rgba(22,16,11,.9),rgba(10,7,4,.84));
 box-shadow:0 14px 26px rgba(0,0,0,.68),inset 0 1px 0 rgba(255,255,255,.14);color:#f4ecdc;backdrop-filter:blur(2px)}
.dk-rankrow{display:flex;align-items:center;gap:2.2cqw}
.dk-hat{display:inline-flex;flex:none;width:6.6cqw;height:6.6cqw;border-radius:50%;border:.4cqw solid rgba(240,226,198,.55);
 align-items:center;justify-content:center;color:#e9d9b8}
.dk-hat svg{width:5cqw;height:5cqw}
.dk-ranktx{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.12}
.dk-ranktx small{font-size:2.3cqw;letter-spacing:.45cqw;color:#cdbb98}
.dk-ranktx b{font-family:"Anton","Arial Narrow",sans-serif;font-weight:400;font-size:3.45cqw;letter-spacing:.1cqw;
 white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dk-rankstars{font-family:"IBM Plex Mono",monospace;font-size:3.4cqw;color:#f2be3c}
.dk-rankbar{display:block;height:1.4cqw;border-radius:99px;background:rgba(255,255,255,.16);margin:1.9cqw 0 1.7cqw;overflow:hidden}
.dk-rankbar i{display:block;height:100%;background:linear-gradient(90deg,#b3261e,#e5383b);border-radius:99px}
.dk-ranksub{justify-content:space-between;font-size:2.35cqw;color:#d8c9ad;white-space:nowrap}
.dk-note2{position:absolute;left:59.5%;top:19.2%;z-index:3;width:13.5%;transform:rotate(3deg);text-align:center;background:rgba(233,221,194,.88);padding:1.2cqw .8cqw;box-shadow:0 4px 10px rgba(0,0,0,.5);
 font-family:"Caveat","Comic Sans MS",cursive;font-weight:600;font-size:3cqw;line-height:1.02;color:#3a2c18;
 text-shadow:0 0 6px rgba(232,220,192,.65)}
/* ---------- fascicoli grandi sovrapposti ---------- */
.dk-board{position:absolute;inset:0;z-index:4;pointer-events:none}
.dk-strings{position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none;
 filter:drop-shadow(0 2px 2px rgba(0,0,0,.65))}
.dk-card{position:absolute;z-index:2;pointer-events:auto;display:flex;flex-direction:column;
 width:46%;height:22.4%;padding:4.9cqw 2.3cqw 2cqw;border-radius:1cqw 2.2cqw .8cqw .8cqw;color:#211a12;
 transform:rotate(var(--r));transition:transform .25s;
 background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.9' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 .24 0 0 0 0 .16 0 0 0 0 .07 0 0 0 .16 0'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)'/%3E%3C/svg%3E"),
 linear-gradient(163deg,#e0c294,#c8a873 52%,#a9885a);
 box-shadow:0 5.5cqw 7cqw rgba(0,0,0,.72),0 1.2cqw 2.4cqw rgba(0,0,0,.55),inset 0 .4cqw 0 rgba(255,246,224,.5),inset 0 -3cqw 5cqw rgba(101,72,32,.35)}
.dk-card.dark{color:#f0e7d3;
 background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.9' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 .85 0 0 0 0 .78 0 0 0 0 .62 0 0 0 .1 0'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)'/%3E%3C/svg%3E"),
 linear-gradient(163deg,#43413d,#292821 55%,#161511);
 box-shadow:0 5.5cqw 7cqw rgba(0,0,0,.78),0 1.2cqw 2.4cqw rgba(0,0,0,.6),inset 0 .4cqw 0 rgba(255,246,224,.22),inset 0 -3cqw 5cqw rgba(0,0,0,.5)}
.dk-card:nth-child(2){left:15.5%;top:23.3%;--r:-2.6deg}
.dk-card:nth-child(3){left:56.5%;top:24.3%;width:44%;--r:2.8deg}
.dk-card:nth-child(4){left:1.5%;top:44.7%;--r:-2deg}
.dk-card:nth-child(5){left:44%;top:46.1%;width:34.5%;--r:2.2deg}
.dk-card:hover,.dk-card:focus-within{transform:rotate(0deg) translateY(-1.6cqw) scale(1.03);z-index:8}
.dk-card.sel{box-shadow:0 0 0 .7cqw #e5383b,0 5.5cqw 7cqw rgba(0,0,0,.72)}
.dk-card.is-locked{filter:saturate(.72) brightness(.9)}
.dk-card.is-locked .dk-cph img,.dk-card.is-locked .dk-cph svg{filter:sepia(.3) contrast(1.05) brightness(.42) saturate(.55)}
.dk-ctab{position:absolute;left:2.2cqw;top:0;padding:1cqw 2.6cqw 1.2cqw;background:#14110d;color:#f4ecdc;
 font-family:"IBM Plex Mono",monospace;font-weight:600;font-size:2.9cqw;letter-spacing:.25cqw;
 border-radius:0 0 1cqw 1cqw;box-shadow:0 3px 7px rgba(0,0,0,.5)}
.dk-cpin{position:absolute;left:50%;top:-1.8cqw;width:3.8cqw;height:3.8cqw;margin-left:-1.9cqw;border-radius:50%;z-index:5;
 background:radial-gradient(circle at 35% 32%,#ff8a7a,#c1121f 58%,#5f0810);box-shadow:2px 4px 5px rgba(0,0,0,.65)}
.dk-clip{position:absolute;left:3.4cqw;top:4.6cqw;width:2.6cqw;height:8.6cqw;z-index:5;transform:rotate(7deg);
 border:.65cqw solid rgba(196,200,205,.9);border-radius:99px;box-shadow:1px 2px 3px rgba(0,0,0,.45)}
.dk-clip::after{content:"";position:absolute;left:.55cqw;top:1.1cqw;width:1cqw;height:5.4cqw;
 border:.5cqw solid rgba(196,200,205,.85);border-radius:99px}
.dk-cmain{flex:1;min-height:0;display:flex;flex-direction:column;width:100%;padding:0;border:0;background:none;color:inherit;text-align:left}
.dk-cph{position:relative;display:block;flex:none;height:19cqw;overflow:hidden;
 border:1cqw solid rgba(20,14,8,.85);background:#1a1510;box-shadow:0 2px 8px rgba(0,0,0,.45),inset 0 0 0 1px rgba(255,255,255,.16)}
.dk-card.dark .dk-cph{border-color:rgba(244,236,220,.3)}
.dk-cph img,.dk-cph svg{width:100%;height:100%;object-fit:cover;display:block;filter:sepia(.24) contrast(1.07) brightness(.93)}
.dk-badge2{position:absolute;right:1.4cqw;top:1.4cqw;padding:.6cqw 1.8cqw;border-radius:.8cqw;
 font-size:2.5cqw;font-weight:700;letter-spacing:.2cqw;color:#fff;background:#b3261e;box-shadow:0 3px 8px rgba(0,0,0,.55)}
.dk-badge2.blue{background:#1d4e89}.dk-badge2.dark{background:rgba(18,14,10,.88);color:#f2be3c}
.dk-clockic{position:absolute;left:50%;top:50%;width:12cqw;height:12cqw;margin:-6cqw 0 0 -6cqw;border-radius:50%;
 background:rgba(12,9,6,.55);border:.45cqw solid rgba(244,236,220,.55);color:#f4ecdc;display:flex;align-items:center;justify-content:center}
.dk-clockic svg{width:6.4cqw;height:6.4cqw}
.dk-ctitle{display:block;margin-top:1.4cqw;font-family:"Anton","Arial Narrow",sans-serif;font-weight:400;
 font-size:4.2cqw;line-height:1.08;letter-spacing:.12cqw;text-transform:uppercase;min-height:9.1cqw;
 display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.dk-card:nth-child(5) .dk-ctitle{font-size:3.85cqw}
.dk-card:nth-child(5) .dk-cph{height:16.5cqw}
.dk-card:nth-child(5) .dk-ctitle{min-height:8.2cqw}
.dk-cdiff{display:flex;align-items:center;gap:1.6cqw;margin-top:.3cqw;font-size:2.75cqw;opacity:.88;white-space:nowrap}
.dk-dots{display:inline-flex;gap:.9cqw}.dk-dots i{width:1.9cqw;height:1.9cqw;border-radius:50%;border:.4cqw solid currentColor;opacity:.55}
.dk-dots i.on{background:#c1121f;border-color:#c1121f;opacity:1}
.dk-cfoot{display:flex;align-items:center;justify-content:space-between;gap:1.6cqw;margin-top:auto;padding-top:1.4cqw}
.dk-card:nth-child(5) .dk-cfoot{flex-direction:column;align-items:flex-start;gap:1.2cqw}
.dk-cplace{display:inline-flex;align-items:center;gap:.9cqw;font-size:2.45cqw;font-weight:600;min-width:0;
 white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dk-cplace svg{width:3.2cqw;height:3.2cqw;flex:none}
.dk-play{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:1cqw;border:0;border-radius:1cqw;
 padding:1.55cqw 2.3cqw;background:linear-gradient(180deg,#e03238,#a8161d);color:#fff!important;
 font-family:"Anton","Arial Narrow",sans-serif;font-weight:400;font-size:3.25cqw;letter-spacing:.25cqw;
 box-shadow:0 .9cqw 0 #5f0810,0 8px 16px rgba(0,0,0,.5)}
.dk-play:active{transform:translateY(2px);box-shadow:0 1px 0 #5f0810}
.dk-play.locked{background:rgba(20,16,12,.55);color:#e8dcc4!important;box-shadow:inset 0 0 0 .45cqw rgba(244,236,220,.5);
 font-size:2.7cqw;padding:1.5cqw 1.9cqw}
.dk-play.locked svg{width:3.4cqw;height:3.4cqw}
.dk-play.off{background:rgba(20,16,12,.4);color:#e8dcc4;font-size:3cqw;padding:1.7cqw 2.6cqw;border-radius:1cqw;
 font-family:"Anton","Arial Narrow",sans-serif;letter-spacing:.3cqw}
/* ---------- telefono ---------- */
.dk-phone{position:absolute;right:.4%;top:45.2%;z-index:7;width:21.8%;aspect-ratio:9/19.2;padding:1.3cqw;
 border-radius:5.5cqw;background:linear-gradient(160deg,#26262a,#08080a 60%);border:.35cqw solid #45454b;
 transform:rotate(5deg);text-align:left;animation:dkbuzz 5.5s ease-in-out infinite;
 box-shadow:0 7cqw 9cqw rgba(0,0,0,.85),0 0 5cqw rgba(150,180,230,.16),inset 0 0 0 .3cqw rgba(255,255,255,.08)}
.dk-pscr{display:flex;flex-direction:column;height:100%;border-radius:4.4cqw;padding:3.2cqw 2.2cqw 2.6cqw;color:#fff;
 background:radial-gradient(ellipse 120% 55% at 50% 0%,#26334a,#0a0f1a 55%,#04060b);box-shadow:inset 0 0 7cqw rgba(70,100,150,.22);overflow:hidden}
.dk-pscr>*{flex:none}
.dk-pdate{font-size:2cqw;color:#aebfd8;text-transform:capitalize;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dk-clock{font-size:6.6cqw;font-weight:300;line-height:1.08;letter-spacing:.1cqw}
.dk-plabel{display:flex;align-items:center;gap:1.1cqw;margin-top:auto;padding:1.6cqw 1.8cqw 0;border-radius:2.6cqw 2.6cqw 0 0;background:rgba(255,255,255,.09);backdrop-filter:blur(3px);font-size:1.48cqw;font-weight:700;
 letter-spacing:.1cqw;white-space:nowrap;color:#ffb3ab}
.dk-pdot{width:2cqw;height:2cqw;border-radius:50%;background:#e5383b;box-shadow:0 0 9px #e5383b;animation:dkpulse 1.8s ease-in-out infinite}
.dk-ptitle{padding:.9cqw 1.8cqw 0;background:rgba(255,255,255,.09);font-size:2.85cqw;font-weight:700;line-height:1.16;
 display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.dk-psub{padding:.8cqw 1.8cqw 1.4cqw;background:rgba(255,255,255,.09);border-radius:0 0 2.6cqw 2.6cqw;font-size:2.4cqw;color:#c6d3e6;line-height:1.28}
.dk-pcta{margin-top:2cqw;background:rgba(229,56,59,.16);border:.4cqw solid rgba(255,120,110,.75);border-radius:99px;text-align:center;
 font-size:3cqw;font-weight:700;padding:1.3cqw 0;color:#ffd9d4}
.dk-pfinger{align-self:center;margin-top:1.6cqw;font-size:4.2cqw;color:rgba(255,255,255,.55);line-height:1}
@keyframes dkpulse{0%,100%{opacity:1}50%{opacity:.35}}
@keyframes dkbuzz{0%,88%,100%{transform:rotate(5deg)}90%{transform:rotate(4.2deg) translateX(-1px)}92%{transform:rotate(5.8deg) translateX(1px)}94%{transform:rotate(4.4deg)}96%{transform:rotate(5.5deg)}}
/* ---------- cassetto aperto: linguette categoria + fronte ---------- */
.dk-drawerunit{position:absolute;left:0;right:0;top:66%;bottom:0;z-index:5}
.dk-home .dk-tabs{position:absolute;inset:0;z-index:3;pointer-events:none}
.dk-home .dk-tab{position:absolute;pointer-events:auto;width:24%;padding-left:2.6cqw;height:20%;border:0;padding:1.7cqw 1.4cqw 1cqw 3.4cqw;text-align:left;
 color:#3d2c17;border-radius:2.2cqw 2.2cqw 0 0;
 background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.9' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 .3 0 0 0 0 .2 0 0 0 0 .08 0 0 0 .14 0'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)'/%3E%3C/svg%3E"),
 linear-gradient(178deg,#c8a878,#a9855c 72%,#8a6c46);
 box-shadow:inset 0 .5cqw 0 rgba(255,244,218,.55),inset 0 -2.4cqw 3cqw rgba(70,48,20,.35);
 filter:drop-shadow(0 -1.2cqw 1.8cqw rgba(0,0,0,.5))}
.dk-home .dk-tab:nth-child(1){left:4%;top:21.5%;z-index:4}
.dk-home .dk-tab:nth-child(2){left:27%;top:14.7%;z-index:3}
.dk-home .dk-tab:nth-child(3){left:50%;top:8%;z-index:2}
.dk-home .dk-tab:nth-child(4){left:73%;top:1.6%;z-index:1}
.dk-home .dk-tab span{display:block;font-family:"Anton","Arial Narrow",sans-serif;font-weight:400;
 font-size:2.8cqw;letter-spacing:.01cqw;line-height:1.1;text-transform:uppercase;
 text-shadow:0 1px 0 rgba(255,244,218,.45)}
.dk-home .dk-tab small{display:block;margin-top:.6cqw;font-family:"IBM Plex Mono",monospace;font-size:2.3cqw;font-weight:600;opacity:.8}
.dk-home .dk-tab.on{color:#fff;z-index:5;transform:translateY(-1.2cqw);
 background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.9' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 .9 0 0 0 0 .8 0 0 0 .1 0'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)'/%3E%3C/svg%3E"),
 linear-gradient(178deg,#d92b31,#9c171e 72%,#701016);
 box-shadow:inset 0 .5cqw 0 rgba(255,255,255,.45),inset 0 -2.4cqw 3cqw rgba(0,0,0,.35)}
.dk-home .dk-tab.on span{text-shadow:0 1px 3px rgba(0,0,0,.65)}
.dk-home .dk-front{position:absolute;left:0;right:0;top:57%;bottom:0;z-index:1;border:0;background:none;color:#e9e4d8}
.dk-home .dk-plate{position:absolute;left:34%;top:26%;width:32%;text-align:center;
 font-family:"Anton","Arial Narrow",sans-serif;font-weight:400;font-size:3.7cqw;letter-spacing:.55cqw;color:#ece5d6;
 text-shadow:0 1px 2px #000,0 3px 8px rgba(0,0,0,.75);white-space:nowrap}
.dk-home .dk-frontsub{display:none;position:absolute;left:3%;top:30%;width:27%;text-align:left;
 font-size:2.2cqw;font-weight:600;letter-spacing:.2cqw;text-transform:uppercase;color:#e2d9c6;
 text-shadow:0 1px 4px #000,0 2px 9px rgba(0,0,0,.8);line-height:1.35}
/* ---------- animazioni stile video ---------- */
.dk-board.dk-anim .dk-card{animation:dkdrop .6s cubic-bezier(.2,.9,.3,1.12) backwards;animation-delay:calc(var(--k)*110ms)}
.dk-home.dk-enter .dk-phone{animation:dkphonein .7s .55s cubic-bezier(.2,.9,.3,1.12) backwards,dkbuzz 5.5s 1.6s ease-in-out infinite}
.dk-home.dk-enter .dk-tab{animation:dktabup .65s cubic-bezier(.2,.9,.3,1.1) backwards;animation-delay:calc(.7s + var(--k)*120ms)}
.dk-board.dk-anim .dk-strings{animation:dkfade .9s .35s backwards}
@keyframes dkdrop{from{transform:rotate(calc(var(--r) - 6deg)) translateY(-9cqw) scale(.93);opacity:0}to{transform:rotate(var(--r));opacity:1}}
@keyframes dkphonein{from{transform:rotate(12deg) translate(7cqw,9cqw);opacity:0}to{transform:rotate(5deg);opacity:1}}
@keyframes dktabup{from{transform:translateY(7cqw);opacity:0}to{transform:none;opacity:1}}
@keyframes dkfade{from{opacity:0}to{opacity:1}}
/* ---------- cassetto aperto: i 20 fascicoli ---------- */
.dk-drawerv{max-width:640px;margin:0 auto;padding:16px 14px 96px}
.dk-bar{display:flex;align-items:center;gap:12px;margin:2px 0 16px}
.dk-bar b{font-family:"Anton","Arial Narrow",sans-serif;font-weight:400;font-size:26px;letter-spacing:.4px;text-shadow:0 2px 8px rgba(0,0,0,.7)}
.dk-barcount{margin-left:auto;font-family:"IBM Plex Mono",monospace;font-size:13px;color:#d8c9ad}
.dk-back{flex:none;border:1px solid rgba(244,236,220,.4);background:rgba(18,12,8,.6);border-radius:99px;padding:7px 13px;font-size:13px;color:#f4ecdc}
.dk-drawerv .dk-tabs{display:flex;gap:5px;padding:0 6px;align-items:flex-end;position:relative;z-index:2}
.dk-drawerv .dk-tab{flex:1;min-width:0;border:0;border-radius:7px 7px 0 0;padding:6px 3px;color:#e8dcc4;
 background:linear-gradient(180deg,#4a443c,#2c2822);box-shadow:inset 0 1px 0 rgba(255,255,255,.22);transform:rotate(-.6deg);transform-origin:bottom}
.dk-drawerv .dk-tab:nth-child(2){transform:rotate(.7deg)}.dk-drawerv .dk-tab:nth-child(3){transform:rotate(-.4deg)}.dk-drawerv .dk-tab:nth-child(4){transform:rotate(.6deg)}
.dk-drawerv .dk-tab span{display:block;font-family:"Anton","Arial Narrow",sans-serif;font-weight:400;font-size:12.5px;letter-spacing:.3px;line-height:1.12;text-transform:uppercase}
.dk-drawerv .dk-tab small{display:block;margin-top:2px;font-family:"IBM Plex Mono",monospace;font-size:9px;opacity:.75}
.dk-drawerv .dk-tab.on{background:linear-gradient(180deg,#c62a30,#8f141b);color:#fff;padding-top:9px}
.dk-open-drawer{animation:dkpull .45s cubic-bezier(.2,.9,.3,1)}
.dk-drawerv .dk-front.open{position:relative;display:block;width:100%;height:76px;border:0;border-radius:5px 5px 0 0;color:#e9e4d8;
 background:linear-gradient(180deg,#8d9299 0,#6d7278 8%,#565b61 45%,#3f4349 82%,#2c2f34 100%);
 box-shadow:inset 0 2px 0 rgba(255,255,255,.5),inset 0 -10px 18px rgba(0,0,0,.55),inset 12px 0 22px rgba(0,0,0,.35),inset -12px 0 22px rgba(0,0,0,.35)}
.dk-drawerv .dk-plate{position:absolute;left:50%;top:9px;transform:translateX(-50%);padding:5px 20px;
 background:linear-gradient(180deg,#22252a,#101216);border:1.5px solid #9aa0a6;border-radius:3px;
 font-family:"IBM Plex Mono",monospace;font-weight:600;font-size:15px;letter-spacing:3px;color:#e9e4d8;white-space:nowrap;
 box-shadow:0 4px 9px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.25)}
.dk-drawerv .dk-handle{position:absolute;left:50%;bottom:10px;width:118px;height:15px;margin-left:-59px;border-radius:9px;
 background:linear-gradient(180deg,#e8ebee,#8f949b 55%,#4c5157);box-shadow:0 5px 8px rgba(0,0,0,.55),inset 0 1px 0 #fff}
.dk-drawerv .dk-handle::before,.dk-drawerv .dk-handle::after{content:"";position:absolute;top:-7px;width:9px;height:11px;
 background:linear-gradient(180deg,#aeb4ba,#5c6167);border-radius:2px}
.dk-drawerv .dk-handle::before{left:7px}.dk-drawerv .dk-handle::after{right:7px}
.dk-files{position:relative;padding:16px 9px 14px;display:flex;flex-direction:column;gap:7px;border-radius:0 0 6px 6px;
 background:linear-gradient(90deg,#24211c,#4d4436 5%,#383126 50%,#4d4436 95%,#24211c);
 box-shadow:inset 0 20px 32px rgba(0,0,0,.72),0 22px 36px rgba(0,0,0,.65)}
.dk-file{position:relative;display:flex;align-items:center;gap:10px;width:100%;padding:9px 10px 9px 12px;border:0;border-radius:4px;
 text-align:left;color:#211a12!important;background:linear-gradient(165deg,#dec39a,#c8a873 60%,#b08f5c);
 box-shadow:0 7px 14px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.35);transition:transform .18s}
.dk-file:nth-child(even){background:linear-gradient(165deg,#d3b586,#bb9a66 60%,#a07c4e)}
.dk-file:hover,.dk-file:focus-visible{transform:translateY(-3px)}
.dk-file.sel{box-shadow:0 0 0 2px #e5383b,0 9px 16px rgba(0,0,0,.55)}
.dk-file.locked{filter:saturate(.65) brightness(.82)}
.dk-ftab{flex:none;font-family:"IBM Plex Mono",monospace;font-weight:600;font-size:12px;background:#171410;color:#f4ecdc;padding:4px 7px;border-radius:3px}
.dk-fph{flex:none;width:56px;height:42px;overflow:hidden;border:2px solid rgba(20,14,8,.6);background:#1a1510}
.dk-fph img,.dk-fph svg{width:100%;height:100%;object-fit:cover;display:block;filter:sepia(.2) contrast(1.05)}
.dk-ftx{flex:1;min-width:0}
.dk-ftx b{display:block;font-family:"Anton","Arial Narrow",sans-serif;font-weight:400;font-size:15.5px;line-height:1.12;letter-spacing:.2px}
.dk-ftx small{display:block;margin-top:2px;font-size:10.5px;line-height:1.25;color:#4d3f2a}
.dk-st{flex:none;font-style:normal;font-family:"IBM Plex Mono",monospace;font-weight:700;font-size:10px;letter-spacing:.4px;
 color:#b3261e;border:2px solid #b3261e;padding:2px 6px;transform:rotate(-4deg);white-space:nowrap;background:rgba(244,236,220,.35)}
.dk-st.green{color:#2e6b34;border-color:#2e6b34}.dk-st.blue{color:#1d4e89;border-color:#1d4e89}
.dk-st.lock{border:0;font-size:15px;background:none}.dk-st.soon{color:#5a4a30;border-color:#5a4a30}
.dk-hint{text-align:center;font-size:12.5px;color:#d8c9ad;margin:14px 0 0;text-shadow:0 1px 4px #000}
@keyframes dkpull{from{transform:translateY(46px);opacity:.25}to{transform:none;opacity:1}}
/* ---------- barra inferiore e profilo ---------- */
.dk-nav{position:fixed;left:50%;bottom:0;transform:translateX(-50%);z-index:60;width:min(640px,100%);display:flex;
 background:linear-gradient(180deg,rgba(20,14,9,.94),rgba(5,3,1,.98));border-top:1px solid rgba(244,236,220,.16);
 padding:7px 6px calc(7px + env(safe-area-inset-bottom));box-shadow:0 -12px 28px rgba(0,0,0,.7);backdrop-filter:blur(8px)}
.dk-navb{flex:1;border:0;background:none;color:#cfc2a8;display:flex;flex-direction:column;align-items:center;gap:2px;
 padding:4px 2px 2px;font-size:10px;font-weight:600;letter-spacing:.6px;text-transform:uppercase;position:relative}
.dk-navb svg{width:23px;height:23px}
.dk-navb.on{color:#ff4b4f}
.dk-navb.on::before{content:"";position:absolute;top:-8px;left:22%;right:22%;height:2.5px;background:#e5383b;border-radius:99px;box-shadow:0 0 10px rgba(229,56,59,.8)}
.dk-profile{position:fixed;inset:0;z-index:70;background:rgba(5,3,1,.66);display:flex;align-items:flex-end;justify-content:center}
.dk-profile-in{width:min(560px,100%);max-height:88vh;overflow-y:auto;border-radius:18px 18px 0 0;
 padding:18px 18px calc(20px + env(safe-area-inset-bottom));background:linear-gradient(170deg,#2a1e14,#171008);
 border:1px solid rgba(244,236,220,.22);box-shadow:0 -18px 44px rgba(0,0,0,.75);color:#f4ecdc;animation:dkpull .32s cubic-bezier(.2,.9,.3,1)}
.dk-profile-h{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}
.dk-profile-h b{font-family:"Anton","Arial Narrow",sans-serif;font-weight:400;font-size:22px;letter-spacing:.3px}
.dk-x{flex:none;width:34px;height:34px;border-radius:50%;border:1px solid rgba(244,236,220,.35);background:rgba(255,255,255,.07);color:#f4ecdc;padding:0}
.dk-profilerank{display:flex;align-items:center;gap:11px;width:100%;text-align:left;padding:11px 13px;border-radius:12px;
 border:1px solid rgba(244,236,220,.25);background:rgba(255,255,255,.05);color:#f4ecdc}
.dk-profilerank .dk-hat{width:34px;height:34px}.dk-profilerank .dk-hat svg{width:23px;height:23px}
.dk-profilerank>span:nth-child(2){flex:1;display:flex;flex-direction:column;line-height:1.15}
.dk-profilerank small{font-size:9px;letter-spacing:1.6px;color:#cdbb98}
.dk-profilerank b{font-family:"Anton","Arial Narrow",sans-serif;font-weight:400;font-size:20px;letter-spacing:.3px}
.dk-langrow{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:14px 0 4px;font-weight:600}
.dk-langrow .langsw{margin:0}
.menu.dk-on #saves{margin-top:12px;background:rgba(20,14,10,.72);border:1px solid rgba(244,236,220,.16);border-radius:12px;padding:14px;color:#f4ecdc}
@media(min-width:560px){.dk-profile{align-items:center}.dk-profile-in{border-radius:18px}}
@media(prefers-reduced-motion:reduce){
 .dk-home.dk-enter,.dk-board.dk-anim .dk-card,.dk-board.dk-anim .dk-strings,.dk-home.dk-enter .dk-phone,
 .dk-home.dk-enter .dk-tab,.dk-open-drawer,.dk-profile-in,.dk-phone,.dk-pdot{animation:none!important}
 .dk-card,.dk-file{transition:none}
}
`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
window.DESK={paint,open:(n)=>{if(EPISODES[n]){SEL=n;CAT=catOf(n).id;}VIEW="desk";PROFILE=false;ANIM="dk-anim";paint();},
 state:()=>({VIEW,CAT,SEL,PROFILE})};
if(typeof onMenu==="function"&&onMenu())try{renderMenu();}catch(e){}
})();
