(function(){
/* Omicidi 2: Allergia (Torino). Soluzione: Noemi, la giovane cameriera di sala che tutti adorano.
   Elena aveva scoperto che rubava bottiglie di Barolo dalla cantina e le rivendeva online; lunedì voleva parlarle.
   Sabato alle 16:10 Noemi, sola in osteria ad aprire la sala, ha cambiato l'olio nella lista della spesa dal tablet della cucina, dove è collegato il profilo di Dario. Alle 18:10 ha chiesto dove fosse la penna salvavita, poi l'ha spostata.
   False piste: il sous-chef Dario (furioso per il locale nuovo, ma alle 16:10 era al mercato) e il marito Sandro (con l'amante a Moncalieri).
   Codici: album = 14 bottiglie + annata 16 = 1416; voce della lista = 12 coperti + primo alle 21 = 1221; nota = 85 (prezzo dell'annuncio) + 10 (minuti della modifica) = 8510. */
const SC={
 kit:()=>LIB.obj("#e9dfd0","🍳","The kitchen brigade before service"),
 san:()=>LIB.two("#8fb3c9","#7a3b5a","#1f3a66","With Sandro, Superga"),
 menu:()=>LIB.doc("Private dinner · Villa Morelli","#7a3b5a",["12 covers · Saturday 8:30 PM","First course: tajarin, raw oil dressing","at 21:05","Chef: Elena Riva"]),
 mer:()=>LIB.shot("Dario",["I'm at the market, endless queue","(photo from 16:05, Porta Palazzo)"]),
 noe:()=>LIB.two("#e9dfd0","#7a3b5a","#f0a63a","Noemi, our front-of-house star"),
 ann:()=>LIB.doc("Online listing · screenshot","#a02822",["Barolo 2016, single bottle","€85, same-day shipping","seller: noemi_t","(found by Elena on Thursday)"]),
 bot:()=>LIB.obj("#f0d9a0","🫙","On the pass, no label · 20:50")
};
const MAP=LIB.city("Torino",[[40,52,"Porta Palazzo"],[132,132,"Centre"],[276,132,"San Salvario"],[40,232,"Crocetta"],[300,40,"Hills"],[200,200,"Moncalieri →"]],[]);

LIB.add(22,["Allergy","Sandro is a suspect in the death of his wife Elena","Torino"],{
 map:MAP,scenes:SC,owner:"Elena Riva",time:"10:05",date:"Mon 17 Nov",homeDate:"Monday 17 November",
 appIds:"msg tel mail gal map cal note",extraApps:[["spesa","Shopping","work","#4fb3a5,#22705f"]],
 late:"The carabinieri came to collect the phone. Sandro couldn't keep it any longer.",
 brief:"Sandro has brought you the phone of his wife Elena Riva, 44, a chef. On Saturday evening, during a private dinner at a villa in the hills, she had an allergic reaction and died before the ambulance arrived. In half an hour the phone has to be handed to the carabinieri.",
 quote:"\"Elena had always been allergic and in the kitchen she checked everything twice. Now they're looking at me, because I have someone else and everyone knows it. Or at Dario, her deputy, who was furious because she was opening a restaurant without him. But I wasn't even there on Saturday. Help me work out who.\"",
 locks:{
  album:{hint:"The bottles missing from the cellar, then the vintage."},
  lis:{name:"Protected item",hint:"The dinner covers, then the time of the first course."},
  note:{hint:"The price in that listing, then the minutes of the edit."}},
 chats:[
  {id:"sandro",name:"Sandro",sub:"Husband",m:[
   ["Sat 19:40",0,"I'll be late tonight too, don't wait up."],
   ["Sat 19:45",1,"I know where you're being late, Sandro. We'll talk on Sunday."]]},
  {id:"dario",name:"Dario",sub:"Sous-chef",m:[
   ["Fri 23:10",0,"I heard about the new restaurant. After eight years I hear it from Giorgio."],
   ["Fri 23:16",0,"Without me you wouldn't even have a star to lose. We'll see how long it lasts."],
   ["Sat 15:30",0,"I'll pick up the shopping at the market, you focus on the braised beef."],
   ["Sat 16:05",0,"I'm at the market, endless queue. I'll send you the photo."],
   ["Sat 21:22",0,"Look for the pen in Elena's car, it's not in the locker!"]]},
  {id:"noemi",name:"Noemi front of house",sub:"",m:[
   ["Sat 15:55",0,"Chef, I'll open the osteria at 4 to set up the dining room and load the van, as always!"],
   ["Sat 18:10",0,"Chef, the pen's always in locker 3, right? I'm asking for the safety sheet."],
   ["Sat 18:12",1,"Always there. I only have one, don't move it."],
   ["Sat 21:20",0,"Locker 3 is empty!! Where's the pen??"]]},
  {id:"beppe",name:"Beppe supplier",sub:"",m:[
   ["Sat 16:40",0,"Chef, delivered to Dario at the market stall. There was a litre of peanut oil on the list, so I put it in. Odd for you, but that's what the list says."]]},
  {id:"giorgio",name:"Giorgio",sub:"Partner",m:[
   ["Fri 18:00",0,"Preliminary contract signed. Thirty per cent for me. I hinted at it to Dario, I hope I haven't caused any damage."]]}
 ],
 lists:{
  spesa:[
   {id:"x0",g:"Shared list · Saturday dinner",title:"Oil for the raw dressing",sub:"Edited Saturday",lock:"lis",body:"Original item, added by Elena on Thursday: \"sunflower oil, 1 L\".\nEdited Saturday at 16:10 from Dario's profile.\nDevice: Kitchen tablet (osteria)."},
   {id:"x1",g:"Shared list · Saturday dinner",title:"Fresh tajarin",sub:"Added by Elena",body:"2 kg. No edits."},
   {id:"x3",g:"Connected devices",title:"Kitchen tablet (osteria)",sub:"Profile: Dario",body:"The tablet always stays in the kitchen, on the counter. Dario has never logged out."}],
  mail:[
   {id:"m1",title:"Villa Morelli",sub:"Private dinner confirmation",meta:"Thursday",body:"Saturday at 8:30 PM, twelve covers.\nFirst course served at 21:05 as per the running order."},
   {id:"m2",title:"Cellar inventory",sub:"Elena's sheet",meta:"Thursday",body:"Barolo 2016: on record 36, in the cellar 22. 14 bottles missing.\nWho has the cellar keys: Elena, Noemi (for service)."}],
  map:[
   {id:"g1",g:"Timeline · Saturday",title:"Villa in the hills",sub:"17:30 - 21:40",body:""},
   {id:"g2",g:"Shared location · family",title:"Sandro",sub:"Moncalieri, 20:10 - 23:00",body:"The villa is 14 kilometres away."}],
  cal:[
   {id:"c1",g:"This week",title:"Sat · Morelli dinner",sub:"20:30",body:"Noemi opens the osteria at 4."},
   {id:"c2",g:"This week",title:"Mon · Talk to N.",sub:"15:00",body:"The bottles. Before going to the carabinieri."}],
  note:[
   {id:"n1",title:"Safety",body:"Allergy: peanuts, even traces.\nAdrenaline pen: kitchen locker 3, only one."},
   {id:"n2",title:"Monday",lock:"note",body:"On Monday I'll talk to Noemi about the bottles. I saw them for sale under her name.\nI'm fond of her, she's good. I'll ask her to pay back the money and leave, without reporting her.\nDario, on the other hand, I have to tell he's not coming to the new place. I don't know which of the two is harder."}],
  tel:[
   {id:"t1",title:"Giorgio",sub:"Fri 17:50 · incoming, 8 min"}]
 },
 spots:[
  {id:"s1",x:132,y:120,label:"Osteria Riva",title:"Osteria Riva",sub:"Centre · ★ 4.4",body:"Closed to the public on Saturday afternoons. From 4 PM the only people inside are those setting up the dining room and loading the van."},
  {id:"s2",x:50,y:66,label:"Porta Palazzo",title:"Porta Palazzo Market",sub:"★ 4,5",body:"Review by Beppe: \"On Saturday afternoons cooks pick up their shopping here at the stall. Very long queue, at least half an hour.\""},
  {id:"s3",x:300,y:52,label:"Villa Morelli",title:"Villa Morelli",sub:"Hills",body:"Kitchen on the ground floor. Staff leave jackets and bags in the lockers in the corridor."},
  {id:"s4",x:200,y:212,label:"Moncalieri",title:"Trattoria del Castello",sub:"Moncalieri · ★ 4.1",body:"Review: \"Saturday evening a couple at table 4: him with a wedding ring, her without.\""}],
 photos:[
  {id:"p1",t:"Sat 17:50",title:"Brigade",sc:"kit"},
  {id:"p2",t:"mag",title:"With Sandro",sc:"san"},
  {id:"p3",t:"Thu",title:"Menu",sc:"menu"},
  {id:"p4",t:"Sat 16:05",title:"From Dario",sc:"Wed"},
  {id:"p5",t:"estate",title:"Noemi",sc:"noe"},
  {id:"h1",t:"Thu",title:"Found online",sc:"ann",lock:"album"},
  {id:"h2",t:"Sat 20:50",title:"What oil is it?",sc:"bot",lock:"album"}],
 pins:{album:"1416",lis:"1221",note:"8510"},
 events:[{id:"a",q:3,kind:"sms",from:"Noemi front of house",text:"Sandro, it's Noemi. I heard they're looking at Dario. He was furious with the chef, we all know it. I don't want to believe it."},
         {id:"b",q:8,kind:"call",from:"Dario",lines:["\"Sandro? ...No? Listen, whoever you are.\"","\"At four I was at the market with Beppe, there's even a photo. Everyone uses that tablet in the kitchen, my profile's always on it.\"","\"I hated Elena, on Saturday. But not like this.\""]}],
 qs:[
  {t:"arachidi",q:"What was Elena allergic to?",any:["arachid|peanut"],show:"Peanuts",hint:"She wrote it herself.",news:"Even traces. And she had only one adrenaline pen."},
  {t:"Dario",q:"On the shopping list the oil was changed. From which profile?",any:["dario"],show:"From Dario's profile",hint:"The list has a history, locked.",news:"The deputy furious about the new restaurant. Case closed, it seems."},
  {t:"16:10",q:"At what time was the edit made?",all:["1610"],show:"At 16:10",hint:"Same item.",news:"Four hours before the dinner."},
  {t:"tablet",q:"From which device?",any:["tablet","cucina|kitchen"],show:"From the osteria's kitchen tablet",hint:"Same item, last line.",news:"A tablet always on the counter, with Dario's profile always logged in."},
  {t:"mercato",q:"Where was Dario at 16:10?",any:["mercat|market","palazzo"],show:"At Porta Palazzo market",hint:"He sent proof, and the supplier confirms it.",news:"Photo at 16:05, pick-up with Beppe at 16:40. He couldn't have touched the tablet in the osteria."},
  {t:"Noemi",q:"Who was in the osteria at 16:10?",any:["noemi"],show:"Noemi, opening up the dining room",hint:"Someone always opens at 4.",news:"Alone, with the tablet on the counter."},
  {t:"Moncalieri",q:"The husband: where was he during the dinner?",any:["moncalier"],show:"In Moncalieri, with the other woman",hint:"The family shares locations.",news:"A terrible husband with an excellent alibi."},
  {t:"3",q:"Which locker was the adrenaline pen supposed to be in?",a:["3","tre|three","armadietto 3|locker 3","il 3|number 3"],show:"In number 3",hint:"Elena wrote it down, and someone asked.",news:"At 18:12 it was there. At 21:20 it was gone."},
  {t:"Noemi",q:"Who asked at 18:10 where the pen was?",any:["noemi"],show:"Noemi, \"for the safety sheet\"",hint:"A polite question, shortly before the dinner.",news:"And at 21:20 she was the one who raised the alarm."},
  {t:"14",q:"How many bottles of Barolo are missing from the cellar?",a:["14","quattordici|fourteen"],show:"14",hint:"Elena kept an inventory.",news:"The cellar keys are held by Elena and Noemi."},
  {t:"noemi_t",q:"Under what name were they being sold online?",any:["noemit"],show:"\"noemi_t\"",hint:"Elena had found a listing. It's hidden.",news:"On Monday Elena wanted to talk to her. \"Before going to the carabinieri.\""},
  {t:"n",q:"Who did it?",o:[["s","Sandro, the husband"],["d","Dario, the sous-chef"],["n","Noemi, the front-of-house waitress"],["b","Beppe, the supplier"],["g","Giorgio, the partner"],["x","Nobody: it was an accident"]],a:"n",show:"Noemi, the front-of-house waitress",hint:"Who could use the tablet at 16:10, knew about the pen and had something to lose on Monday?",news:""}],
 win:{title:"It was Noemi, the front-of-house waitress.",
  steps:["The oil was changed at 16:10 from the kitchen tablet, with Dario's profile always logged in.","At that time Dario was at the market: photo at 16:05, pick-up with Beppe at 16:40. Only Noemi was in the osteria.","At 18:10 Noemi asked where the pen was. At 21:20 the locker was empty, and she was the one who raised the alarm.","14 bottles of Barolo were missing from the cellar, for sale online as \"noemi_t\". On Monday Elena wanted to talk to her.","Sandro was in Moncalieri with another woman. Dario was furious, but had nothing to do with it."],
  end:"Sandro looks at Elena's note. \"She only wanted her to pay the money back,\" he says. \"Without reporting her.\" The carabinieri find the adrenaline pen in the pocket of a waitress's jacket, hanging in locker 7 at the villa. Dario goes to the funeral and cooks for everyone, in silence."}
});
})();
