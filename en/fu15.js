(function(){
/* Furti 15: Vigilia (Venezia). Soluzione: la guardia giurata Renzi.
   Buco di 40 minuti nel registro delle ronde (2:10-2:50), una telecamera spenta «per manutenzione» che nessuno aveva chiesto, una barca noleggiata a nome del cognato, i pezzi su un mercatino online. Falsa pista: il commesso stagionale Kevin. Gualtieri fa la perizia. */
const SC={
 neg:()=>LIB.obj("#33658a","🏺","The shop, Calle dei Fabbri"),
 ron:()=>LIB.doc("Patrol log · 24-25 December","#55606b",["1:30 · Calle dei Fabbri ✓","2:10 · Campo San Luca ✓","2:50 · Rialto ✓","(40 minutes with no check-ins)"]),
 avv:()=>LIB.doc("Technical notice","#a02822",["Camera 3, Calle dei Fabbri","switched off for maintenance","24 Dec, 2:00 - 3:00","requested by: \"night security\""]),
 bar:()=>LIB.doc("Boat hire · receipt","#2f6b4f",["Motorboat, 24 Dec","1:00 - 4:00","in the name of: Luigi Pavan","paid in cash"]),
 mer:()=>LIB.doc("Online marketplace · screenshot","#7a3b5a",["Blue sommerso glass vase","signed \"A.Z. 2019\"","Red filigree bowl","seller: luigi_pv"]),
 kev:()=>LIB.two("#f0d9a0","#7a3b5a","#2f6b4f","Kevin, the Christmas shop assistant, with his family")
};
const MAP=LIB.city("Venezia",[[40,52,"Cannaregio"],[132,132,"Calle dei Fabbri"],[276,132,"Rialto"],[40,232,"Giudecca"],[300,40,"Fondamenta Nuove"],[200,200,"San Marco"]],
 [[150,150,"#d43d55","the shop",9,-10],[280,150,"#33658a","Rialto",9,-8]],[["M0 214Q200 176 400 226",40],["M200 0Q240 120 210 250",14]]);

LIB.add(55,["Christmas Eve","Alvise wants to know who emptied his glass shop on Christmas night","Venezia"],{
 map:MAP,scenes:SC,owner:"Alvise Zennaro",time:"11:00",date:"Sat 27 Dec",homeDate:"Saturday 27 December",
 appIds:"msg tel mail gal map cal note web",
 late:"Alvise has to go to the police to sign a supplementary report. He's taking his phone back.",
 brief:"On the night between 24 and 25 December the art glass shop of Alvise Zennaro, 55, in Venezia, was emptied: thirty-two signed pieces. The lock was opened, the alarm cut. A security guard patrols the area. Alvise has given you his phone.",
 quote:"\"Everyone tells me: the boy you took on for Christmas. Three weeks in the shop and he knows where things are. But I'm fond of Kevin. And the insurance assessor, a certain Gualtieri, asked some odd questions, about the boat, about the patrol times. As if he was more interested than he needed to be.\"",
 chats:[
  {id:"ren",name:"Renzi",sub:"Night security",m:[
   ["24 Dec 23:00",0,"Merry Christmas Mr Zennaro, I'll look after your shop tonight. I'll go by every forty minutes."],
   ["25 Dec 8:00",0,"Mr Zennaro, what a disaster. I went by at 1:30 and everything was locked. At 2:50 I was at Rialto."],
   ["",2,"1 message deleted."],
   ["26 Dec",0,"Mr Zennaro, if the insurance company asks, camera 3 had been under maintenance for days. It's not down to me.","ren"]]},
  {id:"kev",name:"Kevin",sub:"Shop assistant",m:[
   ["24 Dec 19:00",0,"Happy Christmas Eve, boss! Tonight I'm at my parents' in Mestre, midnight Mass with my grandma."],
   ["25 Dec",0,"Boss, I'm devastated about the shop. Tell me what I can do."]]},
  {id:"tec",name:"Camera company",sub:"",m:[
   ["26 Dec",0,"Mr Zennaro, we didn't carry out any maintenance on camera 3. The notice was sent from the night security number, on the night of the 24th."]]},
  {id:"gua",name:"Assessor Gualtieri",sub:"",m:[
   ["26 Dec",0,"Mr Zennaro, tell me the patrol times and the guard's name. I need them. And the last time you saw a boat belonging to a relative of the guard in the canal."],
   ["26 Dec",1,"Why the boat?"],
   ["26 Dec",0,"Professional curiosity. I'm noting everything down."]]}
 ],
 lists:{
  web:[
   {id:"w1",g:"History",title:"Online marketplace · sommerso glass",sub:"searched Friday",body:"Blue sommerso glass vase signed \"A.Z. 2019\", red filigree bowl. Seller: luigi_pv."},
   {id:"w2",g:"History",title:"Luigi Pavan",sub:"",body:"Brother-in-law of Renzi, night security. Owns a motorboat."}],
  mail:[
   {id:"m1",title:"Vigilanza Lagunare",sub:"Patrol log",meta:"26 December",body:"Guard Renzi, night of 24-25 December:\n1:30 Calle dei Fabbri\n2:10 Campo San Luca\n2:50 Rialto\nNo check-ins between 2:10 and 2:50."},
   {id:"m2",title:"Cannaregio Boat Hire",sub:"Receipt",meta:"26 December",body:"Motorboat hired on 24 December from 1:00 to 4:00, in the name of Luigi Pavan, paid in cash."}],
  map:[
   {id:"g1",g:"Places",title:"Calle dei Fabbri",sub:"The shop",body:"It backs onto a canal: a boat can moor under the back window."}],
  cal:[
   {id:"c1",g:"December",title:"24 Dec · Shop closes",sub:"19:00",body:""}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the time the guard disappeared, four digits with the zero in front.\nNote below: the year of the signature on the blue vase."},
   {id:"n2",title:"For the police",lock:"note",body:"Renzi announces patrols every forty minutes, and between 2:10 and 2:50 he disappears.\nCamera 3 is switched off with a notice from the security number.\nHis brother-in-law hires a boat from 1 to 4, and sells my glass online.\nKevin was in Mestre with his grandma."}],
  tel:[
   {id:"t1",title:"Camera company",sub:"26 Dec · outgoing, 7 min"}]
 },
 photos:[
  {id:"p1",t:"nov",title:"The shop",sc:"neg"},
  {id:"p2",t:"dic",title:"Kevin",sc:"kev"},
  {id:"p3",t:"26 Dec",title:"Patrols",sc:"ron"},
  {id:"h1",t:"26 Dec",title:"Notice",sc:"avv",lock:"album"},
  {id:"h2",t:"26 Dec",title:"Boat",sc:"bar",lock:"album"},
  {id:"h3",t:"Fri",title:"Marketplace",sc:"Wed",lock:"album"}],
 pins:{note:"2019",album:"0210"},
 events:[{id:"a",q:3,kind:"sms",from:"Kevin",text:"Boss, my grandma says if needed she'll come to the police herself to say I was with her. She's 88 and very keen to see a police station."},
         {id:"b",q:7,kind:"call",from:"Gualtieri",lines:["\"It's Gualtieri. One last question: the lock on the back door, what make was it?\"","\"Thank you. I have everything I need.\"","\"For the file, I mean. Happy holidays.\""]}],
 qs:[
  {t:"Mestre",q:"Where was Kevin, the shop assistant, on Christmas night?",any:["mestre","nonna|grandma|nonna","messa|mass"],show:"In Mestre, at his grandma's",hint:"Chat with Kevin.",news:"The false trail falls away."},
  {t:"40",q:"Every how many minutes did Renzi say he'd go by?",a:["40","quaranta|forty","40 minuti|40 minutes","ogni 40|every 40"],show:"Every 40 minutes",hint:"Chat with Renzi.",news:"\"I'll look after it tonight.\""},
  {t:"2:10",q:"From what time are there no more check-ins in the log?",all:["210"],show:"From 2:10",hint:"Security email.",news:"Until 2:50. A forty-minute gap."},
  {t:"camera 3",q:"Which camera was off \"for maintenance\"?",a:["3","telecamera 3|camera 3","la 3|number 3","la telecamera 3|the camera 3","tre|three","la tre|the third"],show:"Camera 3",hint:"Chat with Renzi or with the company.",news:"Nobody had asked for maintenance."},
  {t:"vigilanza",q:"From which number was the maintenance notice sent?",any:["vigilanz|security","renzi"],show:"From the night security number",hint:"Chat with the camera company.",news:"Now you've recovered the message Renzi sent on the 26th.",unlock:"ren"},
  {t:"Luigi Pavan",q:"In whose name was the boat hired on the night of the 24th?",all:["pavan"],show:"Luigi Pavan",hint:"Boat hire email.",news:"From 1:00 to 4:00, in cash."},
  {t:"cognato",q:"Who is Luigi Pavan to Renzi?",any:["cognat|brother-in-law|brother in law"],show:"His brother-in-law",hint:"Browser.",news:"The shop backs onto a canal: the boat moors under the back."},
  {t:"luigi_pv",q:"Who's selling Alvise's glass on the online marketplace?",any:["luigipv"],show:"luigi_pv",hint:"Browser, or private album: the code is the time of the gap in the patrols.",news:"The blue vase signed \"A.Z. 2019\"."},
  {t:"2019",q:"What year is signed on the blue vase?",a:["2019"],show:"2019",hint:"Marketplace.",news:"The note's code."},
  {t:"r",q:"Who organised the theft?",o:[["k","Kevin, the shop assistant"],["r","Renzi, the security guard, with his brother-in-law"],["g","The assessor Gualtieri"],["d","The camera company"],["a","Alvise, for the insurance"]],a:"r",show:"Renzi",hint:"Patrols, camera, boat.",news:""}],
 win:{title:"The theft was organised by Renzi, the security guard.",
  steps:["Kevin was in Mestre with his grandma.","Renzi's log is missing check-ins between 2:10 and 2:50.","Camera 3 was switched off with a notice sent from the security number.","His brother-in-law Luigi Pavan hired a boat from 1 to 4, and is now selling the glass online as luigi_pv."],
  end:"The police find nineteen pieces in Pavan's storeroom. Alvise puts them back in the window on 6 January, and offers Kevin a proper contract. Gualtieri sends an email with the damage estimate, precise to the cent. At the bottom, one line too many: \"Change the lock on the back door. You never know.\""}
});
LIB.tune(55,e=>{
 LIB.drop(e,"note","n1");e.map=LIB.nopins(e.map);
 e.lists.mail.find(x=>x.id==="m2").lock="nol";
 e.pins={album:"0210",nol:"4040",note:"5004"};
 e.locks={album:{hint:"When the guard stopped checking in."},nol:{name:"Protected mail",hint:"How often he went by, said twice."},note:{hint:"When the patrol reappears, then when the boat comes back."}};
 e.spots=[
  {id:"s1",x:150,y:150,label:"The shop",title:"Vetri d'arte Zennaro",sub:"Calle dei Fabbri",body:"The back opens onto a canal: a boat can pull up under the window without anyone seeing it from the street."},
  {id:"s2",x:280,y:150,label:"Rialto",title:"Check-in point · Rialto",sub:"Vigilanza Lagunare",body:"The guards swipe their badge here. From Calle dei Fabbri it's five minutes on foot."},
  {id:"s3",x:50,y:60,label:"Cannaregio Boat Hire",title:"Cannaregio Boat Hire",sub:"★ 3,5",body:"Review: \"They hire out at night too, no questions asked, if you pay cash.\""}];
 e.qs.splice(e.qs.length-1,0,{t:"4:00",q:"At what time was the hired boat returned?",all:["400"],show:"At 4:00",hint:"",news:"Three hours: from one to four."});
 LIB.hints(e,["The shop assistant has an alibi with his grandma.","The guard made a promise, on Christmas Eve.","The patrol log has a gap.","A camera was switched off.","Who asked for it to be switched off?","A boat, in someone's name, locked.","Who is that someone to the guard?","The glass ended up for sale.","There's a signature on the glass.","The boat hire company notes the return time.","Patrols, camera, boat."]);
});
})();
