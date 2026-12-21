/* Telefono più vero: foto profilo, chat realistiche (date, spunte, non letti), schermata di blocco con notifiche
   e codice, pallini rossi sulle app, notifiche durante la partita (anche «Dov'è: qualcuno cerca questo telefono»),
   batteria che scende, centro di controllo, Contatti, Social, modalità notte nei casi serali. */
(function(){
const hash=s=>{let x=0;for(const c of String(s))x=(x*31+c.charCodeAt(0))|0;return Math.abs(x);};
const X=s=>String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const DAYW=/^(mon|tue|wed|thu|fri|sat|sun|yesterday|today|now|last|\d{1,2}\s?(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)|summer|winter|lun|mar|mer|gio|ven|sab|dom|ieri|oggi|adesso|sett|\d{1,2}\s?(gen|feb|mar|apr|mag|giu|lug|ago|set|ott|nov|dic)|estate|inverno|domenica|luned|marted|mercoled|gioved|venerd|sabato)/i;
const GROUP=/group|building|friends|family|meeting|parents|five-a-side|choir |committee|class|office ·|work ·|gruppo|condominio|amici|famiglia|team|riunione|staff|genitori|calcetto|coro |comitato|classe|ufficio ·|lavoro ·|sezione|lista /i;
const BIZ=/bank|practice|bakery|courier|garage|gym|town hall|agency|restaurant|pharmacy|insurance|post office|carrier|support|print shop|company|voicemail|police|union|rental|shop|school|centre|lab|institute|alerts|shipping|trains|supermarket|bookshop|optician|dentist|hairdresser|physio|human resources|mortgage|court|newsroom|newspaper|university|registry|banca|studio|pasticceria|corriere|officina|palestra|comune|agenzia|hotel|albergo|ristorante|farmacia|assicuraz|poste|operatore|assistenza|curia|tipografia|osteria|compagnia|segreteria|polizia|sindacato|noleggio|lido|negozio|scuola|centro|laboratorio|istituto|avvisi|spedizioni|treni|newsletter|supermercato|energia|streaming|libreria|ottica|dentista|parrucchiera|fisioterapista|taxi|bus|trattoria|bar |locale|caf|rider|vigilanza|risorse umane|mutuo|tribunale|prefettura|redazione|giornale|sicilia bus|backstage|foto matrimonio|insieme|ponte|università|assicurazione|osteria/i;
const SKIN=["#f6d3b8","#eac09a","#d8a77b","#b97f55","#8d5a3b","#f1c7a5"],HAIR=["#2b1d16","#4a2f20","#7a4b2a","#b07a3c","#d9b26f","#8c8c8c","#1c1c1c","#5a3825"],BG=["#cfe3ff","#ffd9cf","#d8f3dc","#efe0ff","#fff1c1","#d6f5f2","#ffe0ef","#e2e8f0"];
function avatar(name,size){size=size||40;const n=String(name||"?"),k=hash(n);
 if(GROUP.test(n)||/Gruppo|Group/.test(n))return `<span class="rav" style="width:${size}px;height:${size}px;background:#8e8e93;font-size:${size*.5}px">👥</span>`;
 if(BIZ.test(n)){const ic=/banca|mutuo|bank|mortgage/i.test(n)?"🏦":/corriere|spedizioni|courier|shipping|delivery/i.test(n)?"📦":/taxi/i.test(n)?"🚕":/treni|bus|train/i.test(n)?"🚆":/palestra|gym/i.test(n)?"🏋️":/farmacia|pharmacy/i.test(n)?"💊":/polizia|vigilanza|police|security/i.test(n)?"🛡️":/scuola|università|istituto|school|university|institute/i.test(n)?"🏫":/pasticceria|bar|caf|bakery/i.test(n)?"☕":/ristorante|trattoria|osteria|restaurant/i.test(n)?"🍴":/hotel|albergo/i.test(n)?"🛎️":/giornale|redazione|newspaper|newsroom/i.test(n)?"📰":"🏢";
  return `<span class="rav" style="width:${size}px;height:${size}px;background:hsl(${k%360},55%,52%);font-size:${size*.48}px">${ic}</span>`;}
 const g=typeof VOICE!=="undefined"?VOICE.gender(n):(k%2?"f":"m"),sk=SKIN[k%SKIN.length],hr=HAIR[(k>>3)%HAIR.length],bg=BG[(k>>5)%BG.length],sh=`hsl(${(k>>7)%360},45%,45%)`,old=/nonn|zi[ao] |sig|don |dott|prof|signor|grandma|grandad|granny|grandpa|aunt|uncle|^mrs? |^dr /i.test(n)||(k>>11)%7===0;
 const hair=g==="f"?`<path d="M9 21c0-9 5-14 11-14s11 5 11 14v10h-4v-9c-2-3-5-5-7-8-2 3-6 5-7 8v9H9z" fill="${old?"#bdbdbd":hr}"/>`:((k>>9)%5===0?"":`<path d="M11 18c0-7 4-11 9-11s9 4 9 11c-2-3-5-4-9-4s-7 1-9 4z" fill="${old?"#9e9e9e":hr}"/>`);
 const beard=g==="m"&&(k>>13)%4===0?`<path d="M14 23c1 5 4 7 6 7s5-2 6-7c-2 2-4 2-6 2s-4 0-6-2z" fill="${hr}" opacity=".85"/>`:"";
 const glasses=(k>>15)%5===0?`<g fill="none" stroke="#333" stroke-width="1"><circle cx="16.5" cy="20" r="2.6"/><circle cx="23.5" cy="20" r="2.6"/><path d="M19.1 20h1.8"/></g>`:"";
 return `<span class="rav" style="width:${size}px;height:${size}px"><svg viewBox="0 0 40 40" width="${size}" height="${size}"><rect width="40" height="40" fill="${bg}"/><path d="M5 40c1-8 7-12 15-12s14 4 15 12z" fill="${sh}"/><rect x="17" y="24" width="6" height="6" fill="${sk}"/><ellipse cx="20" cy="19" rx="8" ry="9.5" fill="${sk}"/>${hair}${beard}${glasses}<circle cx="17" cy="19.5" r=".9" fill="#2b2b2b"/><circle cx="23" cy="19.5" r=".9" fill="#2b2b2b"/><path d="M17.5 24.2q2.5 1.6 5 0" stroke="#9a5a4a" stroke-width=".9" fill="none" stroke-linecap="round"/></svg></span>`;}

/* Rubrica stile iPhone: cerchio con le iniziali, niente ritratti disegnati.
   Gruppi e attività tengono la loro icona. */
function initialsAvatar(name,size){size=size||40;const n=String(name||"?").trim();
 if(GROUP.test(n)||/Gruppo|Group/.test(n)||BIZ.test(n))return avatar(n,size);
 const parts=n.split(",")[0].replace(/[«»"()]/g,"").split(/\s+/).filter(p=>/[A-Za-zÀ-ÖØ-öø-ÿ]/.test(p));
 const ini=(parts.length>1?parts[0][0]+parts[parts.length-1][0]:(parts[0]||"?").slice(0,1)).toUpperCase();
 const k=hash(n),hues=[210,160,265,20,340,190,120,45];
 return `<span class="rav" style="width:${size}px;height:${size}px;background:linear-gradient(180deg,hsl(${hues[k%hues.length]},45%,62%),hsl(${hues[k%hues.length]},45%,48%));color:#fff;font-weight:600;font-size:${Math.round(size*.42)}px">${X(ini)}</span>`;}
/* ---------- chat ---------- */
const visM=c=>c.m.filter(m=>!m[3]||S.unl[m[3]]);
const isUnread=c=>!S.open["c_"+c.id]&&visM(c).some(m=>m[1]===0);
const chats=()=>E.chats.filter(c=>!c.u||S.unl[c.u]);
function chatList(){
 return bar("Messages")+`<div class="rc-h">Chats</div><div class="rc-s">🔍 Search</div><div class="rcl">${chats().map(c=>{const v=visM(c),l=v[v.length-1]||c.m[0]||["",0,""];const lk=c.lock&&!S.open[c.lock];const un=isUnread(c);
  const prev=lk?"🔒 Code-protected chat":(/^\((vocale|voice)/i.test(l[2])?"🎤 Voice message":(l[1]===1?"You: ":"")+l[2]);
  return `<button type="button" class="rc-row${un?" un":""}" data-act="open" data-s="${X(c.id)}">${avatar(c.name,48)}<span class="rc-t"><span class="rc-1"><b>${X(c.name)}</b><small>${X(String(l[0]||"").replace(/^sett\. scorsa$/,"Mon").replace(/^last wk$/,"Mon"))}</small></span><span class="rc-2"><span>${X(prev)}</span>${un?`<i>${Math.min(9,v.filter(m=>m[1]===0).length)}</i>`:""}</span></span></button>`;}).join("")}</div>`;}
function chatView(c){
 S.open["c_"+c.id]=true;
 if(c.lock&&!S.open[c.lock])return bar(c.name,"msg")+pinPad(c.lock);
 const v=visM(c);let lastDay=null,out="";
 const seen=(hash(c.name)%4)?"online":"last seen today at "+(typeof phoneTime==="function"?phoneTime():"");
 v.forEach((m,i)=>{const t=String(m[0]||"");const tk=t.split(/\s+/);const day=DAYW.test(t)?(/^\d/.test(tk[0])&&tk[1]&&!/\d[:.]\d/.test(tk[1])?tk[0]+" "+tk[1]:tk[0]).replace(/^sett\.$/,"Last week").replace(/^last$/i,"Last week"):null;
  if(day&&day!==lastDay){lastDay=day;out+=`<div class="rday">${X(day.charAt(0).toUpperCase()+day.slice(1))}</div>`;}
  if(m[1]===2){out+=`<div class="sys">${X(m[2])}</div>`;return;}
  const vn=/^\((vocale|voice)/i.test(m[2]);const time=(t.match(/\d{1,2}[:.]\d{2}/)||[""])[0];
  out+=`<div class="bub${m[1]?" me":""}${m[3]?" rec":""}${vn?" vn":""}">${vn?vnote(m[2],m[1]?E.owner:c.name):esc(m[2])}<small>${X(time||t)}${m[3]?(m[3].slice(0,3)==="ev_"?" · new":" · recovered"):""}${m[1]?` <span class="tick">✓✓</span>`:""}</small></div>`;});
 return `<div class="bar rc-bar"><button type="button" class="back" data-act="go" data-v="msg">‹</button>${avatar(c.name,34)}<span class="rc-who"><b>${X(c.name)}</b><small>${X(c.sub||seen)}</small></span><span class="rc-ic">📞</span></div><div class="chat">${out}</div>`;}

/* ---------- pallini rossi ---------- */
function badge(id){try{if(!E||!S)return 0;
 if(id==="msg")return chats().filter(isUnread).length;
 if(id==="mail")return (E.lists.mail||[]).filter(e=>(!e.u||S.unl[e.u])&&!S.open["r_"+e.id]).length>0?Math.min(9,(E.lists.mail||[]).filter(e=>!S.open["r_"+e.id]).length):0;
 if(id==="tel")return S.open.telSeen?0:(E.lists.tel||[]).filter(e=>(!e.u||S.unl[e.u])&&/persa|non risposta|missed|unanswered/i.test(e.sub||"")).length;
 return 0;}catch(e){return 0;}}

/* ---------- blocco ---------- */
function code(){const used=new Set(Object.values(E.pins||{}).map(String));let c=String(1000+(hash("lk"+E.n)%9000));while(used.has(c))c=String((+c+137)%9000+1000);return c;}
function notifs(){const out=[];const cs=chats().filter(c=>!(c.lock&&!S.open[c.lock]));
 cs.slice(0,5).forEach(c=>{const v=visM(c).filter(m=>m[1]===0);const l=v[v.length-1];if(l)out.push(["msg","Messages",c.name,/^\((vocale|voice)/i.test(l[2])?"🎤 Voice message":l[2],l[0]]);});
 (E.lists.tel||[]).filter(e=>/persa|missed/i.test(e.sub||"")).slice(0,1).forEach(e=>out.push(["tel","Phone",e.title,"Missed call",String(e.sub||"").split("·")[0]]));
 (E.lists.mail||[]).filter(e=>!e.lock).slice(0,1).forEach(e=>out.push(["mail","Mail",e.title,e.sub||"",e.meta||""]));
 return out.slice(0,3);}
function lock(){const ns=notifs();const pin=S._lk||"";
 const icon=a=>({msg:"💬",tel:"📞",mail:"✉️"}[a]||"🔔");
 return `<div class="home lock"><div class="lk-top">🔒</div><div><div class="clock">${phoneTime()}</div><div class="date">${E.homeDate}</div></div>
 <div class="lk-n">${ns.map(n=>`<div class="lk-card"><span class="lk-ic">${icon(n[0])}</span><span class="lk-b"><span class="lk-1"><b>${X(n[1])}</b><small>${X(String(n[4]||"").slice(0,12))}</small></span><b class="lk-w">${X(n[2])}</b><span class="lk-t">${X(String(n[3]).slice(0,80))}</span></span></div>`).join("")}</div>
 <div class="lk-pad"><div class="lk-msg">Enter passcode<small>The client gave it to you: it's in the "Investigation" tab</small></div><div class="lk-dots">${[0,1,2,3].map(i=>`<i class="${i<pin.length?"on":""}"></i>`).join("")}</div>
 <div class="lk-keys">${["1","2","3","4","5","6","7","8","9","","0","⌫"].map(k=>k?`<button type="button" data-lk="${k}">${k}</button>`:"<span></span>").join("")}</div></div></div>`;}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-lk]");if(!b||typeof S==="undefined")return;e.stopPropagation();const k=b.dataset.lk;S._lk=S._lk||"";
 if(k==="⌫")S._lk=S._lk.slice(0,-1);else if(S._lk.length<4)S._lk+=k;
 if(S._lk.length===4){if(S._lk===code()){S.unlocked=true;S._lk="";if(typeof buzz==="function")buzz([30,40,30]);if(typeof persist==="function")persist();}else{if(typeof buzz==="function")buzz([120,60,120]);S._lk="";const p=document.querySelector(".lk-pad");if(p){p.classList.remove("shake");void p.offsetWidth;p.classList.add("shake");}setTimeout(()=>render(true),350);return;}}
 render(true);},true);

/* ---------- notifiche in diretta, batteria ---------- */
function banner(app,title,text,sound){const ph=document.querySelector(".phone");if(!ph)return;let b=document.createElement("div");b.className="rbanner";
 b.innerHTML=`<span class="rb-ic">${{dove:"📍",bat:"🔋",news:"📰",promo:"🛍️",meteo:"🌤️"}[app]||"🔔"}</span><span><b>${X(title)}</b><span>${X(text)}</span></span>`;ph.appendChild(b);
 requestAnimationFrame(()=>b.classList.add("on"));setTimeout(()=>{b.classList.remove("on");setTimeout(()=>b.remove(),500);},5200);
 if(typeof buzz==="function")buzz(sound?[300,120,300,120,300]:120);
 if(sound&&typeof tone==="function"){for(let i=0;i<6;i++){tone(1180,i*.32,.14,.12);tone(1560,i*.32+.15,.12,.1);}}}
function elapsed(){return E.timer?(E.timer-(S.left||0)):(S.el||0);}
function battery(){const st=30+hash("bat"+E.n)%60;return Math.max(3,st-Math.floor(elapsed()/40));}
function liveEvents(){const el=elapsed(),cat=Math.floor((E.n-1)/20),alive=cat!==1&&E.n<=80,own=String(E.owner||"").split(/[ ·]/)[0];
 const L=[[240,"news","News","Ring road traffic: 4 km queues towards the centre."],[540,alive?"dove":"promo",alive?"Find My":"Offers",alive?`${own} is looking for this phone from home.`:"Today only: free shipping on the whole catalogue."],[900,"meteo","Weather","Rain expected in about an hour."],[1320,alive?"dove":"news",alive?"Find My":"News",alive?`A sound was played on this phone. ${own} is looking for it.`:"Breaking: transport strike on Friday."]];
 S.ev=S.ev||{};for(const [t,app,ti,tx] of L){const k="rb"+t;if(el>=t&&!S.ev[k]){S.ev[k]=1;if(typeof persist==="function")persist();banner(app,ti,tx,app==="dove"&&/suono|sound/.test(tx));break;}}
 const b=battery();if(b<=10&&!S.ev.bat10){S.ev.bat10=1;banner("bat","Low battery","Battery at 10%. Connect the charger.");}}
function tick(){try{if(!E||!S||!S.ep||S.done)return;const sb=document.getElementById("stBat");const b=battery();if(sb)sb.innerHTML=`${b}% <i class="batt${b<=20?" low":""}"><i style="width:${b}%"></i></i>`;
 const night=(()=>{const h=+String(typeof phoneTime==="function"?phoneTime():"12").slice(0,2);return h>=20||h<7;})();const ph=document.querySelector(".phone");if(ph){ph.classList.toggle("night",night);inApp();}
 if(S.unlocked&&S.running!==false)liveEvents();}catch(e){}}

/* ---------- centro di controllo ---------- */
document.addEventListener("click",e=>{const st=e.target.closest&&e.target.closest(".status");const cc=document.querySelector(".rcc");
 if(st&&!cc){const ph=document.querySelector(".phone");if(!ph)return;const d=document.createElement("div");d.className="rcc";const m=typeof SAVE!=="undefined"&&SAVE.mute;
  d.innerHTML=`<div class="cc-grid"><div class="cc-blk"><span class="on">✈️</span><span class="on b">📶</span><span class="on b">🛜</span><span class="on b">🔵</span></div><div class="cc-blk np"><small>Now playing</small><b>No track</b></div><span class="cc-t">🔒</span><span class="cc-t">🌙</span><span class="cc-sl"><i style="height:70%"></i><b>☀️</b></span><span class="cc-sl"><i style="height:${m?0:55}%"></i><b>${m?"🔇":"🔊"}</b></span><span class="cc-t">🔦</span><span class="cc-t">⏱️</span><span class="cc-t">🧮</span><span class="cc-t">📷</span></div><p>Tap outside to close</p>`;ph.appendChild(d);requestAnimationFrame(()=>d.classList.add("on"));e.stopPropagation();return;}
 if(cc&&!e.target.closest(".cc-grid")){cc.classList.remove("on");setTimeout(()=>cc.remove(),250);e.stopPropagation();}},true);

/* ---------- Contatti e Social (schermate) ---------- */
function people(){const seen=new Map();const add=(n,rel)=>{n=String(n||"").trim();if(!n||seen.has(n)||/^(Numero sconosciuto|Privato|Unknown number|Private|Private number|No caller ID)$/i.test(n))return;seen.set(n,rel||"");};
 chats().forEach(c=>add(c.name,c.sub));(E.lists.tel||[]).forEach(e=>add(e.title,""));(E.lists.mail||[]).forEach(e=>add(e.title,""));
 return [...seen.entries()].sort((a,b)=>a[0].localeCompare(b[0],"it"));}
const phone=n=>{const k=hash(n);return `+39 3${20+k%79} ${String(k%1000).padStart(3,"0")} ${String((k>>10)%10000).padStart(4,"0")}`;};
function contactsScreen(){const sub=S.sub;const P=people();
 if(sub&&sub.startsWith("ct_")){const n=decodeURIComponent(sub.slice(3));const rel=(P.find(p=>p[0]===n)||[])[1];const biz=BIZ.test(n)||GROUP.test(n);
  return bar("Contacts","x_contacts")+`<div class="xs ctd">${initialsAvatar(n,96)}<h3>${X(n)}</h3><div class="td-acts"><span>💬<i>message</i></span><span>📞<i>call</i></span><span>📹<i>video</i></span><span>✉️<i>mail</i></span></div>
  <div class="xr"><span>mobile</span><b>${biz?"—":phone(n)}</b></div>${rel?`<div class="xr"><span>notes</span><b>${X(rel)}</b></div>`:""}</div>`;}
 let L="",cur="";P.forEach(([n])=>{const f=n.normalize("NFD").replace(/[^A-Za-z]/g,"").charAt(0).toUpperCase()||"#";if(f!==cur){cur=f;L+=`<div class="ag">${f}</div>`;}L+=`<button type="button" class="rc-row" data-ct="${X(encodeURIComponent(n))}">${initialsAvatar(n,36)}<span class="rc-t"><b>${X(n)}</b></span></button>`;});
 return bar("Contacts")+`<div class="xs ctl"><h3>Contacts</h3><div class="ct-me">${initialsAvatar(E.owner,52)}<span><b>${X(String(E.owner).split(" · ")[0])}</b><small>My card</small></span></div>${L}</div>`;}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-ct]");if(!b)return;e.stopPropagation();S.view="x_contacts";S.sub="ct_"+b.dataset.ct;render();},true);
/* ---------- Unified social: feed, profiles with photos, direct messages ----------
   Data comes from the episode's lists.social: nothing is invented.
   - Feed: other characters' posts, with the real "likes" written in the data.
   - Profile: photo (the character's avatar), bio, followers and posts from the data.
   - Messages: the private conversations in the data, rendered as bubble chats.
   - Likes: tap the heart, it stays saved (S.open) and the count changes.
   The old invented likes and comments (hash numbers, 6 generic phrases) are gone. */
const socList=()=> (E.lists&&E.lists.social||[]).filter(e=>!e.u||S.unl[e.u]);
const socIsDM=e=>/direct messages|requests|messaggi|richieste/i.test(e.g||"");
const socIsProf=e=>/profile|profiles|profilo|profili/i.test(e.g||"");
const socHandle=e=>{const m=String(e.title||"").match(/@([A-Za-z0-9._]+)/);return m?m[1].toLowerCase():null;};
const socDisp=e=>{const h=socHandle(e);return h?"@"+h:String(e.title||"").split(" · ")[0];};
const socLikes=e=>{const m=String((e.body||"")+" "+(e.sub||"")).match(/(\d+)\s*(likes|mi piace)/i);return m?+m[1]:null;};
const socNums=e=>{const f=String(e.sub||"").match(/([\d.]+)\s*follower/i),p=String(e.sub||"").match(/([\d.]+)\s*post/i);return{f:f?+f[1].replace(/\./g,""):null,p:p?+p[1].replace(/\./g,""):null};};
const socBio=e=>{const b=String(e.body||"").split("\n").find(l=>/^\s*(Profile bio|Bio|Profile):/i.test(l));return b?b.replace(/^\s*(Profile bio|Bio|Profile):\s*/i,"").replace(/^«|»$/g,""):"";};
const socQuote=e=>{const m=String(e.body||"").match(/«([\s\S]*?)»|"([^"]+)"/);return m?(m[1]||m[2]):null;};
const socOwnH=()=>{const o=socList().find(e=>/your profile|il tuo profilo/i.test(e.g||""));if(o&&socHandle(o))return socHandle(o);const own=String(E.owner).split(" · ")[0];return own.toLowerCase().normalize("NFD").replace(/[^a-z ]/g,"").replace(/ /g,".");};
const socLiked=id=>!!S.open["like_"+id];
const socLikeN=e=>{const b=socLikes(e)||0;return b+(socLiked(e.id)?1:0);};
const socTag=t=>X(t).replace(/@([A-Za-z0-9._]+)/g,(m,h)=>`<button type="button" class="soc-tag" data-soc="prof_${h.toLowerCase()}">@${h}</button>`);
const socBr=t=>socTag(t).replace(/\n/g,"<br>");
const socProfItem=h=>socList().find(e=>socHandle(e)===h&&socIsProf(e))||socList().find(e=>socHandle(e)===h);
const socPostsOf=h=>socList().filter(e=>!socIsDM(e)&&!socIsProf(e)&&socHandle(e)===h);
const socDmOf=h=>socList().find(e=>socIsDM(e)&&socHandle(e)===h);
const socTabs=tab=>`<div class="soc-tabs">${[["feed","Feed"],["dm","Messages"],["prof","Profile"]].map(([k,l])=>`<button type="button" class="soc-tab${tab===k?" on":""}" data-soc="tab_${k}">${l}</button>`).join("")}</div>`;
/* foto profilo vere nel social (img/thg-NN-av-<account>.jpg, elencate in THG_IMGS); se manca resta l'avatar disegnato */
function socAv(name,size){size=size||40;const nm=String(name||"").replace(/^@/,"");const own=String(E.owner).split(" · ")[0];
 const L=window.THG_IMGS||[],nn=String(E.n).padStart(2,"0");
 const f=nm===own||nm===socOwnH()?"thg-"+nn+"-av-owner.jpg":"thg-"+nn+"-av-"+nm.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")+".jpg";
 if(L.indexOf(f)<0)return avatar(name,size);
 return `<span class="rav" style="width:${size}px;height:${size}px;background:#ddd url(img/${f}) center/cover;border-radius:50%;flex:none"></span>`;}
/* --- Scatto come un vero Instagram (Muse): foto nei post, barra inferiore, storie a tutto
   schermo, profilo completo. Immagini solo dalla galleria del caso, nessun dato inventato. --- */
const socPhotos=()=>(E.photos||[]).filter(p=>!p.lock||S.open[p.lock]).filter(p=>E.scenes[p.sc]&&!/LIB\.(doc|shot|docFlat)\(/.test(String(E.scenes[p.sc]))&&!/^(Screenshot|Documento|Ricevuta|Document|Receipt)/i.test(p.title));
function socImg(p,cls){const nn=String(E.n).padStart(2,"0"),f="thg-"+nn+"-"+p.sc+".jpg";
 if((window.THG_IMGS||[]).indexOf(f)>=0)return `<img class="${cls||""}" src="img/${f}" alt="${X(p.title||"")}" loading="lazy">`;
 return `<span class="soc-svg ${cls||""}">${svg(p.sc)}</span>`;}
const socMine=e=>{const h=socHandle(e);return !!h&&h===socOwnH();};
const socPhotoFor=(key,avoid)=>{const ph=socPhotos();if(!ph.length)return null;let i=hash(String(key))%ph.length;
 if(ph.length>1&&avoid!=null&&i===avoid)i=(i+1)%ph.length;return{p:ph[i],i};};
const socIco={
 heart:f=>`<svg viewBox="0 0 24 24" width="26" height="26" fill="${f?"#ff3040":"none"}" stroke="${f?"#ff3040":"currentColor"}" stroke-width="1.8" aria-hidden="true"><path d="M12 20.7C6.4 17 3 13.6 3 9.9 3 7.2 5 5 7.6 5c1.7 0 3.4.9 4.4 2.4C13 5.9 14.7 5 16.4 5 19 5 21 7.2 21 9.9c0 3.7-3.4 7.1-9 10.8z"/></svg>`,
 cmt:`<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8c-1.2 0-2.4-.3-3.4-.7L4 20l.8-3.3A8 8 0 1 1 21 12z"/></svg>`,
 send:`<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M21 3L10.5 13.5M21 3l-6.8 18-3.7-7.5L3 9.8z"/></svg>`,
 save:f=>`<svg viewBox="0 0 24 24" width="26" height="26" fill="${f?"currentColor":"none"}" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 3h12v18l-6-4.5L6 21z"/></svg>`,
 home:f=>`<svg viewBox="0 0 24 24" width="26" height="26" fill="${f?"currentColor":"none"}" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5V21h-6v-6H9v6H3z"/></svg>`,
 search:`<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="M16 16l5.5 5.5"/></svg>`,
 plus:`<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 8v8M8 12h8"/></svg>`,
 reels:f=>`<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M3 8h18M8 3l3 5M14 3l3 5"/><path d="M10.5 11.5l5 3-5 3z" fill="${f?"currentColor":"none"}"/></svg>`,
 grid:`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18"/></svg>`,
 tag:`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>`};
const socSaved=id=>!!S.open["save_"+id];
function socHead(){return `<div class="soc-head"><span class="soc-hl-l"><button type="button" class="soc-exit" data-act="go" data-v="home" aria-label="Leave Scatto">‹</button><span class="soc-logo">Scatto</span></span><span class="soc-head-ic"><button type="button" data-soc="tab_dm" aria-label="Likes and activity">${socIco.heart(false)}</button><button type="button" data-soc="tab_dm" aria-label="Messages">${socIco.send}</button></span></div>`;}
function socBottom(tab){const own=String(E.owner).split(" · ")[0];
 return `<nav class="soc-bottom" aria-label="Scatto">
 <button type="button" class="${tab==="feed"?"on":""}" data-soc="tab_feed" aria-label="Home">${socIco.home(tab==="feed")}</button>
 <button type="button" class="${tab==="search"?"on":""}" data-soc="tab_search" aria-label="Search">${socIco.search}</button>
 <button type="button" data-soc="tab_prof" aria-label="New post">${socIco.plus}</button>
 <button type="button" class="${tab==="reels"?"on":""}" data-soc="tab_reels" aria-label="Reels">${socIco.reels(tab==="reels")}</button>
 <button type="button" class="soc-bav${tab==="prof"?" on":""}" data-soc="tab_prof" aria-label="Profile">${socAv(own,26)}</button></nav>`;}
function socActions(e){const lk=socLiked(e.id),sv=socSaved(e.id),n=socLikeN(e);
 return `<div class="soc-act"><button type="button" class="soc-ic${lk?" on":""}" data-like="${X(e.id)}" aria-label="Likes" aria-pressed="${lk}">${socIco.heart(lk)}</button><button type="button" class="soc-ic" data-soc="post_${X(e.id)}" aria-label="Comments">${socIco.cmt}</button><button type="button" class="soc-ic" data-share="${X(e.id)}" aria-label="Send">${socIco.send}</button><button type="button" class="soc-ic soc-save${sv?" on":""}" data-save="${X(e.id)}" aria-label="Save" aria-pressed="${sv}">${socIco.save(sv)}</button></div>
 ${n?`<div class="soc-likes">${n} Likes${lk?" · you like this":""}</div>`:lk?`<div class="soc-likes">You like this</div>`:""}`;}
function socPostCard(e,photo){const h=socHandle(e),cap=socQuote(e)||e.sub||"";
 return `<article class="soc-post"><div class="soc-ph">${h?`<button type="button" class="soc-av" data-soc="prof_${h}" aria-label="Profile of ${X(socDisp(e))}">${socAv(socDisp(e).replace(/^@/,""),34)}</button>`:socAv(socDisp(e).replace(/^@/,""),34)}<span><b>${X(socDisp(e))}</b><small>${X(e.meta||e.g||"")}</small></span><span class="soc-dots" aria-hidden="true">•••</span></div>
 ${photo?`<button type="button" class="soc-img" data-soc="post_${X(e.id)}" aria-label="Open post by ${X(socDisp(e))}">${socImg(photo)}</button>`:""}
 ${socActions(e)}
 ${cap?`<p class="soc-cap"><b>${X(socDisp(e))}</b> ${socBr(cap)}</p>`:""}</article>`;}
function socFeedCards(posts){let prev=null;return posts.map(e=>{const r=socMine(e)?socPhotoFor(e.id,prev):null;prev=r?r.i:null;return socPostCard(e,r?r.p:null);}).join("");}
function socPostDetail(e){const h=socHandle(e),bio=socBio(e),r=socMine(e)?socPhotoFor(e.id):null;
 return `<div class="so"><div class="soc-post"><div class="soc-ph">${h?`<button type="button" class="soc-av" data-soc="prof_${h}" aria-label="Profile of ${X(socDisp(e))}">${socAv(socDisp(e).replace(/^@/,""),40)}</button>`:socAv(socDisp(e).replace(/^@/,""),40)}<span><b>${X(socDisp(e))}</b><small>${X(e.meta||e.g||"")}</small></span></div>
 ${r?`<div class="soc-img">${socImg(r.p)}</div>`:""}
 ${socActions(e)}
 <p class="soc-cap"><b>${X(socDisp(e))}</b> ${socBr(socQuote(e)||e.sub||"")}</p>
 ${bio?`<p class="soc-det"><b>Bio:</b> ${X(bio)}</p>`:""}
 <details class="soc-det"><summary>Full post text</summary><p>${socBr(e.body||"")}</p></details></div></div>`;}
function socStoryView(h,authors){const i=authors.indexOf(h),r=h===socOwnH()?socPhotoFor("story_"+h):null;
 const sp=socList().find(e=>socHandle(e)===h&&!socIsDM(e)&&!socIsProf(e)),st=sp?(socQuote(sp)||sp.sub||""):"";
 const prev=i>0?authors[i-1]:null,next=i>=0&&i<authors.length-1?authors[i+1]:null;
 return `<div class="soc-storyview">
 <div class="soc-sv-bars">${authors.map((a,j)=>`<span class="${j<=i?"done":""}"><i></i></span>`).join("")}</div>
 <div class="soc-sv-head">${socAv(h,32)}<b>@${X(h)}</b><button type="button" class="soc-sv-x" data-soc="tab_feed" aria-label="Close story">✕</button></div>
 <div class="soc-sv-img">${r?socImg(r.p):st?`<div class="soc-sv-txt" style="background:linear-gradient(160deg,hsl(${hash(h)%360},70%,45%),hsl(${(hash(h)+60)%360},70%,30%))"><p>${socBr(st)}</p></div>`:socAv(h,120)}</div>
 ${prev?`<button type="button" class="soc-sv-nav left" data-soc="story_${prev}" aria-label="Previous story"></button>`:""}
 <button type="button" class="soc-sv-nav right" data-soc="${next?"story_"+next:"tab_feed"}" aria-label="${next?"Next story":"Close story"}"></button>
 <button type="button" class="soc-sv-prof" data-soc="prof_${h}">View profile</button></div>`;}
function socSearch(){const seen={};socList().forEach(e=>{const h=socHandle(e);if(h&&!seen[h])seen[h]=e;});
 const hs=Object.keys(seen);
 return `<div class="so"><div class="soc-searchbar">${socIco.search}<span>Search</span></div>
 ${hs.length?hs.map(h=>`<button type="button" class="rc-row" data-soc="prof_${h}">${socAv(h,48)}<span class="rc-t"><b>@${X(h)}</b><small>${X(socBio(seen[h])||seen[h].sub||"")}</small></span></button>`).join(""):`<p class="soc-note">No accounts in this case.</p>`}</div>`;}
function socReels(ph){return `<div class="so">${ph.length?`<div class="soc-reels">${ph.map(p=>`<button type="button" data-sp="${X(p.id)}" aria-label="${X(p.title||"Photo")}">${socImg(p)}<span>${X(p.title||"")}</span></button>`).join("")}</div>`:`<p class="soc-note">No photos in this case.</p>`}</div>`;}
function socDm(e){const own=String(E.owner).split(" ")[0].toLowerCase();let out="";
 String(e.body||"").split("\n").forEach(l=>{const m=l.match(/^(?:(\d{1,2}:\d{2})\s*·\s*)?([^:]{1,40}):\s+(.*)$/);
  if(!m){if(l.trim())out+=`<div class="sys">${X(l.trim())}</div>`;return;}
  const who=m[2].trim(),me=/^(tu|io|you|i|me)$/i.test(who)||who.toLowerCase()===own;
  out+=`<div class="bub${me?" me":""}">${socBr(m[3])}${m[1]?`<small>${X(m[1])}</small>`:""}</div>`;});
 return out;}
function socDmView(e){const h=socHandle(e);
 return `<div class="so soc-dmview"><div class="soc-post"><div class="soc-ph">${socAv(socDisp(e).replace(/^@/,""),40)}<span><b>${X(socDisp(e))}</b><small>${X(e.meta||"Direct messages")}</small></span>${h?`<button type="button" class="soc-cmt" data-soc="prof_${h}" style="margin-left:auto">Profile</button>`:""}</div></div>
 <div class="chat">${socDm(e)}</div>
 <div class="soc-write"><span class="soc-write-av">${socAv(String(E.owner).split(" · ")[0],30)}</span><input type="text" placeholder="Message..." aria-label="Message" disabled><span aria-hidden="true">♥</span></div></div>`;}
function socDmList(){const dms=socList().filter(socIsDM);
 if(!dms.length)return `<div class="so"><p class="soc-note">No direct messages in this case.</p></div>`;
 return `<div class="so soc-dm">${dms.map(e=>`<button type="button" class="rc-row" data-soc="dm_${X(e.id)}">${socAv(socDisp(e).replace(/^@/,""),48)}<span class="rc-t"><span class="rc-1"><b>${X(socDisp(e))}</b><small>${X(e.meta||"")}</small></span><span class="rc-2"><span>${X(e.sub||"")}</span></span></span></button>`).join("")}</div>`;}
function socHighlights(ph){if(!ph.length)return "";
 return `<div class="soc-hl">${ph.slice(0,6).map(p=>`<button type="button" data-sp="${X(p.id)}"><span class="soc-hl-c">${socImg(p)}</span><small>${X(String(p.title||"").slice(0,14))}</small></button>`).join("")}</div>`;}
function socProfHead(handle,own,bio,nums,postsN,seguiti){return `<div class="soc-profhead"><b>@${X(handle)}</b><span aria-hidden="true">•••</span></div>
 <div class="so-h">${socAv(own||handle,80)}<div class="so-n"><span><b>${nums.p!=null?nums.p:postsN}</b>post</span><span><b>${nums.f!=null?nums.f:"—"}</b>follower</span><span><b>${seguiti!=null?seguiti:"—"}</b>following</span></div></div>
 <div class="so-b"><b>${X(own||("@"+handle))}</b>${bio?`<small>${X(bio)}</small>`:""}</div>`;}
function socProfView(h,ph){const it=socProfItem(h),posts=socPostsOf(h),dm=socDmOf(h);
 const nums=it?socNums(it):{f:null,p:null},bio=it?socBio(it):"";
 return `<div class="so"><div class="soc-prof">${socProfHead(h,null,bio,nums,posts.length,null)}
 <div class="soc-profbtns">${dm?`<button type="button" class="soc-pbtn main" data-soc="dm_${X(dm.id)}">Message</button>`:""}<button type="button" class="soc-pbtn" data-soc="tab_feed">Share profile</button></div>
 ${socHighlights(ph)}
 <div class="soc-proftabs"><span class="on" aria-label="Post">${socIco.grid}</span><span aria-label="Reels">${socIco.reels(false)}</span><span aria-label="Tag">${socIco.tag}</span></div>
 ${posts.length?socFeedCards(posts):`<p class="soc-note">No posts by @${X(h)} in this case.</p>`}</div></div>`;}
function socOwnView(ph,own,handle){const it=socList().find(e=>/il tuo profilo|your profile/i.test(e.g||"")),nums=it?socNums(it):{f:null,p:null},bio=it?socBio(it):"";
 const seguiti=new Set(socList().map(socHandle).filter(x=>x&&x!==handle)).size||null;
 return `<div class="so">${socProfHead(handle,own,bio,nums,ph.length,seguiti)}
 <div class="soc-profbtns"><button type="button" class="soc-pbtn">Edit profile</button><button type="button" class="soc-pbtn">Share profile</button></div>
 ${socHighlights(ph)}
 <div class="soc-proftabs"><span class="on" aria-label="Post">${socIco.grid}</span><span aria-label="Reels">${socIco.reels(false)}</span><span aria-label="Tag">${socIco.tag}</span></div>
 <div class="so-g">${ph.map(p=>`<button type="button" data-sp="${X(p.id)}" aria-label="${X(p.title||"Photo")}">${socImg(p)}</button>`).join("")}</div></div>`;}
function socialScreen(){const items=socList();
 const ph=socPhotos();const own=String(E.owner).split(" · ")[0];const handle=socOwnH();
 const sub=S.sub||"",back=S.view==="x_social"?"x_social":"social";
 const posts=items.filter(e=>!socIsDM(e)&&!socIsProf(e));
 const authors=[];posts.forEach(e=>{const h=socHandle(e);if(h&&!authors.includes(h))authors.push(h);});
 if(sub.startsWith("story_")){const h=sub.slice(6);if(authors.includes(h))return socStoryView(h,authors);}
 if(sub.startsWith("post_")){const e=items.find(x=>x.id===sub.slice(5));if(e)return bar("Scatto",back)+socPostDetail(e)+socBottom("feed");}
 if(sub.startsWith("dm_")){const e=items.find(x=>x.id===sub.slice(3));if(e)return bar("Messages",back)+socDmView(e);}
 if(sub.startsWith("prof_")){const h=sub.slice(5);if(h===handle)return socHead()+socOwnView(ph,own,handle)+socBottom("prof");return bar("Profile",back)+socProfView(h,ph)+socBottom("search");}
 if(sub.startsWith("sp_")){const p=ph.find(x=>x.id===sub.slice(3));if(p){const lk=socLiked(p.id);
  return bar("Scatto",back)+`<div class="sp"><div class="sp-h">${socAv(own,30)}<b>@${X(handle)}</b></div><div class="sp-img">${socImg(p)}</div><div class="soc-act"><button type="button" class="soc-ic${lk?" on":""}" data-like="${X(p.id)}" aria-label="Likes">${socIco.heart(lk)}</button></div>${lk?`<div class="soc-likes">You like this</div>`:""}<div class="sp-c"><b>@${X(handle)}</b> ${X(p.title)}</div><div class="sp-t">${X(p.t||"")}</div></div>`+socBottom("prof");}}
 if(sub&&items.find(x=>x.id===sub)){const e=items.find(x=>x.id===sub);return socIsDM(e)?bar("Messages",back)+socDmView(e):bar("Scatto",back)+socPostDetail(e)+socBottom("feed");}
 const tab=sub==="tab_dm"?"dm":sub==="tab_prof"?"prof":sub==="tab_search"?"search":sub==="tab_reels"?"reels":"feed";
 if(tab==="dm")return socHead()+socDmList()+socBottom("feed");
 if(tab==="search")return socHead()+socSearch()+socBottom("search");
 if(tab==="reels")return socHead()+socReels(ph)+socBottom("reels");
 if(tab==="prof")return socHead()+socOwnView(ph,own,handle)+socBottom("prof");
 if(!items.length)return socHead()+socOwnView(ph,own,handle)+socBottom("prof");
 return socHead()+`<div class="so">${authors.length?`<div class="soc-stories">${authors.map(h=>`<button type="button" class="soc-story" data-soc="story_${h}" aria-label="Story by @${X(h)}"><span class="soc-ring">${socAv(h,56)}</span><span>@${X(h)}</span></button>`).join("")}</div>`:""}${posts.length?socFeedCards(posts):`<p class="soc-note">No posts in this case's feed.</p>`}</div>`+socBottom("feed");}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-sp]");if(!b)return;e.stopPropagation();S.view="x_social";S.sub="sp_"+b.dataset.sp;render();},true);
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-soc]");if(!b)return;e.stopPropagation();S.sub=b.dataset.soc;render();},true);
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-like]");if(!b)return;e.stopPropagation();const k="like_"+b.dataset.like;S.open[k]=!S.open[k];if(typeof persist==="function")persist();render(true);},true);
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-save]");if(!b)return;e.stopPropagation();const k="save_"+b.dataset.save;S.open[k]=!S.open[k];if(typeof persist==="function")persist();render(true);},true);
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-share]");if(!b)return;e.stopPropagation();
 const it=socList().find(x=>x.id===b.dataset.share);const txt=it?((socQuote(it)||it.sub||"")+" — Scatto"):"Scatto";
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).catch(()=>{});
 if(typeof toast==="function")toast("Text copied, ready to send.");},true);
window.REAL={avatar,chatList,chatView,badge,lock,code,tick,contactsScreen,socialScreen};
/* il codice di sblocco va nel brief di ogni caso */
if(typeof EPISODES!=="undefined")setTimeout(()=>{},0);
})();
/* modalità notte: scurisce tutta l'app aperta (non la home né il blocco) */
function inApp(){const ph=document.querySelector(".phone");if(ph&&typeof S!=="undefined")ph.classList.toggle("inapp",!!S.view&&S.view!=="home");}
(function(){const go=()=>{const v=document.getElementById("view");if(!v||typeof MutationObserver==="undefined")return setTimeout(go,500);new MutationObserver(inApp).observe(v,{childList:true});inApp();};go();})();
