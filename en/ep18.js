(function(){
/* episodio 18: Tutte le storie viste (Lecce). Soluzione: Tradisce, con Manuel (@manu.rdl). Si sono visti due domeniche a Gallipoli. */
const SC={
 sal:()=>LIB.obj("#f3e3e8","💅","Beauty salon, station 2"),
 die:()=>LIB.two("#8fb3c9","#7a3b5a","#1f3a66","With Diego, Sant'Oronzo"),
 kev:()=>LIB.two("#cfd8df","#7a3b5a","#2f6b4f","With Kevin, coffee break"),
 st:()=>LIB.obj("#9cc7d6","🗼","Story by @manu.rdl · the lighthouse"),
 selfie:()=>LIB.two("#9cc7d6","#7a3b5a","#55606b","26 October · same lighthouse"),
 tk:()=>LIB.doc("Regional ticket","#2f8f6b",["Lecce → Gallipoli","Sunday 16 November","Departure 09:52","1 adult, single"])
};
const MAP=LIB.map({name:"Stylised map of Salento",
 water:[["M0 120Q20 200 90 260",70],["M360 0Q400 100 380 260",60]],
 roads:["M200 40L90 190","M200 40L330 150","M200 40V10","M190 60H240","M90 190L220 240"],
 extra:`<circle cx="200" cy="44" r="12" fill="#e2d6c4" stroke="#b0764a" stroke-width="3"/>`,
 labels:[[216,40,"Lecce"],[100,186,"Gallipoli"],[300,144,"Otranto"],[226,236,"Maglie"],[20,90,"Ionian Sea"],[330,60,"Adriatic"],[150,110,"ferrovia"]],
 pins:[[200,44,"#33658a","Home",-40,-8],[84,196,"#d43d55","26 Oct and 16 Nov",9,18],[334,154,"#56666e","the cousin",-60,18]]});

EPISODES[18]={...LIB.apps("msg tel mail web gal map cal note social bank",[["treni","Trains","train","#e2574c,#a02822"]]),
 n:18,timer:1800,map:MAP,scenes:SC,owner:"Alessia Greco",time:"13:10",date:"Thu 20 Nov",homeDate:"Thursday 20 November",
 brief:"Diego has brought you the phone of his girlfriend Alessia, 26, a beautician in Lecce. She has clients until two and keeps her phone in her locker, whose combination he knows.",
 quote:"\"There's a guy on Snap, @manu.rdl. She watches every one of his stories, as soon as they come out, and replies to all of them. Even at three in the morning, with me asleep next to her. I've read them: jokes, emojis, nothing more. Maybe he's just someone who makes her laugh. But why at three in the morning?\"",
 chats:[
  {id:"diego",name:"Diego",sub:"Boyfriend",m:[
   ["Sat 25 Oct",1,"Tomorrow I'm going to Federica's in Otranto, back in the evening."],
   ["Sat 25 Oct",0,"Say hi to your cousin."],
   ["Sat 15 Nov",1,"Otranto again tomorrow, Fede needs a hand with her move."],
   ["Sat 15 Nov",0,"Shall I come and help too?"],
   ["Sat 15 Nov",1,"No no, cousin stuff."]]},
  {id:"fede",name:"Fede cousin",sub:"",m:[
   ["Mon 17 · 09:00",0,"Ale, where were you on Sunday? Diego wrote to me \"thanks for having Alessia over\". I've been expecting you since October."],
   ["Mon 17 · 09:20",1,"I'll explain in person. Play along, please."],
   ["Mon 17 · 09:21",0,"I replied with a thumbs up. But I don't like it one bit. And what move?"]]},
  {id:"kevin",name:"Kevin",sub:"",m:[
   ["Tue 13:00",0,"Babe, drinks tonight? I'm bringing Antonio, he wants to meet the famous colleague."],
   ["Tue 13:05",1,"Yes tonight! Finally I get to see this boyfriend."],
   ["Tue 13:06",0,"Warning: he's better looking than me. Don't try anything 😂"]]},
  {id:"rizzo",name:"Mr Rizzo",sub:"",m:[
   ["Mon 18:00",0,"Alessia, from January I'd like to put you on a permanent contract. Shall we talk on Friday after closing?"],
   ["Mon 18:10",1,"Really? Thank you! Friday's perfect."]]},
  {id:"mirko",name:"Mirko",sub:"",m:[
   ["Sun 9 Nov",0,"You've still got my grey hoodie. I want it back."],
   ["Sun 9 Nov",1,"I'll leave it at the shop. And don't text me again."]]},
  {id:"toto",name:"Totò",sub:"",m:[
   ["Wed 20:00",0,"Sis, Mum says you didn't go to auntie's in Otranto on Sunday. What's going on?"],
   ["Wed 20:30",1,"Totò mind your own business."]]},
  {id:"fabri",name:"Dj Fabri",sub:"",m:[
   ["Wed 12:00",0,"Hey! Saturday night at the Sound. I'll put you on the list with 2 free entries, you and Diego."],
   ["Wed 12:10",1,"Thanks Fabri, I'll let you know."]]}
 ],
 lists:{
  social:[
   {id:"s0",g:"Your profile",title:"@ale.greco",sub:"2,310 followers",body:"Bio: \"Beautician. Lecce. Nails and sunsets.\""},
   {id:"s1",g:"Activity",title:"Stories by @manu.rdl",sub:"Viewed: all · Replies: 12 in November",meta:"Latest at 03:12",body:"Since September you've viewed every story from this account within ten minutes of it being posted.\nReplies in November: 12.\nThe latest: Wednesday 19 at 03:12."},
   {id:"s2",g:"Story replies · @manu.rdl",title:"September and early October",sub:"Jokes",meta:"since 14 Sep",body:"14 Sep · you: \"Who cut that beard of yours, an enemy?\"\n22 Sep · him: \"Says the one with witch's nails.\"\n3 Oct · you: \"Nice lighthouse. Where is it?\"\n3 Oct · him: \"Gallipoli. Home.\""},
   {id:"s3",g:"Story replies · @manu.rdl",title:"From here on: temporary messages",sub:"No longer visible",meta:"since 20 Oct",body:"Since 20 October the conversation switched to temporary messages.\nTo recover them you need to know who @manu.rdl really is."},
   {id:"v1",g:"Recovered temporary messages",u:"man",title:"20 October",sub:"Shall we meet?",body:"him: \"Enough emojis. Shall we meet?\"\nyou: \"Sunday. I'll say I'm going to my cousin's.\""},
   {id:"v2",g:"Recovered temporary messages",u:"man",title:"27 October",sub:"Yesterday",body:"you: \"Yesterday I didn't want to get back on the train.\"\nhim: \"Next time you stay until evening.\""},
   {id:"v3",g:"Recovered temporary messages",u:"man",title:"17 November",sub:"Twice",body:"him: \"Twice in a month and I already miss you.\"\nyou: \"Me too. And I feel awful.\""},
   {id:"v4",g:"Recovered temporary messages",u:"man",title:"19 November · 03:12",sub:"On Saturday I'm coming",body:"him: \"On Saturday the 29th I'm coming to Lecce.\"\nyou: \"You're mad. Diego lives with me.\"\nhim: \"Exactly. It's time you chose.\""},
   {id:"s4",g:"Profiles",title:"@manu.rdl",sub:"Manuel R. · Gallipoli",meta:"Profile",body:"\"Manuel. Gallipoli. Boats in summer, bars in winter.\"\nHighlighted story: the lighthouse, 26 October."},
   {id:"s5",g:"Profiles",title:"@kevin.hairlab",sub:"Kevin · Lecce",meta:"Profile",body:"\"Hairdresser. In love with Antonio since 2022.\""}],
  treni:[
   {id:"r1",g:"Your tickets",title:"Lecce → Gallipoli",sub:"Sun 16 Nov · 09:52",meta:"Used",body:"Regional, 1 adult. Departs 09:52, arrives 10:58."},
   {id:"r2",g:"Your tickets",title:"Gallipoli → Lecce",sub:"Sun 16 Nov · 19:40",meta:"Used",body:"Regional, 1 adult. Departs 19:40."},
   {id:"r3",g:"Your tickets",title:"Lecce → Gallipoli, return",sub:"Sun 26 Oct · 10:20",meta:"Used",body:"Return at 16:05."},
   {id:"r4",g:"History",title:"No tickets to Otranto",sub:"In the last twelve months"}],
  map:[
   {id:"g1",g:"Timeline · Sunday 16",title:"Gallipoli, seafront and lighthouse",sub:"11:05 - 19:30",meta:"Visit",body:"All day in Gallipoli."},
   {id:"g2",g:"Timeline · Sunday 26 October",title:"Gallipoli, seafront and lighthouse",sub:"11:30 - 15:50",meta:"Visit",body:"Just over four hours."},
   {id:"g3",g:"Places",title:"Otranto",sub:"Last visit: August",body:"No visits to Otranto after August."}],
  mail:[
   {id:"m1",title:"Rizzo Beauty Salon",sub:"Contract proposal",meta:"17 November",body:"Conversion to a permanent contract from 1 January.\nThe owner, Mr Rizzo"}],
  bank:[
   {id:"b1",g:"Transactions",title:"Train tickets",sub:"15 Nov · − €9.80"},
   {id:"b2",g:"Transactions",title:"Train tickets",sub:"25 Oct · − €9.80"},
   {id:"b3",g:"Transactions",title:"Lighthouse café, Gallipoli",sub:"16 Nov · − €14.00"}],
  cal:[
   {id:"c1",g:"November",title:"Sun 16 · \"Fede\"",sub:"All day",body:""},
   {id:"c2",g:"November",title:"Fri 21 · Rizzo",sub:"19:30",body:"Contract!"},
   {id:"c3",g:"November",title:"Sat 29 · ???",sub:"",body:"He can't come here."}],
  web:[
   {id:"w1",g:"History",title:"trains lecce gallipoli sunday",sub:"15 Nov"},
   {id:"w2",g:"History",title:"can snap temporary messages be recovered",sub:"20 Oct"},
   {id:"w3",g:"History",title:"is it possible to love two people",sub:"Wed 03:30"}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the time of my latest reply, four digits.\nThe note below: the two Sundays, in order."},
   {id:"n2",title:"Me",lock:"note",body:"Diego is kind and really loves me.\nManu makes me laugh like I haven't laughed in years.\nI can't choose, and meanwhile I'm lying to both of them."}],
  tel:[
   {id:"t1",title:"Fede cousin",sub:"Mon 17 · 09:25 · outgoing, 11 min"},
   {id:"t2",title:"Gallipoli number",sub:"Wed 19 · 03:20 · incoming, 18 min"}]
 },
 photos:[
  {id:"p1",t:"Mon",title:"Work",sc:"sal"},
  {id:"p2",t:"ago",title:"With Diego",sc:"die"},
  {id:"p3",t:"Tue 19:30",title:"Kevin",sc:"kev"},
  {id:"p4",t:"3 Oct",title:"Saved",sc:"st"},
  {id:"h1",t:"26 Oct · 13:10",title:"Us",sc:"selfie",lock:"album"},
  {id:"h2",t:"Sun 16",title:"Ticket",sc:"tk",lock:"album"}],
 pins:{note:"2616",album:"0312"},
 qs:[
  {t:"12",q:"Is Diego right about the stories? How many of @manu.rdl's stories did Alessia reply to in November?",a:["12","dodici|twelve","12 storie|12 stories"],show:"Twelve",hint:"Snap keeps count in the activity.",news:"She watches them all within ten minutes and replies to one in two."},
  {t:"03:12",q:"What time is the latest reply?",all:["312"],show:"At 03:12",hint:"It's in the same panel.",news:"Wednesday night, with Diego asleep next to her."},
  {t:"settembre",q:"When did the exchange start? Write the month.",any:["settembre|september"],show:"In September",hint:"Read the first story replies.",news:"Beard, nails, a lighthouse. Just jokes: that's what Diego read."},
  {t:"20",q:"Then something changes. From which day in October do the messages become temporary?",all:["20"],show:"From 20 October",hint:"It's written where the conversation breaks off.",news:"From that day the messages delete themselves. Diego only read the part that was meant to stay."},
  {t:"Otranto",q:"Sunday 26 October and Sunday 16 November: where did she tell Diego she was going?",any:["otranto"],show:"To Otranto, to her cousin's",hint:"It's in the chat with him.",news:"Two Sundays \"at Federica's\", the second for a move."},
  {t:"Gallipoli",q:"And where did she really go? Write the city.",any:["gallipoli"],show:"To Gallipoli",hint:"Maps and the train app.",news:"On the other side of Salento. No tickets to Otranto in the last twelve months."},
  {t:"16",q:"Her cousin asks her \"where were you on Sunday?\". Which Sunday in November is she talking about?",all:["16"],show:"Sunday the 16th",hint:"She wrote it to her the following Monday.",news:"Federica hasn't seen her since October, and she isn't moving. Diego thanked her for hospitality that never happened."},
  {t:"09:52",q:"What time did Sunday the 16th's train leave?",all:["952"],show:"At 09:52",hint:"The ticket is in the Trains app.",news:"Out at 09:52, back at 19:40. A whole day."},
  {t:"Manuel",q:"Who is @manu.rdl? Write his real name.",any:["manuel"],show:"Manuel, from Gallipoli",hint:"Open his profile.",news:"Boats in summer, bars in winter. Now that you know who he is, you've recovered the temporary messages.",unlock:"man"},
  {t:"the lighthouse",q:"Manuel's highlighted story and a photo she saved have the same background. What is it?",any:["faro|lighthouse"],show:"The Gallipoli lighthouse",hint:"Gallery and his profile.",news:"\"Nice lighthouse. Where is it?\" In October she was asking. By November she'd already been there twice."},
  {t:"2",q:"How many times have they met in person?",a:["2","due|two","2 volte|2 times","due volte|twice"],show:"Twice",hint:"He says so in the recovered messages, and the tickets match.",news:"\"Twice in a month and I already miss you.\""},
  {t:"29",q:"What did Manuel announce at 03:12? On which day does he want to come to Lecce?",all:["29"],show:"Saturday the 29th",hint:"It's the last recovered message.",news:"\"It's time you chose.\" That's what was keeping her awake at three."},
  {t:"Antonio",q:"Let's check the others. Kevin calls her \"babe\". What's his boyfriend's name?",any:["antonio"],show:"Antonio",hint:"He writes it in the chat and on his profile.",news:"Kevin is her hairdresser colleague, in love with Antonio since 2022."},
  {t:"permanent contract",q:"Mr Rizzo wants to see her \"after closing\". What is he offering her?",any:["indeterminato|permanent","contratto|contract","assunzion|hire|job"],show:"A permanent contract",hint:"There's an email too.",news:"The owner of the beauty salon. Good news, for once."},
  {t:"the hoodie",q:"And Mirko? What does he want back?",any:["felpa|hoodie"],show:"The grey hoodie",hint:"Read his message.",news:"An ex. Totò, on the other hand, is her brother, and Dj Fabri offers two entries: one for her and one for Diego."},
  {t:"26 October",q:"There's a selfie of two people in the private album. What day is it from? Day and month.",all:["26","ott|oct"],show:"26 October",hint:"The album code is the time of the latest reply, four digits.",news:"She and Manuel in front of the lighthouse, the first Sunday. Next to it, the ticket for the second."},
  {t:"2",q:"In the protected note she admits it. How many people is she lying to?",a:["2","due|two","a due|to two","tutti e due|both","a tutti e due|both of them"],show:"Both of them",hint:"The code is the two Sundays, in order.",news:"\"I can't choose, and meanwhile I'm lying to both of them.\""},
  {t:"Manuel",q:"Manuel, Kevin, Mr Rizzo, Mirko, Totò, Dj Fabri. Who is Alessia's lover? If nobody, write NOBODY.",any:["manuel","manu"],show:"Manuel",hint:"Who was she with in Gallipoli?",news:"It started online, but it didn't stay online."},
  {t:"t",q:"The verdict for Diego.",o:[["t","Cheating"],["n","Not cheating"],["a","Hiding something else"]],a:"t",show:"Cheating",hint:"It wasn't just emojis.",news:""}],
 win:{title:"Alessia is cheating on Diego. With Manuel.",
  steps:["Until early October the replies to @manu.rdl's stories are just jokes. From 20 October they switch to temporary messages.","On Sunday 26 October and Sunday 16 November Alessia took the train to Gallipoli, telling Diego she was going to her cousin's in Otranto.","Her cousin Federica hasn't seen her since October, and wrote as much.","In the album there's a selfie with Manuel in front of the same lighthouse as in his stories.","Kevin is a colleague with a boyfriend called Antonio, Rizzo the owner, Mirko an ex, Totò her brother."],
  end:"Diego looks at the selfie in front of the lighthouse. \"Three in the morning,\" he says. \"At least now I know why.\" Then he reads the last message. \"On Saturday the 29th he's coming here. Good. Then I'll get to meet him too.\""}
};
LIB.tune(18,e=>{
 LIB.clean(e);e.map=LIB.nopins(e.map);
 e.lists.treni.find(x=>x.id==="r1").lock="tre";
 e.pins={album:"0312",tre:"2111",note:"2658"};
 e.locks={album:{hint:"The minute of my latest reply."},tre:{name:"Protected ticket",hint:"The day of my contract, then the month."},note:{hint:"The day of that selfie, then the minutes when the train arrives."}};
 e.spots=[
  {id:"s1",x:84,y:196,label:"Gallipoli",title:"Gallipoli seafront",sub:"Lighthouse",body:"Review: \"At sunset, under the lighthouse, there are only couples.\""},
  {id:"s2",x:200,y:44,label:"Home",title:"Alessia and Diego's home",sub:"Lecce",body:"Diego works on Sunday mornings."},
  {id:"s3",x:334,y:154,label:"The cousin",title:"The cousin's home",sub:"",body:"The cousin who always asks \"where were you on Sunday?\"."},
  {id:"s4",x:380,y:236,label:"Otranto",title:"Otranto",sub:"",body:"Her friend Fede lives there. There's no record of Alessia visiting since August."}];
 LIB.hints(e,["Count the stories she replied to.","The latest reply has a time.","When did it start?","One day the tone changes.","What did she tell Diego?","Where did she really go?","The cousin asks about a Sunday.","The train has a time, but the ticket is locked.","A name behind a nickname.","A place in two photos.","How many times in person?","A night-time announcement.","A guy who calls her \"babe\".","The owner wants to see her.","An ex wants something back.","A hidden selfie.","A locked confession.","Go back over who they all are.","The verdict."]);
});
})();
