(function(){
/* Furti 3: L'auto del dentista (Brescia). Soluzione: il carrozziere Ennio Bonetti.
   Durante il tagliando (durato un giorno in più) ha duplicato la chiave elettronica. Alle 3:12 l'auto si apre con la «chiave 2». Altre due auto di clienti dell'officina sparite. Ultima posizione: porto di Genova. */
const SC={
 suv:()=>LIB.car("#2b3a55","The SUV, in the garage"),
 app:()=>LIB.doc("Car app · events","#33658a",["Sat 3:12 · Unlocked","with key 2","Sat 3:14 · Engine started","Sat 6:40 · Last position: port of Genova"]),
 tag:()=>LIB.doc("Officina Bonetti · invoice","#55606b",["Service + bodywork","In: 13 October","Returned: 15 October","Electronic keys: 2"]),
 cog:()=>LIB.two("#c9b79c","#33658a","#7a3b5a","With Luca, my brother-in-law"),
 grp:()=>LIB.shot("Patients · group",["My car was stolen too!","I'd had it checked at Bonetti's"]),
 key:()=>LIB.doc("Dealership · registered keys","#a02822",["Key 1: with the customer","Key 2: programmed on 14/10","at an external centre","not delivered to the customer"])
};
const MAP=LIB.city("Brescia",[[40,52,"Centre"],[132,132,"Lamarmora"],[276,132,"San Polo"],[40,232,"South Zone"],[300,40,"Castle"],[200,200,"Ring road"]],
 [[170,60,"#d43d55","home and garage",9,-10],[80,226,"#33658a","Officina Bonetti",9,-8]]);

LIB.add(43,["The dentist's car","Marco wants to show the insurers how his SUV vanished from his garage","Brescia"],{
 map:MAP,scenes:SC,owner:"Marco Ferrari",time:"18:30",date:"Mon 17 Nov",homeDate:"Monday 17 November",
 appIds:"msg tel mail gal map cal note",extraApps:[["auto","Car","two_wheeler","#5aa9ff,#2563d8"]],
 late:"Marco has an urgent patient. He's taking his phone back for calls.",
 brief:"Marco Ferrari, 48, a dentist, found his garage locked and empty on Saturday morning: the SUV was gone. The insurance company doesn't believe him, because there are no signs of a break-in. The assessor Gualtieri has already inspected the scene. Marco has given you his phone.",
 quote:"\"The garage has a code, the car has an electronic key, and I have the key. The assessor looks at me as if I'd sold it myself. And the only one who knows the garage code is my brother-in-law, who asked to borrow the car last month. I don't want to believe it's him.\"",
 chats:[
  {id:"luc",name:"Luca",sub:"Brother-in-law",m:[
   ["ott",0,"Marco, can I borrow the SUV for the move? Is the garage code still the same?"],
   ["Sat",0,"Marco, I heard. On Friday night I was in Verona, at my daughter's party. There are a hundred people who saw me."]]},
  {id:"ben",name:"Officina Bonetti",sub:"Ennio",m:[
   ["13 Oct",0,"Doctor, the car is here. It'll be ready tomorrow evening."],
   ["14 Oct",0,"I need one more day, we're waiting for a part. If you leave me the second key too, I'll check the battery."],
   ["14 Oct",1,"I don't have the second key any more, I lost it last year."],
   ["15 Oct",0,"Ready. All sorted."]]},
  {id:"paz",name:"Patient friends",sub:"Group",m:[
   ["Sun",0,"Elena: I read about Marco. Gianni's car was stolen in September, mine in July. Both just after leaving Bonetti's."],
   ["Sun",1,"Really? You were at Bonetti's too?"],
   ["Sun",0,"Gianni: Yes, a service. Two weeks later, gone. Not a scratch on the garage."]]},
  {id:"per",name:"Assessor Gualtieri",sub:"",m:[
   ["Sat",0,"Doctor, tell me the name of the garage where you have your car serviced, and the model of the lock on your garage. I need them for the file."],
   ["Sat",1,"Officina Bonetti. The garage has an Elettra lock."]]},
  {id:"con",name:"Dealership",sub:"",m:[
   ["",2,"1 unread message, archived."],
   ["Mon 11:00",0,"Doctor, the key register shows a key 2 programmed on 14 October at an external centre, at the request of Officina Bonetti. Were you aware of this?","con"]]}
 ],
 lists:{
  auto:[
   {id:"a1",g:"Events",title:"Sat 3:12 · Unlocked",sub:"Key 2",body:"Doors unlocked with key 2."},
   {id:"a2",g:"Events",title:"Sat 3:14 · Started",sub:"",body:""},
   {id:"a3",g:"Events",title:"Sat 6:40 · Last position",sub:"Port of Genova",body:"Then the signal is lost."}],
  mail:[
   {id:"m1",title:"Insurance",sub:"Claim on hold",meta:"today",body:"In the absence of signs of forced entry the claim remains on hold. The assessor Gualtieri has requested further investigation."},
   {id:"m2",title:"Officina Bonetti",sub:"Invoice",meta:"15 October",body:"Service + minor bodywork.\nIn 13/10, returned 15/10."}],
  map:[
   {id:"g1",g:"Saved places",title:"Officina Bonetti",sub:"South Zone",body:""}],
  cal:[
   {id:"c1",g:"October",title:"13 Oct · Car to Bonetti",sub:"8:00",body:""},
   {id:"c2",g:"October",title:"14 Oct · Collect car",sub:"18:00",body:"Moved to the 15th."}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the unlocking time, four digits.\nNote below: the day and month key 2 was programmed, four digits."},
   {id:"n2",title:"For the insurers",lock:"note",body:"I only have one key, number 1. I lost key 2 last year and the dealership deactivated it.\nThe new key 2 was born on 14 October, the extra day of the service.\nThree cars, the same garage."}],
  tel:[
   {id:"t1",title:"Officina Bonetti",sub:"14 Oct · incoming, 2 min"},
   {id:"t2",title:"Dealership",sub:"Mon 11:10 · outgoing, 9 min"}]
 },
 photos:[
  {id:"p1",t:"ago",title:"The SUV",sc:"suv"},
  {id:"p2",t:"15 Oct",title:"Invoice",sc:"tag"},
  {id:"p3",t:"2024",title:"With Luca",sc:"cog"},
  {id:"p4",t:"Sun",title:"From the group",sc:"grp"},
  {id:"h1",t:"Sat",title:"App",sc:"app",lock:"album"},
  {id:"h2",t:"Mon",title:"Key register",sc:"key",lock:"album"}],
 pins:{note:"1410",album:"0312"},
 events:[{id:"a",q:3,kind:"call",from:"Ennio Bonetti",lines:["\"Doctor? I heard about the car, what a terrible business.\"","\"If you need a courtesy car I'll lend you one, eh. But don't get worked up with the insurance, these things get sorted.\"","\"...Hello? You're not the doctor?\""]},
         {id:"b",q:7,kind:"sms",from:"Gualtieri",text:"Doctor, I've read the key register. I believe you. I'm noting down the name of the garage, and the port: these things interest me."}],
 qs:[
  {t:"3:12",q:"At what time did the car unlock, on Saturday night?",all:["312"],show:"At 3:12",hint:"Car app.",news:"No break-in: it opened as if they had the key."},
  {t:"key 2",q:"With which key?",a:["2","chiave 2|key 2","la 2|number 2","due|two","chiave due|key two","la seconda|the second","seconda|second","la chiave 2|the key 2"],show:"With key 2",hint:"Car app.",news:"But Marco only has key 1."},
  {t:"port of Genova",q:"Where was the car's last position?",any:["genova","porto|port"],show:"At the port of Genova",hint:"Car app.",news:"At 6:40, then the signal is lost."},
  {t:"Verona",q:"Where was his brother-in-law Luca on Friday night?",any:["verona","festa|party"],show:"In Verona, at his daughter's party",hint:"Chat with Luca.",news:"A hundred witnesses. The false trail falls away."},
  {t:"Bonetti",q:"At which garage did Marco have the car serviced?",any:["bonetti","ennio"],show:"Officina Bonetti, run by Ennio",hint:"Invoice and chat.",news:"One extra day, \"we're waiting for a part\"."},
  {t:"15 October",q:"When was the car returned to him? Day and month.",all:["15","ott|oct"],show:"On 15 October, instead of the 14th",hint:"Invoice and calendar.",news:"On the 14th Ennio had also asked for the second key."},
  {t:"two others",q:"How many other customers of the garage have had their car disappear?",a:["2","due|two","altri due|two others","a due|to two","due clienti|two customers"],show:"Two: Elena in July, Gianni in September",hint:"Patients' group.",news:"Both just after leaving Bonetti's. Now you've reread the dealership's message that had ended up in the archive.",unlock:"con"},
  {t:"14 October",q:"According to the dealership, when was a new key 2 programmed? Day and month.",all:["14","ott|oct"],show:"On 14 October",hint:"Dealership's message.",news:"At the request of Officina Bonetti, at an external centre."},
  {t:"tre",q:"In the protected note: how many cars, the same garage?",a:["3","tre|three","tre auto|three cars"],show:"Three",hint:"The code: day and month of key 2.",news:"The extra day of the service."},
  {t:"e",q:"Who stole the SUV?",o:[["l","Luca, the brother-in-law"],["m","Marco, for the insurance"],["e","Ennio Bonetti, the mechanic: he duplicated the key"],["c","The dealership"],["n","A thief with a signal jammer"]],a:"e",show:"Ennio Bonetti",hint:"Who had the car on the day key 2 was born?",news:""}],
 win:{title:"The SUV was made to disappear by Ennio Bonetti.",
  steps:["The car unlocked at 3:12 with key 2. Marco only has key 1.","The service at Bonetti's lasted one extra day: on 14 October a new key 2 was programmed at the garage's request.","Two other Bonetti customers had their cars disappear, shortly after a service.","The last position is the port of Genova. His brother-in-law Luca was in Verona."],
  end:"The insurance company reopens the claim. At the port of Genova the Guardia di Finanza find the SUV in a container bound for Africa, with two other cars: one Elena's and one Gianni's. Gualtieri sends Marco a message: \"Excellent. I'm noting it all down.\""}
});
LIB.tune(43,e=>{
 LIB.drop(e,"note","n1");e.map=LIB.nopins(e.map);
 e.chats.find(c=>c.id==="luc").m.splice(1,0,["ott",1,"Yes, still 2209. Bring it back with a full tank, eh."]);
 e.lists.auto.push({id:"a4",g:"Archive",title:"October trips",sub:"Protected archive",lock:"arc",body:"13 Oct 8:00 · home → Carrozzeria Bonetti\n14 Oct 21:40 · Carrozzeria Bonetti → Brixia Key Centre\n14 Oct 23:10 · Brixia Key Centre → Carrozzeria Bonetti\n15 Oct 18:00 · Carrozzeria Bonetti → home"});
 e.pins={album:"0312",arc:"2209",note:"1421"};
 e.locks={album:{hint:"The minute the car obeyed someone else."},arc:{name:"Trip archive",hint:"The same as the garage: my brother-in-law knows it too."},note:{hint:"The day of the other key, then the time of a trip I didn't make."}};
 e.spots=[
  {id:"s1",x:170,y:60,label:"Home",title:"Home and garage",sub:"Garage with code · Elettra lock",body:"No marks on the shutter. Whoever came in had the code, or didn't need it: the car unlocks itself with the right key."},
  {id:"s2",x:80,y:226,label:"Bonetti",title:"Carrozzeria Bonetti",sub:"Body shop · ★ 4.1",body:"Review: \"Great work, but they kept my car an extra day without explanation. Two weeks later it was stolen.\""},
  {id:"s3",x:270,y:120,label:"Key centre",title:"Brixia Key Centre",sub:"Car key duplication · closes at 7 PM",body:"Review: \"For friendly garages they open in the evening too. Very kind.\""}];
 e.qs.splice(e.qs.length-1,0,{t:"key centre",q:"On the evening of 14 October the car was at the garage. Where did it go, at night?",any:["brixia","centrochiavi|key centre"],show:"To the Brixia Key Centre, from 21:40 to 23:10",hint:"",news:"In Marco's car, while it was \"waiting for a part\"."});
 LIB.hints(e,["The car keeps a diary of its own.","The registered keys aren't all the same.","The last place the car made itself heard.","The brother-in-law has an alibi full of people.","Before the theft the car had been in expert hands.","The invoice says one thing, the calendar another.","Other patients talk among themselves.","A message had ended up where nobody looks.","The dentist put everything in writing.","Nights at the garage leave a trace too, in a locked archive.","Who had the car on the day the other key was born?"]);
});
})();
