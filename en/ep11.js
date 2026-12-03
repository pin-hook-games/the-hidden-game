(function(){
/* episodio 11: L'app di incontri (Rimini). Soluzione: Tradisce. Il profilo è vecchio, ma è attivo: ha già visto Denise e sabato vede Sveva. */
const SC={
 bar:()=>LIB.obj("#f0d9a0","☕","Bar Riviera, opening"),
 sea:()=>LIB.obj("#9cc7d6","🏖️","Bagno 62, October"),
 giu:()=>LIB.two("#8fb3c9","#7a3b5a","#1f3a66","With Giulia, one year together"),
 sh:()=>LIB.doc("Bar Riviera shifts","#b0764a",["Saturday 22 November","Opening: Matteo, 6 - 14","Closing: Ale, 18 - 2","Signed: the owner"]),
 orig:()=>LIB.two("#8fb3c9","#7a3b5a","#1f3a66","Original: she's been cropped out"),
 match:()=>LIB.shot("Scintilla",["Sveva: Saturday 9:30 PM at Molo 22?","You: I'll be there. Blue shirt."])
};
const MAP=LIB.map({name:"Stylised map of Rimini and Riccione",
 water:[["M0 20Q200 70 400 150",60]],
 roads:["M20 110Q200 150 380 240","M60 130V240","M140 150V250","M230 180V255","M30 200H250"],
 extra:`<rect x="52" y="196" width="26" height="10" rx="2" fill="#7d756b"/>`,
 labels:[[70,104,"Marina Centro"],[30,150,"Historic centre"],[84,206,"Station"],[150,140,"Bellariva"],[240,170,"Miramare"],[310,232,"Riccione"],[250,60,"Adriatic"]],
 pins:[[40,176,"#33658a","Home",9,4],[110,128,"#33658a","bar",9,-8],[90,112,"#d43d55","Sat 21:30",-66,-8],[340,222,"#d43d55","Thu 13",9,-8]]});

EPISODES[11]={...LIB.apps("msg tel web gal map cal note bank",[["sci","Scintilla","heart","#ff7b8a,#d43d55"],["turni","Shifts","work","#4fb3a5,#22705f"]]),
 n:11,timer:1800,map:MAP,scenes:SC,owner:"Matteo Bianchi",time:"09:40",date:"Thu 20 Nov",homeDate:"Thursday 20 November",
 brief:"Giulia has brought you the phone of her boyfriend Matteo, 31, a barista in Rimini. He's at the bar for the morning shift and left his personal phone at home.",
 quote:"\"I saw a notification from Scintilla, the dating app. He swears it's old stuff, from before we met, and he never uninstalled it out of laziness. The sign-up date proves him right, I saw it too. I just want to be sure.\"",
 chats:[
  {id:"giulia",name:"Giulia",sub:"Girlfriend",m:[
   ["Thu 13 · 19:00",1,"Five-a-side with the lads tonight, I'll be late."],
   ["Thu 13 · 19:02",0,"Ok love. Win!"],
   ["Wed 21:00",1,"On Saturday I'm closing the bar, I finish at 2. Don't wait up."],
   ["Wed 21:03",0,"Closing again? Ugh. Okay."]]},
  {id:"ale",name:"Ale bar",sub:"",m:[
   ["Tue 15:00",0,"I'm doing Saturday's close, as per the rota. You open at 6."],
   ["Tue 15:05",1,"Perfect. If Giulia comes by, on Saturday night I'm there with you, okay?"],
   ["Tue 15:06",0,"Don't drag me into this, Matte."]]},
  {id:"greta",name:"Greta",sub:"",m:[
   ["Mon 07:50",0,"Morning! Can you put my usual aside? Barley cappuccino and a custard pastry, I'll be there at 8:15."],
   ["Mon 07:52",1,"Ready on the counter."],
   ["Mon 08:30",0,"You're my favourite barista 😘"]]},
  {id:"fede",name:"Fede",sub:"",m:[
   ["Sun 18:00",0,"Matteo, it's been a year and a half. Give me back my scooter keys or I'll change the lock and send you the bill."],
   ["Sun 18:20",1,"I'll leave them at the bar tomorrow."],
   ["Sun 18:21",0,"Finally."]]},
  {id:"mamma",name:"Mum",sub:"",m:[
   ["Wed 12:00",0,"Are you coming for lunch on Sunday? I'll make cappelletti for Giulia."],
   ["Wed 12:10",1,"We're coming."]]}
 ],
 lists:{
  sci:[
   {id:"x0",g:"Your profile",title:"Matteo, 31",sub:"Rimini · Single",meta:"Active today",body:"Status: single.\nBio: \"Barista. I'll make you the best coffee on the Riviera.\"\nMember since March 2023.\nLast photo uploaded: 9 November 2025.\nScintilla Plus subscription: active, auto-renewing."},
   {id:"x1",g:"November conversations",title:"Sveva, 28",sub:"Saturday 9:30 PM at Molo 22?",meta:"Wed 22:40",body:"Mon · her: \"The best coffee on the Riviera? Prove it.\"\nTue · you: \"Are you free Saturday night?\"\nWed · her: \"Saturday 9:30 PM at Molo 22, in Marina Centro?\"\nWed · you: \"I'll be there. Blue shirt, so you'll recognise me.\""},
   {id:"x2",g:"November conversations",title:"Noemi, 30",sub:"Hi!",meta:"8 Nov",body:"her: \"Hi! Nice beach photo.\"\nyou: \"Thanks! Where are you from?\"\nher: \"Cesena.\"\nNo other messages."},
   {id:"x3",g:"November conversations",title:"Carla_xx",sub:"Earn from home",meta:"5 Nov",body:"her: \"Hey handsome, want to earn €500 a day from home? Click here.\"\nProfile removed by Scintilla for advertising."},
   {id:"x4",g:"Archived",title:"1 archived conversation",sub:"Hidden",meta:"To open",body:"A conversation archived manually on 14 November.\nTo open it you need to know who he already has a date with."},
   {id:"x5",g:"Archived · recovered",u:"sv",title:"Denise, 33",sub:"Thursday was lovely",meta:"14 Nov",body:"10 Nov · you: \"On Thursday I'll take you to Riccione, I know a place.\"\n10 Nov · her: \"Thursday 13th works. Shall I pick you up?\"\n14 Nov · her: \"Thursday was lovely. When are we doing it again?\"\n14 Nov · you: \"Soon. But only message me here.\""}],
  turni:[
   {id:"r1",g:"This week",title:"Thursday 20",sub:"Opening: Matteo · Closing: Luca"},
   {id:"r2",g:"This week",title:"Saturday 22",sub:"Opening: Matteo, 6 - 14 · Closing: Ale, 18 - 2"},
   {id:"r3",g:"Last week",title:"Thursday 13",sub:"Opening: Matteo, 6 - 14 · Closing: Ale"}],
  map:[
   {id:"g1",g:"Timeline · Thursday 13",title:"Riccione, a restaurant on the harbour",sub:"20:40 - 23:15",meta:"Visit",body:"Arrived 20:40 by car, two people on board from the toll booth."},
   {id:"g2",g:"Timeline · Thursday 13",title:"Five-a-side pitch, Bellariva",sub:"No visit",body:"The last visit to the pitch was on 2 October."},
   {id:"g3",g:"Saved places",title:"Molo 22, Marina Centro",sub:"Saved Wednesday",meta:"Saved",body:"Bar on the canal harbour."}],
  bank:[
   {id:"b1",g:"Transactions",title:"Scintilla Plus, subscription",sub:"1 Nov · − €12.99"},
   {id:"b2",g:"Transactions",title:"Restaurant, Riccione",sub:"13 Nov · − €78.00"},
   {id:"b3",g:"Transactions",title:"Scintilla Plus, subscription",sub:"1 Oct · − €12.99"},
   {id:"b4",g:"Transactions",title:"Scintilla Plus, subscription",sub:"1 Sep · − €12.99"},
   {id:"b5",g:"Transactions",title:"Blue shirt",sub:"18 Nov · − €39.90"}],
  cal:[
   {id:"c1",g:"November",title:"Sat 22 · S.",sub:"21:30",body:"To G.: closing."},
   {id:"c2",g:"November",title:"Sun 23 · Lunch at my parents'",sub:"13:00",body:"With Giulia."},
   {id:"c3",g:"Anniversaries",title:"8 June · Anniversary with Giulia",sub:"Since 2024",body:"Together since June 2024."}],
  web:[
   {id:"w1",g:"History",title:"molo 22 rimini booking",sub:"Wed 22:45"},
   {id:"w2",g:"History",title:"hide dating app notifications",sub:"Sun 23:10"},
   {id:"w3",g:"History",title:"romantic restaurant riccione harbour",sub:"10 Nov"}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: how much I pay a month for Scintilla, without the decimal point.\nThe note below: the time of Saturday's date."},
   {id:"n2",title:"Sat",lock:"note",body:"Tell G. I'm closing.\nBlue shirt.\nIf it goes badly with S., there's always D."}],
  tel:[
   {id:"t1",title:"Giulia",sub:"Wed 20:55 · outgoing, 4 min"},
   {id:"t2",title:"Unsaved number",sub:"Thu 13 · 20:10 · incoming, 1 min"}]
 },
 photos:[
  {id:"p1",t:"Mon 06:05",title:"Bar",sc:"bar"},
  {id:"p2",t:"ott",title:"Sea",sc:"sea"},
  {id:"p3",t:"8 Jun",title:"With Giulia",sc:"giu"},
  {id:"p4",t:"Tue",title:"Shifts",sc:"sh"},
  {id:"h1",t:"9 Nov",title:"Profile photo",sc:"orig",lock:"album"},
  {id:"h2",t:"Wed 22:41",title:"Screenshot",sc:"match",lock:"album"}],
 pins:{note:"2130",album:"1299"},
 qs:[
  {t:"2023",q:"Matteo says the profile is old. In which year did he sign up to Scintilla?",a:["2023","marzo 2023|march 2023","nel 2023|in 2023"],show:"In 2023",hint:"Open the app and look at the profile.",news:"March 2023. So far he's telling the truth."},
  {t:"June 2024",q:"And since when has he been with Giulia? Write month and year.",all:["giugno|june","2024"],show:"Since June 2024",hint:"There's an anniversary in the calendar.",news:"The profile was created fifteen months before her. Anyone stopping here would say he's right."},
  {t:"9 November",q:"But an abandoned profile doesn't get updated. On which day did he upload the last photo? Day and month.",all:["9","nov"],show:"9 November this year",hint:"It's written on the profile, under the sign-up date.",news:"Eleven days ago. The profile is old, but it's alive."},
  {t:"12,99",q:"He's also paying. How much does Scintilla cost him each month?",a:["12,99","12.99","12,99 euro|12.99 euros","12,99€","12,99 €"],show:"12,99 €",hint:"The charge repeats in Bank on the first of the month.",news:"A subscription renewed every month, even after the anniversary with Giulia."},
  {t:"single",q:"What relationship status does he state on the profile?",any:["single","libero|available"],show:"Single",hint:"It's the first line of the profile.",news:"Single, in Rimini, with the best coffee on the Riviera."},
  {t:"Sveva",q:"Who does he have a date with this week? Write the name.",any:["sveva"],show:"With Sveva",hint:"Read the November conversations.",news:"Saturday night. Now that you know who he's going out with, you've opened the conversation he archived manually.",unlock:"sv"},
  {t:"Molo 22",q:"Where are they meeting? Write the name of the bar.",any:["molo"],show:"At Molo 22, in Marina Centro",hint:"She suggests it.",news:"He saved the place in Maps and bought a blue shirt."},
  {t:"2 am",q:"What did he tell Giulia? Until what time does he say he's working on Saturday?",a:["2","le 2|2 am","alle 2|at 2","02:00","2:00","le due|two","alle due|at two","due|2 in the morning","2 di notte|2 at night"],show:"Until 2",hint:"He wrote it to her on Wednesday evening.",news:"\"On Saturday I'm closing the bar.\" He wrote it on Wednesday evening, while on Scintilla he was fixing the time with Sveva."},
  {t:"Ale",q:"Who's really closing the bar on Saturday?",any:["ale"],show:"Ale",hint:"There's an app with the shifts, and Ale confirms it in the chat.",news:"On Saturday Matteo opens at 6 and finishes at 2 PM. Ale is his colleague, and she doesn't want to be dragged into it."},
  {t:"13",q:"Denise is in the archived conversation. On which day in November did they meet?",all:["13"],show:"Thursday 13",hint:"Read the recovered conversation.",news:"\"Thursday was lovely.\" It's no longer an intention: it has already happened."},
  {t:"Riccione",q:"Where was Matteo that evening, according to Maps? Write the city.",any:["riccione"],show:"In Riccione",hint:"Thursday 13's timeline.",news:"A restaurant on the harbour, two people in the car, a €78 bill."},
  {t:"calcetto",q:"And what had he told Giulia he was doing that evening?",any:["calcett|five-a-side|football","calcio|soccer","partita|match"],show:"Five-a-side with the lads",hint:"It's in the chat with her.",news:"The last visit to the pitch was on 2 October. \"Win!\", she replied."},
  {t:"barley cappuccino",q:"Let's check the others. Greta sends him kisses: what does she always order?",any:["orzo|barley","cappuccin|cappuccino"],show:"Barley cappuccino and a custard pastry",hint:"She writes it herself.",news:"A morning customer. The kiss is for the cappuccino."},
  {t:"the keys",q:"And Fede, who texts him on Sunday? What does she want back?",any:["chiav|key"],show:"The scooter keys",hint:"It's her first message.",news:"An ex from a year and a half ago, who only wants her keys."},
  {t:"advertising",q:"Carla_xx is also on Scintilla. What was that profile?",any:["pubblicit|advert","spam","truff|scam","falso|fake","finto|bogus","bot"],show:"Advertising: a fake profile",hint:"Read what she writes and what happened to her.",news:"Removed from the app. Noemi from Cesena, on the other hand, is real but stopped at three messages."},
  {t:"Giulia",q:"The original of the profile photo is in the private album. Who was cropped out?",any:["giulia","fidanzata|girlfriend"],show:"Giulia",hint:"The album code is the subscription price, without the decimal point.",news:"The photo uploaded on 9 November is from their anniversary, with her cropped out."},
  {t:"blu",q:"The protected note is Saturday's plan. What colour is the shirt?",any:["blu|blue"],show:"Blue",hint:"The code is the time of the date.",news:"\"If it goes badly with S., there's always D.\""},
  {t:"Denise",q:"Sveva, Denise, Noemi, Carla, Ale, Greta, Fede. Who has he already cheated on Giulia with, meeting her in secret?",any:["denise"],show:"With Denise",hint:"With one he has a date. With another he's already been out.",news:"Sveva is next. Denise has already happened."},
  {t:"t",q:"The verdict for Giulia.",o:[["t","Cheating"],["n","Not cheating"],["a","Hiding something else"]],a:"t",show:"Cheating",hint:"The sign-up date isn't the whole story.",news:""}],
 win:{title:"Matteo is cheating on Giulia. The profile is old, he isn't.",
  steps:["He signed up to Scintilla in 2023, before he met Giulia: he isn't lying about that.","But he pays the subscription every month, says he's single and on 9 November uploaded a new photo, cropping her out.","On Thursday the 13th he took Denise to dinner in Riccione, telling Giulia he was playing five-a-side.","On Saturday at 9:30 PM he's seeing Sveva at Molo 22. Ale is closing the bar.","Greta is a customer, Fede an ex who wants her keys back, Carla a fake profile."],
  end:"Giulia looks at the original photo, the one with her in it. \"Our anniversary,\" she says. \"He used the anniversary photo.\" Then she smiles, not at all happily: \"On Saturday at 9:30 PM I'm going to Molo 22. In the blue shirt.\""}
};
LIB.tune(11,e=>{
 LIB.clean(e);e.map=LIB.nopins(e.map);
 e.lists.turni.find(x=>x.id==="r2").lock="tur";
 e.pins={album:"1299",tur:"0614",note:"2418"};
 e.locks={album:{hint:"How much I pay a month for that app, without the decimal point."},tur:{name:"Protected shift",hint:"My morning shift: when I start and when I finish."},note:{hint:"The last two digits of the year we got together, then the time Ale starts."}};
 e.spots=[
  {id:"s1",x:90,y:112,label:"Molo 22",title:"Molo 22",sub:"Marina Centro · ★ 4.4",body:"Review: \"Cocktails on the canal harbour, tables for two. Perfect for a first date.\""},
  {id:"s2",x:340,y:222,label:"Riccione",title:"Restaurant on the Riccione harbour",sub:"★ 4,5",body:"On Thursday the 13th a table for two booked under the name Bianchi."},
  {id:"s3",x:110,y:128,label:"The bar",title:"The bar where Matteo works",sub:"",body:"Opening and closing shifts pinned up next to the till."}];
 LIB.hints(e,["The profile has a date of birth.","How long have they been together?","An abandoned profile doesn't change photos.","The subscription costs money.","What does he state?","A date this week.","A bar on the harbour.","What did he tell Giulia?","The bar shifts are public, but one is locked.","An archived conversation.","The phone remembers where it was that evening.","What had he told Giulia?","An affectionate customer.","A friend wants something back.","A strange profile.","The original photo is hidden.","Saturday's plan is locked.","Go back over who they all are.","The verdict."]);
});
})();
