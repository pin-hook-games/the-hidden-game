(function(){
/* Omicidi 16: Sedici messaggi (Palermo). Soluzione: Totò, il custode della redazione, quello gentile che offre il caffè a tutti.
   Di notte, dal computer della portineria, apriva il file di appunti di Giulia con l'account del collega Saverio (la password era sul post-it che Saverio lascia sotto la tastiera), e li vendeva al capo segreteria dell'assessore.
   Ha mandato a Giulia una foto «di Saverio al bar con il capo segreteria» che in realtà è dell'anno scorso, e un messaggio per farla scendere in garage.
   False piste: il collega Saverio (non risponde ai suoi sedici messaggi perché è in ospedale con il padre), l'assessore, l'ex marito.
   Codici: album = 0214; registro accessi = consiglio finito alle 23:10 = 2310; nota = 45 (centinaia della stampa dimenticata, 4.500) + 22 (turno di notte del custode, dalle 22) = 4522. */
const SC={
 red:()=>LIB.group(5,"The Giornale di Palermo newsroom","#33658a"),
 bar:()=>LIB.two("#f0d9a0","#55606b","#7a3b5a","Totò's photo: \"Saverio and the chief of staff, this morning\""),
 meta:()=>LIB.doc("Photo properties","#a02822",["Taken: 14 September 2024","Device: S. Lo Verde's phone (Totò)","not \"this morning\"","(checked by Giulia)"]),
 bon:()=>LIB.doc("Printout forgotten at the porter's lodge","#55606b",["Transfer received","4.500 €","from: Studio Ferrara (chief of staff)","a: S. Lo Verde"]),
 osp:()=>LIB.doc("From Saverio · photo","#2f6b4f",["Policlinico hospital, cardiology","\"I've been here three nights with Dad\"","\"sorry I'm not answering\"","Thursday 23:40"]),
 log:()=>LIB.doc("Night-time access · details","#a02822",["3, 9, 17 November · 02:14","account: s.cangemi","workstation: PORTINERIA-01","(Saverio has never used that PC)"])
};
const MAP=LIB.city("Palermo",[[40,52,"Politeama"],[132,132,"Newsroom"],[276,132,"Kalsa"],[40,232,"Port"],[300,40,"Monte Pellegrino"],[200,200,"Town hall"]],[],[["M0 214Q200 176 400 226",60]]);

LIB.add(36,["Sixteen messages","The editor wants to know who betrayed his journalist","Palermo"],{
 map:MAP,scenes:SC,owner:"Giulia Mancuso",time:"10:00",date:"Fri 21 Nov",homeDate:"Friday 21 November",
 appIds:"msg tel mail gal map cal note drive",
 late:"The prosecutor's office seized Giulia's phone. The editor had to hand it over.",
 brief:"On Thursday evening Giulia Mancuso, 41, an investigative journalist, was found dead in the newsroom garage. She was working on an investigation into waste disposal. The editor has passed you her phone: it contains sixteen unanswered messages to a colleague, Saverio.",
 quote:"\"Someone was passing her notes to the people she was investigating. The file was shared only with Saverio, and Saverio hadn't been answering her for days. The caretaker, Totò, saw Saverio in the garage and told us straight away. It seems all too clear. You check.\"",
 locks:{
  album:{hint:"The time someone reads my things, at night."},
  sis:{name:"Protected mail",hint:"The time the council meeting ended."},
  note:{hint:"The hundreds on that forgotten printout, then the time the night shift starts."}},
 chats:[
  {id:"sav",name:"Saverio",sub:"Colleague",m:[
   ["Mon",1,"Saverio, I need to talk to you. Answer."],
   ["Tue",1,"Saverio please. It's important."],
   ["Thu",1,"Sixteenth message. Saverio, the file."],
   ["Thu 23:40",0,"Giulia I'm sorry, I've been at the Policlinico for three nights with Dad, cardiology. My phone was off. What's going on?"]]},
  {id:"toto",name:"Totò · porter's lodge",sub:"Caretaker",m:[
   ["Thu 20:50",0,"Signora, look who was at the café this morning with the councillor's chief of staff. Your colleague. I'm sorry."],
   ["Thu 21:00",1,"Thanks Totò."],
   ["",2,"1 message deleted by Totò."],
   ["Thu 21:05",0,"Signora, Saverio is waiting for you down in the garage, he says he needs to talk to you. I can see him on the camera.","tot"]]},
  {id:"ros",name:"Rosalba",sub:"News editor",m:[
   ["Thu 21:50",0,"Giulia, we're putting the pages to bed at six. Where are you?"]]},
  {id:"fab",name:"Fabio",sub:"Ex-husband",m:[
   ["Thu",0,"The children are with me in Catania until Sunday, as agreed."]]},
  {id:"dir",name:"Editor",sub:"",m:[
   ["Thu",1,"Tomorrow I'll bring you an internal matter. Serious."]]}
 ],
 lists:{
  mail:[
   {id:"m1",title:"Document system",sub:"Night-time access to the file",meta:"Wednesday",lock:"sis",body:"Night-time access: 3, 9 and 17 November, always at 02:14.\nAccount: s.cangemi.\nWorkstation: PORTINERIA-01."},
   {id:"m2",title:"Councillor's law firm",sub:"Cease and desist",meta:"Tuesday",body:"The letter cites a document Giulia never published: it was only in her notes."},
   {id:"m3",title:"City council",sub:"Thursday's session",meta:"",body:"Session from 20:00 to 23:10. The councillor spoke at 20:40 and 22:15."},
   {id:"m4",title:"Personnel office",sub:"Porter's lodge shifts",meta:"novembre",body:"Night caretaker: S. Lo Verde (Totò), 10 PM to 6 AM, every night except Monday."}],
  drive:[
   {id:"d1",g:"Investigation",title:"Waste investigation notes",sub:"Shared with Saverio Cangemi",body:"Saverio has always worked from his laptop. Shared since an old joint investigation, in 2023."}],
  map:[
   {id:"g1",g:"Thursday",title:"Newsroom",sub:"From 9:00",body:"The phone stayed on the desk from 21:06."}],
  cal:[
   {id:"c1",g:"Thursday",title:"S. in the garage?",sub:"21:05",body:"Last chance."},
   {id:"c2",g:"Friday",title:"Editor",sub:"",body:"Internal matter."}],
  note:[
   {id:"n1",title:"List",body:"Call Saverio's mother\nBuy milk"},
   {id:"n2",title:"Who",lock:"note",body:"The night-time access comes from the porter's lodge computer. Saverio has never set foot there, he only works from his laptop.\nAt night the porter's lodge is Totò's. Saverio's post-it with the password has been under its old keyboard, downstairs, for years.\nThe photo Totò sent me is from last year.\nTomorrow I'll tell the editor. Tonight I'm not going down alone."}],
  tel:[
   {id:"t1",title:"Totò · porter's lodge",sub:"Thu 21:04 · incoming, 1 min"}]
 },
 spots:[
  {id:"s1",x:132,y:120,label:"Newsroom",title:"Giornale di Palermo newsroom",sub:"Garage on level -1",body:"The garage camera has been broken since September. In the porter's lodge there's an old computer, workstation PORTINERIA-01."},
  {id:"s2",x:276,y:140,label:"Policlinico",title:"Policlinico · cardiology",sub:"",body:"Review from a relative: \"Three nights in here, no signal. I only turned my phone back on on Thursday evening.\""},
  {id:"s3",x:200,y:210,label:"Town hall",title:"Town hall",sub:"City council",body:"Thursday session from 20:00 to 23:10, streamed live."}],
 photos:[
  {id:"p1",t:"ott",title:"The newsroom",sc:"red"},
  {id:"p2",t:"Thu 20:50",title:"From Totò",sc:"bar"},
  {id:"p3",t:"Thu 23:40",title:"From Saverio",sc:"osp"},
  {id:"p4",t:"Thu",title:"Photo properties",sc:"meta"},
  {id:"h1",t:"Wed",title:"Access log",sc:"log",lock:"album"},
  {id:"h2",t:"Thu",title:"In the porter's lodge",sc:"bon",lock:"album"}],
 pins:{album:"0214",sis:"2310",note:"4522"},
 events:[{id:"a",q:3,kind:"sms",from:"Totò · porter's lodge",text:"Editor, it's Totò. I just wanted to say that on Thursday evening I saw Mr Cangemi go into the garage around nine. If needed I'll tell the carabinieri."},
         {id:"b",q:8,kind:"call",from:"Saverio",lines:["\"Editor? It's Saverio. I'm still at the hospital with my father.\"","\"I only open the file from my laptop, never from the newsroom. I wrote that password on a post-it years ago, under the keyboard in the porter's lodge, when I worked there in the summers.\"","\"Who said they saw me in the garage?\""]}],
 qs:[
  {t:"16",q:"How many messages did Giulia send Saverio without an answer?",a:["16","sedici|sixteen"],show:"Sixteen",hint:"Count them, or read the last one.",news:"Saverio only replies at 23:40. Too late."},
  {t:"Policlinico",q:"Why wasn't Saverio answering?",any:["policlin|policlinic","ospedal|hospital","padre|father","papa|dad","cardiolog"],show:"He was at the Policlinico with his father",hint:"He replied, and sent a photo.",news:"Three nights with no signal. A false trail starts to fall apart."},
  {t:"02:14",q:"At what time of night was the notes file being opened?",all:["0214"],show:"At 02:14",hint:"The document system wrote it down, but the email is locked.",news:"With Saverio's account."},
  {t:"PORTINERIA-01",q:"From which workstation?",any:["portineri|porter|lodge"],show:"From the porter's lodge computer",hint:"Same email.",news:"Saverio only works from his laptop."},
  {t:"Totò",q:"Who's in the porter's lodge at night?",any:["toto","custod|caretaker|porter","lo verde"],show:"Totò, the caretaker",hint:"The personnel office has the shifts.",news:"10 PM to 6 AM, every night except Monday. Now you've recovered a message Totò deleted.",unlock:"tot"},
  {t:"2024",q:"The photo of \"Saverio with the chief of staff\" that Totò sent: when was it really taken?",any:["2024","settembr|september","anno scorso|last year"],show:"On 14 September 2024, not \"this morning\"",hint:"Giulia checked the photo's properties.",news:"Totò lied to frame Saverio."},
  {t:"in the garage",q:"Where did Totò tell Giulia that Saverio was waiting for her?",any:["garag|garage"],show:"Down in the garage",hint:"A deleted message, recoverable if you know who was in the porter's lodge.",news:"The garage camera has been broken since September."},
  {t:"4500",q:"How much did Totò receive, according to the printout forgotten at the porter's lodge?",a:["4500","4.500","4500 euro|4500 euros","4.500 euro|4,500 euros","4.500 €"],show:"€4,500, from the chief of staff's office",hint:"A forgotten printout, hidden.",news:"The money from the sold notes."},
  {t:"23:10",q:"At what time did the council meeting the councillor was at end?",all:["2310"],show:"At 23:10",hint:"The council wrote down the time.",news:"The councillor was live on stream. Another false trail."},
  {t:"t",q:"Who killed Giulia?",o:[["s","Saverio, the colleague"],["t","Totò, the caretaker"],["a","The councillor"],["f","Fabio, the ex-husband"],["r","Rosalba, the news editor"]],a:"t",show:"Totò, the caretaker",hint:"Where was the access coming from, and who sent her to the garage?",news:""}],
 win:{title:"Giulia was killed by Totò, the newsroom caretaker.",
  steps:["Saverio wasn't answering because he was at the Policlinico with his father.","The night-time access to the file, with Saverio's account, came from the porter's lodge computer. At night the porter's lodge is Totò's.","Saverio's password was on an old post-it under the porter's lodge keyboard.","The photo \"from this morning\" that Totò sent Giulia was from September 2024. At 21:05 he wrote to her that Saverio was waiting for her in the garage, where the camera is broken.","In the porter's lodge there was a printout: €4,500 from the councillor's chief of staff's office."],
  end:"The editor takes everything to the prosecutor. Totò is arrested at dawn as he opens the newsroom door, coffee in hand. Saverio returns to work after the funeral, sits at Giulia's desk and opens the file. The waste investigation comes out ten days later, with two bylines."}
});
})();
