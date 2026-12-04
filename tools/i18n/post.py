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

# Logic that recognises Italian words inside game data
P['appviews.js']=[
 ('/saldo|disponibil/i','/saldo|disponibil|balance|available/i'),
 ('/persa|non risposta|mancata/i.test(t)?"miss":/uscita/i.test(t)?"out":/segreteria/i.test(t)','/persa|non risposta|mancata|missed|unanswered/i.test(t)?"miss":/uscita|outgoing/i.test(t)?"out":/segreteria|voicemail/i.test(t)'),
 ('const audible=/«|segreteria/i.test(','const audible=/«|"|segreteria|voicemail/i.test('),
]
P['engine.js'].append(('&&/«|segreteria/i.test(e.title+" "+e.body)','&&/«|"|segreteria|voicemail/i.test(e.title+" "+e.body)'))
P['engine.js'].append(('/^\\(vocale\\)/i.test(m[2])?" vn":""}">${/^\\(vocale\\)/i.test(m[2])','/^\\((vocale|voice)/i.test(m[2])?" vn":""}">${/^\\((vocale|voice)/i.test(m[2])'))
P['hard.js'].append(('/^(Mamma|Papà|Zia Pina|Amica|Fratello|Vicina)$/','/^(Mamma|Papà|Zia Pina|Amica|Fratello|Vicina|Mum|Dad|Aunt Pina|Friend|Brother|Neighbour)$/'))
P['realism.js']+=[
 ('||/Gruppo/.test(n))','||/Gruppo|Group/.test(n))'),
 ('/banca|mutuo/i.test(n)','/banca|mutuo|bank|mortgage/i.test(n)'),
 ('/corriere|spedizioni/i.test(n)','/corriere|spedizioni|courier|shipping|delivery/i.test(n)'),
 ('/treni|bus/i.test(n)','/treni|bus|train/i.test(n)'),
 ('/palestra/i.test(n)','/palestra|gym/i.test(n)'),
 ('/farmacia/i.test(n)','/farmacia|pharmacy/i.test(n)'),
 ('/polizia|vigilanza/i.test(n)','/polizia|vigilanza|police|security/i.test(n)'),
 ('/scuola|università|istituto/i.test(n)','/scuola|università|istituto|school|university|institute/i.test(n)'),
 ('/pasticceria|bar|caf/i.test(n)','/pasticceria|bar|caf|bakery/i.test(n)'),
 ('/ristorante|trattoria|osteria/i.test(n)','/ristorante|trattoria|osteria|restaurant/i.test(n)'),
 ('/giornale|redazione/i.test(n)','/giornale|redazione|newspaper|newsroom/i.test(n)'),
 ('old=/nonn|zi[ao] |sig|don |dott|prof|signor/i','old=/nonn|zi[ao] |sig|don |dott|prof|signor|grandma|grandad|granny|grandpa|aunt|uncle|^mrs? |^dr /i'),
 ('/persa|non risposta/i.test(e.sub||"")).length','/persa|non risposta|missed|unanswered/i.test(e.sub||"")).length'),
 ('filter(e=>/persa/i.test(e.sub||""))','filter(e=>/persa|missed/i.test(e.sub||""))'),
 ('&&/suono/.test(tx)','&&/suono|sound/.test(tx)'),
 ('/^(Numero sconosciuto|Privato)$/i','/^(Numero sconosciuto|Privato|Unknown number|Private|Private number|No caller ID)$/i'),
 ('!/^(Screenshot|Documento|Ricevuta)/i','!/^(Screenshot|Documento|Ricevuta|Document|Receipt)/i'),
]
P['realism.js'].append(('/^\\(vocale\\)/i.test(','/^\\((vocale|voice)/i.test('))
P['engine.js'].append(('t.replace(/^\\(vocale\\)\\s*/i,"").replace(/^«|»$/g,"")','t.replace(/^\\((vocale|voice( message)?)\\)\\s*/i,"").replace(/^[«"]|[»"]$/g,"")'))
P['voice.js'].append(('replace(/^\\(vocale\\)\\s*/i','replace(/^\\((vocale|voice( message)?)\\)\\s*/i'))
P['homepages.js'].append(('c.split(/ e |,/)[0]','c.split(/ e | and |,/)[0]'))
P['engine.js']+=[('${done} di ${ready} cases closed','${done} of ${ready} cases closed'),
 ('question ${Math.min(cu.qi+1,EPISODES[n].qs.length)} di ${','question ${Math.min(cu.qi+1,EPISODES[n].qs.length)} of ${'),
 ('Question ${S.qi+1} di ${tot}','Question ${S.qi+1} of ${tot}'),
 ('question ${Math.min(S.qi+1,E.qs.length)} di ${','question ${Math.min(S.qi+1,E.qs.length)} of ${'),
 ('Cases closed: ${tot} su ${','Cases closed: ${tot} of ${'),('Stars: ${stars} su ${','Stars: ${stars} of ${')]
if __name__=='__main__': run(sys.argv[1:] or list(P))
