(function(){
/* Omicidi 10: La cliente perfetta (Firenze). Soluzione: il cliente, il marito Tommaso. La seguiva con un'app nascosta e ha preso l'appuntamento alla villa con un numero usa e getta. */
const SC={
 villa:()=>LIB.obj("#cfe3c9","🏛️","The Fiesole villa, for sale"),
 tom:()=>LIB.two("#8fb3c9","#7a3b5a","#1f3a66","With Tommaso, anniversary"),
 fl:()=>LIB.obj("#f3e3e8","💐","At the agency, from Mr Baroni"),
 ag:()=>LIB.group(4,"The agency, October toast","#b0764a"),
 con:()=>LIB.doc("Tenancy agreement","#33658a",["Tenant: Chiara Landi","sole name on the lease","Start date: 1 December","Signed on 10 November"]),
 app:()=>LIB.doc("Hidden apps · 1","#a02822",["\"Locate\"","Installed on 12 February","Shares location with:","Tommaso"])
};
const MAP=LIB.map({name:"Stylised map of Firenze and Fiesole",
 water:[["M0 190Q90 176 170 190Q250 206 400 172",14]],
 parks:[`<ellipse cx="290" cy="40" rx="80" ry="34" fill="#d7e2c9"/>`],
 roads:["M20 130H380","M60 90V180","M140 70V180","M210 60V186","M290 70V176","M210 60L290 30"],
 labels:[[190,116,"Duomo"],[96,88,"S. M. Novella"],[306,94,"Campo di Marte"],[270,26,"Fiesole"],[62,210,"San Frediano"],[150,236,"Boboli"]],
 pins:[[296,36,"#d43d55","villa, Thu 18:00",-90,18],[214,144,"#33658a","agenzia",9,4],[330,116,"#33658a","casa",9,4]]});

LIB.add(30,["The perfect client","Tommaso wants justice for his wife Chiara","Firenze"],{
 map:MAP,scenes:SC,owner:"Chiara Landi",time:"10:40",date:"Mon 17 Nov",homeDate:"Monday 17 November",
 appIds:"msg tel mail gal map cal note drive",extraApps:[["casa","Home","home","#ff8f6b,#d9482f"]],
 late:"Tommaso has called back: he wants the phone back right away, he's changed his mind about the investigation.",
 brief:"Tommaso has brought you the phone of his wife Chiara Landi, 36, an estate agent in Firenze. On Thursday at 6 PM she had an appointment to show an empty villa in Fiesole. She was found there on Friday morning. Her phone was at the agency, charging.",
 quote:"\"There was a client who was hounding her: flowers at the agency, messages at all hours. And a colleague who envied her commissions. On Thursday I was at the gym, as always. I want the name of whoever gave her that appointment. I want justice.\"",
 chats:[
  {id:"tom",name:"Tommaso",sub:"Husband",m:[
   ["Thu 12:00",0,"Where are you having lunch?"],
   ["Thu 12:05",1,"At the agency."],
   ["Thu 12:06",0,"I know. I wanted to see if you'd tell me."],
   ["Thu 16:40",0,"Working late tonight?"],
   ["Thu 16:45",1,"I have a viewing in Fiesole at 6. Back by eight."]]},
  {id:"ferri",name:"Mr Ferri",sub:"351 555 0199",m:[
   ["Wed 21:10",0,"Good evening, I'm interested in the Fiesole villa. Can I see it on Thursday at 6? I'll come alone and would prefer there were no other visitors."],
   ["Wed 21:20",1,"Good evening Mr Ferri. Thursday at 6 is fine. Could you give me your full name and an ID for the agency?"],
   ["Wed 21:22",0,"I'll bring them tomorrow. See you tomorrow."]]},
  {id:"baroni",name:"Mr Baroni",sub:"",m:[
   ["Tue 23:10",0,"Chiara, did the roses arrive? When do you have a minute for me?"],
   ["Wed 09:00",1,"Mr Baroni, thank you but I'd ask you to write to me only about the flat."],
   ["Thu 07:30",0,"Understood, I apologise. I'm in London for work until Saturday, when I'm back I'll sign the offer and leave you in peace."]]},
  {id:"ilaria",name:"Ilaria",sub:"Colleague",m:[
   ["Thu 15:00",0,"The Fiesole villa should have been mine. But well done you. From 5:30 I'm at the notary's for the Bianchi completion, if you need me call after 7."],
   ["Thu 15:05",1,"Drinks on me, if I sell it."]]},
  {id:"guidi",name:"Count Guidi",sub:"",m:[
   ["Mon 10:00",0,"Dear signora, you're the only one with the keys to the villa. I'm in Montecatini taking the waters until the end of the month. At eighty-two I leave things to the young."],
   ["Mon 10:10",1,"Don't worry, Count."]]},
  {id:"meli",name:"Mr Meli",sub:"",m:[
   ["2024",0,"I've received the compensation. I consider the matter of the leak closed. All the best."],
   ["2024",1,"Thank you, Mr Meli."]]},
  {id:"nesi",name:"Mrs Nesi",sub:"",m:[
   ["10 Nov",0,"Chiara, the contract is registered. Keys on 1 December. Does your husband know you're moving out on your own?"],
   ["10 Nov",1,"Not yet. Please, if he calls, don't tell him anything."]]}
 ],
 lists:{
  casa:[
   {id:"x1",g:"Home alarm · Thursday",title:"Armed",sub:"17:20 · Tommaso",body:"Alarm armed at 17:20 with Tommaso's code: the house is empty."},
   {id:"x2",g:"Home alarm · Thursday",title:"Disarmed",sub:"19:40 · Tommaso",body:"Alarm disarmed at 19:40 with Tommaso's code."},
   {id:"x3",g:"Gym membership · family plan",title:"Thursday entries",sub:"None",body:"Tommaso: no entries on Thursday.\nLast entry: Tuesday at 18:10."},
   {id:"x4",g:"Device",title:"Hidden apps",sub:"1 app",meta:"Settings",body:"\"Locate\", installed on 12 February.\nIt doesn't appear on the home screen.\nShares this phone's location, in real time, with: Tommaso."}],
  mail:[
   {id:"m1",title:"Agency",sub:"Shared diary for Thursday",meta:"Thursday",body:"17:30 - 19:00 Ilaria: Bianchi completion at the notary's.\n18:00 Chiara: Fiesole villa, Mr Ferri (ID to be registered)."},
   {id:"m2",title:"Airline",sub:"Forwarded by Mr Baroni",meta:"Wednesday",body:"Firenze - London, Thursday 06:50. Return Saturday.\n\"So you can see I won't bother you any more. B.\""}],
  map:[
   {id:"g1",g:"Thursday",title:"Agency, centre",sub:"09:00 - 17:25",meta:"Visit",body:"The phone stayed at the agency, charging, from 17:25 onwards. Chiara left without it."}],
  cal:[
   {id:"c1",g:"This week",title:"Thu · Fiesole villa",sub:"18:00",body:"Mr Ferri. Alone."},
   {id:"c2",g:"December",title:"Mon 1 · Keys",sub:"",body:"Finally."}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the time of Thursday's appointment, four digits.\nNote below: the last four digits of Mr Ferri's number."},
   {id:"n2",title:"Why I'm leaving",lock:"note",body:"Tommaso always knows where I am.\nAt first I thought he cared. Then he started asking me just to see if I was lying.\nOn 1 December I'm leaving. I won't tell him beforehand: I'm afraid of how he'll react."}],
  drive:[
   {id:"d0",title:"Family backup",sub:"Protected",meta:"To open",body:"Old backups shared between the two phones.\nTo open them you need to know which app created them."},
   {id:"d1",u:"bk",title:"Tommaso's contacts, March backup",sub:"Contacts",meta:"Recovered",body:"Tommaso, personal.\nTommaso, office.\n\"Work SIM 2\": 351 555 0199.\nBackup created by the Locate app."}],
  tel:[
   {id:"t1",title:"351 555 0199",sub:"Wed 21:05 · incoming, 1 min"},
   {id:"t2",title:"Mrs Nesi",sub:"10 Nov · outgoing, 5 min"}]
 },
 photos:[
  {id:"p1",t:"ott",title:"Fiesole",sc:"villa"},
  {id:"p2",t:"giu",title:"With Tommaso",sc:"tom"},
  {id:"p3",t:"Tue",title:"Roses",sc:"fl"},
  {id:"p4",t:"ott",title:"Agency",sc:"ag"},
  {id:"h1",t:"10 Nov",title:"Mine",sc:"con",lock:"album"},
  {id:"h2",t:"9 Nov",title:"I found it",sc:"app",lock:"album"}],
 pins:{note:"0199",album:"1800"},
 events:[{id:"a",q:5,kind:"call",from:"Tommaso",lines:["\"So? Have you found Baroni? It's him, I'm telling you.\"","\"No need to look in the settings or the old backups, there's nothing there. Focus on the messages.\"","\"Can you hear me?\""]},
         {id:"b",q:10,kind:"sms",from:"Ilaria",text:"I don't know who has this phone. Chiara told me one thing only, last week: \"if anything happens to me, it isn't a client\".",}],
 qs:[
  {t:"18:00",q:"At what time was the appointment at the Fiesole villa?",all:["1800"],a:["18","alle 18|at 18","le 18|6 pm"],show:"At 6 PM",hint:"Calendar and chat.",news:"A viewing at an empty villa, at sunset, with a client she'd never seen."},
  {t:"0199",q:"The person who asked called himself \"Mr Ferri\". What are the last four digits of his number?",a:["0199","199"],show:"0199",hint:"They're under the chat name.",news:"He wrote on Wednesday evening, asked to be alone and never left any ID."},
  {t:"London",q:"Tommaso accuses Mr Baroni, the one with the flowers. Which city was he in on Thursday?",any:["londra|london","london|londra"],show:"In London",hint:"He writes it himself, and forwarded the ticket.",news:"06:50 flight, back Saturday. Persistent, but far away."},
  {t:"at the notary's",q:"And the colleague Ilaria? Where was she from 17:30 to 19:00?",any:["notai|notar","rogito|completion"],show:"At the notary's, for a completion",hint:"Chat and the agency diary.",news:"With clients and the notary as witnesses. And afterwards she wrote a sentence worth remembering."},
  {t:"Montecatini",q:"The owner of the villa, Count Guidi: where is he until the end of the month?",any:["montecatini"],show:"In Montecatini",hint:"Monday's message.",news:"Eighty-two, at the spa. Mr Meli settled his old dispute in 2024."},
  {t:"17:20",q:"Tommaso says he was at the gym on Thursday. At what time did he arm the home alarm on his way out?",all:["1720"],show:"At 17:20",hint:"There's a Home app with the alarm and the gym membership.",news:"He came back at 19:40. Fiesole is twenty-five minutes away."},
  {t:"nessuno",q:"How many gym entries are there for Tommaso on Thursday? If none, write NONE.",any:["nessun|none|nobody|no one","zero"],a:["0"],show:"None",hint:"Same app, family plan.",news:"The last entry is from Tuesday. The client who hired you lied to you about his alibi."},
  {t:"Locate",q:"There's a hidden app in the phone's settings. What's it called?",any:["localizza|locate"],show:"\"Locate\"",hint:"Home app, Device section.",news:"It doesn't appear on the home screen. Now that you know it, you've opened the old family backups in Drive.",unlock:"bk"},
  {t:"Tommaso",q:"Who does it share Chiara's location with, in real time?",any:["tommaso","marito|husband"],show:"With Tommaso",hint:"It's written under the app's name.",news:"\"I know. I wanted to see if you'd tell me.\" He wrote it himself, on Thursday at lunch."},
  {t:"febbraio",q:"Since which month?",any:["febbraio|february"],show:"Since February",hint:"Installation date.",news:"Nine months. He knew where she was every day: including 10 November, at Mrs Nesi's."},
  {t:"Work SIM 2",q:"In Tommaso's contacts backup there's the number ending in 0199. What name is it saved under?",any:["sim","lavoro|work"],show:"\"Work SIM 2\"",hint:"Open the recovered backup in Drive.",news:"\"Mr Ferri\" doesn't exist. The number is a second SIM belonging to Tommaso."},
  {t:"1 December",q:"There's a contract signed by Chiara in the private album. From what date does it start? Day and month.",a:["1 dicembre|1 december","1° dicembre|1st december","primo dicembre|first of december","1 dic|1 dec","1/12","01/12","dal 1 dicembre|from 1 december","lunedì 1 dicembre|monday 1 december"],show:"From 1 December",hint:"The album code is the time of the appointment.",news:"A flat in her name only. In the album there's also the screenshot of the hidden app: she'd discovered it on 9 November."},
  {t:"where I am",q:"In the protected note Chiara explains why she's leaving. What does Tommaso \"always know\"?",any:["dove|where"],show:"Where she is",hint:"The code is the last four digits of Mr Ferri's number.",news:"\"I won't tell him beforehand: I'm afraid of how he'll react.\" He'd already seen it on the map."},
  {t:"t",q:"Who did it?",o:[["b","Mr Baroni"],["i","Ilaria, the colleague"],["g","Count Guidi"],["m","Mr Meli"],["t","Tommaso, the husband: your client"],["n","Mrs Nesi"],["f","A real Mr Ferri, never identified"]],a:"t",show:"Tommaso, your client",hint:"Whose number made the appointment?",news:""}],
 win:{title:"It was Tommaso. You were hired by the killer.",
  steps:["Since February Tommaso had been tracking Chiara with a hidden app on her phone.","On 10 November he saw her sign a tenancy agreement in her name only, starting 1 December.","On Wednesday evening a \"Mr Ferri\" asked to see the villa alone: the number is a second SIM belonging to Tommaso.","On Thursday Tommaso left home at 17:20 and came back at 19:40. He never went into the gym.","Baroni was in London, Ilaria at the notary's, the count in Montecatini."],
  end:"You don't give the phone back to Tommaso. You take it to the police, with the backup open on the \"Work SIM 2\" line. From this case on you read what a client says twice before believing it."}
});
LIB.tune(30,e=>{
 LIB.clean(e);e.map=LIB.nopins(e.map);
 e.lists.casa.find(x=>x.id==="x4").lock="app";
 e.pins={album:"1800",app:"1720",note:"0112"};
 e.locks={album:{hint:"The time of the appointment at the villa."},app:{name:"Protected setting",hint:"The time the house was left empty."},note:{hint:"The day I would have got the keys, then the day he started tracking me."}};
 e.spots=[
  {id:"s1",x:214,y:144,label:"Agency",title:"Estate agency",sub:"Centre · ★ 4.3",body:"Chiara left her phone charging on the desk at 17:25."},
  {id:"s2",x:296,y:36,label:"Villa in Fiesole",title:"Villa of the Counts Guidi",sub:"For sale",body:"Unoccupied until the end of the month. The gate opens with the code the agency gives the client."},
  {id:"s3",x:330,y:116,label:"Home",title:"Chiara and Tommaso's home",sub:"",body:"Alarm with personal codes. The neighbour says that on Thursday Tommaso went out by car, not in a tracksuit."}];
 LIB.hints(e,["The agency diary.","The mystery client had a number.","The flower man was far away.","The colleague was at a notary's.","The villa's owner is far away.","The house knows when it was left empty.","The gym counts entries.","The settings hide something, under lock and key.","Who is the location shared with?","Since when?","An old contacts backup.","A hidden contract.","Chiara wrote why she was leaving.","Who always knew where she was, and had an extra number?"]);
});
})();
