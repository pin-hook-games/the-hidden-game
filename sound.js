/* Musica noir e suoni dell'interfaccia, generati nel browser (nessun file audio, nessun diritto di terzi).
   Musica: jazz lento in la minore (accordi, basso, vibrafono, pioggia). Più alta nel menu, più bassa in indagine,
   si abbassa durante le chiamate, si ferma con la pagina nascosta, durante gli annunci e con «suoni spenti».
   Si accende al primo tocco (i browser non permettono suoni prima). Interruttore nel riquadro Salvataggi.
   Suoni: risposta giusta, sbagliata, suggerimento, codice sbloccato, apertura app. Bilingue tramite <html lang>. */
(function(){
const EN=(document.documentElement.lang||"").toLowerCase().indexOf("en")===0;
const T=(it,en)=>EN?en:it;
const KEY="thg-music";
let musicOn=(()=>{try{return localStorage.getItem(KEY)!=="0";}catch(e){return true;}})();
let C=null,master=null,musicBus=null,sfxBus=null,verb=null,started=false,timer=0,nextT=0,bar=0;
const silent=()=>(typeof SAVE!=="undefined"&&SAVE.mute)||(window.PORTAL&&PORTAL.muted)||document.hidden;
function init(){if(C)return true;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
 try{C=new AC();}catch(e){return false;}
 master=C.createGain();master.gain.value=0;master.connect(C.destination);
 const lp=C.createBiquadFilter();lp.type="lowpass";lp.frequency.value=2600;lp.connect(master);
 musicBus=C.createGain();musicBus.gain.value=0;musicBus.connect(lp);
 sfxBus=C.createGain();sfxBus.gain.value=.55;sfxBus.connect(master);
 /* riverbero: risposta all'impulso fatta di rumore che si spegne */
 verb=C.createConvolver();const len=C.sampleRate*2.6,ir=C.createBuffer(2,len,C.sampleRate);
 for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.4);}
 verb.buffer=ir;const vg=C.createGain();vg.gain.value=.32;verb.connect(vg);vg.connect(lp);
 rain();return true;}
const hz=m=>440*Math.pow(2,(m-69)/12);
function voice(m,t,dur,{type="sine",vol=.12,att=.02,rel=.8,det=0,bus=musicBus,wet=true,trem=0}={}){
 const o=C.createOscillator(),g=C.createGain();o.type=type;o.frequency.value=hz(m);o.detune.value=det;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+att);g.gain.setTargetAtTime(0,t+dur,rel/4);
 if(trem){const l=C.createOscillator(),lg=C.createGain();l.frequency.value=trem;lg.gain.value=vol*.35;l.connect(lg);lg.connect(g.gain);l.start(t);l.stop(t+dur+rel*2);}
 o.connect(g);g.connect(bus);if(wet)g.connect(verb);o.start(t);o.stop(t+dur+rel*2);}
/* accordi (MIDI): Am9, Fmaj7, Dm9, E7b9 — 8 secondi l'uno */
const PROG=[{b:45,c:[57,60,64,67,71]},{b:41,c:[57,60,64,65,69]},{b:50,c:[57,60,62,65,69]},{b:40,c:[56,59,62,64,65]}];
const SCALE=[69,72,74,76,79,81,84,86];
function schedule(){if(!C||!started)return;const now=C.currentTime;
 updateLevel();
 while(nextT<now+(window.__LOOK||1.5)){const ch=PROG[bar%PROG.length],t=nextT,L=8;
  ch.c.slice(0,4).forEach((m,i)=>voice(m,t+i*.04,L-1.2,{type:"triangle",vol:.035,att:1.6,rel:2.4,det:(i%2?6:-6)}));
  voice(ch.b,t,1.2,{type:"sine",vol:.16,att:.02,rel:1.2,wet:false});voice(ch.b,t+4,1,{type:"sine",vol:.11,att:.02,rel:1,wet:false});
  if(bar%PROG.length===3)voice(ch.b+7,t+6,.6,{type:"sine",vol:.09,rel:.6,wet:false});
  /* vibrafono: poche note sparse, sempre diverse */
  for(let k=0;k<8;k++){if(Math.random()<.32){const m=SCALE[Math.floor(Math.random()*SCALE.length)]-(Math.random()<.5?12:0);
    voice(m,t+k+(Math.random()<.3?.5:0),.25,{type:"sine",vol:.05,att:.005,rel:1.8,trem:5.5});}}
  /* spazzola leggera sui tempi deboli */
  for(let k=1;k<8;k+=2)brush(t+k+.02,.012);
  nextT+=L;bar++;}}
