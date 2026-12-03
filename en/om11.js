(function(){
/* Omicidi 11: Capolinea (Roma). Soluzione: Ezio, il passeggero della fermata 14 che gli prestava soldi a strozzo. Mario stava per denunciarlo. */
const SC={
 bus:()=>LIB.obj("#f0d9a0","🚌","The N8, depot, 11 PM"),
 sim:()=>LIB.two("#8fb3c9","#55606b","#1f3a66","With Simone, Sunday at the stadium"),
 vid:()=>LIB.shot("Video from 12 November",["\"Oi driver, wake up!\"","(three boys, laughter)"]),
 bar:()=>LIB.obj("#e9dfd0","☕","Nando's, closes at midnight"),
 f14:()=>LIB.doc("Stop 14 · Mario's photo","#a02822",["01:30, every night","Red jacket","Always gets on alone","Only gets off at the terminus"]),
 nota:()=>LIB.doc("What I owe S14","#231a1e",["1 September: 2,000","15 September: 2,400","1 October: 2,900 · 15 October: 3,500","1 November: 4,200"])
};
const MAP=LIB.map({name:"Stylised map of Roma",
 water:[["M150 0Q130 60 170 100Q200 140 160 190Q140 230 170 260",13]],
 parks:[`<ellipse cx="250" cy="40" rx="50" ry="26" fill="#d7e2c9"/>`],
 roads:["M180 110H380","M230 30V240","M300 60V230","M190 170H360","M20 90H140","M90 40V150"],
 labels:[[196,104,"Termini"],[246,150,"San Giovanni"],[320,224,"Tuscolano"],[340,104,"Tiburtina"],[36,172,"Monteverde"],[180,214,"Ostiense"],[340,60,"capolinea"]],
 pins:[[360,76,"#d43d55","terminus, 01:52",-104,-10],[300,150,"#56666e","stop 14",9,4],[250,200,"#33658a","casa",9,4]]});

LIB.add(31,["Terminus","Simone wants to know who killed his father Mario","Roma"],{
 map:MAP,scenes:SC,owner:"Mario Proietti",time:"09:00",date:"Fri 21 Nov",homeDate:"Friday 21 November",
 appIds:"msg tel mail gal map cal note",extraApps:[["corse","Trips","two_wheeler","#e2574c,#a02822"]],
 late:"The carabinieri asked for the phone. Simone had to take it to the station.",
 brief:"Simone has brought you the phone of his father Mario Proietti, 55, a night bus driver in Roma. On the night between Wednesday and Thursday a colleague found him dead on the bus parked at the terminus, at the end of the run. The phone was on the dashboard.",
 quote:"\"A week ago three boys insulted him and filmed it, the video went everywhere. Everyone thinks of them. But in the last few months Dad was a different person: he wasn't sleeping, he was counting money. And he had a contact saved as \"Stop 14\". Who saves a bus stop in their contacts?\"",
 chats:[
  {id:"simone",name:"Simone",sub:"Son",m:[
   ["Wed 19:00",0,"Dad, coming for lunch on Sunday? The little one wants to show you her new braces."],
   ["Wed 19:10",1,"I'll come. And on Sunday I need to tell you something I did. Nothing to be ashamed of, in the end."]]},
  {id:"f14",name:"Stop 14",sub:"",m:[
   ["",2,"Conversation cleared on Wednesday at 22:40."],
   ["1 Nov",0,"We're at 4,200. On the 15th it becomes 5,000.","f14"],
   ["Wed 18:00",0,"Tonight I'm getting on at the usual time. Bring it all or bring the car keys.","f14"],
   ["Wed 18:20",1,"I'm not bringing anything, Ezio. Tomorrow morning at 8 I'm going to the carabinieri. I've kept all the figures.","f14"],
   ["Wed 18:21",0,"We'll talk at the terminus.","f14"]]},
  {id:"franco",name:"Franco colleague",sub:"",m:[
   ["Wed 22:00",0,"Mario, tonight I'm right behind you on the next run. If I get there and you're still at the terminus I'll buy you a coffee from the machine."],
   ["Thu 02:31",0,"Mario, I got here at 02:28, your lights are on and you're not getting off. What are you doing, sleeping?"]]},
  {id:"madre",name:"Mother of one of the boys",sub:"",m:[
   ["Tue 10:00",0,"Mr Proietti, I'm the mother of one of the three in the video. I'm ashamed of him. He wants to apologise to you in person."],
   ["Tue 10:30",1,"Signora, they're kids. Send him to the depot on Saturday, I'll show him what a night shift is like."],
   ["Thu 08:00",0,"I've heard. On Wednesday evening the three of them were at the concert at EUR, I drove them there myself and they came home at 2. I'm saying it for the investigators."]]},
  {id:"rita",name:"Rita",sub:"",m:[
   ["Mon 12:00",0,"Mario, from Pescara I'm sending you the usual photo of the sea. Are you eating? Simone says you've lost weight."],
   ["Mon 12:10",1,"I'm eating, Rita. Thanks for still worrying."]]},
  {id:"serra",name:"Dr Serra",sub:"",m:[
   ["Mon 09:00",0,"Proietti, having seen the video I've revoked the suspension: you behaved correctly. I apologise for the haste."],
   ["Mon 09:10",1,"Thank you, sir."]]},
  {id:"nando",name:"Nando café",sub:"",m:[
   ["Wed 23:50",0,"Mario, I close at midnight. I'll leave your croissant on the coffee machine at the terminus as always."]]}
 ],
 lists:{
  corse:[
   {id:"x1",g:"Last run · line N8",title:"Stop 14",sub:"01:31 · 1 passenger boards",body:"At 01:31 a passenger boards. Nobody else on board."},
   {id:"x2",g:"Last run · line N8",title:"Stops 15 - 22",sub:"No boardings, no alightings",body:"No doors opened until the terminus."},
   {id:"x3",g:"Last run · line N8",title:"Terminus",sub:"Arrived 01:52 · on board: 1",body:"Arrived at 01:52.\nPassengers on board on arrival: 1.\nFront door opened at 02:06."},
   {id:"x4",g:"Next run",title:"Franco · arrival at the terminus",sub:"02:28",body:"Arrived at 02:28."}],
  mail:[
   {id:"m1",title:"Carabinieri station",sub:"Appointment",meta:"Wednesday",body:"Mr Proietti, I'll expect you on Thursday at 8 to file the report. Bring your notes with the figures and dates.\nWarrant Officer Conti"},
   {id:"m2",title:"Dental practice",sub:"Receipt",meta:"1 September",body:"Braces for the granddaughter: €2,000.00, paid in cash by her grandfather."}],
  map:[
   {id:"g1",g:"Night between Wednesday and Thursday",title:"Terminus",sub:"from 01:52",meta:"Last position",body:"The phone stayed on the dashboard."}],
  cal:[
   {id:"c1",g:"This week",title:"Thu · Warrant Officer C.",sub:"08:00",body:"Bring the figures."},
   {id:"c2",g:"This week",title:"Sat · The boy from the video",sub:"22:00",body:"Tour of the depot."}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the last run's arrival time at the terminus, four digits.\nNote below: how much I owe S14 now."},
   {id:"n0",title:"What I owe S14",body:"1 September: 2,000.\n15 September: 2,400.\n1 October: 2,900.\n15 October: 3,500.\n1 November: 4,200.\nI never signed anything."},
   {id:"n2",title:"For Simone",lock:"note",body:"I borrowed the 2,000 for the little one's braces and didn't tell you, because you were out of work.\nIt's not your fault. It's my fault for trusting someone who gets on my bus.\nOn Thursday I'm reporting him."}],
  tel:[
   {id:"t1",title:"Stop 14",sub:"Wed 18:25 · incoming, 2 min"},
   {id:"t2",title:"Carabinieri",sub:"Wed 11:00 · outgoing, 9 min"}]
 },
 photos:[
  {id:"p1",t:"Wed 22:55",title:"Off we go",sc:"bus"},
  {id:"p2",t:"ott",title:"With Simone",sc:"sim"},
  {id:"p3",t:"12 Nov",title:"That video",sc:"vid"},
  {id:"p4",t:"Mon",title:"Nando",sc:"bar"},
  {id:"h1",t:"10 Nov · 01:30",title:"Him",sc:"f14",lock:"album"},
  {id:"h2",t:"1 Nov",title:"The figures",sc:"nota",lock:"album"}],
 pins:{note:"4200",album:"0152"},
 events:[{id:"a",q:3,kind:"call",from:"Stop 14",lines:["«Mario?»","\"...Who is this? Ah. My condolences. I was an acquaintance.\"","\"Listen, your father owed me some money. Let's talk it over calmly, between us, no paperwork.\""]},
         {id:"b",q:9,kind:"sms",from:"Franco colleague",text:"Simone, something I also told the carabinieri: when I arrived, a man in a red jacket was walking away from the terminus."}],
 qs:[
  {t:"01:52",q:"The trips app records the last run. What time did Mario arrive at the terminus?",all:["152"],show:"At 01:52",hint:"Open the Trips app.",news:"His colleague Franco found him at 02:28. In between there are thirty-six minutes."},
  {t:"1",q:"How many passengers were on board on arrival?",a:["1","uno|one","un passeggero|one passenger","1 passeggero|1 passenger"],show:"One",hint:"Terminus line.",news:"A single passenger, who stayed on the bus until the end. The door opened at 02:06."},
  {t:"14",q:"At which stop had he boarded?",a:["14","alla 14|14","fermata 14|stop 14","la 14|number 14"],show:"At stop 14",hint:"Scroll through the run's stops.",news:"\"Stop 14\" is also the name of a contact. Now that you've connected the two, you've recovered the conversation Mario had cleared.",unlock:"f14"},
  {t:"Ezio",q:"What is \"Stop 14\"'s real name?",any:["ezio"],show:"Ezio",hint:"Mario calls him by name in the recovered messages.",news:"\"Bring it all or bring the car keys.\" He's no friend."},
  {t:"2200",q:"Mario kept the figures. By how many euros did the debt grow from 1 September to 1 November?",a:["2200","2.200","2200 euro|2200 euros","2.200 euro|2,200 euros","2.200 €"],show:"€2,200: from 2,000 to 4,200",hint:"There's a note with the figures. Do the subtraction.",news:"More than doubled in two months, without a signature. It's called loan sharking."},
  {t:"Conti",q:"Who did Mario have an appointment with on Thursday at 8? Write the surname.",any:["conti","maresciallo|warrant officer","carabinier"],show:"With Warrant Officer Conti",hint:"Mail and Calendar.",news:"To file the report, with his notes. Ezio found out on Wednesday at 18:20, from Mario himself."},
  {t:"at the terminus",q:"What did Ezio reply? \"We'll talk...\"",any:["capolinea|terminus"],show:"\"We'll talk at the terminus\"",hint:"Last recovered message.",news:"Seven hours later he boarded at stop 14 and only got off at the terminus."},
  {t:"at the concert",q:"And the three boys from the video? Where were they on Wednesday evening?",any:["concert","eur"],show:"At a concert at EUR",hint:"One of their mothers writes it.",news:"Driven there and brought home at 2. Mario had already forgiven them: he was expecting one of them at the depot on Saturday."},
  {t:"02:28",q:"His colleague Franco: what time did he arrive at the terminus?",all:["228"],show:"At 02:28",hint:"Trips app, next run.",news:"With another bus with full GPS tracking. He's the one who raised the alarm."},
  {t:"Pescara",q:"His ex-wife Rita: which city is she writing from?",any:["pescara"],show:"From Pescara",hint:"Monday's message.",news:"She still worries about him. Dr Serra had revoked the suspension, and Nando's café closes at midnight."},
  {t:"rosso",q:"In the private album Mario kept a photo taken secretly. What colour is the man's jacket?",any:["ross|red"],show:"Red",hint:"The album code is the arrival time at the terminus.",news:"\"Always gets on alone, only gets off at the terminus.\" Mario had been collecting evidence for weeks."},
  {t:"the braces",q:"In the protected note he explains to his son why he'd borrowed that money. To pay for what?",any:["apparecchi|brace","denti|teeth","dentist"],show:"His granddaughter's braces",hint:"The code is the amount he owed in November.",news:"\"Because you were out of work.\" Two thousand euros for a little girl's teeth."},
  {t:"e",q:"Who did it?",o:[["r","The three boys from the video"],["e","Ezio, the passenger from stop 14"],["f","Franco, the colleague"],["t","Rita, the ex-wife"],["s","Dr Serra"],["n","Nando, the barman"],["x","Nobody: he was taken ill"]],a:"e",show:"Ezio",hint:"Who was the only one on board at the terminus?",news:""}],
 win:{title:"It was Ezio, the passenger from stop 14.",
  steps:["Mario had borrowed €2,000 from a regular passenger. In two months it had become 4,200.","On Wednesday at 18:20 he wrote that on Thursday at 8 he would report him. The reply: \"We'll talk at the terminus\".","At 01:31 a single passenger boarded at stop 14. At 01:52 he was still on board, alone with Mario.","Franco arrived at 02:28 and saw a man in a red jacket walking away.","The three boys from the video were at a concert. Rita lives in Pescara."],
  end:"Simone reads the note to the end. \"The braces,\" he says. \"He paid for them, and I thought the dentist had given us a discount.\" He wipes his face. \"I'll take the figures to the warrant officer. At eight, as he was going to.\""}
});
LIB.tune(31,e=>{
 LIB.clean(e);e.map=LIB.nopins(e.map);
 e.lists.note.find(x=>x.id==="n0").lock="deb";
 e.pins={album:"0152",deb:"1422",note:"2035"};
 e.locks={album:{hint:"The time the run ended."},deb:{name:"Protected note",hint:"His stop, then the last one before the terminus."},note:{hint:"The hundreds of the braces, then the hundreds of mid-October."}};
 e.spots=[
  {id:"s1",x:360,y:76,label:"Terminus",title:"Terminus",sub:"Bus yard",body:"At night the ticket office is closed and its camera switched off."},
  {id:"s2",x:300,y:150,label:"Stop 14",title:"Stop 14 · café",sub:"★ 3,8",body:"Review by the barman: \"An older man always waits for the last bus out front here. Not a single night he isn't there.\""},
  {id:"s3",x:250,y:200,label:"Home",title:"Mario's home",sub:"",body:"On the fridge, his granddaughter's drawing of herself with braces."}];
 LIB.hints(e,["The trips app records the arrival.","How many were on board?","Where had he boarded?","The nickname hides a name.","Mario kept the figures, under lock and key.","An important appointment on Thursday.","A short reply, recovered.","The boys from the video have an alibi.","The colleague arrived later.","The ex is writing from far away.","A photo taken secretly.","Mario wrote to his son.","Who was on board, and who was about to be reported?"]);
});
})();
