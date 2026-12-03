(function(){
/* Furti 11: Fuori sede (Padova). Soluzione: il padrone di casa, Ermanno Rizzo.
   Sapeva che la casa sarebbe rimasta vuota (aveva annunciato un tecnico della caldaia, poi disdetto), è entrato con le sue chiavi; la merce la vende il figlio Riccardo (ricky_pd).
   Movente: vuole gli studenti fuori per mettere la casa negli affitti brevi da gennaio (annuncio pubblicato venerdì 14, il giorno prima del furto).
   False piste: Lorenzo con il mazzo in prestito (a Palermo) e Tobia, che doveva l'affitto (pagato con il bonifico della madre).
   Codici: album = prezzo con lo zero = 0350; mail agenzia = civico 18 + piano 03 = 1803; nota = 14 (giorno dell'annuncio) + 35 = 1435. */
const SC={
 cas:()=>LIB.group(4,"The Via Belzoni flat, September","#7a3b5a"),
 lap:()=>LIB.obj("#f0d9a0","💻","My laptop, with the lemon sticker"),
 ann:()=>LIB.doc("Listing · screenshot","#a02822",["14\" laptop, like new","lemon-shaped sticker on the lid","350 €","seller: ricky_pd"]),
 por:()=>LIB.obj("#c9b79c","🚪","The door, Sunday evening: no marks"),
 sic:()=>LIB.two("#9cc7d6","#7a3b5a","#33658a","Chiara and Lorenzo in Palermo, Saturday"),
 bon:()=>LIB.doc("Transfer · from Tobia","#2f6b4f",["From: Daniela Zanon (Mum)","A: Tobia Zanon","1.350,00 €","causale: affitto, ultima volta!"])
};
const MAP=LIB.city("Padova",[[40,52,"Portello"],[132,132,"Via Belzoni"],[276,132,"Station"],[40,232,"University"],[300,40,"Università"],[200,200,"Arcella"]],[]);

LIB.add(51,["Away from home","Giada's father wants to know who emptied the students' flat","Padova"],{
 map:MAP,scenes:SC,owner:"Giada Sartori",time:"18:00",date:"Tue 18 Nov",homeDate:"Tuesday 18 November",
 appIds:"msg tel mail gal map cal note web",
 late:"Giada has to go to a lab class. She's taking her phone back.",
 brief:"Over the weekend the flat on Via Belzoni in Padova, where Giada Sartori, 21, lives with three other students, was burgled: two laptops, a games console and a tablet. The door shows no signs of forced entry. Giada's father, who had bought the computers, has given you his daughter's phone.",
 quote:"\"Whoever got in had keys. The boyfriend of one of the girls has had a borrowed set for months. And the flatmate, Tobia, owed three months' rent and on Monday paid it all at once. I'd start with one of those two. But I want to be sure before naming anyone.\"",
 locks:{
  album:{hint:"How much they're asking for my laptop, with a zero in front."},
  agz:{name:"Protected mail",hint:"The number on the front door, then the floor."},
  note:{hint:"The day someone had already decided, then the price of the laptop without the last zero."}},
 chats:[
  {id:"cas",name:"Belzoni flat",sub:"Group · 4",m:[
   ["Thu 21:00",0,"Tobia: Guys who's staying this weekend? I'm going to my parents' in Rovigo."],
   ["Thu 21:02",0,"Chiara: Lorenzo and I are in Palermo from Friday!"],
   ["Thu 21:03",0,"Sara: I'm going home to Belluno."],
   ["Thu 21:04",1,"I'm going back to Treviso. Empty flat, lock up well!"],
   ["Sun 19:10",1,"GUYS WE'VE BEEN BURGLED"]]},
  {id:"pad",name:"Mr Rizzo",sub:"Landlord",m:[
   ["Fri 10:00",0,"Giada, on Saturday I'm sending the technician for the boiler. He'll let himself in with my keys. You're all away, right?"],
   ["Fri 10:05",1,"Yes, all away until Sunday evening."],
   ["",2,"1 message deleted."],
   ["Sat 15:02",0,"All done, thanks Ricky. Take everything to Arcella.","riz"],
   ["Mon",0,"Given the burglary, I won't be renewing your contract in January. The flat isn't safe with you lot."]]},
  {id:"tob",name:"Tobia",sub:"",m:[
   ["Sun",0,"What a mess, Giada. I'm at my parents' in Rovigo, back tomorrow."],
   ["Tue",1,"Tobia, did you pay all the rent yesterday? Three months?"],
   ["Tue",0,"Yes, with a transfer from my mum. She made a scene but she gave it to me. I'll send you the photo, I don't want you to think badly of me."]]},
  {id:"chi",name:"Chiara",sub:"",m:[
   ["Sun",0,"Giada, Lorenzo's keys are here with us in Palermo, in his rucksack. I'll send you the photo from Saturday at the beach."]]},
  {id:"pap",name:"Dad",sub:"",m:[
   ["Sun",0,"Giada, your laptop is the one with the lemon sticker, right? I'm looking for it in the listings."]]}
 ],
 lists:{
  web:[
   {id:"w1",g:"History",title:"14-inch laptop · listing",sub:"Monday",body:"\"Like new, lemon-shaped sticker on the lid.\" €350. Seller: ricky_pd, Arcella area."},
   {id:"w2",g:"History",title:"ricky_pd · profile",sub:"",body:"Riccardo R., Padova. \"Buying and selling second-hand.\" Mutual friends: Ermanno Rizzo."}],
  mail:[
   {id:"m1",title:"Police headquarters",sub:"Police report",meta:"domenica",body:"Burglary, Via Belzoni 18. No signs of forced entry."},
   {id:"m2",title:"Affitti Brevi Padova",sub:"Viewings of the flat",meta:"Friday 14",lock:"agz",body:"Dear tenant, the owner has given us your contact for future viewings.\nThe flat on Via Belzoni will be available for short-term lets from January. Listing posted today, Friday 14 November."}],
  map:[
   {id:"g1",g:"Timeline",title:"Treviso, my parents' home",sub:"Fri 18:00 - Sun 18:00",body:""}],
  cal:[
   {id:"c1",g:"Weekend",title:"Fri-Sun · Treviso at my parents'",sub:"",body:""},
   {id:"c2",g:"Saturday",title:"Boiler technician (Rizzo)",sub:"",body:""}],
  note:[
   {id:"n1",title:"List",body:"Buy a new lock?\nAsk Rizzo for the technician's name"},
   {id:"n2",title:"For Dad",lock:"note",body:"Dad, it wasn't Tobia, and it wasn't Lorenzo.\nOn Friday Rizzo asks me if we're away, and the same day he puts the flat up for short-term lets.\nThe boiler technician never came.\nMy laptop is being sold by his son.\nI want a lawyer, not a fight."}],
  tel:[
   {id:"t1",title:"Termoidraulica Veneta",sub:"Tue · outgoing, 3 min"}]
 },
 spots:[
  {id:"s1",x:150,y:130,label:"Via Belzoni 18",title:"Via Belzoni 18",sub:"Third floor",body:"Reinforced door, no signs of forced entry. The keys: four students, one \"borrowed\" set and the landlord."},
  {id:"s2",x:276,y:150,label:"Termoidraulica Veneta",title:"Termoidraulica Veneta",sub:"Boilers · ★ 4.4",body:"Review from a technician, Saturday: \"We had a job on Via Belzoni cancelled on Friday evening: the owner said it wasn't needed any more.\""},
  {id:"s3",x:200,y:200,label:"Usato Arcella",title:"Usato Arcella",sub:"Second-hand trading · ★ 3.1",body:"Review: \"The owner's son sells nearly-new laptops at strangely low prices.\""}],
 photos:[
  {id:"p1",t:"sett",title:"The four of us",sc:"cas"},
  {id:"p2",t:"ott",title:"My laptop",sc:"lap"},
  {id:"p3",t:"Sun 19:00",title:"The door",sc:"por"},
  {id:"p4",t:"Sat",title:"From Chiara",sc:"sic"},
  {id:"p5",t:"Tue",title:"From Tobia",sc:"bon"},
  {id:"h1",t:"Mon",title:"Listing",sc:"ann",lock:"album"}],
 pins:{album:"0350",agz:"1803",note:"1435"},
 events:[{id:"a",q:3,kind:"sms",from:"Mr Rizzo",text:"Giada, the carabinieri say you suspect someone. I'd look at that Tobia, who never paid. Let me know."},
         {id:"b",q:7,kind:"call",from:"Termoidraulica Veneta",lines:["\"Hello, did you call me about the boiler on Via Belzoni?\"","\"No, we didn't come on Saturday. Mr Rizzo cancelled on Friday evening, he said it wasn't needed any more.\"","\"If you want I'll put it back in the diary, eh.\""]}],
 qs:[
  {t:"Palermo",q:"Where was Lorenzo, the one with the \"borrowed\" set, over the weekend?",any:["palermo"],show:"In Palermo, with Chiara",hint:"His girlfriend sent the proof.",news:"With the keys in his rucksack. One false trail falls away."},
  {t:"limone",q:"What sticker is on Giada's laptop?",any:["limon|lemon"],show:"A lemon",hint:"Her father knows too.",news:"Recognisable in a listing."},
  {t:"350",q:"How much are they selling it for in the listing?",a:["350","350 euro|350 euros","350 €","trecentocinquanta|three hundred and fifty"],show:"350 €",hint:"Someone searched for it online.",news:"Seller: ricky_pd, Arcella area."},
  {t:"genitori",q:"Tobia paid three months' rent on Monday. With what money?",any:["genitor|parent","madre|mother","mamma|mum|mom","bonific|transfer"],show:"With a transfer from his mother",hint:"Tobia wanted to show it.",news:"The other false trail falls away."},
  {t:"Rizzo",q:"Who is connected to the seller ricky_pd? The surname.",any:["rizzo","ermanno"],show:"Ermanno Rizzo",hint:"Profiles have mutual friends.",news:"The same surname as someone who has keys to the flat. Now you've recovered a deleted message.",unlock:"riz"},
  {t:"landlord",q:"Who is Ermanno Rizzo to Giada?",any:["padron|landlord","propriet|owner"],show:"The landlord",hint:"He writes to her about the boiler.",news:"\"All done, thanks Ricky.\" Sent to Giada by mistake, on Saturday at 15:02."},
  {t:"caldaia",q:"What excuse did Rizzo use to ask whether the flat would be empty?",any:["caldai|boiler","tecnic|technician","idraul|plumber"],show:"A boiler technician",hint:"A message on Friday morning.",news:"\"He'll let himself in with my keys.\""},
  {t:"no",q:"Did the boiler technician really come?",a:["no","nessuno|nobody","non e venuto|he didn't","mai|never","non è venuto|didn't come"],show:"No: Rizzo cancelled him on Friday evening",hint:"People who repair boilers leave reviews too.",news:"On Saturday someone else got into the flat, with the owner's keys."},
  {t:"short-term lets",q:"What does Rizzo want to do with the flat from January?",any:["affitt|let|rent","brev|short","turist|tourist|holiday"],show:"Put it up for short-term lets",hint:"An agency wrote to Giada, under lock and key.",news:"Listing posted on Friday the 14th, the day before the burglary. And on Monday: \"I won't be renewing your contract\"."},
  {t:"avvocato",q:"In the protected note, what does Giada ask her father for?",any:["avvocat|lawyer"],show:"A lawyer, not a fight",hint:"Giada wrote to her father.",news:""},
  {t:"r",q:"Who emptied the flat?",o:[["l","Lorenzo, with the borrowed set"],["t","Tobia, for the rent"],["r","The landlord, with his son, to get rid of the students"],["s","Sara"],["x","Random burglars, through a door left open"]],a:"r",show:"The landlord, Ermanno Rizzo",hint:"Who knew the flat was empty, who has keys, who's selling?",news:""}],
 win:{title:"The flat was emptied by the landlord, Ermanno Rizzo.",
  steps:["Lorenzo was in Palermo with the keys in his rucksack. Tobia paid the rent with a transfer from his mother.","On Friday Rizzo asked Giada if they were all away \"for the boiler technician\". Then he cancelled the technician.","That same Friday he put the flat up for short-term lets from January. On Monday he announced he wouldn't renew the contract.","The laptop with the lemon is being sold by ricky_pd, his son Riccardo. On Saturday at 15:02 Rizzo wrote to Giada by mistake: \"All done, thanks Ricky\"."],
  end:"Giada's father goes to the police with the lawyer, the 15:02 message and the agency's email. At Usato Arcella they find the two laptops and the console. In the end the Via Belzoni contract is renewed by a judge. Tobia, to celebrate, pays the rent a week early."}
});
})();
