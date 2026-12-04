/* Adattatore per i portali di giochi (per ora CrazyGames, SDK HTML5 v3).
   Entra solo nel pacchetto generato da tools/build_crazygames.py: sul sito normale window.PORTAL non esiste
   e il motore non cambia comportamento.
   - start/stop: eventi gameplayStart/gameplayStop (inizio caso, ritorno al menu, fine caso)
   - midgame: annuncio a schermo intero quando un caso si chiude (risolto o tempo scaduto), prima del verdetto.
     Interfaccia bloccata finché l'annuncio non finisce; se non c'è annuncio il gioco prosegue subito.
   - muted: audio e voci spenti solo mentre l'annuncio è davvero in onda. */
(function(){
  const P={sdk:null,muted:false,busy:false,playing:false,
    call(fn){try{fn();}catch(e){}},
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
      safety=setTimeout(end,120000);
      try{
        P.sdk.ad.requestAd("midgame",{
          adStarted:()=>{P.muted=true;P.call(()=>window.speechSynthesis&&window.speechSynthesis.cancel());},
          adFinished:end,
          adError:end
        });
      }catch(e){end();}
    }
  };
  window.PORTAL=P;
})();
