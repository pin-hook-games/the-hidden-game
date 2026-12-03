(function(){
/* Omicidi 1: L'ultimo vocale (Genova). Soluzione: Ernesto Traverso, il restauratore che aveva fatto la perizia.
   I tre cassettoni falsi li aveva fabbricati lui per il socio Bruno. Quando Aldo gli ha detto che il giorno dopo avrebbe portato la perizia all'assicurazione, «dicendo tutto», Traverso è passato in negozio alle 19:40.
   False piste: il socio Bruno (truffatore, ma al Bar Rosa fino alle 19:25 e poi in treno per Savona), il nipote Luca, la cliente Costa.
   Codici: album = 1930; cartella verde = 3 cassettoni + 30 settembre = 0330; nota = 15 (anno in cui sono stati fatti, 2015) + 40 (minuti della visita) = 1540. */
const SC={
 neg:()=>LIB.obj("#c9b79c","🪑","The shop, October window"),
 mar:()=>LIB.two("#9cc7d6","#7a3b5a","#55606b","With Marina, my daughter"),
 cas:()=>LIB.doc("Arrived 30 September","#33658a",["Three veneered chests of drawers","\"18th-century Genoese\"","consigned by B. Ferrando","insured for €240,000"]),
 per:()=>LIB.doc("Traverso appraisal · draft","#a02822",["Chests: modern copies","artificially aged wood","invoice from 2015","real value: €6,000"]),
 lab:()=>LIB.doc("Traverso Workshop · 2015 invoice","#55606b",["Three period-style chests","\"antique\" veneer","client: B. F.","(found by Aldo in a binder)"]),
 bar:()=>LIB.obj("#e9dfd0","☕","Bar Rosa, Tuesday")
};
const MAP=LIB.city("Genova",[[40,52,"Castelletto"],[132,132,"Caruggi"],[276,132,"Brignole"],[40,232,"Old port"],[300,40,"Righi"],[200,200,"Via del Campo"]],[],[["M0 214Q200 176 400 226",60]]);

LIB.add(21,["The last voice message","Marina doesn't believe her father Aldo fell","Genova"],{
 map:MAP,scenes:SC,owner:"Aldo Parodi",time:"11:00",date:"Thu 13 Nov",homeDate:"Thursday 13 November",
 appIds:"msg tel mail gal map cal note bank drive",
 late:"The police came back to ask for Aldo's phone. Marina had to hand it over.",
 brief:"On Tuesday evening Aldo Parodi, 67, an antiques dealer in the caruggi alleys of Genova, fell from the ladder in his shop. For the police it's an accident. His daughter Marina disagrees: at 19:31 her father had sent her a strange voice message. She has brought you his phone.",
 quote:"\"Dad told me: \"tomorrow I'll tell everything, look in the green folder\". Then nothing. His partner, Bruno, is someone I've never trusted, and that evening Dad was supposed to see him. But I don't want to accuse anyone without proof.\"",
 locks:{
  album:{hint:"The time of that evening's appointment."},
  ver:{name:"Green folder",hint:"How many arrived, then the day they came in."},
  note:{hint:"The last two digits of the year they were really made, then the minutes when my phone stopped."}},
 chats:[
  {id:"marina",name:"Marina",sub:"Daughter",m:[
   ["Tue 19:31",0,"(voice message) \"Marina, tomorrow I'm going to the insurance company and I'm telling them everything. If anything happens, look in the green folder.\""],
   ["Tue 21:00",1,"Dad? Answer."]]},
  {id:"bruno",name:"B.",sub:"Partner",m:[
   ["Tue 18:00",0,"Aldo, half seven at the bar. Let's talk man to man."],
   ["Tue 19:20",0,"If you go to the insurers you'll ruin us both. Sleep on it."],
   ["Wed 9:00",0,"Aldo? Answer."]]},
  {id:"trav",name:"E. Traverso",sub:"Restorer",m:[
   ["10 Nov",0,"Aldo, the appraisal is ready. But before you take it around let's talk, these are delicate matters."],
   ["Tue 19:35",1,"Ernesto, tomorrow I'm going to Galli and I'm also bringing the 2015 invoice from your workshop. I'm sorry, but I'm telling everything."],
   ["",2,"1 message deleted by E. Traverso."],
   ["Tue 19:36",0,"I'm coming to the shop, wait for me. We'll talk in person, five minutes.","tra"]]},
  {id:"luca",name:"Luca",sub:"Nephew",m:[
   ["Mon",0,"Uncle, will you at least pay me back for the train? Tomorrow I'm going to Savona for the interview."]]},
  {id:"costa",name:"Mrs Costa",sub:"Client",m:[
   ["Mon",0,"The mirror is ruined! I want my 400 euros back or I'll leave you a terrible review, Mr Parodi."]]}
 ],
 lists:{
  mail:[
   {id:"m1",title:"Ligure Assicura",sub:"Warehouse policy",meta:"ottobre",body:"Insured value of the warehouse increased by €160,000 in October, at the request of partner Ferrando."},
   {id:"m2",title:"Dr Galli, Ligure Assicura",sub:"Appointment",meta:"Monday",body:"Dear Mr Parodi, I'll expect you on Wednesday at 9 for the report you mentioned."},
   {id:"m3",title:"Trenitalia",sub:"Bruno Ferrando's ticket",meta:"Tuesday",body:"(forwarded by Bruno, Wednesday: \"so you can see I had nothing to do with it\")\nGenova Brignole - Savona, Tuesday, departing 19:38."}],
  map:[
   {id:"g1",g:"Tuesday",title:"Shop, caruggi",sub:"From 9:00",body:"No movement recorded afterwards."},
   {id:"g2",g:"Tuesday",title:"Steps and movement",sub:"Last movement 19:44",body:"Then still until morning."}],
  bank:[
   {id:"b1",g:"November",title:"E. Traverso, appraisal",sub:"10 Nov · − €150.00"},
   {id:"b2",g:"March",title:"Parodi Luca, loan",sub:"14 Mar · − €3,000.00"}],
  cal:[
   {id:"c1",g:"Tuesday",title:"B. at the bar",sub:"19:30",body:"Shutter down."},
   {id:"c2",g:"Wednesday",title:"Insurance",sub:"9:00",body:"Bring the appraisal. Tell everything."}],
  drive:[
   {id:"d1",g:"Green folder",title:"Chests of drawers",sub:"Documents",lock:"ver",body:"Arrival on 30 September: three chests of drawers consigned by B. Ferrando.\nIn a binder in the warehouse: invoice from the Traverso Workshop, 2015, \"three period-style chests, antique veneer\", client \"B. F.\"."}],
  note:[
   {id:"n1",title:"Shopping",body:"Bread, coffee, wood glue"},
   {id:"n2",title:"For Marina",lock:"note",body:"The chests aren't just Bruno's doing. Ernesto made them, in 2015, in his workshop. Then he appraised them for me as copies himself, to cover his back.\nIf tomorrow I take the invoice to Galli, Ernesto will never work in Liguria again.\nTonight he's coming by the shop. I don't know why, but I'm more afraid of him than of Bruno."}],
  tel:[
   {id:"t1",title:"E. Traverso",sub:"Tue 19:37 · incoming, 1 min"}]
 },
 spots:[
  {id:"s1",x:140,y:120,label:"Antichità Parodi",title:"Antichità Parodi & Ferrando",sub:"Caruggi · ★ 4.7",body:"A wooden ladder up to the mezzanine. Only one door onto the alley."},
  {id:"s2",x:170,y:150,label:"Bar Rosa",title:"Bar Rosa",sub:"★ 4,3",body:"Review: \"The barmaid closes the till and sends everyone away at 19:25. Like clockwork.\""},
  {id:"s3",x:270,y:140,label:"Brignole",title:"Brignole Station",sub:"",body:"Regional train to Savona at 19:38: from Bar Rosa it's ten minutes at a brisk walk."},
  {id:"s4",x:200,y:210,label:"Traverso Workshop",title:"Traverso Workshop",sub:"Antique furniture restoration · ★ 4.8",body:"Five minutes from Aldo's shop. Review: \"A wizard. His \"antique\" furniture looks real.\""}],
 photos:[
  {id:"p1",t:"ott",title:"The shop",sc:"neg"},
  {id:"p2",t:"estate",title:"With Marina",sc:"Tue"},
  {id:"p3",t:"Tue 19:25",title:"From Bar Rosa",sc:"bar"},
  {id:"p4",t:"30 Sep",title:"Arrived",sc:"cas"},
  {id:"h1",t:"10 Nov",title:"Appraisal",sc:"per",lock:"album"},
  {id:"h2",t:"Mon",title:"In the binder",sc:"lab",lock:"album"}],
 pins:{album:"1930",ver:"0330",note:"1544"},
 events:[{id:"a",q:3,kind:"sms",from:"Bruno",text:"Marina, I know you suspect me. I'm a crook, it's true, but on Tuesday at 19:38 I was on the train to Savona. I sent you the ticket."},
         {id:"b",q:8,kind:"call",from:"E. Traverso",lines:["\"Marina? It's Ernesto, your father's restorer. My condolences.\"","\"That appraisal, if you find it... it's a draft, it's worthless. Give it to me, I'll sort it out.\"","\"...This isn't Marina? Wrong number.\""]}],
 qs:[
  {t:"19:30",q:"Aldo had an appointment that evening. At what time?",all:["1930"],show:"At 19:30, \"B. at the bar\"",hint:"An initial in the diary.",news:"B. is Bruno Ferrando, his partner."},
  {t:"19:25",q:"What time does Bar Rosa close and send everyone away?",all:["1925"],show:"At 19:25",hint:"Someone knows the barmaid's habits.",news:"Bruno says he waited for him there, then went to the station."},
  {t:"19:38",q:"What time did Bruno's train to Savona leave?",all:["1938"],show:"At 19:38",hint:"Bruno forwarded some proof.",news:"At 19:44 Aldo's phone stops. Bruno was on the train."},
  {t:"copie",q:"What are the three chests of drawers really?",any:["copi|cop","fals|fake|forg"],show:"Modern copies",hint:"An expert wrote a draft, hidden away.",news:"Insured for €240,000, worth 6,000."},
  {t:"Galli",q:"Who did Aldo want to \"tell everything\" to, the next day?",any:["galli","assicuraz|insur"],show:"Dr Galli, from the insurance company",hint:"An email and an appointment.",news:"Wednesday at 9."},
  {t:"Traverso",q:"Who did the appraisal?",any:["traverso","ernesto","restaurat|restor"],show:"Ernesto Traverso, the restorer",hint:"The bank remembers who was paid.",news:"€150. At 19:35 Aldo writes to him that he'll bring an invoice too. Now you've recovered the message Traverso deleted.",unlock:"tra"},
  {t:"at the shop",q:"What does Traverso reply at 19:36?",any:["negoz|shop","arriv|coming","aspett|wait"],show:"\"I'm coming to the shop, wait for me\"",hint:"The recovered message.",news:"The workshop is five minutes away. At 19:44 Aldo's phone stops."},
  {t:"2015",q:"What year is the Traverso Workshop invoice in the green folder from?",a:["2015","del 2015|from 2015"],show:"From 2015",hint:"The green folder is locked.",news:"\"Three period-style chests, antique veneer.\" Traverso had made the chests himself."},
  {t:"Savona",q:"The nephew Luca: where was he on Tuesday?",any:["savona","colloq|interview"],show:"In Savona, for an interview",hint:"He'd asked to be reimbursed.",news:"A false trail."},
  {t:"400",q:"How much did the client Mrs Costa want back?",a:["400","400 euro|400 euros","400 €","quattrocento|four hundred"],show:"400 €",hint:"An angry client.",news:"Too little for a murder."},
  {t:"lavoro",q:"In the protected note: what would Traverso have lost if Aldo took the invoice?",any:["lavor|work|job","carrier|career","liguria","mestier|trade|living"],show:"His work, across all of Liguria",hint:"Aldo wrote it to Marina.",news:"\"I'm more afraid of him than of Bruno.\""},
  {t:"t",q:"Who killed Aldo?",o:[["b","Bruno, the partner"],["t","Ernesto Traverso, the restorer"],["l","Luca, the nephew"],["c","Mrs Costa"],["x","Nobody: he fell"]],a:"t",show:"Ernesto Traverso, the restorer",hint:"Who made the fakes, and who came by the shop at 19:40?",news:""}],
 win:{title:"Aldo was killed by Ernesto Traverso, the restorer.",
  steps:["Bruno, the partner, is a fraudster: he insured three copies for €240,000. But at 19:38 he was on the train to Savona.","The appraisal was done by Traverso, who declared them copies. But in the green folder there was an invoice from his workshop, from 2015: he had made the chests himself.","At 19:35 Aldo writes to him that he'll take the invoice to the insurers. At 19:36 Traverso replies: \"I'm coming to the shop\".","At 19:44 Aldo's phone stops for ever."],
  end:"Marina takes the green folder to Dr Galli, on Wednesday at 9, as her father would have done. In Traverso's workshop the police find two more \"18th-century\" chests still waiting to be polished. Bruno is arrested for fraud. Marina reopens the shop in December, with a sign: \"Only real furniture here\"."}
});
})();
