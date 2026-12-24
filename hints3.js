/* Suggerimenti a tre livelli.
   1 · spinta: il suggerimento scritto nel caso (q.hint)
   2 · dove guardare: il gioco trova da solo in quale app e in quale elemento c'è la risposta, con un pulsante per aprirlo
   3 · la risposta
   Ogni livello costa tempo (60, 90, 120 s) e conta come un suggerimento per le stelle.
   Sui portali ogni livello passa da PORTAL.hint (video facoltativo o attesa). Bilingue tramite <html lang>. */
(function(){
const EN=(document.documentElement.lang||"").toLowerCase().indexOf("en")===0;
const T=(it,en)=>EN?en:it;
const COST=[0,60,90,120];
const GENERIC=/^(si|no|yes|nessun[oa]?|none|nobody|noone|nessunodiloro|noneofthem|vero|falso|true|false|lui|lei|him|her|casa|home|sera|night|oggi|today|ieri|yesterday|uno|una|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|one|two|three|four|five|six|seven|eight|nine|ten)$/;
const lvl=()=>S.tip===true?1:(+S.tip||0);
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
/* parole chiave della risposta, nella stessa forma con cui il gioco confronta le risposte */
function keys(q){const out=[];const add=x=>String(x||"").split("|").forEach(y=>{const n=norm(y);if(n.length>=3&&!GENERIC.test(n))out.push(n);});
 if(q.o){const o=q.o.find(x=>x[0]===q.a);if(o)add(o[1]);return {all:[],any:out};}
 if(q.all)return {all:q.all.map(norm).filter(n=>n.length>=2),any:[]};
 (q.any||[]).forEach(add);(Array.isArray(q.a)?q.a:[]).forEach(add);return {all:[],any:out};}
/* tutti i punti del telefono, con il testo e come aprirli */
function sources(){const out=[],seen=x=>!x.u||S.unl[x.u],lk=x=>!!(x.lock&&!S.open[x.lock]);
 (E.chats||[]).filter(seen).forEach(c=>c.m.filter(m=>!m[3]||S.unl[m[3]]).forEach(m=>out.push({app:"msg",title:c.name,text:String(m[2]||""),lock:lk(c),go:{v:"msg",s:c.id,hit:String(m[2]||"")}})));
 Object.keys(E.lists||{}).forEach(app=>(E.lists[app]||[]).filter(seen).forEach(e=>out.push({app,title:e.title,text:[e.title,e.sub,e.meta,e.body].join(" \n "),lock:lk(e),go:e.body?{v:app,s:e.id,hit:e.body}:{v:app}})));
 (E.spots||[]).filter(seen).forEach(s=>out.push({app:"map",title:s.title,text:[s.title,s.sub,s.body].join(" "),lock:lk(s),go:{v:"map",spot:s.id}}));
 (E.photos||[]).filter(seen).forEach(p=>out.push({app:"gal",title:p.title,text:[p.title,p.t].join(" "),lock:lk(p),go:{v:"gal",s:p.lock&&!S.open[p.lock]?"lock":p.id}}));
 return out;}
/* app nominate nella domanda: lì si guarda per prima cosa */
const APPW=[[/\b(album|foto|fotografi|galleria|photo|picture|gallery|scatto del|immagine|image|screenshot)/i,"gal"],[/\b(nota|note|notes|appunt)/i,"note"],[/\b(mail|e-mail|email)/i,"mail"],[/\b(mappa|mappe|posizion|tappa|maps?|location|timeline)/i,"map"],[/\b(banca|bonific|conto|bank|transfer|account|movimento|transaction)/i,"bank"],[/\b(chiamat|telefonat|call|segreteria|voicemail)/i,"tel"],[/\b(calendario|agenda|appuntament|calendar|appointment)/i,"cal"],[/\b(chat|messagg|scritto|scrive|texte?d?|message|vocale|voice note)/i,"msg"],[/\b(social|post|storia|story|profilo|profile|scatto)/i,"social"],[/\b(browser|cronologia|cercato|searched|history|web)/i,"web"]];
function where(q){const k=keys(q);const txt=String(q.q||"");
 const want=APPW.filter(a=>a[0].test(txt)).map(a=>a[1]);
 const src=sources();
 let hits=(!k.all.length&&!k.any.length)?[]:src.filter(s=>{const n=norm(s.text);return k.all.length?k.all.every(t=>n.includes(t)):k.any.some(t=>n.includes(t));});
 const inWant=hits.filter(h=>want.indexOf(h.app)>=0);
 if(inWant.length)hits=inWant;
 else if(want.indexOf("gal")>=0&&(E.photos||[]).length){/* la risposta è dentro una foto: si va in Galleria */
  const hid=/album|privat|nascost|hidden|private/i.test(txt)&&(E.photos||[]).some(p=>p.lock);
  return {app:"gal",title:hid?T("album nascosto","hidden album"):T("le foto","the photos"),lock:hid&&!S.open.album,go:{v:"gal",s:hid&&!S.open.album?"lock":null}};}
 if(!hits.length)return null;
 const pen=h=>h.app==="gal"&&want.indexOf("gal")<0?1:0;
 hits.sort((a,b)=>(pen(a)-pen(b))||(a.lock-b.lock)||(a.text.length-b.text.length));return hits[0];}
function appName(id){return (window.PHONESEARCH&&PHONESEARCH.appName)?PHONESEARCH.appName(id):((E.names&&E.names[id])||id);}
let WH=null;
function box(q){const L=lvl();if(!L)return "";let h=`<div class="h3">`;
 h+=`<div class="h3-i"><span class="h3-n">1</span><span>${esc(q.hint||T("Rileggi con calma la domanda: ogni parola conta.","Read the question again slowly: every word matters."))}</span></div>`;
 if(L>=2){const w=WH=where(q);
  h+=`<div class="h3-i"><span class="h3-n">2</span><span>${w?`${T("Guarda in","Look in")} <b>${esc(appName(w.app))}</b>: «${esc(w.title)}»${w.lock?T(" · è dietro un codice, trovalo prima"," · it's behind a code, find that first"):""} <button type="button" class="h3-go" data-h3go>${T("Apri","Open")} ›</button>`:T("La risposta non è scritta in un punto solo: mettila insieme da più app. Prova la ricerca del telefono con una parola della domanda.","The answer isn't written in one place: piece it together from several apps. Try the phone search with a word from the question.")}</span></div>`;}
 if(L>=3)h+=`<div class="h3-i h3-ans"><span class="h3-n">3</span><span>${T("La risposta è","The answer is")}: <b>${esc(q.show||"")}</b></span></div>`;
 return h+`</div>`;}
/* il nuovo pulsante e il riquadro dei suggerimenti al posto di quelli vecchi */
const oldSide=window.renderSide;
window.renderSide=function(){const r=oldSide.apply(this,arguments);try{decorate();}catch(e){}return r;};
function decorate(){const q=E&&E.qs&&E.qs[S.qi],qb=document.getElementById("qbox");if(!q||!qb)return;
 const L=lvl(),btn=qb.querySelector('[data-act="hint"]');
 if(btn){btn.disabled=L>=3;btn.textContent=L===0?T("Suggerimento","Hint")+" 1/3 · −60s":L===1?T("Dove guardare","Where to look")+" 2/3 · −90s":L===2?T("Mostra la risposta","Show the answer")+" 3/3 · −120s":T("Suggerimenti finiti","No hints left");}
 const fb=qb.querySelector(".fb");if(fb){
  if(!S.bad)fb.textContent=L?"":T(`Un suggerimento costa da 1 a 2 minuti. Ogni due, una stella.`,`A hint costs 1 to 2 minutes. Every two cost a star.`);
  if(!S.bad&&L)fb.className="fb";
  const old=qb.querySelector(".h3");if(old)old.remove();fb.insertAdjacentHTML("beforebegin",box(q));}
 if(L>=3){const a=document.getElementById("ans");if(a&&a.value&&q.o)document.querySelectorAll(".qopt").forEach(x=>{const on=x.dataset.v===a.value;x.setAttribute("aria-checked",on);const d=x.querySelector(".dot");if(d)d.textContent=on?"✓":"";});if(a&&!a.value){const L1=x=>String(x).split("|").pop();a.value=q.o?q.a:q.all?q.all.join(" "):q.any?L1(q.any[0]):Array.isArray(q.a)?L1(q.a[0]):"";if(q.o)document.querySelectorAll(".qopt").forEach(x=>{const on=x.dataset.v===a.value;x.setAttribute("aria-checked",on);const d=x.querySelector(".dot");if(d)d.textContent=on?"✓":"";});}}
}
window.hint=function(){const L=lvl();if(L>=3)return;
 if(window.PORTAL&&PORTAL.sdk&&!hint.ok){PORTAL.hint(()=>{hint.ok=true;window.hint();hint.ok=false;});return;}
 const n=L+1;S.tip=n;S.bad=false;S.hints++;
 if(E.timer&&S.running){S.left=Math.max(0,S.left-COST[n]);if(typeof renderTimer==="function")renderTimer();if(S.left<=0){timeUp();return;}}
 if(typeof persist==="function")persist();renderSide();};
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-h3go]");if(!b)return;e.stopPropagation();
 if(WH&&window.PHONESEARCH)PHONESEARCH.open(WH.go);},true);
