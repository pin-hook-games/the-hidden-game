(function(){
/* Omicidi 8: Il turno di Sara (Napoli). Soluzione: Pasquale, la guardia giurata del parcheggio P2.
   Le chiavi dell'armadio farmaci di notte restano al banco della guardia: era lui a prendere le fiale e a rivenderle. Sara lo aveva capito confrontando il registro delle chiavi con i suoi conteggi.
   Ha accusato Rosario dicendo di aver visto uscire la sua Panda alle 22:31: ma la Panda di Rosario è in officina da lunedì.
   False piste: il collega Rosario (scambi di turno per stare con Sara), il fidanzato Ciro (a Posillipo per una proposta), il signor Esposito.
   Codici: album = fiale lunedì 40 + mercoledì 31 = 4031; registro chiavi = ripiano 02 + fiale sparite 06 = 0206; nota = 50 (minuti dell'ultima foto, 21:50) + 14 (permesso della Panda, n. 14) = 5014. */
const SC={
 rep:()=>LIB.group(4,"The third floor, shift change","#33658a"),
 cir:()=>LIB.two("#9cc7d6","#7a3b5a","#33658a","With Ciro, Mergellina"),
 a1:()=>LIB.doc("Drug cabinet · Monday","#2f6b4f",["Shelf 2","vials on record: 40","Sara's photo, 21:45","(end-of-shift count)"]),
 a2:()=>LIB.doc("Drug cabinet · Wednesday 21:50","#a02822",["Shelf 2","vials on record: 31","expected: 37","6 missing"]),
 off:()=>LIB.doc("Officina Esposito · receipt","#55606b",["Grey Fiat Panda","plate covered","in for repair since Monday","collection due Friday"]),
 ann:()=>LIB.obj("#f0d9a0","💍","The ring Ciro wanted to give her")
};
const MAP=LIB.city("Napoli",[[40,52,"Vomero"],[132,132,"Hospital"],[276,132,"Centre"],[40,232,"Posillipo"],[300,40,"Capodimonte"],[200,200,"Port"]],[],[["M0 214Q200 176 400 226",60]]);

LIB.add(28,["Sara's shift","Sara's sister wants to know who was waiting for her in the car park","Napoli"],{
 map:MAP,scenes:SC,owner:"Sara Coppola",time:"12:00",date:"Fri 21 Nov",homeDate:"Friday 21 November",
 appIds:"msg tel mail gal map cal note drive",
 late:"The police asked for Sara's phone. Carmela had to hand it over.",
 brief:"On Wednesday evening Sara Coppola, 31, a nurse, was found dead in the hospital staff car park, after her shift. The security guard says he saw a colleague's Panda, Rosario's, speeding out. Her sister Carmela has brought you Sara's phone.",
 quote:"\"Rosario was always all over her, he kept asking to do shifts with her. The guard saw him run off. It all seems clear. But Sara had told me she was preparing a report for management, and she never told me who it was against.\"",
 locks:{
  album:{hint:"Monday's vials, then Wednesday's."},
  chi:{name:"Protected mail",hint:"The shelf, then the missing vials, with the zeros."},
  note:{hint:"The minutes of the last cabinet photo, then the Panda's permit number."}},
 chats:[
  {id:"ciro",name:"Ciro",sub:"Boyfriend",m:[
   ["Wed 22:05",0,"Love, what time are you getting here? The table's ready."],
   ["Wed 23:10",0,"Sara? I've called you nine times."]]},
  {id:"car",name:"Carmela",sub:"Sister",m:[
   ["Tue",0,"Ciro asked me your ring size. I'm saying no more!"]]},
  {id:"ros",name:"Rosario",sub:"Colleague",m:[
   ["Mon",0,"Sara, I asked for the night shift with you again. I know I'm a pain. I like you, that's all. I won't do it again."],
   ["Wed 20:00",0,"Tonight I'm getting the bus, the Panda's been at the mechanic's since Monday. See you Thursday."]]},
  {id:"pas",name:"Pasquale · security",sub:"Guard P2",m:[
   ["Wed 21:55",0,"Nurse, are you leaving the cabinet keys at the desk as usual? I'll take care of them tonight."],
   ["Wed 21:56",1,"Tonight I'm keeping them, Pasquale. I need to check something."],
   ["",2,"1 message deleted by Pasquale."],
   ["Wed 22:20",0,"Nurse, I'll wait for you at P2 to get the keys back, I have the log to sign.","pas"]]},
  {id:"dir",name:"Medical management",sub:"",m:[
   ["Tue",0,"Nurse Coppola, we'll expect you on Thursday at 9 with your report."]]}
 ],
 lists:{
  mail:[
   {id:"m1",title:"To medical management",sub:"Draft",meta:"Tuesday",body:"I am reporting repeated shortfalls of vials from shelf 2 of the drug cabinet on the third floor, always at night.\nI attach my counts and the key log."},
   {id:"m2",title:"Security office",sub:"Key log · October-November",meta:"Monday",lock:"chi",body:"At night the keys to the third-floor drug cabinet stay at the P2 guard desk.\nNight-time collections recorded: 9, all signed \"P. Iovine\" (security).\nOn the same nights, Sara's counts show shortfalls."},
   {id:"m3",title:"Parking permits",sub:"P2 staff",meta:"",body:"Permit no. 14: grey Fiat Panda, Amato Rosario, third floor."}],
  map:[
   {id:"g1",g:"Wednesday",title:"Hospital, third floor",sub:"Until 22:15",body:""},
   {id:"g2",g:"Shared location",title:"Ciro",sub:"Posillipo, 21:30 - 23:10",body:""}],
  cal:[
   {id:"c1",g:"Wednesday",title:"Shift",sub:"14 - 22",body:"Then Posillipo (I'm not supposed to know)."},
   {id:"c2",g:"Thursday",title:"Medical management",sub:"9:00",body:"Hand-deliver."}],
  drive:[
   {id:"d1",g:"Documents",title:"Counts",sub:"Sheet",body:"Vial shortfalls on the nights of 3, 7, 10, 12, 14, 17 and 19 November.\nLatest end-of-shift counts: Monday 40, Wednesday 31."}],
  note:[
   {id:"n1",title:"To do",body:"New shoes\nTop up bus pass"},
   {id:"n2",title:"Pasquale",lock:"note",body:"I thought it was Rosario, because he does nights. Then I looked at the log: at night it's always Pasquale who takes the keys.\nOn the same nights vials go missing. It's him.\nOn Thursday I'm taking it to management. Tonight I'm keeping the keys."}],
  tel:[
   {id:"t1",title:"Ciro",sub:"Wed 22:05 - 23:10 · 9 missed calls"}]
 },
 spots:[
  {id:"s1",x:132,y:120,label:"Hospital · P2",title:"Hospital · P2 car park",sub:"Staff",body:"Only one exit, with a barrier. The guard desk is next to it, and at night it also keeps the ward keys."},
  {id:"s2",x:40,y:220,label:"Posillipo",title:"Seafront restaurant",sub:"Posillipo · ★ 4.7",body:"Review: \"On Wednesday a young man waited until midnight with a ring on the table. She never came.\""},
  {id:"s3",x:276,y:150,label:"Officina Esposito",title:"Officina Esposito",sub:"Mechanic · ★ 4.4",body:"Review: \"I've had a nurse's Panda since Monday. It'll be ready Friday.\""}],
 photos:[
  {id:"p1",t:"ott",title:"The ward",sc:"rep"},
  {id:"p2",t:"estate",title:"With Ciro",sc:"cir"},
  {id:"p3",t:"Wed",title:"From Rosario",sc:"off"},
  {id:"p4",t:"Tue",title:"From Carmela",sc:"ann"},
  {id:"h1",t:"Mon 21:45",title:"Monday",sc:"a1",lock:"album"},
  {id:"h2",t:"Wed 21:50",title:"Wednesday",sc:"a2",lock:"album"}],
 pins:{album:"4031",chi:"0206",note:"5014"},
 events:[{id:"a",q:3,kind:"call",from:"Pasquale · security",lines:["\"Mrs Carmela? It's Pasquale, the guard.\"","\"I wanted to tell you I saw that guy's Panda clearly, at 22:31. Grey, speeding out.\"","\"...Oh, you're not the lady? Never mind.\""]},
         {id:"b",q:8,kind:"sms",from:"Rosario",text:"Carmela, it's Rosario. On Wednesday I left at 22:05 and took the 180 bus, I still have the ticket. My Panda has been at the mechanic's since Monday. I don't know what the guard saw, but it wasn't mine."}],
 qs:[
  {t:"22",q:"What time did Sara's shift end on Wednesday?",a:["22","alle 22|at 22","22:00","le 22|10 pm"],show:"At 10 PM",hint:"The shift has set hours.",news:"Then she was supposed to go to Posillipo."},
  {t:"Posillipo",q:"Her boyfriend Ciro, who called her nine times: where was he?",any:["posillip"],show:"In Posillipo, waiting for her",hint:"They share their location.",news:"With a ring on the table. A false trail."},
  {t:"6",q:"Sara counted the vials. How many were missing on Wednesday?",a:["6","sei|six"],show:"Six",hint:"Two photos of the cabinet, hidden.",news:"From shelf 2."},
  {t:"medical management",q:"Who was she about to hand the report to?",any:["direzion|management","sanitari|medical"],show:"Medical management, Thursday at 9",hint:"A draft and an appointment.",news:"Against whom?"},
  {t:"Rosario",q:"Whose is the grey Panda with permit no. 14?",any:["rosario","amato"],show:"Rosario Amato's",hint:"The car park permits.",news:"The guard says he saw it leave at 22:31."},
  {t:"officina",q:"Where was Rosario's Panda on Wednesday evening?",any:["officin|garage|workshop","meccanic|mechanic"],show:"At the garage, since Monday",hint:"Rosario had written it beforehand, and there's a receipt.",news:"Rosario went home by bus. The guard lied."},
  {t:"Pasquale",q:"Who keeps the drug cabinet keys at night?",any:["pasqual","guardi|guard","vigilanz|security","iovine"],show:"Pasquale, the P2 guard",hint:"The keys have a log. It's locked.",news:"Nine night-time collections, all his. On the same nights vials go missing."},
  {t:"the keys",q:"What did Pasquale want Sara to leave him at 21:55?",any:["chiav|key"],show:"The cabinet keys",hint:"Pasquale wrote to her.",news:"\"Tonight I'm keeping them.\" Now you've recovered the message Pasquale deleted.",unlock:"pas"},
  {t:"at P2",q:"Where does he arrange to meet her at 22:20?",any:["p2","parchegg|car park|parking"],show:"At the P2 car park, \"for the log\"",hint:"The recovered message.",news:"Sara left the ward at 22:15."},
  {t:"Thursday",q:"In the protected note: when did she want to take him to management?",any:["giov|thu"],show:"Thursday",hint:"Sara wrote his name.",news:"\"Tonight I'm keeping the keys.\""},
  {t:"p",q:"Who killed Sara?",o:[["r","Rosario, the colleague"],["c","Ciro, the boyfriend"],["p","Pasquale, the car park guard"],["e","Mr Esposito"],["x","A stranger"]],a:"p",show:"Pasquale, the guard",hint:"Who had the keys on the nights of the shortfalls, and who lied about the Panda?",news:""}],
 win:{title:"Sara was killed by Pasquale, the car park guard.",
  steps:["Vials were disappearing from the third-floor cabinet, always at night. Sara counted them and on Wednesday six were missing.","At night the cabinet keys stay at the P2 guard desk: nine collections, all by Pasquale, on the same nights as the shortfalls.","On Wednesday Sara kept the keys. At 22:20 Pasquale arranged to meet her at P2.","He said he saw Rosario's Panda leave at 22:31, but the Panda had been at the garage since Monday and Rosario was on the bus."],
  end:"Carmela takes the cabinet photos and the key log to the police. In Pasquale's locker, at the bottom of a holdall, there are thirty-two vials. Ciro returns the ring to the jeweller. Rosario asks to stop doing nights."}
});
})();
