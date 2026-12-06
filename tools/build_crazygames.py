#!/usr/bin/env python3
"""Pacchetto per CrazyGames (versione inglese) in dist/crazygames/ + dist/the-hidden-game-crazygames.zip.

- parte da en/index.html, senza service worker, manifest, cambio lingua e Google Fonts (font inclusi)
- carica l'SDK CrazyGames v3, lo inizializza e solo dopo carica gli script del gioco
- i salvataggi passano dal modulo Data dell'SDK (sincronizzati sull'account CrazyGames), altrimenti localStorage
- portal.js collega gameplayStart/Stop e l'annuncio tra un caso e l'altro
"""
import json, os, re, shutil, zipfile
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
OUT = os.path.join(R, 'dist', 'crazygames')
ZIP = os.path.join(R, 'dist', 'the-hidden-game-crazygames.zip')

shutil.rmtree(OUT, ignore_errors=True)
os.makedirs(OUT)
html = open(os.path.join(R, 'en', 'index.html'), encoding='utf-8').read()

def cut(pattern, flags=re.S, must=True):
    global html
    new, n = re.subn(pattern, '', html, flags=flags)
    if must and not n: raise SystemExit('pattern not found: ' + pattern)
    html = new

cut(r'<base href="\.\./">\n?')
cut(r'<link rel="manifest"[^>]*>\n?')
cut(r'<link rel="apple-touch-icon"[^>]*>\n?')
cut(r'<link rel="preconnect" href="https://fonts\.googleapis\.com">\n?')
cut(r'<link href="https://fonts\.googleapis\.com/[^>]*>\n?')
cut(r'<a class="langsw"[^>]*>.*?</a>\n?\s*')
cut(r'<div id="upd".*?</div>\n?')
cut(r'<script>\s*if\("serviceWorker" in navigator\).*?</script>\n?')
cut(r'<script>try\{var l=localStorage.*?</script>\n?', must=False)

# game scripts, in order, become a list loaded after SDK init
files = re.findall(r'<script src="([^"]+\.js)"></script>', html)
cut(r'<script src="[^"]+\.js"></script>\n?')
flat = [os.path.basename(f) for f in files]

# fonts bundled + no text selection outside inputs (CrazyGames technical requirement)
FONTS = [('Bricolage Grotesque', 600, 'bricolage-grotesque-latin-600-normal'), ('Bricolage Grotesque', 800, 'bricolage-grotesque-latin-800-normal'),
         ('IBM Plex Sans', 400, 'ibm-plex-sans-latin-400-normal'), ('IBM Plex Sans', 500, 'ibm-plex-sans-latin-500-normal'),
         ('IBM Plex Sans', 600, 'ibm-plex-sans-latin-600-normal'), ('IBM Plex Mono', 400, 'ibm-plex-mono-latin-400-normal'),
         ('IBM Plex Mono', 600, 'ibm-plex-mono-latin-600-normal')]
css = ''.join(f'@font-face{{font-family:"{f}";font-style:normal;font-weight:{w};font-display:swap;src:url(fonts/{n}.woff2) format("woff2")}}\n' for f, w, n in FONTS)
css += 'body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}input,textarea{-webkit-user-select:text;user-select:text}\n'
html = html.replace('</style>', css + '</style>', 1)