const css=`.h3{display:flex;flex-direction:column;gap:9px;margin:2px 0}
.h3-i{display:flex;gap:9px;align-items:flex-start;background:linear-gradient(180deg,#f0bd55,#e3a63a);border:1px solid #b57e1e;border-left:5px solid #b02a3f;border-radius:3px;padding:11px 12px;font-size:14.5px;line-height:1.4;color:#2e1f08;box-shadow:0 8px 18px rgba(60,40,10,.4);transform:rotate(-.5deg)}
.h3-i:nth-child(even){transform:rotate(.4deg)}
.h3-n{flex:none;width:23px;height:23px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffd9de,#c22f47 60%,#7e1c2e);color:#fff;font-size:12.5px;font-weight:700;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 6px rgba(0,0,0,.4)}
.h3-ans{background:linear-gradient(180deg,#f3d9c8,#eec3ae);border-color:#c08a6a}.h3-ans .h3-n{background:radial-gradient(circle at 35% 30%,#ffd9de,#b02a3f 60%,#6e1626)}
.h3-go{border:2px solid #8a6d3f;background:linear-gradient(180deg,#33261c,#241a12);color:#f0a63a;border-radius:999px;padding:5px 14px;margin-left:4px;min-height:38px;font-size:13.5px;font-weight:700;cursor:pointer;text-align:center}
@media (prefers-reduced-motion:reduce){.h3-i{transform:none}}`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
window.HINTS3={where,keys};
})();