let noiseBuf=null;
function noise(){if(noiseBuf)return noiseBuf;const n=C.sampleRate*2;noiseBuf=C.createBuffer(1,n,C.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;return noiseBuf;}
function brush(t,vol){const s=C.createBufferSource(),f=C.createBiquadFilter(),g=C.createGain();s.buffer=noise();f.type="highpass";f.frequency.value=6000;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+.35);s.connect(f);f.connect(g);g.connect(musicBus);s.start(t);s.stop(t+.4);}
function rain(){const s=C.createBufferSource(),f=C.createBiquadFilter(),g=C.createGain();s.buffer=noise();s.loop=true;f.type="bandpass";f.frequency.value=2200;f.Q.value=.4;g.gain.value=.012;s.connect(f);f.connect(g);g.connect(musicBus);s.start();}
/* volume della musica secondo dove si è */
function target(){if(!musicOn||silent())return 0;
 if(typeof RING!=="undefined"&&RING)return .05;
 if(document.querySelector(".speaking"))return .1;
 const game=document.body.dataset.screen==="game";return game?.38:.75;}
function updateLevel(){if(!C)return;const t=C.currentTime;master.gain.setTargetAtTime(silent()?0:1,t,.25);musicBus.gain.setTargetAtTime(target(),t,.8);}
function start(){if(!init())return;if(C.state==="suspended")C.resume().catch(()=>{});
 if(!started){started=true;nextT=C.currentTime+.3;bar=0;schedule();timer=setInterval(schedule,700);}updateLevel();}
["pointerdown","keydown","touchstart"].forEach(ev=>document.addEventListener(ev,()=>{start();},{passive:true,capture:true}));
document.addEventListener("visibilitychange",()=>{if(!C)return;if(document.hidden){updateLevel();}else{if(C.state==="suspended")C.resume().catch(()=>{});updateLevel();}});
/* suoni dell'interfaccia */
function sfx(kind){if(!C||silent())return;const t=C.currentTime+.01,o={bus:sfxBus,wet:true};
 if(kind==="ok"){voice(76,t,.12,{...o,vol:.12,rel:.5});voice(83,t+.11,.2,{...o,vol:.12,rel:.8});}
 else if(kind==="bad"){voice(52,t,.16,{...o,type:"triangle",vol:.14,rel:.3,wet:false});voice(51,t+.14,.22,{...o,type:"triangle",vol:.12,rel:.4,wet:false});}
 else if(kind==="hint"){voice(81,t,.08,{...o,vol:.06,rel:.6,trem:6});voice(88,t+.09,.1,{...o,vol:.05,rel:.9,trem:6});}
 else if(kind==="unlock"){[69,73,76,81].forEach((m,i)=>voice(m,t+i*.07,.12,{...o,vol:.08,rel:.9}));}
 else if(kind==="tap"){const s=C.createBufferSource(),f=C.createBiquadFilter(),g=C.createGain();s.buffer=noise();f.type="bandpass";f.frequency.value=1800;f.Q.value=2;
  g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.0001,t+.05);s.connect(f);f.connect(g);g.connect(sfxBus);s.start(t);s.stop(t+.06);}}
/* agganci: risposte, suggerimenti, codici, app */
const wrap=(name,f)=>{const o=window[name];if(typeof o!=="function")return;window[name]=function(){return f(o,this,arguments);};};
wrap("answer",(o,th,a)=>{const qi=S.qi,w=S.wrong;const r=o.apply(th,a);if(S.qi>qi)sfx("ok");else if(S.wrong>w)sfx("bad");return r;});
wrap("hint",(o,th,a)=>{const h=S.hints;const r=o.apply(th,a);if(S.hints>h)sfx("hint");return r;});
wrap("render",(o,th,a)=>{const v=S&&S.view,n=S&&S.open?Object.keys(S.open).filter(k=>S.open[k]).length:0;const r=o.apply(th,a);
 try{const n2=Object.keys(S.open||{}).filter(k=>S.open[k]).length;if(n2>n)sfx("unlock");else if(S.view!==v&&v==="home")sfx("tap");}catch(e){}return r;});
/* interruttore della musica nel riquadro Salvataggi */
wrap("renderMenu",(o,th,a)=>{const r=o.apply(th,a);try{const box=document.getElementById("saves"),mb=box&&box.querySelector(".mutebtn");
 if(mb&&!box.querySelector("[data-music]"))mb.insertAdjacentHTML("afterend",`<br><button type="button" class="link mutebtn" data-music>${musicOn?T("Musica: accesa. Tocca per spegnerla","Music: on. Tap to turn it off"):T("Musica: spenta. Tocca per accenderla","Music: off. Tap to turn it on")}</button>`);}catch(e){}return r;});
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-music]");if(!b)return;e.stopPropagation();
 musicOn=!musicOn;try{localStorage.setItem(KEY,musicOn?"1":"0");}catch(e){}start();updateLevel();renderMenu();},true);
/* i cambi di schermata (menu/gioco) e le chiamate cambiano il volume: controllo leggero */
setInterval(()=>{if(started)updateLevel();},1000);
if(typeof onMenu==="function"&&onMenu())try{renderMenu();}catch(e){}
window.SOUND={sfx,start,isOn:()=>musicOn,level:()=>C?[C.state,+master.gain.value.toFixed(2),+musicBus.gain.value.toFixed(2)]:null};
})();
