/* Scorrimento verso destra per tornare indietro, come su iPhone.
   Dentro un'app: torna alla schermata precedente (lo stesso del pulsante «Indietro»);
   nella schermata principale di un'app senza pulsante: torna alla Home del telefono.
   La schermata segue il dito; non parte sulla mappa, sulla Home e sugli elementi che scorrono di lato. */
(function(){
const SKIP=".mapbox,.maplibregl-map,.maplibregl-canvas,.pages,.pdots,.soc-stories,.soc-hl,.chips,.cities,.tl-seg,.wb-tabs,input,select,textarea,.keys,.lk-keys,[data-noswipe]";
function backBtn(v){const sel=[".soc-sv-x",".bar .back",".rc-bar .back",".back2",".soc-exit",".back:not(.link)"];
 for(const s of sel){const b=v.querySelector(s);if(b&&b.offsetParent!==null)return b;}return null;}
function goBack(){const v=document.getElementById("view");if(!v)return false;
 const b=backBtn(v);if(b){b.click();return true;}
 if(typeof S!=="undefined"&&S.view&&S.view!=="home"){S.view="home";S.sub=null;S.pin="";S.spot=null;render();return true;}
 return false;}
let x0=0,y0=0,t0=0,on=false,horiz=null,dx=0,v=null;
const can=()=>typeof S!=="undefined"&&S.view&&S.view!=="home"&&!(typeof RING!=="undefined"&&RING)&&document.body.dataset.screen==="game";
document.addEventListener("touchstart",e=>{on=false;horiz=null;dx=0;
 if(e.touches.length!==1||!can())return;v=document.getElementById("view");if(!v||!v.contains(e.target))return;
 if(e.target.closest&&e.target.closest(SKIP))return;
 const t=e.touches[0];x0=t.clientX;y0=t.clientY;t0=Date.now();on=true;},{passive:true});
document.addEventListener("touchmove",e=>{if(!on)return;const t=e.touches[0],ddx=t.clientX-x0,ddy=t.clientY-y0;
 if(horiz===null){if(Math.abs(ddx)<10&&Math.abs(ddy)<10)return;horiz=ddx>0&&Math.abs(ddx)>Math.abs(ddy)*1.4;if(!horiz){on=false;return;}
  v.style.transition="none";}
 if(horiz){dx=Math.max(0,ddx);e.preventDefault();v.style.transform=`translateX(${dx}px)`;v.style.boxShadow=dx?"-8px 0 22px rgba(0,0,0,.18)":"";}},{passive:false});
function end(){if(!on){return;}on=false;if(!horiz||!v)return;
 const w=v.clientWidth||360,fast=dx>45&&Date.now()-t0<280,go=dx>w*.28||fast;
 v.style.transition="transform .16s ease-out";
 if(go){v.style.transform=`translateX(${w}px)`;setTimeout(()=>{v.style.transition="none";v.style.transform="";v.style.boxShadow="";
   goBack();if(navigator.vibrate&&!(typeof SAVE!=="undefined"&&SAVE.mute))try{navigator.vibrate(8);}catch(e){}},150);}
 else{v.style.transform="";setTimeout(()=>{v.style.boxShadow="";v.style.transition="";},170);}}
document.addEventListener("touchend",end,{passive:true});
document.addEventListener("touchcancel",end,{passive:true});
window.SWIPEBACK={goBack};
})();
