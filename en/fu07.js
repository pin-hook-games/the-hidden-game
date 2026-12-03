(function(){
/* Furti 7: Pacco 4471 (Piacenza). Soluzione: il caporeparto Bassi.
   Stampa una seconda etichetta con lo stesso numero e fa uscire i pacchi come resi, caricati su un furgone che non è della flotta. Falsa pista: Stefan vende telefoni usati online, con ricevute. */
const SC={
 ban:()=>LIB.doc("Pallet 22 · end of shift 21:50","#33658a",["Parcel 4471 · smartphone","Parcel 4472 · smartphone","Parcel 4473 · tablet","(Stefan's photo)"]),
 eti:()=>LIB.doc("Two labels","#a02822",["4471 · delivery Milano","4471 · RETURN to supplier","same print time: 21:58","workstation 3 printer"]),
 fur:()=>LIB.car("#f2f2f2","The van at dock 9, 22:20"),
 mag:()=>LIB.group(6,"Shift B, logistics centre","#55606b"),
 ven:()=>LIB.doc("Stefan's online sales","#2f6b4f",["Used iPhone · €280","with purchase receipt","Used Galaxy · €190","with purchase receipt"]),
 tur:()=>LIB.doc("Returns this month · by shift","#55606b",["Shift A: 1","Shift B (Bassi): 14","Shift C: 0","Total: 15"])
};
const MAP=LIB.city("Piacenza",[[40,52,"Centre"],[132,132,"Le Mose"],[276,132,"Motorway"],[40,232,"Po"],[300,40,"Park"],[200,200,"Logistics hub"]],
 [[220,190,"#d43d55","logistics centre",9,-10]]);

LIB.add(47,["Parcel 4471","Stefan is suspected over the phones disappearing from the warehouse","Piacenza"],{
 map:MAP,scenes:SC,owner:"Stefan Popescu",time:"14:00",date:"Thu 20 Nov",homeDate:"Thursday 20 November",
 appIds:"msg tel mail gal map cal note",
 late:"Stefan is starting his shift and has to leave his phone in his locker. The union is giving it back to him.",
 brief:"New phones are disappearing from a logistics centre near Piacenza: fifteen parcels in a month. The company has suspended Stefan Popescu, 35, a shift B warehouse worker, because he sells used phones online. The union defending him has passed you his phone.",
 quote:"\"The company found his listings and put two and two together. But Stefan has a receipt for every phone he sells. And he has an odd habit: at the end of his shift he photographs the pallets. He says that since the new supervisor arrived he doesn't trust anyone.\"",
 chats:[
  {id:"bas",name:"Bassi",sub:"Supervisor",m:[
   ["Tue 21:52",0,"Stefan, I'll close pallet 22. You go on home, you're tired."],
   ["Tue 21:53",1,"I've already taken the photo, I'll close it in a minute."],
   ["Tue 21:54",0,"I said go home."],
   ["",2,"1 message deleted."],
   ["Tue 22:30",0,"Stefan, photos of the pallets aren't allowed, it's forbidden. Delete them. That's my advice.","bas"]]},
  {id:"ion",name:"Ionel",sub:"Shift B colleague",m:[
   ["Tue 22:25",0,"Stefan, there's a white van with no logo at dock 9. Bassi's loading returns. At this hour?"],
   ["Tue 22:26",0,"Plate GH 512 XZ. It's not ours, all ours have the logo."]]},
  {id:"sin",name:"Union",sub:"",m:[
   ["Wed",0,"Stefan, the company says: phone listings online. Can you send us the receipts?"],
   ["Wed",1,"I have them all. I buy used phones from private sellers and resell them. I'll send them."]]},
  {id:"log",name:"Logistics office",sub:"",m:[
   ["Wed",0,"Mr Popescu, parcel 4471 shows as delivered to Milano and also returned to the supplier. Two labels with the same number. Do you know anything about it?"]]}
 ],
 lists:{
  mail:[
   {id:"m1",title:"Logistics office",sub:"Returns this month",meta:"Wednesday",body:"15 smartphone returns to the supplier, none of which reached their destination.\nBy shift: A 1, B 14, C 0."},
   {id:"m2",title:"Company fleet",sub:"Plate list",meta:"ottobre",body:"Company vans: GA 101 AB, GA 102 AB, GA 103 AB, GA 104 AB. All with logo."}],
  map:[
   {id:"g1",g:"Tuesday timeline",title:"Logistics centre",sub:"14:00 - 21:58",body:"Then home."}],
  cal:[
   {id:"c1",g:"Shifts",title:"Shift B",sub:"14:00 - 22:00",body:"Supervisor: Bassi."}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the time of my photo of pallet 22, four digits.\nNote below: the parcel number."},
   {id:"n2",title:"For the union",lock:"note",body:"On Tuesday at 21:50 parcel 4471 was on pallet 22 with the label for Milano.\nBassi sent me home. At 21:58 workstation 3 printed another 4471 label, \"return\".\nAt 22:20 a van that isn't part of the fleet loads the returns at dock 9.\nAt 21:58 I was clocking out."}],
  tel:[
   {id:"t1",title:"Ionel",sub:"Tue 22:28 · incoming, 3 min"}]
 },
 photos:[
  {id:"p1",t:"Tue 21:50",title:"Pallet 22",sc:"ban"},
  {id:"p2",t:"ott",title:"Shift B",sc:"mag"},
  {id:"p3",t:"Wed",title:"Receipts",sc:"Fri"},
  {id:"p4",t:"Wed",title:"Returns",sc:"tur"},
  {id:"h1",t:"Wed",title:"Labels",sc:"eti",lock:"album"},
  {id:"h2",t:"Tue 22:20",title:"Dock 9",sc:"fur",lock:"album"}],
 pins:{note:"4471",album:"2150"},
 events:[{id:"a",q:3,kind:"sms",from:"Bassi",text:"Stefan, I'm sorry about the suspension. If you say it was your mistake, maybe the company will turn a blind eye. Think about it."},
         {id:"b",q:7,kind:"call",from:"Ionel",lines:["\"Stefan? Ah, the union. Good.\"","\"Last night the white van came back. Bassi was at dock 9 again.\"","\"I took a photo of the plate. Tell me who to send it to.\""]}],
 qs:[
  {t:"15",q:"How many smartphone parcels \"disappeared\" as returns this month?",a:["15","quindici|fifteen","15 pacchi|15 parcels"],show:"15",hint:"Logistics email.",news:"None reached their destination."},
  {t:"14",q:"How many of these left during shift B?",a:["14","quattordici|fourteen"],show:"14 out of 15",hint:"Same email, or the photo in Gallery.",news:"Bassi's shift. And Stefan's."},
  {t:"ricevute",q:"What does Stefan have for every phone he sells online?",any:["ricevut|receipt","scontrin|proof"],show:"The purchase receipt",hint:"Gallery and chat with the union.",news:"He buys used phones from private sellers. The false trail falls away."},
  {t:"21:50",q:"At what time did Stefan photograph pallet 22 on Tuesday?",all:["2150"],show:"At 21:50",hint:"Gallery.",news:"Parcel 4471 was on it, destination Milano."},
  {t:"Bassi",q:"Who told him to go home and closed the pallet?",any:["bassi","caporepart|supervisor"],show:"Bassi, the supervisor",hint:"Chat.",news:"\"I said go home.\" Now you've recovered the 22:30 message.",unlock:"bas"},
  {t:"cancellarle",q:"What did Bassi want Stefan to do with the pallet photos?",any:["cancell|delete"],show:"Delete them",hint:"Recovered message.",news:"\"That's my advice.\""},
  {t:"21:58",q:"At what time was the second 4471 label printed, the return one?",all:["2158"],show:"At 21:58, workstation 3",hint:"Private album: the code is the time of the pallet photo.",news:"While Stefan was clocking out."},
  {t:"dock 9",q:"From which dock did the van leave?",any:["9","nove|nine"],show:"From dock 9",hint:"Chat with Ionel.",news:"At 22:20."},
  {t:"GH 512 XZ",q:"Is the van part of the company fleet? Tell me the plate.",all:["gh512xz"],show:"GH 512 XZ: not part of the fleet",hint:"Chat with Ionel and the fleet email.",news:"The company vans are GA 101-104, all with the logo."},
  {t:"b",q:"Who is making the phones disappear?",o:[["s","Stefan"],["i","Ionel"],["b","Bassi, the supervisor, with duplicate labels"],["l","The logistics office"],["c","The Milano courier"]],a:"b",show:"Bassi",hint:"Duplicate label, shift, van.",news:""}],
 win:{title:"The phones are being made to disappear by Bassi, the supervisor.",
  steps:["14 of the 15 \"returns\" left during shift B, Bassi's shift.","On Tuesday at 21:50 Stefan photographs parcel 4471 on the pallet. Bassi sends him home.","At 21:58 workstation 3 prints a second 4471 label, \"return\".","At 22:20 the returns leave from dock 9 in a van that isn't part of the fleet.","Stefan sells used phones, with receipts. Bassi asks him to delete the photos."],
  end:"The union takes the photos, the plate and the workstation 3 log to the company. The next day Bassi doesn't show up for work. Stefan is back on shift on Monday. At the end of the shift he photographs the pallet, out of habit. Ionel laughs."}
});
LIB.tune(47,e=>{
 LIB.drop(e,"note","n1");e.map=LIB.nopins(e.map);
 e.lists.mail.push({id:"m3",title:"Warehouse IT",sub:"Workstation 3 log",meta:"Wednesday",lock:"p3",body:"Tuesday\n21:58 · print label 4471 RETURN · user bassi.m\n22:03 · print label 4472 RETURN · user bassi.m\n22:04 · logout"});
 e.pins={album:"2150",p3:"5129",note:"5803"};
 e.locks={album:{hint:"The last photo before they sent me away."},p3:{name:"Protected mail",hint:"The stranger's numbers, then its dock."},note:{hint:"The minutes of the two printouts I didn't make."}};
 e.spots=[
  {id:"s1",x:220,y:190,label:"Dock 9",title:"Logistics centre · dock 9",sub:"Returns ramp",body:"The only ramp without a camera. Everyone on shift B knows it."},
  {id:"s2",x:276,y:120,label:"Truck area",title:"Truck parking area",sub:"★ 3,2",body:"Review from a truck driver: \"Every Tuesday evening a white van with no logo enters the logistics hub. It's never on the paperwork.\""},
  {id:"s3",x:60,y:60,label:"Stefan's home",title:"Stefan's home",sub:"Centre",body:"At 22:10 on Tuesday Stefan's phone was already here."}];
 e.qs.splice(e.qs.length-1,0,{t:"bassi.m",q:"With which user were the return labels printed?",any:["bassim"],show:"bassi.m, the supervisor's user account",hint:"",news:"At 21:58 and 22:03. Stefan was already out."});
 LIB.hints(e,["The office counted the returns.","…and split them by shift.","Every phone he sells has a paper trail.","Stefan has a habit, at the end of his shift.","Someone was in a hurry to send him home.","Some advice that arrived at the end of the shift, then vanished.","Two labels, two times.","A colleague saw something at the ramp.","Compare with the fleet.","Printers remember who uses them too.","Duplicate label, shift, van."]);
});
})();
