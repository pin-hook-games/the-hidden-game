/* Adattatore per i portali di giochi (per ora CrazyGames, SDK HTML5 v3).
   Entra solo nel pacchetto generato da tools/build_crazygames.py: sul sito normale window.PORTAL non esiste
   e il motore non cambia comportamento.
   - start/stop: eventi gameplayStart/gameplayStop (inizio caso, ritorno al menu, fine caso)
   - midgame: annuncio a schermo intero quando un caso si chiude (risolto o tempo scaduto), prima del verdetto.
     Interfaccia bloccata finché l'annuncio non finisce; se non c'è annuncio il gioco prosegue subito.
   - muted: audio e voci spenti solo mentre l'annuncio è davvero in onda. */
(function(){
  const P={sdk:null,muted:false,busy:false,playing:false,debug:false,
    call(fn){try{fn();}catch(e){}},
    /* riga di diagnosi: solo nello strumento QA di CrazyGames o con ?debug nell'indirizzo */
    note(msg){
      if(!P.debug)return;
      let d=document.getElementById("cgdbg");
      if(!d){d=document.createElement("div");d.id="cgdbg";d.style.cssText="position:fixed;left:6px;bottom:6px;z-index:100000;max-width:70vw;background:rgba(0,0,0,.75);color:#7fff9f;font:11px/1.3 monospace;padding:4px 7px;border-radius:5px;pointer-events:none;white-space:pre-wrap";document.body.appendChild(d);}
      const t=new Date().toTimeString().slice(0,8);
      P.log=(P.log||[]).concat(t+" "+msg).slice(-5);d.textContent=P.log.join("\n");
    },
    start(){if(P.sdk&&!P.playing&&!P.busy){P.playing=true;P.call(()=>P.sdk.game.gameplayStart());}},
    stop(){if(P.sdk&&P.playing){P.playing=false;P.call(()=>P.sdk.game.gameplayStop());}},
    midgame(done){
      P.stop();
      if(!P.sdk||P.busy){done();return;}
      P.busy=true;
      const shield=document.createElement("div");
      shield.style.cssText="position:fixed;inset:0;z-index:99999;background:rgba(8,12,20,.6)";
      document.body.appendChild(shield);
      let ended=false,safety=0;
      const end=()=>{if(ended)return;ended=true;clearTimeout(safety);P.muted=false;P.busy=false;shield.remove();done();};
      safety=setTimeout(()=>{P.note("ad: no answer after 120s");end();},120000);
      P.note("ad: midgame requested");
      try{
        P.sdk.ad.requestAd("midgame",{
          adStarted:()=>{P.note("ad: started");P.muted=true;P.call(()=>window.speechSynthesis&&window.speechSynthesis.cancel());},
          adFinished:()=>{P.note("ad: finished");end();},
          adError:(err,data)=>{let m="";try{m=typeof err==="string"?err:JSON.stringify(err&&(err.code||err.message)?{code:err.code,message:err.message}:err);}catch(x){m=String(err);}P.note("ad: error "+m+why(err&&err.code));end();}
        });
      }catch(e){P.note("ad: exception "+e);end();}
    },
    /* Suggerimento: video con ricompensa (facoltativo) oppure attesa gratuita. Le due scelte hanno lo stesso aspetto. */
    hint(give){
      if(P.busy)return;
      const W=30;
      const box=document.createElement("div");
      box.style.cssText="position:fixed;inset:0;z-index:99998;background:rgba(8,12,20,.72);display:flex;align-items:center;justify-content:center;padding:16px";
      box.innerHTML='<div style="background:#f4efe6;color:#14213a;border-radius:16px;max-width:360px;width:100%;padding:20px 18px;font-family:var(--body,system-ui);box-shadow:0 10px 40px #0008;position:relative">'+
        '<button type="button" data-x aria-label="Close" style="position:absolute;top:8px;right:10px;border:0;background:none;font-size:22px;color:#14213a;cursor:pointer">×</button>'+
        '<h3 style="margin:0 0 6px;font-family:var(--display,system-ui);font-size:21px">Need a hint?</h3>'+
        '<p data-msg style="margin:0 0 14px;font-size:14px;line-height:1.4">Both options are free. Pick the one you prefer.</p>'+
        '<div style="display:flex;flex-direction:column;gap:10px">'+
        '<button type="button" data-ad style="font:600 15px/1.2 var(--body,system-ui);padding:13px;border-radius:12px;border:0;background:#14213a;color:#fff;cursor:pointer;text-align:center">🎬 Watch a short video: hint now</button>'+
        '<button type="button" data-wait style="font:600 15px/1.2 var(--body,system-ui);padding:13px;border-radius:12px;border:0;background:#14213a;color:#fff;cursor:pointer;text-align:center">⏳ Wait '+W+' seconds: free hint</button>'+
        '</div></div>';
      document.body.appendChild(box);
      const $=q=>box.querySelector(q),msg=$("[data-msg]"),bAd=$("[data-ad]"),bWait=$("[data-wait]");
      let timer=0,closed=false;
      const close=()=>{if(closed)return;closed=true;clearInterval(timer);box.remove();};
      const reward=()=>{close();give();};
      $("[data-x]").onclick=close;
      box.addEventListener("click",e=>{if(e.target===box)close();});
      bWait.onclick=()=>{
        bAd.disabled=bWait.disabled=true;bAd.style.opacity=".5";let left=W;
        bWait.textContent="⏳ Hint in "+left+" s";
        timer=setInterval(()=>{left--;if(left<=0){reward();}else bWait.textContent="⏳ Hint in "+left+" s";},1000);
        P.note("hint: waiting "+W+"s");
      };
      bAd.onclick=()=>{
        bAd.disabled=bWait.disabled=true;P.busy=true;const wasPlaying=P.playing;P.stop();
        const done=ok=>{P.busy=false;P.muted=false;if(wasPlaying)P.start();
          if(ok){reward();return;}
          bAd.disabled=bWait.disabled=false;bAd.style.opacity=".5";bAd.disabled=true;
          msg.textContent="No video is available right now. Try again later, or wait "+W+" seconds for a free hint.";};
        P.note("ad: rewarded requested");
        try{P.sdk.ad.requestAd("rewarded",{
          adStarted:()=>{P.note("ad: rewarded started");P.muted=true;P.call(()=>window.speechSynthesis&&window.speechSynthesis.cancel());},
          adFinished:()=>{P.note("ad: rewarded finished");done(true);},
          adError:(err)=>{let m="";try{m=JSON.stringify(err&&(err.code||err.message)?{code:err.code,message:err.message}:err);}catch(x){m=String(err);}P.note("ad: rewarded error "+m+why(err&&err.code));done(false);}
        });}catch(e){P.note("ad: exception "+e);done(false);}
      };
    }
  };
  /* registro delle pubblicità sempre a portata: tocca 5 volte di fila il titolo del gioco per mostrarlo o nasconderlo */
  let taps=0,tapT=0;
  document.addEventListener("click",e=>{
    if(!e.target.closest||!e.target.closest("#brand"))return;
    const now=Date.now();taps=now-tapT<700?taps+1:1;tapT=now;
    if(taps>=5){taps=0;P.debug=!P.debug;const d=document.getElementById("cgdbg");if(d)d.style.display=P.debug?"":"none";
      if(P.debug){const s=P.sdk;P.note("log on | sdk: "+(s?("env="+s.environment):"NOT READY")+" | playing="+P.playing);}}
  },true);
  const why=c=>c==="unfilled"?" (no ad to show now: CrazyGames allows at most one midgame every 3 minutes, and none right after a rewarded video)":"";
  P.why=why;
  window.PORTAL=P;
})();
