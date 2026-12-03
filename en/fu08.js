(function(){
/* Furti 8: La Vespa del '63 (Roma). Soluzione: Franco Lanza, il vecchio amico del padre, che la Vespa l'aveva restaurata con lui.
   Il 9 novembre è passato «a salutarla» in cortile con la sua chiave del portone e ha fatto le foto dell'annuncio. Ha venduto la Vespa a un collezionista con una delega falsa firmata «Giorgo»: lo stesso errore del biglietto d'auguri del 1998.
   False piste: il meccanico Sandro (a Napoli) e il fratello Paolo (voleva la sua metà, ma il 14 era a Bari).
   Codici: album = 9 novembre = 0911; copia delega = 1998; nota = 09 (prezzo in migliaia) + 27 (civico di Lanza, nella delega) = 0927. */
const SC={
 ves:()=>LIB.obj("#9cc7d6","🛵","Dad's Vespa, 1963"),
 pap:()=>LIB.two("#f0d9a0","#55606b","#7a3b5a","Dad and Franco with the restored Vespa, 1990"),
 ann:()=>LIB.doc("Listing · screenshot","#a02822",["1963 Vespa 150, original","Price: €9,000","Photo: courtyard with bougainvillea","Posted and removed within 1 day"]),
 cor:()=>LIB.obj("#e2a0c0","🌺","The courtyard bougainvillea"),
 bia:()=>LIB.doc("Birthday card · 1998","#7a3b5a",["To little Giorgo","for his 7th birthday","a Vespa ride, promised","Uncle Franco"]),
 fra:()=>LIB.two("#e2a0c0","#55606b","#9cc7d6","9 November: Franco \"says goodbye\" to the Vespa in the courtyard"),
 bon:()=>LIB.doc("Collector's receipt","#2f6b4f",["From: G. Venturi","To: F. Lanza","9.000,00 €","reference: Vespa 150"])
};
const MAP=LIB.city("Roma",[[40,52,"Prati"],[132,132,"Trastevere"],[276,132,"San Lorenzo"],[40,232,"Testaccio"],[300,40,"Villa Ada"],[200,200,"Tevere"]],[]);

LIB.add(48,["The '63 Vespa","Giorgio wants to find his father's Vespa, which vanished from the courtyard","Roma"],{
 map:MAP,scenes:SC,owner:"Giorgio Ricci",time:"19:00",date:"Thu 20 Nov",homeDate:"Thursday 20 November",
 appIds:"msg tel mail gal map cal note web",
 late:"Giorgio is going to dinner at his mother's and is taking his phone back.",
 brief:"From the courtyard of the building in Trastevere where Giorgio Ricci, 34, lives, his father's 1963 Vespa 150 has disappeared. His father died in the spring. Giorgio suspects the local mechanic, who had offered him 3,000 euros. His mother, quietly, suspects his brother Paolo. Giorgio has given you his phone.",
 quote:"\"Sandro asked me for it three times. Paolo has wanted his half of everything since Dad's been gone. I don't know which of the two hurts more. The Vespa isn't for sale: find it.\"",
 locks:{
  album:{hint:"The day someone came to say goodbye to it."},
  agz:{name:"Copy of the authorisation",hint:"The year someone was already getting my name wrong."},
  note:{hint:"How much they were asking, in thousands, then a house number."}},
 chats:[
  {id:"fam",name:"Ricci family",sub:"Group",m:[
   ["mag",0,"Paolo: We keep the Vespa half each, like everything else. It's mine too."],
   ["mag",1,"I'm keeping it in the courtyard, but it belongs to both of us. It's not for sale."],
   ["ott",0,"Paolo: I need money, you know that. Half the Vespa is four, five thousand euros."],
   ["ott",0,"Mum: Paolo, nothing of Dad's is being sold."]]},
  {id:"fra",name:"Franco",sub:"Dad's friend",m:[
   ["9 Nov",0,"Giorgio dear, can I come by the courtyard to say hello to the Vespa? Your father and I restored it, piece by piece, in '90."],
   ["9 Nov",1,"Of course Franco. Do you still have the key to the main door?"],
   ["9 Nov",0,"The one your father gave me. I've never taken it off my keyring."],
   ["Sun",0,"How painful, Giorgio. Who could do such a thing?"],
   ["",2,"1 message deleted."],
   ["Sun 23:40",0,"Your father promised it to me, you know. \"When I'm gone, the Vespa goes to Franco.\" It was as much mine as yours.","fra"]]},
  {id:"san",name:"Sandro",sub:"Mechanic",m:[
   ["sett",0,"Giorgio, for the Vespa I'll give you 3,000, cash. Think about it."],
   ["Sun",0,"I heard. On the 15th I was in Napoli at my parents', ask anyone. I'll tell you something: a '63 150 showed up on a listings site on Wednesday. Removed the same evening."]]},
  {id:"pao",name:"Paolo",sub:"Brother",m:[
   ["Sun",0,"Oh no, what a shame. Did you report it?"],
   ["Sun",1,"Yes. You don't know anything about it, do you?"],
   ["Sun",0,"Giorgio, I want my half, it's true. But out in the open. On Friday the 14th I was in Bari for work, I'll send you the train ticket if you like."]]},
  {id:"pra",name:"Vehicle registration agency",sub:"",m:[
   ["Mon",0,"Mr Ricci, the change of ownership of the Vespa was done on Friday the 14th with an authorisation from you. The signature is \"Giorgo\", without the i. We've emailed you a copy of the authorisation."]]}
 ],
 lists:{
  web:[
   {id:"w1",g:"History",title:"Vespa 150 1963 · listing removed",sub:"Wednesday 12",body:"Price €9,000. Photo: the Vespa in front of a purple bougainvillea, on chequered tiles. Removed at 10 PM."},
   {id:"w2",g:"History",title:"G. Venturi collector",sub:"Vintage Vespa Club",body:"Giulio Venturi, Vespa collector, Bologna."}],
  mail:[
   {id:"m1",title:"Carabinieri",sub:"Theft report",meta:"sabato",body:"Report of 15 November: 1963 Vespa 150, disappeared from the courtyard."},
   {id:"m2",title:"Vehicle registration agency",sub:"Copy of the authorisation",meta:"Monday",lock:"agz",body:"I, the undersigned Giorgo Ricci, authorise Mr Franco Lanza, Via dei Genovesi 27, Roma, to sell the vehicle 1963 Vespa 150.\nSignature: Giorgo Ricci."}],
  map:[
   {id:"g1",g:"Places",title:"Courtyard, Via della Lungara",sub:"Home",body:""}],
  cal:[
   {id:"c1",g:"November",title:"Fri 14 · Work in Firenze",sub:"all day",body:""},
   {id:"c2",g:"November",title:"Sun 9 · Franco drops by the courtyard",sub:"16:00",body:""}],
  note:[
   {id:"n1",title:"To do",body:"Ask Mum who still has keys to the main door"},
   {id:"n2",title:"I'm not telling Mum",lock:"note",body:"It wasn't Paolo. It wasn't Sandro.\nIt was Franco, who used to hold me on the Vespa when I was seven.\nHe was already calling me \"Giorgo\".\nI don't want the money back. I want Dad's Vespa. And then, maybe, I want Franco to take it for one last ride, with me on the back."}],
  tel:[
   {id:"t1",title:"Vehicle registration agency",sub:"Mon · incoming, 6 min"}]
 },
 spots:[
  {id:"s1",x:150,y:150,label:"The courtyard",title:"Courtyard on Via della Lungara",sub:"Main door with an old key",body:"A key nobody has changed in thirty years. There are lots of copies around: family friends, neighbours, old tenants."},
  {id:"s2",x:270,y:120,label:"Sandro's workshop",title:"Sandro's workshop",sub:"Motorbikes and scooters · ★ 4.2",body:"Review: \"Sandro makes you an offer for anything on two wheels. But then he doesn't push.\""},
  {id:"s3",x:70,y:70,label:"Lanza Vintage Vespas",title:"Lanza · Vintage Vespas",sub:"Restoration · closed, retired",body:"Review: \"Mr Franco restored half of Roma. He always said the most beautiful Vespa he did with a friend, in '90.\""}],
 photos:[
  {id:"p1",t:"mag",title:"The Vespa",sc:"ves"},
  {id:"p2",t:"1990",title:"Dad and Franco",sc:"pap"},
  {id:"p3",t:"giugno",title:"The courtyard",sc:"cor"},
  {id:"p4",t:"Sun",title:"From Sandro",sc:"ann"},
  {id:"p5",t:"1998",title:"Card",sc:"bia"},
  {id:"h1",t:"9 Nov",title:"Franco in the courtyard",sc:"fra",lock:"album"},
  {id:"h2",t:"Tue",title:"From the collector",sc:"bon",lock:"album"}],
 pins:{album:"0911",agz:"1998",note:"0927"},
 events:[{id:"a",q:3,kind:"sms",from:"Mum",text:"Giorgio, I've asked around about who still has keys to the main door. Your father gave them to everyone. To Franco too, of course."},
         {id:"b",q:9,kind:"call",from:"Giulio Venturi",lines:["\"Good evening, I'm Venturi, from Bologna. I bought a '63 Vespa from an elderly gentleman, very distinguished.\"","\"The agency called me about the authorisation. I paid in good faith, nine thousand euros.\"","\"If the Vespa is your father's, I'll bring it back myself. I don't want something stolen in my garage.\""]}],
 qs:[
  {t:"3000",q:"How much had the mechanic Sandro offered?",a:["3000","3.000","tremila|three thousand","3000 euro|3000 euros","3.000 euro|3,000 euros","3.000 €"],show:"3.000 €",hint:"The mechanic had been persistent.",news:"Giorgio's theory."},
  {t:"Napoli",q:"Where was Sandro on the 15th?",any:["napoli"],show:"In Napoli, at his parents'",hint:"He defended himself.",news:"And he points you to a listing."},
  {t:"9000",q:"Price in the Vespa listing?",a:["9000","9.000","novemila|nine thousand","9000 euro|9000 euros","9.000 euro|9,000 euros","9.000 €"],show:"9.000 €",hint:"Someone searched for the listing online.",news:"Removed the same evening."},
  {t:"bouganville",q:"What plant can be seen behind the Vespa in the listing photos?",any:["bougan|bougain","buganv|bouganv"],show:"A purple bougainvillea",hint:"Compare with the photos of home.",news:"And the chequered tiles. The photos were taken in Giorgio's courtyard, by someone who got in."},
  {t:"Franco",q:"Who came into the courtyard a few days earlier, \"to say goodbye to it\"?",any:["franco","lanza","amico|friend"],show:"Franco, Dad's friend, on 9 November",hint:"An old friend asked permission.",news:"With his key to the main door, never taken off his keyring."},
  {t:"14 November",q:"When was the change of ownership done? Day and month.",all:["14","nov"],show:"Friday 14 November",hint:"Someone who handles ownership transfers wrote.",news:"With an authorisation in Giorgio's name."},
  {t:"Firenze",q:"Where was Giorgio that day?",any:["firenz|firenze|florence"],show:"In Firenze, for work",hint:"Giorgio had an appointment noted down.",news:"He can't have signed anything."},
  {t:"Bari",q:"And Paolo, his brother, where was he on the 14th?",any:["bari"],show:"In Bari, for work",hint:"Paolo defended himself.",news:"He wants his half, but \"out in the open\"."},
  {t:"Giorgo",q:"How is the name written in the authorisation signature?",any:["giorgo"],show:"\"Giorgo\", without the i",hint:"The agency noticed straight away.",news:"A mistake someone was already making many years ago."},
  {t:"1998",q:"In what year was someone already writing \"Giorgo\"?",a:["1998","nel 1998|in 1998","98"],show:"In 1998, on \"Uncle Franco\"'s birthday card",hint:"An old paper photo.",news:"The card for Giorgio's seventh birthday. Signed Uncle Franco."},
  {t:"Franco Lanza",q:"Who is the authorised person in the copy of the authorisation?",all:["lanza"],show:"Franco Lanza, Via dei Genovesi 27",hint:"The agency sent a copy, under lock and key.",news:"Now you've recovered the message Franco sent on Sunday evening and then deleted.",unlock:"fra"},
  {t:"Venturi",q:"Who bought the Vespa?",any:["venturi","giulio","collezion|collector"],show:"Giulio Venturi, a collector from Bologna",hint:"Whoever buys pays, and whoever pays leaves a receipt.",news:"He paid €9,000 to F. Lanza, in good faith."},
  {t:"f",q:"Who took the Vespa?",o:[["s","Sandro, the mechanic"],["p","Paolo, the brother"],["f","Franco, Dad's friend, with a forged authorisation"],["v","Venturi, the collector"],["m","The mother"]],a:"f",show:"Franco, Dad's friend",hint:"Who came into the courtyard, and who used to write \"Giorgo\"?",news:""}],
 win:{title:"The Vespa was sold by Franco, Dad's friend.",
  steps:["Sandro was in Napoli on the 15th, Paolo in Bari on the 14th.","The photos for the €9,000 listing were taken in the courtyard: on 9 November Franco had come in \"to say goodbye to the Vespa\", with his old key.","The authorisation is signed \"Giorgo\", like \"Uncle Franco\"'s 1998 birthday card.","In the authorisation the authorised person is Franco Lanza. The collector Venturi paid him €9,000.","Franco was convinced Giorgio's father had promised it to him."],
  end:"Venturi brings the Vespa back from Bologna on a trailer. Giorgio doesn't report Franco. One Sunday in December he goes to pick him up outside his home and tosses him the helmet: \"You drive. I'll sit on the back, like when I was seven.\""}
});
})();
