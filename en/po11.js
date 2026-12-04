(function(){
/* Intrighi 11: Il concorso (Castelnuovo, comune inventato). Soluzione: Peppino Sanna, il custode del municipio, padrino di cresima del vincitore.
   La griglia (con l'errore «186 ter») l'ha scritta l'avv. Brunetti, ma la busta è stata sigillata alle 20 davanti alla segretaria e chiusa nella cassaforte della stanza 12.
   Alle 6:40 il custode ha aperto la cassaforte «per controllare l'allarme» e ha richiuso la busta con un nastro diverso; alle 7 prendeva il caffè con Luca Gatti.
   Falsa pista: Brunetti, socio di studio del padre del vincitore (e il sindaco).
   Codici: album = 0186; registro cassaforte = stanza 12, primo piano = 1201; nota = 20 (busta sigillata alle 20) + 40 (riaperta alle 6:40) = 2040. */
const SC={
 gra:()=>LIB.doc("Ranking · local police officer","#33658a",["Posts: 1","1. Luca Gatti · 30/30","2. Marta Villa · 27/30","3. Omar Fadda · 25/30"]),
 cen:()=>LIB.group(3,"Brunetti & Gatti law firm dinner · 2022","#b0764a"),
 ver:()=>LIB.doc("Hand-in record","#55606b",["Duration of the exam: 120 minutes","Gatti Luca: handed in after 20 minutes","Villa Marta: after 115 minutes","Chair: Brunetti, lawyer"]),
 bus:()=>LIB.doc("Question envelope · photo on file","#55606b",["Evening: red council tape","Morning: clear tape","seal with signatures moved","by one centimetre"]),
 cre:()=>LIB.two("#f0d9a0","#55606b","#33658a","Luca Gatti's confirmation, 2012, with his sponsor"),
 com:()=>LIB.doc("Winner's paper · question 4","#a02822",["\"... as provided by art. 186 ter","of the Highway Code...\"","(the right article is 186 bis)","Marking: correct"]),
 gri:()=>LIB.doc("Marking scheme · question 4","#a02822",["Expected answer:","\"art. 186 ter of the Highway Code\"","Written by: Brunetti, lawyer","the evening before the exam"])
};
const MAP=LIB.prov([]);

LIB.add(71,["The competition","Marta Villa wants to appeal against the winner","Castelnuovo"],{
 map:MAP,scenes:SC,owner:"Marta Villa",time:"16:00",date:"Mon 17 Nov",homeDate:"Monday 17 November",
 appIds:"msg tel mail gal map cal note",
 late:"Marta's lawyer is closing his office and has to file the appeal as it stands. Time's up.",
 brief:"Marta Villa, 28, came second in the competition for a local police officer post in Castelnuovo. There was only one post. She obtained access to the records and has given you her phone: everything she's collected is on it. The deadline for the appeal is tomorrow.",
 quote:"\"The winner handed in a perfect paper after twenty minutes. I used a hundred and fifteen and got 27. The chair of the panel is his father's law partner: to me it's obvious. But my lawyer says that for an appeal we need to know how the answers reached him, not just who wanted to give them to him.\"",
 locks:{
  album:{hint:"The article I challenged the winner on, with the zero in front."},
  reg:{name:"Protected mail",hint:"The room where the safe sleeps, then the floor."},
  note:{hint:"When they closed it, then the minutes when someone reopened it."}},
 chats:[
  {id:"ele",name:"Elena",sub:"Panel secretary",m:[
   ["Fri 18:00",0,"Marta, I've sent you the records as requested. I can't say any more."],
   ["",2,"2 messages deleted on Friday evening."],
   ["Fri 21:30",0,"I'll tell you just once: Brunetti wrote the questions and marking scheme on his own, the evening before. But we sealed the envelope together, at 8 PM, with the red tape, and I locked it in the secretary's safe myself.","bru"],
   ["Fri 21:31",0,"In the morning the tape was clear. I had it put in the record, nobody paid any attention.","bru"]]},
  {id:"bru",name:"Brunetti, lawyer",sub:"Chair of the panel",m:[
   ["Sat 11:00",0,"Miss Villa, I know you're accusing me. I sealed the envelope in front of the secretary and didn't see it again until the exam. Ask yourself who has the keys to the safe, not who's whose partner."]]},
  {id:"omar",name:"Omar",sub:"Third place",m:[
   ["Sat",0,"Marta, I also saw Gatti get up after twenty minutes. He was smiling. If you appeal I'll sign too."],
   ["Sun",0,"I'm sending you a photo from Gatti's profile, a confirmation from years ago. Look at who the sponsor is."]]},
  {id:"avv",name:"Deriu, lawyer",sub:"Her lawyer",m:[
   ["Sun 10:00",0,"Marta, suspicion isn't enough for the appeal. We need to show how the answers got out of the envelope."],
   ["Sun 10:10",1,"I've asked for the safe log. They're emailing it to me."]]},
  {id:"luca",name:"Luca Gatti",sub:"",m:[
   ["Sat 09:00",0,"Marta, I know you're angry. I studied hard too."],
   ["Sat 09:10",1,"Then explain article 186 to me."],
   ["Sat 09:30",0,"I don't have to explain anything to you."]]}
 ],
 lists:{
  mail:[
   {id:"m1",title:"Town council · access to records",sub:"Competition documents",meta:"Friday",body:"Attached: ranking, hand-in record, papers of the top three, marking scheme, photo of the envelope.\nChair of the panel: Brunetti, lawyer."},
   {id:"m2",title:"Bar association",sub:"Register · law firm",meta:"sabato",body:"Studio Brunetti & Gatti, Castelnuovo.\nPartners: Brunetti and Mario Gatti, lawyers, since 2009."},
   {id:"m3",title:"Town council · secretariat",sub:"Safe log",meta:"Monday",lock:"reg",body:"Day before the exam\n20:05 · safe closed · Elena Usai (question envelope)\nDay of the exam\n6:40 · safe opened · Peppino Sanna, caretaker · \"alarm check\"\n6:52 · safe closed · Peppino Sanna\n8:45 · safe opened · Elena Usai"}],
  map:[
   {id:"g1",g:"Places",title:"Castelnuovo town hall",sub:"Exam room",body:""}],
  cal:[
   {id:"c1",g:"October",title:"Written exam",sub:"9:00 - 11:00",body:""},
   {id:"c2",g:"This week",title:"Tue · Appeal deadline",sub:"",body:""}],
  note:[
   {id:"n1",title:"To bring to the lawyer",body:"Gatti's paper\nMarking scheme\nPhoto of the envelope"},
   {id:"n2",title:"Why I'm doing it",lock:"note",body:"My father was a traffic warden in Castelnuovo. I want to do it too, but by winning.\nI thought it was Brunetti. Instead the envelope was opened by Peppino, who used to give me sweets when I came by the town hall with Dad.\nIf I win the appeal, I'll still dedicate it to my father."}],
  tel:[
   {id:"t1",title:"Deriu, lawyer",sub:"Sun 10:15 · outgoing, 18 min"},
   {id:"t2",title:"Elena",sub:"Fri 21:28 · incoming, 2 min"}]
 },
 spots:[
  {id:"s1",x:320,y:84,label:"Town hall",title:"Castelnuovo town hall",sub:"Offices and council chamber",body:"Secretary's office: room 12, first floor. The safe is there.\nThe main door opens at 7:30. The caretaker has keys to everything."},
  {id:"s2",x:292,y:106,label:"Bar del Corso",title:"Bar del Corso",sub:"Open from 6:30 · ★ 4.4",body:"Review: \"On the day of the traffic warden exam, at 7, the town hall caretaker was here with a young man in a tracksuit. They were talking intently, and the young man was taking notes on a napkin.\""},
  {id:"s3",x:350,y:112,label:"Brunetti & Gatti",title:"Studio Brunetti & Gatti",sub:"Law firm · ★ 3.9",body:"Review from a client: \"The two partners don't speak any more. Brunetti is opening his own practice.\""}],
 photos:[
  {id:"p1",t:"ott",title:"Ranking",sc:"gra"},
  {id:"p2",t:"Sat",title:"From the firm's profile",sc:"cen"},
  {id:"p3",t:"Fri",title:"Record",sc:"ver"},
  {id:"p4",t:"Fri",title:"The envelope",sc:"bus"},
  {id:"p5",t:"Sun",title:"From Omar",sc:"cre"},
  {id:"h1",t:"Sun 21:00",title:"Gatti's paper",sc:"com",lock:"album"},
  {id:"h2",t:"Sun 21:02",title:"Marking scheme",sc:"gri",lock:"album"}],
 pins:{album:"0186",reg:"1201",note:"2040"},
 events:[{id:"a",q:3,kind:"call",from:"Peppino Sanna",lines:["\"Marta? It's Peppino, from the town hall. I heard about the appeal.\"","\"Let it go, my dear. Brunetti's a tough nut, you'll only hurt yourself.\"","\"...Hello? Who is this?\""]},
         {id:"b",q:10,kind:"sms",from:"Omar",text:"Marta, I rechecked my paper: on question 4 I wrote 186 bis and they took two points off. Whoever wrote that marking scheme got it wrong, and whoever copied it had it in their hands."}],
 qs:[
  {t:"20",q:"After how many minutes, out of a hundred and twenty, did the winner hand in?",a:["20","venti|twenty","20 minuti|20 minutes","dopo 20 minuti|after 20 minutes","venti minuti|twenty minutes"],show:"After 20 minutes",hint:"Someone recorded the times.",news:"Marta used a hundred and fifteen, and got 27. He got 30."},
  {t:"Brunetti",q:"Who chaired the panel?",any:["brunetti"],show:"Brunetti, the lawyer",hint:"The council sent the records.",news:"Now you've recovered the two messages the panel secretary deleted.",unlock:"bru"},
  {t:"the evening before",q:"According to the secretary, when did Brunetti write the questions and marking scheme?",any:["sera|evening","prima|before","vigilia|eve"],show:"The evening before, on his own",hint:"The secretary spoke just once.",news:"Brunetti looks like the perfect culprit."},
  {t:"soci",q:"What's the link between Brunetti and the winner's father?",any:["soci|partner","studio|firm"],show:"They're law partners",hint:"Lawyers are listed on a register.",news:"Studio Brunetti & Gatti, since 2009. But according to people who know them, they don't speak any more."},
  {t:"186 bis",q:"The winner's paper cites the wrong article of the Highway Code. What's the right one?",any:["186bis"],show:"186 bis",hint:"Marta hid the most important documents.",news:"Gatti wrote \"186 ter\", and it was marked correct."},
  {t:"186 ter",q:"And what does the marking scheme say for question 4?",any:["186ter","ter"],show:"\"Art. 186 ter\"",hint:"Same place.",news:"The same mistake. Gatti saw the marking scheme before the exam."},
  {t:"20:00",q:"At what time was the envelope with questions and marking scheme sealed?",a:["20:00","alle 20:00|at 20:00","ore 20:00|20:00","alle 20|at 20","le 20|8 pm","ore 20|at 8","20.00"],show:"At 8 PM, in front of the secretary",hint:"The secretary told how things went that evening.",news:"After that, Brunetti never saw it again. The envelope went into the safe."},
  {t:"trasparente",q:"What was the envelope's tape like on the morning of the exam?",any:["traspar|clear|transparent","divers|different"],show:"Clear, instead of red",hint:"There's a photo of the envelope in the records.",news:"Someone opened and resealed it during the night."},
  {t:"Peppino Sanna",q:"Who opened the safe on the morning of the exam, before the secretary?",any:["peppino","sanna","custod|caretaker"],show:"Peppino Sanna, the caretaker, at 6:40",hint:"The safe keeps a log, sent to Marta and locked.",news:"\"Alarm check.\" Twelve minutes, from 6:40 to 6:52."},
  {t:"padrino",q:"Who is Peppino Sanna to Luca Gatti?",any:["padrin|sponsor|godfather","cresim|confirmation"],show:"His confirmation sponsor",hint:"An old photo, from the winner's profile.",news:"At 7 they were together at the bar, and the young man was taking notes on a napkin."},
  {t:"two points",q:"Omar wrote the right article on question 4. How many points did they take off him?",a:["2","due|two","2 punti|2 points","due punti|two points"],show:"Two points",hint:"The third-placed candidate rechecked.",news:"The one who answered correctly was penalised."},
  {t:"s",q:"Who passed the answers to the winner?",o:[["s","Peppino Sanna, the town hall caretaker, his sponsor"],["b","Brunetti, lawyer, chair of the panel"],["e","Elena, the secretary"],["o","Omar, third place"],["g","Nobody: Gatti studied"]],a:"s",show:"Peppino Sanna, the caretaker",hint:"One person wrote the marking scheme, but who opened the envelope?",news:""}],
 win:{title:"The answers were passed on by Peppino Sanna, the town hall caretaker.",
  steps:["Luca Gatti handed in after 20 minutes a paper with the same mistake as the marking scheme: \"186 ter\".","The marking scheme had been written by Brunetti, the winner's father's partner. But the envelope had been sealed at 8 PM in front of the secretary and locked in the safe.","At 6:40 the caretaker opened the safe \"to check the alarm\". In the morning the envelope's tape was clear instead of red.","Peppino Sanna is Luca Gatti's confirmation sponsor. At 7 they were together at the bar, and the young man was taking notes."],
  end:"The lawyer Deriu attaches the safe log and the photo of the envelope to the appeal. Brunetti, surprisingly, signs a statement in Marta's favour. The competition is cancelled and re-run in February. Marta wins it, with 29. Peppino takes early retirement, with no party."}
});
})();
