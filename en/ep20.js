(function(){
/* episodio 20: Doppia vita (Genova e Livorno). Soluzione: Tradisce. La donna delle foto è la moglie Elena, sposata nel 2016 a Livorno.
   L'amante, senza saperlo, è Camilla: la cliente, che sta per sposarlo. */
const SC={
 cam:()=>LIB.two("#8fb3c9","#7a3b5a","#1f3a66","With Camilla, Boccadasse"),
 wom:()=>LIB.two("#f0d9a0","#a0522d","#1f3a66","Terrazza Mascagni, October"),
 car:()=>LIB.car("#55606b","campionario"),
 pl:()=>LIB.doc("Costa - Parodi wedding","#c0417a",["Saturday 13 December, 11 AM","Genova, Palazzo Tursi","Missing: groom's certificate","of freedom to marry"]),
 wed:()=>LIB.two("#f3e3e8","#fbf7ee","#231a1e","Livorno · 14 May 2016"),
 draw:()=>LIB.obj("#f6e3b0","🖍️","Viola, 6: \"For Dad\"")
};
const MAP=LIB.map({name:"Stylised map of the coast between Genova and Livorno",
 water:[["M0 110Q120 150 200 190Q280 230 330 260",120]],
 roads:["M40 40Q160 60 260 120Q330 160 380 240","M40 40V10","M380 240V200"],
 extra:`<circle cx="60" cy="44" r="12" fill="#e2d6c4" stroke="#b0764a" stroke-width="3"/><circle cx="372" cy="226" r="12" fill="#e2d6c4" stroke="#b0764a" stroke-width="3"/>`,
 labels:[[78,34,"Genova"],[100,60,"Boccadasse"],[190,84,"La Spezia"],[300,150,"Pisa"],[316,216,"Livorno"],[330,250,"Ardenza"],[90,190,"Ligurian Sea"],[220,112,"two hours by car"]],
 pins:[[70,56,"#33658a","Mon - Fri",9,22],[366,238,"#d43d55","every weekend",-112,-18]]});

EPISODES[20]={...LIB.apps("msg tel mail web gal map cal note bank drive",[["acc","Accounts","users","#7c8aa0,#39445a"]]),
 n:20,timer:1800,map:MAP,scenes:SC,owner:"Riccardo Costa",time:"07:00",date:"Sat 22 Nov",homeDate:"Saturday 22 November",
 brief:"Camilla has brought you the phone of Riccardo, 39, a sales rep for marine equipment. They're getting married in Genova in three weeks. He left at dawn for yet another business trip to Livorno and forgot the phone he uses in Genova on the bedside table.",
 quote:"\"Too many trips to Livorno, always at the weekend. And a woman, always the same one, who appears in his photos: blonde, around forty. He says she's a client. There are three weeks to the wedding. I want to know who his lover is before I say yes.\"",
 chats:[
  {id:"camilla",name:"Camilla",sub:"Fiancée",m:[
   ["Fri 21:00",1,"I'm leaving early for Livorno tomorrow morning. Back Monday evening."],
   ["Fri 21:02",0,"Again? We have the menu tasting on Sunday."],
   ["Fri 21:05",1,"Love, it's work. Do it with your mum."]]},
  {id:"marta",name:"Marta",sub:"",m:[
   ["Thu 10:00",0,"Riccardo, for the wedding the only thing missing is your certificate of freedom to marry. The council has been waiting for it for a month: without it the wedding can't take place."],
   ["Thu 10:30",1,"I'll bring it next week."],
   ["Thu 10:31",0,"You've been saying that since October. As your wedding planner I'll say it again: it's the only document I can't get for you."]]},
  {id:"parodi",name:"Mrs Parodi",sub:"",m:[
   ["Wed 18:00",0,"Dear Riccardo, I've had my poor husband's watch repaired for you. I'd like you to wear it at the altar."],
   ["Wed 18:20",1,"Signora, I don't know what to say."],
   ["Wed 18:21",0,"Say you'll treat my daughter well."]]},
  {id:"giorgia",name:"Giorgia",sub:"",m:[
   ["Mon 09:00",0,"The boss is asking why you've taken every Monday off for a year. And why in Livorno you only invoice one client. I'll cover for you, but give me a story."],
   ["Mon 09:20",1,"Family reasons. Thanks Gio."]]},
  {id:"bini",name:"Dr Bini",sub:"",m:[
   ["Tue 11:00",0,"Good morning Costa, for the boatyard I'm confirming the December order. See you on the first Tuesday of the month, as always."],
   ["Tue 11:10",1,"See you Tuesday the 2nd, doctor."]]},
  {id:"sara",name:"Sara",sub:"",m:[
   ["Sun 16 · 12:00",0,"Riccardo, I'm in Livorno at my aunt and uncle's. I've just seen you on the Ardenza seafront with a blonde woman and a little girl holding your hand. I'm Camilla's maid of honour. You have twenty-four hours to explain."],
   ["Sun 16 · 12:40",1,"She's a client with her daughter. Don't say anything to Cami, you'd upset her over nothing."],
   ["Sun 16 · 12:41",0,"A client who kisses you?"]]}
 ],
 lists:{
  acc:[
   {id:"x0",g:"Accounts on this phone",title:"Riccardo · Genova",sub:"In use",meta:"Main",body:"Contacts: 212."},
   {id:"x1",g:"Accounts on this phone",title:"Second account",sub:"Signed out Saturday at 06:40",meta:"Protected",body:"A second account, with another contact list and another calendar.\nTo get in you need to know who the woman in the photos is."},
   {id:"y1",g:"Second account · contacts",u:"acc",title:"Home",sub:"Elena",body:"Contact saved as \"Home\".\nLast message, Friday: \"Viola's waiting up for you. So am I. Drive carefully.\""},
   {id:"y2",g:"Second account · contacts",u:"acc",title:"Viola ❤",sub:"Viola's tablet",body:"Last voice message, Thursday: \"Daddy, on Saturday will you take me to the sea even if it's cold? I've done a drawing for you. I'm six and a half, I can write your name.\""},
   {id:"y3",g:"Second account · contacts",u:"acc",title:"Mother-in-law Livorno",sub:"Elena's mother",body:"Last message: \"Sunday lunch at ours. Nine years of marriage and you still haven't learnt to be on time.\""},
   {id:"y4",g:"Second account · calendar",u:"acc",title:"Green: Livorno · Blue: Genova",sub:"November",body:"Green days in November: every Saturday, Sunday and Monday.\nBlue days: Tuesday to Friday.\nSaturday 13 December is marked in both colours."}],
  mail:[
   {id:"m1",title:"Genova City Council",sub:"Marriage banns",meta:"20 October",body:"To complete the file, Mr Costa Riccardo's certificate of freedom to marry is missing.\nWithout it, the wedding of 13 December cannot take place."},
   {id:"m2",title:"Ardenza Nursery School",sub:"Parent meeting",meta:"17 November",body:"Dear Mr Costa and Mrs Martini, the meeting about Viola is scheduled for Monday 24 November at 8:30."}],
  map:[
   {id:"g1",g:"Weekends · October and November",title:"Livorno, Ardenza, the same address",sub:"6 weekends",meta:"Saturday to Monday",body:"In the last two months: six weekends, always at the same address in Ardenza, from Saturday morning to Monday evening."},
   {id:"g2",g:"Weekends · October and November",title:"Genova",sub:"2 weekends",body:"Only two weekends spent in Genova."},
   {id:"g3",g:"Clients in Livorno",title:"Boatyard, port",sub:"1 visit a month, on Tuesdays",body:"The only work stop in Livorno: the first Tuesday of the month, one hour."}],
  bank:[
   {id:"b1",g:"Transactions",title:"Ardenza Nursery School, fees",sub:"5 Nov · − €210.00"},
   {id:"b2",g:"Transactions",title:"Reception deposit, Genova",sub:"3 Nov · − €1,500.00"},
   {id:"b3",g:"Transactions",title:"Mortgage, Livorno",sub:"1 Nov · − €640.00"},
   {id:"b4",g:"Transactions",title:"Rent, Genova",sub:"1 Nov · − €720.00"}],
  cal:[
   {id:"c1",g:"November",title:"Sat 22 - Mon 24 · Livorno",sub:"Work",body:""},
   {id:"c2",g:"December",title:"Tue 2 · Dr Bini",sub:"10:00",body:"Boatyard."},
   {id:"c3",g:"December",title:"Sat 13 · Wedding",sub:"11:00",body:"Palazzo Tursi."}],
  web:[
   {id:"w1",g:"History",title:"certificate of freedom to marry if already married",sub:"Thu 23:50"},
   {id:"w2",g:"History",title:"bigamy what are the penalties",sub:"Thu 23:58"},
   {id:"w3",g:"History",title:"how to call off a wedding without saying why",sub:"Fri 00:20"}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the year of my wedding. The real one.\nThe note below: day and month of the next one."},
   {id:"n2",title:"No way out",lock:"note",body:"I tell Elena I'm in Genova for work.\nI tell Camilla I go to Livorno for work.\nOn 13 December one of them will find out. Or both.\nI don't know how to get out of this any more."}],
  drive:[
   {id:"d1",title:"Tuscany clients",sub:"Company sheet",meta:"October",body:"Livorno: 1 active client, Dr Bini's boatyard.\nPlanned visits: one a month."},
   {id:"d2",title:"Family certificate.pdf",sub:"Livorno City Council",meta:"Scanned in 2024",body:"Costa Riccardo, marital status: married.\nSpouse: Martini Elena. Daughter: Costa Viola.\nResidence: Livorno, Ardenza neighbourhood."}],
  tel:[
   {id:"t1",title:"Camilla",sub:"Fri 20:55 · incoming, 6 min"},
   {id:"t2",title:"Sara",sub:"Sun 16 · 12:45 · missed"},
   {id:"t3",title:"Genova City Council",sub:"19 Nov · missed"}]
 },
 photos:[
  {id:"p1",t:"set",title:"With Cami",sc:"cam"},
  {id:"p2",t:"ott",title:"Livorno",sc:"wom"},
  {id:"p3",t:"Mon",title:"Work",sc:"car"},
  {id:"p4",t:"Thu",title:"From Marta",sc:"pl"},
  {id:"h1",t:"2016",title:"Us",sc:"wed",lock:"album"},
  {id:"h2",t:"Sun 16",title:"Viola",sc:"draw",lock:"album"}],
 pins:{note:"1312",album:"2016"},
 qs:[
  {t:"6",q:"Camilla says \"too many trips\". How many weekends has Riccardo spent in Livorno in the last two months?",a:["6","sei|six","6 fine settimana|6 weekends"],show:"Six",hint:"Maps counts them for you.",news:"Six out of eight, always from Saturday to Monday, always at the same address."},
  {t:"Ardenza",q:"In which neighbourhood of Livorno?",any:["ardenza"],show:"In Ardenza",hint:"It's in the same line.",news:"A neighbourhood of homes, not hotels."},
  {t:"1",q:"Could it be work? How many active clients does he have in Livorno?",a:["1","uno|one","un cliente|one client","1 cliente|1 client","uno solo|just one"],show:"Just one",hint:"There's a company sheet in Drive, and a colleague says so too.",news:"Dr Bini's boatyard: one hour, the first Tuesday of the month. The weekends have nothing to do with it."},
  {t:"Monday",q:"Giorgia covers for him with the boss. Which day of the week does he always take off?",any:["lunedi|monday"],show:"Mondays",hint:"She writes it.",news:"For a year. Giorgia is a colleague and only asks for \"a story\"."},
  {t:"Elena",q:"Who is the woman in the photos? Write the name. You'll find it in a document.",any:["elena","martini"],show:"Elena Martini",hint:"In Drive there's a scan of a document from Livorno City Council.",news:"Now that you know who she is, you've got into the phone's second account: another contact list and another calendar.",unlock:"acc"},
  {t:"Home",q:"What name is Elena saved under in the second account?",a:["casa|home"],show:"\"Home\"",hint:"Open the second account's contacts.",news:"Not \"love\", not a fake name. \"Home\"."},
  {t:"his daughter",q:"In the second account there's \"Viola ❤\". Who is she to Riccardo?",any:["figlia|daughter"],show:"His daughter",hint:"Listen to what she calls him.",news:"Six and a half. The Ardenza nursery school calls in \"the parents\": Mr Costa and Mrs Martini."},
  {t:"coniugato",q:"What's written under \"marital status\" in the Livorno City Council document?",any:["coniugat|married","sposat|wed"],show:"Married",hint:"Reread the family certificate in Drive.",news:"Elena isn't the lover. She's the wife."},
  {t:"2016",q:"In which year did they get married? The mother-in-law says it, in her own way, and you need it for the album.",a:["2016"],show:"In 2016",hint:"The mother-in-law talks about nine years of marriage. Do the maths.",news:"Nine years, a daughter, a mortgage. In Livorno Riccardo has a family."},
  {t:"Livorno",q:"The wedding photo is in the private album. In which city?",any:["livorno"],show:"In Livorno, on 14 May 2016",hint:"The album code is the year you've just found.",news:"Next to it is a drawing by Viola, with \"For Dad\" written on it."},
  {t:"freedom to marry",q:"Back to Genova. Which document has Riccardo not yet handed in for the wedding?",any:["statolibero|freedom","libero|impediment|single status|free to marry"],show:"The certificate of freedom to marry",hint:"The council and the wedding planner are asking for it.",news:"He hasn't handed it in since October because he can't get it: he's already married. Marta is the wedding planner."},
  {t:"10",q:"In the second calendar the days are in two colours. How many \"green\" days have there been so far in November, including today? Green means Saturday, Sunday and Monday.",a:["10","dieci|ten","10 giorni|10 days"],show:"Ten",hint:"November starts on a Saturday. Count Saturdays, Sundays and Mondays up to Saturday the 22nd.",news:"Green Livorno, blue Genova. Two lives on the same calendar."},
  {t:"lavoro",q:"The protected note is a confession. What excuse does he use with both of them?",any:["lavoro|work"],show:"Work",hint:"The code is the date of the next wedding, day and month.",news:"\"On 13 December one of them will find out. Or both.\""},
  {t:"a watch",q:"Mrs Parodi has given him a present for the altar. What is it?",any:["orologio|watch"],show:"Her husband's watch",hint:"Read her chat.",news:"Camilla's mother. She asked him only one thing: to treat her daughter well."},
  {t:"testimone",q:"Sara saw him in Ardenza with a blonde woman and a little girl. What's Sara's role at the wedding?",any:["testimone|maid of honour|witness|bridesmaid"],show:"She's Camilla's maid of honour",hint:"She writes it herself.",news:"She gave him twenty-four hours six days ago. She hasn't said anything yet."},
  {t:"Camilla",q:"Camilla asked you who the lover is. Elena, Marta, Giorgia, Dr Bini, Sara, Mrs Parodi, Camilla: who, in this story, is \"the other woman\"?",any:["camilla","cliente|client"],show:"Camilla",hint:"Which of the two came later, without knowing about the other?",news:"The wife is Elena, since 2016. The other woman, without knowing it, is the woman who hired you."},
  {t:"c",q:"Who is the person being cheated on?",o:[["a","Only Camilla"],["b","Only Elena"],["c","Elena and Camilla, both of them"],["d","Nobody: it's a misunderstanding"]],a:"c",show:"Elena and Camilla, both of them",hint:"Which of the two knows about the other?",news:"Only the verdict is left."},
  {t:"t",q:"The verdict for Camilla.",o:[["t","Cheating"],["n","Not cheating"],["a","Hiding something else"]],a:"t",show:"Cheating",hint:"Twice over.",news:""}],
 win:{title:"Riccardo is cheating. But the lover is Camilla.",
  steps:["Six weekends out of eight in Ardenza, always at the same address. In Livorno he has only one client, whom he sees for an hour a month.","The woman in the photos is Elena Martini: his wife since 14 May 2016. They have a daughter, Viola, aged six and a half.","The phone's second account is his Livorno life: \"Home\", the mother-in-law, the green calendar.","The certificate of freedom to marry for the Genova wedding hasn't arrived since October, because it can't exist.","Marta is the wedding planner, Giorgia a colleague, Dr Bini the client, Sara the maid of honour who saw him."],
  end:"Camilla doesn't speak for a whole minute. \"I was looking for the lover,\" she says. \"It was me.\" She takes off the ring and puts it on the table. \"I need a phone number. The one saved as Home. I think Mrs Elena and I need to have a coffee.\"  END OF SEASON ONE."}
};
LIB.tune(20,e=>{
 LIB.clean(e);e.map=LIB.nopins(e.map);
 const d2=e.lists.drive.find(x=>x.id==="d2");d2.lock="sta";d2.body+="\nDaughter: Viola, born in 2019.";
 e.pins={album:"2016",sta:"0106",note:"1619"};
 e.locks={album:{hint:"The year of the real wedding."},sta:{name:"Protected file",hint:"The clients I really have down there, with the zero, then the weekends I spend there."},note:{hint:"The last two digits of the year of the real wedding, then those of the year she was born."}};
 e.spots=[
  {id:"s1",x:366,y:238,label:"Ardenza",title:"Livorno, Ardenza",sub:"",body:"The same front door, almost every weekend. On the buzzer: \"Costa · Martini\"."},
  {id:"s2",x:70,y:56,label:"Genova",title:"Genova",sub:"",body:"Monday to Friday. Palazzo Tursi, on 13 December, is booked for a wedding."},
  {id:"s3",x:330,y:200,label:"Boatyard",title:"Boatyard",sub:"Livorno",body:"The only Tuscan client. Riccardo goes there on the first Tuesday of the month, not at weekends."}];
 LIB.hints(e,["Count the weekends away.","In which neighbourhood?","How much work is there really down there?","A colleague covers for him.","A document gives a name.","What did he save her as in the other account?","Who is Viola?","A document states the marital status, but it's locked.","The mother-in-law counts the years.","A hidden photo.","A missing certificate.","Two colours in the calendar.","A locked confession.","A present for the altar.","Someone saw him.","Go back over who they all are.","Who is being cheated on?","The verdict."]);
});
})();
