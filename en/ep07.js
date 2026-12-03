(function(){
/* episodio 7: Turno di notte (Padova). Soluzione: Nasconde altro. Marta frequenta un corso serale di sviluppo web per cambiare lavoro. */
const SC={
 ward:()=>LIB.group(4,"Ward, morning shift","#cfe0ea"),
 rain:()=>LIB.car("#55606b","Dr Riva"),
 fl:()=>LIB.obj("#f3e3e8","💐","\"Thank you for my mother. Pietro\""),
 st:()=>LIB.two("#8fb3c9","#7a3b5a","#1f3a66","With Stefano, Prato della Valle"),
 code:()=>LIB.doc("Handout 9 · JavaScript","#2f6b4f",["function greet(name){","  return 'Hello ' + name;","}","// exercise for Thursday"]),
 test:()=>LIB.doc("Accademia Digitale Brenta","#33658a",["Midterm test","Zanon Marta","Mark: 28 / 30","Prof. Belli"])
};
const MAP=LIB.map({name:"Stylised map of Padova",
 water:[["M0 60Q120 40 200 70Q300 100 400 60",9],["M250 90Q270 160 240 260",7]],
 parks:[`<ellipse cx="170" cy="210" rx="34" ry="24" fill="#d7e2c9"/>`],
 roads:["M40 120H360","M100 30V240","M180 80V180","M300 100V240","M60 180H330","M180 20V60"],
 extra:`<rect x="168" y="22" width="26" height="10" rx="2" fill="#7d756b"/>`,
 labels:[[200,30,"Station"],[104,20,"Arcella"],[306,94,"Portello"],[190,112,"Centre"],[140,250,"Prato della Valle"],[306,170,"Hospital"],[30,236,"Guizza"],[190,150,"Il Santo"]],
 pins:[[80,150,"#33658a","Home",9,4],[322,188,"#33658a","reparto",-48,16],[330,108,"#d43d55","Tue and Thu evening",-80,24]]});

EPISODES[7]={...LIB.apps("msg tel mail web gal map cal note bank drive"),
 n:7,timer:1800,map:MAP,scenes:SC,owner:"Marta Zanon",time:"14:20",date:"Fri 21 Nov",homeDate:"Friday 21 November",
 brief:"Stefano has brought you the phone of his wife Marta, 33, a nurse at the hospital in Padova. She's resting before her night shift and left her phone charging in the kitchen.",
 quote:"\"She says she works nights on Tuesdays and Thursdays. I called the ward: this month she has hardly any nights. And two weeks ago I saw her getting out of a doctor's car, at half ten at night. She comes home tired, with a laptop in her backpack, and she won't look me in the eye.\"",
 chats:[
  {id:"stefano",name:"Stefano",sub:"Husband",m:[
   ["Tue 18:10",1,"I'm on shift tonight. See you in the morning."],
   ["Tue 18:12",0,"Another night. Fine."],
   ["Thu 18:05",1,"Night again today. Don't wait for me."],
   ["Thu 18:30",0,"Didn't you do one on Tuesday?"]]},
  {id:"riva",name:"Dr Riva",sub:"",m:[
   ["Fri 7 · 08:10",1,"Thanks for the lift last night, in that downpour I'd have had to swim."],
   ["Fri 7 · 08:15",0,"No problem, it was on my way. Say hi to Stefano."],
   ["Mon 11:00",0,"Can you swap bed 4 for 6? Thanks."]]},
  {id:"gianni",name:"Gianni head nurse",sub:"",m:[
   ["Mon 09:00",0,"Marta, I saw your request to go part-time from January. Shall we talk about it?"],
   ["Mon 09:20",1,"Yes Gianni. Please keep it between us for now."],
   ["Mon 09:21",0,"Don't worry. I'm sorry to lose half of you."]]},
  {id:"sofia",name:"Sofia",sub:"",m:[
   ["",2,"Conversation archived."],
   ["Tue 22:20",0,"Prof. Belli was on the warpath today. Did you get arrays?","cor"],
   ["Tue 22:24",1,"Halfway. Shall we go over it together on Thursday before class?","cor"],
   ["Thu 13 · 22:30",0,"Belli's test: you 28, me 22. I hate you, affectionately.","cor"],
   ["Thu 22:15",0,"The final exam is on 12 December. Three weeks!","cor"],
   ["Thu 22:16",1,"I've asked for the 12th off. Nobody on the ward knows.","cor"]]},
  {id:"tom",name:"Tom",sub:"",m:[
   ["Wed 23:10",0,"I've checked your final project code: only two mistakes. You're the best in the group."],
   ["Wed 23:15",1,"Thanks Tom! I'll bring you a coffee on Thursday."],
   ["Wed 23:16",0,"Just doing my job as tutor. But I'll take the coffee."]]},
  {id:"pietro",name:"Pietro",sub:"",m:[
   ["Sun 17:00",0,"Dear Marta, I'm Pietro Carraro, the son of the lady in bed 6. I've had some flowers delivered to the ward for you."],
   ["Sun 17:30",1,"You shouldn't have. Your mother was a lovely patient."],
   ["Sun 17:31",0,"You looked after her like a daughter. Thank you."]]},
  {id:"andrea",name:"Andrea",sub:"",m:[
   ["Thu 12:05",0,"Good morning Marta, it's Andrea Meneghin. Confirming Monday 24th at 9 at our offices. Ask for me at reception."],
   ["Thu 12:20",1,"Perfect. I haven't mentioned it at home yet, please only use this number."],
   ["Thu 12:21",0,"Of course. Good luck."]]}
 ],
 lists:{
  mail:[
   {id:"m1",title:"Accademia Digitale Brenta",sub:"Enrolment confirmed",meta:"8 September",body:"Evening course \"Web development\", September to December.\nTuesday and Thursday 7 to 10 PM, Portello campus.\nEnrolment €150.00, then €180.00 a month."},
   {id:"m2",title:"Softlab Veneto",sub:"Introductory interview",meta:"19 November",body:"Dear Marta,\nwe received your project from your course tutor and would like to meet you.\nMonday 24 November at 9.\nAndrea Meneghin, recruitment"},
   {id:"m3",title:"HR office",sub:"Part-time request",meta:"14 November",body:"We have received your request to go part-time from 1 January.\nIt will be assessed by the ward coordinator."}],
  map:[
   {id:"g1",g:"Timeline · Thursday 20",title:"Hospital",sub:"07:00 - 14:10",meta:"Visit",body:"Morning shift."},
   {id:"g2",g:"Timeline · Thursday 20",title:"Portello, a building near the university",sub:"18:52 - 22:08",meta:"Visit",body:"Arrived 18:52, left 22:08.\nThe same address appears every Tuesday and Thursday since September."},
   {id:"g3",g:"Timeline · Thursday 20",title:"Home",sub:"22:35",meta:"Arrival",body:"Back at 22:35."},
   {id:"g4",g:"Timeline · Thursday 6",title:"Portello",sub:"18:50 - 22:05",meta:"Visit",body:"Left at 22:05 in the rain. Journey home by car, 14 minutes."}],
  bank:[
   {id:"b1",g:"Transactions",title:"Accademia Digitale Brenta, instalment",sub:"3 Nov · − €180.00"},
   {id:"b2",g:"Transactions",title:"Accademia Digitale Brenta, instalment",sub:"1 Oct · − €180.00"},
   {id:"b3",g:"Transactions",title:"Accademia Digitale Brenta, instalment",sub:"15 Sep · − €180.00"},
   {id:"b4",g:"Transactions",title:"Accademia Digitale Brenta, enrolment",sub:"8 Sep · − €150.00"},
   {id:"b5",g:"Transactions",title:"Laptop, second-hand",sub:"10 Sep · − €320.00"}],
  cal:[
   {id:"c1",g:"November",title:"Every Tue and Thu · A.D.B.",sub:"19:00 - 22:00",body:"To Stefano: night shift."},
   {id:"c2",g:"November",title:"Mon 24 · A. M.",sub:"09:00",body:"Bring the printed project."},
   {id:"c3",g:"December",title:"Fri 12 · Exam",sub:"Leave requested",body:"If it goes well, tell him."}],
  web:[
   {id:"w1",g:"History",title:"changing career at 33 from nurse to programmer",sub:"Wed 23:40"},
   {id:"w2",g:"History",title:"how to tell my husband I'm leaving a permanent job",sub:"Thu 23:05"},
   {id:"w3",g:"History",title:"javascript arrays explained simply",sub:"Tue 22:50"}],
  note:[
   {id:"n1",title:"Reminder",body:"Revise handouts 8 and 9.\nPrivate album: the mark from the last test, written twice.\nThe note below: the day of the exam and the day of the interview."},
   {id:"n2",title:"For Stefano, afterwards",lock:"note",body:"Stefano says leaving a permanent job is madness.\nI didn't tell him about the course because he'd have said the same thing.\nI'll tell him when I have a contract in hand, not before."}],
  drive:[
   {id:"d1",title:"November shift rota",sub:"Ward PDF",meta:"28 October",body:"Zanon Marta.\nNights: Monday 3, Wednesday 12, Friday 21.\nAll other days: morning or afternoon.\nNo Tuesday or Thursday nights."},
   {id:"d2",title:"Final project",sub:"Folder",meta:"Checked by Tom",body:"A website for booking family visits on the ward.\nTutor's notes: \"Only two mistakes. I'm sending it to a company I know.\""}],
  tel:[
   {id:"t1",title:"Sofia",sub:"Thu 18:40 · outgoing, 2 min"},
   {id:"t2",title:"Andrea",sub:"Thu 12:00 · incoming, 3 min"},
   {id:"t3",title:"Stefano",sub:"Thu 21:15 · missed"}]
 },
 photos:[
  {id:"p1",t:"Mon 13:50",title:"Colleagues",sc:"ward"},
  {id:"p2",t:"Thu 6 · 22:07",title:"Lift",sc:"rain"},
  {id:"p3",t:"Sun",title:"On the ward",sc:"fl"},
  {id:"p4",t:"ago",title:"With Stefano",sc:"st"},
  {id:"h1",t:"Tue 21:10",title:"Handout 9",sc:"code",lock:"album"},
  {id:"h2",t:"Thu 13 Nov",title:"Test",sc:"test",lock:"album"}],
 pins:{note:"1224",album:"2828"},
 qs:[
  {t:"3",q:"Is Stefano right about the shifts? How many nights does Marta have in November in the ward rota?",a:["3","tre|three","3 notti|3 nights","tre notti|three nights"],show:"Three",hint:"The shift rota is a PDF in Drive.",news:"Three nights in the whole month, and none on a Tuesday or Thursday. The nights she talks about at home don't exist."},
  {t:"Portello",q:"So where does she go on Tuesday and Thursday evenings? Write the neighbourhood.",any:["portello"],show:"To Portello",hint:"Maps keeps yesterday's timeline.",news:"A building near the university, two evenings a week, since September."},
  {t:"22:08",q:"What time did she leave there last night?",all:["2208"],show:"At 22:08",hint:"It's on the same line of the timeline.",news:"A good three hours, then straight home. No nights out."},
  {t:"Accademia Digitale Brenta",q:"What's in that building? Write the name.",any:["brenta"],show:"The Accademia Digitale Brenta",hint:"There's an enrolment email, and an abbreviation in the calendar.",news:"An evening school. Now that you know where she goes, you've reopened the archived conversation with Sofia.",unlock:"cor"},
  {t:"web development",q:"What course is she taking? Write what it's about.",any:["web","programm|program|coding","svilupp|develop","informatic|computer"],show:"Web development",hint:"It's in the enrolment email.",news:"A nurse learning to code in the evenings. That explains the laptop in her backpack."},
  {t:"690",q:"How much has she spent on the school so far, enrolment included?",a:["690","690,00","690 euro|690 euros","690€"],show:"690 €",hint:"In Bank there's the enrolment and three instalments. The laptop doesn't count.",news:"Her own money, from an account Stefano doesn't look at."},
  {t:"6",q:"And the doctor? On which day in November did Dr Riva drive her home?",a:["6","il 6|the 6th","giovedì 6|thursday 6","gio 6|thu 6","6 novembre|6 november","giovedì 6 novembre|thursday 6 november","il 6 novembre|the 6th of november"],show:"Thursday 6",hint:"She thanks him the next day.",news:"Just once, leaving the course. The doctor \"was on his way\" and says hi to Stefano."},
  {t:"pioveva",q:"Why did she accept the lift that evening? What was the weather like?",any:["piov|rain","pioggia|pour","diluvi|storm","temporal|downpour","acqua|wet"],show:"It was pouring",hint:"She says so in her message, and Maps confirms it.",news:"A lift in a downpour. Stefano saw the scene but not the reason. First name off the list."},
  {t:"12",q:"Sofia is a classmate. On which day in December is their final exam?",all:["12"],show:"Friday 12 December",hint:"It's in the conversation you've just reopened.",news:"Marta has asked for that day off. Nobody on the ward knows."},
  {t:"the code",q:"Tom texts her at eleven at night that she's \"the best\". What did he check for her?",any:["codice|code","progetto|project"],show:"The code of her final project",hint:"Read his first message.",news:"Tom is the course tutor. He's the one who sent the project to a company."},
  {t:"28",q:"What did she get in Prof. Belli's last test? Write the mark.",all:["28"],show:"28 out of 30",hint:"Sofia writes it with a touch of envy.",news:"Twenty-eight out of thirty, the best in the group."},
  {t:"JavaScript",q:"The photographed handouts are in the private album. Which language is she studying?",any:["javascript"],show:"JavaScript",hint:"The album code is the mark from the last test, written twice.",news:"Handouts photographed in secret, to revise on breaks on the ward."},
  {t:"his mother",q:"Pietro sent her flowers. Who did Marta look after, to deserve them?",any:["madre|mother","mamma|mum"],show:"Pietro's mother",hint:"He writes it himself.",news:"The son of a patient. The flowers arrived on the ward, in front of everyone."},
  {t:"Softlab",q:"Andrea asks her to use \"only this number\". Which company does he work for?",any:["softlab"],show:"Softlab Veneto",hint:"He also emailed her.",news:"Andrea Meneghin is a recruiter. It's not a date: it's a job interview."},
  {t:"Monday 24 at 9",q:"When is the interview? Write the day of the month and the time.",all:["24","9"],show:"Monday 24 at 9",hint:"It's in the chat, the email and the calendar.",news:"In three days. Stefano knows nothing about it."},
  {t:"part-time",q:"What did Marta ask head nurse Gianni for, from January?",any:["parttime|part time|parttime","parziale|part-time","mezza|half","meta|reduced"],show:"Part-time hours",hint:"Gianni mentions it in the chat and there's an email from HR.",news:"She's preparing her exit one step at a time. Gianni is the head nurse, and he's sorry to lose her."},
  {t:"contratto",q:"In the protected note she says when she'll tell Stefano. When she has in hand a...",any:["contratto|contract"],show:"A contract",hint:"The code is made of two days: the exam and the interview.",news:"\"Stefano says leaving a permanent job is madness.\" She lied about the shifts so she wouldn't have to hear it again."},
  {t:"nessuno",q:"Dr Riva, Gianni, Tom, Prof. Belli, Pietro, Andrea. Who is Marta's lover? If nobody, write NOBODY.",any:["nessun|nobody|none|no one"],show:"Nobody",hint:"A lift, a head nurse, a tutor, a teacher, a relative, a recruiter.",news:"Six men and no lover."},
  {t:"a",q:"The verdict for Stefano.",o:[["t","Cheating"],["n","Not cheating"],["a","Hiding something else"]],a:"a",show:"Hiding something else",hint:"There's no one else, but there's a life choice being kept secret.",news:""}],
 win:{title:"Marta isn't cheating on Stefano. She's changing careers.",
  steps:["The ward rota shows three nights in November, none on a Tuesday or Thursday.","On those evenings Marta is at Portello, at the Accademia Digitale Brenta: evening course in web development, 7 to 10 PM.","Dr Riva drove her home only once, on Thursday the 6th, in a downpour.","On Monday the 24th she has an interview at Softlab Veneto, and she's asked to go part-time from January.","Tom is the tutor, Sofia a classmate, Pietro the son of a patient."],
  end:"Stefano stays silent. \"I told her it was madness,\" he admits. \"Just once. Apparently that was enough.\" He asks if he can keep a copy of the mark: twenty-eight out of thirty."}
};
LIB.tune(7,e=>{
 LIB.clean(e);e.map=LIB.nopins(e.map);
 e.lists.mail.find(x=>x.id==="m2").lock="sof";
 e.pins={album:"2828",sof:"0180",note:"0924"};
 e.locks={album:{hint:"The mark from the last test, twice."},sof:{name:"Protected mail",hint:"The course instalment, with the zero."},note:{hint:"The number of the hidden handout, with the zero, then the day of the interview."}};
 e.spots=[
  {id:"s1",x:330,y:108,label:"Accademia Brenta",title:"Accademia Digitale Brenta",sub:"Portello · ★ 4.7",body:"Evening courses on Tuesdays and Thursdays, 7 to 10 PM. Review: \"I changed careers at 40 thanks to them.\""},
  {id:"s2",x:322,y:188,label:"Hospital",title:"Hospital · ward",sub:"",body:"The November shift rota is pinned up in the nurses' room."},
  {id:"s3",x:80,y:150,label:"Home",title:"Marta and Stefano's home",sub:"",body:"On the kitchen table, a second-hand laptop that wasn't there before."}];
 LIB.hints(e,["The shift rota tells the truth.","The phone remembers where she goes.","…and when she leaves.","What's in that building?","What do they study there?","The bank tells of the instalments.","The doctor drove her once.","The weather was bad that evening.","A classmate has an idea.","A classmate compliments her.","A test, a mark.","The handouts are hidden.","Thank-you flowers.","A company asks for a private number, under lock and key.","An interview in the diary.","A request to HR.","A locked note says when.","Go back over who they all are.","The verdict."]);
});
})();
