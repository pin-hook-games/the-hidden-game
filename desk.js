/* Menu «scrivania del detective» v7 — home fotorealistica come il video prototipo approvato da Francesco:
   piastra generata img/ui/home-desk-v5.jpg (scrivania noir dall'alto, lampada, caffè, mappa con fili rossi,
   chiavi, posacenere, cassetto in alluminio aperto con linguette vuote) con sopra, veri e interattivi,
   titolo enorme, grado reale, 4 fascicoli caso grandi sovrapposti, telefono che si illumina,
   schedario poliziesco in alluminio fotografato (piastre img/ui/drawer-front-v7.jpg e
   drawer-open-v7.jpg): le categorie sono 4 cassetti veri con targa e maniglia, ogni caso un
   fascicolo dentro il cassetto aperto visto in prospettiva.
   v5: stessa grafica del concept (piastra e texture cartella generate su misura);
   movimento v4: i fascicoli si muovono come nel video — sequenza d'ingresso (sollevamento e riordino
   in cascata, ~5,6s), respiro continuo sfasato a regime, riordino al cambio categoria.
   Dati reali soltanto: titoli/città/foto da SEASON/thumb, difficoltà da RANK.level, stato da
   canPlay/isDone/best/curOf, grado/stelle/traguardi da RANK. Niente livello/energia inventati.
   Bilingue tramite <html lang>. Si carica dopo engine.js e rank.js. */
