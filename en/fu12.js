(function(){
/* Furti 12: Il camper (Rimini). Soluzione: l'ex dipendente Mirco.
   Ha preparato i documenti falsi del «cliente» e sapeva dov'era montato il localizzatore: spento all'area di servizio Montefeltro, come il caso dell'anno prima. Annuncio a Spalato. Falsa pista: il socio Walter e l'assicurazione. */
const SC={
 cam:()=>LIB.car("#f2f2f2","The new camper van, delivered Saturday"),
 doc:()=>LIB.doc("Customer's ID · photo","#a02822",["\"Carta d'identita\"","no accent on the final a","Nome: Daniele Mori","born in Forlì"]),
 loc:()=>LIB.doc("Tracker · last signal","#33658a",["Sat 23:14","A14, Montefeltro services","then no signal","(2024 too: same spot)"]),
 ann:()=>LIB.doc("Listing · Split","#55606b",["2025 camper van, 6 berths","like new, 900 km","price negotiable","posted Tuesday"]),
 squ:()=>LIB.group(4,"Noleggio Riviera, summer 2023","#2f6b4f"),
 wal:()=>LIB.doc("Fleet policy","#55606b",["Camper theft: 30% excess","Payout after 90 days","Signed: Walter and Sergio","2023"])
};
const MAP=LIB.city("Rimini",[[40,52,"Centre"],[132,132,"Rivazzurra"],[276,132,"A14"],[40,232,"Sea"],[300,40,"Montefeltro"],[200,200,"Port"]],
 [[130,130,"#d43d55","Noleggio Riviera",9,-10],[310,70,"#33658a","Montefeltro services",-80,-10]]);

LIB.add(52,["The camper van","Sergio wants to know who took his new camper van","Rimini"],{
 map:MAP,scenes:SC,owner:"Sergio Bianchini",time:"10:00",date:"Thu 20 Nov",homeDate:"Thursday 20 November",
 appIds:"msg tel mail gal map cal note web",
 late:"Sergio has a customer at the counter. He's taking his phone back.",
 brief:"Sergio Bianchini, 52, runs a camper van rental business in Rimini. On Saturday he handed over a new camper van to a customer, Daniele Mori, with valid-looking ID. The camper never came back and the tracker went dead on Saturday night. Sergio has given you his phone.",
 quote:"\"My partner Walter says: there's the insurance anyway. But with the excess we lose ten thousand euros, and for a year he's been talking about closing down. I'd rather not think about it. And besides, only three people knew where that tracker was fitted.\"",
 chats:[
  {id:"wal",name:"Walter",sub:"Partner",m:[
   ["Sun",0,"Sergio, calm down. There's the insurance, payout after ninety days."],
   ["Sun",1,"With a thirty per cent excess. We'll lose a fortune."],
   ["Sun",0,"I know. On Saturday I was at my niece's confirmation in Cesena all day, in case you're wondering."]]},
  {id:"lav",name:"Noleggio Riviera",sub:"Work group",m:[
   ["Mar 2024",0,"Mirco: Sergio, where are we fitting the new tracker? Under the seat or in the dashboard?"],
   ["Mar 2024",1,"In the dashboard, behind the radio. Don't tell anyone."],
   ["Aug 2024",1,"Mirco, from Monday we won't need you any more. I'm sorry."]]},
  {id:"car",name:"Carabinieri",sub:"",m:[
   ["Mon",0,"Mr Bianchini, the customer's ID is fake. Same workmanship as the one from last year's theft in Riccione. And the tracker went dead in the same spot, the Montefeltro services."]]},
  {id:"bar",name:"Barbara",sub:"Former colleague",m:[
   ["Wed",0,"Sergio, Mirco works at a print shop in Forlì now. He also does \"documents\", he says, laughing."],
   ["",2,"1 message deleted."],
   ["Wed 20:00",0,"And last year, when that camper was stolen in Riccione, Mirco was rolling in money. I'm forwarding you his old message: \"Montefeltro, tunnel, the signal dies there\".","mir"]]}
 ],
 lists:{
  web:[
   {id:"w1",g:"History",title:"2025 camper van · Split listing",sub:"Tuesday",body:"6-berth camper, 900 km, \"like new\". Posted Tuesday. The photos: it's ours, there's the scratch on the step."},
   {id:"w2",g:"History",title:"Riccione camper theft 2024",sub:"News",body:"Camper rented with fake documents, tracker switched off on the A14. Never found."}],
  mail:[
   {id:"m1",title:"Insurance",sub:"Fleet policy",meta:"2023",body:"Camper theft: 30% excess, payout after 90 days."}],
  map:[
   {id:"g1",g:"Places",title:"Montefeltro service area",sub:"A14",body:"Camper's last signal: Saturday at 23:14. A tunnel right after."}],
  cal:[
   {id:"c1",g:"Saturday",title:"Camper handover · D. Mori",sub:"15:00",body:""}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the time of the last signal, four digits.\nNote below: the year of the Riccione theft."},
   {id:"n2",title:"Who knew about the dashboard",lock:"note",body:"Me, Walter and Mirco.\nWalter was in Cesena on Saturday. Mirco was making documents in Forlì, and the \"customer\" was born in Forlì.\nThe ID says \"identita\" without the accent. So did the Riccione one."}],
  tel:[
   {id:"t1",title:"Carabinieri",sub:"Mon · incoming, 12 min"}]
 },
 photos:[
  {id:"p1",t:"Sat",title:"The camper",sc:"cam"},
  {id:"p2",t:"Sat 15:05",title:"ID",sc:"doc"},
  {id:"p3",t:"2023",title:"The team",sc:"squ"},
  {id:"p4",t:"2023",title:"Policy",sc:"wal"},
  {id:"h1",t:"Sun",title:"Tracker",sc:"loc",lock:"album"},
  {id:"h2",t:"Tue",title:"Split",sc:"ann",lock:"album"}],
 pins:{note:"2024",album:"2314"},
 events:[{id:"a",q:3,kind:"sms",from:"Walter",text:"Sergio, if you want we can really close down, but not like this. I have nothing to do with this business, I swear on my children."},
         {id:"b",q:7,kind:"call",from:"Croatian number",lines:["«Hello? Camper... Spalato... you sell?»","«Ah, no, sorry. Wrong number. Somebody give me this number for papers of camper.»","He hung up."]}],
 qs:[
  {t:"identita",q:"What's wrong with the photo of the customer's ID?",any:["accent","identita"],show:"\"identita\" without the accent",hint:"Gallery.",news:"A fake ID. Same workmanship as the Riccione one."},
  {t:"Forlì",q:"Where was the \"customer\" supposedly born?",any:["forli"],show:"In Forlì",hint:"Same photo.",news:"Remember that."},
  {t:"23:14",q:"At what time was the tracker's last signal?",all:["2314"],show:"At 23:14",hint:"Maps.",news:"At the Montefeltro services, on the A14."},
  {t:"Montefeltro",q:"Where did it go dead?",any:["montefeltr"],show:"At the Montefeltro service area",hint:"Carabinieri chat and Maps.",news:"The same spot as the 2024 theft in Riccione."},
  {t:"cruscotto",q:"Where was the tracker fitted?",any:["cruscott|dashboard","radio"],show:"In the dashboard, behind the radio",hint:"Work group.",news:"Three people knew: Sergio, Walter and Mirco."},
  {t:"Cesena",q:"Where was Walter on Saturday?",any:["cesena","cresima|confirmation"],show:"In Cesena, at his niece's confirmation",hint:"Chat with Walter.",news:"The false trail falls away."},
  {t:"Mirco",q:"Who had asked where the tracker was fitted, and was fired?",any:["mirco"],show:"Mirco",hint:"Work group.",news:"Now you've recovered Barbara's second message.",unlock:"mir"},
  {t:"copisteria",q:"Where does Mirco work now?",any:["copister|print"],show:"At a print shop in Forlì",hint:"Chat with Barbara.",news:"Where he makes \"documents\"."},
  {t:"Split",q:"In which city is the camper for sale?",any:["spalat|spalato","split","croazia|croatia"],show:"In Split",hint:"Browser.",news:"Recognised by the scratch on the step."},
  {t:"m",q:"Who organised the camper theft?",o:[["w","Walter, for the insurance"],["m","Mirco, the former employee: fake documents and tracker"],["d","Daniele Mori, on his own"],["b","Barbara"],["s","Sergio himself"]],a:"m",show:"Mirco",hint:"Who knew about the dashboard, who makes documents?",news:""}],
 win:{title:"The theft was organised by Mirco, the former employee.",
  steps:["The customer's ID was fake, with \"identita\" missing its accent, like the one from the Riccione theft.","The tracker, fitted in the dashboard, went dead at 23:14 at the Montefeltro services, the same spot as in 2024.","Sergio, Walter and Mirco knew where it was fitted. Walter was in Cesena.","Mirco makes \"documents\" at a print shop in Forlì, the fake customer's birthplace.","The camper is for sale in Split."],
  end:"The Croatian police stop the camper at the port of Split. In Forlì, in Mirco's print shop, they find a folder with twelve documents ready to go. Walter sends Sergio a message: \"So? Do we close or start again?\" Sergio replies: \"Start again. But we're moving the tracker.\""}
});
LIB.tune(52,e=>{
 LIB.drop(e,"note","n1");e.map=LIB.nopins(e.map);
 e.lists.mail.push({id:"m2",title:"Barbara",sub:"Forwarding this to you",meta:"Wednesday",lock:"bar2",body:"Sergio, in October Mirco sent me a receipt from his print shop by mistake, I didn't notice at the time:\n\"PVC document print, name: Daniele Mori, 2 copies. 14 November.\"\nIt's your customer's name."});
 e.pins={album:"2314",bar2:"0112",note:"1424"};
 e.locks={album:{hint:"The minute the camper stopped talking."},bar2:{name:"Protected mail",hint:"The motorway kilometre where everything goes dark."},note:{hint:"The day a name was printed, then the last two digits of the year of the other theft."}};
 e.spots=[
  {id:"s1",x:130,y:130,label:"Noleggio Riviera",title:"Noleggio Riviera",sub:"Camper rental · ★ 4.6",body:"Review: \"Brand-new campers, and with a tracker: they say they never lose one.\""},
  {id:"s2",x:310,y:70,label:"Montefeltro services",title:"Montefeltro service area",sub:"A14, km 112",body:"Right after there's a long tunnel.\nReview: \"Your phone never gets signal here. Neither your phone nor anything else.\""},
  {id:"s3",x:90,y:236,label:"Copisteria Express",title:"Copisteria Express, Forlì",sub:"Printing and laminating · ★ 3.4",body:"Review: \"The guy at the counter will print anything for you, even what he shouldn't.\""}];
 e.qs.splice(e.qs.length-1,0,{t:"14 November",q:"When was \"Daniele Mori\"'s ID printed?",all:["14","nov"],show:"On 14 November, at Mirco's print shop",hint:"",news:"The day before the camper was handed over."});
 LIB.hints(e,["Look at the ID the way a carabiniere would.","The customer's city of birth.","The last time the camper said where it was.","…and where.","Few people knew where it was hidden.","The partner has a family alibi.","Someone had asked an odd question, at work.","A former colleague knows what he does now.","Someone's selling a camper abroad.","A receipt that arrived by mistake, locked with a motorway number.","Who knew about the dashboard, who makes documents?"]);
});
})();
