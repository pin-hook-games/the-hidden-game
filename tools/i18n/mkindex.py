"""Build en/index.html from index.html and add the language switch to both pages."""
import re, os
R='/home/claude/the-hidden-game/'
src=open(R+'index.html',encoding='utf-8').read()
src=re.sub(r'<script>try\{var l=localStorage.getItem\("thg-lang"\).*?</script>\n','',src)
src=re.sub(r'<a class="langsw"[^>]*>.*?</a>\n    ','',src)
CSS='.langsw{align-self:flex-end;font-family:var(--mono);font-size:13px;color:#d9e2ee;text-decoration:none;border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:4px 12px;margin-bottom:-8px}'
def add_switch(s, href, label, store):
    if 'class="langsw"' in s: s=re.sub(r'<a class="langsw"[^>]*>.*?</a>\n?','',s)
    if '.langsw{' not in s: s=s.replace('</style>',CSS+'\n</style>',1)
    a=f'<a class="langsw" href="{href}" onclick="try{{localStorage.setItem(\'thg-lang\',\'{store}\')}}catch(e){{}}">{label}</a>\n    '
    return s.replace('<div class="menu-in">\n    ','<div class="menu-in">\n    '+a,1)
# --- Italian page: switch + first-visit redirect for non-Italian browsers
it=add_switch(src,'en/','🇬🇧 English','en')
RED='<script>try{var l=localStorage.getItem("thg-lang");if(l==="en"||(!l&&!/^it/i.test(navigator.language||"it")&&!/[?&]lang=it/.test(location.search)))location.replace("en/"+location.search);}catch(e){}</script>'
if 'thg-lang");if(l==="en"' not in it: it=it.replace('<meta charset="utf-8">','<meta charset="utf-8">\n'+RED,1)
open(R+'index.html','w',encoding='utf-8').write(it)
# --- English page
en=src.replace('<html lang="it">','<html lang="en">')
en=en.replace('<meta charset="utf-8">','<meta charset="utf-8">\n<base href="../">',1)
T=[('un gioco investigativo di Pin&Hook Games','a detective game by Pin&Hook Games'),
('Agenzia investigativa · incarichi riservati','Detective agency · confidential cases'),
('aria-label="Salvataggi"','aria-label="Saves"'),('aria-label="Telefono affidato dal cliente"','aria-label="Phone handed over by the client"'),
('>Chiamata in arrivo<','>Incoming call<'),('aria-label="Indagine"','aria-label="Investigation"'),
('‹ Tutti gli incarichi','‹ All cases'),('Ricomincia questo incarico','Restart this case'),('<h3>Scoperte</h3>','<h3>Discoveries</h3>'),
('aria-label="Sezioni"','aria-label="Sections"'),('aria-selected="true">Telefono<','aria-selected="true">Phone<'),('aria-selected="false">Indagine<','aria-selected="false">Investigation<'),
('<i>Messaggio</i>','<i>Message</i>'),('aria-label="Tempo rimasto"','aria-label="Time left"'),
('Nuova versione disponibile · tocca per aggiornare','New version available · tap to update')]
for a,b in T:
    assert a in en,a; en=en.replace(a,b)
EN=set(f[:-3] for f in os.listdir(R+'en') if f.endswith('.js'))
en=re.sub(r'<script src="([\w]+)\.js"></script>',lambda m:f'<script src="en/{m.group(1)}.js"></script>' if m.group(1) in EN else m.group(0),en)
en=add_switch(en,'./?lang=it','🇮🇹 Italiano','it')
open(R+'en/index.html','w',encoding='utf-8').write(en)
print('en scripts:',len(re.findall(r'src="en/',en)))