(function(){
const EN=(document.documentElement.lang||"").toLowerCase().indexOf("en")===0;
const T=(it,en)=>EN?en:it;
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const N3=n=>String(n).padStart(3,"0");
let VIEW="desk",SEL=null,CAT=null,PROFILE=false,ANIM="dk-anim",lastMenuCat=undefined,OPENING=null,PULL=null;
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
   <span class="dk-rankrow dk-ranksub"><span>${closed}/${total} ${T("chiusi","closed")}</span><span>${window.RANK?RANK.got().length+"/"+RANK.ACH.length+" "+T("traguardi","milestones"):""}${streak?" · 🔥 "+streak:""}</span></span>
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
function catStats(c){const ns=epsIn(c).filter(n=>EPISODES[n]);return{ns,done:ns.filter(isDone).length};}
function drawerPlate(c,small){const st=catStats(c);
 return `<span class="dk-dplate"><b>${esc(c.name)}</b><small>${st.done}/${st.ns.length} ${T("chiusi","closed")}</small></span>
  <span class="dk-dstate">${CAT===c.id?T("APERTO","OPEN"):small?T("APRI","PULL"):T("CHIUSO","CLOSED")}</span>`;}
/* sulla scrivania: lo schedario in alluminio, 4 cassetti = 4 categorie */
function drawerUnit(){
 return `<div class="dk-cabinetunit" role="group" aria-label="${T("Schedario: scegli un cassetto-categoria","Filing cabinet: choose a category drawer")}">
  <div class="dk-cabhead"><span>${T("SCHEDARIO","CASE CABINET")}</span><small>${T("tocca un cassetto per aprirlo","tap a drawer to open it")}</small></div>
  ${CATS.slice(0,4).map((c,k)=>{const on=CAT===c.id;
   const tops=on?`<span class="dk-minifiles" aria-hidden="true">${epsIn(c).slice(0,9).map((n,i)=>`<i style="--i:${i}" class="${SEL===n?"sel":""}">${N3(n)}</i>`).join("")}</span>`:"";
   return `<button type="button" class="dk-minidrawer${on?" on":""}${OPENING===c.id?" justopened":""}" style="--k:${k}"
     data-dk="drawer-cat:${c.id}" aria-expanded="${on}"
     aria-label="${T("Cassetto","Drawer")} ${esc(c.name)}${on?", "+T("aperto: tocca per vedere i fascicoli","open: tap to see the files"):""}">
     ${tops}<span class="dk-minifront">${drawerPlate(c,true)}</span></button>`;}).join("")}
 </div>`;}
function board(){const c=catById(CAT),ns=window4(c,SEL);
 return `<div class="dk-board ${ANIM}">
  <svg class="dk-strings" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M61 15 L35 22.2 L76 23.2 L62 47.2 L23 46.2 L35 22.2 M76 23.2 L62 47.2" fill="none" stroke="#c1121f" stroke-width=".32" opacity=".85"/></svg>
  ${ns.map((n,k)=>card(n,k)).join("")}
 </div>`;}
let ENTERED=false;
function desk(){const enter=ENTERED?"":" dk-enter";ENTERED=true;
 return `<div class="dk dk-home${enter}"><div class="dk-scene" aria-hidden="true"></div>${header()}${rankStrip()}${board()}${phone()}${drawerUnit()}</div>`;}
/* ---------- schedario completo: 4 cassetti-categoria, dentro i fascicoli-caso ---------- */
function folderInDrawer(n,k){const ep=EPISODES[n],s=SEASON[n-1]||[],ok=!!ep&&canPlay(n),b=best(n),cu=ep&&curOf(n),l=lvl(n);
 const state=!ep?`<i class="dk-st soon">${T("IN ARRIVO","COMING")}</i>`:cu?`<i class="dk-st blue">${T("IN CORSO","IN PROGRESS")}</i>`
  :isDone(n)?`<i class="dk-st">${T("CHIUSO","CLOSED")} ${"★".repeat(b)}</i>`:ok?`<i class="dk-st green">${T("NUOVO","NEW")}</i>`:`<i class="dk-st lock">🔒 ${T("BLOCCATO","LOCKED")}</i>`;
 const foot=!ep?`<span class="dk-footoff">${T("IN ARRIVO","COMING")}</span>`
  :ok?`<button type="button" class="dk-folderplay" data-act="play" data-n="${n}">${cu?T("RIPRENDI","RESUME"):b||isDone(n)?T("RIGIOCA","REPLAY"):T("GIOCA","PLAY")} ›</button>`
  :`<span class="dk-footoff">🔒 ${T("chiudi il","close")} ${N3(n-1)}</span>`;
 return `<article class="dk-file${k%2?" dark":""}${ok?"":" locked"}${SEL===n?" sel":""}${PULL===n?" pulling":""}" role="listitem" style="--k:${k};--fr:${[-1.4,.9,-.7,1.2][k%4]}deg">
  <button type="button" class="dk-foldermain" data-dk="pick:${n}" ${ep?"":"disabled"}
   aria-label="${T("Fascicolo","Case file")} ${N3(n)}: ${esc(s[0]||"")}. ${T("Tocca per tirarlo fuori sulla scrivania","Tap to pull it out onto the desk")}">
   <span class="dk-ftab">${T("CASO","CASE")} ${N3(n)}</span>
   <span class="dk-fph">${photoOf(n)}${ok?"":'<span class="dk-flock" aria-hidden="true">'+IC.lock+"</span>"}</span>
   <span class="dk-ftitle">${esc(s[0]||T("In preparazione","Coming soon"))}</span>
   <span class="dk-fmeta">${esc(s[2]||"")}<br>${T("Difficoltà:","Difficulty:")} ${diffName(l)} <span class="dk-dots" aria-hidden="true">${[0,1,2,3].map(d=>`<i class="${d<=l?"on":""}"></i>`).join("")}</span></span>
   ${state}
  </button>
  <div class="dk-folderfoot">${foot}</div>
 </article>`;}
function drawerSection(c){const on=CAT===c.id,ns=epsIn(c);
 return `<section class="dk-drawersec${on?" on":""}${OPENING===c.id?" justopened":""}" data-cat="${c.id}">
  <button type="button" class="dk-drawerfront" data-dk="drawer-cat:${c.id}" aria-expanded="${on}"
   aria-label="${T("Cassetto","Drawer")} ${esc(c.name)}${on?", "+T("aperto","open"):""}">
   ${drawerPlate(c,false)}<span class="dk-dchev" aria-hidden="true">${on?"▾":"›"}</span>
  </button>
  ${on?`<div class="dk-drawerinside">
    <div class="dk-drawerlip" aria-hidden="true"><span>${esc(c.name)} · 20 ${T("fascicoli","files")}</span><small>${T("scorri i fascicoli →","scroll the files →")}</small></div>
    <div class="dk-folderrail" role="list" aria-label="${T("Fascicoli del cassetto","Files in the drawer")} ${esc(c.name)}">
     ${ns.map((n,k)=>folderInDrawer(n,k)).join("")}
    </div>
   </div>`:""}
 </section>`;}
function drawerView(){const total=CATS.slice(0,4).reduce((a,c)=>a+catStats(c).done,0);
 return `<div class="dk dk-drawerv">
  <div class="dk-bar"><button type="button" class="dk-back" data-dk="desk">‹ ${T("Scrivania","Desk")}</button>
   <b>${T("Schedario","Case cabinet")}</b><span class="dk-barcount">${total}/80 ${T("chiusi","closed")}</span></div>
  <p class="dk-cabhint">${T("Ogni categoria è un cassetto. Apri un cassetto e tira fuori il fascicolo del caso.","Each category is a drawer. Open a drawer and pull out a case file.")}</p>
  <div class="dk-cabinet">${CATS.slice(0,4).map(drawerSection).join("")}</div>
  <p class="dk-hint">${T("Tocca un fascicolo: si solleva dal cassetto e si apre sulla scrivania","Tap a file: it lifts out of the drawer and opens on the desk")}</p>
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
 const rail=host.querySelector(".dk-folderrail"),selfile=rail&&rail.querySelector(".dk-file.sel");
 if(rail&&selfile)rail.scrollLeft=Math.max(0,selfile.offsetLeft-(rail.clientWidth-selfile.clientWidth)/2);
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
 else if(a.startsWith("cat:")||a.startsWith("drawer-cat:")){const id=a.slice(a.indexOf(":")+1);
  if(catById(id)&&id!==CAT){CAT=id;SEL=suggestedIn(catById(id));ANIM="dk-anim";OPENING=id;}
  else if(catById(id)&&VIEW==="desk"){VIEW="drawer";OPENING=id;scroll=true;}}
 else if(a.startsWith("pick:")){const n=+a.slice(5);if(!EPISODES[n]||PULL)return;
  const reduced=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(VIEW==="drawer"&&!reduced){PULL=n;paint();
   setTimeout(()=>{PULL=null;SEL=n;CAT=catOf(n).id;VIEW="desk";ANIM="dk-anim";OPENING=null;paint();
    const m=document.getElementById("menu");if(m)m.scrollTop=0;},520);return;}
  SEL=n;CAT=catOf(n).id;VIEW="desk";ANIM="dk-anim";scroll=true;}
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
 background:linear-gradient(rgba(5,3,1,.82),rgba(5,3,1,.9)),url(img/ui/home-desk-v5.jpg) center/cover no-repeat;filter:blur(2px)}
.menu.dk-on .menu-in{position:relative;z-index:1;max-width:none;gap:0}
.menu.dk-on .menu-in>*:not(#desk){display:none!important}
.dk{position:relative;color:#f4ecdc;font-family:"IBM Plex Sans",sans-serif}
.dk button{font:inherit;color:inherit;cursor:pointer;text-align:center}
.dk .dk-cmain,.dk .dk-rank,.dk .dk-file,.dk .dk-phone,.dk .dk-profilerank{text-align:left}
.dk-hidden-slot{display:none}
/* ---------- scena fotorealistica (piastra) ---------- */
.dk-home{container-type:inline-size;overflow:hidden;margin:0 auto;background:#0a0603;
 width:min(100%,calc((100dvh - 58px)*.52));height:calc(100dvh - 58px);
 box-shadow:0 0 70px rgba(0,0,0,.9)}
.dk-scene{position:absolute;inset:0;background:url(img/ui/home-desk-v5.jpg) center/100% 100% no-repeat;filter:brightness(1.06) contrast(1.04) saturate(1.03)}
.dk-scene::after{content:"";position:absolute;inset:0;
 background:radial-gradient(ellipse 72% 42% at 38% 28%,rgba(255,190,110,.08),rgba(0,0,0,0) 48%,rgba(0,0,0,.34) 100%),
 linear-gradient(90deg,rgba(0,0,0,.16),rgba(0,0,0,0) 14%,rgba(0,0,0,0) 86%,rgba(0,0,0,.34)),
 linear-gradient(180deg,rgba(0,0,0,.34),rgba(0,0,0,0) 16%,rgba(0,0,0,0) 78%,rgba(0,0,0,.12))}
.dk-home.dk-enter{animation:dkcamera 6.2s cubic-bezier(.25,.7,.3,1) backwards}
@keyframes dkcamera{from{transform:scale(1.085) translateY(1.1%);transform-origin:50% 36%}55%{transform:scale(1.03) translateY(.3%);transform-origin:50% 36%}to{transform:scale(1);transform-origin:50% 36%}}
/* ---------- testata ---------- */
.dk-head{position:absolute;left:0;right:0;top:1.1%;height:15.6%;z-index:6;pointer-events:none}
.dk-head button{pointer-events:auto}
.dk-brand{position:absolute;left:11.5%;top:0;transform:rotate(-1.2deg);transform-origin:left top;line-height:.9;
 font-family:"Anton","Arial Narrow",sans-serif;color:#efe6d2;filter:drop-shadow(0 3px 3px rgba(0,0,0,.65)) drop-shadow(0 10px 22px rgba(0,0,0,.7))}
.dk-b1{display:block;font-size:13.7cqw;letter-spacing:.18cqw;
 background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.55' numOctaves='3'/%3E%3CfeColorMatrix values='0 0 0 0 .16 0 0 0 0 .11 0 0 0 0 .05 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E"),linear-gradient(178deg,#f9f1de 18%,#e6d7ba 52%,#bfa87f 80%,#ecdfc2);
 -webkit-background-clip:text;background-clip:text;color:transparent}
.dk-b2{display:flex;align-items:baseline;gap:2.4cqw;margin-left:7.5cqw;margin-top:-1.2cqw}
.dk-b2 small{font-size:7.9cqw;letter-spacing:.5cqw;color:#f2e9d5}
.dk-b2 b{position:relative;font-size:15.2cqw;font-style:italic;letter-spacing:.2cqw;transform:skewX(-7deg);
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
.dk-tag{position:absolute;left:36%;top:96%;margin:0;font-size:1.85cqw;font-weight:600;letter-spacing:.62cqw;
 color:#ecdfc6;text-shadow:0 1px 5px #000,0 2px 10px rgba(0,0,0,.8);white-space:nowrap}
/* ---------- box grado + nota sulla mappa ---------- */
.dk-rank{position:absolute;left:1.2%;top:15.8%;z-index:6;width:31%;padding:1.35cqw 1.9cqw 1.5cqw;border-radius:2.2cqw;
 border:.35cqw solid rgba(240,226,198,.42);background:linear-gradient(160deg,rgba(22,16,11,.9),rgba(10,7,4,.84));
 box-shadow:0 14px 26px rgba(0,0,0,.68),inset 0 1px 0 rgba(255,255,255,.14);color:#f4ecdc;backdrop-filter:blur(2px)}
.dk-rankrow{display:flex;align-items:center;gap:2.2cqw}
.dk-hat{display:inline-flex;flex:none;width:6cqw;height:6cqw;border-radius:50%;border:.4cqw solid rgba(240,226,198,.55);
 align-items:center;justify-content:center;color:#e9d9b8}
.dk-hat svg{width:5cqw;height:5cqw}
.dk-ranktx{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.12}
.dk-ranktx small{font-size:2.3cqw;letter-spacing:.45cqw;color:#cdbb98}
.dk-ranktx b{font-family:"Anton","Arial Narrow",sans-serif;font-weight:400;font-size:3.15cqw;letter-spacing:.1cqw;
 white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dk-rankstars{font-family:"IBM Plex Mono",monospace;font-size:3.4cqw;color:#f2be3c}
.dk-rankbar{display:block;height:1.25cqw;border-radius:99px;background:rgba(255,255,255,.16);margin:1.45cqw 0 1.35cqw;overflow:hidden}
.dk-rankbar i{display:block;height:100%;background:linear-gradient(90deg,#b3261e,#e5383b);border-radius:99px}
.dk-ranksub{justify-content:space-between;font-size:1.9cqw;color:#d8c9ad;white-space:nowrap}
.dk-note2{position:absolute;left:84%;top:18.4%;z-index:7;width:13%;transform:rotate(2deg);text-align:center;background:rgba(233,221,194,.94);padding:1.2cqw .8cqw;box-shadow:0 4px 10px rgba(0,0,0,.5);
 font-family:"Caveat","Comic Sans MS",cursive;font-weight:600;font-size:2.65cqw;line-height:1.02;color:#3a2c18;
 text-shadow:0 0 6px rgba(232,220,192,.65)}
/* ---------- fascicoli grandi sovrapposti ---------- */
.dk-board{position:absolute;inset:0;z-index:4;pointer-events:none}
.dk-strings{position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none;
 filter:drop-shadow(0 2px 2px rgba(0,0,0,.65));animation:dkstringpulse 6.5s ease-in-out infinite}
.dk-card{position:absolute;z-index:2;pointer-events:auto;display:flex;flex-direction:column;
 width:42.5%;height:24.1%;padding:4.7cqw 2.45cqw 1.7cqw;border-radius:1cqw 2.2cqw .8cqw .8cqw;color:#211a12;
 transform:rotate(var(--r));transition:translate .25s,scale .25s,rotate .25s;
 animation:dkidle var(--idle,7s) ease-in-out calc(var(--k)*-1.73s) infinite;will-change:transform;
 background-image:linear-gradient(165deg,rgba(255,238,200,.10),rgba(80,52,20,.16) 78%),url(img/ui/folder-tan.jpg);background-size:cover;background-position:center;
 box-shadow:0 5.5cqw 7cqw rgba(0,0,0,.72),0 1.2cqw 2.4cqw rgba(0,0,0,.55),inset 0 .4cqw 0 rgba(255,246,224,.5),inset 0 -3cqw 5cqw rgba(101,72,32,.35)}
.dk-card.dark{color:#f0e7d3;
 background-image:linear-gradient(165deg,rgba(255,238,200,.07),rgba(0,0,0,.28) 82%),url(img/ui/folder-dark.jpg);background-size:cover;background-position:center;
 box-shadow:0 5.5cqw 7cqw rgba(0,0,0,.78),0 1.2cqw 2.4cqw rgba(0,0,0,.6),inset 0 .4cqw 0 rgba(255,246,224,.22),inset 0 -3cqw 5cqw rgba(0,0,0,.5)}
.dk-card:nth-child(2){z-index:2;left:19.5%;top:23.7%;width:37.5%;--r:-2.2deg;--sx:4cqw;--sr:-3.2deg;--idle:7.4s}
.dk-card:nth-child(3){z-index:3;left:57.2%;top:24%;width:41.3%;--r:2.7deg;--sx:-4cqw;--sr:3deg;--idle:8.6s}
.dk-card:nth-child(4){z-index:4;left:2.2%;top:46.2%;width:42%;--r:-1.7deg;--sx:3.5cqw;--sr:2.6deg;--idle:6.9s}
.dk-card:nth-child(5){z-index:5;left:43.8%;top:47%;width:35.8%;--r:2.1deg;--sx:-3cqw;--sr:-2.4deg;--idle:9.2s}
.dk-card:hover,.dk-card:focus-within{translate:0 -1.9cqw;scale:1.035;rotate:calc(var(--r)*-1);z-index:8}
.dk-card.sel{box-shadow:0 0 0 .45cqw rgba(229,56,59,.75),0 5.5cqw 7cqw rgba(0,0,0,.72)}
.dk-card.is-locked{filter:saturate(.72) brightness(.9)}
.dk-card.is-locked .dk-cph img,.dk-card.is-locked .dk-cph svg{filter:sepia(.3) contrast(1.05) brightness(.42) saturate(.55)}
.dk-ctab{position:absolute;left:2.2cqw;top:0;padding:.9cqw 2.3cqw 1.05cqw;background:#14110d;color:#f4ecdc;
 font-family:"IBM Plex Mono",monospace;font-weight:600;font-size:2.65cqw;letter-spacing:.22cqw;
 border-radius:0 0 1cqw 1cqw;box-shadow:0 3px 7px rgba(0,0,0,.5)}
.dk-cpin{position:absolute;left:50%;top:-1.8cqw;width:3.8cqw;height:3.8cqw;margin-left:-1.9cqw;border-radius:50%;z-index:5;
 background:radial-gradient(circle at 35% 32%,#ff8a7a,#c1121f 58%,#5f0810);box-shadow:2px 4px 5px rgba(0,0,0,.65)}
.dk-clip{position:absolute;left:3.4cqw;top:4.6cqw;width:2.6cqw;height:8.6cqw;z-index:5;transform:rotate(7deg);
 border:.65cqw solid rgba(196,200,205,.9);border-radius:99px;box-shadow:1px 2px 3px rgba(0,0,0,.45)}
.dk-clip::after{content:"";position:absolute;left:.55cqw;top:1.1cqw;width:1cqw;height:5.4cqw;
 border:.5cqw solid rgba(196,200,205,.85);border-radius:99px}
.dk-cmain{flex:1;min-height:0;display:flex;flex-direction:column;width:100%;padding:0;border:0;background:none;color:inherit;text-align:left}
.dk-cph{position:relative;display:block;flex:none;height:24.2cqw;overflow:hidden;padding:1.05cqw;
 border:.35cqw solid rgba(20,14,8,.65);background:linear-gradient(160deg,#f0e7d3,#cfc2a8);box-shadow:0 2px 8px rgba(0,0,0,.5),inset 0 0 0 1px rgba(255,255,255,.35)}
.dk-card.dark .dk-cph{border-color:rgba(244,236,220,.28);background:linear-gradient(160deg,#ddd2ba,#a99a7e)}
.dk-cph img,.dk-cph svg{width:100%;height:100%;object-fit:cover;display:block;filter:sepia(.24) contrast(1.07) brightness(.93)}
.dk-badge2{position:absolute;right:2cqw;top:2cqw;padding:.6cqw 1.8cqw;border-radius:.8cqw;
 font-size:2.5cqw;font-weight:700;letter-spacing:.2cqw;color:#fff;background:#b3261e;box-shadow:0 3px 8px rgba(0,0,0,.55)}
.dk-badge2.blue{background:#1d4e89}.dk-badge2.dark{background:rgba(18,14,10,.88);color:#f2be3c}
.dk-clockic{position:absolute;left:50%;top:50%;width:9.5cqw;height:9.5cqw;margin:-4.75cqw 0 0 -4.75cqw;border-radius:50%;
 background:rgba(12,9,6,.55);border:.45cqw solid rgba(244,236,220,.55);color:#f4ecdc;display:flex;align-items:center;justify-content:center}
.dk-clockic svg{width:5cqw;height:5cqw}
.dk-ctitle{display:block;margin-top:1.25cqw;font-family:"Anton","Arial Narrow",sans-serif;font-weight:400;
 font-size:3.8cqw;line-height:1.03;letter-spacing:.08cqw;text-transform:uppercase;min-height:7.5cqw;
 display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.dk-card:nth-child(5) .dk-ctitle{font-size:3.5cqw}
.dk-card:nth-child(5) .dk-cph{height:21.6cqw}
.dk-card:nth-child(5) .dk-ctitle{min-height:6.1cqw}
.dk-cdiff{display:flex;align-items:center;gap:1.25cqw;margin-top:.25cqw;font-size:2.38cqw;opacity:.88;white-space:nowrap}
.dk-dots{display:inline-flex;gap:.75cqw}.dk-dots i{width:1.65cqw;height:1.65cqw;border-radius:50%;border:.4cqw solid currentColor;opacity:.55}
.dk-dots i.on{background:#c1121f;border-color:#c1121f;opacity:1}
.dk-cfoot{display:flex;align-items:center;justify-content:space-between;gap:1.2cqw;margin-top:auto;padding-top:1.15cqw}
.dk-card:nth-child(5) .dk-cfoot{flex-direction:column;align-items:flex-start;gap:1.2cqw}
.dk-cplace{display:inline-flex;align-items:center;gap:.6cqw;font-size:2.12cqw;font-weight:600;min-width:0;max-width:38%;
 white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dk-cplace svg{width:3.2cqw;height:3.2cqw;flex:none}
.dk-play{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:1cqw;border:0;border-radius:1cqw;
 padding:1.2cqw 1.75cqw;background:linear-gradient(180deg,#d92b31,#9c171e);color:#fff!important;
 font-family:"Anton","Arial Narrow",sans-serif;font-weight:400;font-size:2.9cqw;letter-spacing:.2cqw;
 box-shadow:0 .9cqw 0 #5f0810,0 8px 16px rgba(0,0,0,.5)}
.dk-play:active{transform:translateY(2px);box-shadow:0 1px 0 #5f0810}
.dk-play.locked{background:rgba(20,16,12,.55);color:#e8dcc4!important;box-shadow:inset 0 0 0 .45cqw rgba(244,236,220,.5);
 font-size:2.7cqw;padding:1.5cqw 1.9cqw}
.dk-play.locked svg{width:3.4cqw;height:3.4cqw}
.dk-play.off{background:rgba(20,16,12,.4);color:#e8dcc4;font-size:3cqw;padding:1.7cqw 2.6cqw;border-radius:1cqw;
 font-family:"Anton","Arial Narrow",sans-serif;letter-spacing:.3cqw}
/* ---------- telefono ---------- */
.dk-phone{position:absolute;right:1.1%;top:47.3%;z-index:7;width:19.7%;aspect-ratio:9/19.2;padding:1.15cqw;
 border-radius:5.5cqw;background:linear-gradient(160deg,#26262a,#08080a 60%);border:.35cqw solid #45454b;
 transform:rotate(4.5deg);text-align:left;animation:dkbuzz 5.5s ease-in-out infinite;
 box-shadow:0 7cqw 9cqw rgba(0,0,0,.85),0 0 5cqw rgba(150,180,230,.16),inset 0 0 0 .3cqw rgba(255,255,255,.08)}
.dk-pscr{display:flex;flex-direction:column;height:100%;border-radius:4.4cqw;padding:3.2cqw 2.2cqw 2.6cqw;color:#fff;
 background:radial-gradient(ellipse 120% 48% at 50% 0%,#1a2432,#070b12 52%,#020305);box-shadow:inset 0 0 7cqw rgba(90,120,165,.13);overflow:hidden}
.dk-pscr>*{flex:none}
.dk-pdate{font-size:2cqw;color:#aebfd8;text-transform:capitalize;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dk-clock{font-size:6.15cqw;font-weight:300;line-height:1.08;letter-spacing:.1cqw}
.dk-plabel{display:flex;align-items:center;gap:1.1cqw;margin-top:auto;padding:1.6cqw 1.8cqw 0;border-radius:2.6cqw 2.6cqw 0 0;background:rgba(255,255,255,.07);backdrop-filter:blur(3px);font-size:1.28cqw;font-weight:700;
 letter-spacing:.02cqw;white-space:nowrap;color:#ffb3ab}
.dk-pdot{width:2cqw;height:2cqw;border-radius:50%;background:#e5383b;box-shadow:0 0 9px #e5383b;animation:dkpulse 1.8s ease-in-out infinite}
.dk-ptitle{padding:.65cqw 1.6cqw 0;background:rgba(255,255,255,.07);font-size:2.05cqw;font-weight:700;line-height:1.12;
 display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.dk-psub{padding:.65cqw 1.6cqw 1.1cqw;background:rgba(255,255,255,.07);border-radius:0 0 2.6cqw 2.6cqw;font-size:2.05cqw;color:#c6d3e6;line-height:1.22}
.dk-pcta{margin-top:1.25cqw;background:rgba(229,56,59,.16);border:.4cqw solid rgba(255,120,110,.75);border-radius:99px;text-align:center;
 font-size:2.65cqw;font-weight:700;padding:1cqw 0;color:#ffd9d4}
.dk-pfinger{align-self:center;margin-top:1cqw;font-size:3.4cqw;color:rgba(255,255,255,.55);line-height:1}
@keyframes dkpulse{0%,100%{opacity:1}50%{opacity:.35}}
@keyframes dkbuzz{0%,88%,100%{transform:rotate(4.5deg)}90%{transform:rotate(3.7deg) translateX(-1px)}92%{transform:rotate(5.3deg) translateX(1px)}94%{transform:rotate(3.9deg)}96%{transform:rotate(5deg)}}
/* ---------- schedario sulla scrivania: 4 cassetti-categoria in alluminio vero ---------- */
/* piastra fotografica drawer-front-v7.jpg: targa vuota a sinistra-centro, maniglia vera a destra;
   sopra vanno solo i testi veri (categoria scritta a macchina sulla targa, stato stampigliato) */
.dk-cabinetunit{position:absolute;left:1.6%;right:1.6%;top:65.2%;bottom:.7%;z-index:5;
 display:flex;flex-direction:column;gap:.55cqw;padding:1.15cqw 1.25cqw 1.35cqw;border-radius:1.6cqw;
 background:linear-gradient(90deg,#14100b,#3a3126 4.5%,#17120c 12%,#100c08 88%,#33291d 96%,#0d0906);
 border:.35cqw solid rgba(214,196,160,.3);
 box-shadow:0 6cqw 9cqw rgba(0,0,0,.85),inset 0 .5cqw 0 rgba(255,240,210,.22),inset 0 -3cqw 5cqw rgba(0,0,0,.65),inset 2.2cqw 0 3cqw rgba(255,196,120,.07)}
.dk-cabhead{display:flex;align-items:baseline;justify-content:space-between;gap:3cqw;padding:.15cqw .8cqw 0;margin-bottom:3.3cqw;color:#d9c9a6}
.dk-cabhead span{font-family:"IBM Plex Mono",monospace;font-weight:700;font-size:2.05cqw;letter-spacing:.6cqw;text-shadow:0 1px 3px #000,0 -1px 0 rgba(255,240,210,.18)}
.dk-cabhead small{display:none}
.dk-minidrawer{position:relative;flex:1;min-height:0;width:100%;border:0;padding:0;text-align:left;border-radius:1cqw;
 color:#f0e7d3;overflow:visible;background:none;transition:transform .4s cubic-bezier(.25,.8,.3,1),filter .4s}
.dk-minidrawer.on{flex:1.66;transform:translateY(.7cqw) scale(1.014);z-index:3}
.dk-minidrawer:hover,.dk-minidrawer:focus-visible{filter:brightness(1.14);transform:translateY(.45cqw) scale(1.006)}
.dk-minidrawer.on:hover{transform:translateY(.9cqw) scale(1.018)}
.dk-minidrawer.justopened{animation:dkdraweropen .95s cubic-bezier(.22,.85,.3,1)}
@keyframes dkdraweropen{0%{transform:translateY(-1.8cqw) scale(.982);filter:brightness(.78)}
 42%{transform:translateY(1.9cqw) scale(1.034);filter:brightness(1.18)}
 72%{transform:translateY(.45cqw) scale(1.01);filter:brightness(1.04)}
 100%{transform:translateY(.7cqw) scale(1.014);filter:brightness(1)}}
.dk-minifiles{position:absolute;left:5%;right:5%;top:-3.15cqw;height:5cqw;z-index:1;display:flex;align-items:flex-end;gap:.9cqw;pointer-events:none;
 filter:drop-shadow(0 -1.2cqw 1.6cqw rgba(0,0,0,.55))}
.dk-minifiles i{flex:1;height:100%;display:flex;align-items:flex-start;justify-content:center;padding-top:.6cqw;
 font-style:normal;font-family:"IBM Plex Mono",monospace;font-size:1.55cqw;font-weight:700;color:#4a3820;
 background-image:linear-gradient(180deg,rgba(255,242,214,.28),rgba(90,62,28,.24)),url(img/ui/folder-tan.jpg);background-size:cover;
 border-radius:.8cqw .8cqw 0 0;box-shadow:inset 0 .45cqw 0 rgba(255,248,228,.7),inset -1.2cqw 0 1.8cqw rgba(80,52,20,.35);
 transform:rotate(calc((var(--i) - 4)*.55deg)) translateY(calc((var(--i) % 3)*.35cqw))}
.dk-minifiles i:nth-child(even){background-image:linear-gradient(180deg,rgba(255,242,214,.1),rgba(0,0,0,.32)),url(img/ui/folder-dark.jpg);color:#e8dcc4}
.dk-minifiles i.sel{background-image:linear-gradient(180deg,rgba(255,255,255,.2),rgba(0,0,0,.2)),linear-gradient(180deg,#c62a30,#8f141b);color:#fff;transform:translateY(-1.25cqw)}
.dk-minifront{position:relative;z-index:2;display:block;height:100%;border-radius:1cqw;
 background:url(img/ui/drawer-front-v7.jpg) center/100% 132% no-repeat;
 box-shadow:inset 0 .45cqw 0 rgba(255,246,224,.34),inset 0 -2.2cqw 3cqw rgba(0,0,0,.5),0 1.8cqw 2.8cqw rgba(0,0,0,.68)}
.dk-minidrawer:nth-child(3) .dk-minifront{background-position:center 58%;filter:brightness(.94)}
.dk-minidrawer:nth-child(4) .dk-minifront{background-position:center 44%;filter:brightness(1.05)}
.dk-minidrawer:nth-child(5) .dk-minifront{background-position:center 62%;filter:brightness(.9) saturate(.94)}
.dk-minidrawer.on .dk-minifront{background-size:100% 108%;
 box-shadow:inset 0 .45cqw 0 rgba(255,246,224,.42),inset 0 -2.2cqw 3cqw rgba(0,0,0,.45),0 3.6cqw 5.5cqw rgba(0,0,0,.78),0 0 0 .3cqw rgba(229,56,59,.38)}
/* testo vero dentro la targa fotografica (x 18.5–46.5%, y 25–75% della piastra) */
.dk-dplate{position:absolute;left:19.2%;top:15%;width:26.6%;height:70%;display:flex;flex-direction:column;
 align-items:center;justify-content:center;gap:.35cqw;text-align:center;color:#33261a;pointer-events:none}
.dk-dplate b{font-family:"IBM Plex Mono",monospace;font-weight:700;font-size:2.62cqw;line-height:1.02;letter-spacing:0;
 text-transform:uppercase;max-width:100%;text-shadow:0 1px 0 rgba(255,248,228,.45)}
.dk-dplate small{font-family:"IBM Plex Mono",monospace;font-size:1.62cqw;font-weight:700;letter-spacing:.14cqw;color:#5d4930;white-space:nowrap}
.dk-minidrawer:nth-child(5) .dk-dplate b{font-size:2.32cqw}
.dk-dstate{position:absolute;right:2.6%;bottom:9%;font-family:"IBM Plex Mono",monospace;font-size:1.8cqw;font-weight:700;
 letter-spacing:.22cqw;color:rgba(233,220,192,.82);text-shadow:0 1px 4px #000;pointer-events:none}
.dk-minidrawer.on .dk-dstate,.dk-drawersec.on .dk-dstate{color:#ffb3ab}
/* ---------- animazioni come il video: fascicoli che si sollevano e si riordinano ---------- */
/* sequenza d'ingresso/cambio categoria: ogni fascicolo cade sul piano, si solleva staccandosi
   (ombra più grande e morbida), si sposta verso il vicino riordinandosi e si riappoggia;
   in cascata uno alla volta, ~5,6s in tutto. Sotto continua il respiro (dkidle). */
.dk-board.dk-anim .dk-card{animation:dkidle var(--idle,7s) ease-in-out calc(var(--k)*-1.73s) infinite,
 dkseq 3.4s cubic-bezier(.3,.75,.3,1) calc(.35s + var(--k)*.62s) backwards}
@keyframes dkseq{
 0%{transform:rotate(calc(var(--r) - 7deg)) translateY(-11cqw) scale(.93);opacity:0;z-index:calc(12 - var(--k));pointer-events:none;
  box-shadow:0 11cqw 12cqw rgba(0,0,0,.5),0 2cqw 4cqw rgba(0,0,0,.4)}
 12%{transform:rotate(var(--r)) translateY(0) scale(1);opacity:1;z-index:2;pointer-events:auto;
  box-shadow:0 5.5cqw 7cqw rgba(0,0,0,.72),0 1.2cqw 2.4cqw rgba(0,0,0,.55)}
 32%{transform:rotate(calc(var(--r) + var(--sr))) translate(calc(var(--sx)*.55),-6.8cqw) scale(1.045);opacity:1;z-index:calc(12 - var(--k));
  box-shadow:0 11cqw 12cqw rgba(0,0,0,.52),0 2.5cqw 5cqw rgba(0,0,0,.42)}
 50%{transform:rotate(calc(var(--r) - var(--sr)*.6)) translate(var(--sx),-5.1cqw) scale(1.035);z-index:calc(12 - var(--k));
  box-shadow:0 10cqw 11cqw rgba(0,0,0,.55),0 2.2cqw 4.6cqw rgba(0,0,0,.45)}
 68%{transform:rotate(calc(var(--r) + var(--sr)*.3)) translate(calc(var(--sx)*.32),-2.1cqw) scale(1.015);z-index:calc(8 - var(--k));
  box-shadow:0 7.5cqw 8.5cqw rgba(0,0,0,.64),0 1.6cqw 3.2cqw rgba(0,0,0,.5)}
 84%{transform:rotate(var(--r)) translateY(.8cqw) scale(.995);z-index:2;
  box-shadow:0 4.2cqw 5.5cqw rgba(0,0,0,.78),0 .9cqw 1.8cqw rgba(0,0,0,.6)}
 100%{transform:rotate(var(--r)) translateY(0) scale(1);opacity:1;z-index:2;
  box-shadow:0 5.5cqw 7cqw rgba(0,0,0,.72),0 1.2cqw 2.4cqw rgba(0,0,0,.55)}}
/* respiro a regime: fasi sfasate, ogni tanto un sollevamento più marcato, ombra sincronizzata */
@keyframes dkidle{
 0%,100%{transform:rotate(var(--r)) translateY(0) scale(1);
  box-shadow:0 5.5cqw 7cqw rgba(0,0,0,.72),0 1.2cqw 2.4cqw rgba(0,0,0,.55)}
 22%{transform:rotate(calc(var(--r) + var(--sr)*.18)) translateY(-1.05cqw) scale(1.009);
  box-shadow:0 6.8cqw 8.2cqw rgba(0,0,0,.66),0 1.5cqw 3cqw rgba(0,0,0,.52)}
 45%{transform:rotate(var(--r)) translateY(-.3cqw) scale(1.003);
  box-shadow:0 5.9cqw 7.4cqw rgba(0,0,0,.7),0 1.3cqw 2.6cqw rgba(0,0,0,.54)}
 68%{transform:rotate(calc(var(--r) - var(--sr)*.24)) translateY(-2.45cqw) scale(1.019);z-index:calc(3 + var(--k));
  box-shadow:0 8.6cqw 9.6cqw rgba(0,0,0,.6),0 1.9cqw 3.8cqw rgba(0,0,0,.48)}
 86%{transform:rotate(var(--r)) translateY(-.6cqw) scale(1.005);
  box-shadow:0 6.2cqw 7.8cqw rgba(0,0,0,.68),0 1.4cqw 2.8cqw rgba(0,0,0,.53)}}
.dk-home.dk-enter .dk-phone{animation:dkphonein .9s 2.7s cubic-bezier(.2,.9,.3,1.12) backwards,
 dkbuzz 5.5s 4.1s ease-in-out infinite,dkphoneglow 3.4s 3.6s ease-in-out infinite alternate}
@keyframes dkphoneglow{from{box-shadow:0 7cqw 9cqw rgba(0,0,0,.85),0 0 5cqw rgba(150,180,230,.16),inset 0 0 0 .3cqw rgba(255,255,255,.08)}
 to{box-shadow:0 7cqw 9cqw rgba(0,0,0,.85),0 0 9cqw rgba(170,200,245,.34),inset 0 0 0 .3cqw rgba(255,255,255,.12)}}
.dk-home.dk-enter .dk-cabinetunit{animation:dkdrawerup 1.15s 3.55s cubic-bezier(.25,.8,.3,1) backwards}
@keyframes dkdrawerup{from{transform:translateY(4.5cqw);opacity:.35}to{transform:none;opacity:1}}
.dk-home.dk-enter .dk-minidrawer{animation:dkminidrawerup .8s cubic-bezier(.2,.9,.3,1.1) backwards;animation-delay:calc(3.9s + var(--k)*.16s)}
.dk-board.dk-anim .dk-strings{animation:dkstringpulse 6.5s ease-in-out infinite,dkfade 1.5s 4.1s backwards}
@keyframes dkstringpulse{0%,100%{opacity:.78}50%{opacity:1}}
@keyframes dkphonein{from{transform:rotate(12deg) translate(7cqw,9cqw);opacity:0}to{transform:rotate(4.5deg);opacity:1}}
@keyframes dkminidrawerup{from{transform:translateY(6cqw);opacity:0}to{transform:translateY(0);opacity:1}}
@keyframes dkfade{from{opacity:0}to{opacity:1}}
/* ---------- schedario completo: 4 cassetti veri, fascicoli dentro ---------- */
.dk-drawerv{max-width:640px;margin:0 auto;padding:16px 12px 96px}
.dk-bar{display:flex;align-items:center;gap:12px;margin:2px 0 8px}
.dk-bar b{font-family:"Anton","Arial Narrow",sans-serif;font-weight:400;font-size:27px;letter-spacing:.4px;text-shadow:0 2px 8px rgba(0,0,0,.7)}
.dk-barcount{margin-left:auto;font-family:"IBM Plex Mono",monospace;font-size:12.5px;color:#d8c9ad;white-space:nowrap}
.dk-back{flex:none;border:1px solid rgba(244,236,220,.4);background:rgba(18,12,8,.6);border-radius:99px;padding:7px 13px;font-size:13px;color:#f4ecdc}
.dk-cabhint{margin:0 2px 13px;font-size:13px;line-height:1.45;color:#e2d3b4;text-shadow:0 1px 4px #000}
.dk-cabinet{padding:9px 8px 11px;border-radius:9px;border:1px solid rgba(214,196,160,.32);
 background:linear-gradient(90deg,#100c08,#3a3126 4%,#17120c 11%,#0e0a07 89%,#33291d 96.5%,#0b0805);
 box-shadow:0 30px 52px rgba(0,0,0,.82),inset 0 2px 0 rgba(255,240,210,.2),inset 0 -16px 26px rgba(0,0,0,.65),inset 10px 0 18px rgba(255,196,120,.05)}
.dk-drawersec{margin-bottom:7px}.dk-drawersec:last-child{margin-bottom:0}
.dk-drawerfront{position:relative;display:block;width:100%;height:94px;padding:0;border:0;border-radius:6px;
 color:#f0e7d3;text-align:left;overflow:visible;
 background:url(img/ui/drawer-front-v7.jpg) center/100% 100% no-repeat;
 box-shadow:inset 0 2px 0 rgba(255,246,224,.34),inset 0 -12px 16px rgba(0,0,0,.5),0 10px 18px rgba(0,0,0,.66);
 transition:transform .4s cubic-bezier(.25,.8,.3,1),filter .4s}
.dk-drawerfront:hover,.dk-drawerfront:focus-visible{filter:brightness(1.13);transform:translateY(3px) scale(1.005)}
.dk-drawerfront .dk-dplate{left:19.2%;top:17%;width:26.6%;height:66%;gap:2px}
.dk-drawerfront .dk-dplate b{font-size:13px;line-height:1.03;letter-spacing:0}
.dk-drawerfront .dk-dplate small{font-size:9.5px}
.dk-drawerfront .dk-dstate{right:12px;bottom:9px;font-size:10px}
.dk-dchev{position:absolute;right:12px;top:8px;font-size:22px;line-height:1;color:rgba(233,220,192,.9);text-shadow:0 2px 5px #000;pointer-events:none}
.dk-drawersec:nth-child(2) .dk-drawerfront{background-position:center 58%;filter:brightness(.94)}
.dk-drawersec:nth-child(3) .dk-drawerfront{background-position:center 44%;filter:brightness(1.05)}
.dk-drawersec:nth-child(4) .dk-drawerfront{background-position:center 62%;filter:brightness(.9) saturate(.94)}
.dk-drawersec.on .dk-drawerfront{transform:translateY(6px) scale(1.01);
 box-shadow:inset 0 2px 0 rgba(255,246,224,.42),inset 0 -12px 16px rgba(0,0,0,.45),0 18px 28px rgba(0,0,0,.76),0 0 0 1.5px rgba(229,56,59,.42)}
.dk-drawersec.justopened .dk-drawerfront{animation:dkdraweropen2 .95s cubic-bezier(.22,.85,.3,1)}
@keyframes dkdraweropen2{0%{transform:translateY(-8px) scale(.988);filter:brightness(.78)}
 42%{transform:translateY(11px) scale(1.018);filter:brightness(1.18)}
 72%{transform:translateY(3px) scale(1.006);filter:brightness(1.04)}
 100%{transform:translateY(6px) scale(1.01);filter:brightness(1)}}
/* interno cassetto fotografato in prospettiva: pareti, guide, fronte con maniglia in basso;
   i fascicoli veri stanno dentro, sopra il fondo in ombra */
.dk-drawerinside{position:relative;margin:8px 2px 3px;border-radius:6px;overflow:hidden;
 background:url(img/ui/drawer-open-v7.jpg) center/100% 100% no-repeat;
 border:1px solid rgba(214,196,160,.28);
 box-shadow:inset 0 30px 38px rgba(0,0,0,.72),inset 22px 0 30px rgba(0,0,0,.5),inset -22px 0 30px rgba(0,0,0,.5),0 22px 34px rgba(0,0,0,.72);
 animation:dkinsideopen .75s cubic-bezier(.22,.85,.3,1) backwards}
@keyframes dkinsideopen{from{transform:translateY(-26px) scaleY(.96);opacity:.2}to{transform:none;opacity:1}}
.dk-drawerlip{position:absolute;left:0;right:0;top:0;z-index:3;display:flex;align-items:baseline;justify-content:space-between;gap:10px;
 padding:9px 16px 14px;color:#f0e2c4;pointer-events:none;
 background:linear-gradient(180deg,rgba(5,3,1,.82),rgba(5,3,1,.45) 62%,rgba(5,3,1,0))}
.dk-drawerlip span{font-family:"IBM Plex Mono",monospace;font-weight:700;font-size:11px;letter-spacing:1.4px;text-transform:uppercase;text-shadow:0 1px 4px #000}
.dk-drawerlip small{font-size:11px;color:#e2d3b4;white-space:nowrap;text-shadow:0 1px 4px #000}
.dk-folderrail{display:flex;gap:15px;overflow-x:auto;overflow-y:hidden;padding:52px 26px 74px;
 scroll-snap-type:x proximity;scrollbar-width:thin;scrollbar-color:#8a6f45 rgba(0,0,0,.35);
 perspective:900px;-webkit-overflow-scrolling:touch}
.dk-folderrail::-webkit-scrollbar{height:7px}.dk-folderrail::-webkit-scrollbar-thumb{background:#8a6f45;border-radius:99px}
.dk-file{position:relative;flex:0 0 136px;height:232px;scroll-snap-align:center;border-radius:5px 9px 5px 5px;color:#211a12;
 transform:rotate(var(--fr)) rotateY(-6deg);transform-origin:50% 94%;
 background-image:linear-gradient(165deg,rgba(255,238,200,.12),rgba(80,52,20,.2) 82%),url(img/ui/folder-tan.jpg);background-size:cover;background-position:center;
 box-shadow:14px 20px 26px rgba(0,0,0,.72),inset 0 2px 0 rgba(255,246,224,.55),inset 0 -18px 24px rgba(101,72,32,.35);
 transition:transform .3s cubic-bezier(.25,.8,.3,1),box-shadow .3s}
.dk-file.dark{color:#f0e7d3;background-image:linear-gradient(165deg,rgba(255,238,200,.08),rgba(0,0,0,.3) 84%),url(img/ui/folder-dark.jpg)}
.dk-file:hover,.dk-file:focus-within{transform:rotate(0deg) translateY(-15px) rotateY(0deg) scale(1.03);z-index:4;
 box-shadow:16px 32px 38px rgba(0,0,0,.78),inset 0 2px 0 rgba(255,246,224,.55)}
.dk-file.sel{box-shadow:0 0 0 2.5px rgba(229,56,59,.85),14px 20px 26px rgba(0,0,0,.72)}
.dk-file.locked{filter:saturate(.68) brightness(.86)}
.dk-file.pulling{transform:rotate(-2.5deg) translateY(-72px) scale(1.08);z-index:6;
 box-shadow:18px 44px 48px rgba(0,0,0,.82),inset 0 2px 0 rgba(255,246,224,.6)}
.dk-foldermain{display:flex;flex-direction:column;width:100%;height:186px;padding:24px 10px 10px;border:0;background:none;color:inherit;text-align:left}
.dk-ftab{position:absolute;left:9px;top:0;padding:4px 8px;background:#14110d;color:#f4ecdc;border-radius:0 0 5px 5px;
 font-family:"IBM Plex Mono",monospace;font-weight:700;font-size:10.5px;letter-spacing:.7px;box-shadow:0 3px 7px rgba(0,0,0,.5)}
.dk-fph{position:relative;display:block;flex:none;height:74px;overflow:hidden;padding:4px;
 border:1.5px solid rgba(20,14,8,.65);background:linear-gradient(160deg,#f0e7d3,#cfc2a8);box-shadow:0 3px 8px rgba(0,0,0,.5)}
.dk-file.dark .dk-fph{border-color:rgba(244,236,220,.3);background:linear-gradient(160deg,#ddd2ba,#a99a7e)}
.dk-fph img,.dk-fph svg{width:100%;height:100%;object-fit:cover;display:block;filter:sepia(.22) contrast(1.06) brightness(.94)}
.dk-file.locked .dk-fph img,.dk-file.locked .dk-fph svg{filter:sepia(.3) contrast(1.05) brightness(.45) saturate(.55)}
.dk-flock{position:absolute;left:50%;top:50%;width:38px;height:38px;margin:-19px 0 0 -19px;border-radius:50%;
 background:rgba(12,9,6,.55);border:2px solid rgba(244,236,220,.55);color:#f4ecdc;display:flex;align-items:center;justify-content:center}
.dk-flock svg{width:20px;height:20px}
.dk-ftitle{display:block;margin-top:7px;font-family:"Anton","Arial Narrow",sans-serif;font-weight:400;font-size:16.5px;line-height:1.05;
 letter-spacing:.2px;text-transform:uppercase;min-height:35px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.dk-fmeta{display:block;margin-top:3px;font-size:10.5px;line-height:1.35;opacity:.9}
.dk-fmeta .dk-dots i{width:6px;height:6px;border-width:1.5px}
.dk-file .dk-st{align-self:flex-start;margin-top:auto;font-style:normal;font-family:"IBM Plex Mono",monospace;font-weight:700;font-size:9.5px;letter-spacing:.4px;
 color:#b3261e;border:2px solid #b3261e;padding:2px 6px;transform:rotate(-3deg);white-space:nowrap;background:rgba(244,236,220,.38)}
.dk-file.dark .dk-st{background:rgba(10,8,6,.35)}
.dk-st.green{color:#2e6b34;border-color:#2e6b34}.dk-st.blue{color:#1d4e89;border-color:#1d4e89}
.dk-file.dark .dk-st.green{color:#9ed3a4;border-color:#9ed3a4}.dk-file.dark .dk-st.blue{color:#a9c8ee;border-color:#a9c8ee}
.dk-st.lock{color:#e8dcc4;border-color:rgba(232,220,196,.75)}.dk-st.soon{color:#5a4a30;border-color:#5a4a30}
.dk-folderfoot{padding:0 10px}
.dk-folderplay{width:100%;border:0;border-radius:5px;padding:7px 4px;background:linear-gradient(180deg,#d92b31,#9c171e);color:#fff!important;
 font-family:"Anton","Arial Narrow",sans-serif;font-weight:400;font-size:14px;letter-spacing:.6px;
 box-shadow:0 3px 0 #5f0810,0 7px 13px rgba(0,0,0,.5)}
.dk-folderplay:active{transform:translateY(2px);box-shadow:0 1px 0 #5f0810}
.dk-footoff{display:block;text-align:center;padding:7px 2px;border-radius:5px;background:rgba(20,16,12,.42);color:#e8dcc4;
 font-size:10.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dk-hint{text-align:center;font-size:12.5px;color:#d8c9ad;margin:14px 0 0;text-shadow:0 1px 4px #000}
@keyframes dkpull{from{transform:translateY(46px);opacity:.25}to{transform:none;opacity:1}}
@media(max-width:360px){.dk-drawerfront{height:86px}.dk-drawerfront .dk-dplate b{font-size:14px}
 .dk-drawerfront .dk-dstate{display:none}.dk-folderrail{padding-left:20px;padding-right:20px}}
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
 .dk-home.dk-enter,.dk-card,.dk-board.dk-anim .dk-card,.dk-strings,.dk-board.dk-anim .dk-strings,
 .dk-home.dk-enter .dk-phone,.dk-home.dk-enter .dk-cabinetunit,.dk-home.dk-enter .dk-minidrawer,.dk-minidrawer.justopened,.dk-drawersec.justopened .dk-drawerfront,.dk-drawerinside,
 .dk-open-drawer,.dk-profile-in,.dk-phone,.dk-pdot{animation:none!important}
 .dk-card,.dk-file{transition:none}
}
`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
window.DESK={paint,open:(n)=>{if(EPISODES[n]){SEL=n;CAT=catOf(n).id;}VIEW="desk";PROFILE=false;ANIM="dk-anim";paint();},
 state:()=>({VIEW,CAT,SEL,PROFILE,OPENING,PULL})};
if(typeof onMenu==="function"&&onMenu())try{renderMenu();}catch(e){}
})();
