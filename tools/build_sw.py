#!/usr/bin/env python3
# Rigenera sw.js: cache di tutti i file (italiano + en/), versione = hash dei contenuti.
import glob, hashlib, json, os, re
os.chdir(os.path.join(os.path.dirname(__file__), '..'))
files = ["index.html", "manifest.webmanifest"] + sorted(f for f in glob.glob("*.js") if f != "sw.js")
files += ["en/index.html"] + sorted(glob.glob("en/*.js"))
files += sorted(glob.glob("vendor/*.js")) + sorted(glob.glob("vendor/*.css"))
files += sorted(glob.glob("icons/*.png")) + sorted(glob.glob("img/*.jpg")) + sorted(glob.glob("audio/*.mp3"))
h = hashlib.sha1()
for f in files: h.update(open(f, 'rb').read())
ver = h.hexdigest()[:10]
src = open("sw.js", encoding="utf-8").read()
src = re.sub(r'versione \w+', 'versione ' + ver, src, count=1)
src = re.sub(r'const CACHE="[^"]*";', 'const CACHE="thg-%s";' % ver, src, count=1)
src = re.sub(r'const ASSETS=\[.*?\];', 'const ASSETS=' + json.dumps(["./"] + files) + ';', src, count=1, flags=re.S)
src = src.replace("generato da build.py", "generato da tools/build_sw.py")
open("sw.js", "w", encoding="utf-8").write(src)
print(ver, len(files))
