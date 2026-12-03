(function(){
/* Omicidi 3: Il lago alle sei (Como). Soluzione: non è un omicidio. Lo scalmo della barca n. 7 era crepato; il presidente del circolo ha nascosto le segnalazioni. */
const SC={
 lake:()=>LIB.obj("#9cc7d6","🚣","Dawn on the lake, October"),
 anna:()=>LIB.two("#8fb3c9","#7a3b5a","#1f3a66","With Anna, regatta day"),
 team:()=>LIB.group(5,"The under-17 kids","#2f6b4f"),
 reg:()=>LIB.doc("Outings log · Saturday","#55606b",["06:00 · Sala P. · single scull no. 4","(the 4 is written over a 7)","No other outings until 8","Caretaker's signature"]),
 crack:()=>LIB.obj("#d9d2c4","🔩","Right rigger of no. 7 · 3 November"),
 prev:()=>LIB.doc("Lario Boatyard","#33658a",["Single scull no. 7","Right rigger replacement","Quote: €280.00","Status: not approved"])
};
const MAP=LIB.map({name:"Stylised map of Como and the first basin",
 water:[["M200 0Q180 80 210 150Q230 200 200 240",90]],
 parks:[`<ellipse cx="60" cy="60" rx="50" ry="40" fill="#d7e2c9"/>`,`<ellipse cx="350" cy="80" rx="50" ry="50" fill="#d7e2c9"/>`],
 roads:["M60 240H340","M120 200V255","M280 200V255","M90 120L130 230","M310 120L270 230"],
 labels:[[176,252,"Como"],[70,196,"Villa Olmo"],[300,196,"Brunate"],[90,110,"Cernobbio"],[290,110,"Blevio"],[176,60,"lago"]],
 pins:[[150,222,"#33658a","circolo",-44,16],[196,120,"#d43d55","06:27",9,4],[250,230,"#56666e","casa",9,16]]});

LIB.add(23,["The lake at six","Anna wants to know who killed her brother Pietro","Como"],{
 map:MAP,scenes:SC,owner:"Pietro Sala",time:"09:10",date:"Tue 18 Nov",homeDate:"Tuesday 18 November",
 appIds:"msg tel mail web gal map cal note drive",extraApps:[["remo","Row","fitness_center","#4fb3a5,#22705f"]],
 late:"The phone had to go back with Pietro's personal effects, to the prosecutor's office. Anna had to return it.",
 brief:"Anna has brought you the phone of her brother Pietro Sala, 39, a rowing instructor in Como. On Saturday at dawn he went out alone and was found in the water shortly after seven. His phone had been left in the club locker.",
 quote:"\"Pietro swam like a fish and knew that lake inch by inch. You don't drown like that. He'd expelled a boy who threatened him, he has an ex-wife who wants money, a partner who owes him some. Someone was on that lake with him. Find me who.\"",
 chats:[
  {id:"anna",name:"Anna",sub:"Sister",m:[
   ["Fri 21:00",0,"Going out tomorrow even in the cold?"],
   ["Fri 21:05",1,"At six, as always. Then breakfast at yours?"]]},
  {id:"kevin",name:"Kevin",sub:"",m:[
   ["3 Nov",0,"You threw me out in front of everyone. You'll regret it, I swear."],
   ["3 Nov",1,"You're sixteen and you laid hands on a teammate. Come back in January and we'll talk."],
   ["Fri 22:30",0,"Sorry for what I wrote. I'm on a school trip to Munich until Sunday, when I'm back I'll come and apologise in person."]]},
  {id:"laura",name:"Laura",sub:"",m:[
   ["Thu 09:00",0,"Pietro, October's maintenance payment is still missing, 350 euros. Don't make me call the lawyer."],
   ["Thu 09:30",1,"I'll do it on Monday, I promise. I paid for the kids' trip up front."],
   ["Thu 09:31",0,"Monday. Not a day later."]]},
  {id:"dino",name:"Dino",sub:"",m:[
   ["10 Nov",0,"Pietro, I'll give you back the 5,000 in December, I swear. I'm in Tenerife until the 30th for that job."],
   ["10 Nov",1,"In December, Dino. Then no more loans."]]},
  {id:"sergio",name:"Sergio",sub:"",m:[
   ["Fri 18:00",0,"Tomorrow in Varese my lot will beat yours. Aren't you even coming to watch?"],
   ["Fri 18:10",1,"Mine race on Sunday. On Saturday morning I'm out on the water myself."],
   ["Sat 08:40",0,"I've been in Varese since six for the weigh-in. Good luck for tomorrow, old man."]]},
  {id:"bianchi",name:"Pres. Bianchi",sub:"",m:[
   ["4 Nov",0,"Pietro, I told you we'd talk in person."],
   ["",2,"2 replies deleted from this conversation."],
   ["21 Oct",0,"Don't write these things to me by email. With the club's insurance up for renewal we can't have boats out of action.","del"],
   ["4 Nov",0,"I'm not approving the quote now. Use another boat and don't make a fuss. And delete that photo.","del"]]},
  {id:"aldo",name:"Aldo caretaker",sub:"",m:[
   ["Sat 05:50",0,"Morning Pietro. The boatyard took the 4 yesterday, there's only the 7 in the rack."],
   ["Sat 05:52",1,"Then I'll take the 7. I'll note it in the log."]]}
 ],
 lists:{
  remo:[
   {id:"x1",g:"Last session",title:"Saturday · single scull",sub:"Start 06:02",meta:"Interrupted",body:"Start at 06:02 from the club pontoon.\nSteady pace, 20 strokes per minute.\nAt 06:27 an abrupt stop, then no strokes recorded.\nThe watch lost signal at 06:29."},
   {id:"x2",g:"Lake",title:"Other boats detected",sub:"None",body:"Between 06:00 and 07:00 the app detected no other users on the water in the first basin."}],
  mail:[
   {id:"m1",title:"To: president@club",sub:"Report on single scull no. 7",meta:"20 October",body:"President, the right rigger on single scull no. 7 has a crack at the base. It needs to be taken out of use and repaired.\nPietro"},
   {id:"m2",title:"To: president@club",sub:"Second report on single scull no. 7",meta:"3 November",body:"The crack has got worse, I'm attaching the photo. If it gives way on the water the boat will capsize instantly.\nI've asked the boatyard for a quote.\nPietro"},
   {id:"m3",title:"Lario Boatyard",sub:"Quote",meta:"4 November",body:"Single scull no. 7, replacement of the right rigger: €280.00.\nAwaiting approval from the club."}],
  map:[
   {id:"g1",g:"Saturday",title:"Club, pontoon",sub:"Phone stationary from 05:55",meta:"Locker",body:"The phone stayed in the club locker."}],
  cal:[
   {id:"c1",g:"This week",title:"Sat · Lake",sub:"06:00",body:"Single scull."},
   {id:"c2",g:"This week",title:"Sun · Kids' regatta",sub:"09:00",body:"Varese."},
   {id:"c3",g:"Next week",title:"Mon · Federation",sub:"",body:"Write about no. 7."}],
  web:[
   {id:"w1",g:"History",title:"cracked rigger single scull capsize risk",sub:"3 Nov"},
   {id:"w2",g:"History",title:"sports club liability defective equipment",sub:"4 Nov"}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the time the app records the abrupt stop.\nNote below: the boat number and how many times I reported it, each with a zero in front."},
   {id:"n2",title:"The seven",lock:"note",body:"If Bianchi doesn't take the 7 out by Saturday I'll take it off the rack myself.\nOn Monday I'm writing to the federation, with the two emails and the photo.\nI don't want a kid on the water in that boat."}],
  drive:[
   {id:"d1",title:"Outings log, caretaker's photo",sub:"Image",meta:"Saturday 07:40",body:"06:00 line: \"Sala P., single scull no. 4\".\nThe 4 is written in a different pen over a 7."}],
  tel:[
   {id:"t1",title:"Pres. Bianchi",sub:"4 Nov · incoming, 9 min"},
   {id:"t2",title:"Aldo caretaker",sub:"Sat 07:12 · missed"}]
 },
 photos:[
  {id:"p1",t:"ott",title:"Dawn",sc:"lake"},
  {id:"p2",t:"giu",title:"With Anna",sc:"anna"},
  {id:"p3",t:"set",title:"The kids",sc:"team"},
  {id:"p4",t:"Sat 07:40",title:"From the caretaker",sc:"reg"},
  {id:"h1",t:"3 Nov",title:"The crack",sc:"crack",lock:"album"},
  {id:"h2",t:"4 Nov",title:"Quote",sc:"prev",lock:"album"}],
 pins:{note:"0702",album:"0627"},
 events:[{id:"a",q:5,kind:"call",from:"Pres. Bianchi",lines:["\"Mrs Anna? It's Bianchi, from the club. My condolences again.\"","\"I'm told you have Pietro's phone. There are internal club emails on it: feel free to delete them, they're technical matters.\"","\"Signora?\""]},
         {id:"b",q:11,kind:"sms",from:"Aldo caretaker",text:"Mrs Anna, I didn't make that correction in the log. On Saturday your brother took the 7. I swear on my children."}],
 qs:[
  {t:"06:02",q:"There's an app that records training sessions. What time did Pietro set off on Saturday?",all:["602"],show:"At 06:02",hint:"Open the Row app.",news:"From the club pontoon, at a steady pace. No sign of haste or flight."},
  {t:"06:27",q:"At what time does the app record the \"abrupt stop\"?",all:["627"],show:"At 06:27",hint:"It's in the same panel.",news:"Twenty-five minutes of calm rowing, then suddenly nothing."},
  {t:"nessuna",q:"How many other boats did the app detect on the lake in that hour? If none, write NONE.",any:["nessun|none|nobody|no one","zero"],a:["0"],show:"None",hint:"Second panel of the app.",news:"Pietro was alone in the first basin. If someone killed him, they weren't in a boat."},
  {t:"Munich",q:"Kevin had threatened him. Which city was he in on Saturday?",any:["monaco|munich|monaco"],show:"In Munich, on a school trip",hint:"Read his last message.",news:"A sixteen-year-old who apologised on Friday evening, from another country. Name to cross off."},
  {t:"350",q:"His ex-wife Laura wanted money. How many euros is the overdue payment?",a:["350","350 euro|350 euros","350€"],show:"350 €",hint:"Thursday's chat.",news:"October's payment, promised for Monday. Laura needed Pietro alive."},
  {t:"Tenerife",q:"Dino owes him 5,000 euros. Where is he until the 30th?",any:["tenerife"],show:"In Tenerife",hint:"He writes it himself.",news:"The debtor is three thousand kilometres away. Another name to cross off."},
  {t:"Varese",q:"And his rival Sergio? Where was he on Saturday from six in the morning?",any:["varese"],show:"In Varese",hint:"Saturday's message at 08:40.",news:"At a race weigh-in. The suspects end here, and nobody was on the lake."},
  {t:"7",q:"So let's look at the boat. Which single scull did Pietro go out in? Write the number.",a:["7","sette|seven","n. 7|no. 7","il 7|the 7","numero 7|number 7"],show:"No. 7",hint:"The caretaker says so at 05:50.",news:"The 4 was at the boatyard. Only the 7 was left in the rack."},
  {t:"2",q:"How many times had Pietro reported a defect in that boat in writing?",a:["2","due|two","2 volte|2 times","due volte|twice"],show:"Twice",hint:"Look at the sent mail.",news:"On 20 October and 3 November, both to the club president."},
  {t:"the rigger",q:"Which part was cracked?",any:["scalm|rigger"],show:"The right rigger",hint:"It's in the subject of the reports.",news:"\"If it gives way on the water the boat will capsize instantly.\" Now that you know what to look for, you've recovered the two deleted replies in the chat with the president.",unlock:"del"},
  {t:"the insurance",q:"Why didn't the president want boats out of action? Up for renewal was...",any:["assicuraz|insur","polizza|policy"],show:"The club's insurance",hint:"First recovered reply.",news:"\"Don't write these things to me by email.\" He knew, and didn't want it in writing."},
  {t:"280",q:"How much would the repair have cost?",a:["280","280 euro|280 euros","280€","280,00"],show:"280 €",hint:"Boatyard quote.",news:"Two hundred and eighty euros, never approved."},
  {t:"4",q:"In the outings log someone corrected the boat number. What number is written there now?",a:["4","quattro|four","il 4|the 4","n. 4|no. 4"],show:"The 4",hint:"The caretaker photographed the log: it's in Drive.",news:"A 4 written over a 7, in a different pen. Someone tried to make the faulty boat disappear from this story."},
  {t:"3 November",q:"The photo of the crack is in the private album. What day is it from? Day and month.",all:["3","nov"],show:"3 November",hint:"The album code is the time of the abrupt stop.",news:"The same photo the president had asked him to delete."},
  {t:"the federation",q:"In the protected note Pietro says who he would have written to on Monday. Who?",any:["federazione|federation"],show:"The federation",hint:"The code: boat number and number of reports, each with a zero in front.",news:"\"I don't want a kid on the water in that boat.\" He got in it himself, because on Saturday there were no others."},
  {t:"Bianchi",q:"Who hid the defect and had the log corrected? Write the surname.",any:["bianchi","presidente|president"],show:"President Bianchi",hint:"Who asked not to write emails and to delete the photo?",news:"He didn't kill anyone with his own hands. But he'd known for almost a month."},
  {t:"n",q:"What happened to Pietro?",o:[["k","Kevin killed him"],["l","His ex-wife Laura killed him"],["d","Dino killed him"],["s","Sergio killed him"],["n","It's not murder: the rigger gave way, and someone knew"]],a:"n",show:"It's not murder",hint:"Nobody was on the lake. What was wrong with the boat?",news:""}],
 win:{title:"It wasn't murder. But someone knew.",
  steps:["On Saturday at 06:27 the right rigger of single scull no. 7 gave way and the boat capsized. There was nobody else on the lake.","Pietro had reported the crack twice, on 20 October and 3 November.","President Bianchi didn't approve a €280 repair so as not to have boats out of action during the insurance renewal.","After the accident someone corrected the log: a 4 over the 7.","Kevin was in Munich, Dino in Tenerife, Sergio in Varese, Laura was waiting for a payment."],
  end:"Anna is silent. \"I wanted a murderer,\" she says. \"It was easier.\" Then she points to the two emails. \"These I'm not deleting, though. And on Monday I'll write to the federation myself, in his place.\""}
});
LIB.tune(23,e=>{
 LIB.clean(e);e.map=LIB.nopins(e.map);
 e.lists.drive.find(x=>x.id==="d1").lock="reg";
 e.pins={album:"0627",reg:"0702",note:"2806"};
 e.locks={album:{hint:"The minute the lake stood still."},reg:{name:"Protected file",hint:"The real boat, then how many times I'd reported it, with the zeros."},note:{hint:"The tens of euros of the repair, then the time on the corrected line."}};
 e.spots=[
  {id:"s1",x:150,y:222,label:"Rowing Club",title:"Rowing Club",sub:"Pontoon · rack",body:"The caretaker writes the outings by hand in a log. The boats are numbered 1 to 12."},
  {id:"s2",x:196,y:120,label:"First basin",title:"First basin",sub:"Offshore",body:"At 6:27 on Saturday, no other boats on the water. Only fog."},
  {id:"s3",x:250,y:230,label:"Home",title:"Pietro's home",sub:"",body:"On the table, the letter to the federation, still to be sent."}];
 LIB.hints(e,["An app records every outing.","…and when he stopped.","Was anyone else on the water?","The one who threatened him was far away.","The ex-wife wanted money.","The one who owed him money is on holiday.","The rival has a sporting alibi.","Which boat did he really go out in?","Pietro had written several times.","What was broken?","Why did nobody take it out of use?","A boatyard had given a quote.","The outings log was corrected, but the photo is locked.","The photo of the crack is hidden.","Pietro had decided who to write to.","Who hid the defect?","What really happened?"]);
});
})();
