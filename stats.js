/* Statistiche anonime: dove i giocatori si bloccano.
   Conta soltanto eventi di gioco, senza nessun dato personale, senza cookie e senza identificativi:
   «caso 07 aperto», «caso 07 · domanda 05 · risposta sbagliata», «... · suggerimento 2», «... · risolta», «caso 07 chiuso».
   Servizio: GoatCounter (gratuito, senza cookie). Resta SPENTO finché GC_CODE è vuoto.
   Non conta nulla su localhost, con «Do Not Track» attivo o se il giocatore lo spegne (pagina privacy). */
(function(){
const GC_CODE="";   /* il codice dell'account GoatCounter, es. "detectiveonduty" → detectiveonduty.goatcounter.com */
const OFF_KEY="thg-nostats";
const off=()=>{try{if(localStorage.getItem(OFF_KEY)==="1")return true;}catch(e){}
 return !GC_CODE||/^(localhost|127\.|\[::1\])/.test(location.hostname)||navigator.doNotTrack==="1"||window.doNotTrack==="1";};
const lang=(document.documentElement.lang||"it").slice(0,2);
const nn=n=>String(n).padStart(2,"0");
let sent=0;
function ev(path,title){if(off()||sent>400)return;sent++;
 const u="https://"+GC_CODE+".goatcounter.com/count?e=true&p="+encodeURIComponent("/"+lang+path)+"&t="+encodeURIComponent(title||path)+"&rnd="+Math.random().toString(36).slice(2);
 try{if(navigator.sendBeacon&&navigator.sendBeacon(u))return;}catch(e){}
 try{const i=new Image();i.src=u;}catch(e){}}
const qp=()=>`/c${nn(E.n)}/q${nn(S.qi+1)}`;
const wrap=(name,f)=>{const o=window[name];if(typeof o!=="function")return;window[name]=function(){return f(o,this,arguments);};};
wrap("play",(o,th,a)=>{const r=o.apply(th,a);try{if(E&&S.qi===0)ev(`/c${nn(E.n)}/start`,`caso ${E.n} aperto`);}catch(e){}return r;});
wrap("answer",(o,th,a)=>{let p=null,qi=0,w=0;try{p=qp();qi=S.qi;w=S.wrong;}catch(e){}const r=o.apply(th,a);
 try{if(p){if(S.qi>qi)ev(p+"/ok","risolta");else if(S.wrong>w)ev(p+"/wrong","risposta sbagliata");}}catch(e){}return r;});
wrap("hint",(o,th,a)=>{let p=null,h=0;try{p=qp();h=S.hints;}catch(e){}const r=o.apply(th,a);
 try{if(p&&S.hints>h)ev(p+"/hint"+(S.tip===true?1:(+S.tip||1)),"suggerimento");}catch(e){}return r;});
wrap("finish",(o,th,a)=>{let n=0;try{n=E.n;}catch(e){}const r=o.apply(th,a);try{if(n)ev(`/c${nn(n)}/done`,`caso ${n} chiuso`);}catch(e){}return r;});
wrap("timeUp",(o,th,a)=>{try{ev(qp()+"/timeup","tempo scaduto");}catch(e){}return o.apply(th,a);});
/* link alla pagina privacy nel riquadro Salvataggi */
wrap("renderMenu",(o,th,a)=>{const r=o.apply(th,a);try{const box=document.getElementById("saves");
 if(box&&!box.querySelector("[data-privacy]"))box.insertAdjacentHTML("beforeend",`<p class="meta"><a data-privacy href="privacy.html?lang=${lang}" style="color:inherit">Privacy</a></p>`);}catch(e){}return r;});
window.STATS={enabled:()=>!off(),setOff(v){try{localStorage.setItem(OFF_KEY,v?"1":"0");}catch(e){}},isOff:()=>{try{return localStorage.getItem(OFF_KEY)==="1";}catch(e){return false;}},configured:()=>!!GC_CODE};
if(typeof onMenu==="function"&&onMenu())try{renderMenu();}catch(e){}
})();