BOOT = """/* Avvio per CrazyGames: nessuno script dentro la pagina, SDK caricato senza bloccare. */
(function(){
  var FILES=%s;
  var errs=[];
  window.addEventListener("error",function(e){errs.push((e.message||"load error")+" @ "+String(e.filename||(e.target&&(e.target.src||e.target.href))||"").split("/").pop()+":"+(e.lineno||""));},true);
  var stage="boot";
  setTimeout(function(){
    var m=document.getElementById("eps");
    if(m&&m.children.length) return;
    if((stage.indexOf("file")===0||stage.indexOf("sdk")===0)&&!errs.length){ setTimeout(arguments.callee,8000); return; }
    var b=document.createElement("pre");
    b.style.cssText="position:fixed;left:10px;right:10px;bottom:10px;z-index:99999;background:#fff;color:#900;font:12px/1.4 monospace;padding:10px;white-space:pre-wrap;border-radius:8px";
    b.textContent="The Hidden Game did not start.\\nstage: "+stage+" | sdk: "+(window.CrazyGames&&CrazyGames.SDK?(CrazyGames.SDK.environment||"?"):"none")+"\\n"+(errs.join("\\n")||"no errors");
    document.body.appendChild(b);
  },12000);
  function load(src,timeout){return new Promise(function(ok){var done=false,s=document.createElement("script");var fin=function(){if(!done){done=true;ok();}};s.src=src;s.onload=fin;s.onerror=fin;if(timeout)setTimeout(fin,timeout);document.head.appendChild(s);});}
  function wait(p,ms){return Promise.race([p,new Promise(function(r){setTimeout(function(){r("timeout");},ms);})]);}
  (async function(){
    var sdk=null;
    stage="sdk-load"; await load("https://sdk.crazygames.com/crazygames-sdk-v3.js",15000);
    try{
      if(window.CrazyGames&&CrazyGames.SDK){
        stage="sdk-init"; var r=await wait(CrazyGames.SDK.init().then(function(){return "ok";}),10000);
        if(r==="ok"&&CrazyGames.SDK.environment!=="disabled") sdk=CrazyGames.SDK;
      }
    }catch(e){errs.push("sdk init: "+e);}
    var ls=null; try{ ls=window.localStorage; ls.getItem("x"); }catch(e){ ls=null; }
    var mem={},memStore={getItem:function(k){return k in mem?mem[k]:null;},setItem:function(k,v){mem[k]=String(v);},removeItem:function(k){delete mem[k];},clear:function(){mem={};}};
    var data=null; if(sdk&&sdk.data){ try{ sdk.data.getItem("thg-probe"); data=sdk.data; }catch(e){errs.push("data: "+e);} }
    window.PSTORE=data||ls||memStore;
    PORTAL.sdk=sdk;
    PORTAL.debug=/[?&]debug/.test(location.search)||!!(window.CrazyGames&&CrazyGames.SDK&&CrazyGames.SDK.isQaTool);
    PORTAL.note("sdk: "+(window.CrazyGames&&CrazyGames.SDK?("env="+CrazyGames.SDK.environment+" init="+(sdk?"ok":"FAILED")):"not loaded")+" | storage: "+(data?"crazygames":ls?"local":"memory"));
    if(sdk) try{ sdk.game.loadingStart(); }catch(e){}
    for(var i=0;i<FILES.length;i++){ stage="file "+FILES[i]; await load(FILES[i]); }
    stage="started";
    if(sdk) try{ sdk.game.loadingStop(); }catch(e){}
  })();
})();
""" % json.dumps(["game.js"])
open(os.path.join(OUT, 'boot.js'), 'w', encoding='utf-8').write(BOOT)
LOADER = '<script src="portal.js"></script>\n<script src="boot.js"></script>\n'
html = html.replace('</body>', LOADER + '</body>', 1)
open(os.path.join(OUT, 'index.html'), 'w', encoding='utf-8').write(html)

bundle = []
for f in files:
    src = open(os.path.join(R, f), encoding='utf-8').read()
    src = re.sub(r'\blocalStorage\b', 'PSTORE', src)
    bundle.append('/* ---- %s ---- */\n%s\n;\n' % (os.path.basename(f), src))
open(os.path.join(OUT, 'game.js'), 'w', encoding='utf-8').write(''.join(bundle))
shutil.copy(os.path.join(R, 'portal.js'), OUT)
shutil.copytree(os.path.join(R, 'img'), os.path.join(OUT, 'img'))
shutil.copytree(os.path.join(R, 'vendor'), os.path.join(OUT, 'vendor'))
os.makedirs(os.path.join(OUT, 'icons'))
shutil.copy(os.path.join(R, 'icons', 'icon-192.png'), os.path.join(OUT, 'icons'))
shutil.copytree(os.path.join(R, 'tools', 'portal', 'fonts'), os.path.join(OUT, 'fonts'))

leftover = [f for f in os.listdir(OUT) if f.endswith('.js') and f!='boot.js' and 'localStorage' in open(os.path.join(OUT, f), encoding='utf-8').read()]
assert not leftover, leftover
with zipfile.ZipFile(ZIP, 'w', zipfile.ZIP_DEFLATED) as z:
    for d, _, fs in os.walk(OUT):
        for f in fs:
            p = os.path.join(d, f); z.write(p, os.path.relpath(p, OUT))
n = sum(len(fs) for _, _, fs in os.walk(OUT))
size = sum(os.path.getsize(os.path.join(d, f)) for d, _, fs in os.walk(OUT) for f in fs)
print(f'{n} files, {size/1e6:.1f} MB -> {ZIP} ({os.path.getsize(ZIP)/1e6:.1f} MB)')
