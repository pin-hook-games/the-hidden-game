(function(){
/* Omicidi 13: Buonanotte papà (Bari). Soluzione: il geometra Vito Sisto. Firmava collaudi falsi e il costruttore lo aveva portato davanti alla crepa. Il figlio Nicola è innocente. */
const SC={
 site:()=>LIB.obj("#dfe5ea","🏗️","Lot B, the building site"),
 fam:()=>LIB.two("#8fb3c9","#55606b","#1f3a66","With Dad, laying the first stone"),
 crack:()=>LIB.obj("#d9d2c4","🧱","Pillar 12 · forwarded by Dad, 20:10"),
 pub:()=>LIB.doc("Il Trabucco pub, Monopoli","#b0764a",["Tuesday 22:15","2 beers, 1 sandwich","Total €19.00","N. Lorusso's card"]),
 coll:()=>LIB.doc("Inspection certificate","#55606b",["Lot B · pillar 12","Result: compliant","Date: 4 August","Signed: surveyor V. Sisto"]),
 fer:()=>LIB.doc("Lorusso Construction · notice","#33658a",["Closed for holidays","from 1 to 24 August","Site shut, no access","Concrete pours resumed on 26 August"])
};
const MAP=LIB.map({name:"Stylised map of Bari and the coast",
 water:[["M0 30Q200 60 400 120",50]],
 roads:["M40 110Q200 130 380 200","M100 110V240","M200 130V250","M40 190H260"],
 labels:[[150,92,"Bari"],[60,160,"Poggiofranco"],[206,196,"Japigia"],[330,186,"Monopoli"],[290,60,"Adriatic"],[250,150,"40 km"]],
 pins:[[80,200,"#d43d55","site, 21:40",9,16],[360,196,"#33658a","Nicola, 22:15",-90,22],[150,120,"#56666e","casa",9,16]]});

LIB.add(33,["Goodnight Dad","Nicola's mother wants to clear her son","Bari"],{
 map:MAP,scenes:SC,owner:"Nicola Lorusso",time:"08:30",date:"Thu 20 Nov",homeDate:"Thursday 20 November",
 appIds:"msg tel mail gal map cal note bank drive",
 late:"Nicola has been summoned to police headquarters with his phone. His mother had to give it back.",
 brief:"His mother has brought you the phone of her son Nicola Lorusso, 29. On Tuesday evening his father Michele, a builder, died falling from a floor slab at the Poggiofranco building site. That morning father and son had argued in front of the workers. Nicola is under investigation.",
 quote:"\"They argued about the business, it's true, and half the site heard them. But Nicola would never have raised a finger against his father. He says that evening he was in Monopoli. If there's something on this phone that proves it, please, find it.\"",
 chats:[
  {id:"papa",name:"Dad",sub:"",m:[
   ["Tue 08:40",1,"You're letting the business die. You're tired and you won't admit it."],
   ["Tue 08:42",0,"And you want to sell it to the first person who comes along. We'll talk about it later."],
   ["Tue 20:10",0,"[photo] Look at pillar 12. Does that look \"compliant\" to you?"],
   ["Tue 20:15",1,"No. Who inspected it?"],
   ["Tue 21:40",0,"I'm at the site with Vito, he's showing me the crack up close. Tomorrow we'll talk, you and me, calmly. Goodnight."],
   ["",2,"1 voice message deleted by mistake."],
   ["Tue 20:20",0,"Voice message (0:14): \"Nicola, if the inspections are fake like I think, Vito's going to land us all in jail. Tonight I'm putting him in front of that crack and I want to see the look on his face.\"","pil"]]},
  {id:"vito",name:"Surveyor Vito",sub:"",m:[
   ["Wed 07:30",0,"Nicola, what a tragedy. Last night I left at nine, your father wanted to stay and check things on his own."],
   ["Wed 07:40",1,"At nine? He wrote to me at 21:40 that you were with him."],
   ["Wed 07:45",0,"He must have been confused. He was very worked up about the argument with you."]]},
  {id:"pasq",name:"Pasquale site foreman",sub:"",m:[
   ["Tue 21:50",0,"[photo] She's here! 3.2 kilos. I've been at the hospital since this morning, I won't be in tomorrow."],
   ["Tue 21:55",1,"Congratulations Pasquà! Give the little one a kiss."]]},
  {id:"detullio",name:"Eng. De Tullio",sub:"",m:[
   ["Mon 11:00",0,"Nicola, my offer to take over the company still stands. I'm in Milano until Friday for the trade fair, let's talk when I'm back."],
   ["Mon 11:20",1,"Sir, my father isn't selling. And deep down neither am I."]]},
  {id:"saverio",name:"Saverio",sub:"",m:[
   ["ott",0,"Nicò, tell your father that in Germany they pay me double. No hard feelings, but he owed me my contributions."],
   ["ott",1,"I'll tell him. You're right about the contributions."]]},
  {id:"carbone",name:"Mr Carbone, lawyer",sub:"",m:[
   ["Tue 09:00",0,"If you don't hand over the Lot B flat by the end of the month I'm suing. Today and tomorrow I'm in Lecce for a hearing, call me back on Thursday."],
   ["Tue 09:10",1,"I'll call you back on Thursday."]]}
 ],
 lists:{
  mail:[
   {id:"m1",title:"Lorusso Construction",sub:"Summer closure",meta:"luglio",body:"The Lot B site is closed for holidays from 1 to 24 August.\nNo access, no concrete pours, no materials testing."},
   {id:"m2",title:"Lot B site",sub:"Caretaker's log",meta:"Wednesday",body:"Tuesday evening: surveyor Sisto in at 21:05, out at 22:20.\nMr Lorusso Michele in at 21:15. No exit."}],
  map:[
   {id:"g1",g:"Tuesday",title:"Monopoli, a pub on the harbour",sub:"21:10 - 23:30",meta:"Visit",body:"Arrived 21:10, left 23:30.\nThe Poggiofranco site is 40 kilometres away."},
   {id:"g2",g:"Tuesday",title:"Building site, Poggiofranco",sub:"07:30 - 09:00",meta:"Visit",body:"Morning only."}],
  bank:[
   {id:"b1",g:"Transactions",title:"Il Trabucco pub, Monopoli",sub:"Tue 22:15 · − €19.00"},
   {id:"b2",g:"Transactions",title:"Petrol, SS16 road",sub:"Tue 20:50 · − €40.00"}],
  cal:[
   {id:"c1",g:"This week",title:"Tue · Pub with Dario",sub:"21:00",body:"Monopoli."},
   {id:"c2",g:"This week",title:"Wed · Dad",sub:"09:00",body:"Talk calmly."}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the time of Dad's last message, four digits.\nNote below: the pillar number, written with four digits."},
   {id:"n2",title:"Tuesday",lock:"note",body:"This morning I said horrible things to him in front of everyone.\nI didn't want to sell. I wanted him to rest.\nThe last word he wrote to me is goodnight."}],
  drive:[
   {id:"d1",title:"Lot B inspections",sub:"Shared folder",meta:"3 files",body:"Three inspection certificates for pillars 10, 11 and 12, all \"compliant\".\nDates: 3, 4 and 5 August.\nAll signed by surveyor V. Sisto."}],
  tel:[
   {id:"t1",title:"Dad",sub:"Tue 20:12 · incoming, 5 min"},
   {id:"t2",title:"Mum",sub:"Wed 06:10 · incoming, 2 min"}]
 },
 photos:[
  {id:"p1",t:"set",title:"Site",sc:"site"},
  {id:"p2",t:"2019",title:"With Dad",sc:"fam"},
  {id:"p3",t:"Tue 20:10",title:"From Dad",sc:"crack"},
  {id:"p4",t:"Tue 22:15",title:"Receipt",sc:"pub"},
  {id:"h1",t:"Tue 20:30",title:"Inspection",sc:"coll",lock:"album"},
  {id:"h2",t:"lug",title:"Holidays",sc:"fer",lock:"album"}],
 pins:{note:"0012",album:"2140"},
 events:[{id:"a",q:3,kind:"call",from:"Surveyor Vito",lines:["\"Mrs Lorusso, is that you? It's Vito.\"","\"Nicola has some photos of the site on his phone: for the company's safety it's better to delete them, before the police see them and get the wrong idea.\"","\"Signora?\""]},
         {id:"b",q:9,kind:"sms",from:"Pasquale site foreman",text:"Signora, in August I was on holiday like everyone else. Nobody inspected anything, the site was padlocked. I'll put it in writing."}],
 qs:[
  {t:"21:40",q:"At what time did his father send Nicola his last message?",all:["2140"],show:"At 21:40",hint:"Chat with Dad.",news:"\"Tomorrow we'll talk, you and me, calmly. Goodnight.\" It doesn't sound like a father in the middle of a fight with his son."},
  {t:"Vito",q:"Who does he say he's at the site with, in that message?",any:["vito","sisto","geometra|surveyor"],show:"With Vito, the surveyor",hint:"Same message.",news:"But Vito wrote to Nicola that he left \"at nine\". One of the two times is false."},
  {t:"22:20",q:"At what time did the surveyor leave the site, according to the caretaker?",all:["2220"],show:"At 22:20",hint:"There's an email with the caretaker's log.",news:"In at 21:05, out at 22:20. He lied by an hour and twenty minutes. And Michele never left."},
  {t:"Monopoli",q:"Where was Nicola at 22:15?",any:["monopoli"],show:"In Monopoli",hint:"Maps, Bank and a receipt in Gallery.",news:"In a pub on the harbour, from 21:10 to 23:30, with his card swiped at 22:15."},
  {t:"40",q:"How many kilometres are there between Monopoli and the site?",a:["40","quaranta|forty","40 km","40 chilometri|40 kilometres|40 kilometers"],show:"40",hint:"Maps says so.",news:"Nicola couldn't have been on the slab. The morning's argument remains just an argument."},
  {t:"at the hospital",q:"Where was the site foreman Pasquale on Tuesday evening?",any:["ospedal|hospital","nata|born","nascit|birth","parto|labour|labor"],show:"At the hospital: his daughter was born",hint:"He sent a photo at 21:50.",news:"Three point two kilos. Eng. De Tullio was in Milano, Saverio works in Germany, the lawyer Carbone was in Lecce."},
  {t:"12",q:"Which pillar had his father photographed? Write the number.",a:["12","il 12|12","pilastro 12|pillar 12","dodici|twelve"],show:"Pillar 12",hint:"Message from 20:10.",news:"A crack in a pillar declared \"compliant\". Now that you know what he was looking at, you've recovered the deleted voice message in the chat with Dad.",unlock:"pil"},
  {t:"in jail",q:"In the voice message his father says where Vito will land them all if the inspections are fake. Where?",any:["galera|jail","prigione|prison","carcere|gaol"],show:"In jail",hint:"Listen to the recovered voice message.",news:"\"Tonight I'm putting him in front of that crack.\" He did. It was the 9 PM appointment."},
  {t:"3",q:"How many inspection certificates did Vito sign for Lot B?",a:["3","tre|three","3 verbali|3 certificates","tre verbali|three certificates"],show:"Three",hint:"Shared folder in Drive.",news:"Pillars 10, 11 and 12, all \"compliant\", dated 3, 4 and 5 August."},
  {t:"24",q:"But the site was closed for holidays. Until which day in August?",all:["24"],show:"Until 24 August",hint:"There's an email from the company.",news:"No access and no testing from the 1st to the 24th. The early-August inspections can't have been done."},
  {t:"4 August",q:"The certificate for pillar 12 is in the private album. What date is on it? Day and month.",all:["4","ago|aug"],show:"4 August",hint:"The album code is the time of his father's last message.",news:"Signed on a day when the site was padlocked."},
  {t:"buonanotte",q:"In the protected note Nicola writes the last word his father sent him. Which word?",any:["buonanotte|goodnight","buona notte|good night"],show:"\"Goodnight\"",hint:"The code is the pillar number, with zeros in front.",news:"\"I didn't want to sell. I wanted him to rest.\""},
  {t:"v",q:"Who did it?",o:[["n","Nicola, the son"],["v","Vito, the surveyor"],["p","Pasquale, the site foreman"],["d","Eng. De Tullio"],["s","Saverio, the former worker"],["c","Mr Carbone, the lawyer"],["x","Nobody: he fell on his own"]],a:"v",show:"Vito, the surveyor",hint:"Who was with him on the slab and lied about the time?",news:""}],
 win:{title:"It was the surveyor Vito Sisto. Nicola is innocent.",
  steps:["Michele had found a crack in pillar 12, which was recorded as inspected and \"compliant\".","Vito's three inspections are dated 3, 4 and 5 August, when the site was closed for holidays.","On Tuesday evening Michele took him to see the crack. At 21:40 he wrote to his son that he was with him.","Vito said he left at nine. The caretaker saw him leave at 22:20.","Nicola was in Monopoli, 40 kilometres away, with a receipt from 22:15."],
  end:"His mother reads Nicola's note and closes her eyes. \"Goodnight,\" she says. \"At least they said goodbye.\" She straightens her back. \"Now my son can walk into police headquarters with his head held high. And the surveyor can explain his Augusts.\""}
});
LIB.tune(33,e=>{
 LIB.clean(e);e.map=LIB.nopins(e.map);
 e.lists.mail.find(x=>x.id==="m2").lock="cus";
 e.pins={album:"2140",cus:"1203",note:"0405"};
 e.locks={album:{hint:"The time of his last message."},cus:{name:"Protected mail",hint:"The pillar in the photo, then how many certificates he signed."},note:{hint:"The August day of that certificate, then the minutes when the surveyor came in."}};
 e.spots=[
  {id:"s1",x:80,y:200,label:"Lot B site",title:"Lot B site",sub:"Poggiofranco",body:"The caretaker notes by hand who comes and goes after 6 PM."},
  {id:"s2",x:360,y:196,label:"Il Trabucco",title:"Il Trabucco pub",sub:"Monopoli · ★ 4.5",body:"Review: \"On Tuesday two lads at the bar until late. One kept looking at his phone, and at one point he was crying.\""},
  {id:"s3",x:150,y:120,label:"Home",title:"The Lorusso home",sub:"",body:"The father often went out in the evening for the site."}];
 LIB.hints(e,["The last message has a time.","Who did he say he was with?","The caretaker notes everything, but the email is locked.","Where was the son?","How far is it?","The site foreman has an alibi.","The father had photographed something.","A voice message says a lot.","The inspections are in a folder.","But was the site open in August?","The hidden certificate has a date.","Nicola wrote his father's last word.","Who was at the site with him, and who risked prison?"]);
});
})();
