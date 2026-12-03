(function(){
/* Furti 6: Nonna Ada (Genova). Soluzione: Franco Pastorino, compagno di Rosa, la donna delle pulizie.
   Ada parla in vivavoce; Rosa pulisce il martedì e il giovedì 9-12 e lascia il telefono in chiamata con casa. I dettagli della truffa (Panda gialla, Giulia) Matteo li aveva detti solo alla nonna giovedì alle 10:30. Falsa pista: il prestito chiesto da Matteo. */
const SC={
 non:()=>LIB.two("#9cc7d6","#7a3b5a","#55606b","With Grandma Ada, Boccadasse"),
 pan:()=>LIB.car("#e6c84a","The yellow Panda, after the bump"),
 reg:()=>LIB.doc("Grandma's calls · Mum's screenshot","#33658a",["Thu 10:30 · Matteo · 12 min","Thu 10:44 · Rosa (home) · 0 min","Tue 9:15 · Matteo · 5 min","Tue 9:25 · Rosa (home) · 0 min"]),
 oro:()=>LIB.doc("Compro Oro Savona · online shop window","#a02822",["Swallow brooch, gold and enamel","Bead necklace","Wedding ring engraved \"A. e G. 1961\"","New this week"]),
 spi:()=>LIB.obj("#f0d9a0","🕊️","Grandma's swallow brooch"),
 ros:()=>LIB.two("#c9b79c","#7a3b5a","#2f6b4f","Rosa and Franco at Grandma's birthday")
};
const MAP=LIB.city("Genova",[[40,52,"Centre"],[132,132,"Foce"],[276,132,"Boccadasse"],[40,232,"Port"],[300,40,"Righi"],[200,200,"Corso Italia"]],
 [[300,150,"#d43d55","Ada's home",9,-10],[60,120,"#33658a","Rosa's home",9,-8]],[["M0 214Q200 176 400 226",60]]);

LIB.add(46,["Grandma Ada","A fake grandson took Grandma Ada's jewellery. The carabinieri suspect the real grandson","Genova"],{
 map:MAP,scenes:SC,owner:"Matteo Repetto",time:"18:00",date:"Wed 19 Nov",homeDate:"Wednesday 19 November",
 appIds:"msg tel mail gal map cal note web",
 late:"Matteo has been summoned to the carabinieri station for a second statement. The phone goes with him.",
 brief:"On Saturday, a phone call: \"Grandma, it's Matteo, I crashed into someone with the yellow Panda, Giulia's hurt, we need a lawyer.\" An hour later a \"colleague of the lawyer\" collected all the jewellery from Ada, 83. The caller knew things that Matteo, 24, had only told his grandmother. That's why the carabinieri suspect him. His mother has given you his phone.",
 quote:"\"My son would never do something like that to his grandmother. But those details, the yellow Panda, the girl's name, only he and she knew them. And the week before he'd asked her for a loan. Tell me how it's possible.\"",
 chats:[
  {id:"mam",name:"Mum",sub:"",m:[
   ["Sun",0,"Matteo, I'm sending you the screenshot of Grandma's calls. Look: after every call from you there's a call from \"Rosa home\", ten minutes later, lasting zero seconds."],
   ["Sun",1,"Rosa calls Grandma? But Rosa sees her twice a week."]]},
  {id:"non",name:"Grandma Ada",sub:"",m:[
   ["Thu 10:42",0,"Matteo dear, what a fright about the Panda! Luckily Giulia wasn't hurt. I heard you clearly on speaker, while Rosa was cleaning the windows."],
   ["Mon",0,"I'll gladly lend you the money, it's 500 euros, not 5,000."]]},
  {id:"giu",name:"Giulia",sub:"",m:[
   ["Thu",0,"Did you tell anyone about the bump? Not your mother, right? I don't want her to worry."],
   ["Thu",1,"Only Grandma, on the phone."]]},
  {id:"ros",name:"Rosa",sub:"Grandma's cleaner",m:[
   ["Mon",0,"Matteo, I never call your grandma from home. At home only Franco uses the landline, my partner."],
   ["Mon",0,"On Tuesdays and Thursdays when I'm at your grandma's he always calls me, to find out what time I'll finish. I keep my mobile on in my pocket.","ros"]]},
  {id:"cc",name:"Carabinieri",sub:"",m:[
   ["Sun",0,"Mr Repetto, please come to the station to clarify the loan you asked your grandmother for."]]}
 ],
 lists:{
  web:[
   {id:"w1",g:"History",title:"Compro Oro Savona · new arrivals",sub:"searched Tuesday",body:"Online shop window: swallow brooch in gold and enamel, bead necklace, wedding ring engraved \"A. e G. 1961\".\nPosted Monday."},
   {id:"w2",g:"History",title:"Franco Pastorino",sub:"Phone directory",body:"Via Gianelli, same house as Rosa. Landline: the same as \"Rosa home\"."}],
  mail:[
   {id:"m1",title:"Mum",sub:"List of Grandma's jewellery",meta:"domenica",body:"Swallow brooch, gold bead necklace, Grandpa's wedding ring engraved \"A. e G. 1961\", two rings."}],
  map:[
   {id:"g1",g:"Saturday timeline",title:"University, Albaro",sub:"9:00 - 13:00",body:"During the call to Grandma, Matteo was in class."}],
  cal:[
   {id:"c1",g:"Saturday",title:"Law exam",sub:"9:00",body:"Room 3, Albaro."}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the time of my Thursday call to Grandma, four digits.\nNote below: the last two digits of the ring's engraving and the first two, reversed: 61 and 19."},
   {id:"n2",title:"For the carabinieri",lock:"note",body:"On Saturday at 10 I was in room 3 at the exam, with 40 witnesses.\nI only told Grandma about the yellow Panda and Giulia, on Thursday at 10:30, on speaker, while Rosa was there.\nTen minutes later, from Rosa's home, someone calls Grandma. Franco uses that phone.\nGrandpa's ring is in a shop window in Savona."}],
  tel:[
   {id:"t1",title:"Grandma Ada",sub:"Thu 10:30 · outgoing, 12 min"},
   {id:"t2",title:"Mum",sub:"Sun · incoming, 30 min"}]
 },
 photos:[
  {id:"p1",t:"estate",title:"With Grandma",sc:"non"},
  {id:"p2",t:"Thu",title:"The Panda",sc:"pan"},
  {id:"p3",t:"marzo",title:"Birthday",sc:"ros"},
  {id:"p4",t:"2020",title:"The brooch",sc:"spi"},
  {id:"h1",t:"Sun",title:"From Mum",sc:"reg",lock:"album"},
  {id:"h2",t:"Tue",title:"Savona",sc:"oro",lock:"album"}],
 pins:{note:"6119",album:"1030"},
 events:[{id:"a",q:3,kind:"call",from:"Grandma Ada",lines:["\"Matteo? Ah, it's not you. Are you the friend who's helping him?\"","\"Tell him I'm not angry. I know it wasn't him. He always calls me 'Granny dear', the one on the phone just said 'Grandma'.\"","\"And tell him to eat.\""]},
         {id:"b",q:8,kind:"sms",from:"Rosa",text:"Matteo, Franco went to Savona on Monday, he says for work. I'm scared of what I'm thinking. Don't tell anyone yet, please."}],
 qs:[
  {t:"yellow Panda",q:"What car did the fake grandson mention?",any:["panda"],show:"The yellow Panda",hint:"Brief and Gallery.",news:"A true detail: Matteo really had bumped into someone."},
  {t:"Giulia",q:"And what's the name of the girl he mentioned?",any:["giulia"],show:"Giulia",hint:"Chat.",news:"Giulia didn't want anyone to know. Matteo had only told his grandmother."},
  {t:"10:30",q:"At what time did Matteo tell his grandmother everything, on Thursday?",all:["1030"],show:"At 10:30",hint:"Phone.",news:"She was on speaker, and Rosa was cleaning the windows."},
  {t:"esame",q:"Where was Matteo on Saturday morning, during the scammer's call?",any:["esam|exam","aula|room|class","univers","lezion|lecture","albaro"],show:"At an exam at the university",hint:"Calendar and Maps.",news:"With forty witnesses."},
  {t:"500",q:"The loan Matteo asked for the week before: how much?",a:["500","500 euro|500 euros","500 €","cinquecento|five hundred"],show:"500 €",hint:"Chat with Grandma.",news:"The carabinieri's false trail. Not 5,000."},
  {t:"Rosa home",q:"In Mum's screenshot: who calls Grandma ten minutes after every call from Matteo?",any:["rosa"],show:"\"Rosa (home)\", zero-second calls",hint:"The album code is the time of the Thursday call.",news:"But Rosa says she never calls from home. Now you've recovered her second message.",unlock:"ros"},
  {t:"Franco",q:"Who uses the landline at Rosa's home?",any:["franco","pastorino","compagn|partner"],show:"Franco, her partner",hint:"Chat with Rosa and Browser.",news:"And on Tuesdays and Thursdays he calls Rosa while she's at Grandma's, and she keeps her mobile on in her pocket."},
  {t:"Savona",q:"In which city did the jewellery turn up?",any:["savona"],show:"In Savona, at a gold buyer's",hint:"Browser and private album.",news:"Posted on Monday, the day Franco went to Savona."},
  {t:"1961",q:"What year is engraved on Grandpa's wedding ring?",a:["1961","61"],show:"1961, \"A. e G.\"",hint:"Mum's email or the online shop window.",news:"Unmistakable."},
  {t:"f",q:"Who organised the scam?",o:[["m","Matteo"],["r","Rosa"],["f","Franco, Rosa's partner, who was listening to the calls"],["g","Giulia"],["c","The gold buyer"]],a:"f",show:"Franco, Rosa's partner",hint:"Who could hear Thursday's call and who calls from Rosa's landline?",news:""}],
 win:{title:"The scam was organised by Franco, Rosa's partner.",
  steps:["The yellow Panda and Giulia: Matteo had only told his grandmother, on Thursday at 10:30, on speaker.","Rosa was there cleaning. Franco always called her at those times, and she kept her phone on in her pocket.","Ten minutes after every call from Matteo, a call to Grandma went out from the landline at Rosa's home: Franco was checking she was in.","On Saturday Matteo was at an exam. The loan he asked for was €500.","The ring \"A. e G. 1961\" is in a shop window in Savona, where Franco was on Monday."],
  end:"The carabinieri recover the jewellery from the Savona gold buyer. Rosa turns up at the station on her own, before they call her. On Sunday Grandma Ada invites Matteo and Giulia to lunch, and pins the swallow brooch to her cardigan."}
});
LIB.tune(46,e=>{
 LIB.drop(e,"note","n1");e.map=LIB.nopins(e.map);
 e.lists.mail[0].body+="\nRosa comes on Tuesdays and Thursdays, from 9 to 12.";
 e.lists.mail.push({id:"m2",title:"Compro Oro Savona",sub:"Reply to Mum",meta:"Tuesday",lock:"oro",body:"Dear madam, we've checked: the pieces were brought in on Monday by a gentleman with valid ID. Franco Pastorino, Via Gianelli 44, Genova.\nWe're keeping them aside for the carabinieri."});
 e.pins={album:"1030",oro:"0912",note:"6144"};
 e.locks={album:{hint:"When I told her everything, on Thursday."},oro:{name:"Protected mail",hint:"The hours when Grandma is never alone, from start to finish."},note:{hint:"A year on the gold, then a number on the door of whoever sold it."}};
 e.spots=[
  {id:"s1",x:300,y:150,label:"Grandma Ada's home",title:"Grandma Ada's home",sub:"Boccadasse",body:"Review from the café downstairs: \"The lady on the third floor talks on speakerphone so loudly we can hear her from the tables.\""},
  {id:"s2",x:60,y:120,label:"Via Gianelli",title:"Via Gianelli",sub:"Where Rosa and Franco live",body:"A street of low houses. Landline in the hallway."},
  {id:"s3",x:360,y:40,label:"Savona →",title:"Compro Oro Savona",sub:"45 km · gold buyer",body:"Review: \"They pay immediately and in cash. They don't ask too many questions.\""}];
 e.qs.splice(e.qs.length-1,0,{t:"Gianelli",q:"In which street does the person who sold the jewellery to the gold buyer live?",any:["gianell"],show:"Via Gianelli 44, Rosa and Franco's home",hint:"",news:"The gold buyer is keeping them aside for the carabinieri."});
 LIB.hints(e,["The scammer knew about a car.","…and a girl.","A long phone call on Thursday.","On Saturday morning Matteo was in front of forty people.","Grandma replied to him, about the money.","Mum looked at Grandma's calls.","In that house it's not her who uses the landline.","Someone searched for the jewellery online.","Grandpa had something engraved.","The gold buyer replied, but the reply is locked.","Who could hear that phone call, and who calls from that number?"]);
});
})();
