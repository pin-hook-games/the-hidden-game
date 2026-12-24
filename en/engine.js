/* ---------------- stato ---------------- */
let E=null;
const fresh=()=>({ep:0,view:"home",sub:null,open:{},qi:0,hints:0,wrong:0,tip:false,bad:false,qlog:[],qbad:false,news:"",unl:{},pin:"",tab:"phone",left:0,running:false,done:false,ev:{},spot:null});
let S=fresh();
const $=id=>document.getElementById(id);
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/\n/g,"<br>");
const norm=s=>String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]/g,"");
const svg=sc=>`<svg viewBox="0 0 400 300" role="img" aria-hidden="true">${E.scenes[sc]()}</svg>`;
/* ---------------- salvataggi ----------------
   Tutto sta in una sola voce della memoria del browser: gli incarichi chiusi con le stelle (done)
   e l'indagine lasciata a metà (cur). Se la memoria non è disponibile il gioco funziona lo stesso
   e il menu lo dice; il codice progressi permette di riportare gli incarichi chiusi su un altro dispositivo. */
const SAVE_KEY="ton-save-v1",MAXN=CATS.length*20;
const TUT={id:"tut",from:81,name:"Tutorial",brand:["How to","gioca"],desc:"A guided practice case to learn the game in two minutes."};
const catOf=n=>n>80?TUT:CATS[Math.floor((n-1)/20)],numIn=n=>((n-1)%20)+1,nn=n=>String(numIn(n)).padStart(2,"0");
let MENU_CAT=null;
let SAVE={done:{},cur:null},canStore=true;
(function(){
  try{const r=JSON.parse(localStorage.getItem(SAVE_KEY)||"null");if(r&&typeof r==="object"){SAVE.done=r.done&&typeof r.done==="object"?r.done:{};SAVE.cur=r.cur&&typeof r.cur==="object"?r.cur:null;SAVE.mute=!!r.mute;if(r.pf&&typeof r.pf==="object")SAVE.pf=r.pf;if(r.ach&&typeof r.ach==="object")SAVE.ach=r.ach;}
    for(let n=1;n<=MAXN;n++){const o=+localStorage.getItem("ton-ep"+n)||0;if(o>(SAVE.done[n]||0))SAVE.done[n]=o;}
    localStorage.setItem(SAVE_KEY,JSON.stringify(SAVE));
  }catch(e){canStore=false;}
})();
function store(){SAVE.at=Date.now();try{localStorage.setItem(SAVE_KEY,JSON.stringify(SAVE));canStore=true;}catch(e){canStore=false;}}
/* Seconda copia sull'account Claude di chi gioca (capacità db): serve dove la memoria del browser non resta,
   come nell'app su telefono. Un solo documento privato per persona. Si scrive solo dopo un'azione del giocatore,
   mai per il solo scorrere del timer, e una scrittura alla volta. Se non è disponibile il gioco prosegue con la copia locale. */
let cloud=null,cloudState="off",cloudBusy=false,cloudDirty=false,cloudTimer=0;
const onMenu=()=>!E;
async function cloudFlush(){
  if(!cloud||cloudState!=="on")return;
  if(cloudBusy){cloudDirty=true;return;}
  cloudBusy=true;cloudDirty=false;
  try{await cloud.set(JSON.parse(JSON.stringify({done:SAVE.done,cur:SAVE.cur,pf:SAVE.pf||{},ach:SAVE.ach||{},at:SAVE.at||Date.now()})));}
  catch(e){if(e&&e.code==="unavailable")cloudDirty=true;else{cloudState="ro";if(onMenu())renderMenu();}}
  cloudBusy=false;
  if(cloudDirty){clearTimeout(cloudTimer);cloudTimer=setTimeout(cloudFlush,3000);}
}
function cloudPush(){if(!cloud||cloudState!=="on")return;clearTimeout(cloudTimer);cloudTimer=setTimeout(cloudFlush,1000);}
async function cloudInit(){
  try{
    if(typeof window==="undefined"||!window.claude||typeof window.claude.use!=="function")return;
    cloudState="loading";if(onMenu())renderMenu();
    const [user,db]=await Promise.all([window.claude.use("user"),window.claude.use("db")]);
    const uid=user&&db?await user.id():null;
    if(!uid){cloudState="off";if(onMenu())renderMenu();return;}
    const ref=db.doc("data/users/"+uid+"/save");
    const snap=await Promise.race([ref.get(),new Promise((_,no)=>setTimeout(()=>no({code:"unavailable"}),10000))]);
    const r=snap&&snap.exists?snap.data():null;
    let pull=false,push=!r;
    if(r){
      const rd=r.done&&typeof r.done==="object"?r.done:{};
      for(let n=1;n<=MAXN;n++){const a=+rd[n]||0,b=+SAVE.done[n]||0;if(a>b){SAVE.done[n]=a;pull=true;}else if(b>a)push=true;}
      if(r.ach&&typeof r.ach==="object"&&window.RANK){if(RANK.mergeAch(r.ach))pull=true;if(RANK.achDiff(r.ach))push=true;}
      if(r.pf&&typeof r.pf==="object"&&window.RANK){if(RANK.mergePf(r.pf))pull=true;if(RANK.pfDiff(r.pf))push=true;}
      if((+r.at||0)>(SAVE.at||0)){if(JSON.stringify(r.cur||null)!==JSON.stringify(SAVE.cur||null)){SAVE.cur=r.cur&&typeof r.cur==="object"?JSON.parse(JSON.stringify(r.cur)):null;pull=true;}}
      else if(JSON.stringify(r.cur||null)!==JSON.stringify(SAVE.cur||null))push=true;
    }
    cloud=ref;cloudState="on";
    if(pull){const at=SAVE.at;try{localStorage.setItem(SAVE_KEY,JSON.stringify(SAVE));}catch(e){canStore=false;}SAVE.at=at;}
    if(push){SAVE.at=SAVE.at||Date.now();cloudPush();}
    if(onMenu())renderMenu();
  }catch(e){cloudState="off";if(onMenu())renderMenu();}
}
const KEEP=["unlocked","el","ep","qi","hints","wrong","tip","qlog","qbad","news","unl","open","left","view","sub","tab","ev"];
function persist(localOnly){
  if(!E||!S.ep||S.done){return;}
  const c={};KEEP.forEach(k=>c[k]=S[k]);c.at=Date.now();SAVE.cur=c;store();
  if(localOnly!==true)cloudPush();
}
function dropCur(){if(SAVE.cur){SAVE.cur=null;store();}cloudPush();}
const curOf=n=>SAVE.cur&&SAVE.cur.ep===n&&(SAVE.cur.qi>0||SAVE.cur.left<(EPISODES[n]&&EPISODES[n].timer||0))?SAVE.cur:null;
/* codice progressi: le stelle dei 20 incarichi in base 4, scritte in base 36 con una cifra di controllo */
function makeCode(){
  let v=0n;for(let n=MAXN;n>=1;n--)v=v*4n+BigInt(Math.min(3,SAVE.done[n]||0));
  const b=v.toString(36).toUpperCase();let k=0;for(const ch of b)k=(k*31+ch.charCodeAt(0))%36;
  return b+k.toString(36).toUpperCase();
}
function readCode(txt){
  const c=String(txt).toUpperCase().replace(/[^0-9A-Z]/g,"");if(c.length<2)return false;
  const b=c.slice(0,-1);let k=0;for(const ch of b)k=(k*31+ch.charCodeAt(0))%36;
  if(k.toString(36).toUpperCase()!==c.slice(-1))return false;
  let v=0n;try{for(const ch of b)v=v*36n+BigInt(parseInt(ch,36));}catch(e){return false;}
  const st=[];for(let n=1;n<=MAXN;n++){st.push(Number(v%4n));v/=4n;}
  if(v!==0n)return false;
  for(let n=1;n<=MAXN;n++){if(st[n-1]&&!st.slice(n-numIn(n),n-1).every(x=>x>0))return false;}
  st.forEach((x,i)=>{if(x>(SAVE.done[i+1]||0))SAVE.done[i+1]=x;});store();cloudPush();return true;
}
const DONE=new Set();
const isDone=n=>DONE.has(n)||best(n)>0;
const canPlay=n=>!!EPISODES[n]&&(numIn(n)===1||isDone(n-1));
const best=n=>SAVE.done[n]||0;
const saveBest=(n,s)=>{if(s>best(n)){SAVE.done[n]=s;}store();cloudPush();};
let toastTimer;
function toast(msg){const t=$("toast");t.textContent=msg;t.className="toast on";clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.className="toast",2600);}

