/* Taccuino ed esame finale (casi 1-80; il tutorial resta guidato a domande).
   - Durante il caso la scheda «Indagine» è un taccuino: le domande base fanno da traccia, ognuna con lo spazio
     per i propri appunti. Nessuna penalità. Si vedono le domande già risolte più le prossime 3 aperte.
   - Quando l'appunto contiene l'informazione giusta, la voce si segna come verificata e si sbloccano
     le scoperte di sempre (messaggi recuperati, chiamate, ecc.).
   - «Chiudi l'indagine» apre l'esame: da 5 domande (caso 1 di ogni categoria) a 10 (caso 20), le domande chiave
     finali del caso, a cui si risponde consultando il taccuino. Le stelle dipendono dalle risposte e dai suggerimenti.
   Si appoggia alle funzioni globali di engine.js e le sostituisce (renderSide, answer, hint, play). */
(function(){
if(typeof renderSide!=="function"||typeof EPISODES==="undefined")return;
const EN=(document.documentElement.lang||"").slice(0,2)==="en";
const L=EN?{
 tab:(a,b)=>`Notebook ${a}/${b}`,head:"Investigation notebook",
 intro:"Write what you find. When a note holds the right information it is marked as verified and may unlock new material on the phone. No penalties for wrong notes.",
 ph:"Your notes…",save:"Note it",hint:"Hint",hintUsed:"Hint used",ok:"Verified",nope:"Not confirmed yet: keep digging.",
 more:n=>`${n} more ${n===1?"lead":"leads"} will appear as you go on.`,
 close:"Close the investigation",closeSub:n=>`Final exam: ${n} questions. You can check your notebook while you answer.`,
 sure:(a,b)=>`You have verified ${a} of ${b} leads. Start the final exam now?`,yes:"Start the exam",no:"Keep investigating",
 exam:(i,n)=>`Final exam · question ${i} of ${n}`,ans:"Your answer",next:"Next",last:"Hand in",
 nbTitle:"Your notebook",nbEmpty:"You didn't write anything.",
 resT:"Exam result",res:(a,b)=>`${a} correct answers out of ${b}.`,fail:"Not enough to close the case. The client wants more certainty.",
 retry:"Retake the exam (costs 2 minutes)",back:"Back to the notebook",right:"Correct",wrong:"Wrong · answer:",
 found:"Discoveries",empty:"Nothing yet. Verified notes and discoveries end up here.",news:"Discovery",toastNew:"New material on the phone.",
 tipCost:"A hint costs one minute.",vrf:"verified",meta:(w,h)=>`Wrong exam answers: ${w} · Hints: ${h}`
}:{
 tab:(a,b)=>`Taccuino ${a}/${b}`,head:"Taccuino dell'indagine",
 intro:"Scrivi quello che trovi. Quando un appunto contiene l'informazione giusta viene segnato come verificato e può sbloccare nuovo materiale sul telefono. Nessuna penalità per gli appunti sbagliati.",
 ph:"I tuoi appunti…",save:"Annota",hint:"Suggerimento",hintUsed:"Suggerimento usato",ok:"Verificato",nope:"Non ancora confermato: continua a cercare.",
 more:n=>`Altre ${n} ${n===1?"pista comparirà":"piste compariranno"} andando avanti.`,
 close:"Chiudi l'indagine",closeSub:n=>`Esame finale: ${n} domande. Mentre rispondi puoi consultare il taccuino.`,
 sure:(a,b)=>`Hai verificato ${a} piste su ${b}. Vuoi iniziare adesso l'esame finale?`,yes:"Inizia l'esame",no:"Continua a indagare",
 exam:(i,n)=>`Esame finale · domanda ${i} di ${n}`,ans:"La tua risposta",next:"Avanti",last:"Consegna",
 nbTitle:"Il tuo taccuino",nbEmpty:"Non hai scritto niente.",
 resT:"Esito dell'esame",res:(a,b)=>`${a} risposte giuste su ${b}.`,fail:"Non basta per chiudere il caso: il cliente vuole più certezze.",
 retry:"Rifai l'esame (costa 2 minuti)",back:"Torna al taccuino",right:"Giusta",wrong:"Sbagliata · risposta:",
 found:"Scoperte",empty:"Ancora niente. Qui finiscono gli appunti verificati e le scoperte.",news:"Scoperta",toastNew:"Nuovo materiale sul telefono.",
 tipCost:"Un suggerimento costa un minuto.",vrf:"verificato",meta:(w,h)=>`Risposte sbagliate all'esame: ${w} · Suggerimenti: ${h}`
};
const WIN=3;
const on=()=>typeof E!=="undefined"&&E&&E.n>=1&&E.n<=80&&E.qs&&E.qs.length;
["nb","sol","tips","exam","nbmsg"].forEach(k=>{if(!KEEP.includes(k))KEEP.push(k);});
function st(){S.nb=S.nb||{};S.sol=S.sol||{};S.tips=S.tips||{};return S;}
const solved=()=>Object.keys(st().sol).length;
function examSize(){const tot=E.qs.length;return Math.min(tot,5+Math.round((numIn(E.n)-1)*5/19));}
function examList(){const n=examSize(),tot=E.qs.length;return Array.from({length:n},(_,k)=>tot-n+k);}
function check(q,v){
 const n=norm(v);
 if(q.o)return v===q.a;
 if(q.all&&q.all.every(t=>n.includes(t))&&n.length<=Math.max(40,v.length))return true;  // negli appunti si può scrivere di più
 if(q.any&&q.any.some(t=>n.includes(t)))return true;
 if(Array.isArray(q.a)&&q.a.some(x=>n===norm(x)||n.includes(norm(x))&&norm(x).length>=3))return true;
 return false;
}
function checkStrict(q,v){ // all'esame: stessa regola del gioco classico
 const n=norm(v);
 return q.o?v===q.a:((q.all&&q.all.every(t=>n.includes(t))&&n.length<=40)||(q.any&&q.any.some(t=>n.includes(t))&&n.length<=30)||(Array.isArray(q.a)&&q.a.some(x=>norm(x)===n)));
}
function visible(){
 const out=[];let open=0;
 E.qs.forEach((q,i)=>{if(S.sol[i])out.push(i);else if(open<WIN){out.push(i);open++;}});
 return out;
}
function field(q,i,val,id){
 if(q.o)return `<select id="${id}" data-nbi="${i}" aria-label="${L.ans}"><option value="">—</option>${q.o.map(o=>`<option value="${o[0]}"${val===o[0]?" selected":""}>${o[1]}</option>`).join("")}</select>`;
 return `<textarea id="${id}" data-nbi="${i}" rows="2" maxlength="300" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${L.ph}" aria-label="${L.ph}">${esc(val||"")}</textarea>`;
}
function css(){
 if(document.getElementById("nbcss"))return;
 const s=document.createElement("style");s.id="nbcss";
 s.textContent=`.nb{display:flex;flex-direction:column;gap:12px}
.nb .nbi{border-top:1px dashed var(--line);padding-top:10px;display:flex;flex-direction:column;gap:7px}
.nb .nbi:first-of-type{border-top:0;padding-top:0}
.nb .nbq{font-weight:700;font-size:15px;line-height:1.3;margin:0}
.nb .nbq small{display:inline-block;font-family:var(--mono);font-size:10.5px;letter-spacing:.06em;color:var(--ink-soft);margin-right:6px}
.nb .nbi.done .nbq{color:var(--ink-soft)}
.nb textarea{width:100%;padding:10px;border:1px solid var(--line);border-radius:8px;background:#fffdf5;color:var(--ink);font:inherit;font-size:15px;resize:vertical;background-image:repeating-linear-gradient(transparent 0 23px,#e9e1c9 23px 24px);line-height:24px}
.nb .nbi.done textarea,.nb .nbi.done select{border-color:#3a9a5b}
.nb .row2{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.nb .row2 .btn{padding:8px 12px;font-size:14px}
.nb .ok{color:#2e8b4f;font-weight:700;font-size:13px}
.nb .msg{font-size:13px;color:var(--ink-soft)}
.nb .tip{font-size:13.5px;color:var(--me)}
.nb .more{font-size:13px;color:var(--ink-soft);font-style:italic}
.nb .closeb{margin-top:6px;border-top:2px solid var(--ink);padding-top:12px;display:flex;flex-direction:column;gap:6px}
.nb .closeb small{font-size:12.5px;color:var(--ink-soft)}
.exr li{border-left-color:#3a9a5b}.exr li.no{border-left-color:var(--heart)}
.nbsure{background:var(--paper);border:1px solid var(--line);border-radius:8px;padding:10px;display:flex;flex-direction:column;gap:8px}`;
 document.head.appendChild(s);
}

/* ---------- taccuino ---------- */
function renderNotebook(){
 const tot=E.qs.length,vis=visible(),hidden=tot-vis.length;
 $("tCase").textContent=L.tab(solved(),tot);
 $("prog").style.width=(solved()/tot*100)+"%";
 const items=vis.map(i=>{const q=E.qs[i],done=!!S.sol[i],val=S.nb[i]||"";
  const msg=S.nbmsg===i?`<span class="msg">${L.nope}</span>`:"";
  return `<div class="nbi${done?" done":""}"><p class="nbq"><small>${String(i+1).padStart(2,"0")}</small>${q.q}</p>${field(q,i,val,"nb"+i)}
   <div class="row2">${done?`<span class="ok">✓ ${L.ok}: ${esc(q.show)}</span>`:`<button type="button" class="btn red" data-nb="save" data-i="${i}">${L.save}</button><button type="button" class="btn" data-nb="hint" data-i="${i}" ${S.tips[i]?"disabled":""}>${S.tips[i]?L.hintUsed:L.hint}</button>${msg}`}</div>
   ${S.tips[i]&&!done?`<div class="tip">${q.hint}</div>`:""}</div>`;}).join("");
 const lk=typeof REAL!=="undefined"?`<div class="lkcode">📱 ${EN?"Phone code":"Codice del telefono"}: <b>${REAL.code()}</b></div>`:"";
 const news=S.news?`<div class="news"><b>${L.news}</b>${esc(S.news)}</div>`:"";
 const sure=S.exam==="ask"?`<div class="nbsure"><span>${L.sure(solved(),tot)}</span><div class="row2"><button type="button" class="btn red" data-nb="go">${L.yes}</button><button type="button" class="btn" data-nb="stay">${L.no}</button></div></div>`
  :`<button type="button" class="btn solid" data-nb="close">${L.close}</button>`;
 $("qbox").innerHTML=`${lk}${news}<div class="qn">${L.head}</div><p class="msg" style="margin:0;font-size:13px">${L.intro}</p>
  <div class="nb">${items}${hidden>0?`<p class="more">${L.more(hidden)}</p>`:""}
  <div class="closeb">${sure}<small>${L.closeSub(examSize())} ${L.tipCost}</small></div></div>`;
 const got=E.qs.map((q,i)=>S.sol[i]?`<li><b>${i+1}. ${q.show}</b>${q.news||""}</li>`:"").filter(Boolean).reverse();
 $("log").innerHTML=got.length?got.join(""):`<li class="empty">${L.empty}</li>`;
}
function saveNote(i,silentFail){
 const el=$("nb"+i);if(!el)return;const v=el.value;S.nb[i]=v;
 if(!String(v).trim()){persist();return;}
 startTimer();
 const q=E.qs[i];
 if(!S.sol[i]&&check(q,v)){
  S.sol[i]=1;S.nbmsg=null;S.news=q.news||"";S.qi=solved();
  if(q.unlock){S.unl[q.unlock]=true;toast(L.toastNew);buzz(60);render(true);}else buzz(30);
  persist();renderNotebook();setTimeout(fireEvents,2200);return;
 }
 if(!silentFail){S.nbmsg=i;}
 persist();renderNotebook();
}
function noteHint(i){
 if(S.tips[i])return;
 const give=()=>{S.tips[i]=1;S.hints++;
  if(E.timer&&S.running){S.left=Math.max(0,S.left-60);renderTimer();if(S.left<=0){timeUp();return;}}
  persist();renderNotebook();};
 if(window.PORTAL&&PORTAL.sdk){PORTAL.hint(give);return;}
 give();
}

/* ---------- esame ---------- */
function renderExam(){
 const X=S.exam,list=X.list,k=X.i,i=list[k],q=E.qs[i],tot=list.length;
 $("tCase").textContent=L.exam(k+1,tot).split("·")[0].trim()+` ${k+1}/${tot}`;
 $("prog").style.width=(k/tot*100)+"%";
 const f=q.o?`<select id="ans" aria-label="${L.ans}"><option value="">—</option>${q.o.map(o=>`<option value="${o[0]}">${o[1]}</option>`).join("")}</select>`
  :`<input id="ans" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="60" placeholder="${L.ans}" aria-label="${L.ans}">`;
 $("qbox").innerHTML=`<div class="qn">${L.exam(k+1,tot)}</div><p class="qt">${q.q}</p>${f}
  <div class="acts"><button type="button" class="btn red" data-act="answer">${k+1<tot?L.next:L.last}</button></div>`;
 // il taccuino resta consultabile qui sotto
 const notes=E.qs.map((x,j)=>{const t=(S.nb[j]||"").trim();if(!t&&!S.sol[j])return "";return `<li><b>${j+1}. ${esc(x.q.replace(/<[^>]+>/g,"").slice(0,90))}${x.q.length>90?"…":""}</b>${esc(t)||"—"}${S.sol[j]?` <i>(${L.vrf})</i>`:""}</li>`;}).filter(Boolean);
 $("log").innerHTML=notes.length?notes.join(""):`<li class="empty">${L.nbEmpty}</li>`;
 const h3=$("log").previousElementSibling;if(h3&&h3.tagName==="H3")h3.textContent=L.nbTitle;
 setTimeout(()=>{const a=$("ans");if(a&&a.focus&&!("ontouchstart" in window))a.focus();},50);
}
function examAnswer(){
 const X=S.exam,el=$("ans");if(!el)return;const v=el.value;if(!String(v).trim())return;
 startTimer();
 const i=X.list[X.i];X.ans[i]=v;X.i++;
 if(X.i<X.list.length){persist();renderExam();return;}
 const right=X.list.filter(j=>checkStrict(E.qs[j],X.ans[j])).length,tot=X.list.length,wrong=tot-right;
 S.wrong=(S.wrong||0)+wrong;
 if(right*2<tot){X.failed=true;X.right=right;persist();renderResult();return;}
 S.exam=null;S.qi=E.qs.length;
 const h3=$("log").previousElementSibling;if(h3&&h3.tagName==="H3")h3.textContent=L.found;
 // stelle: 0 errori 3, 1-2 errori 2, poi 1; ogni 3 suggerimenti una stella in meno
 const stars=Math.max(1,(wrong===0?3:wrong<=2?2:1)-Math.floor(S.hints/3));
 closeCase(stars,right,tot,X);
}
function renderResult(){
 const X=S.exam;
 $("qbox").innerHTML=`<div class="qn">${L.resT}</div><p class="qt">${L.res(X.right,X.list.length)}</p><p>${L.fail}</p>
  <div class="acts"><button type="button" class="btn red" data-nb="retake">${L.retry}</button><button type="button" class="btn" data-nb="back">${L.back}</button></div>`;
}
function closeCase(stars,right,tot,X){
 saveBest(E.n,stars);DONE.add(E.n);S.running=false;S.done=true;dropCur();
 /* caso del giorno (daily.js): una casella per domanda d'esame. Verde giusta, gialla giusta con suggerimento, nera sbagliata */
 const qlog=X.list.map(j=>checkStrict(E.qs[j],X.ans[j])?(S.tips&&S.tips[j]?"y":"g"):"x");
 const daily=window.DAILY&&DAILY.complete(E.n,qlog,E.timer?E.timer-Math.max(0,S.left):(S.el||0));
 const rev=X.list.map(j=>{const ok=checkStrict(E.qs[j],X.ans[j]);return `<li class="${ok?"":"no"}"><b>${j+1}. ${E.qs[j].q.replace(/<[^>]+>/g,"")}</b>${ok?"✓ "+L.right:"✗ "+L.wrong+" "+E.qs[j].show}</li>`;}).join("");
 $("log").innerHTML=rev;$("log").classList.add("exr");
 $("qbox").innerHTML=`<div class="qn">${L.resT}</div><p class="qt">${L.res(right,tot)}</p>`;
 const nx=EPISODES[E.n+1]&&numIn(E.n)<20?`<button type="button" class="btn red" data-act="play" data-n="${E.n+1}">${EN?"Next case":"Incarico successivo"}: ${SEASON[E.n][0]}</button>`:"";
 $("card").innerHTML=`<div class="stamp">${EN?"Case no.":"Incarico n."} ${nn(E.n)} · ${EN?"closed":"chiuso"}</div><h2>${E.win.title}</h2><div class="stars" aria-label="${stars}/3">${"★".repeat(stars)}${"☆".repeat(3-stars)}</div>
  <p><b>${L.res(right,tot)}</b></p><ol>${E.win.steps.map(s=>`<li>${s}</li>`).join("")}</ol><p>${E.win.end}</p>
  <p class="meta">${L.meta(tot-right,S.hints)}${E.timer?` · ${EN?"Time left":"Tempo rimasto"}: ${fmt(S.left)}`:""}</p>
  ${daily&&DAILY.verdictBox?DAILY.verdictBox(daily):""}<div class="acts">${nx}<button type="button" class="btn solid" data-act="doneMenu">${EN?"Back to cases":"Torna agli incarichi"}</button></div>`;
 (window.PORTAL?PORTAL.midgame:(f=>f()))(()=>$("verdict").classList.add("on"));
}

/* ---------- sostituzione delle funzioni del motore ---------- */
const _renderSide=renderSide,_answer=answer,_hint=hint,_play=play;
window.renderSide=function(){
 if(!on())return _renderSide();
 css();st();$("log").classList.remove("exr");
 if(S.done)return _renderSide();
 if(S.exam&&typeof S.exam==="object"){if(S.exam.failed)return renderResult();return renderExam();}
 const h3=$("log").previousElementSibling;if(h3&&h3.tagName==="H3")h3.textContent=L.found;
 renderNotebook();
};
window.answer=function(){if(!on())return _answer();st();if(S.exam&&typeof S.exam==="object")return examAnswer();};
window.hint=function(){if(!on())return _hint();};
window.play=function(n,restart){
 _play(n,restart);
 if(on()){st();S.qi=solved();
  if(E.timer)$("fTime").textContent=EN?`You have ${Math.round(E.timer/60)} minutes before you have to give it back. The clock starts as soon as you touch the phone. Write your notes in the notebook, then close the investigation with the final exam (${examSize()} questions). Each hint costs one minute.`:`Hai ${Math.round(E.timer/60)} minuti prima di doverlo restituire. Il tempo parte appena tocchi il telefono. Scrivi i tuoi appunti nel taccuino, poi chiudi l'indagine con l'esame finale (${examSize()} domande). Ogni suggerimento costa un minuto.`;if(S.exam&&typeof S.exam==="object"&&!(S.exam.list&&S.exam.list.length))S.exam=null;renderSide();}
};
document.addEventListener("click",e=>{
 const b=e.target.closest&&e.target.closest("[data-nb]");if(!b||!on())return;
 const a=b.dataset.nb,i=+b.dataset.i;st();
 if(a==="save")saveNote(i);
 else if(a==="hint")noteHint(i);
 else if(a==="close"){S.exam="ask";renderNotebook();}
 else if(a==="stay"){S.exam=null;renderNotebook();}
 else if(a==="go"){startTimer();S.exam={list:examList(),i:0,ans:{}};persist();renderExam();$("pCase")&&$("pCase").scrollIntoView&&$("qbox").scrollIntoView({block:"start",behavior:"smooth"});}
 else if(a==="retake"){if(E.timer&&S.running){S.left=Math.max(0,S.left-120);renderTimer();if(S.left<=0){timeUp();return;}}S.exam={list:examList(),i:0,ans:{}};persist();renderExam();}
 else if(a==="back"){S.exam=null;persist();renderNotebook();}
});
/* appunti salvati mentre si scrive (senza segnalare errori); Invio nei campi a riga singola non serve */
document.addEventListener("change",e=>{const t=e.target;if(!t||!t.dataset||t.dataset.nbi===undefined||!on())return;st();S.nb[+t.dataset.nbi]=t.value;if(t.tagName==="SELECT")saveNote(+t.dataset.nbi);else{persist();}});
document.addEventListener("input",e=>{const t=e.target;if(!t||!t.dataset||t.dataset.nbi===undefined||!on())return;st();S.nb[+t.dataset.nbi]=t.value;});
window.NOTEBOOK={examSize:()=>on()?examSize():0};
})();
