(function(){
/* episodio 19: Il profumo (Parma). Soluzione: Non tradisce. Tommaso fa il volontario: accompagna in auto persone anziane alle visite. */
const SC={
 gar:()=>LIB.obj("#cfe3c9","🌱","The vegetable patch, finally retired"),
 lid:()=>LIB.two("#8fb3c9","#7a3b5a","#55606b","With Lidia, forty years married"),
 fl:()=>LIB.obj("#f3e3e8","💐","Violets, on Fridays"),
 car:()=>LIB.car("#33658a","THE BRIDGE"),
 th:()=>LIB.doc("Note","#7a3b5a",["To my Friday gentleman,","thank you for never being in a hurry.","Adele, 86","(and the perfume is Violetta di Parma)"]),
 sh:()=>LIB.doc("The Bridge Association","#2f6b4f",["November shifts · Ferrari T.","Tuesday: Mrs Bice, physiotherapy","Friday: Mrs Adele, hospital","7 trips completed"])
};
const MAP=LIB.map({name:"Stylised map of Parma",
 water:[["M190 0Q170 130 200 260",12]],
 parks:[`<ellipse cx="110" cy="80" rx="46" ry="28" fill="#d7e2c9"/>`,`<ellipse cx="300" cy="200" rx="40" ry="24" fill="#d7e2c9"/>`],
 roads:["M30 130H370","M100 130V240","M260 40V230","M40 190H170","M220 80H360","M330 80V230"],
 extra:`<rect x="234" y="118" width="16" height="16" rx="3" fill="#b0764a"/>`,
 labels:[[76,74,"Parco Ducale"],[60,184,"Oltretorrente"],[254,112,"Duomo"],[270,74,"Station"],[30,124,"Maggiore Hospital"],[280,196,"Cittadella"],[200,20,"Parma river"],[336,150,"San Lazzaro"]],
 pins:[[310,150,"#33658a","Home",9,-8],[110,200,"#d43d55","Tue and Fri, 8:15",9,16],[50,140,"#d43d55","ospedale",9,16],[160,150,"#56666e","fioraia",9,16]]});

EPISODES[19]={...LIB.apps("msg tel mail web gal map cal note bank",[["turni","The Bridge","users","#4fb3a5,#22705f"]]),
 n:19,timer:1800,map:MAP,scenes:SC,owner:"Tommaso Ferrari",time:"15:30",date:"Thu 20 Nov",homeDate:"Thursday 20 November",
 brief:"Lidia has brought you the phone of her husband Tommaso, 58, retired six months ago after a lifetime in a factory in Parma. He's at the vegetable patch until sunset and always forgets his phone on the sideboard.",
 quote:"\"He comes home smelling of a woman's perfume, always the same one, sweet. He buys flowers from the florist downstairs and they never reach me. On Tuesday and Friday mornings he disappears and says \"I'm going for a drive\". And in his contacts there's an Adele with a heart. Forty years of marriage: did he have to go soft in the head now of all times?\"",
 chats:[
  {id:"lidia",name:"Lidia",sub:"Wife",m:[
   ["Tue 08:00",1,"Going out for a drive. Back for lunch."],
   ["Tue 08:01",0,"A drive where?"],
   ["Tue 12:40",1,"Around."],
   ["Fri 14 · 12:50",0,"You smell of violets, I can smell it from the stairs."]]},
  {id:"adele",name:"Adele ❤",sub:"",m:[
   ["Thu 18:00",0,"Dear Tommaso, appointment tomorrow at 9. I'll wear my good coat."],
   ["Thu 18:05",1,"At 8:15 I'll be outside your building, Mrs Adele. No rush, we'll do the stairs together."],
   ["Fri 14 · 13:00",0,"Thank you for the violets. At my age nobody had brought me flowers since my Aldo died, in 1998."]]},
  {id:"gabri",name:"Gabriella",sub:"",m:[
   ["Mon 10:00",0,"Tommaso, can you confirm Mrs Bice on Tuesday and Mrs Adele on Friday? You're the most punctual of our drivers."],
   ["Mon 10:10",1,"Confirming both."],
   ["Mon 10:11",0,"In November you're at 7 trips. On Saturday 13 December it's the association party: bring your wife!"],
   ["Mon 10:30",1,"We'll see. My wife doesn't know yet."]]},
  {id:"bice",name:"Mrs Bice",sub:"",m:[
   ["Mon 17:00",0,"Young man, on Tuesday physio has been moved to 10. At 79 they still make me do exercises."],
   ["Mon 17:10",1,"Then I'll come by at 9:30, Mrs Bice."]]},
  {id:"nadia",name:"Nadia",sub:"",m:[
   ["Fri 14 · 20:00",0,"Good evening Tommaso, I'm Nadia, Adele's daughter. I live in Torino and can't come down every week. Mum talks only about you. Thank you, really."],
   ["Fri 14 · 20:20",1,"Your mother is a lady of another era. It's a pleasure."]]},
  {id:"ornella",name:"Ornella flowers",sub:"",m:[
   ["Thu 17:00",0,"Tommaso, the usual bunch of violets for tomorrow? €15 as always."],
   ["Thu 17:05",1,"The usual. I'll come by at eight."],
   ["Thu 17:06",0,"Lucky lady ❤"]]},
  {id:"carla",name:"Carla",sub:"",m:[
   ["Fri 14 · 13:30",0,"Tommaso, sorry if I'm overstepping: this morning I saw a lady getting out of your car in front of the hospital. Does Lidia know?"],
   ["Fri 14 · 13:45",1,"Carla, the lady is 86. But thanks for your concern."]]}
 ],
 lists:{
  turni:[
   {id:"x0",g:"Your profile",title:"Volunteer driver",sub:"Member since 1 October",meta:"Active",body:"The Bridge Association: accompanying elderly people to appointments and therapies.\nTo see the shifts you need to know the name of the association: the card is issued in that name."},
   {id:"x1",g:"November shifts",u:"pon",title:"Tuesday 4, 11, 18",sub:"Mrs Bice · physiotherapy",body:"Pick-up in Cittadella, physio at 9 (Tuesday 18 at 10)."},
   {id:"x2",g:"November shifts",u:"pon",title:"Friday 7 and 14",sub:"Mrs Adele · hospital",body:"Pick-up in Oltretorrente at 8:15, hospital appointment at 9."},
   {id:"x3",g:"November shifts",u:"pon",title:"Monday 10 and Wednesday 12",sub:"Cover shifts",body:"Two cover shifts for a sick colleague: Mr Aldo and Mrs Pina."},
   {id:"x4",g:"November shifts",u:"pon",title:"Total to date",sub:"7 trips",body:"Three Tuesdays, two Fridays, two cover shifts."}],
  mail:[
   {id:"m1",title:"The Bridge Association",sub:"Welcome to the volunteers",meta:"1 October",body:"Dear Tommaso, thank you for joining us.\nCard no. 118, volunteer driver.\nGabriella, coordinator"},
   {id:"m2",title:"Maggiore Hospital",sub:"Appointment reminder",meta:"17 November",body:"Patient: Mrs Adele M.\nGeriatrics Department, Dr Rossi.\nFriday 21 November at 9:00. Companion: Ferrari T."}],
  map:[
   {id:"g1",g:"Timeline · Friday 14",title:"Florist, Oltretorrente",sub:"08:00 - 08:06",meta:"Stop",body:"Six minutes."},
   {id:"g2",g:"Timeline · Friday 14",title:"Oltretorrente, a building with no lift",sub:"08:15 - 08:35",meta:"Stop",body:"Twenty minutes: the time it takes for the stairs."},
   {id:"g3",g:"Timeline · Friday 14",title:"Maggiore Hospital",sub:"08:50 - 11:40",meta:"Visit",body:"In the Geriatrics waiting room."},
   {id:"g4",g:"Timeline · Friday 14",title:"Oltretorrente, the same building",sub:"12:00 - 12:15",meta:"Stop",body:"Then home for lunch."}],
  bank:[
   {id:"b1",g:"November",title:"Ornella flowers",sub:"14 Nov · − €15.00"},
   {id:"b2",g:"November",title:"Ornella flowers",sub:"7 Nov · − €15.00"},
   {id:"b3",g:"November",title:"Petrol",sub:"10 Nov · − €50.00"},
   {id:"b4",g:"October",title:"Ornella flowers",sub:"31 Oct · − €15.00"},
   {id:"b5",g:"October",title:"Ornella flowers",sub:"24 Oct · − €15.00"}],
  cal:[
   {id:"c1",g:"November",title:"Every Tuesday · B.",sub:"09:00",body:""},
   {id:"c2",g:"November",title:"Every Friday · A.",sub:"08:15",body:"Ornella's first."},
   {id:"c3",g:"December",title:"Sat 13 · Bridge party",sub:"16:00",body:"Ask Lidia. If she doesn't laugh."}],
  web:[
   {id:"w1",g:"History",title:"how to help an elderly person get into a car",sub:"2 Oct"},
   {id:"w2",g:"History",title:"violetta di parma perfume history",sub:"Fri 14"},
   {id:"w3",g:"History",title:"volunteering after retirement feeling useful",sub:"28 Sep"}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: Mrs Adele's age and Mrs Bice's age, side by side.\nThe note below: November's trips, with a zero in front, and the euros of flowers for all of October and November."},
   {id:"n2",title:"Lidia",lock:"note",body:"When I told her I wanted to volunteer she laughed.\n\"You? You don't even take the rubbish out.\"\nShe was right, for forty years. Now I have time.\nI'll tell her at the party on 13 December, if she comes."}],
  tel:[
   {id:"t1",title:"Gabriella",sub:"Mon 09:55 · incoming, 5 min"},
   {id:"t2",title:"Adele ❤",sub:"Thu 17:55 · incoming, 3 min"},
   {id:"t3",title:"Nadia",sub:"Fri 14 · 19:50 · incoming, 7 min"}]
 },
 photos:[
  {id:"p1",t:"Wed",title:"Vegetable patch",sc:"gar"},
  {id:"p2",t:"giu",title:"With Lidia",sc:"lid"},
  {id:"p3",t:"Fri 14 · 08:05",title:"For her",sc:"fl"},
  {id:"p4",t:"1 Oct",title:"The sign",sc:"car"},
  {id:"h1",t:"Fri 14",title:"To keep",sc:"th",lock:"album"},
  {id:"h2",t:"Mon",title:"Shifts",sc:"sh",lock:"album"}],
 pins:{note:"0760",album:"8679"},
 qs:[
  {t:"Tuesday and Friday",q:"On which mornings does Tommaso disappear?",all:["mart|tue","ven|fri"],show:"Tuesdays and Fridays",hint:"Lidia says so, and the calendar confirms it.",news:"Two fixed mornings, with two initials: B. and A."},
  {t:"Oltretorrente",q:"Last Friday, after the florist, where did he stop at 8:15? Write the neighbourhood.",any:["oltretorrente"],show:"In Oltretorrente",hint:"Maps keeps Friday 14's timeline.",news:"Twenty minutes outside a building with no lift. \"The time it takes for the stairs\", Maps notes."},
  {t:"at the hospital",q:"And then where did he spend almost three hours?",any:["ospedal|hospital","geriatr|geriatric"],show:"At the Maggiore Hospital",hint:"It's the next line.",news:"In a waiting room, not a hotel room. Then back to the same building, and home for lunch."},
  {t:"86",q:"Who lives in that building? It's Adele ❤. How old is she?",a:["86","ottantasei|eighty-six","86 anni|86 years"],show:"86",hint:"He writes it to a nosy neighbour.",news:"Mrs Adele, widowed since 1998. The heart next to the name has another explanation."},
  {t:"The Bridge",q:"Who entrusted Mrs Adele to him? Write the name of the association.",any:["ponte|bridge|ponte"],show:"The Bridge Association",hint:"There's a welcome email, and a photographed sign.",news:"Volunteer driver since 1 October. Now that you know the name on the card, you've opened the November shifts in the association's app.",unlock:"pon"},
  {t:"coordinatrice",q:"Gabriella texts him often. What's her role?",any:["coordinat","responsabil|manager|supervisor"],show:"She's the coordinator",hint:"She signs the welcome email.",news:"She considers him the most punctual of her drivers."},
  {t:"7",q:"How many trips did he do in November?",a:["7","sette|seven","7 accompagnamenti|7 trips"],show:"Seven",hint:"Gabriella and the shifts app say so.",news:"Three Tuesdays, two Fridays and two cover shifts for a sick colleague."},
  {t:"60",q:"Let's move on to the flowers. How much did he spend at the florist between October and November?",a:["60","60,00","60 euro|60 euros","60€"],show:"60 €",hint:"In Bank there are four identical purchases.",news:"Fifteen euros every Friday: a bunch of violets."},
  {t:"Adele",q:"Who are the flowers for? Write the name.",any:["adele"],show:"For Mrs Adele",hint:"She thanks him, and the florist knows about \"the usual bunch\".",news:"\"Nobody had brought me flowers since my Aldo died.\" Ornella is the florist and thinks of a lucky woman: she is, in her own way."},
  {t:"Violetta di Parma",q:"And the perfume Lidia smells from the stairs? What is it called?",any:["violetta|violet"],show:"Violetta di Parma",hint:"Lidia recognises the smell, and he looked up its history in the Browser.",news:"It's Mrs Adele's perfume. It stays on whoever gives her their arm for four flights of stairs."},
  {t:"fisioterapia",q:"On Tuesdays it's Mrs Bice's turn. Where does he take her?",any:["fisioterap|physio","ginnastica|exercise"],show:"To physiotherapy",hint:"She writes it herself.",news:"Seventy-nine and exercises she can't stand. She calls him \"young man\"."},
  {t:"Geriatrics",q:"Which department does Dr Rossi work in?",any:["geriatr|geriatric"],show:"Geriatrics",hint:"There's a reminder from the hospital.",news:"She's Mrs Adele's doctor. Tommaso is listed as companion."},
  {t:"Torino",q:"Nadia thanks him. Which city is she writing from?",any:["torino"],show:"From Torino",hint:"She introduces herself in the message.",news:"She's Adele's daughter, and can't come down every week."},
  {t:"Adele",q:"Carla saw \"a lady\" getting out of his car in front of the hospital. Who was it?",any:["adele"],show:"Mrs Adele",hint:"He replies to her with an age.",news:"Carla is a neighbour. The gossip going round the building is about an 86-year-old woman."},
  {t:"cavaliere",q:"There's a note in the private album. What does Adele call him? \"To my...\"",any:["cavaliere|gentleman"],show:"\"To my Friday gentleman\"",hint:"The album code: Adele's age and Bice's age, side by side.",news:"\"Thank you for never being in a hurry.\""},
  {t:"13",q:"In the protected note he says when he'll tell Lidia. On which day in December?",all:["13"],show:"Saturday 13 December, at the party",hint:"The code: November's trips with a zero in front, then the euros of flowers.",news:"He didn't tell her because she laughed: \"You, a volunteer? You don't even take the rubbish out.\""},
  {t:"nessuna",q:"Adele, Gabriella, Mrs Bice, Nadia, Ornella, Carla, Dr Rossi. Who is Tommaso's lover? If none, write NONE.",any:["nessun|none|nobody|no one"],show:"None",hint:"Two passengers, a coordinator, a daughter, a florist, a neighbour, a doctor.",news:"Seven women and no cheating."},
  {t:"n",q:"The verdict for Lidia. A secret that takes nothing away from the couple doesn't count as \"Hiding something else\".",o:[["t","Cheating"],["n","Not cheating"],["a","Hiding something else"]],a:"n",show:"Not cheating",hint:"What does Lidia lose from this secret?",news:""}],
 win:{title:"Tommaso isn't cheating on Lidia. He's volunteering.",
  steps:["Since 1 October he's been a driver for The Bridge association: he takes elderly people to appointments.","On Tuesdays he takes Mrs Bice, 79, to physiotherapy. On Fridays Mrs Adele, 86, to hospital.","The flowers are violets for Adele, fifteen euros every Friday.","The perfume is Violetta di Parma: Adele's, who climbs four flights of stairs on his arm.","He didn't tell Lidia because when he mentioned it she laughed."],
  end:"Lidia reads the note from the \"Friday gentleman\" and is silent for a long time. \"I laughed,\" she says. \"I remember.\" She closes her bag. \"On 13 December I'm going to that party. And I'll bring Mrs Adele the violets myself.\""}
};
LIB.tune(19,e=>{
 LIB.clean(e);e.map=LIB.nopins(e.map);
 e.lists.mail.find(x=>x.id==="m1").lock="pon";
 e.pins={album:"8679",pon:"1312",note:"0711"};
 e.locks={album:{hint:"The age of the Friday lady, then the age of the Tuesday lady."},pon:{name:"Protected mail",hint:"The day of the association party, then the month."},note:{hint:"November's trips, with the zero, then my card number."}};
 e.spots=[
  {id:"s1",x:110,y:200,label:"Building",title:"A building with no lift",sub:"Oltretorrente",body:"Third floor. A very elderly lady only comes down the stairs on Fridays, arm in arm."},
  {id:"s2",x:50,y:140,label:"Hospital",title:"Maggiore Hospital",sub:"Geriatrics",body:"Waiting room on the first floor. Appointments on Friday mornings."},
  {id:"s3",x:160,y:150,label:"Florist",title:"Ornella's florist",sub:"★ 4,9",body:"Review: \"A gentleman buys violets every Friday at eight. He says they're for an eighty-six-year-old lady.\""},
  {id:"s4",x:310,y:150,label:"Home",title:"Tommaso and Lidia's home",sub:"",body:"Lidia says she smells a new perfume on the stairs, on Fridays."}];
 LIB.hints(e,["On which mornings does he go out?","The phone remembers where he stops.","…and where he stays for three hours.","Who lives there?","Who entrusted her to him? The email is locked.","Who texts him often?","Count the trips.","The florist, since October.","Who are the flowers for?","A perfume with a name.","Where does he go on Tuesdays?","Who is the doctor?","Someone thanks him from far away.","Who did the neighbour see?","A hidden note.","Tommaso wrote when to tell her.","Go back over who they all are.","The verdict."]);
});
})();
