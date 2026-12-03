(function(){
/* Furti 2: Cassaforte aperta (Vicenza). Soluzione: il furto è finto, è stato Renato.
   Ha portato la merce in un box a ore due giorni prima, aveva alzato la polizza, l'allarme è stato spento con il suo codice. Prima perizia di Gualtieri. */
const SC={
 lab:()=>LIB.obj("#c9b79c","💍","The workshop, Contrà Porti"),
 inv:()=>LIB.doc("Inventory · 3 November","#33658a",["Rings: 24","Necklaces: 18","Bracelets: 20","Total pieces: 62"]),
 den:()=>LIB.doc("Police report · 12 November","#a02822",["Pieces stolen: 140","Declared value: €238,000","No signs of forced entry","Safe open"]),
 box:()=>LIB.doc("Deposito Facile · receipt","#55606b",["Unit 17","Entry: 10 Nov, 21:15","Payment: cash","Name: R. Dalla Via"]),
 all:()=>LIB.doc("Alarm control centre · log","#2f6b4f",["12 Nov 00:47","Disarmed","User code 1","(owner)"]),
 api:()=>LIB.two("#c9b79c","#7a3b5a","#2f6b4f","With Kevin, the apprentice, 2023")
};
const MAP=LIB.city("Vicenza",[[40,52,"Centre"],[132,132,"Contrà Porti"],[276,132,"Station"],[40,232,"Industrial estate"],[300,40,"Monte Berico"],[200,200,"Bacchiglione"]],
 [[160,120,"#d43d55","laboratorio",9,-10],[70,226,"#33658a","Deposito Facile",9,-8]]);

LIB.add(42,["Safe open","The insurance company wants to know how a goldsmith's jewellery disappeared","Vicenza"],{
 map:MAP,scenes:SC,owner:"Renato Dalla Via",time:"15:00",date:"Sat 15 Nov",homeDate:"Saturday 15 November",
 appIds:"msg tel mail gal map cal note bank",
 late:"Renato asked for the phone back: \"My clients are on there.\"",
 brief:"The insurance assessor Gualtieri has brought you the phone of Renato Dalla Via, 57, a goldsmith, who handed it over \"to cooperate\". On Wednesday night 140 pieces disappeared from his workshop, with no signs of forced entry. Renato accuses a former apprentice he fired, who knew the combination.",
 quote:"\"I've been doing this job for thirty years, and I've seen a theft this clean only a few times. No door forced, safe opened with the combination. He says: the boy I fired. I say: take a good look. Meanwhile I'm taking notes.\" Gualtieri smiles, and writes something in a notebook.",
 chats:[
  {id:"kev",name:"Kevin",sub:"Former apprentice",m:[
   ["set",0,"Mr Renato, I'm sorry about how it ended. I'll post the keys back to you."],
   ["Thu",0,"The carabinieri called me. On Wednesday night I was in Padova at work, on the night shift. They have my timecard."]]},
  {id:"com",name:"Accountant",sub:"",m:[
   ["ott",0,"Renato, the workshop has €90,000 of debts with suppliers. In January you won't be able to pay."],
   ["ott",1,"I have an idea. I'll explain in person."]]},
  {id:"ass",name:"Insurance agent",sub:"",m:[
   ["13 Oct",1,"I wanted to increase the workshop cover."],
   ["13 Oct",0,"Done: from 80,000 to €250,000. Effective immediately."]]},
  {id:"dep",name:"Deposito Facile",sub:"",m:[
   ["",2,"1 message deleted."],
   ["10 Nov 21:20",0,"Dear customer, unit 17 is active. Access code: 1710. Happy storing.","dep"]]},
  {id:"mog",name:"Wife",sub:"",m:[
   ["Tue",0,"Where are you going so late tonight?"],
   ["Tue",1,"To the workshop to do the inventory. I'll be back soon."]]}
 ],
 lists:{
  bank:[
   {id:"b1",g:"October",title:"Insurance premium",sub:"− 3.900,00 €",body:"Workshop cover increase."},
   {id:"b2",g:"November",title:"Cash withdrawal",sub:"− 300,00 €",body:"10 Nov, Viale Milano branch."}],
  mail:[
   {id:"m1",title:"Alarm control centre",sub:"Event log",meta:"Thursday",body:"12 Nov at 00:47: disarmed with user code 1 (owner).\nNo intrusion alarm."},
   {id:"m2",title:"Assessor Gualtieri",sub:"Document request",meta:"Friday",body:"Dear Mr Dalla Via, please send me the latest photographic inventory and the staff codes. I'll also note down the make of the safe and of the alarm, for the file."}],
  map:[
   {id:"g1",g:"Timeline",title:"Deposito Facile",sub:"10 Nov · 21:10 - 21:50",body:"Industrial estate."},
   {id:"g2",g:"Timeline",title:"Workshop",sub:"12 Nov · 00:40 - 00:55",body:""}],
  cal:[
   {id:"c1",g:"November",title:"Mon 10 · Inventory",sub:"21:00",body:""},
   {id:"c2",g:"November",title:"Thu 13 · Police report",sub:"9:00",body:""}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the time I disarmed, four digits.\nNote below: the unit code."},
   {id:"n2",title:"Plan",lock:"note",body:"On Monday I take the stock to unit 17. On Wednesday night I open up and leave the safe open.\nThe insurance pays 238,000, I pay the suppliers and take the pieces back in spring, one at a time.\nIf anyone asks, there's Kevin."}],
  tel:[
   {id:"t1",title:"Insurance agent",sub:"13 Oct · outgoing, 8 min"},
   {id:"t2",title:"Carabinieri",sub:"12 Nov 7:30 · outgoing, 4 min"}]
 },
 photos:[
  {id:"p1",t:"ott",title:"Workshop",sc:"lab"},
  {id:"p2",t:"3 Nov",title:"Inventory",sc:"inv"},
  {id:"p3",t:"13 Nov",title:"Police report",sc:"den"},
  {id:"p4",t:"2023",title:"With Kevin",sc:"api"},
  {id:"h1",t:"10 Nov 21:16",title:"Receipt",sc:"box",lock:"album"},
  {id:"h2",t:"12 Nov",title:"Alarm",sc:"all",lock:"album"}],
 pins:{note:"1710",album:"0047"},
 events:[{id:"a",q:3,kind:"call",from:"Gualtieri",lines:["\"It's Gualtieri. Let me remind you of something: in these cases, dates matter.\"","\"Look at when the policy was increased, and when the last inventory was done.\"","\"Meanwhile I'll note down the model of the safe. Just to be thorough.\""]},
         {id:"b",q:8,kind:"sms",from:"Accountant",text:"Renato, all okay? I read about the theft. Don't tell me this was your idea."}],
 qs:[
  {t:"140",q:"How many pieces did Renato report?",a:["140","centoquaranta|a hundred and forty","140 pezzi|140 pieces"],show:"140",hint:"Photo of the police report.",news:"Declared value: €238,000."},
  {t:"62",q:"How many pieces were in the photographed inventory of 3 November?",a:["62","sessantadue|sixty-two","62 pezzi|62 pieces"],show:"62",hint:"Gallery.",news:"Less than half of those reported, nine days earlier."},
  {t:"250000",q:"What did he increase the cover to a month earlier?",a:["250000","250.000","250 mila|250 thousand","250000 euro|250000 euros","250.000 euro|250,000 euros","250.000 €","duecentocinquantamila|two hundred and fifty thousand"],show:"From 80,000 to €250,000",hint:"Chat with the agent and Bank.",news:"Effective immediately, on 13 October."},
  {t:"90000",q:"How much does the workshop owe its suppliers?",a:["90000","90.000","90 mila|90 thousand","90000 euro|90000 euros","90.000 euro|90,000 euros","90.000 €","novantamila|ninety thousand"],show:"90.000 €",hint:"Chat with the accountant.",news:"\"In January you won't be able to pay.\" \"I have an idea.\""},
  {t:"Padova",q:"Where was Kevin, the former apprentice, on the night of the theft?",any:["padova","lavor|work","turno|shift"],show:"In Padova, on the night shift",hint:"Chat with Kevin.",news:"With his timecard. The false trail falls away."},
  {t:"00:47",q:"At what time was the alarm disarmed?",all:["0047"],show:"At 00:47",hint:"Control centre email.",news:"With user code 1."},
  {t:"titolare",q:"Whose is user code 1?",any:["titolar|owner","renato","lui|him|himself"],show:"The owner's: Renato",hint:"Control centre email and private album. The album code is that time.",news:"And Maps puts his phone at the workshop from 00:40 to 00:55."},
  {t:"Deposito Facile",q:"Where did Renato go on the evening of 10 November, when he said he was doing the inventory?",any:["deposit|deposit|storage","box|unit","magazzin|warehouse"],show:"To Deposito Facile",hint:"Maps.",news:"Now you know where to look: you've recovered the storage company's message with the unit code.",unlock:"dep"},
  {t:"17",q:"Which unit?",a:["17","box 17|unit 17","diciassette|seventeen","il 17|number 17"],show:"Unit 17",hint:"Recovered message or receipt.",news:"Access code 1710."},
  {t:"Kevin",q:"In the protected note, who was Renato planning to have accused?",any:["kevin","apprendist|apprentice"],show:"Kevin",hint:"The code is the unit's.",news:"\"If anyone asks, there's Kevin.\""},
  {t:"f",q:"What happened in the workshop?",o:[["k","Kevin opened the safe"],["f","The theft is fake: Renato hid the stock to collect the insurance"],["l","An expert thief with a cloned code"],["m","Renato's wife"],["g","The assessor Gualtieri"]],a:"f",show:"Fake theft",hint:"Inventory, policy, alarm code, unit 17.",news:""}],
 win:{title:"The theft is fake. It was Renato.",
  steps:["Renato reported 140 pieces; the inventory of 3 November had 62.","On 13 October he increased the policy from 80,000 to €250,000. He has €90,000 of debts.","On 10 November he took the stock to unit 17 at Deposito Facile.","On the 12th at 00:47 he disarmed the alarm with his own code. Kevin was on the night shift in Padova."],
  end:"Gualtieri closes his notebook. \"Nice work. I'll note down the unit, the safe and the alarm: you never know.\" In unit 17 the carabinieri find the 140 pieces. Kevin receives a letter of apology, written by Renato's wife."}
});
LIB.tune(42,e=>{
 LIB.drop(e,"note","n1");e.map=LIB.nopins(e.map);
 e.lists.mail.push({id:"m3",title:"Oro Bortolan",sub:"Padova",meta:"novembre",lock:"of",body:"Renato, as agreed: in spring I'll take the pieces off you at 60% of their value, a bit at a time, no invoice.\nCome by at Via Roma 38, after 7 PM."});
 e.pins={album:"0047",of:"8025",note:"1738"};
 e.locks={album:{hint:"When the workshop stopped standing guard."},of:{name:"Protected mail",hint:"What the policy was worth before and after October, without the zeros."},note:{hint:"Where I put them, then where they'll take them back."}};
 e.spots=[
  {id:"s1",x:160,y:120,title:"Dalla Via Workshop",sub:"Goldsmith · ★ 4.8",body:"Review: \"Renato closes at 7 sharp. Never seen it open at night.\""},
  {id:"s2",x:70,y:226,title:"Deposito Facile",sub:"Hourly storage units · open 24 hours",body:"Access with a personal code.\nReview: \"Nobody asks you anything, you can go in at night too. Super handy.\""},
  {id:"s3",x:330,y:60,label:"Logistica Nord",title:"Logistica Nord, Padova",sub:"Warehouse · 10 PM-6 AM shifts",body:"Review from an employee: \"Timecards are checked to the minute. There's no sneaking off the night shift.\""}];
 e.qs.splice(e.qs.length-1,0,{t:"Bortolan",q:"Who was he planning to resell the pieces to, in spring?",any:["bortolan"],show:"To Oro Bortolan, in Padova, no invoice",hint:"",news:"60% of the value, a bit at a time. The plan was complete."});
 LIB.hints(e,["The figure he put in black and white for the carabinieri.","Nine days earlier someone counted them, one by one.","A month earlier, a phone call to his insurer.","The person doing his accounts wasn't at ease.","The boy has a job that leaves a trace.","There's a machine that records who comes and goes.","Every code has an owner.","That evening he didn't stay where he said.","Storage companies always send a welcome.","His plan had a back-up name.","Take them back, fine. But from whom?","Inventory, policy, alarm, unit."]);
});
})();
