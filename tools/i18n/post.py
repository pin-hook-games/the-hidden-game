"""Manual patches applied after tool.py apply (idempotent)."""
import sys
R='/home/claude/the-hidden-game/en/'
P={
'engine.js':[('const ok=q.o?v===q.a:((q.all&&q.all.every(t=>n.includes(t))&&n.length<=40)||(q.any&&q.any.some(t=>n.includes(t))&&n.length<=30)||(Array.isArray(q.a)&&q.a.some(x=>norm(x)===n)));',
 'const has=t=>String(t).split("|").some(u=>{u=norm(u);return u&&n.includes(u);});\n  const ok=q.o?v===q.a:((q.all&&q.all.every(has)&&n.length<=50)||(q.any&&q.any.some(has)&&n.length<=40)||(Array.isArray(q.a)&&q.a.some(x=>String(x).split("|").some(y=>norm(y)===n))));')],
'lib.js':[('!/^Codici$/i.test(x.title)','!/^(Codici|Codes)$/i.test(x.title)'),
 ('/album|nota (qui )?sotto|nota protetta|cartella verde|codice/i','/album|nota (qui )?sotto|nota protetta|cartella verde|codice|note (here )?below|protected note|green folder|\\bcode\\b/i')],
'contra.js':[('cc.m.push(["ieri",','cc.m.push(["yesterday",'),('const DAYS=["lun","mar","mer","gio","ven"];','const DAYS=["Mon","Tue","Wed","Thu","Fri"];')],
'hard.js':[('const DAYS=["lun","mar","mer","gio","ven","sab","dom"];','const DAYS=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];')],
}

P['realism.js']=[
 ('const DAYW=/^(lun|mar|mer|gio|ven|sab|dom|ieri|oggi|adesso|sett|','const DAYW=/^(mon|tue|wed|thu|fri|sat|sun|yesterday|today|now|last|\\d{1,2}\\s?(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)|summer|winter|lun|mar|mer|gio|ven|sab|dom|ieri|oggi|adesso|sett|'),
 ('.replace(/^sett\\.$/,"Last week")','.replace(/^sett\\.$/,"Last week").replace(/^last$/i,"Last week")'),
 ('replace(/^sett\\. scorsa$/,"Mon")','replace(/^sett\\. scorsa$/,"Mon").replace(/^last wk$/,"Mon")'),
 ('const GROUP=/gruppo|','const GROUP=/group|building|friends|family|meeting|parents|five-a-side|choir |committee|class|office ·|work ·|gruppo|'),
 ('const BIZ=/banca|','const BIZ=/bank|practice|bakery|courier|garage|gym|town hall|agency|restaurant|pharmacy|insurance|post office|carrier|support|print shop|company|voicemail|police|union|rental|shop|school|centre|lab|institute|alerts|shipping|trains|supermarket|bookshop|optician|dentist|hairdresser|physio|human resources|mortgage|court|newsroom|newspaper|university|registry|banca|'),
]

P['homepages.js']=[('ic={Nuvoloso:"☁️",Sereno:"☀️","Light rain":"🌧️","Partly cloudy":"⛅",Nebbia:"🌫️"}','ic={Cloudy:"☁️",Clear:"☀️","Light rain":"🌧️","Partly cloudy":"⛅",Fog:"🌫️"}')]
P['voice.js']=[('voices=SS.getVoices().filter(v=>/^it/i.test(v.lang))','voices=SS.getVoices().filter(v=>/^en/i.test(v.lang))'),
 ('if(/scusa|paura|','if(/sorry|scared|worried|please|help|i don.t know|where are you|answer|hello\\?|serious|hospital|police|be careful|don.t tell|scusa|paura|')]
def run(files):
    for f in files:
        for a,b in P.get(f,[]):
            p=R+f;s=open(p).read()
            if b in s: continue
            if a not in s: print("post: skip",f,a[:30]); continue
            s=s.replace(a,b); open(p,"w").write(s)
if __name__=='__main__': run(sys.argv[1:] or list(P))
