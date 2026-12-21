/* Caso del giorno (disegno e codice di Muse, integrato e controllato da Claude).
   Stesso caso per tutti, scelto dalla data locale del giocatore. Serie di giorni consecutivi
   e risultato condivisibile senza spoiler. Non tocca i contenuti degli episodi. IT + EN. */
(function(){
const EN=document.documentElement.lang==="en";
const T=(it,en)=>EN?en:it;
const hash=s=>{let x=0;for(const c of String(s))x=(x*31+c.charCodeAt(0))|0;return Math.abs(x);};
const dayKey=d=>{d=d||new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");};
const shiftDay=(key,delta)=>{const[a,b,c]=key.split("-").map(Number);return dayKey(new Date(a,b-1,c+delta));};
function readyCases(){const out=[];for(let n=1;n<=80;n++)if(typeof EPISODES!=="undefined"&&EPISODES[n])out.push(n);return out;}
function dayNumber(key){const[a,b,c]=key.split("-").map(Number);return Math.floor(Date.UTC(a,b-1,c)/86400000);}
function cycleOrder(cycle,cases){
  const arr=cases.slice();let seed=hash("thg-daily-cycle-"+cycle);
  const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff;};
  for(let i=arr.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]];}
  if(typeof catOf==="function"){
    for(let i=1;i<arr.length;i++){
      if(catOf(arr[i]).id!==catOf(arr[i-1]).id)continue;
      const j=arr.findIndex((m,k)=>k>i&&catOf(m).id!==catOf(arr[i-1]).id&&(i+1>=arr.length||catOf(m).id!==catOf(arr[i+1]).id));
      if(j>i)[arr[i],arr[j]]=[arr[j],arr[i]];
    }
  }
  return arr;
}
function pickFor(key){
  const cases=readyCases();if(!cases.length)return 0;
  const dn=dayNumber(key),len=cases.length,cycle=Math.floor(dn/len),pos=((dn%len)+len)%len;
  const order=cycleOrder(cycle,cases);
  if(pos===0&&len>1){const prev=cycleOrder(cycle-1,cases)[len-1];if(order[0]===prev)[order[0],order[1]]=[order[1],order[0]];}
  return order[pos];
}
function state(){if(typeof SAVE==="undefined")return{last:null,streak:0,best:0};
  if(!SAVE.daily||typeof SAVE.daily!=="object")SAVE.daily={last:null,streak:0,best:0};return SAVE.daily;}
function today(){return pickFor(dayKey());}
function doneToday(){return state().last===dayKey();}
function streakAlive(){const s=state();return s.last===dayKey()||s.last===shiftDay(dayKey(),-1)?s.streak:0;}
const days=n=>n+" "+(n===1?T("giorno","day"):T("giorni","days"));
function complete(n,qlog,secs){
  if(n!==today())return null;
  const s=state(),key=dayKey();
  if(s.last!==key){s.streak=s.last===shiftDay(key,-1)?(s.streak||0)+1:1;s.last=key;s.best=Math.max(s.best||0,s.streak);}
  s.result={date:key,n,qlog:(qlog||[]).slice(),secs:Math.round(secs||0),streak:s.streak};
  if(typeof store==="function")store();
  return s.result;
}
function shareText(r){
  r=r||state().result;if(!r)return "";
  const grid=(r.qlog||[]).map(x=>x==="g"?"🟩":x==="y"?"🟨":"⬛").join("");
  const t=r.secs?Math.floor(r.secs/60)+":"+String(r.secs%60).padStart(2,"0"):"";
  const [y,m,d]=r.date.split("-");
  return "Detective on Duty · "+T("Caso del giorno ","Daily case ")+(EN?m+"/"+d:d+"/"+m)+"\n"+grid+"\n"+(t?"⏱ "+t+" · ":"")+"🔥 "+T("serie di ","streak: ")+days(r.streak)+"\npin-hook-games.github.io/the-hidden-game"+(EN?"/en/":"");
}
async function share(){
  const text=shareText();if(!text)return false;
  try{if(navigator.share){await navigator.share({text});return true;}}catch(e){if(e&&e.name==="AbortError")return false;}
  try{await navigator.clipboard.writeText(text);return true;}catch(e){return false;}
}
function card(){
  const n=today();if(!n)return "";
  const s=typeof SEASON!=="undefined"?SEASON[n-1]:null;
  const streak=streakAlive(),done=doneToday();
  return `<button type="button" class="ep open daily" data-act="play" data-n="${n}"><span class="n">📅</span><span><b>${T("Caso del giorno","Daily case")}${s?" · "+s[0]:""}</b><small>${done?T("Chiuso oggi · tocca per rigiocarlo","Solved today · tap to replay"):(s&&s[1]?s[1]+" · ":"")+T("uguale per tutti, cambia a mezzanotte","same for everyone, changes at midnight")}${streak?" · 🔥 "+T("serie di ","streak: ")+days(streak):""}</small></span><span class="st">${done?T("✓ Fatto","✓ Done"):T("Gioca","Play")}</span></button>`;
}
/* riquadro nel verdetto finale */
function verdictBox(r){if(!r)return "";
  const grid=(r.qlog||[]).map(x=>x==="g"?"🟩":x==="y"?"🟨":"⬛").join("");
  return `<div class="dailybox"><b>📅 ${T("Caso del giorno","Daily case")} · 🔥 ${T("serie di ","streak: ")}${days(r.streak)}</b><div class="dgrid">${grid}</div><button type="button" class="btn solid" data-act="shareDaily">${T("Condividi risultato","Share result")}</button></div>`;}
const st=document.createElement("style");st.textContent=`.ep.daily{border:2px solid #ff9f0a;background:linear-gradient(90deg,rgba(255,159,10,.22),rgba(255,255,255,.06));color:#fff}.ep.daily b{color:#fff}.ep.daily small{color:rgba(255,255,255,.78)}.ep.daily .st{color:#ffb340}.ep.tutbtn,.ep.tutbtn b{color:#fff}.ep.tutbtn small{color:rgba(255,255,255,.75)}.ep.daily .n{font-size:22px}.dailybox{margin:12px 0;padding:12px;border:1px dashed currentColor;border-radius:10px;text-align:center}.dailybox .dgrid{font-size:22px;letter-spacing:2px;margin:8px 0}`;document.head.appendChild(st);
window.DAILY={today,card,complete,share,shareText,doneToday,streakAlive,dayKey,pickFor,verdictBox};
})();
