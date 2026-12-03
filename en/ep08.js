(function(){
/* episodio 8: Il compagno di liceo (Bergamo). Soluzione: Tradisce, con l'ex compagna Valentina Rota. Il convegno di Brescia non esiste. */
const SC={
 din:()=>LIB.group(7,"Class 5B twenty years on · 27 September"),
 gym:()=>LIB.obj("#dfe5ea","🏋️","10-session pack with Giada"),
 fam:()=>LIB.two("#8fb3c9","#7a3b5a","#1f3a66","With Silvia, Città Alta"),
 prog:()=>LIB.doc("Sustainable Engineering Conference","#2f6b4f",["Brescia, 22 - 23 novembre","Saturday 9:30 opening","Sunday 12:00 closing","File created on 12 November"]),
 cls:()=>LIB.group(6,"Class 5B · June 2005","#b0764a"),
 lake:()=>LIB.obj("#9cc7d6","🚤","Sent and then deleted: \"Our lake\"")
};
const MAP=LIB.map({name:"Stylised map of Bergamo and Lake Iseo",
 water:[["M330 40Q360 100 340 170Q330 220 350 260",22]],
 parks:[`<ellipse cx="110" cy="60" rx="70" ry="30" fill="#d7e2c9"/>`],
 roads:["M30 150H250","M120 90V240","M190 110V230","M60 200H240","M250 150L320 190"],
 extra:`<path d="M70 70Q110 40 150 70" fill="none" stroke="#b0764a" stroke-width="5"/><rect x="108" y="206" width="26" height="10" rx="2" fill="#7d756b"/>`,
 labels:[[84,58,"Città Alta"],[130,146,"Città Bassa"],[140,224,"Station"],[30,190,"Longuelo"],[200,104,"Redona"],[296,30,"Lake Iseo"],[270,206,"Sarnico"],[356,120,"Lovere"]],
 pins:[[60,170,"#33658a","Home",9,-8],[170,170,"#33658a","Office",9,16],[316,192,"#d43d55","22 - 23 nov",-74,-10]]});

EPISODES[8]={...LIB.apps("msg tel mail web gal map cal note social bank drive"),
 n:8,timer:1800,map:MAP,scenes:SC,owner:"Federico Locatelli",time:"06:50",date:"Thu 20 Nov",homeDate:"Thursday 20 November",
 brief:"Silvia has brought you the phone of her husband Federico, 38, an engineer in Bergamo. He's gone running in the hills and will be back in half an hour.",
 quote:"\"In September there was the twenty-year school reunion dinner. Since then he's been texting an old classmate every day. I read the first few weeks: just school memories, nothing wrong. I felt stupid and stopped reading. But on Saturday he's leaving for a conference, and he's bought a new shirt.\"",
 chats:[
  {id:"silvia",name:"Silvia",sub:"Wife",m:[
   ["Wed 20:10",1,"Saturday and Sunday I've got the conference in Brescia. I'll stay over."],
   ["Wed 20:12",0,"On a Sunday? Who are you going with?"],
   ["Wed 20:15",1,"With Marika, my colleague. Boring stuff."]]},
  {id:"vale",name:"Vale 5B",sub:"",m:[
   ["29 Sep",0,"Do you remember Gotti confiscating your Walkman?"],
   ["29 Sep",1,"She gave it back in June! With the tape still inside."],
   ["8 Oct",0,"I found the photo from the Prague trip."],
   ["8 Oct",1,"Post it in the group, everyone'll laugh."],
   ["",2,"From here on 6 messages deleted."],
   ["20 Oct",0,"Can I tell you something? I've missed you these twenty years.","val"],
   ["20 Oct",1,"Me too. More than I should say.","val"],
   ["3 Nov",1,"Shall we go to the lake on Saturday the 22nd? I'll say at home I have a conference.","val"],
   ["3 Nov",0,"You're crazy. Yes.","val"],
   ["12 Nov",1,"Booked in Sarnico. I've even made a fake programme, just in case.","val"],
   ["Wed 23:40",0,"[photo deleted] Our lake. Three days.","val"]]},
  {id:"gruppo",name:"Class 5B twenty years on",sub:"Group",m:[
   ["28 Sep",0,"Chiara: Thanks everyone! There were 19 of us, a record."],
   ["28 Sep",0,"Chiara: Federico, you still owe me 35 euros for your share."],
   ["28 Sep",1,"I'll bring it, promise."],
   ["30 Sep",0,"Prof. Gotti: Dear all, thank you for the invitation. Latin didn't ruin you, I see."]]},
  {id:"marika",name:"Marika",sub:"",m:[
   ["Tue 10:00",0,"Are we handing in the bridge project on Monday? I'm at my sister's in London this weekend, don't count on me."],
   ["Tue 10:05",1,"Don't worry, it's almost done."]]},
  {id:"giada",name:"Giada",sub:"",m:[
   ["Mon 18:00",0,"Fede, legs tomorrow at 7! You have 4 sessions left of your 10-pack."],
   ["Mon 18:05",1,"I'll be there. I need to be in shape for Saturday."],
   ["Mon 18:06",0,"For the conference? 😂"]]},
  {id:"sonia",name:"Sonia",sub:"",m:[
   ["Sun 12:00",0,"Bro, Christmas at mine or at Mum's? Bring Silvia, I haven't seen her in months."],
   ["Sun 12:10",1,"At yours. I'll let you know."]]}
 ],
 lists:{
  mail:[
   {id:"m1",title:"Albergo La Darsena",sub:"Booking confirmation",meta:"12 November",body:"Double room with lake view, 2 adults.\nArrival Saturday 22, departure Sunday 23 November.\nSarnico, Lake Iseo.\nDeposit paid: €70.00. Balance on arrival: €110.00."},
   {id:"m2",title:"Order of Engineers",sub:"Events calendar",meta:"3 November",body:"November events: Thursday 13 in Bergamo, Thursday 27 in Milano.\nNo events scheduled for the weekend of 22 and 23 November."},
   {id:"m3",title:"Elisa, Albergo La Darsena",sub:"Special request",meta:"13 November",body:"Dear Mr Locatelli, confirming the bottle in the room on arrival and the table for two at 20:30.\nElisa, reception"}],
  map:[
   {id:"g1",g:"Saved places",title:"Albergo La Darsena, Sarnico",sub:"Saved on 12 November",meta:"Saved",body:"46 minutes by car from home."},
   {id:"g2",g:"Recent searches",title:"Brescia, conference centre",sub:"No searches",body:"No searches for Brescia in the history."}],
  bank:[
   {id:"b1",g:"November",title:"Camiceria del Sentierone",sub:"18 Nov · − €69.00"},
   {id:"b2",g:"November",title:"Albergo La Darsena, deposit",sub:"12 Nov · − €70.00"},
   {id:"b3",g:"November",title:"Gym, 10-session pack",sub:"3 Nov · − €250.00"},
   {id:"b4",g:"September",title:"Restaurant, class dinner share",sub:"27 Sep · − €10.00"}],
  cal:[
   {id:"c1",g:"November",title:"Sat 22 - Sun 23 · Brescia conference",sub:"All day",body:"No guests. No link."},
   {id:"c2",g:"November",title:"Mon 24 · Bridge deadline",sub:"09:00",body:"With Marika."},
   {id:"c3",g:"September",title:"Sat 27 · Class 5B dinner",sub:"20:30",body:"Twenty years since graduation."}],
  web:[
   {id:"w1",g:"History",title:"romantic hotel lake iseo",sub:"11 Nov"},
   {id:"w2",g:"History",title:"conference programme template to fill in",sub:"12 Nov"},
   {id:"w3",g:"History",title:"is it cheating if you've known each other twenty years",sub:"4 Nov"}],
  note:[
   {id:"n1",title:"To do",body:"35 euros to Chiara.\nPrivate album: day and month of the class dinner (DDMM).\nThe note below: the day in October when everything changed, then how many of us were at the dinner."},
   {id:"n2",title:"Untitled",lock:"note",body:"I don't know what I'm doing.\nSilvia doesn't deserve this.\nI'm going on Saturday anyway."}],
  social:[
   {id:"s1",g:"Feed",title:"@vale.rota",sub:"Some people come back",meta:"Post · 21 Oct",body:"\"Some people come back when you've stopped waiting for them.\"\nProfile: Valentina Rota, Bergamo. \"Separated, two cats, 5B forever.\""},
   {id:"s2",g:"Feed",title:"@marika.ing",sub:"London here I come",meta:"Post · Tue",body:"\"Weekend in London at my sister's. No bridges for 48 hours.\""},
   {id:"s3",g:"Feed",title:"@chiara.5b",sub:"The dinner photos",meta:"Post · 28 Sep",body:"\"19 of us after twenty years. Gotti tested us on Latin over dessert.\""}],
  drive:[
   {id:"d1",title:"Conference_programme_Brescia.pdf",sub:"PDF",meta:"Created by you",body:"Sustainable Engineering Conference, Brescia, 22 - 23 November.\nFile author: Federico Locatelli.\nCreated on 12 November at 23:10. No logo, no contact details."},
   {id:"d2",title:"Bridge_final_report.docx",sub:"Document",meta:"Shared with Marika",body:"Due Monday 24."}],
  tel:[
   {id:"t1",title:"Vale 5B",sub:"Wed 23:10 · outgoing, 31 min"},
   {id:"t2",title:"Albergo La Darsena",sub:"13 Nov · outgoing, 4 min"},
   {id:"t3",title:"Silvia",sub:"Wed 13:00 · incoming, 1 min"}]
 },
 photos:[
  {id:"p1",t:"27 Sep",title:"The dinner",sc:"din"},
  {id:"p2",t:"Mon",title:"Gym",sc:"gym"},
  {id:"p3",t:"mag",title:"With Silvia",sc:"fam"},
  {id:"p4",t:"12 Nov",title:"Programme",sc:"prog"},
  {id:"h1",t:"8 Oct",title:"From Vale",sc:"cls",lock:"album"},
  {id:"h2",t:"Wed 23:40",title:"Recovered",sc:"lake",lock:"album"}],
 pins:{note:"2019",album:"2709"},
 qs:[
  {t:"27",q:"It all starts with the class dinner. On which day in September did it take place?",all:["27"],show:"Saturday 27 September",hint:"It's in the calendar and the photos.",news:"Twenty years since graduation. Since that evening Federico and an old classmate haven't stopped texting."},
  {t:"19",q:"How many people were at that dinner?",a:["19","diciannove|nineteen","in 19|19 of them"],show:"19",hint:"The organiser writes it in the group.",news:"Chiara organised everything and is still waiting for 35 euros. Prof. Gotti taught Latin. Two names off the list straight away."},
  {t:"Valentina Rota",q:"Who is \"Vale 5B\"? Write first and last name.",all:["valentina","rota"],show:"Valentina Rota",hint:"The full name is on her Snap profile.",news:"Separated, lives in Bergamo. Now that you know who she is, you've recovered the 6 deleted messages: the chat didn't end where Silvia stopped reading.",unlock:"val"},
  {t:"20",q:"Until 8 October they talk about school. On which day in October does the tone change?",a:["20","il 20|the 20th","20 ottobre|20 october","il 20 ottobre|the 20th of october","lunedì 20|monday 20","lunedì 20 ottobre|monday 20 october"],show:"20 October",hint:"Read the recovered messages in date order.",news:"\"I've missed you.\" The next day she posts: \"Some people come back when you've stopped waiting for them.\""},
  {t:"Sarnico",q:"He's the one who suggests the lake. Where has he booked?",any:["sarnico"],show:"In Sarnico, on Lake Iseo",hint:"There's a hotel confirmation.",news:"Albergo La Darsena, double room with lake view, with a bottle in the room on arrival."},
  {t:"180",q:"How much does the room cost in total?",a:["180","180,00","180 euro|180 euros","180€"],show:"180 €",hint:"Add the deposit already paid and the balance on arrival.",news:"Seventy he's already paid. Plus a new €69 shirt."},
  {t:"Brescia",q:"He told Silvia about a conference. Which city is it supposed to be in?",any:["brescia"],show:"In Brescia",hint:"He wrote it to her on Wednesday.",news:"Brescia is on the same side of the lake. A convenient lie: the road is almost the same."},
  {t:"12",q:"The conference programme is in Drive. On which day in November was the file created?",all:["12"],show:"12 November, at 23:10",hint:"Look at the PDF details.",news:"The author of the file is Federico. He wrote it himself, the same day he booked the hotel."},
  {t:"nessuno",q:"How many events does the Order of Engineers have scheduled for the weekend of the 22nd and 23rd? If none, write NONE.",any:["nessun|none|no event","zero"],a:["0"],show:"None",hint:"The Order sends out its calendar by email.",news:"The conference doesn't exist."},
  {t:"London",q:"He said he's going with Marika. Where will Marika really be this weekend?",any:["londra|london"],show:"In London, at her sister's",hint:"She says so, in the chat and on Snap.",news:"Marika is his colleague on the bridge project, and doesn't know she's an alibi."},
  {t:"4",q:"Giada wants him \"in shape\". How many sessions does he have left in his pack?",a:["4","quattro|four","4 lezioni|4 sessions"],show:"Four",hint:"She writes it herself.",news:"Giada is the gym instructor. She laughs about the conference without knowing why."},
  {t:"sorella",q:"And Sonia? Who is she to Federico?",any:["sorella|sister"],show:"His sister",hint:"Look at what she calls him.",news:"Sonia wants Silvia at Christmas. Elisa, meanwhile, works at the hotel reception: she's set up the table for two."},
  {t:"2005",q:"The photo Valentina sent him is in the private album. What year is written on it?",a:["2005"],show:"2005",hint:"The album code is the date of the class dinner, day and month.",news:"Class 5B in June 2005. The album also has the photo she sent and then deleted: \"Our lake\"."},
  {t:"Silvia",q:"In the protected note there's a line about someone who \"doesn't deserve this\". Who?",any:["silvia","moglie|wife"],show:"Silvia",hint:"The code is made of two numbers: the day the tone changed and the number of people at the dinner.",news:"\"I'm going on Saturday anyway.\" He knows perfectly well what he's doing."},
  {t:"Valentina",q:"Valentina, Chiara, Prof. Gotti, Marika, Giada, Sonia, Elisa. Who is Federico's lover? If none, write NONE.",any:["valentina","vale","rota"],show:"Valentina Rota",hint:"Who will be with him in Sarnico?",news:"Whoever only read the first few weeks got the verdict wrong."},
  {t:"t",q:"The verdict for Silvia.",o:[["t","Cheating"],["n","Not cheating"],["a","Hiding something else"]],a:"t",show:"Cheating",hint:"There's another person.",news:""}],
 win:{title:"Federico is cheating on Silvia. With Valentina Rota.",
  steps:["Until 8 October the chat with \"Vale 5B\" is only about school. From 20 October everything changes, and those messages were deleted.","On 3 November he's the one who suggests the lake. On the 12th he books a double room in Sarnico.","The same day he writes, by himself, the programme for a conference in Brescia that the Order doesn't have in its calendar.","Marika, the alibi, is in London that weekend.","Chiara organised the dinner, Gotti taught Latin, Giada is the instructor, Sonia his sister, Elisa the hotel receptionist."],
  end:"Silvia scrolls the chat to the end, this time. \"I'd stopped at 8 October,\" she says. \"Twelve days too early.\" Then she asks for the address of the hotel in Sarnico."}
};
LIB.tune(8,e=>{
 LIB.clean(e);e.map=LIB.nopins(e.map);
 const m1=e.lists.mail.find(x=>x.id==="m1");m1.lock="dar";m1.body+="\nRoom 18.";
 e.pins={album:"2709",dar:"2223",note:"0518"};
 e.locks={album:{hint:"The day and month of the class dinner."},dar:{name:"Protected mail",hint:"The days of the conference that doesn't exist."},note:{hint:"The last two digits of the year of that photo, then the room number."}};
 e.spots=[
  {id:"s1",x:316,y:192,label:"La Darsena",title:"Albergo La Darsena",sub:"Sarnico · ★ 4.6",body:"Review: \"Lake-view rooms perfect for a romantic getaway. Welcome bottle on request.\""},
  {id:"s2",x:170,y:170,label:"Office",title:"Engineering firm",sub:"",body:"Monday 24, bridge report due, with Marika."},
  {id:"s3",x:60,y:170,label:"Home",title:"Federico and Silvia's home",sub:"",body:"On Saturday the 22nd Silvia will be home alone."}];
 LIB.hints(e,["It all starts with a dinner of old classmates.","How many were there?","A school nickname.","A day in October changes the tone.","Who suggests the lake?","A hotel, under lock and key.","He told Silvia about a business trip.","The programme has dates.","The Order of Engineers publishes its events.","His colleague will be elsewhere.","A pack of sessions.","An affectionate name that isn't what it seems.","An old hidden photo.","A line in a locked note.","Go back over who they all are.","The verdict."]);
});
})();
