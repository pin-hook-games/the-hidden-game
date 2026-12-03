(function(){
/* Omicidi 20: Il testimone (Ancona). Soluzione: «zio» Tonino Paolucci, il vecchio pescivendolo del porto che tutti adorano.
   Rubava gasolio dalle cisterne della cooperativa con la sua Ape; Sergio Pace, guardia notturna del varco 3, lo aveva scoperto e lo aspettava quella notte.
   Davide, il rider che ha trovato il corpo, alle 2:01 ha fotografato l'Ape che quasi lo investiva uscendo dal varco.
   False piste: Davide stesso (piccoli precedenti, era lì), il collega Marco (litigi sui turni, a casa con il citofono che lo registra), i ragazzi del muretto (a Senigallia).
   Codici: album = 0201; registro varco = varco 03 + valutazione 49 = 0349; nota = 06 (cisterna) + 35 (ingresso dell'Ape alle 1:35) = 0635. */
const SC={
 ape:()=>LIB.doc("Photo · 2:01 · gate 3","#a02822",["An Ape three-wheeler speeding out","on the side: \"Pescheria Tonino\"","in the back: blue jerrycans","(taken by Davide)"]),
 por:()=>LIB.obj("#1c2633","⚓","The port at night, quay 3"),
 sis:()=>LIB.two("#9cc7d6","#7a3b5a","#33658a","With Giulia, my sister"),
 piz:()=>LIB.obj("#f0d9a0","🍕","The 1:20 order, never delivered"),
 poz:()=>LIB.doc("Photo · 2:12","#55606b",["Pool of diesel on the tarmac","in front of tank no. 6","very strong smell","(Davide was waiting for 112)"]),
 ton:()=>LIB.group(3,"Fish festival, Uncle Tonino treats everyone","#2f6b4f")
};
const MAP=LIB.city("Ancona",[[40,52,"Passetto"],[132,132,"Centre"],[276,132,"Station"],[40,232,"Old port"],[300,40,"Guasco"],[200,200,"Quays"]],[],[["M0 200Q200 160 400 210",70]]);

LIB.add(40,["The witness","Giulia wants to prove her brother Davide only found the body","Ancona"],{
 map:MAP,scenes:SC,owner:"Davide Rinaldi",time:"15:00",date:"Sun 23 Nov",homeDate:"Sunday 23 November",
 appIds:"msg tel mail gal map cal note",extraApps:[["corse","Rapido","two_wheeler","#f0a63a,#c2410c"]],
 late:"The police asked for Davide's phone again. Giulia had to hand it over.",
 brief:"On Saturday at 2:08 Davide Rinaldi, 19, a delivery rider, called 112: at gate 3 of the port of Ancona the night guard, Sergio Pace, was lying dead on the ground. Davide was there to deliver a pizza. He has two minor theft convictions, and Sergio's wallet has disappeared. The police suspect him. His sister Giulia has brought you his phone.",
 quote:"\"My brother did some stupid things at sixteen, it's true. But someone who steals doesn't call 112 and wait for the police. He says he saw something, but he was in shock and can't remember. The phone remembers for him.\"",
 locks:{
  album:{hint:"The minute something nearly ran into me."},
  var:{name:"Protected mail",hint:"The gate number, with the zero, then my rider rating without the decimal point."},
  note:{hint:"The tank number, with the zero, then the minutes when that vehicle came in."}},
 chats:[
  {id:"giu",name:"Giulia",sub:"Sister",m:[
   ["Sat 2:15",1,"Giulia a man's dead at the port I called the ambulance but"],
   ["Sat 2:16",0,"Davide where are you? I'm coming."],
   ["Sun",0,"I spoke to Sergio's wife. She told me that on Saturday he'd written to her: \"tonight I'm catching whoever's stealing the co-op's diesel\". I'll forward it to you."],
   ["Sun",0,"\"Tonight I'm catching whoever's stealing the diesel. It's someone you wouldn't expect. I'll tell you in the morning.\""]]},
  {id:"Tue",name:"Marco · security",sub:"Sergio's colleague",m:[
   ["Sun",0,"It's Marco, Sergio's colleague. I know people say we argued about shifts. It's true. But on Saturday night I was at home with my wife, the intercom records everything, I've given it to the police."]]},
  {id:"rid",name:"Rider Ancona",sub:"Group",m:[
   ["Sat 1:22",0,"Kevin: Who's taking the order for the gate 3 guardhouse? I'm in Torrette."],
   ["Sat 1:23",1,"I'll take it, I'm in the centre."],
   ["Sun",0,"Kevin: Davide, the lads from the wall were all in Senigallia on Saturday for the concert. Don't listen to anyone who says it was them."]]},
  {id:"avv",name:"Mr Mancini, lawyer",sub:"Davide's lawyer",m:[
   ["Sun",0,"Giulia passed me your number. The police gave me the gate 3 entry log: I'll email it to you. Look carefully at who came in before you."]]},
  {id:"ton",name:"Uncle Tonino",sub:"",m:[
   ["Sun",0,"Davide my boy, what a terrible business. If you need anything, come by the fish shop. And don't tell the police too much, they twist your words."]]}
 ],
 lists:{
  corse:[
   {id:"x1",g:"Saturday",title:"Order 1:20 · Gate 3 guardhouse",sub:"Customer: Sergio P.",body:"One margherita and one beer. Ordered by Sergio P. at 1:20.\nPick-up at 1:40 in the centre."},
   {id:"x2",g:"Saturday",title:"Delivery · 2:05",sub:"Customer not answering",body:"Arrived at the gate at 2:00. At 2:05 the customer isn't answering. At 2:08 the rider reports an emergency."},
   {id:"x3",g:"Profile",title:"Davide R.",sub:"Rating 4.9",body:"Rider since March. No complaints."}],
  mail:[
   {id:"m1",title:"Fishermen's Co-operative",sub:"Notice to members",meta:"novembre",body:"Since September 800 litres of diesel have gone missing from the quay tanks. Anyone who sees anything should report it to the gate 3 guard."},
   {id:"m2",title:"Mr Mancini, lawyer",sub:"Gate 3 log",meta:"domenica",lock:"var",body:"Saturday night, gate 3:\n1:35 · in · Piaggio Ape, \"Pescheria Tonino\", owner A. Paolucci\n2:00 · in · scooter, rider (Davide Rinaldi)\n2:01 · out · Piaggio Ape, \"Pescheria Tonino\"\nNo other entries between one and three."}],
  map:[
   {id:"g1",g:"Saturday timeline",title:"Centre, pizzeria",sub:"1:40",body:""},
   {id:"g2",g:"Saturday timeline",title:"Port, gate 3",sub:"2:00 - 3:30",body:"Then at police headquarters."}],
  cal:[
   {id:"c1",g:"Monday",title:"Lawyer",sub:"10:00",body:""}],
  note:[
   {id:"n1",title:"Things to tell the police",body:"I called straight away.\nI didn't see the wallet.\nThere was a smell of diesel."},
   {id:"n2",title:"What I saw",lock:"note",body:"I remember it now, looking at the photos. At 2:01 an Ape nearly ran into me coming out of the gate. It was Uncle Tonino's. The one who gives us fish at the festival.\nThere were jerrycans in the back. At tank 6 there was the pool of diesel.\nI didn't want to believe it. I don't want to believe it."}],
  tel:[
   {id:"t1",title:"112",sub:"Sat 2:08 · outgoing, 6 min"},
   {id:"t2",title:"Giulia",sub:"Sat 2:14 · outgoing, 2 min"}]
 },
 spots:[
  {id:"s1",x:200,y:190,label:"Gate 3",title:"Gate 3 guardhouse",sub:"Port",body:"A barrier and a guardhouse with the light on all night. Every vehicle that comes in is logged."},
  {id:"s2",x:240,y:176,label:"Tanks",title:"Co-operative tanks",sub:"Fishing boat quay",body:"Six numbered tanks. At night there's nobody, except the guard."},
  {id:"s3",x:60,y:226,label:"Pescheria Tonino",title:"Pescheria Tonino",sub:"Old port · ★ 4.9",body:"Review: \"Uncle Tonino is a saint: at the fish festival he treats everyone. He has an ancient Ape that makes an incredible noise.\""},
  {id:"s4",x:132,y:120,label:"Pizzeria",title:"Pizzeria in the centre",sub:"Open until 2",body:"The 1:20 order for the guardhouse was picked up at 1:40."}],
 photos:[
  {id:"p1",t:"ott",title:"The port",sc:"por"},
  {id:"p2",t:"estate",title:"With Giulia",sc:"sis"},
  {id:"p3",t:"Sat 1:40",title:"Order",sc:"piz"},
  {id:"p4",t:"agosto",title:"Fish festival",sc:"ton"},
  {id:"h1",t:"Sat 2:01",title:"At the gate",sc:"ape",lock:"album"},
  {id:"h2",t:"Sat 2:12",title:"Tank",sc:"poz",lock:"album"}],
 pins:{album:"0201",var:"0349",note:"0635"},
 events:[{id:"a",q:3,kind:"call",from:"Uncle Tonino",lines:["\"Davide? Ah, you're not Davide.\"","\"Tell him that if he needs anything, I'm here. And it's better not to pass around the photos from that night, people talk.\"","\"Mind you, eh.\""]},
         {id:"b",q:8,kind:"sms",from:"Giulia",text:"The police found Sergio's wallet. It was in a fish crate, in a fish shop in the old port. What's a fish shop got to do with it?"}],
 qs:[
  {t:"2:08",q:"At what time did Davide call 112?",all:["208"],show:"At 2:08",hint:"Whoever calls first leaves a trace.",news:"A thief doesn't call 112 and wait for the police."},
  {t:"Sergio",q:"Who had ordered the pizza Davide was supposed to deliver?",any:["sergio","guardia|guard"],show:"Sergio, the guard, from the guardhouse",hint:"The delivery app remembers every customer.",news:"Order at 1:20. Sergio knew it would be a long night."},
  {t:"casa",q:"His colleague Marco, who argued with Sergio: where was he that night?",any:["casa|home","moglie|wife","citofon|intercom"],show:"At home, with the intercom recording him",hint:"He defended himself.",news:"A false trail falls away."},
  {t:"Senigallia",q:"And the lads from the wall, who rumours are going round about?",any:["senigall","concert"],show:"In Senigallia, at a concert",hint:"A fellow rider knows them.",news:"Another false trail."},
  {t:"gasolio",q:"What did Sergio want to find out that night?",any:["gasol|diesel","cistern|tank","furt|theft|steal"],show:"Who was stealing diesel from the co-operative",hint:"Sergio's wife told Giulia something.",news:"\"It's someone you wouldn't expect.\""},
  {t:"800",q:"How many litres of diesel are missing from the co-operative?",a:["800","800 litri|800 litres|800 liters","ottocento|eight hundred"],show:"800 litres, since September",hint:"The co-operative wrote to its members.",news:"Someone with a vehicle and jerrycans."},
  {t:"Ape",q:"What did Davide photograph at 2:01, just after arriving?",any:["ape","motocarr|three-wheeler","treruote|van"],show:"An Ape speeding out of the gate",hint:"Davide photographs things that scare him. Those photos are hidden.",news:"In the back, blue jerrycans."},
  {t:"Pescheria Tonino",q:"What's written on the side?",any:["tonino","pescher|fish"],show:"\"Pescheria Tonino\"",hint:"Same photo.",news:"Uncle Tonino, the one who gives away fish at the festival."},
  {t:"1:35",q:"At what time had the Ape entered the port?",all:["135"],show:"At 1:35",hint:"The lawyer got a log, locked.",news:"Twenty-six minutes before leaving. Nobody else came in between one and three, except Davide at 2:00."},
  {t:"6",q:"In front of which tank was the pool of diesel?",a:["6","sei|six","la 6|number 6","cisterna 6|tank 6","la sei|the six"],show:"Tank 6",hint:"Davide took another photo while waiting for 112.",news:"Sergio had caught him there."},
  {t:"pescheria",q:"Where was Sergio's wallet found?",any:["pescher|fish shop|fishmonger","cassone|crate","pesce|fish"],show:"In a fish crate, in a fish shop in the old port",hint:"Giulia got some news.",news:"Not in Davide's pockets."},
  {t:"t",q:"Who killed Sergio Pace?",o:[["d","Davide, the rider"],["m","Marco, the colleague"],["r","The lads from the wall"],["t","Uncle Tonino, the fishmonger, caught stealing diesel"],["n","Nobody: he was taken ill"]],a:"t",show:"Uncle Tonino, the fishmonger",hint:"Who came in before Davide, and what was he carrying in the back?",news:""}],
 win:{title:"Sergio was killed by Uncle Tonino, the port fishmonger.",
  steps:["Davide arrived at 2:00 to deliver the pizza Sergio had ordered, and at 2:08 called 112.","Marco was at home, the lads from the wall in Senigallia.","That night Sergio wanted to catch whoever was stealing diesel: 800 litres since September.","At 1:35 the Pescheria Tonino Ape had come in, and it sped out at 2:01 with the jerrycans. Davide photographed it.","In front of tank 6 there was a pool of diesel. Sergio's wallet was in a fish shop in the old port."],
  end:"Giulia takes the photos to the lawyer Mancini, who takes them to the police. Tonino doesn't run: they find him in his fish shop at dawn, cleaning fish like every morning. \"I only wanted to scare him,\" he says. Davide goes back to making deliveries the following week. He never rides past gate 3 again."}
});
})();
