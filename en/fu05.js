(function(){
/* Furti 5: Il violino (Cremona). Soluzione: il liutaio Ottavio Morandi.
   Durante la manutenzione di luglio ha sostituito il violino della fondazione con una copia. Il suono cambia nelle registrazioni dopo il 22 luglio, la tavola ha una venatura diversa, un annuncio riservato a Lucerna. Falsa pista: il compagno Davide. */
const SC={
 vec:()=>LIB.doc("Soundboard · May","#7a3b5a",["Close-up photo","Dark knot under the right f-hole","Narrow grain","(Agnese's photo)"]),
 nuo:()=>LIB.doc("Soundboard · September","#55606b",["Close-up photo","No knot under the right f-hole","Wide grain","(Agnese's photo)"]),
 aul:()=>LIB.group(4,"Violin class, conservatoire","#33658a"),
 sch:()=>LIB.doc("Maintenance record","#2f6b4f",["Liuteria Morandi","Collected: 8 July","Returned: 22 July","Signed: O. Morandi"]),
 ann:()=>LIB.doc("Private listing · Lucerne","#a02822",["Cremonese violin, early 18th century","Private negotiation","Contact: O.M.","posted 2 September"]),
 con:()=>LIB.obj("#231a2e","🎻","Saturday's concert")
};
const MAP=LIB.city("Cremona",[[40,52,"Torrazzo"],[132,132,"Conservatoire"],[276,132,"Po"],[40,232,"Via Platina"],[300,40,"Park"],[200,200,"Station"]],
 [[170,130,"#d43d55","concert hall",9,-10],[60,226,"#33658a","Liuteria Morandi",9,-8]]);

LIB.add(45,["The violin","The foundation wants to know where the violin entrusted to Agnese is","Cremona"],{
 map:MAP,scenes:SC,owner:"Agnese Corti",time:"12:00",date:"Wed 19 Nov",homeDate:"Wednesday 19 November",
 appIds:"msg tel mail gal map cal note web",extraApps:[["rec","Recorder","mic","#e2574c,#a02822"]],
 late:"Agnese has to go to a lesson. She's taking her phone back for the metronome.",
 brief:"For two years the Arcieri Foundation has entrusted Agnese Corti, 22, a conservatoire student, with a master violin from the early 18th century. On Saturday evening, after a concert, there was still an instrument in the case. The assessor Gualtieri, called in for the valuation, said it isn't the original. The foundation has given you Agnese's phone.",
 quote:"\"The girl swears she never let it out of her sight. The assessor says the one in the case is worth two thousand euros. Someone went into the dressing room on Saturday, and her classmate Davide was the last one in the room. Find the violin.\"",
 chats:[
  {id:"ott",name:"Maestro Morandi",sub:"Luthier",m:[
   ["8 Jul",0,"Agnese, bring it in. Soundboard to check and a new soundpost. Two weeks."],
   ["22 Jul",0,"Ready. It sounds even better than before, you'll see."],
   ["",2,"1 message deleted."],
   ["Sat 23:00",0,"Agnese, if the assessor asks questions, tell him I had to clean the soundboard. Wood changes colour, it happens.","ott"]]},
  {id:"dav",name:"Davide",sub:"Classmate",m:[
   ["Sat",0,"Agnese, they asked me if I was in the dressing room. I left with you at 10, I helped you with the case."],
   ["Sat",1,"I know, Davide. I was the one holding the violin."]]},
  {id:"mae",name:"Prof. Sala",sub:"Teacher",m:[
   ["set",0,"Agnese, since this summer your violin has had a more muffled sound. Did you change the strings?"],
   ["set",1,"No, Professor. Just the maintenance in July."]]},
  {id:"fon",name:"Arcieri Foundation",sub:"",m:[
   ["Sun",0,"Agnese, the assessor Gualtieri says the instrument in the case is a modern copy. We need everything you have: photos, recordings, dates."]]}
 ],
 lists:{
  rec:[
   {id:"r1",g:"Recordings",title:"Bach, Partita 2",sub:"maggio",body:"Note: \"open sound, the E string really sings\"."},
   {id:"r2",g:"Recordings",title:"Bach, Partita 2",sub:"agosto",body:"Note: \"more muffled sound. The heat's fault?\""},
   {id:"r3",g:"Recordings",title:"Saturday concert",sub:"sabato",body:"Note: \"it feels like a different violin, for months now\"."}],
  web:[
   {id:"w1",g:"History",title:"Private instrument listings, Lucerne",sub:"searched Sunday",body:"\"Cremonese violin, early 18th century. Private negotiation. Contact: O.M.\" Posted on 2 September."}],
  mail:[
   {id:"m1",title:"Assessor Gualtieri",sub:"Valuation result",meta:"domenica",body:"The instrument examined is a well-made modern copy, value approximately €2,000. For the file I'm noting the name of the trusted luthier and of the hall where the concerts are held."}],
  map:[
   {id:"g1",g:"Saved places",title:"Liuteria Morandi",sub:"Via Platina",body:""}],
  cal:[
   {id:"c1",g:"July",title:"8 Jul · Violin to Morandi",sub:"",body:""},
   {id:"c2",g:"July",title:"22 Jul · Collect violin",sub:"",body:""}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: day and month of the return, four digits.\nNote below: day and month of the Lucerne listing, four digits."},
   {id:"n2",title:"I wasn't wrong",lock:"note",body:"The violin I've been playing since July isn't mine. The knot under the right f-hole is gone.\nI thought I was the one playing worse.\nThe Maestro wrote to me the night of the concert, before the assessor talked to me. How did he know he'd look at the soundboard?"}],
  tel:[
   {id:"t1",title:"Maestro Morandi",sub:"Sat 23:02 · incoming, 1 min"}]
 },
 photos:[
  {id:"p1",t:"maggio",title:"The soundboard",sc:"vec"},
  {id:"p2",t:"lezione",title:"Class",sc:"aul"},
  {id:"p3",t:"Sat",title:"Concert",sc:"con"},
  {id:"p4",t:"8 Jul",title:"Record",sc:"sch"},
  {id:"h1",t:"settembre",title:"The soundboard",sc:"nuo",lock:"album"},
  {id:"h2",t:"Sun",title:"Lucerne",sc:"ann",lock:"album"}],
 pins:{note:"0209",album:"2207"},
 events:[{id:"a",q:3,kind:"sms",from:"Maestro Morandi",text:"Agnese dear, I'm devastated. If you like I'll lend you an instrument for your lessons, until it's sorted out."},
         {id:"b",q:7,kind:"call",from:"Gualtieri",lines:["\"I'm the assessor. Miss, just one question: was there a camera in the dressing room?\"","\"No? Good. I'll note that down.\"","\"It's not needed for your file, but it interests me.\""]}],
 qs:[
  {t:"2000",q:"According to the assessor, how much is the instrument found in the case worth?",a:["2000","2.000","duemila|two thousand","2000 euro|2000 euros","2.000 euro|2,000 euros","2.000 €"],show:"About €2,000: a modern copy",hint:"Assessor's email.",news:"The real violin is worth much more."},
  {t:"22",q:"What time did Davide leave with Agnese on Saturday?",a:["22","alle 22|at 22","22:00","le 22|10 pm"],show:"At 10 PM, together",hint:"Chat with Davide.",news:"The violin was always in Agnese's hands."},
  {t:"agosto",q:"From which recording does Agnese's sound change? Tell me the month.",any:["agost|august"],show:"From August",hint:"Recorder.",news:"In May \"open sound\", in August \"more muffled\". Her teacher noticed too."},
  {t:"manutenzione",q:"What happened to the violin between May and August?",any:["manutenz|maintenance|service","liutai|luthier","morandi"],show:"The maintenance at the luthier's",hint:"Calendar and chat with the teacher.",news:"At Maestro Morandi's, in July."},
  {t:"22 July",q:"When did he return it to her? Day and month.",all:["22","lug|jul"],show:"On 22 July",hint:"Maintenance record.",news:"The album code: inside there's the photo of the soundboard from September."},
  {t:"nodo",q:"What's missing from the soundboard in the September photo?",any:["nodo|knot"],show:"The dark knot under the right f-hole",hint:"Compare the May photo with the September one.",news:"It's not the same wood. Now you've recovered the message the Maestro sent on the night of the concert.",unlock:"ott"},
  {t:"ripulire",q:"What does the Maestro tell her to say to the assessor about the soundboard?",any:["pulit|clean","ripulir|cleaned","colore|colour|color"],show:"That he'd had to clean it",hint:"Recovered message.",news:"At 11 PM on Saturday. Before anyone had talked to her about the soundboard."},
  {t:"Lucerne",q:"In which city was the private listing for the violin posted?",any:["lucerna|lucerne|luzern|lucerna"],show:"Lucerne",hint:"Browser.",news:"Contact: O.M. On 2 September."},
  {t:"Davide",q:"The false trail: who was the last one in the room?",any:["davide"],show:"Davide",hint:"Brief and chat.",news:"But the violin had already been a copy since July."},
  {t:"o",q:"Who took the violin?",o:[["d","Davide, in the dressing room"],["o","Maestro Morandi, during the maintenance"],["a","Agnese, to sell it"],["f","The foundation, for the insurance"],["g","The assessor"]],a:"o",show:"Maestro Morandi",hint:"When did the sound change, and who had the violin in those days?",news:""}],
 win:{title:"The violin was swapped by Maestro Morandi, in July.",
  steps:["The case held a modern copy worth €2,000.","From the August recording the sound changes. The violin had been at the luthier's from 8 to 22 July.","In the September photo the knot under the right f-hole is gone: it's a different soundboard.","On the night of the concert Morandi suggested Agnese mention a \"cleaning\".","On 2 September a private listing in Lucerne offered an early-18th-century Cremonese violin. Contact: O.M."],
  end:"The foundation sends the listing to the Swiss police. The violin is found in a safe deposit box in Lucerne, still without a buyer. Agnese takes it back in December and plays the Partita from May. The E string sings again."}
});
LIB.tune(45,e=>{
 LIB.drop(e,"note","n1");e.map=LIB.nopins(e.map);
 e.chats.find(c=>c.id==="fon").m.push(["Sun",0,"Remember it's the 1720 Arcieri violin: the foundation has only one star, and that's it."]);
 e.lists.rec.push({id:"r4",g:"Recordings",title:"Workshop, 8 July",sub:"Recorded by mistake · protected",lock:"mae",body:"Agnese had left the recorder on inside the case.\nThe Maestro's voice, on the phone: \"The copy is ready, I'll swap it tomorrow. The Lucerne client is paying three hundred and eighty, but I want the case by 30 August.\""});
 e.pins={album:"2207",mae:"1720",note:"0238"};
 e.locks={album:{hint:"The day they gave it back to me, and it wasn't the same any more."},mae:{name:"Protected recording",hint:"The year my violin was born."},note:{hint:"The day of the listing, then the first two digits of a figure said on the phone."}};
 e.spots=[
  {id:"s1",x:60,y:226,label:"Liuteria Morandi",title:"Liuteria Morandi",sub:"Luthier · ★ 4.9",body:"Review: \"A master. He gives you back an instrument that sounds like a different one.\""},
  {id:"s2",x:170,y:130,label:"Concert hall",title:"Concert hall",sub:"Dressing rooms downstairs",body:"No cameras in the dressing rooms. Agnese's case stayed there for twenty minutes, while she greeted the audience."},
  {id:"s3",x:300,y:150,label:"Arte Sicura",title:"Arte Sicura · transport",sub:"Instrument transport to Switzerland",body:"Review: \"At the end of August they collected a violin from Via Platina. Perfect packing, delivered to Lucerne in a day.\""}];
 e.qs.splice(e.qs.length-1,0,{t:"380000",q:"In the 8 July recording, how much is the Lucerne client paying?",a:["380000","380.000","380 mila|380 thousand","trecentoottantamila|three hundred and eighty thousand","380000 euro|380000 euros","380.000 euro|380,000 euros","380.000 €","380"],show:"380.000 €",hint:"",news:"The copy was ready before the violin even entered the workshop."});
 LIB.hints(e,["An expert put a price in writing.","The classmate has an alibi: he was with her.","Listen to how it sounded, month after month.","In summer, someone had the violin in their hands.","There's a record with two dates.","Two close-up photos, months apart.","Someone wrote to her at night, then thought better of it.","Agnese searched for something on Sunday.","Who was the last one in the room?","A recording made by mistake, locked with the violin's age.","When did the sound change, and who had the violin?"]);
});
})();
