(function(){
/* episodio 12: Lezioni private (Cagliari). Soluzione: Non tradisce. Paola prende lezioni di guida: a 44 anni non ha mai avuto la patente. */
const SC={
 shop:()=>LIB.obj("#f3e3e8","👗","Shop, autumn window"),
 quiz:()=>LIB.doc("Quiz · sheet 31","#2f6b4f",["Mistakes: 2 out of 30","Result: PASS","Previous sheets:","6 mistakes, then 3, then 2"]),
 enr:()=>LIB.two("#8fb3c9","#7a3b5a","#1f3a66","With Enrico, Poetto"),
 car:()=>LIB.car("#c0392b","DRIVING SCHOOL"),
 pink:()=>LIB.doc("Learner's permit","#d9708a",["Melis Paola","Category: B","Theory passed on 14 October","Valid 12 months"]),
 panda:()=>LIB.car("#f0a63a","from cousin Mauro")
};
const MAP=LIB.map({name:"Stylised map of Cagliari",
 water:[["M0 240Q150 200 260 240",40],["M330 120Q390 170 400 250",30]],
 parks:[`<ellipse cx="270" cy="110" rx="34" ry="24" fill="#d7e2c9"/>`,`<ellipse cx="50" cy="90" rx="40" ry="22" fill="#cfe0ea"/>`],
 roads:["M40 170H320","M110 60V200","M190 50V200","M260 140V210","M80 110H230","M260 140L330 100"],
 labels:[[120,54,"Castello"],[92,196,"Marina"],[170,104,"Villanova"],[236,84,"Monte Urpinu"],[280,190,"Bonaria"],[340,96,"Beach"],[20,70,"Lagoon"],[120,236,"Port"],[30,160,"Stampace"]],
 pins:[[150,130,"#33658a","Home",9,4],[120,180,"#33658a","negozio",9,-8],[286,120,"#d43d55","Tuesday 15-17",-30,26],[270,176,"#56666e","autoscuola",-60,-8]]});

EPISODES[12]={...LIB.apps("msg tel mail web gal map cal note bank"),
 n:12,timer:1800,map:MAP,scenes:SC,owner:"Paola Melis",time:"10:15",date:"Wed 19 Nov",homeDate:"Wednesday 19 November",
 brief:"Enrico has brought you the phone of his wife Paola, 44, a shop assistant in a clothes shop in Cagliari. She's at work and forgot her phone in her bag at home: the big one she uses on Tuesdays.",
 quote:"\"One-minute calls to a number I don't have in my contacts. Cash withdrawals every Tuesday, always the same amount. And every Tuesday a two-hour gap, from three to five. I read a message: \"Tuesday usual time, I'll bring the car\". Twenty years of marriage. Just tell me the name.\"",
 chats:[
  {id:"enrico",name:"Enrico",sub:"Husband",m:[
   ["Tue 14:40",0,"Shall I pick you up at 5?"],
   ["Tue 14:45",1,"No no, today I'm doing stocktaking until late. I'll get the bus back."],
   ["Tue 17:20",0,"The shop's phone is off the hook."],
   ["Tue 17:35",1,"We were in the stockroom."]]},
  {id:"gianni",name:"Gianni",sub:"",m:[
   ["Mon 18:00",0,"Tuesday usual time, I'll bring the car. This time we're doing the hill."],
   ["Mon 18:05",1,"Not the hill, please."],
   ["Mon 18:06",0,"Yes, the hill. Trust me, you know where to put your hands by now."],
   ["",2,"1 voice message deleted."],
   ["Tue 17:10",0,"Voice message (0:18): \"Paola, good hill start today. On reversing, though, you look at the steering wheel too much: mirrors, mirrors, mirrors. Next Tuesday just parking.\"","aut"]]},
  {id:"franco",name:"Franco",sub:"",m:[
   ["Mon 12:00",0,"I'll cover for you again on Tuesday afternoon. That's five: you pay for the sixth in pastries."],
   ["Mon 12:05",1,"You're a friend. I told the boss dentist."],
   ["Mon 12:06",0,"Five dentists in five weeks. You've got a difficult mouth."]]},
  {id:"mauro",name:"Mauro",sub:"",m:[
   ["Sun 19:00",0,"Cousin, I'll keep the Panda for you until Christmas. 2,500 and I'll throw in new tyres."],
   ["Sun 19:10",1,"Keep it. But not a word to Enrico."],
   ["Sun 19:11",0,"My lips are sealed. But learn to use it first 😄"]]},
  {id:"robi",name:"Robi",sub:"",m:[
   ["Sun 21:00",0,"Auntie, sheet 31: two mistakes! You're better than me and I got mine at nineteen."],
   ["Sun 21:05",1,"Thanks to my nephew who tests me. Shall we go over right of way on Thursday?"],
   ["Sun 21:06",0,"Thursday after dinner. Bring sweets."]]},
  {id:"lai",name:"Dr Lai",sub:"",m:[
   ["3 Oct",0,"Mrs Melis, the medical certificate is ready. Perfect eyesight, you can collect it at the surgery."],
   ["3 Oct",1,"Thank you doctor, I'll come by tomorrow."]]}
 ],
 lists:{
  mail:[
   {id:"m1",title:"Bonaria Driving School",sub:"Enrolment receipt",meta:"29 September",body:"Enrolment in the category B course: €120.00.\nLessons: €28.00 an hour, to be paid in cash to the instructor.\nFor information: 070 555 0142.\nThe owner, Mr Piras"},
   {id:"m2",title:"Bonaria Driving School",sub:"Driving test",meta:"17 November",body:"Dear Mrs Melis, your driving test is scheduled for Thursday 4 December at 9:30.\nExaminer: Eng. Sanna.\nPlease attend with your instructor Gianni."},
   {id:"m3",title:"Motor Vehicle Office",sub:"Theory test result",meta:"14 October",body:"Theory test passed on 14 October.\nThe learner's permit is valid for twelve months."}],
  map:[
   {id:"g1",g:"Timeline · Tuesday 18",title:"Shop, Marina",sub:"09:00 - 14:50",meta:"Visit",body:"In the shop until 14:50."},
   {id:"g2",g:"Timeline · Tuesday 18",title:"Monte Urpinu, hill roads",sub:"15:05 - 17:05",meta:"Moving",body:"Two hours in a car, at low speed.\nMany stops and starts, three U-turns, a long stop in a car park."},
   {id:"g3",g:"Timeline · Tuesday 18",title:"Bonaria, a ground-floor office",sub:"17:08 - 17:15",meta:"Visit",body:"Seven minutes."}],
  bank:[
   {id:"b1",g:"Withdrawals",title:"Cash withdrawal",sub:"Tue 18 Nov · − €56.00"},
   {id:"b2",g:"Withdrawals",title:"Cash withdrawal",sub:"Tue 11 Nov · − €56.00"},
   {id:"b3",g:"Withdrawals",title:"Cash withdrawal",sub:"Tue 4 Nov · − €56.00"},
   {id:"b4",g:"Withdrawals",title:"Cash withdrawal",sub:"Tue 28 Oct · − €56.00"},
   {id:"b5",g:"Withdrawals",title:"Cash withdrawal",sub:"Tue 21 Oct · − €56.00"},
   {id:"b6",g:"Payments",title:"Bonaria Driving School",sub:"29 Sep · − €120.00"}],
  cal:[
   {id:"c1",g:"November",title:"Every Tuesday · G.",sub:"15:00 - 17:00",body:"Since 21 October. At the shop: dentist."},
   {id:"c2",g:"December",title:"Thu 4 · THE DAY",sub:"09:30",body:"Then go and pick Enrico up from work."},
   {id:"c3",g:"Reminder",title:"Learner's permit in bag",sub:"Every Tuesday",body:"No driving without it."}],
  web:[
   {id:"w1",g:"History",title:"hill start without stalling the engine",sub:"Mon 22:10"},
   {id:"w2",g:"History",title:"driving licence at 44 is it too late",sub:"28 Sep"},
   {id:"w3",g:"History",title:"category b licence quiz right of way",sub:"Sun 21:30"}],
  note:[
   {id:"n1",title:"Tuesday bag",body:"Learner's permit, glasses, cash.\nPrivate album: what I withdraw on Tuesdays, written twice.\nThe note below: day and month of the test."},
   {id:"n2",title:"For Enrico",lock:"note",body:"For twenty years I've told everyone I don't like driving.\nThe truth is I never got my licence, and the more time passed the more ashamed I felt.\nOn 4 December I'm coming to pick you up from work. I'm driving."}],
  tel:[
   {id:"t1",title:"070 555 0142",sub:"Mon 17:55 · outgoing, 1 min"},
   {id:"t2",title:"070 555 0142",sub:"10 Nov · outgoing, 1 min"},
   {id:"t3",title:"070 555 0142",sub:"3 Nov · incoming, 1 min"},
   {id:"t4",title:"Enrico",sub:"Tue 17:18 · missed"}]
 },
 photos:[
  {id:"p1",t:"Mon",title:"Shop window",sc:"shop"},
  {id:"p2",t:"Sun 20:58",title:"Sheet 31",sc:"quiz"},
  {id:"p3",t:"lug",title:"With Enrico",sc:"enr"},
  {id:"p4",t:"Tue 15:02",title:"Off we go",sc:"car"},
  {id:"h1",t:"15 Oct",title:"Finally",sc:"pink",lock:"album"},
  {id:"h2",t:"Sun",title:"Mine",sc:"panda",lock:"album"}],
 pins:{note:"0412",album:"5656"},
 qs:[
  {t:"Bonaria Driving School",q:"The unknown number is 070 555 0142. Which business does it belong to?",any:["bonaria","autoscuola|driving school","scuolaguida|drivingschool"],show:"Bonaria Driving School",hint:"The same number appears at the bottom of a receipt in Mail.",news:"A driving school. Now that you know who's calling, you've recovered the deleted voice message in the chat with Gianni.",unlock:"aut"},
  {t:"56",q:"How many euros does Paola withdraw every Tuesday?",a:["56","56,00","56 euro|56 euros","56€"],show:"56 €",hint:"In Bank the withdrawals are all the same.",news:"Always 56, always in cash. The driving school wants lessons paid that way, to the instructor."},
  {t:"2",q:"How many hours of driving does she pay for with that money, each time?",a:["2","due|two","2 ore|2 hours","due ore|two hours"],show:"Two hours",hint:"The hourly rate is in the enrolment receipt. Divide.",news:"Two hours at €28 an hour: the same two-hour gap, from three to five."},
  {t:"10",q:"How many hours of driving has she done so far, in total?",a:["10","dieci|ten","10 ore|10 hours","dieci ore|ten hours"],show:"Ten hours",hint:"Count the Tuesdays with a withdrawal and multiply.",news:"Five Tuesdays, since 21 October. And Franco has covered five shifts for her too."},
  {t:"Monte Urpinu",q:"Where does she spend those two hours? Write the area.",any:["urpinu"],show:"On the roads of Monte Urpinu",hint:"Maps keeps yesterday's timeline.",news:"Stops, starts, U-turns, a car park. It's not a date: it's a lesson."},
  {t:"retromarcia",q:"In the recovered voice message, which manoeuvre does she still need to improve?",any:["retromarcia|revers"],show:"Reversing",hint:"Listen to Gianni right to the end.",news:"Gianni is the instructor. \"I'll bring the car\" because it's the one with dual controls."},
  {t:"14",q:"She's already passed the theory. On which day in October?",all:["14"],show:"14 October",hint:"There's an email from the Motor Vehicle Office.",news:"Passed first time. Since then she's kept the learner's permit in her bag."},
  {t:"2",q:"How many mistakes did she make on the last quiz sheet?",a:["2","due|two","2 errori|2 mistakes","due errori|two mistakes"],show:"Two",hint:"There's a photo in Gallery, and a message from the person who tests her.",news:"Six mistakes, then three, then two. She's still practising even though the theory test is passed."},
  {t:"nipote",q:"Who is Robi, who tests her after dinner?",any:["nipote|nephew"],show:"Her nephew",hint:"Look at what they call each other.",news:"A lad who got his licence at nineteen. First name to cross off."},
  {t:"4 December",q:"When is the driving test? Day and month.",all:["4","dic|dec"],show:"Thursday 4 December at 9:30",hint:"The driving school sent it by email.",news:"In the calendar she called it \"THE DAY\"."},
  {t:"esaminatore",q:"What role does Eng. Sanna have?",any:["esamin|examin"],show:"He's the examiner",hint:"It's in the same email.",news:"The engineer from the Motor Vehicle Office. Mr Piras, on the other hand, owns the driving school."},
  {t:"medical certificate",q:"Dr Lai writes that something \"is ready\". What?",any:["certificat"],show:"The medical certificate for the licence",hint:"Read his message.",news:"The eye test, at the beginning of October. Perfect eyesight."},
  {t:"5",q:"Franco jokes about \"dentists\". How many times has he covered for her at the shop?",a:["5","cinque|five","5 volte|5 times","cinque volte|five times"],show:"Five",hint:"He says so himself.",news:"Franco is her colleague. He knows everything and gets paid in pastries."},
  {t:"a Panda",q:"Mauro is \"keeping\" something for her until Christmas. What?",any:["panda","macchina|car","utilitaria|runabout"],show:"A Panda",hint:"He writes it himself.",news:"Her cousin is selling her her first car: 2,500 euros, new tyres included."},
  {t:"B",q:"The learner's permit is in the private album. For which licence category?",a:["b","categoria b|category b","patente b|licence b"],show:"Category B",hint:"The album code is the Tuesday amount, written twice.",news:"Next to it is the photo of the Panda, captioned \"Mine\"."},
  {t:"20",q:"In the protected note she explains everything. For how many years has she been hiding it?",a:["20","venti|twenty","20 anni|20 years","vent'anni|twenty years","venti anni|two decades"],show:"For twenty years",hint:"The code is the date of the test, day and month.",news:"\"On 4 December I'm coming to pick you up from work. I'm driving.\""},
  {t:"nessuno",q:"Gianni, Franco, Mauro, Robi, Dr Lai, Eng. Sanna, Mr Piras. Who is Paola's lover? If none, write NONE.",any:["nessun|none|nobody|no one"],show:"None",hint:"Instructor, colleague, cousin, nephew, doctor, examiner, owner.",news:"Seven men and a driving licence."},
  {t:"n",q:"The verdict for Enrico. A surprise that takes nothing away from the couple doesn't count as \"Hiding something else\".",o:[["t","Cheating"],["n","Not cheating"],["a","Hiding something else"]],a:"n",show:"Not cheating",hint:"What does Enrico lose from this secret?",news:""}],
 win:{title:"Paola isn't cheating on Enrico. She's learning to drive.",
  steps:["The unknown number belongs to Bonaria Driving School. Gianni is the instructor, and \"I'll bring the car\" is the dual-control car.","Every Tuesday Paola withdraws €56: two hours of driving at €28 an hour, on the roads of Monte Urpinu.","She passed the theory on 14 October and has her driving test on Thursday 4 December.","Her colleague Franco covers for her at the shop, her nephew Robi tests her, her cousin Mauro is keeping a Panda aside for her.","For twenty years she said she didn't like driving. She had never got her licence."],
  end:"Enrico laughs, then stops. \"Twenty years of driving her everywhere. I thought she liked being driven.\" He wipes his eyes. \"On 4 December I'll pretend I don't know anything. But I'll leave work half an hour early.\""}
};
LIB.tune(12,e=>{
 LIB.clean(e);e.map=LIB.nopins(e.map);
 const m2=e.lists.mail.find(x=>x.id==="m2");m2.lock="esa";m2.body+="\nReport at 9:40.";
 e.pins={album:"5656",esa:"1410",note:"5640"};
 e.locks={album:{hint:"What I withdraw on Tuesdays, twice."},esa:{name:"Protected mail",hint:"The day I passed the theory, then the month."},note:{hint:"What I withdraw on Tuesdays, then the minutes of the test time."}};
 e.spots=[
  {id:"s1",x:270,y:176,label:"Bonaria Driving School",title:"Bonaria Driving School",sub:"★ 4,8",body:"Review: \"Patient instructor, even with people who start late. Lessons on Tuesday afternoons.\""},
  {id:"s2",x:286,y:120,label:"Monte Urpinu",title:"Monte Urpinu",sub:"Hill roads",body:"Wide roads and little traffic: driving schools come here to practise manoeuvres."},
  {id:"s3",x:120,y:180,label:"Shop",title:"Paola's shop",sub:"Marina",body:"On Tuesdays she leaves at 3 PM. \"At the dentist\", she tells her colleagues."}];
 LIB.hints(e,["The unknown number has a name, somewhere.","The bank tells the story of the Tuesdays.","How many hours with that money?","Count the weeks.","The phone remembers where she drives around.","A recovered voice message.","The theory's already done.","The quiz sheets.","Who tests her at home?","An important date, under lock and key.","Who is the engineer?","The doctor has prepared something.","A colleague covers for her.","Someone is keeping a car for her.","The learner's permit is hidden.","Paola explains everything, under lock and key.","Go back over who they all are.","The verdict."]);
});
})();
