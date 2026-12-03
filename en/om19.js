(function(){
/* Omicidi 19: Notte bianca (Trieste). Soluzione: Goran, il buttafuori.
   Gli ingressi in contanti non passavano dal contapersone ufficiale: Goran li faceva entrare dal retro e si teneva i soldi, passando una parte al gestore Walter. Milo aveva fotografato il display e contato con un clicker suo: 1.142 persone, contro le 520 dichiarate.
   Goran dice di essere rimasto alla porta fino alle 4:10, ma dalle 3:02 alle 3:30 la porta ha registrato zero ingressi e la sua app di allenamento lo segna nel retro.
   False piste: il gestore Walter (imbroglione, ma alle 3:05 era in taxi verso casa), il rivale Kaos (a Lubiana), la ex Nika (a Vienna).
   Codici: album = 1142; mail del locale = fine del set 3:00 = 0300; nota = 04 (altre serate) + 30 (minuti in cui la porta torna a contare, 3:30) = 0430. */
const SC={
 floor:()=>LIB.obj("#231a2e","🎧","The dance floor at 01:15, packed"),
 sis:()=>LIB.two("#9cc7d6","#7a3b5a","#2f6b4f","With Petra, Barcola"),
 cnt:()=>LIB.doc("Entrance people counter · 01:20","#33658a",["Entries recorded: 1,142","(Milo's photo)","Door display","+ personal clicker: 1,150"]),
 tax:()=>LIB.doc("Taxi receipt · sent by Walter","#55606b",["Departed from the club 02:58","arrived Opicina 03:20","\"so you can see I'd left\"","signed: taxi driver no. 8"]),
 por:()=>LIB.doc("Door log · 03:00-03:40","#a02822",["03:02 - 03:30","entries recorded: 0","nobody on the turnstile","03:31 counting resumes"]),
 gor:()=>LIB.shot("Training app · Goran",["Saturday 03:05 - 03:25","\"walk\", 0.2 km","area: back of the club"])
};
const MAP=LIB.city("Trieste",[[40,52,"Barcola"],[132,132,"Piazza Unità"],[276,132,"San Giacomo"],[40,232,"Old Port"],[300,40,"Opicina"],[200,200,"Waterfront"]],[],[["M0 0Q120 120 60 260",110]]);

LIB.add(39,["All-nighter","Petra wants to know who killed her brother, DJ Milo","Trieste"],{
 map:MAP,scenes:SC,owner:"Milo Kralj",time:"17:00",date:"Mon 17 Nov",homeDate:"Monday 17 November",
 appIds:"msg tel mail gal map cal note bank",
 late:"The police asked for the phone for the videos from the night. Petra had to hand it over.",
 brief:"Petra has brought you the phone of her brother Milo Kralj, 28, a DJ. On Sunday at 5:30 the cleaners found him at the back of the club where he'd played until three. The phone was in his record bag.",
 quote:"\"Milo said the manager, Walter, paid him half of what he was owed. On Saturday he wrote to me \"tonight I'm getting paid what I'm due, I have proof\". Everyone thinks of Walter. The bouncer, Goran, says he didn't move from the door until four. You tell me.\"",
 locks:{
  album:{hint:"Saturday's real entries."},
  loc:{name:"Protected mail",hint:"The time I ended my set."},
  note:{hint:"The nights I see paid in the bank, with the zero, then the minutes when the door starts counting again."}},
 chats:[
  {id:"pet",name:"Petra",sub:"Sister",m:[
   ["Sat 22:00",1,"Tonight I'm getting paid what I'm due. I have proof, photos and a clicker."],
   ["Sat 22:01",0,"Be careful, Milo."]]},
  {id:"wal",name:"Walter",sub:"Manager",m:[
   ["Sat 2:50",0,"Milo, Goran has the money, sort it out between you. I'm going home, I'm shattered."],
   ["Sun 10:00",0,"Petra, it's Walter. I know, I underpaid your brother, and the police know it. But at three I was in a taxi. I'll send you the receipt."]]},
  {id:"gor",name:"Goran",sub:"Bouncer",m:[
   ["Sat 3:01",0,"Milo, come round the back and I'll give you your share. Cash, like you wanted."],
   ["",2,"1 message deleted by Goran."],
   ["Sat 3:24",0,"If anyone asks, I was on the door until four. Got it?","gor"],
   ["Sun",0,"Petra, my condolences. I was on the door until 4:10, I've already told the police."]]},
  {id:"kaos",name:"Kaos",sub:"",m:[
   ["Sat",0,"Tonight I'm playing in Ljubljana, I'll steal your crowd from a distance."]]},
  {id:"nika",name:"Nika",sub:"Ex",m:[
   ["Fri",0,"Milo, thinking of you from Vienna. Let me know how Saturday goes."]]}
 ],
 lists:{
  mail:[
   {id:"m1",title:"Club",sub:"DJ contract",meta:"settembre",body:"DJ fee: €3.00 for each entry recorded by the door people counter."},
   {id:"m2",title:"Club",sub:"Saturday statement",meta:"domenica",lock:"loc",body:"Entries declared by the manager: 520. DJ fee: €1,560.\nDoor staff: Goran K. Declared end of shift: 4:10.\nEnd of DJ set: 3:00."},
   {id:"m3",title:"Taxi",sub:"Petra",meta:"sabato",body:"Ride at 02:34 from the club to San Giacomo. \"So you can see I left early.\""}],
  map:[
   {id:"g1",g:"Saturday",title:"The club",sub:"Until 5:30",body:"In the DJ booth until 3:00, then at the back."}],
  bank:[
   {id:"b1",g:"November",title:"Club, night of 8 November",sub:"+ 1.410,00 €"},
   {id:"b2",g:"October",title:"Club, night of 25 October",sub:"+ 1.350,00 €"}],
  cal:[
   {id:"c1",g:"Saturday",title:"Gig",sub:"23:00 - 3:00",body:"Photograph the display."},
   {id:"c2",g:"Monday",title:"Union",sub:"",body:"If he doesn't pay."}],
  note:[
   {id:"n1",title:"Set list",body:"Slow opener\nPeak at two\nClose with Petra's track"},
   {id:"n2",title:"Numbers",lock:"note",body:"It's not Walter keeping the money. It's Goran: he lets people in for cash through the back, no turnstile, and passes Walter a cut.\nSame trick on four other nights.\nTonight I'll ask him for my share in front of everyone. If he tries anything, on Monday I'm going to the union with the photos."}],
  tel:[
   {id:"t1",title:"Petra",sub:"Sat 22:02 · outgoing, 3 min"}]
 },
 spots:[
  {id:"s1",x:200,y:212,label:"The club",title:"The club",sub:"Waterfront · ★ 4.0",body:"Main entrance with turnstile and people counter. At the back, a service door with no turnstile that opens onto the yard."},
  {id:"s2",x:300,y:52,label:"Opicina",title:"Walter's home",sub:"Opicina",body:"Twenty minutes by taxi from the club."},
  {id:"s3",x:276,y:140,label:"San Giacomo",title:"Milo's home",sub:"San Giacomo",body:"Petra came back here at 2:50 and waited for him."}],
 photos:[
  {id:"p1",t:"Sat 01:15",title:"The dance floor",sc:"floor"},
  {id:"p2",t:"estate",title:"With Petra",sc:"sis"},
  {id:"p3",t:"Sun",title:"From Walter",sc:"tax"},
  {id:"p4",t:"Sat 01:20",title:"Display",sc:"cnt"},
  {id:"h1",t:"Sun",title:"Door log",sc:"por",lock:"album"},
  {id:"h2",t:"Sun",title:"From Goran's phone",sc:"gor",lock:"album"}],
 pins:{album:"1142",loc:"0300",note:"0230"},
 events:[{id:"a",q:3,kind:"sms",from:"Goran",text:"Petra, I hear you're asking questions. That night I didn't move from the door, ask anyone. Let the police do their job."},
         {id:"b",q:7,kind:"call",from:"Walter",lines:["\"Petra? It's Walter. I need to tell you something I didn't tell the police.\"","\"Goran handled the cash at the back. He gave me a cut, it's true, and I'm ashamed.\"","\"Milo wanted his share from him, not from me.\""]}],
 qs:[
  {t:"03:00",q:"What time did Milo end his set?",all:["300"],show:"At 3:00",hint:"The night's schedule was in the calendar.",news:"Then he went round the back."},
  {t:"Ljubljana",q:"The rival Kaos: where was he playing on Saturday?",any:["lubian|ljubljana|lubiana"],show:"In Ljubljana",hint:"He writes it himself.",news:"A false trail."},
  {t:"1142",q:"How many entries did the display show at 01:20?",a:["1142","1.142"],show:"1.142",hint:"Milo photographed the door.",news:"The manager declared 520."},
  {t:"taxi",q:"Where was Walter at 3:05?",any:["taxi","casa|home","opicina"],show:"In a taxi heading home, to Opicina",hint:"Walter sent a receipt.",news:"Left at 2:58. Walter was cheating, but at three he wasn't there."},
  {t:"Goran",q:"Who called Milo round the back at 3:01, \"for his share\"?",any:["goran","buttafuor|bouncer"],show:"Goran, the bouncer",hint:"A message shortly after the end of the set.",news:"\"Cash, like you wanted.\""},
  {t:"4:10",q:"Until what time does Goran say he stayed on the door?",all:["410"],show:"Until 4:10",hint:"He wrote it himself, and the club put it in the statement, which is locked.",news:"Now you've recovered the message Goran sent at 3:24 and then deleted.",unlock:"gor"},
  {t:"0",q:"How many entries did the door record between 3:02 and 3:30?",a:["0","zero","nessuno|none"],show:"Zero: nobody on the turnstile",hint:"The door log is hidden.",news:"Goran wasn't on the door."},
  {t:"retro",q:"Where does his training app place him from 3:05 to 3:25?",any:["retro|back","piazzal|yard"],show:"At the back of the club",hint:"A screenshot from Goran's phone, hidden.",news:"\"If anyone asks, I was on the door.\""},
  {t:"4",q:"On how many other nights had Milo seen the same trick?",a:["4","quattro|four","altre quattro|four others"],show:"Four",hint:"Milo wrote down his numbers.",news:"Cash entries through the back, no turnstile."},
  {t:"g",q:"Who killed Milo?",o:[["w","Walter, the manager"],["g","Goran, the bouncer"],["k","Kaos, the rival"],["n","Nika, the ex"],["p","Petra"]],a:"g",show:"Goran, the bouncer",hint:"Who called him round the back, and who wasn't on the door?",news:""}],
 win:{title:"Milo was killed by Goran, the bouncer.",
  steps:["Milo had counted 1,142 entries; the manager declared 520.","At 3:01 Goran called him round the back \"for his share, in cash\".","Goran says he stayed on the door until 4:10, but between 3:02 and 3:30 the turnstile recorded nobody and his app places him at the back.","Walter was in on it with him, but at 2:58 he was already in a taxi to Opicina.","Milo had discovered that Goran was handling the cash at the back."],
  end:"Petra takes the photos of the display and the screenshot of Goran's app to the police. Walter signs a confession about the accounts. Goran is stopped at the Slovenian border, with two thousand euros in cash in his jacket. At the funeral Petra plays the last track on Milo's set list."}
});
})();
