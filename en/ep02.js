(function(){
/* Tradimenti 2: Il martedì (Torino). Soluzione: tradisce, con Enrico Bassi, il maestro del coro, che «la riaccompagna a casa» dopo le prove.
   Falsa pista: il collega Luca Marchetti, che le manda vocali insistenti e a cui lei risponde di smetterla.
   Il «convegno a Genova» del 22-23 è un fine settimana a Camogli, dove il maestro ha un concerto.
   Codici: album = 21 ottobre = 2110; mail dell'albergo = anniversario 9 maggio = 0905; nota = 22 (giorno della partenza) + 14 (anno del matrimonio) = 2214. */
const SC={
 coro:()=>LIB.group(6,"San Salvario Choir, dress rehearsal","#7a3b5a"),
 noi:()=>LIB.two("#9cc7d6","#7a3b5a","#33658a","With Pietro, ten years ago"),
 luca:()=>LIB.shot("Luca Marchetti",["I look at you across the table","and I don't hear a word"]),
 ded:()=>LIB.doc("\"Letters to a Love\" · dedication","#a02822",["\"To S., who sings only for me.","Since 21 October, every Tuesday.\"","E.","(his conductor's handwriting)"]),
 cam:()=>LIB.obj("#9cc7d6","🌊","Camogli, the photo from the hotel website")
};
const MAP=LIB.city("Torino",[[40,52,"Vanchiglia"],[132,132,"Centre"],[276,132,"Lingotto"],[40,232,"Valentino"],[300,40,"Crocetta"],[200,200,"San Salvario"]],[]);

LIB.add(2,["Tuesday nights","Pietro wants to know where his wife goes on Tuesday nights","Torino"],{
 map:MAP,scenes:SC,owner:"Sara Ferraris",time:"07:40",date:"Fri 14 Nov",homeDate:"Friday 14 November",
 appIds:"msg tel mail web gal map cal note bank drive",
 late:"Sara has woken up and is looking for her phone. Pietro has to put it back on the nightstand.",
 brief:"Pietro Gallo has brought you the phone of his wife, Sara Ferraris, 41, a bookkeeper at an architecture firm in Torino. On Tuesday nights she goes to choir rehearsal and comes home later and later. For 22 and 23 November she has announced a \"conference in Genova\".",
 quote:"\"There's a colleague, Luca, who sends her voice messages at all hours. On Tuesdays she gets home at half eleven and says rehearsals run late. And I've never heard of an accountants' conference in Genova on a Saturday. If it's Luca, I want to know.\"",
 locks:{
  album:{hint:"The day and month (DDMM) of our first Tuesday."},
  far:{name:"Protected mail",hint:"Our anniversary: day and month (DDMM)."},
  note:{hint:"The day we leave, then the last two digits of the year I got married."}},
 chats:[
  {id:"pie",name:"Pietro",sub:"Husband",m:[
   ["Tue 23:00",1,"Rehearsal ran late, the conductor kept us till late. On my way."],
   ["mer",1,"On the 22nd and 23rd I'm at the conference in Genova, did I tell you?"]]},
  {id:"luca",name:"Luca Marchetti",sub:"Colleague",m:[
   ["mer",0,"(voice) \"Endless meeting. I look at you across the table and I don't hear a word.\""],
   ["mer",1,"Luca, stop it. I'm married and I'm not interested. I've told you already."],
   ["gio",0,"Sorry. I won't do it again."]]},
  {id:"enr",name:"Maestro Enrico",sub:"San Salvario Choir",m:[
   ["21 Oct 22:20",0,"I'll drive you home, it's raining."],
   ["Tue 22:18",0,"Waiting for you in the car. Usual route."],
   ["",2,"2 messages deleted."],
   ["Tue 23:12",0,"On Saturday in Camogli I'll sing only for you. The room has a sea view, like you wanted.","enr"],
   ["Tue 23:13",1,"I told Pietro about Genova. I can't keep lying, but I can't stop either.","enr"]]},
  {id:"rita",name:"Rita",sub:"Colleague",m:[
   ["gio",0,"Sara, what's this conference in Genova? Nobody at the office knows anything about it, and we're closed on Saturday."]]},
  {id:"coro",name:"San Salvario Choir",sub:"Group",m:[
   ["Tue 21:00",0,"Maestro: Rehearsal 9 to 10:15 PM, be on time."],
   ["mer",0,"Maestro: On Saturday the 22nd I have a concert in Camogli, I'll skip next Tuesday's rehearsal."]]}
 ],
 lists:{
  mail:[
   {id:"m1",title:"Hotel Il Faro Verde",sub:"Booking",meta:"12 November",lock:"far",body:"Double room with sea view, 2 adults.\nArrival Saturday 22 November, departure Sunday 23.\nCamogli. Booked in the name of Bassi Enrico, deposit paid with Sara Ferraris's card."},
   {id:"m2",title:"Studio Arca",sub:"November calendar",meta:"",body:"Saturday 22 and Sunday 23: office closed. No trips or conferences scheduled."}],
  web:[
   {id:"w1",g:"History",title:"camogli what to see in two days",sub:"Wed 21:22"},
   {id:"w2",g:"History",title:"how to tell if it's love or just an escape",sub:"Thu 23:31"}],
  map:[
   {id:"g1",g:"Tuesday 11",title:"Choir rehearsal room, San Salvario",sub:"20:55 - 22:17",body:""},
   {id:"g2",g:"Tuesday 11",title:"Crocetta, an apartment building",sub:"22:30 - 23:15",body:"The same address, every Tuesday since late October."},
   {id:"g3",g:"Tuesday 11",title:"Home, San Salvario",sub:"23:21",body:""}],
  bank:[
   {id:"b1",g:"November",title:"Hotel Il Faro Verde, deposit",sub:"12 Nov · − €90.00"},
   {id:"b2",g:"November",title:"Libreria del Po",sub:"8 Nov · − €24.00"}],
  cal:[
   {id:"c1",g:"Every Tuesday",title:"Choir",sub:"21:00",body:""},
   {id:"c2",g:"November",title:"Sat 22 - Sun 23 · Genova conference",sub:"",body:"Note: \"E.\""},
   {id:"c3",g:"May",title:"9 May · Anniversary",sub:"",body:"Married to Pietro, since 2014."}],
  drive:[
   {id:"d1",g:"Choir",title:"Choir contact list",sub:"",body:"Maestro Enrico Bassi, lives in Crocetta, Via Sacchi. Drives home anyone who lives along his way."}],
  note:[
   {id:"n1",title:"To do",body:"Bathroom drain\nKeys for Pietro"},
   {id:"n2",title:"Draft",lock:"note",body:"Tuesday is the only evening I feel light.\nNobody would suspect him: he's sixty, he conducts the parish choir, everyone calls him \"maestro\".\nPietro thinks it's Luca. I let him think it.\nAfter Camogli I have to decide."}],
  tel:[
   {id:"t1",title:"Maestro Enrico",sub:"Tue 22:17 · incoming, 1 min"}]
 },
 spots:[
  {id:"s1",x:200,y:212,label:"Rehearsal room",title:"San Salvario Choir · rehearsal room",sub:"Parish",body:"Rehearsals on Tuesdays 9 to 10:15 PM. Review: \"The maestro is very strict, but then he drives everyone home.\""},
  {id:"s2",x:300,y:52,label:"Crocetta",title:"Via Sacchi, Crocetta",sub:"",body:"An elegant building. On the second floor, a plaque: \"M° E. Bassi\"."},
  {id:"s3",x:276,y:150,label:"Studio Arca",title:"Studio Arca",sub:"Lingotto",body:"Closed Saturday 22 and Sunday 23."},
  {id:"s4",x:40,y:66,label:"Vanchiglia",title:"Luca Marchetti's home",sub:"Vanchiglia",body:"Sara's phone has never been there."}],
 photos:[
  {id:"p1",t:"ott",title:"The choir",sc:"coro"},
  {id:"p2",t:"2015",title:"With Pietro",sc:"noi"},
  {id:"p3",t:"mer",title:"From Luca",sc:"luca"},
  {id:"h1",t:"8 nov",title:"The dedication",sc:"ded",lock:"album"},
  {id:"h2",t:"12 nov",title:"Camogli",sc:"cam",lock:"album"}],
 pins:{album:"2110",far:"0905",note:"2214"},
 events:[{id:"a",q:3,kind:"sms",from:"Luca Marchetti",text:"Sara, sorry again about the voice message. I get it, I won't text you after hours anymore."},
         {id:"b",q:8,kind:"call",from:"Maestro Enrico",lines:["\"Sara? Calling early, sorry. On Saturday I'm leaving at nine, I'll pick you up in front of the Valentino.\"","\"...Hello? Who's this?\"","He hung up."]}],
 qs:[
  {t:"coro",q:"Where does Sara say she goes on Tuesday nights?",any:["coro|choir","prov|rehears"],show:"To choir rehearsal",hint:"It's in the calendar.",news:"And she really goes: the phone reaches the rehearsal room at 20:55."},
  {t:"22:15",q:"What time does rehearsal end?",all:["2215"],show:"At 22:15",hint:"The maestro is punctual and puts it in writing.",news:"But Sara gets home at 23:21."},
  {t:"Crocetta",q:"Where does she go after rehearsal?",any:["crocett","sacchi"],show:"To Crocetta, every Tuesday since late October",hint:"The phone remembers where it stops.",news:"From 22:30 to 23:15."},
  {t:"Luca",q:"Pietro suspects the colleague who sends her voice messages. What's his name?",any:["luca","marchetti"],show:"Luca Marchetti",hint:"Pietro mentioned him.",news:"He lives in Vanchiglia. Sara's phone has never been there."},
  {t:"smettila",q:"What did Sara reply to Luca?",any:["smett|stop","sposat|married","interess|interest"],show:"\"Stop it, I'm married and I'm not interested\"",hint:"Read her reply.",news:"Luca is a rejected admirer. False lead."},
  {t:"Enrico Bassi",q:"Who lives in Crocetta?",any:["enrico","bassi","maestr|maestro|conductor"],show:"Enrico Bassi, the choir conductor",hint:"The choir has a contact list.",news:"The one who \"drives home\" anyone living along his way. You've now recovered two deleted messages.",unlock:"enr"},
  {t:"the rehearsal",q:"What did Sara tell Pietro at 23:00 on Tuesday?",any:["prov|rehears","allung|late","tard|ran"],show:"That rehearsal had run late",hint:"A message to her husband.",news:"Rehearsal had ended at 22:15."},
  {t:"Camogli",q:"Where is she really going on 22 and 23 November?",any:["camogl"],show:"To Camogli",hint:"A hotel wrote, the email is locked.",news:"Double room with sea view, in the maestro's name, deposit paid by Sara."},
  {t:"no",q:"Does the conference in Genova exist?",a:["no","non esiste|doesn't exist","nessuno|there isn't one","nessun convegno|no conference"],show:"No: the office is closed",hint:"The office has a calendar, and a colleague got suspicious.",news:"That Saturday the maestro has a concert in Camogli."},
  {t:"21 October",q:"Which Tuesday did it all start? Day and month.",all:["21","ott|oct"],show:"Since 21 October",hint:"\"I'll drive you home, it's raining.\"",news:"\"Since 21 October, every Tuesday,\" he writes in a book dedication."},
  {t:"e",q:"Who is the lover?",o:[["l","Luca Marchetti, the colleague"],["e","Enrico Bassi, the choir conductor"],["r","Rita, the colleague"],["p","Nobody"]],a:"e",show:"The choir conductor",hint:"Where does she go after rehearsal, and who drives her home?",news:""},
  {t:"t",q:"The verdict for Pietro.",o:[["t","Cheating"],["n","Not cheating"],["a","Hiding something else"]],a:"t",show:"Cheating",hint:"There's another person.",news:""}],
 win:{title:"Sara is cheating on Pietro. With the choir conductor.",
  steps:["On Tuesdays Sara really goes to rehearsal, which ends at 22:15.","From 22:30 to 23:15 she's in Crocetta, at the home of maestro Enrico Bassi, who \"drives her home\". She tells Pietro rehearsal ran late.","Her colleague Luca sends her voice messages, but she turned him down.","The \"conference in Genova\" doesn't exist: on the 22nd and 23rd she's in Camogli, where the maestro has a concert, in a sea-view room.","It all began on 21 October: \"I'll drive you home, it's raining.\""],
  end:"Pietro puts the phone back on the nightstand and goes to the kitchen to make coffee. When Sara gets up, he only asks: \"Does the maestro sing well, in Camogli?\" Sara sits down. For the first time in weeks, the following Tuesday she doesn't go to rehearsal."}
});
})();
