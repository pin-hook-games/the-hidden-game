(function(){
/* Intrighi 13: Il vice (Borgoverde, comune inventato). Soluzione: il vicesindaco Carini.
   Ricatta la sindaca Laura Bindi con una vecchia foto che solo lui aveva visto, per farle ritirare la revoca della concessione alla cava di un suo cliente. */
const SC={
 giu:()=>LIB.group(5,"The council executive on inauguration day","#33658a"),
 pao:()=>LIB.two("#8fb3c9","#7a3b5a","#1f3a66","With Paolo, twenty years together"),
 cav:()=>LIB.obj("#d9c7a8","⛰️","The Monte Bruno quarry, the collapsed face"),
 ric:()=>LIB.shot("Unknown number",["Lalla, withdraw the quarry resolution","or everyone sees the 2004 photo."]),
 tab:()=>LIB.doc("Tabaccheria Centrale","#55606b",["Via Garibaldi 12, Borgoverde","Pay-as-you-go SIM activated","Monday 10 November, 13:05","Paid in cash"]),
 stu:()=>LIB.doc("Studio Carini · clients","#a02822",["Cave Lete srl","Consultancy since 2021","Annual fee: €24,000","Firm's address: Via Garibaldi 14"])
};
const MAP=LIB.prov([[180,120,"#33658a","municipio",9,-12],[164,104,"#d43d55","via Garibaldi",-60,-6],[40,40,"#56666e","Monte Bruno quarry",9,14]]);

LIB.add(73,["The deputy","Paolo wants to know who's blackmailing his wife, Mayor Bindi","Borgoverde"],{
 map:MAP,scenes:SC,owner:"Laura Bindi",time:"07:30",date:"Thu 20 Nov",homeDate:"Thursday 20 November",
 appIds:"msg tel mail gal map cal note drive",
 late:"Laura has to go into the council meeting and decide whether to withdraw the resolution. She's asking for her phone.",
 brief:"Paolo has brought you the phone of his wife, Laura Bindi, 49, mayor of Borgoverde. Since Monday an unknown number has been blackmailing her: unless she withdraws the revocation of a quarry licence, they'll spread an old photo. Today at 9 the council votes.",
 quote:"\"Laura told me everything last night, in tears. The photo is twenty years old, a party, nothing serious, but in an election campaign they'd crucify her. She suspects her ex, who's reappeared right now. I don't know. I only know very few people have seen that photo.\"",
 chats:[
  {id:"ric",name:"Unknown number",sub:"",m:[
   ["Mon 13:40",0,"Lalla, withdraw the quarry resolution, or everyone sees the 2004 photo."],
   ["Tue 21:00",0,"Thursday at the council. You have until 9."],
   ["Wed 07:00",1,"Who are you?"],
   ["Wed 07:30",0,"Someone who knows you well, Lalla."]]},
  {id:"car",name:"Carini",sub:"Deputy mayor",m:[
   ["Wed 19:00",1,"Gianni, I'm being blackmailed over the quarry resolution. I don't know what to do."],
   ["Wed 19:20",0,"Laura, I've known you since university. For the sake of peace I'd give in: the quarry can be revoked in a year's time too, your reputation can't."],
   ["",2,"1 message deleted on Wednesday."],
   ["Wed 19:25",0,"Withdraw it and forget about it, Lalla. Trust me.","lal"]]},
  {id:"marco",name:"Marco Ruiu",sub:"Ex-partner",m:[
   ["Sun",0,"Laura, I saw you've become mayor, congratulations. I'm writing from Berlin. No ulterior motive, I swear."],
   ["Sun",1,"Thanks, Marco."],
   ["Wed 10:00",0,"You're asking me about that photo? I never had it. You had it, in your album. I've never even seen it printed."]]},
  {id:"sorella",name:"Anna",sub:"Sister",m:[
   ["Wed 22:00",0,"Lalla, the photo from the graduation party? Only you have it. You never showed it to me, you just told me about it. Who's seen it?"],
   ["Wed 22:10",1,"Gianni. I showed it to him myself, years ago, laughing, when we were just friends."]]},
  {id:"geo",name:"Technical office",sub:"",m:[
   ["4 Nov",0,"Mayor, the landslide at the Monte Bruno quarry face confirms it: Cave Lete's licence must be revoked. There are houses two hundred metres away."]]}
 ],
 lists:{
  mail:[
   {id:"m1",title:"Secretariat",sub:"Council meeting agenda",meta:"Monday",body:"Thursday 9 AM: revocation of the Monte Bruno quarry licence held by Cave Lete srl, for safety reasons."},
   {id:"m2",title:"Phone operator",sub:"Response to the complaint",meta:"Wednesday",body:"The number contacting you is a pay-as-you-go SIM activated on Monday 10 November at 13:05 at Tabaccheria Centrale, Via Garibaldi 12, Borgoverde."}],
  map:[
   {id:"g1",g:"Places",title:"Via Garibaldi 12",sub:"Tabaccheria Centrale",body:"On the ground floor of the building next to number 14."},
   {id:"g2",g:"Places",title:"Via Garibaldi 14",sub:"Studio Carini, accountants",body:"The deputy mayor's firm."}],
  cal:[
   {id:"c1",g:"This week",title:"Thu · Town council",sub:"09:00",body:"Quarry revocation."},
   {id:"c2",g:"This week",title:"Mon · Lunch with Gianni",sub:"13:00",body:"Café below his office."}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the year of the blackmail photo.\nNote below: the house number of the tobacconist and of Carini's firm, side by side."},
   {id:"n2",title:"Gianni",lock:"note",body:"I showed Gianni that photo twenty years ago, at university, and we laughed.\nHe's always called me Lalla. Three people do: Mum, Anna and him.\nI don't want it to be him. But everything points to him."}],
  drive:[
   {id:"d1",title:"Council executive declarations of interests",sub:"PDF",meta:"July",body:"Deputy mayor Gianni Carini, accountant.\nClients with dealings with the council: Cave Lete srl (consultancy since 2021).\nNote: he will abstain on resolutions concerning the quarry."}],
  tel:[
   {id:"t1",title:"Carini",sub:"Wed 19:30 · incoming, 14 min"},
   {id:"t2",title:"Anna",sub:"Wed 22:15 · outgoing, 20 min"}]
 },
 photos:[
  {id:"p1",t:"giu",title:"Inauguration",sc:"giu"},
  {id:"p2",t:"ago",title:"With Paolo",sc:"pao"},
  {id:"p3",t:"4 Nov",title:"The landslide",sc:"cav"},
  {id:"p4",t:"Mon 13:41",title:"Screenshot",sc:"ric"},
  {id:"h1",t:"Wed",title:"From the operator",sc:"tab",lock:"album"},
  {id:"h2",t:"Wed 23:00",title:"Found online",sc:"stu",lock:"album"}],
 pins:{note:"1214",album:"2004"},
 events:[{id:"a",q:3,kind:"sms",from:"Unknown number",text:"Lalla, I see you've given your phone to someone. Two hours to go. Don't try anything clever."},
         {id:"b",q:8,kind:"call",from:"Carini",lines:["\"Laura? Ah, Paolo, hi.\"","\"Listen, tell her not to do anything stupid this morning. Withdrawing the resolution isn't a defeat, it's prudence. I'm here for her, I'm telling her as a friend.\"","\"Paolo?\""]}],
 qs:[
  {t:"Cave Lete",q:"Which company would lose its licence with today's resolution?",any:["cave","lete"],show:"Cave Lete srl",hint:"Agenda in Mail.",news:"A quarry that collapsed two hundred metres from people's homes."},
  {t:"2004",q:"What year is the photo she's being blackmailed with from?",a:["2004","del 2004|from 2004"],show:"From 2004",hint:"First blackmail message.",news:"A graduation party twenty years ago."},
  {t:"Lalla",q:"What nickname does the blackmailer call her?",any:["lalla"],show:"\"Lalla\"",hint:"Reread the unknown number's messages.",news:"A name nobody at the town hall uses."},
  {t:"3",q:"How many people call her that, according to Laura?",a:["3","tre|three","in tre|three of them","3 persone|3 people","tre persone|three people"],show:"Three: her mother, her sister and a third",hint:"She writes it in the protected note. The code: the tobacconist's number and Carini's firm's number, side by side.",news:"The third is Gianni Carini, the deputy mayor, a friend since university."},
  {t:"Berlin",q:"Laura suspected her ex, Marco Ruiu. Which city is he writing from?",any:["berlino|berlin|berlino","berlin"],show:"From Berlin",hint:"Sunday's chat.",news:"And he never had the photo, or saw it printed."},
  {t:"Carini",q:"Who did Laura show that photo to, years ago? She tells her sister.",any:["carini","gianni"],show:"Gianni Carini",hint:"Chat with Anna.",news:"\"Laughing, when we were just friends.\" Now that you know, you've recovered the message Carini sent her and then deleted.",unlock:"lal"},
  {t:"Lalla",q:"In the deleted message, what does Carini call her?",any:["lalla"],show:"\"Lalla\"",hint:"Recovered message.",news:"The same nickname as the blackmailer, written six minutes after advising her to give in \"for the sake of peace\"."},
  {t:"Tabaccheria Centrale",q:"Where was the blackmailer's SIM activated?",any:["tabacc|tobacc"],show:"At Tabaccheria Centrale, Via Garibaldi 12",hint:"Operator's response.",news:"Monday 10 November at 13:05."},
  {t:"14",q:"At what number on Via Garibaldi is Carini's firm?",a:["14","al 14|at 14","civico 14|number 14","numero 14|no. 14"],show:"At 14",hint:"Maps.",news:"The building next to the tobacconist."},
  {t:"pranzo",q:"On Monday at 1 PM Laura had an appointment with Carini. What was it?",any:["pranz|lunch"],show:"Lunch, at the café below his office",hint:"Calendar.",news:"The SIM was activated at 13:05, ten metres away."},
  {t:"24000",q:"The Studio Carini client list is in the private album. How much does Cave Lete pay each year?",a:["24000","24.000","24000 euro|24000 euros","24.000 euro|24,000 euros","24.000 €"],show:"24.000 €",hint:"The album code is the year of the photo.",news:"A client since 2021. Carini had declared he would abstain on the quarry."},
  {t:"c",q:"Who's blackmailing the mayor?",o:[["m","Marco Ruiu, the ex"],["c","Gianni Carini, the deputy mayor"],["a","Anna, the sister"],["l","Cave Lete, without intermediaries"],["u","The technical office"]],a:"c",show:"Gianni Carini",hint:"Who knew about the photo, uses that nickname and works for the quarry?",news:""}],
 win:{title:"The blackmailer is Gianni Carini, the deputy mayor.",
  steps:["The blackmail aims to save the licence of Cave Lete, a client of Studio Carini worth €24,000 a year.","Only Carini had seen the 2004 photo, and the nickname \"Lalla\" is used by three people: mother, sister and him.","The SIM was activated at 13:05 on Monday at the tobacconist at number 12, next to Carini's firm at 14, while the two of them were having lunch right below.","On Wednesday evening Carini advised her to give in and wrote \"Lalla\" in a message he later deleted.","Marco Ruiu is in Berlin and never had the photo."],
  end:"Paolo reads his wife's note and closes his eyes. \"Twenty years of Christmas dinners,\" he says. At 9 Laura walks into the council. She puts the quarry revocation to the vote and, before voting, asks the deputy mayor to leave the chamber. He leaves. He doesn't come back."}
});
LIB.tune(73,e=>{
 LIB.drop(e,"note","n1");e.map=LIB.nopins(e.map);
 e.lists.drive.find(x=>x.id==="d1").lock="dic";
 e.pins={album:"2004",dic:"1305",note:"2421"};
 e.locks={album:{hint:"The year of the photo."},dic:{name:"Protected file",hint:"The minute that number was born."},note:{hint:"The thousands a year, then since when they've been paying him."}};
 e.spots=[
  {id:"s1",x:180,y:120,label:"Tabaccheria Centrale",title:"Tabaccheria Centrale",sub:"Via Garibaldi 12 · ★ 4.1",body:"Review: \"They activate a SIM for you in five minutes. You just need ID, though they don't look at it much.\""},
  {id:"s2",x:198,y:108,label:"Studio Carini",title:"Studio Carini · accountant",sub:"Via Garibaldi 14",body:"The deputy mayor sees clients here in the afternoon. The café below the office is his unofficial office."},
  {id:"s3",x:150,y:96,label:"Monte Bruno quarry",title:"Monte Bruno quarry",sub:"Cave Lete srl",body:"In October a landslide on the north face. The first houses are two hundred metres away."}];
 LIB.hints(e,["Thursday's council meeting has an agenda.","The blackmail mentions a year.","The blackmailer uses a pet name.","Laura remembers who saw that photo.","Laura's ex was far away.","A friend named a name.","A recovered message uses that name.","The operator knows where the SIM was born.","Where is it, relative to someone else?","A regular appointment, in the calendar.","The executive's declarations are locked, and a document is hidden.","Who knew about the photo, uses that nickname and works for the quarry?"]);
});
})();
