/* Mappe vere: la città reale di ogni caso (OpenStreetMap, stile OpenFreeMap) disegnata con MapLibre,
   con strade, edifici in 3D, parchi, mare e nomi delle vie. I punti del caso restano quelli del gioco:
   la loro posizione sulla mappa stilizzata (400x260) viene riportata su un riquadro della città vera.
   Se la libreria o le mappe non si caricano (niente rete, niente WebGL), resta la mappa disegnata. */
(function(){
const EN=(document.documentElement.lang||"").slice(0,2)==="en";
const STYLE=window.RMAP_STYLE||"https://tiles.openfreemap.org/styles/liberty";
/* n del caso: [lat, lng, ampiezza nord-sud in gradi]. Casi senza riga: mappa disegnata (luoghi inventati). */
const C={
 1:[44.4949,11.3426,.03],2:[45.0703,7.6869,.03],3:[43.7696,11.2558,.025],5:[45.4384,10.9916,.025],6:[41.8986,12.4769,.04],
 7:[45.4064,11.8768,.025],9:[40.8560,14.2600,.03],10:[41.1110,16.8700,.025],11:[44.0300,12.6000,.05],12:[39.2280,9.1150,.025],
 13:[45.4642,9.1900,.035],14:[38.1150,13.3450,.03],15:[37.5100,15.0700,.025],16:[45.6480,13.7900,.025],17:[43.1107,12.3908,.07],
 19:[44.8015,10.3279,.025],21:[44.4150,8.9400,.03],22:[45.0703,7.6869,.03],23:[45.8000,9.0850,.035],24:[44.0550,12.5600,.025],
 25:[45.4064,11.8768,.025],26:[45.4642,9.1900,.035],27:[45.4600,10.9600,.09],28:[40.8560,14.2600,.03],30:[43.7850,11.2700,.05],
 31:[41.8986,12.4769,.04],32:[46.0679,11.1211,.025],33:[41.1150,16.8800,.05],34:[39.2280,9.1150,.025],35:[44.4949,11.3426,.03],
 36:[38.1150,13.3450,.03],37:[43.1107,12.3908,.025],38:[40.3529,18.1743,.025],39:[45.6480,13.7900,.025],40:[43.6120,13.5200,.02],
 41:[45.4642,9.1900,.035],42:[45.5455,11.5354,.022],43:[45.5416,10.2118,.025],44:[44.4949,11.3426,.03],45:[45.1333,10.0227,.02],
 46:[44.4150,8.9400,.03],47:[45.0526,9.6930,.02],48:[41.8986,12.4769,.04],49:[44.8015,10.3279,.025],50:[43.0707,12.6150,.015],
 51:[45.4064,11.8768,.025],52:[44.0550,12.5600,.025],53:[40.8560,14.2600,.03],54:[45.0703,7.6869,.03],55:[45.4375,12.3358,.022],
 56:[44.3845,7.5427,.022],57:[45.4642,9.1900,.035],58:[37.5100,15.0700,.025],59:[40.6263,14.3757,.018],60:[44.4150,8.9400,.03],
 4:[45.0,10.2,1.2],8:[45.68,9.80,.12],18:[40.20,18.23,.4],20:[44.0,9.6,1.1],29:[45.89,7.44,.06]};
/* casi su più città: posizione vera di ogni punto [lat, lng] (zone generiche, i locali sono inventati) */
const P={4:{s1:[45.5208,9.0830],s2:[45.5290,9.0420],s3:[45.4520,9.1760],s4:[44.4905,11.3490]},
 8:{s1:[45.6690,9.9610],s2:[45.6950,9.6730],s3:[45.6880,9.6480]},
 18:{s1:[40.0558,17.9750],s2:[40.3540,18.1700],s3:[40.2030,18.3010],s4:[40.1460,18.4880]},
 20:{s1:[43.5180,10.3250],s2:[44.4110,8.9330],s3:[43.5530,10.3100]},
 29:{s1:[45.9030,7.4600],s2:[45.9100,7.4500],s3:[45.8740,7.4230]}};
const T=EN?{tip:"Real map · OpenStreetMap",d3:"3D",flat:"2D"}:{tip:"Mappa reale · OpenStreetMap",d3:"3D",flat:"2D"};

let lib=null,failed=false;           // stato della libreria
let M=null;                          // {ep, el, map, ready, ll:{id:[lng,lat]}, marks:[], route}
function loadLib(){
 if(lib)return lib;
 lib=new Promise((ok,ko)=>{
  try{const c=document.createElement("canvas");if(!(c.getContext("webgl2")||c.getContext("webgl"))){ko("webgl");return;}}catch(e){ko("webgl");return;}
  const css=document.createElement("link");css.rel="stylesheet";css.href="vendor/maplibre-gl.css";document.head.appendChild(css);
  const s=document.createElement("script");s.src="vendor/maplibre-gl.js";s.onload=()=>window.maplibregl?ok(window.maplibregl):ko("lib");s.onerror=()=>ko("lib");document.head.appendChild(s);
 }).catch(e=>{failed=true;throw e;});
 return lib;
}
function spotsOf(E){return (E.spots||[]).filter(s=>!s.u||(typeof S!=="undefined"&&S.unl&&S.unl[s.u]));}
function toLL(c,s){const lat=c[0],sp=c[2],spLng=sp*1.54/Math.cos(lat*Math.PI/180);
 return [c[1]+(s.x/400-.5)*spLng, lat-(s.y/260-.5)*sp];}
function icon(s){return typeof MAPX!=="undefined"&&MAPX.icon?MAPX.icon(s):(s.icon||"📍");}
function isLocked(s){return s.lock&&typeof S!=="undefined"&&!(S.open&&S.open[s.lock]);}

/* percorso del giorno scelto: stessa logica della mappa disegnata (cronologia -> punti) */
function route(E){
 if(typeof MAPX==="undefined"||!MAPX.match)return [];
 const L=(E.lists&&E.lists.map)||[],g=[];
 L.forEach(it=>{if(it.lock&&!(typeof S!=="undefined"&&S.open[it.lock]))return;const k=it.g||"x";let d=g.find(x=>x.k===k);if(!d)g.push(d={k,it:[]});d.it.push(it);});
 const ds=g.map(d=>d.it.map(it=>MAPX.match(E,it)).filter(Boolean)).filter(a=>a.length);
 if(!ds.length)return [];
 const on=[...document.querySelectorAll(".mapdays button")].findIndex(b=>b.classList.contains("on"));
 return ds[Math.max(0,Math.min(on<0?0:on,ds.length-1))];
}

/* un punto finito in mare o nel lago viene spostato verso il centro finché tocca terra */
function dryLand(map,c){
 const ctr=[c[1],c[0]];
 for(const id in M.ll){
  if(M.fix&&M.fix[id])continue;
  let p=M.ll[id];
  for(let k=0;k<12;k++){
   const px=map.project(p);
   const f=map.queryRenderedFeatures([px.x,px.y]).some(x=>/water|ocean|sea|lake|river/i.test(x.layer.id+" "+(x.sourceLayer||"")));
   if(!f)break;
   p=[p[0]+(ctr[0]-p[0])*.18,p[1]+(ctr[1]-p[1])*.18];
  }
  M.ll[id]=p;
 }
}

function css(){
 if(document.getElementById("rmcss"))return;
 const st=document.createElement("style");st.id="rmcss";
 st.textContent=`.mapbox.rm-on .mapzoom{visibility:hidden}.mapbox.rm-on .mapctl{display:none}
.mapbox.rm-on{min-height:360px}
.rmap{position:absolute;inset:0;z-index:2;opacity:0;transition:opacity .35s}.mapbox.rm-on .rmap{opacity:1}
.rmap .maplibregl-ctrl-attrib{font-size:9px}
.rmpin{position:relative;border:0;background:none;padding:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;font-family:-apple-system,"SF Pro Text","Helvetica Neue",Arial,sans-serif}
.rmpin i{font-style:normal;width:34px;height:34px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:#ff3b30;box-shadow:0 2px 6px rgba(0,0,0,.35);border:2px solid #fff;display:flex;align-items:center;justify-content:center}
.rmpin i span{transform:rotate(45deg);font-size:15px;line-height:1}
.rmpin.lk i{background:#8e8e93}.rmpin.on i{background:#0a84ff;width:40px;height:40px}
.rmpin em{font-style:normal;margin-top:4px;font-size:11px;font-weight:600;color:#1d1d1f;background:rgba(255,255,255,.92);padding:2px 6px;border-radius:6px;white-space:nowrap;max-width:150px;overflow:hidden;text-overflow:ellipsis;box-shadow:0 1px 3px rgba(0,0,0,.2)}
.rmnum{width:20px;height:20px;border-radius:50%;background:#0a84ff;color:#fff;border:2px solid #fff;font:700 11px/16px -apple-system,Arial,sans-serif;text-align:center;box-shadow:0 1px 3px rgba(0,0,0,.3);pointer-events:none}
.rmtools{position:absolute;left:8px;bottom:8px;z-index:3;display:flex;gap:6px;align-items:center}
.rmtools button{border:0;border-radius:8px;background:rgba(255,255,255,.95);box-shadow:0 1px 4px rgba(0,0,0,.25);font:600 12px -apple-system,Arial,sans-serif;padding:6px 9px;color:#1d1d1f;cursor:pointer}
.rmtools small{font:10px -apple-system,Arial,sans-serif;color:#3a3a3c;background:rgba(255,255,255,.8);padding:2px 5px;border-radius:5px}`;
 document.head.appendChild(st);
}

function build(E,c,ml){
 const el=document.createElement("div");el.className="rmap";
 ["pointerdown","pointermove","pointerup","wheel","touchstart","touchmove","click"].forEach(t=>el.addEventListener(t,ev=>{if(t!=="click"||!ev.target.closest("[data-act]"))ev.stopPropagation();},{passive:true}));
 const m={ep:E.n,el,map:null,ready:false,ll:{},marks:[],nums:[],c,d3:true};
 const fix=P[E.n]||{};spotsOf(E).concat(E.spots||[]).forEach(s=>{if(!m.ll[s.id])m.ll[s.id]=fix[s.id]?[fix[s.id][1],fix[s.id][0]]:toLL(c,s);});m.fix=fix;
 const host=document.createElement("div");host.style.cssText="position:absolute;inset:0";el.appendChild(host);
 const tools=document.createElement("div");tools.className="rmtools";
 tools.innerHTML=`<button type="button" data-rm3d="1">${T.flat}</button><small>${T.tip}</small>`;el.appendChild(tools);
 tools.querySelector("button").addEventListener("click",ev=>{ev.stopPropagation();m.d3=!m.d3;ev.target.textContent=m.d3?T.flat:T.d3;
  m.map.easeTo({pitch:m.d3?55:0,bearing:m.d3?-17:0,duration:600});});
 let map;
 try{map=new ml.Map({container:host,style:STYLE,center:[c[1],c[0]],zoom:13.5,pitch:55,bearing:-17,attributionControl:{compact:true},
   dragRotate:true,pitchWithRotate:true,cooperativeGestures:false,fadeDuration:150});}
 catch(e){return null;}
 m.map=map;
 map.addControl(new ml.NavigationControl({showCompass:true,visualizePitch:true}),"top-right");
 const giveUp=setTimeout(()=>{if(!m.ready){m.dead=true;el.remove();}},12000);
 map.on("error",()=>{});
 map.once("load",()=>{
  clearTimeout(giveUp);
  try{ // edifici in 3D più visibili
   map.getStyle().layers.forEach(l=>{if(l.type==="fill-extrusion")try{map.setPaintProperty(l.id,"fill-extrusion-opacity",.85);}catch(e){}});
  }catch(e){}
  fit(m,E,false);
  map.once("idle",()=>{dryLand(map,c);m.ready=true;fit(m,E,false);paint(m,E);const box=el.closest(".mapbox");if(box)box.classList.add("rm-on");});
 });
 return m;
}
function fit(m,E,anim){
 const pts=spotsOf(E).map(s=>m.ll[s.id]).filter(Boolean);if(!pts.length)return;
 const ml=window.maplibregl;const b=new ml.LngLatBounds(pts[0],pts[0]);pts.forEach(p=>b.extend(p));
 m.map.fitBounds(b,{padding:{top:60,bottom:60,left:50,right:50},maxZoom:15.5,duration:anim?700:0,pitch:m.d3?55:0,bearing:m.d3?-17:0});
}
function paint(m,E){
 if(!m.ready)return;const ml=window.maplibregl,map=m.map;
 m.marks.forEach(x=>x.remove());m.nums.forEach(x=>x.remove());m.marks=[];m.nums=[];
 spotsOf(E).forEach(s=>{
  const b=document.createElement("button");b.type="button";
  const lk=isLocked(s);b.className="rmpin"+(lk?" lk":"")+(typeof S!=="undefined"&&S.spot===s.id?" on":"");
  b.dataset.act="spot";b.dataset.s=s.id;b.setAttribute("aria-label",s.title);
  b.innerHTML=`<i><span>${lk?"🔒":icon(s)}</span></i><em></em>`;b.querySelector("em").textContent=s.label||s.title;
  m.marks.push(new ml.Marker({element:b,anchor:"bottom",offset:[0,22]}).setLngLat(m.ll[s.id]).addTo(map));
 });
 const r=route(E).map(s=>m.ll[s.id]).filter(Boolean);
 const seq=[];r.forEach(p=>{const l=seq[seq.length-1];if(!l||l[0]!==p[0]||l[1]!==p[1])seq.push(p);});
 const data={type:"Feature",geometry:{type:"LineString",coordinates:seq.length>1?seq:[]}};
 if(map.getSource("rmroute"))map.getSource("rmroute").setData(data);
 else{map.addSource("rmroute",{type:"geojson",data});
  map.addLayer({id:"rmroute-c",type:"line",source:"rmroute",paint:{"line-color":"#ffffff","line-width":7,"line-opacity":.9},layout:{"line-cap":"round","line-join":"round"}});
  map.addLayer({id:"rmroute",type:"line",source:"rmroute",paint:{"line-color":"#0a84ff","line-width":4},layout:{"line-cap":"round","line-join":"round"}});}
 r.forEach((p,i)=>{const n=document.createElement("div");n.className="rmnum";n.textContent=i+1;
  m.nums.push(new ml.Marker({element:n,anchor:"center",offset:[18,-40]}).setLngLat(p).addTo(map));});
}

function after(){
 const box=document.querySelector(".mapbox");
 if(!box||typeof E==="undefined"||!E||failed)return;
 const c=C[E.n];if(!c)return;
 css();
 loadLib().then(ml=>{
  const box2=document.querySelector(".mapbox");if(!box2||!C[E.n])return;
  if(!M||M.ep!==E.n||M.dead){if(M&&M.map&&!M.dead)try{M.map.remove();}catch(e){} M=build(E,C[E.n],ml);if(!M)return;}
  if(M.el.parentNode!==box2)box2.appendChild(M.el);
  if(M.ready){box2.classList.add("rm-on");M.map.resize();paint(M,E);}
 }).catch(()=>{});
}
/* «mostra sulla mappa» dalla cronologia o dalla ricerca: vola sul punto */
document.addEventListener("click",e=>{
 const f=e.target.closest&&e.target.closest("[data-mfocus]");if(!f||!M||!M.ready)return;
 const id=f.dataset.mfocus;setTimeout(()=>{if(M.ll[id]){M.map.flyTo({center:M.ll[id],zoom:16,pitch:M.d3?60:0,duration:900});const box=document.querySelector(".mapbox");if(box)box.scrollIntoView({block:"nearest",behavior:"smooth"});}},120);
},true);
/* cambio del giorno del percorso: ridisegna */
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest("[data-mday]"))setTimeout(after,0);});
window.RMAP={after,cases:C};
})();
