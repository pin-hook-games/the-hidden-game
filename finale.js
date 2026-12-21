/* Finale a tutto schermo quando un caso si chiude:
   timbro «CASO CHIUSO», foto del caso che scorrono piano, titolo del verdetto, stelle una alla volta,
   le prove che compaiono come fascicoli, poi: ascolta il finale (voce), condividi, continua.
   Un tocco salta l'animazione. Compare dopo l'eventuale annuncio dei portali, sopra la scheda del verdetto.
   Bilingue tramite <html lang>. Si carica dopo engine.js. */
(function(){
const EN=(document.documentElement.lang||"").toLowerCase().indexOf("en")===0;
const T=(it,en)=>EN?en:it;
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
let PEND=null,timers=[];
const later=(f,ms)=>timers.push(setTimeout(f,ms));
const snd=(f,at,len,vol)=>{try{if(typeof tone==="function")tone(f,at,len,vol);}catch(e){}};
const vib=p=>{try{if(typeof buzz==="function")buzz(p);}catch(e){}};
/* foto del caso: prima quelle dell'album nascosto (la rivelazione), poi la copertina */
function photos(ep){const L=window.THG_IMGS||[],nn=String(ep.n).padStart(2,"0"),out=[];
 const ph=(ep.photos||[]).slice().sort((a,b)=>(b.lock?1:0)-(a.lock?1:0));
 ph.forEach(p=>{const f="thg-"+nn+"-"+p.sc+".jpg";if(L.indexOf(f)>=0&&out.indexOf("img/"+f)<0&&!/^(Screenshot|Documento|Ricevuta|Document|Receipt)/i.test(p.title||""))out.push("img/"+f);});
 if(ep.cover&&out.indexOf("img/"+ep.cover)<0)out.push("img/"+ep.cover);
 return out.slice(0,4);}
const oldFinish=window.finish;
window.finish=function(){const ep=E,s=Object.assign({},S);const r=oldFinish.apply(this,arguments);
 try{const stars=Math.max(1,3-Math.floor((s.wrong|0)/3)-Math.floor((s.hints|0)/2));
  PEND={ep,stars,wrong:s.wrong|0,hints:s.hints|0,left:ep.timer?Math.max(0,s.left|0):null};
  const v=document.getElementById("verdict");if(v&&v.classList.contains("on"))show();}catch(e){PEND=null;}
 return r;};
/* la scheda del verdetto compare (subito, o dopo l'annuncio): parte il finale */
const vd=document.getElementById("verdict");
if(vd&&typeof MutationObserver!=="undefined")new MutationObserver(()=>{if(PEND&&vd.classList.contains("on"))show();}).observe(vd,{attributes:true,attributeFilter:["class"]});
function show(){const P=PEND;PEND=null;if(!P||document.querySelector(".fin"))return;const ep=P.ep;
 const name=(typeof SEASON!=="undefined"&&SEASON[ep.n-1]&&SEASON[ep.n-1][0])||"";
 const num=ep.n>80?T("Caso di prova","Practice case"):T("Incarico n. ","Case no. ")+String(((ep.n-1)%20)+1).padStart(2,"0");
 const ph=photos(ep);
 const steps=(ep.win&&ep.win.steps)||[];
 const el=document.createElement("div");el.className="fin"+(RM?" rm":"");el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");el.setAttribute("aria-label",T("Caso chiuso","Case closed"));
 el.innerHTML=`<div class="fin-bg">${ph.map((u,i)=>`<i style="background-image:url(${u})" class="${i?"":"on"}"></i>`).join("")}</div><div class="fin-shade"></div>
 <div class="fin-in">
  <div class="fin-top"><small>${esc(num)}${name?" · "+esc(name):""}</small><div class="fin-stamp">${T("CASO CHIUSO","CASE CLOSED")}</div></div>
  <h2 class="fin-t">${esc(ep.win&&ep.win.title||"")}</h2>
  <div class="fin-st" aria-label="${P.stars} ${T("stelle su 3","stars out of 3")}">${[0,1,2].map(i=>`<span class="${i<P.stars?"y":"n"}">★</span>`).join("")}</div>
  <ol class="fin-ev">${steps.map(x=>`<li>${x}</li>`).join("")}</ol>
  <div class="fin-meta">${T("Errori","Mistakes")}: ${P.wrong} · ${T("Suggerimenti","Hints")}: ${P.hints}${P.left!=null&&typeof fmt==="function"?" · "+T("Tempo rimasto","Time left")+": "+fmt(P.left):""}</div>
  <div class="fin-acts">${ep.win&&ep.win.end?`<button type="button" class="fin-b" data-fin="voice">▶ ${T("Ascolta il finale","Hear the ending")}</button>`:""}<button type="button" class="fin-b" data-fin="share">${T("Condividi","Share")}</button><button type="button" class="fin-b main" data-fin="go">${T("Continua","Continue")} ›</button></div>
 </div>`;
 document.body.appendChild(el);el._ep=ep;el._stars=P.stars;
 /* sequenza */
 const q=s=>el.querySelector(s);
 if(RM){el.classList.add("all");return;}
 later(()=>{el.classList.add("s1");snd(70,0,.35,.5);snd(110,0,.2,.35);vib([70]);},250);
 later(()=>el.classList.add("s2"),900);
 [0,1,2].forEach(i=>later(()=>{const s=el.querySelectorAll(".fin-st span")[i];if(s)s.classList.add("on");if(i<P.stars){snd(990+i*220,0,.18,.18);vib(25);}},1500+i*380));
 steps.forEach((_,i)=>later(()=>{const li=el.querySelectorAll(".fin-ev li")[i];if(li){li.classList.add("on");snd(520,0,.06,.06);}},2800+i*650));
 later(()=>el.classList.add("all"),2900+steps.length*650);
 if(ph.length>1){let k=0;const cyc=()=>{const is=el.querySelectorAll(".fin-bg i");if(!is.length||!document.body.contains(el))return;is[k].classList.remove("on");k=(k+1)%is.length;is[k].classList.add("on");later(cyc,3600);};later(cyc,3600);}
}
function skip(el){timers.forEach(clearTimeout);timers=[];el.classList.add("s1","s2","all");el.querySelectorAll(".fin-st span,.fin-ev li").forEach(x=>x.classList.add("on"));}
function close(el){timers.forEach(clearTimeout);timers=[];try{window.VOICE&&VOICE.stop();}catch(e){}el.classList.add("out");setTimeout(()=>el.remove(),260);}
document.addEventListener("click",e=>{const el=e.target.closest&&e.target.closest(".fin");if(!el)return;e.stopPropagation();
 const b=e.target.closest("[data-fin]");
 if(!b){if(!el.classList.contains("all"))skip(el);return;}
 const a=b.dataset.fin,ep=el._ep;
 if(a==="go")close(el);
 else if(a==="voice"){skip(el);const who=String((ep.brief||"").split(/[\s,]/)[0]||"");if(window.VOICE)VOICE.play(String(ep.win.end).replace(/<[^>]+>/g,""),who,b);}
 else if(a==="share"){skip(el);const st="★".repeat(el._stars)+"☆".repeat(3-el._stars);
  const name=(typeof SEASON!=="undefined"&&SEASON[ep.n-1]&&SEASON[ep.n-1][0])||"";
  const url=location.origin+location.pathname.replace(/index\.html$/,"");
  const txt=T(`Ho chiuso il caso «${name}» su Detective on Duty ${st}\nRiesci a fare meglio?`,`I closed the case "${name}" on Detective on Duty ${st}\nCan you do better?`);
  if(navigator.share)navigator.share({title:"Detective on Duty",text:txt,url}).catch(()=>{});
  else{try{navigator.clipboard.writeText(txt+"\n"+url);}catch(e){}if(typeof toast==="function")toast(T("Testo copiato: incollalo dove vuoi.","Text copied: paste it anywhere."));}}
},true);
document.addEventListener("keydown",e=>{const el=document.querySelector(".fin");if(!el)return;if(e.key==="Escape"||e.key==="Enter"){e.preventDefault();el.classList.contains("all")?close(el):skip(el);}});
const css=`.fin{position:fixed;inset:0;z-index:9500;background:#07080b;color:#fff;display:flex;justify-content:center;overflow:hidden;cursor:pointer;animation:finin .35s ease-out}
.fin.out{opacity:0;transition:opacity .25s}
@keyframes finin{from{opacity:0}to{opacity:1}}
.fin-bg i{position:absolute;inset:-6%;background-size:cover;background-position:center;opacity:0;transition:opacity 1.4s ease;filter:saturate(.75) contrast(1.05)}
.fin-bg i.on{opacity:.55;animation:kb 14s linear forwards}
@keyframes kb{from{transform:scale(1.02)}to{transform:scale(1.14) translate(-1.5%,-1%)}}
.fin-shade{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 30%,rgba(0,0,0,.15),rgba(0,0,0,.78) 70%),linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,.2) 35%,rgba(0,0,0,.88) 75%)}
.fin-in{position:relative;width:min(460px,100%);height:100%;overflow-y:auto;padding:calc(48px + env(safe-area-inset-top)) 22px calc(26px + env(safe-area-inset-bottom));box-sizing:border-box;display:flex;flex-direction:column}
.fin-top{text-align:center}.fin-top small{display:block;font-family:var(--mono,monospace);font-size:11.5px;letter-spacing:.14em;text-transform:uppercase;opacity:.75}
.fin-stamp{display:inline-block;margin:16px 0 6px;padding:8px 18px;border:3px solid #e5383b;color:#e5383b;font-family:var(--mono,monospace);font-weight:800;font-size:26px;letter-spacing:.12em;transform:rotate(-6deg) scale(2.4);opacity:0;border-radius:6px;text-shadow:0 0 1px #e5383b;mix-blend-mode:screen}
.fin.s1 .fin-stamp{animation:stamp .32s cubic-bezier(.2,1.6,.4,1) forwards}
@keyframes stamp{to{transform:rotate(-6deg) scale(1);opacity:1}}
.fin-t{margin:14px 0 6px;text-align:center;font-size:26px;line-height:1.2;font-weight:700;opacity:0;transform:translateY(10px);transition:all .6s ease}
.fin.s2 .fin-t{opacity:1;transform:none}
.fin-st{display:flex;justify-content:center;gap:10px;margin:6px 0 16px;font-size:38px;line-height:1}
.fin-st span{opacity:0;transform:scale(.3);transition:all .3s cubic-bezier(.2,1.6,.4,1)}
.fin-st span.on{opacity:1;transform:scale(1)}.fin-st .y{color:#f5c542;text-shadow:0 0 18px rgba(245,197,66,.55)}.fin-st .n{color:rgba(255,255,255,.22)}
.fin-ev{list-style:none;counter-reset:ev;margin:0;padding:0;display:flex;flex-direction:column;gap:9px}
.fin-ev li{counter-increment:ev;position:relative;background:#f3ecdd;color:#2a241b;border-radius:4px;padding:11px 13px 11px 40px;font-size:14px;line-height:1.4;box-shadow:0 6px 18px rgba(0,0,0,.45);opacity:0;transform:translateX(-14px) rotate(-1.2deg);transition:all .45s ease}
.fin-ev li:nth-child(even){transform:translateX(14px) rotate(1deg)}
.fin-ev li.on{opacity:1;transform:rotate(-.6deg)}.fin-ev li.on:nth-child(even){transform:rotate(.5deg)}
.fin-ev li::before{content:counter(ev);position:absolute;left:11px;top:10px;width:20px;height:20px;border-radius:50%;background:#c0392b;color:#fff;font-size:11.5px;font-weight:700;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 3px rgba(0,0,0,.3)}
.fin-meta{text-align:center;font-size:12.5px;opacity:0;margin:16px 0 12px;transition:opacity .5s}
.fin-acts{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:auto;position:sticky;bottom:calc(-26px - env(safe-area-inset-bottom));padding:22px 0 calc(16px + env(safe-area-inset-bottom));background:linear-gradient(rgba(7,8,11,0),#07080b 45%);opacity:0;transform:translateY(8px);transition:all .5s;pointer-events:none}
.fin.all .fin-meta{opacity:.75}.fin.all .fin-acts{opacity:1;transform:none;pointer-events:auto}
.fin.all .fin-stamp{opacity:1;transform:rotate(-6deg) scale(1)}.fin.all .fin-t{opacity:1;transform:none}
.fin-b{border:1px solid rgba(255,255,255,.45);background:rgba(255,255,255,.08);color:#fff;border-radius:999px;padding:10px 15px;font-size:14px;font-weight:600;cursor:pointer;text-align:center}
.fin-b.main{background:#e5383b;border-color:#e5383b}
.fin-b.speaking{background:#fff;color:#111}
.fin.rm *{animation:none!important;transition:none!important}.fin.rm .fin-stamp,.fin.rm .fin-t,.fin.rm .fin-st span,.fin.rm .fin-ev li{opacity:1;transform:none}`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
window.FINALE={show:()=>show()};
})();
