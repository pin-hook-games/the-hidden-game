(function(){
/* Furti 4: L'incasso del sabato (Bologna). Soluzione: Bruno, il cuoco, quello che difende Lucia.
   È rimasto dopo la chiusura «a pulire la cappa», è uscito dalla porta della cucina alle 0:58 con uno zaino, e lunedì ha versato 4.000 € di caparra per un food truck.
   Ha mandato a Lucia solo il fermo immagine di Elisa, per indirizzarla. False piste: Lucia (caparra in contanti) ed Elisa (fidanzato con debiti, ma pagati con i suoi risparmi; in osteria due minuti, per il cappotto).
   Codici: album = minuti della chiusura (52) + minuti dell'uscita di Lucia (55) = 5255; registro telecamere = 02 retro + 03 cucina = 0203; nota = 10 (entrata di Elisa, album) + 58 (uscita dell'ultimo, registro) = 1058. */
const SC={
 cas:()=>LIB.doc("Till close · Saturday","#2f6b4f",["Cash: €4,800","Time: 23:52","Envelope in the safe","Signed: Lucia"]),
 sta:()=>LIB.group(5,"The staff of the Osteria Due Torri","#7a3b5a"),
 cap:()=>LIB.doc("Deposit receipt","#33658a",["Rental, Via del Pratello","Deposit: €1,200 cash","Received from: Lucia Monti","20 October"]),
 tip:()=>LIB.obj("#f0d9a0","🫙","The tip jar, one year"),
 cam:()=>LIB.doc("Still image · sent by Bruno","#a02822",["Back camera","Sunday 0:10","Elisa comes in","\"look who came in\""]),
 nic:()=>LIB.shot("@nico.vibes",["Debt paid off, starting from zero","thank you love, your savings 🖤"])
};
const MAP=LIB.city("Bologna",[[40,52,"Due Torri"],[132,132,"Pratello"],[276,132,"Santo Stefano"],[40,232,"Saragozza"],[300,40,"Gardens"],[200,200,"Boulevards"]],[]);

LIB.add(44,["Saturday's takings","Lucia is accused of taking 4,800 euros from the till","Bologna"],{
 map:MAP,scenes:SC,owner:"Lucia Monti",time:"16:00",date:"Tue 18 Nov",homeDate:"Tuesday 18 November",
 appIds:"msg tel mail gal map cal note social",
 late:"Lucia has to go to an interview for a new job. She's taking her phone back.",
 brief:"Lucia Monti, 26, a waitress at the Osteria Due Torri in Bologna, closed the till on Saturday night. On Sunday morning the envelope with the takings, 4,800 euros, was gone. The owner fired her. Lucia has given you her phone so you can find out who did it.",
 quote:"\"The owner says it was me, because last month I paid the deposit on my new flat in cash: it was my tips. Bruno, the cook, is the only one who stood up for me. He even sent me a still from the camera: after me, Elisa came in, the owner's daughter, who has a boyfriend up to his ears in debt. But I don't want to accuse anyone without reason.\"",
 locks:{
  album:{hint:"The minutes of the till close, then the minutes when I closed the door behind me."},
  tec:{name:"Camera log",hint:"The two cameras that look out the back, with a zero in front."},
  note:{hint:"When she came in, then when the last one left."}},
 chats:[
  {id:"tit",name:"Mr Gardini",sub:"Owner",m:[
   ["Sat 23:53",1,"Till closed. 4,800. Envelope in the safe. Goodnight!"],
   ["Sun 10:00",0,"Lucia, the safe is empty. Only you and I have the keys."],
   ["Sun 10:30",0,"And the cash deposit a month ago? Don't make me laugh. You're fired."]]},
  {id:"sta",name:"Due Torri staff",sub:"Group",m:[
   ["Sat 23:50",0,"Bruno: You lot go ahead, I'm staying to clean the hood. I'll lock the kitchen door."],
   ["Sat 23:58",0,"Elisa: Guys I left my coat at the osteria, I'll drop by and get it. Lucia, is the back door key still under the pot?"],
   ["Sat 23:59",1,"Yes, under the pot. Bruno's still inside, anyway."],
   ["Sun 11:00",0,"Bruno: What happened? Lucia would never steal."]]},
  {id:"bru",name:"Bruno",sub:"Cook",m:[
   ["Sun 12:00",0,"Lucia, I believe you. The safe key has always hung in the office, Elisa knows that too."],
   ["Sun 12:05",0,"The technician passed me a still from the back camera. Look who came in at ten past midnight. Don't tell Gardini it came from me, eh."],
   ["Sun 12:06",1,"But what time did you leave?"],
   ["Sun 12:20",0,"Right after you, more or less. I was shattered."]]},
  {id:"eli",name:"Elisa",sub:"Owner's daughter",m:[
   ["Mon",0,"Lucia, I'm so sorry. On Saturday I only came by for my coat, two minutes. Bruno was in the kitchen with loud music on."],
   ["Mon",0,"I know what you think of Nico. I paid off his debts, with my summer savings. Dad doesn't know."]]},
  {id:"pad",name:"Landlord",sub:"",m:[
   ["20 Oct",0,"Received the €1,200 deposit, thank you. Keys on the first of November."]]},
  {id:"mam",name:"Mum",sub:"",m:[
   ["Sun",0,"Darling, remember you opened the tip jar in front of me? It was more than a thousand euros."]]}
 ],
 lists:{
  social:[
   {id:"s1",g:"Post",title:"@nico.vibes · Monday",sub:"\"Debt paid off\"",body:"\"Debt paid off, starting from zero. Thank you love, your savings.\""},
   {id:"s2",g:"Post",title:"@bruno.cucina · Monday",sub:"\"Here we go!\"",body:"\"Deposit paid! In March Bruno su Ruote launches, my food truck. €4,000 and a dream.\"\nPhoto: him smiling in front of a white van."},
   {id:"s3",g:"Post",title:"@bruno.cucina · October",sub:"Story",body:"\"I'm just missing the last four thousand and then I'm quitting everything and opening my own place.\""}],
  mail:[
   {id:"m1",title:"Osteria Due Torri",sub:"Letter of dismissal",meta:"Monday",body:"You are hereby dismissed for just cause: shortfall of €4,800 from the safe."},
   {id:"m2",title:"CCTV technician",sub:"Full log for Saturday night",meta:"today",lock:"tec",body:"As requested, the full camera log.\nT2 back · 0:10 a young woman enters · 0:12 leaves, with a coat in her hand.\nT3 kitchen · 0:40-0:55 lens covered by a cloth.\nT3 kitchen · 0:58 the kitchen door opens from inside: a man leaves with a rucksack, white apron."}],
  map:[
   {id:"g1",g:"Saturday timeline",title:"Osteria",sub:"17:00 - 23:55",body:""},
   {id:"g2",g:"Saturday timeline",title:"Home, Via del Pratello",sub:"0:15",body:""}],
  cal:[
   {id:"c1",g:"October",title:"20 Oct · Deposit",sub:"",body:""},
   {id:"c2",g:"Today",title:"Interview",sub:"17:00",body:""}],
  note:[
   {id:"n1",title:"To do",body:"Write to the technician for the full log\nAsk Elisa for a reference"},
   {id:"n2",title:"For Gardini",lock:"note",body:"Elisa came in at 0:10 and left at 0:12 with her coat.\nBruno stayed inside. He covered the kitchen camera and at 0:58 left with a rucksack.\nOn Monday he paid a €4,000 deposit for his van.\nAnd he only sent me the photo of Elisa.\nI trusted him more than anyone."}],
  tel:[
   {id:"t1",title:"CCTV technician",sub:"today 11:00 · outgoing, 6 min"}]
 },
 spots:[
  {id:"s1",x:170,y:60,label:"Osteria Due Torri",title:"Osteria Due Torri",sub:"Trattoria · ★ 4.6",body:"Three cameras: 1 dining room, 2 back, 3 kitchen. The kitchen door opens onto a side alley.\nReview: \"Bruno the cook is an artist. He stays late to clean everything.\""},
  {id:"s2",x:90,y:140,label:"Lucia's home",title:"Lucia's home",sub:"Via del Pratello",body:"Ten minutes' walk from the osteria."},
  {id:"s3",x:300,y:150,label:"Furgoni Emilia",title:"Furgoni Emilia",sub:"Used vans · ★ 4.0",body:"Review from Monday: \"A really nice cook left the deposit for a food truck all in cash, fifty-euro notes. Good luck!\""}],
 photos:[
  {id:"p1",t:"Sat 23:52",title:"Till close",sc:"cas"},
  {id:"p2",t:"estate",title:"Staff",sc:"sta"},
  {id:"p3",t:"20 Oct",title:"Deposit",sc:"cap"},
  {id:"p4",t:"ott",title:"Tips",sc:"tip"},
  {id:"h1",t:"Sun 12:05",title:"From Bruno",sc:"cam",lock:"album"},
  {id:"h2",t:"Mon",title:"Screenshot",sc:"nic",lock:"album"}],
 pins:{album:"5255",tec:"0203",note:"1058"},
 events:[{id:"a",q:3,kind:"sms",from:"Bruno",text:"Lucia, have you shown the still to anyone? Show it to your investigator. Elisa has problems, everyone knows it."},
         {id:"b",q:8,kind:"call",from:"CCTV technician",lines:["\"Ms Monti? Ah, no. Could you tell her something?\"","\"Her colleague the cook only asked me for the 0:10 still. He didn't want the rest.\"","\"I emailed her the whole log. Odd that he didn't ask for it too.\""]}],
 qs:[
  {t:"4800",q:"How much was in the till-close envelope?",a:["4800","4.800","4800 euro|4800 euros","4.800 euro|4,800 euros","4.800 €"],show:"4.800 €",hint:"Lucia documents everything, every evening.",news:"Envelope in the safe, at 23:52."},
  {t:"1200",q:"The cash deposit the owner throws in her face: how much was it?",a:["1200","1.200","1200 euro|1200 euros","1.200 euro|1,200 euros","1.200 €","milleduecento|twelve hundred"],show:"1.200 €",hint:"The landlord confirmed it.",news:"A month before the theft."},
  {t:"mance",q:"What money did she pay it with?",any:["manc|tip","barattol|jar"],show:"With a year of tips",hint:"Her mother was there.",news:"The owner's theory doesn't hold up."},
  {t:"Elisa",q:"Who wrote in the group that she'd drop by the osteria after closing?",any:["elisa"],show:"Elisa, the owner's daughter",hint:"The staff write each other everything.",news:"\"I left my coat.\" She's the one Bruno points to."},
  {t:"Bruno",q:"Who was still inside when Lucia left?",any:["bruno","cuoco|cook"],show:"Bruno, the cook",hint:"Someone had offered to lock up.",news:"\"I'm staying to clean the hood.\" But he told Lucia he left \"right after her\"."},
  {t:"0:10",q:"In the still Bruno sent Lucia, what time does Elisa come in?",all:["010"],show:"At 0:10",hint:"Lucia hid that image. The code is made of her own minutes.",news:"\"Look who came in.\" That's all Bruno asked the technician for."},
  {t:"0:12",q:"According to the full camera log, what time does Elisa leave?",all:["012"],show:"At 0:12",hint:"Someone sent everything, not just one frame. The cameras have numbers.",news:"Two minutes inside."},
  {t:"cappotto",q:"What is Elisa holding when she leaves?",any:["cappott|coat"],show:"Her coat",hint:"Same log.",news:"She really had come by for her coat."},
  {t:"0:58",q:"At what time does the kitchen door open from inside?",all:["058"],show:"At 0:58",hint:"The third camera saw little, but not nothing.",news:"A man leaves with a rucksack and a white apron. Before that, for a quarter of an hour, the lens was covered by a cloth."},
  {t:"risparmi",q:"Nico paid off his debt. With what money?",any:["risparm|saving","estat|summer"],show:"With Elisa's savings",hint:"Elisa confessed it to Lucia.",news:"Bruno's false trail falls away."},
  {t:"food truck",q:"What did Bruno pay a deposit for on Monday?",any:["food","truck","furgon|van","ruote|ruote|wheels"],show:"For his food truck, \"Bruno su Ruote\"",hint:"Bruno loves to tell the world about himself.",news:"€4,000 in cash, fifty-euro notes. In October he was missing \"the last four thousand\"."},
  {t:"b",q:"Who took the takings?",o:[["l","Lucia"],["e","Elisa, for Nico's debts"],["b","Bruno, the cook, who then pointed at Elisa"],["g","The owner, for the insurance"],["n","Nico"]],a:"b",show:"Bruno, the cook",hint:"Who was inside last, and who chose which image to show?",news:""}],
 win:{title:"The takings were taken by Bruno, the cook who was defending Lucia.",
  steps:["Lucia closed the till at 23:52 and left at 23:55. Bruno stayed inside \"to clean the hood\".","Bruno only sent her the still of Elisa at 0:10. In the full log Elisa leaves at 0:12, with her coat.","The kitchen camera was covered from 0:40 to 0:55. At 0:58 a man with a rucksack and apron leaves through the kitchen door.","On Monday Bruno paid a €4,000 cash deposit for his food truck.","Elisa paid off Nico's debts with her savings. Lucia paid her deposit with her tips."],
  end:"Lucia sends Mr Gardini the technician's log and Bruno's post. Gardini doesn't reply for two days. On the third he writes: \"Come back, if you want. And I'm sorry.\" Bruno never shows up in the kitchen again. The white van stays at the dealer's, with a sign: \"Deposit seized.\""}
});
})();
