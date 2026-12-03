(function(){
/* Omicidi 4: Stanza 212 (Rimini). Soluzione: Paola Sarti, collega della vittima, registrata nella 214 come «Rossi». Il portiere Ivan è innocente. */
const SC={
 hall:()=>LIB.obj("#e9dfd0","🛎️","The reception desk, night shift"),
 park:()=>LIB.car("#55606b","FP 482 KR"),
 heat:()=>LIB.obj("#cfd8df","🌡️","Room 305, broken radiator"),
 fam:()=>LIB.two("#8fb3c9","#7a3b5a","#1f3a66","Ivan with his daughter, August bank holiday"),
 keys:()=>LIB.doc("Key card log · night","#33658a",["23:40 card 214 issued (Rossi)","01:58 door 212 opened with card 214","02:36 door 214 opened from inside","No other openings on the second floor"]),
 old:()=>LIB.doc("Car park log · October","#55606b",["Plate FP 482 KR","Guest: Sarti Paola","Company: Tecnofarma","Room 118 · 2 nights"])
};
const MAP=LIB.map({name:"Stylised map of Rimini",
 water:[["M0 20Q200 60 400 110",60]],
 roads:["M20 110Q200 150 380 200","M80 120V240","M180 140V250","M280 170V255","M30 200H300"],
 labels:[[70,104,"Marina Centro"],[30,150,"Historic centre"],[90,216,"Station"],[190,134,"lungomare"],[250,60,"Adriatic"],[290,196,"Miramare"]],
 pins:[[130,128,"#d43d55","Hotel Bellariva",9,-8],[70,190,"#56666e","Ivan's home",9,-8]]});

LIB.add(24,["Room 212","The lawyer of Ivan, a night porter, wants to clear him","Rimini"],{
 map:MAP,scenes:SC,owner:"Ivan Petrov",time:"11:30",date:"Wed 19 Nov",homeDate:"Wednesday 19 November",
 appIds:"msg tel mail gal map cal note drive",extraApps:[["centr","Switchboard","call","#7c8aa0,#39445a"]],
 late:"The validation hearing has started. The lawyer had to go into court with what she had.",
 brief:"The duty lawyer has brought you the work phone of Ivan Petrov, 51, night porter at the Hotel Bellariva in Rimini. On the night between Monday and Tuesday a sales rep, Carlo Mele, was killed in room 212, between 2:10 and 2:30. Ivan is in custody and the hearing is in half an hour.",
 quote:"\"Ivan was the only one awake in the hotel, he'd argued with the victim over a tip and he has an old record for a brawl. For the prosecutors that's enough. He swears that at that time he was at the desk. This is the night reception phone: if there's proof he didn't move, it's in here.\"",
 chats:[
  {id:"mele",name:"Guest 212, Mr Mele",sub:"",m:[
   ["Mon 20:15",0,"You're rude. Two euros tip isn't enough for you? I'll speak to the manager."],
   ["Mon 20:20",1,"I apologise, Mr Mele. I answered badly, it's been a long day."],
   ["Mon 23:10",0,"Reception: if my colleague Paola Sarti arrives tell her I'll come down at 8. Don't give her my room number, under any circumstances."],
   ["Mon 23:12",1,"Certainly."]]},
  {id:"dir",name:"Mgr Fabbri",sub:"",m:[
   ["Mon 20:40",0,"Petrov, 212 complained about you. That's the second warning this year. At the third we part ways."],
   ["Mon 20:45",1,"You're right, sir. It won't happen again."],
   ["Tue 03:05",1,"Sir, come right away. 212. I've called 112."],
   ["Tue 03:06",0,"On my way, I'm at home in Riccione. Twenty minutes."]]},
  {id:"nadia",name:"Nadia housekeeping",sub:"",m:[
   ["Mon 21:55",0,"Ivan I finish at 10. The master key is in the safe in the office as always, I've signed."],
   ["Mon 21:56",1,"Ok. Goodnight."]]},
  {id:"samir",name:"Samir deliveries",sub:"",m:[
   ["Tue 01:48",0,"Pizza for 108, I'm outside."],
   ["Tue 01:49",1,"I'll let you in. First floor, don't go any higher."],
   ["Tue 01:54",0,"Delivered, heading out. Night boss."]]},
  {id:"weber",name:"Guest 305, Mr Weber",sub:"",m:[
   ["Tue 02:12",0,"The radiator is making a terrible noise. I'll call you."],
   ["Tue 02:33",0,"Thank you for your patience on the phone. It works now."]]},
  {id:"elisa",name:"Mrs Mele",sub:"",m:[
   ["Tue 09:20",0,"I'm Carlo Mele's wife, I'm writing from Bologna, I'm leaving now. My husband told me that in Rimini he'd finally get back the 40,000 euros he lent a colleague. Has anyone seen her?"]]},
  {id:"rossi",name:"Guest 214, Mrs Rossi",sub:"",m:[
   ["Mon 23:42",1,"Mrs Rossi, a reminder about your ID for registration."],
   ["Mon 23:44",0,"I'll bring it in the morning, it's in the car. I paid cash, isn't that enough?"]]}
 ],
 lists:{
  centr:[
   {id:"x1",g:"Internal calls · night between Monday and Tuesday",title:"Room 305 → reception",sub:"02:14 - 02:31",meta:"Answered at the desk",body:"Call from 02:14 to 02:31.\nAnswered on the desk landline, ground floor.\nThe landline is not cordless: whoever answers is at the desk."},
   {id:"x2",g:"Internal calls · night between Monday and Tuesday",title:"Room 108 → reception",sub:"01:40 - 01:41",meta:"Answered at the desk",body:"\"A pizza's coming, send them up.\""},
   {id:"x3",g:"Internal calls · night between Monday and Tuesday",title:"Room 212 → reception",sub:"No calls",body:"No calls from 212 after 23:10."}],
  mail:[
   {id:"m1",title:"Management",sub:"November shifts",meta:"1 November",body:"Nights: Petrov, 10 PM to 6 AM, alone.\nHousekeeping: Nadia, 2 PM to 10 PM."},
   {id:"m2",title:"Bookings",sub:"Walk-in arrival, room 214",meta:"Monday 23:40",body:"Guest: \"Rossi\", one night, cash payment.\nID: not yet registered."}],
  map:[
   {id:"g1",g:"Night between Monday and Tuesday",title:"Hotel Bellariva, ground floor",sub:"22:00 - 06:00",meta:"Work phone",body:"The work phone didn't leave the ground floor all night, except at 03:02 (second floor, two minutes)."}],
  cal:[
   {id:"c1",g:"This week",title:"Mon - Fri · Night",sub:"22:00 - 06:00",body:"Alone."}],
  note:[
   {id:"n1",title:"Handover",body:"Every night I photograph the key card log and the car park, for the morning colleague.\nPrivate album: the time of the last opening of 212, four digits.\nNote below: Mrs Rossi's room number, with a zero in front."},
   {id:"n2",title:"For the lawyer",lock:"note",body:"1. I argued with Mele over the tip, that's true.\n2. At 2:14 I was on the phone with 305: it's on the switchboard.\n3. The lady in 214 never gave her ID.\n4. I didn't mention the 2019 brawl straight away because I'm afraid of losing my job. I have a daughter."}],
  drive:[
   {id:"dk",title:"Key card log, night",sub:"Photo from 05:50",meta:"Handover",body:"23:40 card for 214 issued (guest Rossi).\n01:58 door 212 opened with the card for 214.\n02:36 door 214 opened from inside.\nNo other openings on the second floor until 03:02 (staff card)."},
   {id:"d0",title:"Car park log, archive",sub:"Protected",meta:"To open",body:"Archive of number plates from previous months.\nTo search you need to know who you're talking about."},
   {id:"d1",u:"reg",title:"Car park log · October",sub:"Plate FP 482 KR",meta:"Recovered",body:"FP 482 KR: guest Sarti Paola, company Tecnofarma, room 118, two nights in October.\nThe same plate was photographed on Monday at 23:45, next to the name \"Rossi\"."}],
  tel:[
   {id:"t1",title:"112",sub:"Tue 03:04 · outgoing, 3 min"},
   {id:"t2",title:"Mgr Fabbri",sub:"Tue 03:05 · outgoing, 1 min"}]
 },
 photos:[
  {id:"p1",t:"Mon 22:05",title:"Desk",sc:"hall"},
  {id:"p2",t:"Mon 23:45",title:"Car park, space 9",sc:"park"},
  {id:"p3",t:"Tue 02:35",title:"305",sc:"heat"},
  {id:"p4",t:"ago",title:"With Sofia",sc:"fam"},
  {id:"h1",t:"Tue 05:50",title:"Key card log",sc:"keys",lock:"album"},
  {id:"h2",t:"ott",title:"Archive",sc:"old",lock:"album"}],
 pins:{note:"0214",album:"0158"},
 events:[{id:"a",q:4,kind:"call",from:"Guest 214, Mrs Rossi",lines:["\"Reception? It's Mrs Rossi, I left early.\"","\"I left a charger in the room. Never mind, throw it away. And there's no need to register my ID, is there? I've paid anyway.\"","\"Hello?\""]},
         {id:"b",q:10,kind:"sms",from:"Mgr Fabbri",text:"Counsel, if you have the phone: Petrov is stubborn but in twelve years he's never left the desk. This from someone who wanted to fire him."}],
 qs:[
  {t:"01:58",q:"Every night Ivan photographs the key card log. At what time was the door of 212 opened for the last time?",all:["158"],show:"At 01:58",hint:"Ivan also saves the log in Drive, for the morning colleague.",news:"Twelve minutes before the window given by the pathologist. Someone went in, and the victim didn't call reception."},
  {t:"214",q:"With the card of which room was 212 opened?",a:["214","la 214|214","stanza 214|room 214"],show:"With the card for 214",hint:"It's on the same line of the log.",news:"Not with the master key, and not with a reception card. With another guest's card."},
  {t:"Rossi",q:"Under what name is 214 registered?",any:["rossi"],show:"\"Rossi\"",hint:"There's a bookings email and a chat.",news:"Arrived at 23:40 with no booking, for one night only."},
  {t:"in cash",q:"How did Mrs Rossi pay?",any:["contant|cash","cash"],show:"In cash, without ID",hint:"She writes it herself.",news:"No card, no ID. All that's left of her is a common surname."},
  {t:"17",q:"And Ivan? For how many minutes was he on the phone with room 305 that night?",a:["17","17 minuti|17 minutes","diciassette|seventeen"],show:"17 minutes, from 02:14 to 02:31",hint:"Open the Switchboard app and do the maths.",news:"He answered on the desk landline, which isn't cordless. For almost the entire window of the murder he was on the ground floor."},
  {t:"the radiator",q:"What was Mr Weber in 305 complaining about?",any:["termosif|radiator","riscald|heating","calorif|heater"],show:"The radiator",hint:"Chat with 305.",news:"Weber confirms it in writing at 02:33. He's a witness who doesn't know either of them."},
  {t:"108",q:"At 01:48 a delivery driver came in. Which room did he deliver to?",a:["108","la 108|108","stanza 108|room 108"],show:"To 108, on the first floor",hint:"Chat with Samir.",news:"In at 01:49, out at 01:54. Four minutes before 212 was opened."},
  {t:"22",q:"Nadia has the master key. What time did she finish her shift?",a:["22","22:00","alle 22|at 22","le 22|10 pm","22.00"],show:"At 10 PM",hint:"She writes it herself.",news:"The master key was in the safe in the office, signed for. And 212 wasn't opened with it."},
  {t:"Riccione",q:"The manager wanted to fire Ivan. Where was he at 03:06?",any:["riccione"],show:"At home, in Riccione",hint:"Tuesday night's chat.",news:"Twenty minutes' drive. And he had no reason to want a guest dead."},
  {t:"40000",q:"The victim's wife wrote to reception. How many euros was Carlo Mele supposed to get back in Rimini?",a:["40000","40.000","40000 euro|40000 euros","40.000 euro|40,000 euros","40.000 €","40mila|40k"],show:"40.000 €",hint:"Tuesday morning's message.",news:"Lent to a colleague. She was writing from Bologna: a motive, but not for herself."},
  {t:"Paola Sarti",q:"Mele had asked that his room number not be given to someone. Who? First name and surname.",all:["paola","sarti"],show:"Paola Sarti, the colleague",hint:"Reread guest 212's messages.",news:"\"Under any circumstances.\" Now that you have a name, you've opened the car park archive in Drive.",unlock:"reg"},
  {t:"Tecnofarma",q:"The car photographed on Monday at 23:45 had been here before in October. Which company was the registration under?",any:["tecnofarma"],show:"Tecnofarma",hint:"Open the recovered log in Drive.",news:"Same plate, FP 482 KR. In October the guest was called Sarti Paola. On Monday she called herself Rossi."},
  {t:"02:36",q:"Still in the key card log: at what time did the door of 214 open for the last time?",all:["236"],show:"At 02:36",hint:"Third line of the key card log.",news:"From inside, and nobody went back in. \"Mrs Rossi\" left without checking out."},
  {t:"118",q:"The old car park log is in the private album. Which room did Paola Sarti sleep in in October?",a:["118","la 118|118","stanza 118|room 118"],show:"In 118",hint:"The album code is the time of the last opening of 212, four digits.",news:"She already knew the hotel, the floors and the porter's routine."},
  {t:"2019",q:"In the protected note Ivan admits something he'd kept quiet. What year was the brawl?",a:["2019"],show:"2019",hint:"The code is Mrs Rossi's room number, with a zero in front.",news:"He kept quiet for fear of losing his job, not to hide a crime."},
  {t:"p",q:"Who did it?",o:[["i","Ivan, the porter"],["p","Paola Sarti, the colleague in 214"],["f","Manager Fabbri"],["n","Nadia, from housekeeping"],["s","Samir, the delivery driver"],["w","Mr Weber in 305"],["e","The victim's wife"]],a:"p",show:"Paola Sarti",hint:"Whose card opened 212?",news:""}],
 win:{title:"It was Paola Sarti. Ivan is innocent.",
  steps:["212 was opened at 01:58 with the card for room 214, not with the master key.","214 had been taken at 23:40 by a \"Mrs Rossi\", in cash and without ID.","Mrs Rossi's car has the same plate registered in October to Paola Sarti, the victim's colleague, who owed him €40,000.","From 02:14 to 02:31 Ivan was on the desk landline with room 305.","The delivery driver left at 01:54, Nadia had finished at 10 PM, the manager was in Riccione."],
  end:"The lawyer photographs the key card log and closes the folder. \"Seventeen minutes on the phone about a radiator,\" she says. \"The most useful phone call of his life.\" She walks into court five minutes early."}
});
LIB.tune(24,e=>{
 LIB.clean(e);e.map=LIB.nopins(e.map);
 e.lists.drive.find(x=>x.id==="dk").lock="tes";
 e.pins={album:"0158",tes:"0212",note:"1836"};
 e.locks={album:{hint:"The minute a door opened with the wrong card."},tes:{name:"Protected file",hint:"The room where it happened, with the zero in front."},note:{hint:"The October room, then the minutes when 214 opened again."}};
 e.spots=[
  {id:"s1",x:130,y:128,label:"Hotel Bellariva",title:"Hotel Bellariva",sub:"★★★ · ★ 3,8",body:"Reception on the ground floor. Service lift at the back, near the car park.\nReview: \"The night porter is kind, but he's always on the phone.\""},
  {id:"s2",x:70,y:190,label:"Ivan's home",title:"Ivan's home",sub:"",body:"A studio flat ten minutes from the hotel."},
  {id:"s3",x:300,y:60,label:"Riccione →",title:"Riccione",sub:"",body:"Review of a nightclub: \"The manager of a Rimini hotel is here every Monday, until four.\""}];
 LIB.hints(e,["Ivan photographs a log every night, but the file is locked.","With which card?","Whose name is that room under?","How did she pay?","Ivan has an alibi on the phone.","What was the guest complaining about?","A delivery driver came in at night.","The housekeeper has the master key.","The manager was far away.","The victim's wife wrote.","The victim had asked for discretion about someone.","A car had been here before.","When did that door open again?","The old car park log is hidden.","Ivan admitted something.","Who was in the room next door, under a false name?"]);
});
})();