/* ---------------- telefonate e messaggi in arrivo ----------------
   Gli eventi stanno in EVENTS (events.js). Alla prima apertura dell'incarico finiscono dentro i dati del telefono,
   nascosti da una chiave: quando l'evento scatta la chiave si apre e la telefonata o il messaggio restano consultabili. */
let RING=null,ringTimer=0,ringLoop=0,bannerTimer=0,AC=null,bannerEv=null;
let ringClockInt=0,ringT0=0;
const PHONE_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.4 21 3 13.6 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z"/></svg>';
function ringPhotoFile(from){
  const L=(typeof window!=="undefined"&&window.THG_IMGS)||[],nn=String(E.n).padStart(2,"0"),pre="thg-"+nn+"-av-";
  const slug=String(from||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
  const cands=[pre+slug+".jpg",pre+slug.split("-")[0]+".jpg"];
  for(const c of cands)if(L.indexOf(c)>=0)return c;
  /* solo nome+cognome attaccati all'inizio dell'account (ugo mauri → ugomauri-consigliere), mai il solo cognome */
  const flat=slug.replace(/-/g,"");if(slug.indexOf("-")<0||flat.length<6)return "";
  return L.find(f=>f.indexOf(pre)===0&&f!==pre+"owner.jpg"&&f.slice(pre.length).replace(/-/g,"").indexOf(flat)===0)||"";
}
function ringFace(from){
  const f=ringPhotoFile(from),ph=$("ringPhoto"),bg=$("ringBg");
  if(f){ph.style.backgroundImage="url(img/"+f+")";ph.textContent="";bg.className="ring-bg img";bg.style.backgroundImage="url(img/"+f+")";}
  else{ph.style.backgroundImage="";bg.className="ring-bg";bg.style.backgroundImage="";
    ph.textContent=/privato|sconosciuto|private|unknown|anonim|anonym/i.test(String(from||""))?"?":String(from||"?").replace(/^(sig\.|sig\.ra|dott\.|dr\.?|numero|number)\s*/i,"").split(/\s+/).filter(w=>/[a-z]/i.test(w)).slice(0,2).map(w=>w[0].toUpperCase()).join("")||"?";}
}
function ringGrid(){return [["Mute","M12 14a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v5a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z"],["Keypad","M4 4h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4zM4 10h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4zM4 16h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4z"],["Audio","M3 9v6h4l5 5V4L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z"],["Add","M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z"],["Video","M17 10.5V7a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3.5l4 4v-11l-4 4z"],["Contacts","M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5zm0 2c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5z"]].map(g=>`<span><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${g[1]}"/></svg></i>${g[0]}</span>`).join("");}
function tone(f,at,len,vol){
  try{
    if(typeof window==="undefined")return;const C=window.AudioContext||window.webkitAudioContext;if(!C||SAVE.mute||window.PORTAL&&PORTAL.muted)return;
    AC=AC||new C();if(AC.state==="suspended")AC.resume();
    const o=AC.createOscillator(),g=AC.createGain();o.type="sine";o.frequency.value=f;g.gain.value=0;
    g.gain.setValueAtTime(0,AC.currentTime+at);g.gain.linearRampToValueAtTime(vol||.12,AC.currentTime+at+.02);g.gain.linearRampToValueAtTime(0,AC.currentTime+at+len);
    o.connect(g);g.connect(AC.destination);o.start(AC.currentTime+at);o.stop(AC.currentTime+at+len+.05);
  }catch(e){}
}
function buzz(p){try{if(!SAVE.mute&&typeof navigator!=="undefined"&&navigator.vibrate)navigator.vibrate(p);}catch(e){}}
function ringOnce(){tone(880,0,.35);tone(660,0,.35);tone(880,.5,.35);tone(660,.5,.35);buzz([450,200,450,200,450]);}
function injectEvents(n){
  if(E._ev)return;E._ev=true;E.events=E.events||(typeof EVENTS!=="undefined"&&EVENTS[n])||[];
  E.events.forEach(ev=>{
    const k="ev_"+ev.id;
    if(ev.kind==="call"){if(E.lists.tel)E.lists.tel.unshift({id:k,u:k,title:ev.from,sub:"just now · incoming",meta:"During the investigation",body:"Call received while you had the phone.\n"+ev.lines.join("\n")});}
    else{let c=E.chats.find(x=>x.name===ev.from);if(!c){c={id:k,name:ev.from,sub:"",u:k,m:[]};E.chats.unshift(c);}c.m.push(["now",0,ev.text,k]);ev.chat=c.id;}
  });
}
function fireEvents(){
  if(!E||!S.ep||S.done||RING)return;
  const ev=(E.events||[]).find(e=>!S.ev[e.id]&&S.qi>=e.q&&S.qi<E.qs.length);if(!ev)return;
  S.ev[ev.id]=1;S.unl["ev_"+ev.id]=true;persist();
  if(ev.kind==="call")ringStart(ev);else smsShow(ev);
}
function ringStart(ev){
  RING=ev;setTab("phone");render(true);
  $("ringSub").textContent="Incoming call";$("ringName").textContent=ev.from;$("ringText").innerHTML="";$("ringGrid").innerHTML="";
  $("ringClock").textContent=typeof phoneTime==="function"?(phoneTime()||""):"";ringFace(ev.from);
  $("ringBtns").innerHTML=`<button type="button" class="callbtn no" data-act="decline" aria-label="Decline the call"><i>${PHONE_SVG}</i>Decline</button><button type="button" class="callbtn yes" data-act="pickup" aria-label="Answer the call"><i>${PHONE_SVG}</i>Answer</button>`;
  $("ring").hidden=false;$("ring").className="ring shake";
  const pb=$("ringBtns").querySelector('[data-act="pickup"]');if(pb)try{pb.focus({preventScroll:true});}catch(e){}
  ringOnce();clearInterval(ringLoop);ringLoop=setInterval(ringOnce,2200);
  clearTimeout(ringTimer);ringTimer=setTimeout(()=>ringEnd(true),22000);
}
function ringQuiet(){clearInterval(ringLoop);clearTimeout(ringTimer);clearInterval(ringClockInt);buzz(0);if(typeof VOICE!=="undefined")VOICE.stop();}
function ringPick(){
  if(!RING)return;ringQuiet();$("ring").className="ring on";
  $("ringSub").textContent="On a call · you listen without speaking";$("ringGrid").innerHTML=ringGrid();
  ringT0=Date.now();const tick=()=>{const s=Math.floor((Date.now()-ringT0)/1000);$("ringClock").textContent=String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");};
  tick();clearInterval(ringClockInt);ringClockInt=setInterval(tick,500);
  $("ringText").innerHTML=RING.lines.map(l=>`<p>${esc(l)}</p>`).join("");
  $("ringBtns").innerHTML=`<button type="button" class="callbtn no" data-act="hangup" aria-label="Hang up the call"><i>${PHONE_SVG}</i>Hang up</button>`;
  const hb=$("ringBtns").querySelector('[data-act="hangup"]');if(hb)try{hb.focus({preventScroll:true});}catch(e){}
  if(typeof VOICE!=="undefined")VOICE.call(RING.from,RING.lines,$("ringText"));
}
function ringEnd(missed){
  if(!RING)return;ringQuiet();$("ring").hidden=true;RING=null;render(true);
  toast(missed?"Missed call. You'll find it in the Phone app, with what they said on voicemail.":"Call ended. It stays in the Phone app's log.");
  setTimeout(fireEvents,1500);
}
function smsShow(ev){
  bannerEv=ev;tone(1320,0,.12,.1);tone(1760,.14,.18,.1);buzz(200);
  $("banName").textContent=ev.from;$("banText").textContent=ev.text;$("banner").hidden=false;
  render(true);clearTimeout(bannerTimer);bannerTimer=setTimeout(()=>{$("banner").hidden=true;},8000);
}
function loadEpisode(n){
  E=EPISODES[n];injectEvents(n);
  $("stTime").textContent=phoneTime()||E.time;$("stDate").textContent=E.date;
  $("fStamp").textContent=`${catOf(E.n).name} · case no. ${nn(E.n)} · ${SEASON[E.n-1][2]} · phone of ${E.owner.split(" ")[0]}`;
  $("fTitle").textContent=SEASON[E.n-1][0];$("fBrief").textContent=E.brief+(typeof REAL!=="undefined"?" Phone unlock code: "+REAL.code()+".":"");$("fQuote").textContent=E.quote;
  $("fTime").textContent=E.timer?`You have ${Math.round(E.timer/60)} minutes before you have to give it back. The clock starts as soon as you touch the phone. Each wrong answer costs 45 seconds, each hint one to two minutes.`:"";
}
const bar=(title,back)=>`<div class="bar"><button type="button" class="back" data-act="go" data-v="${back||"home"}">‹ Back</button><h2>${title}</h2></div>`;
const lockHint=w=>{const h=E.locks&&E.locks[w]&&E.locks[w].hint;return h?`<p class="lhint"><span>Code hint</span>${esc(h)}</p>`:"";};
const pinPad=w=>`<div class="pin"><b>${E.lockName[w]||"Protected content"}</b>${lockHint(w)}<div class="dots" aria-live="polite">${"●".repeat(S.pin.length)}${"○".repeat(4-S.pin.length)}</div>
  <div class="keys">${[1,2,3,4,5,6,7,8,9].map(k=>`<button type="button" data-act="key" data-w="${w}" data-k="${k}">${k}</button>`).join("")}<span></span><button type="button" data-act="key" data-w="${w}" data-k="0">0</button><button type="button" data-act="key" data-w="${w}" data-k="x" aria-label="Delete">⌫</button></div>
  <span class="meta">4-digit code</span></div>`;
const locked=e=>e.lock&&!S.open[e.lock];

/* ---------------- elenco episodi ---------------- */
const THEME={trad:["#2a1620","#45202f"],omi:["#0b0d12","#232733"],furti:["#0e211b","#1d3a30"],pol:["#121e2b","#26384c"]};
function setTheme(id){const t=THEME[id]||["#0f1a2b","#1d3150"];const r=document.documentElement;if(r&&r.style&&r.style.setProperty){r.style.setProperty("--desk",t[0]);r.style.setProperty("--desk-2",t[1]);}}
function thumb(n){const ep=EPISODES[n];if(!ep)return "";if(ep.cover)return `<img src="img/${ep.cover}" alt="">`;const ok=(ep.photos||[]).filter(x=>!x.lock&&ep.scenes[x.sc]);const p=ok.find(x=>!/LIB\.(doc|shot)\(/.test(String(ep.scenes[x.sc])))||ok[0];if(!p)return "";try{return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ep.scenes[p.sc]()}</svg>`;}catch(err){return "";}}
function renderMenu(){
  const cat=MENU_CAT&&CATS.find(c=>c.id===MENU_CAT);
  const epsIn=c=>Array.from({length:20},(_,i)=>c.from+i);
  setTheme(cat&&cat.id);
  if(!cat){
    $("brand").innerHTML=`Detective on <span>Duty</span>`;
    $("lead").textContent="You're a private investigator. They hand you a phone and a question: dig through chats, photos, payments and locations, and answer the investigation one question at a time. Pick a case type.";
    $("catStamp").textContent="Case types";
    $("eps").innerHTML=(window.DAILY?DAILY.card():"")+(EPISODES[81]?`<button type="button" class="ep open tutbtn" data-act="play" data-n="81"><span class="n">?</span><span><b>How to play</b><small>Guided practice case · 2 minutes${isDone(81)?" · completed":""}</small></span><span class="st">${isDone(81)?"Replay":"Start"}</span></button>`:"")+CATS.map((c,i)=>{
      const ns=epsIn(c),ready=ns.filter(n=>EPISODES[n]).length,done=ns.filter(n=>isDone(n)).length,cu=SAVE.cur&&ns.includes(SAVE.cur.ep)&&curOf(SAVE.cur.ep);
      return `<button type="button" class="ep cat${ready?" open":""}" data-act="cat" data-c="${c.id}" ${ready?"":"disabled"}><span class="cover">${(typeof CAT_IMG!=="undefined"&&CAT_IMG[c.id])?`<img src="${CAT_IMG[c.id]}" alt="">`:(typeof CAT_ART!=="undefined"?CAT_ART[c.id]||"":"")}</span><span class="n">${String(i+1).padStart(2,"0")}</span><span><b>${c.name}</b><small>${c.desc}</small><small class="cprog">${ready?`${done} of ${ready} cases closed${ready<20?" · more coming":""}`:"In preparation"}</small></span><span class="st">${cu?"Resume":ready?"Open":"Coming soon"}</span></button>`;
    }).join("");
  }else{
    $("brand").innerHTML=`${cat.brand[0]} <span>${cat.brand[1]}</span>`;
    $("lead").textContent=cat.desc;
    $("catStamp").textContent=`${cat.name} · 20 cases`;
    $("eps").innerHTML=`<button type="button" class="link back" data-act="cats">‹ All case types</button>`+epsIn(cat).map(n=>{
      const s=SEASON[n-1]||["Case "+nn(n),"","In preparation"];
      const ok=canPlay(n),b=best(n),cu=ok&&curOf(n),st=cu?"Resume":ok?(b?"★".repeat(b)+"☆".repeat(3-b):isDone(n)?"Closed":"Play"):EPISODES[n]?"Locked":"Coming soon";
      if(cu)return `<button type="button" class="ep open cur" data-act="play" data-n="${n}"><span class="th">${thumb(n)}<span class="n">${nn(n)}</span></span><span><b>${s[0]}</b><small>In progress: question ${Math.min(cu.qi+1,EPISODES[n].qs.length)} of ${EPISODES[n].qs.length}${EPISODES[n].timer?" · remaining "+fmt(Math.max(0,cu.left|0)):""}</small></span><span class="st">${st}</span></button>`;
      return `<button type="button" class="ep${ok?" open":""}" data-act="play" data-n="${n}" ${ok?"":"disabled"}><span class="th">${thumb(n)}<span class="n">${nn(n)}</span></span><span><b>${s[0]}</b><small>${s[2]}${ok||!EPISODES[n]?(s[1]?" · "+s[1]:""):" · close case "+nn(n-1)}</small></span><span class="st">${st}</span></button>`;
    }).join("");
  }
  const tot=Object.keys(SAVE.done).filter(k=>SAVE.done[k]>0).length,stars=Object.values(SAVE.done).reduce((a,b)=>a+(+b||0),0);
  const box=$("saves");if(box)box.innerHTML=`<div class="stamp">Saves</div>
    <p>${cloudState==="on"?"Your progress saves automatically to your Claude account after every answer: you'll find it on any device where you open this page with the same account.":cloudState==="loading"?"Looking for your saves...":canStore?"Your progress saves automatically on this device after every answer. Account saving isn't active on this page: if the phone's storage is cleared, use the code below.":"Saving isn't possible on this device: progress lasts only while the page stays open. Write down the code below."}</p>
    <p class="meta">Account: ${{on:"attivo",loading:"loading",ro:"read-only, can't write",off:"unavailable"}[cloudState]} · Device: ${canStore?"attivo":"unavailable"}</p>
    <p class="meta">Cases closed: ${tot} of ${Object.keys(EPISODES).filter(k=>k<=80).length} · Stars: ${stars} of ${Object.keys(EPISODES).filter(k=>k<=80).length*3}</p>
    ${tot?`<p>Progress code: <b class="code">${makeCode()}</b><br><small>Enter it on another device to get back your closed cases and stars.</small></p>`:""}
    <p><button type="button" class="link mutebtn" data-act="mute">${SAVE.mute?"Sound and vibration: off. Tap to turn on":"Call sound and vibration: on. Tap to turn off"}</button></p>
    <div class="coderow"><input id="codeIn" type="text" inputmode="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Got a code? Type it here" aria-label="Progress code"><button type="button" class="btn" data-act="useCode">Use</button></div>
    <p class="meta" id="`;
}

/* ---------------- viste del telefono ---------------- */
function listView(app){
  let h=bar(E.names[app])+(app==="map"&&E.map?mapBox():"")+`<div class="list${app==="map"?" timeline":""}">`,g=null;
  E.lists[app].filter(e=>!e.u||S.unl[e.u]).forEach(e=>{
    if(e.g&&e.g!==g){g=e.g;h+=`<div class="grp">${g}</div>`;}
    const sub=locked(e)?"Code protected":(e.sub||(e.body?e.body.split("\n")[0]:""));
    const inner=`<b>${e.title}</b><span>${esc(sub)}</span>${e.meta&&!locked(e)?`<small>${e.meta}</small>`:""}`;
    const ms=app==="map"&&!locked(e)&&typeof MAPX!=="undefined"&&MAPX.match(E,e);const go=ms?`<span class="tlgo" data-act="spot" data-s="${ms.id}" data-mfocus="${ms.id}" role="button" aria-label="Show on map">📍</span>`:"";
    h+=e.body?`<button type="button" class="row" data-act="open" data-s="${e.id}">${inner}${go}</button>`:`<div class="row still">${inner}${go}</div>`;
  });
  return h+"</div>";
}
function mapBox(){
  const sp=(E.spots||[]).filter(s=>!s.u||S.unl[s.u]);
  const pins=sp.map(s=>`<button type="button" class="spot${S.spot===s.id?" on":""}${s.lock&&!S.open[s.lock]?" lk":""}" style="left:${(s.x/4).toFixed(2)}%;top:${(s.y/2.6).toFixed(2)}%" data-act="spot" data-s="${s.id}" aria-label="${esc(s.title)}"><i>${s.lock&&!S.open[s.lock]?"🔒":(typeof MAPX!=="undefined"?MAPX.icon(s):(s.icon||"i"))}</i><em>${esc(s.label||s.title)}</em></button>`).join("");
  let card="";const s=sp.find(x=>x.id===S.spot);
  if(s)card=s.lock&&!S.open[s.lock]?`<div class="spotcard"><b>${esc(s.title)}</b>${pinPad(s.lock)}</div>`:`<div class="spotcard"><b>${esc(s.title)}</b>${s.sub?`<div class="meta">${esc(s.sub)}</div>`:""}<p>${esc(s.body)}</p>${s.sc&&E.scenes[s.sc]?`<div class="shot">${svg(s.sc)}</div>`:""}</div>`;
  else if(sp.length)card=`<p class="maptip">Tap the pins on the map to see what's there.</p>`;
  const mp=typeof MAPX!=="undefined"?(E._mapx||(E._mapx=MAPX.enrich(E.map,E.n))):E.map;
  const X=typeof MAPX!=="undefined";
  return `${X?MAPX.search(E):""}<div class="mapbox${X&&MAPX.night()?" night":""}"><div class="mapzoom" style="${X?MAPX.state(E.n):""}"><div class="mapwrap">${mp}${X?MAPX.routeSvg(E):""}${pins}</div></div>${X?MAPX.controls():""}</div>${X?MAPX.dayChips(E):""}${card}`;
}
function vnote(t,who){const txt=t.replace(/^\((vocale|voice( message)?)\)\s*/i,"").replace(/^[«"]|[»"]$/g,"");const sec=Math.max(2,Math.round(txt.length/14));return `<button type="button" class="vplay" data-act="voice" data-who="${esc(who)}" data-t="${esc(txt)}" aria-label="Play voice message">▶</button><span class="wave"></span><span class="dur">0:${String(sec).padStart(2,"0")}</span><details class="tr"><summary>Transcript</summary>${esc(txt)}</details>`;}
function detailView(app){
  const e=E.lists[app].find(x=>x.id===S.sub);
  if(locked(e))return bar(E.names[app],app)+pinPad(e.lock);
  const audible=(app==="rec"||app==="seg"||app==="tel"&&/«|"|segreteria|voicemail/i.test(e.title+" "+e.body));
  return bar(E.names[app],app)+`<div class="pad"><div><b>${e.title}</b>${e.meta?`<div class="meta">${e.meta}</div>`:""}</div>${audible?`<button type="button" class="vplay big" data-act="voice" data-who="${esc(e.title)}" data-t="${esc(e.body)}">▶ Play`:""}<p>${esc(e.body)}</p></div>`;
}
function render(keepScroll){
  if(!E)return;
  const v=$("view"),y=v.scrollTop;let h="";
  if(S.view==="home"&&!S.unlocked&&typeof REAL!=="undefined"){h=REAL.lock();}
  else if(S.view==="home"){
    h=`<div class="home"><div><div class="clock">${phoneTime()}</div><div class="date">${E.homeDate}</div></div>
    <div class="owner">Phone of ${E.owner.split(" ")[0]}</div>
    ${typeof HOMEP!=="undefined"?HOMEP.render(E,icon):`<div class="apps">${E.apps.map(a=>`<button type="button" class="app" data-act="go" data-v="${a[0]}"><i style="background:${a[3]}">${icon(a[2])}</i>${a[1]}</button>`).join("")}</div>`}</div>`;
  }
  else if(String(S.view).slice(0,2)==="x_"&&typeof HOMEP!=="undefined"&&HOMEP.screen){h=HOMEP.screen(S.view.slice(2));}
  else if(S.view==="msg"&&!S.sub&&typeof REAL!=="undefined"){h=REAL.chatList();}
  else if(S.view==="msg"&&typeof REAL!=="undefined"){const c=E.chats.find(x=>x.id===S.sub);h=c?REAL.chatView(c):REAL.chatList();}
  else if(S.view==="msg"&&!S.sub){
    h=bar("Messages")+`<div class="list">${E.chats.filter(c=>!c.u||S.unl[c.u]).map(c=>{const vis=c.m.filter(m=>!m[3]||S.unl[m[3]]),l=vis[vis.length-1]||c.m[0];return `<button type="button" class="row" data-act="open" data-s="${c.id}"><b>${c.name}</b><span>${c.lock&&!S.open[c.lock]?"Code-protected chat":esc(l[2])}</span><small>${l[0]}${c.sub?" · "+c.sub:""}</small></button>`}).join("")}</div>`;
  }
  else if(S.view==="msg"){
    const c=E.chats.find(x=>x.id===S.sub);
    if(c.lock&&!S.open[c.lock]){h=bar(c.name,"msg")+pinPad(c.lock);}else h=bar(c.name,"msg")+`<div class="chat">${c.m.filter(m=>!m[3]||S.unl[m[3]]).map(m=>m[1]===2?`<div class="sys">${esc(m[2])}</div>`:`<div class="bub${m[1]?" me":""}${m[3]?" rec":""}${/^\((vocale|voice)/i.test(m[2])?" vn":""}">${/^\((vocale|voice)/i.test(m[2])?vnote(m[2],m[1]?E.owner:c.name):esc(m[2])}<small>${m[0]}${m[3]?(m[3].slice(0,3)==="ev_"?" · new":" · recovered"):""}</small></div>`).join("")}</div>`;
  }
  else if(S.view==="gal"&&S.sub==="lock"){
    h=bar("Gallery","gal")+pinPad("album");
  }
  else if(S.view==="gal"&&!S.sub){
    const tile=p=>`<button type="button" class="shot" data-act="open" data-s="${p.id}" aria-label="${p.title}, ${p.t}">${svg(p.sc)}<em>${p.t}</em></button>`;
    const hid=E.photos.filter(p=>p.lock);
    h=bar("Gallery")+`<div class="grp">Recent</div><div class="grid2">${E.photos.filter(p=>!p.lock).map(tile).join("")}</div>`+
      (hid.length?`<div class="grp">Hidden album</div>`+(S.open.album?`<div class="grid2">${hid.map(tile).join("")}</div>`:`<button type="button" class="lockbtn" data-act="open" data-s="lock">Code protected. Tap to unlock</button>`):"");
  }
  else if(S.view==="gal"){
    const p=E.photos.find(x=>x.id===S.sub);
    h=bar(p.title,"gal")+`<div class="pad"><div class="shot">${svg(p.sc)}<em>${p.t}</em></div><div class="meta">${p.t}</div></div>`;
  }
  else if(S.view==="social"&&typeof REAL!=="undefined"){h=REAL.socialScreen();}
  else if(E.lists[S.view]){if(S.view==="tel")S.open.telSeen=true;const AV=typeof APPV!=="undefined"&&APPV[S.view];h=S.sub?(AV&&AV.detail?AV.detail(S.view):detailView(S.view)):(AV&&AV.list?AV.list(S.view):listView(S.view));}
  v.dataset.app=S.view;v.parentNode.dataset.home=S.view==="home"?"1":"0";
  v.innerHTML=h;v.scrollTop=keepScroll?y:0;if(typeof RMAP!=="undefined")RMAP.after();
}

/* ---------------- indagine: una domanda alla volta ---------------- */
function renderSide(){
  if(!E)return;
  const tot=E.qs.length,q=E.qs[S.qi];
  $("tCase").textContent=`Investigation ${Math.min(S.qi,tot)}/${tot}`;
  $("prog").style.width=(S.qi/tot*100)+"%";
  if(q){
    const prev=document.getElementById("ans");const draft=(window.__qdraft&&window.__qdraft.qi===S.qi&&window.__qdraft.ep===E.n)?window.__qdraft.v:(prev&&window.__qqi===S.qi?prev.value:"");window.__qqi=S.qi;
    const field=q.o?`<input id="ans" type="hidden" value="${esc(draft).replace(/"/g,"&quot;")}"><div class="qopts" role="radiogroup" aria-label="Your answer">${q.o.map(o=>`<button type="button" class="qopt" role="radio" aria-checked="${draft===o[0]}" data-act="qopt" data-v="${o[0]}"><span class="dot">${draft===o[0]?"✓":""}</span><span>${o[1]}</span></button>`).join("")}</div>`
                   :`<input id="ans" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="60" placeholder="Type your answer" aria-label="Your answer" value="${esc(draft).replace(/"/g,"&quot;")}">`;
    const ticks=`<div class="qticks" aria-hidden="true">${E.qs.map((x,i)=>`<i class="${i<S.qi?"done":i===S.qi?"cur":""}"></i>`).join("")}</div>`;
    $("qbox").innerHTML=(typeof REAL!=="undefined"?`<div class="lkcode">📱 Phone code: <b>${REAL.code()}</b></div>`:"")+(S.news?`<div class="news"><b>Discovery</b>${esc(S.news)}</div>`:"")+`<div class="qn">Question ${S.qi+1} of ${tot}</div>${ticks}<p class="qt">${q.q}</p>${field}
      <div class="acts"><button type="button" class="btn red" data-act="answer">Answer</button><button type="button" class="btn" data-act="hint" ${S.tip?"disabled":""}>${S.tip?"Hint used":"Hint"}</button></div>
      <div class="fb${S.bad?" bad":S.tip?" tip":""}" role="status">${S.bad?"That's not the right answer. You lost 45 seconds.":S.tip?q.hint:"A hint costs one minute. Every two cost a star."}</div>`;
  }else $("qbox").innerHTML=`<div class="qn">Investigation closed</div><p class="qt">You've answered every question.</p>`;
  $("qbox").classList.toggle("bad",!!(q&&S.bad));
  $("log").innerHTML=S.qi?E.qs.slice(0,S.qi).map((x,i)=>`<li><b>${i+1}. ${x.show}</b>${x.news||""}</li>`).reverse().join(""):`<li class="empty">Nothing yet. Correct answers stay here as notes.</li>`;
}
function answer(){
  const q=E.qs[S.qi],el=$("ans");if(!q||!el)return;
  const v=el.value;if(!String(v).trim()||window.__qlock)return;window.__qdraft={qi:S.qi,ep:E.n,v};
  startTimer();
  const n=norm(v);
  const has=t=>String(t).split("|").some(u=>{u=norm(u);return u&&n.includes(u);});
  const ok=q.o?v===q.a:((q.all&&q.all.every(has)&&n.length<=50)||(q.any&&q.any.some(has)&&n.length<=40)||(Array.isArray(q.a)&&q.a.some(x=>String(x).split("|").some(y=>norm(y)===n))));
  if(ok){
    S.news=q.news||"";if(q.unlock){S.unl[q.unlock]=true;toast("New material on the phone.");buzz(60);render(true);}
    (S.qlog=S.qlog||[])[S.qi]=S.tip||S.qbad?"y":"g";S.qbad=false;
    window.__qdraft=null;buzz(50);window.__qlock=true;
    const qb=$("qbox");qb.insertAdjacentHTML("beforeend",`<div class="qok" role="status"><div class="stampok">✓ Correct</div><p>${esc(q.show||"")}</p></div>`);
    const last=S.qi+1>=E.qs.length,ep=E.n,qi=S.qi;
    setTimeout(()=>{window.__qlock=false;if(E.n!==ep||S.qi!==qi)return;S.qi++;S.tip=false;S.bad=false;if(last){finish();return;}persist();renderSide();setTimeout(fireEvents,2200);},matchMedia("(prefers-reduced-motion: reduce)").matches?450:1000);
  }else{
    S.wrong++;S.bad=true;S.qbad=true;buzz([90,60,90]);
    if(E.timer&&S.running){S.left=Math.max(0,S.left-45);renderTimer();if(S.left<=0){timeUp();return;}}
    persist();renderSide();const qb=$("qbox");qb.classList.remove("shake");void qb.offsetWidth;qb.classList.add("shake");const a2=$("ans");if(a2&&a2.type==="text")a2.focus({preventScroll:true});
  }
}
function hint(){
  if(S.tip)return;
  /* Sui portali (portal.js) il suggerimento si ottiene con un video facoltativo oppure aspettando qualche secondo. */
  if(window.PORTAL&&PORTAL.sdk&&!hint.ok){PORTAL.hint(()=>{hint.ok=true;hint();hint.ok=false;});return;}
  S.tip=true;S.bad=false;S.hints++;
  if(E.timer&&S.running){S.left=Math.max(0,S.left-60);renderTimer();if(S.left<=0){timeUp();return;}}
  persist();renderSide();
}
function finish(){
  const stars=Math.max(1,3-Math.floor(S.wrong/3)-Math.floor(S.hints/2));
  saveBest(E.n,stars);DONE.add(E.n);S.running=false;S.done=true;dropCur();renderSide();
  const daily=window.DAILY&&DAILY.complete(E.n,S.qlog,E.timer?E.timer-Math.max(0,S.left):(S.el||0));
  const nx=EPISODES[E.n+1]&&numIn(E.n)<20?`<button type="button" class="btn red" data-act="play" data-n="${E.n+1}">Next case: ${SEASON[E.n][0]}</button>`:"";
  $("card").innerHTML=`<div class="stamp">Case no. ${nn(E.n)} · closed</div><h2>${E.win.title}</h2><div class="stars" aria-label="${stars} stars out of 3">${"★".repeat(stars)}${"☆".repeat(3-stars)}</div>
    <ol>${E.win.steps.map(s=>`<li>${s}</li>`).join("")}</ol><p>${E.win.end}</p>
    <p class="meta">Wrong answers: ${S.wrong} · Hints: ${S.hints}${E.timer?` · Time left: ${fmt(S.left)}`:""}</p>
    ${daily&&DAILY.verdictBox?DAILY.verdictBox(daily):""}<div class="acts">${nx}<button type="button" class="btn solid" data-act="doneMenu">Back to cases</button></div>`;
  /* Annuncio tra un episodio e il successivo (solo sui portali, vedi portal.js): il verdetto compare quando è finito. */
  (window.PORTAL?PORTAL.midgame:(f=>f()))(()=>$("verdict").classList.add("on"));
}
function setTab(t){
  S.tab=t;document.body.dataset.tab=t;
  $("tPhone").setAttribute("aria-selected",t==="phone");$("tCase").setAttribute("aria-selected",t==="case");
}
function setScreen(s){document.body.dataset.screen=s;}
function play(n,restart){setTheme(catOf(n).id);
  const c=!restart&&curOf(n);
  S=fresh();S.ep=n;loadEpisode(n);S.left=E.timer||0;
  if(c){KEEP.forEach(k=>{if(c[k]!==undefined)S[k]=c[k];});S.ep=n;if(!(S.qi>=0&&S.qi<E.qs.length))S.qi=0;if(E.timer&&!(S.left>0))S.left=E.timer;if(!E.names[S.view]&&S.view!=="home")S.view="home";S.sub=null;S.tab="case";}
  else if(SAVE.cur&&(restart||SAVE.cur.ep!==n)){SAVE.cur=null;store();cloudPush();}
  setScreen("game");setTab("case");renderSide();render();renderTimer();window.PORTAL&&PORTAL.start();
  if(c)toast("Investigation resumed where you left off.");
}
function toMenu(){if(RING){ringQuiet();$("ring").hidden=true;RING=null;}$("banner").hidden=true;persist();if(E)MENU_CAT=catOf(E.n).id;S.ep=0;S.running=false;E=null;renderMenu();setScreen("menu");renderTimer();window.PORTAL&&PORTAL.stop();}

/* ---------------- timer ---------------- */
const fmt=t=>String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0");
function renderTimer(){
  const t=$("timer");
  if(!E||!E.timer){t.hidden=true;return;}
  t.hidden=false;
  t.textContent=fmt(S.left)+(S.running||S.done||S.left<=0?"":" · paused");
  t.className="timer"+(S.left<=120?" low":"");
}
function startTimer(){
  if(E&&E.timer&&!S.running&&!S.done&&S.left>0){S.running=true;renderTimer();}
}
function timeUp(){
  S.running=false;S.done=true;dropCur();
  $("card").innerHTML=`<div class="stamp">Case no. ${nn(E.n)} · failed</div><h2>Time's up.</h2><p>${E.late||(E.owner.split(" ")[0]+" is looking for the phone. The client had to take it back in a hurry, before you could close the investigation.")}</p><p>You got to question ${Math.min(S.qi+1,E.qs.length)} of ${E.qs.length}. You can restart the case from the beginning.</p>
  <div class="acts"><button type="button" class="btn solid" data-act="retry">Start over</button><button type="button" class="btn" data-act="doneMenu">Back to cases</button></div>`;
  (window.PORTAL?PORTAL.midgame:(f=>f()))(()=>$("verdict").classList.add("on"));
}
function phoneTime(){if(!E||!E.time)return "";const [h,m]=E.time.split(":").map(Number);const el=E.timer?(E.timer-(S.left||0)):(S.el||0);const t=((h*60+m+Math.floor(Math.max(0,el)/60))%1440+1440)%1440;return String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0");}
function tick(){
  if(typeof REAL!=="undefined")REAL.tick();
  if(E&&S.ep&&!S.done){if(!E.timer)S.el=(S.el||0)+1;const pt=phoneTime();const st=$("stTime");if(st&&st.textContent!==pt){st.textContent=pt;const ck=document.querySelector(".home .clock");if(ck)ck.textContent=pt;}}
  if(!E||!E.timer||!S.running)return;
  if(S.left>0)S.left--;
  if(S.left===120)toast("Two minutes left before you have to return it.");
  if(S.left%5===0)persist(true);
  renderTimer();
  if(S.left<=0)timeUp();
}
setInterval(tick,1000);

/* ---------------- eventi ---------------- */
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-act]");if(!b||b.disabled)return;const a=b.dataset.act;
  if(a==="shareDaily"&&window.DAILY){DAILY.share().then(ok=>toast(ok?"Result ready to paste.":"Sharing failed."));return;}
  if(a==="play"){$("verdict").classList.remove("on");play(+b.dataset.n);}
  else if(a==="pickup"){ringPick();}
  else if(a==="voice"){if(typeof VOICE!=="undefined")VOICE.play(b.dataset.t,b.dataset.who,b);}
  else if(a==="decline"){ringEnd(true);}
  else if(a==="hangup"){ringEnd(false);}
  else if(a==="banner"){$("banner").hidden=true;if(bannerEv&&E){setTab("phone");S.view="msg";S.sub=bannerEv.chat||null;S.pin="";render();}}
  else if(a==="mute"){SAVE.mute=!SAVE.mute;store();cloudPush();renderMenu();}
  else if(a==="cat"){MENU_CAT=b.dataset.c;renderMenu();$("menu").scrollTop=0;}
  else if(a==="cats"){MENU_CAT=null;renderMenu();$("menu").scrollTop=0;}
  else if(a==="menu"){toMenu();}
  else if(a==="doneMenu"){$("verdict").classList.remove("on");toMenu();}
  else if(a==="retry"){$("verdict").classList.remove("on");play(E.n,true);}
  else if(a==="restart"){if(b.dataset.sure){delete b.dataset.sure;b.textContent="Restart this case";play(E.n,true);}else{b.dataset.sure="1";b.textContent="Sure? Tap again to restart";}}
  else if(a==="useCode"){const ok=readCode($("codeIn").value);if(ok){renderMenu();$("codeMsg").textContent="Code accepted: cases and stars restored.";}else{$("codeMsg").textContent="Invalid code. Check you copied all of it.";}}
  else if(a==="go"){S.view=b.dataset.v;S.sub=null;S.pin="";S.spot=null;startTimer();render();}
  else if(a==="open"){S.sub=b.dataset.s;S.pin="";startTimer();render();}
  else if(a==="tab"){setTab(b.dataset.t);if(b.dataset.t==="phone")startTimer();}
  else if(a==="qopt"){const inp=$("ans");if(inp)inp.value=b.dataset.v;window.__qdraft={qi:S.qi,ep:E.n,v:b.dataset.v};document.querySelectorAll(".qopt").forEach(x=>{const on=x===b;x.setAttribute("aria-checked",on);x.querySelector(".dot").textContent=on?"✓":"";});}
  else if(a==="answer"){answer();}
  else if(a==="hint"){hint();}
  else if(a==="spot"){S.spot=S.spot===b.dataset.s?null:b.dataset.s;S.pin="";startTimer();render(true);}
  else if(a==="key"){
    const k=b.dataset.k,w=b.dataset.w;startTimer();
    if(k==="x")S.pin=S.pin.slice(0,-1);else if(S.pin.length<4)S.pin+=k;
    if(S.pin.length===4){
      if(S.pin===E.pins[w]){S.open[w]=true;toast("Correct code.");buzz([40,60,40]);if(w==="album")S.sub=null;persist();}
      else{toast("Wrong code.");buzz([120,80,120,80,120]);}
      S.pin="";
    }
    render();
  }
});
document.addEventListener("keydown",e=>{
  if(e.key==="Enter"&&e.target&&e.target.id==="ans"){e.preventDefault();answer();}
  if(e.key==="Escape"&&RING){ringEnd($("ring").className.indexOf(" on")<0);}
});
function start(saved){
  if(saved&&saved.ep&&EPISODES[saved.ep]&&typeof saved.qi==="number"){
    S=Object.assign(fresh(),saved);loadEpisode(S.ep);
    if(E.timer&&!(S.left>0)&&!S.done)S.left=E.timer; /* partita ripresa senza tempo valido: il conto riparte da capo */
    S.running=false;S.bad=false;setScreen("game");setTab(S.tab==="phone"?"phone":"case");renderSide();render();renderTimer();window.PORTAL&&PORTAL.start();
  }else{renderMenu();setScreen("menu");}
}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"){persist(true);clearTimeout(cloudTimer);cloudFlush();}});
if(window.addEventListener)window.addEventListener("pagehide",()=>persist(true));
cloudInit();
window.claude?.hot?.snapshot?.(()=>S);
if(window.claude?.hot?.ready)window.claude.hot.ready(start);else start(window.claude?.hot?.data??{});
