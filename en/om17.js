(function(){
/* Omicidi 17: Farmacia di turno (Perugia). Soluzione: la collaboratrice Monica, con il compagno. Doveva essere un furto a farmacia vuota: il dottore era rimasto per l'inventario. */
const SC={
 far:()=>LIB.obj("#cfe3c9","⚕️","Farmacia Baldi, the counter"),
 dau:()=>LIB.two("#8fb3c9","#7a3b5a","#777","With Elena, pharmacy degree"),
 inv:()=>LIB.doc("Inventory · Wednesday","#33658a",["Shelves A - F counted","22:30: shelf G","Handwritten notes","\"I'll finish at midnight\""]),
 fus:()=>LIB.shot("Mrs Fusi",["My husband has been in A&E","since nine tonight. He apologises."]),
 cas:()=>LIB.doc("Till sheet","#55606b",["Till 1: float, €200","Till 2: takings not banked, €3,400","Who knows: Monica, Elio","Deposit: Thursday morning"]),
 cam:()=>LIB.doc("Back camera · 22:39","#231a1e",["Two people at the service door","One wearing the pharmacy jacket","One wearing a helmet","Ran out at 22:52"])
};
const MAP=LIB.map({name:"Stylised map of Perugia",
 water:[["M0 230Q120 200 240 240",8]],
 parks:[`<ellipse cx="330" cy="150" rx="50" ry="30" fill="#d7e2c9"/>`],
 roads:["M100 40Q160 100 120 180","M120 110H260","M260 110L340 150","M180 60V200","M60 150H200"],
 labels:[[136,104,"Corso Vannucci"],[70,36,"Porta Sant'Angelo"],[186,56,"Monteluce"],[60,196,"Station"],[190,196,"Ponte San Giovanni"],[30,224,"Tiber"]],
 pins:[[150,150,"#d43d55","farmacia",9,4],[200,80,"#33658a","the pharmacist's home",9,4],[90,190,"#56666e","ospedale",9,-8]]});

LIB.add(37,["Duty pharmacy","Elena wants to know who killed her father, the pharmacist Dr Baldi","Perugia"],{
 map:MAP,scenes:SC,owner:"Renzo Baldi",time:"16:30",date:"Fri 21 Nov",homeDate:"Friday 21 November",
 appIds:"msg tel mail gal map cal note",extraApps:[["all","Alarm","home","#e2574c,#a02822"]],
 late:"The carabinieri came back for the phone. Elena had to hand it over.",
 brief:"Elena has brought you the phone of her father, Dr Renzo Baldi, 60, a pharmacist in Perugia. On Wednesday night someone got into the pharmacy through the back. The pharmacist was still inside. On Thursday at 7 the wholesaler's delivery man found him. Money is missing from the till.",
 quote:"\"For the carabinieri it's a robbery gone wrong, by someone passing through. There was a customer Dad had turned away without a prescription who'd shouted in the shop. But someone coming in from outside doesn't know which till to open. And Dad wasn't even supposed to be there that evening.\"",
 chats:[
  {id:"elena",name:"Elena",sub:"Daughter",m:[
   ["Wed 19:55",1,"Tonight I'm staying at the pharmacy for the inventory, I'll be there till midnight. Don't wait up with the herbal tea."],
   ["Wed 20:00",0,"Dad, you're sixty, the shelves can wait."],
   ["Wed 20:02",1,"The shelves can. Monday's inspection can't."]]},
  {id:"monica",name:"Monica",sub:"Assistant",m:[
   ["Wed 15:00",0,"Doctor, tonight you're closing at eight and going home, right? I have to rush off at seven."],
   ["Wed 15:05",1,"I'll close at eight, don't worry."],
   ["Wed 15:06",0,"Perfect. So from eight there's nobody there."],
   ["Wed 19:50",1,"Monica, change of plan: I'm staying for the inventory until midnight. Tomorrow you'll find the counts on the counter. (delivered, not read)"]]},
  {id:"fusi",name:"Mrs Fusi",sub:"",m:[
   ["Wed 21:30",0,"Doctor, my husband has been in A&E since nine tonight with his blood pressure. He apologises for shouting on Monday: you were right, without a prescription it was dangerous."],
   ["Wed 21:40",1,"Signora, tell him not to worry. I'll come and see him tomorrow."]]},
  {id:"pieri",name:"Dr Pieri",sub:"",m:[
   ["Tue 10:00",0,"Renzo, let's settle our lawsuit out of court. I'm in Milano until Friday, my lawyer will send you the draft."],
   ["Tue 10:20",1,"About time, Giorgio. Happy to sign."]]},
  {id:"elio",name:"Elio stockroom",sub:"",m:[
   ["Mon 08:00",0,"Doctor, I've arrived at my mother's in Puglia, back next Monday. Put the takings for these days in till 2 as usual, till 1 is just the float."],
   ["Mon 08:10",1,"Enjoy your holiday, Elio."]]},
  {id:"ahmed",name:"Ahmed wholesaler",sub:"",m:[
   ["Thu 07:02",0,"Doctor, the back door's open and nobody's answering. Shall I go in?"],
   ["Thu 07:04",0,"I'm calling 112."]]}
 ],
 lists:{
  all:[
   {id:"x1",g:"Wednesday",title:"Perimeter protection armed",sub:"20:10 · code 1, owner",body:"The pharmacist stays inside and protects doors and windows."},
   {id:"x2",g:"Wednesday",title:"Protection disarmed from outside",sub:"22:41 · user code 3",meta:"Back keypad",body:"Code entered on the outside keypad of the service door.\nNo alarm triggered."},
   {id:"x3",g:"Users",title:"List of codes",sub:"Protected",meta:"To open",body:"To see who each code belongs to you need to say which one was used."},
   {id:"x4",g:"Users · recovered",u:"cod",title:"Assigned codes",sub:"3 users",body:"Code 1: Dr Baldi.\nCode 2: Elio, stockroom.\nCode 3: Monica, assistant."},
   {id:"x5",g:"Back camera · recovered",u:"cod",title:"Wednesday 22:39",sub:"Two people",body:"Two people at the service door. One is wearing the pharmacy's green jacket, the other has a helmet on.\nThey run out at 22:52."}],
  mail:[
   {id:"m1",title:"Health authority",sub:"Scheduled inspection",meta:"Monday",body:"The pharmacy inspection is set for Monday 24. An updated inventory is required."},
   {id:"m2",title:"Bank",sub:"Deposits",meta:"novembre",body:"Last deposit of takings: Monday.\nTuesday's and Wednesday's takings, €3,400, have not yet been deposited."}],
  map:[
   {id:"g1",g:"Wednesday",title:"Pharmacy",sub:"from 08:00",meta:"Last position",body:"The phone didn't leave the pharmacy."}],
  cal:[
   {id:"c1",g:"This week",title:"Wed · Inventory",sub:"20:00 - 24:00",body:"Decided at the last minute."},
   {id:"c2",g:"This week",title:"Thu · Bank deposit",sub:"08:30",body:"Till 2."},
   {id:"c3",g:"This week",title:"Fri · Talk to Monica",sub:"13:00",body:"Pay rise."}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the time the protection was disarmed on Wednesday evening, four digits.\nNote below: the euros in till 2."},
   {id:"n2",title:"Monica",lock:"note",body:"Monica has been asking me for advances for three months. Her partner lost his job.\nOn Friday I'll offer her a pay rise: she deserves it, and that way she'll stop worrying.\nI won't tell her beforehand, I want to see her face."}],
  tel:[
   {id:"t1",title:"Elena",sub:"Wed 19:58 · incoming, 3 min"},
   {id:"t2",title:"Monica",sub:"Wed 19:52 · outgoing, no answer"}]
 },
 photos:[
  {id:"p1",t:"ott",title:"The counter",sc:"far"},
  {id:"p2",t:"lug",title:"With Elena",sc:"dau"},
  {id:"p3",t:"Wed 22:30",title:"Where I'm up to",sc:"inv"},
  {id:"p4",t:"Wed 21:30",title:"From Mrs Fusi",sc:"fus"},
  {id:"h1",t:"Tue",title:"Till",sc:"cas",lock:"album"},
  {id:"h2",t:"Wed 22:39",title:"From the back",sc:"cam",lock:"album"}],
 pins:{note:"3400",album:"2241"},
 events:[{id:"a",q:3,kind:"call",from:"Monica",lines:["\"Elena? It's Monica. I can't stop crying.\"","\"Listen, on the pharmacist's phone there's the alarm app with our codes. For privacy it should be uninstalled, can you do that?\"","\"Elena?\""]},
         {id:"b",q:8,kind:"sms",from:"Ahmed wholesaler",text:"Mrs Elena, on Thursday at 7 there was a scooter in the back car park I'd never seen before. When I came out it was gone."}],
 qs:[
  {t:"20:10",q:"The pharmacy has an alarm app. At what time did the pharmacist arm the protection, staying inside?",all:["2010"],show:"At 20:10",hint:"Open the Alarm app.",news:"Doors and windows protected, him working on the shelves."},
  {t:"22:41",q:"At what time was the protection disarmed from outside?",all:["2241"],show:"At 22:41",hint:"Second line.",news:"From the back keypad, without triggering anything. Whoever came in knew a valid code."},
  {t:"3",q:"With which user code?",a:["3","tre|three","codice 3|code 3","il 3|number 3"],show:"With code 3",hint:"Same line.",news:"Now that you know which code was used, you've opened the user list and the back camera recording.",unlock:"cod"},
  {t:"Monica",q:"Who is code 3 assigned to?",any:["monica","collaboratric|assistant"],show:"Monica, the assistant",hint:"Recovered list in the Alarm app.",news:"Code 2 is Elio's, who's on holiday in Puglia. Code 3 was entered by someone who had it."},
  {t:"2",q:"How many people does the back camera record at 22:39?",a:["2","due|two","2 persone|2 people","due persone|two people"],show:"Two",hint:"Recovered recording.",news:"One in the pharmacy's green jacket, one in a helmet. They ran out eleven minutes later."},
  {t:"eight",q:"Monica had asked for confirmation: at what time would the pharmacist close and go home?",a:["20","20:00","alle 20|at 20","le 20|8 pm","alle otto|at eight","le otto|eight o'clock","otto|eight","8","alle 8|at 8","le 8|8pm"],show:"At eight",hint:"Wednesday afternoon's chat.",news:"\"So from eight there's nobody there.\" That's not a colleague's question. It's casing the place."},
  {t:"n",q:"At 19:50 the pharmacist wrote to her that he was staying until midnight. Did Monica read that message?",o:[["s","Yes, and she replied"],["n","No: delivered but not read"],["x","There's no way to know"]],a:"n",show:"No: not read",hint:"Look at the message status.",news:"He also called her at 19:52, no answer. Whoever came in at 22:41 thought the pharmacy was empty."},
  {t:"2",q:"Money is missing from the till. Which till held the takings not yet banked? Write the number.",a:["2","due|two","cassa 2|till 2","la 2|number 2"],show:"Till 2",hint:"Elio says so, and there's an email from the bank.",news:"Till 1 only has the float. A passing thief would have opened both."},
  {t:"3400",q:"How many euros were in it?",a:["3400","3.400","3400 euro|3400 euros","3.400 euro|3,400 euros","3.400 €"],show:"3.400 €",hint:"Bank email.",news:"Two days' takings, to be banked on Thursday morning. Only the staff knew."},
  {t:"in A&E",q:"The customer who'd shouted, Mr Fusi: where was he on Wednesday from nine in the evening?",any:["prontosoccorso|a&e|emergency","ospedale|hospital","soccorso|casualty|er"],show:"In A&E",hint:"His wife wrote.",news:"And he apologised. The former partner Pieri was in Milano, and was settling the lawsuit out of court."},
  {t:"Monica and Elio",q:"The till sheet is in the private album. Who knew about the takings in till 2, apart from the pharmacist? Write both names.",all:["monica","elio"],show:"Monica and Elio",hint:"The album code is the time the protection was disarmed.",news:"Elio was six hundred kilometres away. That leaves one person."},
  {t:"a pay rise",q:"In the protected note the pharmacist writes what he wanted to offer Monica on Friday. What?",any:["aument|rise|raise"],show:"A pay rise",hint:"The code is the euros in till 2.",news:"\"That way she'll stop worrying.\" Two days later. All she had to do was wait two days."},
  {t:"m",q:"Who did it?",o:[["f","Mr Fusi, the customer"],["m","Monica, with her partner"],["p","Dr Pieri, the former partner"],["e","Elio, the stockroom worker"],["a","Ahmed, the delivery man"],["x","A passing robber"]],a:"m",show:"Monica, with her partner",hint:"Whose code was it, and who knew about till 2?",news:""}],
 win:{title:"It was Monica, with her partner.",
  steps:["On Wednesday afternoon Monica got confirmation that from eight the pharmacy would be empty.","At 19:50 the pharmacist wrote to her that he was staying for the inventory. She never read the message.","At 22:41 the protection was disarmed from the back with code 3: hers. The camera records two people.","Only till 2 was emptied, the one with the €3,400 not yet banked. Two people knew, and one was in Puglia.","Mr Fusi was in A&E, Dr Pieri in Milano."],
  end:"Elena reads the note about the pay rise and reads it again. \"Friday,\" she says. \"He would have told her today.\" She closes the phone with both hands. \"It was supposed to be a burglary. I know. It doesn't change anything.\""}
});
LIB.tune(37,e=>{
 LIB.clean(e);e.map=LIB.nopins(e.map);
 e.lists.all.find(x=>x.id==="x4").lock="cod";
 e.pins={album:"2241",cod:"2010",note:"2403"};
 e.locks={album:{hint:"The minute the protection went down."},cod:{name:"Protected list",hint:"The time I protected the doors and windows."},note:{hint:"The day of the inspection, then the code of whoever opened, with the zero."}};
 e.spots=[
  {id:"s1",x:150,y:150,label:"Farmacia Baldi",title:"Farmacia Baldi",sub:"★ 4,6",body:"Service door at the back, with a keypad for the code. The cameras watch the back."},
  {id:"s2",x:200,y:80,label:"Pharmacist's home",title:"Dr Baldi's home",sub:"",body:"On Wednesday evening his wife was expecting him for dinner at nine. She called at 11."},
  {id:"s3",x:90,y:190,label:"Hospital",title:"A&E",sub:"",body:"On Wednesday Mr Fusi is registered from 21:00 to 1:00, for an anxiety attack."}];
 LIB.hints(e,["The alarm has an app.","When was the protection removed?","With which code?","The codes have names, but the list is locked.","The back camera.","An assistant had asked about a time.","The pharmacist had written to her.","The bank knows what wasn't deposited.","…and how much.","The angry customer has an alibi.","The till sheet is hidden.","The pharmacist wanted to offer her something.","Who knew about the money, and who had the code?"]);
});
})();
