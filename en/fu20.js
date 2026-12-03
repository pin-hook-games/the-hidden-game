(function(){
/* Furti 20 (finale): Colpo grosso (Genova e Milano). Soluzione: il perito Gualtieri.
   Ha usato le perizie degli altri casi (Vicenza, Brescia, Venezia e altri) per imparare allarmi, chiavi e ronde; ha fatto da basista al furto nel caveau della Casa d'aste Lanterna di Genova, con Ennio Bonetti (Brescia) e Renzi (Venezia).
   Indizi: perizie con annotazioni che non servono a un perito, contatti con Bonetti e Renzi, biglietto di sola andata, turni del caveau. Falsa pista: il direttore Ravera che aveva alzato la copertura. */
const SC={
 cav:()=>LIB.obj("#2b3a55","🏦","The Lanterna Auction House vault, afterwards"),
 vic:()=>LIB.doc("Vicenza appraisal · margin notes","#a02822",["Safe: model and year","\"installer code never changed\"","Alarm: control panel, 40 s delay","(not needed for the file)"]),
 bre:()=>LIB.doc("Brescia appraisal · margin notes","#a02822",["Garage lock: Elettra","\"opens with a programmed key\"","Officina Bonetti: \"cooperative\"","port of Genova: container"]),
 ven:()=>LIB.doc("Venezia appraisal · margin notes","#a02822",["Patrols every 40 minutes","\"gap 2:10-2:50 possible\"","Back door lock: make","Renzi: \"useful man\""]),
 tur:()=>LIB.doc("Vault shifts · photo","#33658a",["Saturday night: 1 guard","shift change 3:00-3:20","cameras: external company","reinforced door: 40 s delay"]),
 big:()=>LIB.doc("Ticket","#2f6b4f",["Genova → Tangier","ferry, one way","Sunday 11 January, 23:59","single cabin"])
};
const MAP=LIB.city("Genova",[[40,52,"Centre"],[132,132,"Lanterna Auction House"],[276,132,"Port"],[40,232,"Milano →"],[300,40,"Righi"],[200,200,"Ferry terminal"]],
 [[150,140,"#d43d55","Lanterna Auction House",9,-10],[220,200,"#33658a","ferry terminal",9,-8]],[["M0 214Q200 176 400 226",60]]);

LIB.add(60,["The big job","The insurance company is looking for its assessor, who vanished after the theft from an auction house vault","Genova and Milano"],{
 map:MAP,scenes:SC,owner:"Carlo Gualtieri",time:"10:00",date:"Fri 9 Jan",homeDate:"Friday 9 January",
 appIds:"msg tel mail gal map cal note drive",
 late:"The police have arrived at the insurance company and asked for Gualtieri's phone. It has to be handed over.",
 brief:"On the night of Saturday 3 January, the vault of the Lanterna Auction House in Genova was emptied: jewellery and watches worth millions. On Monday the assessor handling the claim for the company, Carlo Gualtieri, 54, didn't turn up for work. His phone was found in his car, in the car park of the Milano office. The company has given you the phone.",
 quote:"\"Gualtieri has been our best assessor for twenty years: he never gets a valuation wrong. You've seen him too, in the cases you've worked on: a goldsmith in Vicenza, an SUV in Brescia, a glass shop in Venezia, and many others. The auction house director had just increased the cover, and I'd look at him. But first I want to know where my assessor is.\"",
 chats:[
  {id:"rav",name:"Ravera",sub:"Director, Lanterna Auction House",m:[
   ["nov",0,"Gualtieri, as you advised, we've increased the cover for the December auction. Can you tell me what you need for the inspection?"],
   ["nov",1,"The guard shifts, the model of the reinforced door and the name of the camera company. For the policy, naturally."],
   ["Mon",0,"Gualtieri, where are you? The police are looking for you too."]]},
  {id:"ben",name:"E.B.",sub:"",m:[
   ["",2,"3 messages deleted."],
   ["Sat 22:00",0,"Container ready at the port. Leaves Monday.","eb"]]},
  {id:"ren",name:"R.",sub:"",m:[
   ["Sat 3:05",0,"Shift change done. I switched the cameras off myself with the maintenance notice, like in Venezia. Until 3:20. Go in.","eb"],
   ["Sat 3:22",1,"Out. All good."]]},
  {id:"mog",name:"Wife",sub:"",m:[
   ["Sun",0,"Carlo, where are you? You haven't answered since yesterday. I found a ticket to Tangier in a drawer. What does it mean?"]]},
  {id:"cap",name:"Company · claims office",sub:"",m:[
   ["Tue",0,"Gualtieri, 6 of your appraisals from the last year were followed by thefts using the same method. Call us back."]]}
 ],
 lists:{
  drive:[
   {id:"d1",g:"Appraisals",title:"Vicenza · goldsmith",sub:"novembre",body:"Case closed: fake theft. In the margin: model of the safe, installer code, alarm delay."},
   {id:"d2",g:"Appraisals",title:"Brescia · SUV",sub:"novembre",body:"Case closed: key duplicated at the garage. In the margin: \"Bonetti, cooperative\", \"port of Genova, container\"."},
   {id:"d3",g:"Appraisals",title:"Venezia · art glass",sub:"dicembre",body:"Case closed: security guard. In the margin: \"Renzi, useful man\", patrol times, make of the lock."},
   {id:"d4",g:"Lanterna",title:"Vault shifts",sub:"dicembre",body:"Saturday night one guard. Shift change 3:00-3:20. Cameras run by an external company. Reinforced door: 40-second delay."}],
  mail:[
   {id:"m1",title:"Company",sub:"Lanterna theft report",meta:"domenica",body:"Theft from the vault between 3:00 and 3:20 on Sunday. No forced entry on the reinforced door. Cameras off."},
   {id:"m2",title:"Ferry ticket office",sub:"Confirmation",meta:"dicembre",body:"Genova-Tangier, one way, Sunday 11 January at 23:59. Single cabin. Passenger: C. Gualtieri."}],
  map:[
   {id:"g1",g:"Saturday timeline",title:"Lanterna Auction House",sub:"2:50 - 3:25",body:"The phone was outside the vault."},
   {id:"g2",g:"Monday timeline",title:"Office car park, Milano",sub:"8:00",body:"Then switched off."}],
  cal:[
   {id:"c1",g:"November",title:"Lanterna inspection",sub:"10:00",body:"With Ravera."},
   {id:"c2",g:"January",title:"Sun 11 · Port",sub:"23:00",body:""}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the start of the shift change, four digits with the zero in front.\nNote below: how many seconds of delay the reinforced door has, with two zeros in front."},
   {id:"n2",title:"List",lock:"note",body:"Every appraisal, a lesson. Every thief honest with me, a colleague.\nVicenza: safes. Brescia: keys and the port, with Bonetti. Venezia: patrols, with Renzi.\nLanterna: 3:00-3:20. Then Tangier.\nNobody checks up on the assessor."}],
  tel:[
   {id:"t1",title:"E.B.",sub:"Sat 22:05 · outgoing, 2 min"},
   {id:"t2",title:"R.",sub:"Sat 3:06 · incoming, 30 s"}]
 },
 photos:[
  {id:"p1",t:"Sun",title:"Vault",sc:"cav"},
  {id:"p2",t:"nov",title:"Vicenza",sc:"vic"},
  {id:"p3",t:"nov",title:"Brescia",sc:"bre"},
  {id:"p4",t:"dic",title:"Venezia",sc:"Fri"},
  {id:"h1",t:"dic",title:"Shifts",sc:"tur",lock:"album"},
  {id:"h2",t:"dic",title:"Ticket",sc:"big",lock:"album"}],
 pins:{note:"0040",album:"0300"},
 events:[{id:"a",q:3,kind:"sms",from:"E.B.",text:"Carlo, the police are at the garage. I haven't said anything. Is the container still leaving?"},
         {id:"b",q:8,kind:"call",from:"Moroccan number",lines:["«Monsieur Gualtieri? La cabine est confirmée pour dimanche.»","«...Pardon, ce n'est pas lui?»","He hung up."]}],
 qs:[
  {t:"3:00",q:"Between what times did the vault theft happen? Tell me the start time.",all:["300"],show:"Between 3:00 and 3:20",hint:"Company email.",news:"The guards' shift change."},
  {t:"Ravera",q:"Who increased the cover, and on whose advice?",any:["ravera","gualtier","direttor|director"],show:"Director Ravera, on Gualtieri's advice",hint:"Chat with Ravera.",news:"The false trail leads straight to the assessor."},
  {t:"turni",q:"What had Gualtieri asked Ravera for \"for the policy\"?",any:["turn|shift","guardi|guard","porta|door","telecam|camera"],show:"The guard shifts, the reinforced door, the camera company",hint:"Chat with Ravera.",news:"You don't need those to price a policy."},
  {t:"Lanterna",q:"Where was Gualtieri's phone on Saturday night between 2:50 and 3:25?",any:["lantern","caveau|vault","aste|auction"],show:"Outside the vault of the Lanterna Auction House",hint:"Maps.",news:"The assessor was on site."},
  {t:"Vicenza Brescia Venezia",q:"Which three old cases do you find among his appraisals with margin notes? Write the three cities.",all:["vicenza","brescia","venezia|venezia|venice"],show:"Vicenza, Brescia and Venezia",hint:"Drive or Gallery.",news:"Safes, programmed keys, patrols."},
  {t:"Bonetti",q:"Who is \"E.B.\", preparing the container?",any:["bonetti","ennio"],show:"Ennio Bonetti, the Brescia mechanic",hint:"Brescia appraisal: \"Bonetti, cooperative\".",news:"Now you've recovered the messages from E.B. and R.",unlock:"eb"},
  {t:"Renzi",q:"Who is \"R.\", who wrote at 3:05 that the cameras were asleep?",any:["renzi"],show:"Renzi, the Venezia security guard",hint:"Venezia appraisal: \"useful man\".",news:"The same maintenance notice trick used in Venezia."},
  {t:"Tangier",q:"Where is Gualtieri escaping to?",any:["tanger|tangier|tanger","marocc|morocc"],show:"To Tangier, by ferry",hint:"Ticket office email and private album: the code is the start of the shift change.",news:"One way."},
  {t:"11 January",q:"When does the ferry leave? Day and month.",all:["11","gen|jan"],show:"Sunday 11 January, at 23:59",hint:"Ticket office email.",news:"There's still time to stop him."},
  {t:"40",q:"Delay on the reinforced door, in seconds?",a:["40","40 secondi|40 seconds","quaranta|forty"],show:"40 seconds",hint:"Vault shifts.",news:"The protected note's code."},
  {t:"g",q:"Who was the inside man for the vault job?",o:[["r","Ravera, the director"],["g","Gualtieri, the assessor, with Bonetti and Renzi"],["b","Bonetti on his own"],["c","The insurance company"],["k","Kevin, the Venezia shop assistant"]],a:"g",show:"Gualtieri",hint:"Annotated appraisals, phone outside the vault, ticket to Tangier.",news:""}],
 win:{title:"The inside man is the assessor Gualtieri.",
  steps:["The vault theft happened between 3:00 and 3:20, during the shift change. Gualtieri's phone was there.","\"For the policy\" he'd asked Ravera for shifts, the reinforced door and the camera company. He was the one who'd got him to increase the cover.","In the Vicenza, Brescia and Venezia appraisals he noted safes, programmed keys, patrols, and \"useful\" names.","E.B. is Ennio Bonetti, the Brescia mechanic, with the container at the port. R. is Renzi, the Venezia guard.","On Sunday 11 January at 23:59 he had a one-way ferry to Tangier."],
  end:"On Sunday 11 January at 23:30, at the Genova ferry terminal, a man in a grey coat with a small suitcase shows his passport. Two officers and a company executive are waiting for him. Gualtieri doesn't resist. He asks only one thing: \"Who read my notes?\" They show him your name on the file. He smiles: \"Well done. I'll note that down.\""}
});
LIB.tune(60,e=>{
 LIB.drop(e,"note","n1");e.map=LIB.nopins(e.map);
 e.lists.drive.find(x=>x.id==="d4").lock="per";
 e.pins={album:"0300",per:"0602",note:"4011"};
 e.locks={album:{hint:"When they change shifts, down at the vault."},per:{name:"Protected folder",hint:"How many appraisals they counted against me, then how many friends."},note:{hint:"The door's seconds, then the day of departure."}};
 e.spots=[
  {id:"s1",x:150,y:140,label:"Lanterna Auction House",title:"Lanterna Auction House",sub:"Vault in the basement",body:"Reinforced door with opening delay. Jewellery auction planned for February."},
  {id:"s2",x:220,y:200,label:"Ferry terminal",title:"Ferry terminal",sub:"Departures for Tangier",body:"One departure a week, on Sundays at 23:59."},
  {id:"s3",x:300,y:150,label:"Container port",title:"Container port",sub:"★ 3,8",body:"Review from a shipping agent: \"Containers for Africa leave on Mondays. Every now and then a mechanic from Brescia turns up with a load nobody checks.\""}];
 LIB.hints(e,["The company wrote when.","Someone had advised increasing the cover.","An assessor's questions say a lot.","The phone remembers where it's been.","His appraisals have margin notes.","\"Cooperative\", he wrote about someone.","\"Useful man\", he wrote about another.","A ticket, one way.","…and a date.","The reinforced door has a flaw, noted in a locked folder.","Appraisals, phone, ticket."]);
});
})();
