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

LOADER = '''<script src="https://sdk.crazygames.com/crazygames-sdk-v3.js"></script>
<script src="portal.js"></script>
<script>
window.__errs=[];window.addEventListener("error",function(e){window.__errs.push((e.message||"load error")+" @ "+String(e.filename||(e.target&&(e.target.src||e.target.href))||"").split("/").pop()+":"+(e.lineno||""));},true);
(async function(){
  var sdk=null;
  try{
    if(window.CrazyGames&&CrazyGames.SDK){
      var ok=await Promise.race([CrazyGames.SDK.init().then(function(){return true;}),new Promise(function(r){setTimeout(function(){r(false);},6000);})]);
      if(ok&&CrazyGames.SDK.environment!=="disabled") sdk=CrazyGames.SDK;
    }
  }catch(e){ sdk=null; }
  if(sdk&&sdk.data){ try{ sdk.data.getItem("thg-probe"); }catch(e){ sdk.__nodata=true; } }
  var ls=null; try{ ls=window.localStorage; }catch(e){}
  var mem={}; var memStore={getItem:function(k){return k in mem?mem[k]:null;},setItem:function(k,v){mem[k]=String(v);},removeItem:function(k){delete mem[k];},clear:function(){mem={};}};
  window.PSTORE=(sdk&&sdk.data&&!sdk.__nodata&&sdk.data)||ls||memStore;
  PORTAL.sdk=sdk;
  if(sdk) try{ sdk.game.loadingStart(); }catch(e){}
  var files=%s;
  for(var i=0;i<files.length;i++){
    await new Promise(function(ok){ var s=document.createElement("script"); s.src=files[i]; s.onload=ok; s.onerror=ok; document.body.appendChild(s); });
  }
  if(sdk) try{ sdk.game.loadingStop(); }catch(e){}
  setTimeout(function(){
    var m=document.getElementById("eps");
    if(m&&m.children.length) return;
    var b=document.createElement("pre");
    b.style.cssText="position:fixed;left:10px;right:10px;bottom:10px;z-index:99999;background:#fff;color:#900;font:12px/1.4 monospace;padding:10px;white-space:pre-wrap;border-radius:8px";
    b.textContent="The Hidden Game did not start.\\nSDK: "+(sdk?"ok":"none")+" · env: "+(window.CrazyGames&&CrazyGames.SDK?CrazyGames.SDK.environment:"no sdk")+"\\n"+(window.__errs.join("\\n")||"no errors");
    document.body.appendChild(b);
  },3000);
})();
</script>
''' % json.dumps(flat)
html = html.replace('</body>', LOADER + '</body>', 1)
open(os.path.join(OUT, 'index.html'), 'w', encoding='utf-8').write(html)

for f in files:
    src = open(os.path.join(R, f), encoding='utf-8').read()
    src = re.sub(r'\blocalStorage\b', 'PSTORE', src)
    open(os.path.join(OUT, os.path.basename(f)), 'w', encoding='utf-8').write(src)
shutil.copy(os.path.join(R, 'portal.js'), OUT)
shutil.copytree(os.path.join(R, 'img'), os.path.join(OUT, 'img'))
os.makedirs(os.path.join(OUT, 'icons'))
shutil.copy(os.path.join(R, 'icons', 'icon-192.png'), os.path.join(OUT, 'icons'))
shutil.copytree(os.path.join(R, 'tools', 'portal', 'fonts'), os.path.join(OUT, 'fonts'))

leftover = [f for f in os.listdir(OUT) if f.endswith('.js') and 'localStorage' in open(os.path.join(OUT, f), encoding='utf-8').read()]
assert not leftover, leftover
with zipfile.ZipFile(ZIP, 'w', zipfile.ZIP_DEFLATED) as z:
    for d, _, fs in os.walk(OUT):
        for f in fs:
            p = os.path.join(d, f); z.write(p, os.path.relpath(p, OUT))
n = sum(len(fs) for _, _, fs in os.walk(OUT))
size = sum(os.path.getsize(os.path.join(d, f)) for d, _, fs in os.walk(OUT) for f in fs)
print(f'{n} files, {size/1e6:.1f} MB -> {ZIP} ({os.path.getsize(ZIP)/1e6:.1f} MB)')
