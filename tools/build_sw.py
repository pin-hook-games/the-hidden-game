#!/usr/bin/env python3
# Rigenera sw.js.
# - Codice e pagine (html, js, icone): cache "thg-<versione>", scaricata all'installazione.
# - Foto e audio: cache "thg-media" che NON cambia a ogni aggiornamento. Ogni file ha la sua impronta:
#   si riscarica solo se quel file è cambiato. Al primo avvio arrivano quando servono, poi il resto
#   si scarica piano in sottofondo (non con il risparmio dati), così il gioco funziona anche offline.
import glob, hashlib, json, os
os.chdir(os.path.join(os.path.dirname(__file__), '..'))
code = ["index.html", "privacy.html", "manifest.webmanifest"] + sorted(f for f in glob.glob("*.js") if f != "sw.js")
code += ["en/index.html"] + sorted(glob.glob("en/*.js"))
code += sorted(glob.glob("vendor/*.js")) + sorted(glob.glob("vendor/*.css")) + sorted(glob.glob("icons/*.png"))
media = sorted(glob.glob("img/*.jpg")) + sorted(glob.glob("img/ui/*.jpg")) + sorted(glob.glob("img/ui/*.webp")) + sorted(glob.glob("audio/*.mp3"))
h = hashlib.sha1()
for f in code: h.update(open(f, 'rb').read())
ver = h.hexdigest()[:10]
mv = {f: hashlib.sha1(open(f, 'rb').read()).hexdigest()[:8] for f in media}
sw = '''// generato da tools/build_sw.py — versione %(ver)s
const CACHE="thg-%(ver)s",MEDIA="thg-media";
const ASSETS=%(assets)s;
const MV=%(mv)s;
const SCOPE=new URL(self.registration.scope).pathname;
const rel=u=>u.pathname.startsWith(SCOPE)?u.pathname.slice(SCOPE.length):null;
const key=p=>SCOPE+p+"?v="+MV[p];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)));});
self.addEventListener("activate",e=>e.waitUntil(
  caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("thg-")&&k!==CACHE&&k!==MEDIA&&k!=="thg-fonts").map(k=>caches.delete(k))))
  .then(()=>caches.open(MEDIA)).then(c=>c.keys().then(rs=>Promise.all(rs.map(r=>{const u=new URL(r.url),p=rel(u);return p&&MV[p]&&u.search==="?v="+MV[p]?null:c.delete(r);}))))
  .then(()=>self.clients.claim()).then(()=>{fill();})));
self.addEventListener("message",e=>{if(e.data==="skip")self.skipWaiting();});
/* riempie piano la cache delle foto e dell'audio, due file alla volta, saltando quelli già presenti */
let filling=false,filled=false;
function fill(){if(filling||filled)return;if(self.navigator&&navigator.connection&&navigator.connection.saveData)return;filling=true;
  caches.open(MEDIA).then(c=>c.keys().then(rs=>{const have=new Set(rs.map(r=>new URL(r.url).pathname+new URL(r.url).search));
    const todo=Object.keys(MV).filter(p=>!have.has(key(p)));let i=0;
    const one=()=>{if(i>=todo.length)return Promise.resolve();const p=todo[i++];
      return fetch(SCOPE+p).then(res=>{if(res&&res.ok)return c.put(key(p),res);}).catch(()=>{}).then(one);};
    return Promise.all([one(),one()]);})).then(()=>{filled=true;}).finally(()=>{filling=false;});}
/* Safari chiede l'audio a pezzi (Range): dalla copia salvata si risponde con il pezzo giusto */
function part(res,rg){return res.blob().then(b=>{const m=/bytes=(\\d*)-(\\d*)/.exec(rg)||[];const a=m[1]?+m[1]:0,z=m[2]?+m[2]:b.size-1;
  return new Response(b.slice(a,z+1),{status:206,headers:{"Content-Type":res.headers.get("Content-Type")||"audio/mpeg","Content-Range":"bytes "+a+"-"+z+"/"+b.size,"Content-Length":String(z-a+1),"Accept-Ranges":"bytes"}});});}
self.addEventListener("fetch",e=>{
  const r=e.request; if(r.method!=="GET")return;
  const u=new URL(r.url);
  if(u.origin===location.origin){
    const p=rel(u);
    if(p&&MV[p]){
      /* foto e audio: dalla cache se ci sono, altrimenti dalla rete e poi in cache */
      const rg=r.headers.get("range");
      e.respondWith(caches.open(MEDIA).then(c=>c.match(key(p)).then(m=>{
        if(m&&rg)return part(m,rg);if(m)return m;
        if(rg)return fetch(r);
        return fetch(r).then(res=>{if(res&&res.ok&&res.status===200)c.put(key(p),res.clone());return res;});})));
      fill();return;
    }
    // codice e pagina: prima la rete (versione sempre aggiornata), la copia salvata solo se offline
    e.respondWith(fetch(r,{cache:"no-cache"}).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));}return res;}).catch(()=>caches.match(r,{ignoreSearch:true})));
  } else if(/fonts\\.(googleapis|gstatic)\\.com$/.test(u.hostname)){
    e.respondWith(caches.open("thg-fonts").then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{c.put(r,res.clone());return res;}))));
  }
});
''' % dict(ver=ver, assets=json.dumps(["./"] + code), mv=json.dumps(mv, separators=(',', ':')))
open("sw.js", "w", encoding="utf-8").write(sw)
print(ver, len(code), "codice +", len(media), "media")
