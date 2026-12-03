(function(){
/* episodio 9: Due telefoni (Napoli). Soluzione: Nasconde altro. È il telefono delle scommesse: debiti di gioco e un prestasoldi. */
const SC={
 slip:()=>LIB.doc("Stella d'Oro · bet","#a02822",["Race 7 · Agnano","BELLA DI NOTTE · to win","Stake: €100.00","Result: unplaced"]),
 bus:()=>LIB.obj("#f0d9a0","🚌","Line 151, depot"),
 lau:()=>LIB.two("#8fb3c9","#7a3b5a","#1f3a66","With Laura, Mergellina"),
 hrs:()=>LIB.obj("#cfe3c9","🐎","Bella di Notte, race 7"),
 pawn:()=>LIB.doc("Pawnshop","#55606b",["Ticket no. 2281","Wristwatch","that belonged to his father","Loan: €300.00"]),
 sum:()=>LIB.shot("N.",["It's 3,200, and you know it.","Say hello to Mrs Laura."])
};
const MAP=LIB.map({name:"Stylised map of Napoli",
 water:[["M0 230Q100 190 200 220Q300 250 400 200",40]],
 parks:[`<ellipse cx="330" cy="50" rx="50" ry="30" fill="#d7c9b8"/>`],
 roads:["M30 150H370","M90 60V190","M170 40V200","M250 50V210","M40 100H300","M300 100L360 160"],
 labels:[[30,140,"Fuorigrotta"],[96,54,"Vomero"],[176,34,"Historic centre"],[150,196,"Chiaia"],[60,200,"Mergellina"],[256,146,"Station"],[306,44,"Vesuvio"],[316,236,"Gulf"]],
 pins:[[190,120,"#33658a","Home",9,4],[280,170,"#33658a","deposito",9,4],[50,160,"#d43d55","three evenings a week",9,16]]});

EPISODES[9]={...LIB.apps("msg tel web gal map cal note bank",[["bet","Betting","dice","#e2574c,#8f1d1d"]]),
 n:9,timer:1800,map:MAP,scenes:SC,owner:"Antonio Esposito · second phone",time:"15:40",date:"Thu 20 Nov",homeDate:"Thursday 20 November",
 brief:"Laura found a second phone under the seat of her partner Antonio's car. He's 42, a bus driver in Napoli. He's on shift until the evening and doesn't know she's taken it.",
 quote:"\"A hidden phone. There isn't a real name in the contacts: an N., a Stella, a Bella, a Rosa, some Mary. One of them writes \"waiting for you tonight, don't miss it\". Three evenings a week he disappears and the money at home is never enough. Tell me who she is, and don't tell me I'm wrong.\"",
 chats:[
  {id:"n",name:"N.",sub:"",m:[
   ["Mon 20:05",0,"Waiting for you tonight, don't miss it."],
   ["Mon 20:30",1,"I'm coming. But I don't have all of it."],
   ["Wed 09:00",0,"It's 3,200, and you know it."],
   ["",2,"2 voice messages deleted."],
   ["Wed 21:10",0,"Voice (0:14): \"Antò, with the inconvenience it's 400 more. All of it by Saturday, at 9 PM, at the usual bar. Nino doesn't wait.\"","nin"],
   ["Wed 21:12",0,"Voice (0:06): \"And say hello to Mrs Laura.\"","nin"]]},
  {id:"t",name:"T.",sub:"",m:[
   ["Tue 19:00",0,"Tonight Bella can't lose. Race 7. I'd bet the house."],
   ["Tue 19:05",1,"You said that last time too. I'm putting a hundred."],
   ["Tue 22:40",0,"Damn. But watch out for Nino, he doesn't mess around."]]},
  {id:"stella",name:"Stella",sub:"",m:[
   ["Mon 12:00",0,"Dear customer, we're waiting for you: your welcome bonus expires on Friday. Sala Stella d'Oro, Fuorigrotta."],
   ["Thu 12:00",0,"Tonight live races and free buffet. Sala Stella d'Oro."]]},
  {id:"zia",name:"Aunt Carmela",sub:"",m:[
   ["Sun 11:00",0,"Antò, when are you giving me back Auntie's 500 euros? I need glasses."],
   ["Sun 11:30",1,"End of the month Auntie, I swear."],
   ["Sun 11:31",0,"You've been swearing since August."]]},
  {id:"rosa",name:"Rosa",sub:"",m:[
   ["Tue 14:00",0,"I covered your Saturday shift. And the 200 I lent you? I'm not the depot bank."],
   ["Tue 14:10",1,"I know Rosà. You're like a sister."],
   ["Tue 14:11",0,"A colleague, that's what I am. And a worried one."]]},
  {id:"mary",name:"Mary_91",sub:"",m:[
   ["Wed 23:00",0,"Hi! I'm Mary from customer support. Your €150 top-up was successful."],
   ["Wed 23:01",0,"Would you like to set a monthly spending limit? Reply YES."],
   ["Wed 23:05",1,"No."]]},
  {id:"marino",name:"Dr Marino",sub:"",m:[
   ["Thu 10:00",0,"Good morning Antonio, confirming your first session on Tuesday 25th at 5 PM at the Gambling Help Desk. It's free and confidential."],
   ["Thu 10:20",1,"I'll be there. I'm a bit ashamed."],
   ["Thu 10:21",0,"Making the call is already the hard part."]]}
 ],
 lists:{
  bet:[
   {id:"x0",g:"Betting account",title:"Balance: €4.50",sub:"Member since August"},
   {id:"x1",g:"November top-ups",title:"Top-up",sub:"19 Nov · €150.00"},
   {id:"x2",g:"November top-ups",title:"Top-up",sub:"14 Nov · €200.00"},
   {id:"x3",g:"November top-ups",title:"Top-up",sub:"11 Nov · €100.00"},
   {id:"x4",g:"November top-ups",title:"Top-up",sub:"6 Nov · €100.00"},
   {id:"x5",g:"November top-ups",title:"Top-up",sub:"3 Nov · €50.00"},
   {id:"x6",g:"Latest bets",title:"Bella di Notte, to win",sub:"Tue 18 · €100.00 · lost",meta:"Race 7",body:"Five-year-old mare, Agnano racecourse.\nOdds 6.50. Unplaced."},
   {id:"x7",g:"Latest bets",title:"Football accumulator, 5 matches",sub:"Sat 15 · €50.00 · lost"}],
  map:[
   {id:"g1",g:"Frequent places",title:"Fuorigrotta, a ground-floor hall",sub:"Monday, Tuesday and Thursday evenings",meta:"3 times a week",body:"From about 20:30 until after 23:00.\nThe sign is a yellow star."},
   {id:"g2",g:"Frequent places",title:"A bar near the station",sub:"Saturdays at 9 PM",meta:"Since September",body:"Ten-minute stops, always on Saturdays."},
   {id:"g3",g:"Frequent places",title:"Pawnshop, historic centre",sub:"One visit, 12 November",body:"Twenty minutes."}],
  bank:[
   {id:"b0",g:"Prepaid card",title:"Balance: €12.30",sub:"Card used only from this phone"},
   {id:"b1",g:"November",title:"Pawnshop, loan",sub:"12 Nov · + €300.00"},
   {id:"b2",g:"November",title:"Betting, this month's top-ups",sub:"5 transactions"},
   {id:"b3",g:"November",title:"Cash, deposit",sub:"1 Nov · + €400.00"}],
  cal:[
   {id:"c1",g:"November",title:"Sat 22 · N.",sub:"21:00",body:"All of it. I don't have it."},
   {id:"c2",g:"November",title:"Tue 25 · Dr M.",sub:"17:00",body:"Actually go."}],
  web:[
   {id:"w1",g:"History",title:"how to stop betting",sub:"Wed 23:30"},
   {id:"w2",g:"History",title:"free gambling help desk napoli",sub:"Wed 23:40"},
   {id:"w3",g:"History",title:"bella di notte horse tip",sub:"Tue 18:30"},
   {id:"w4",g:"History",title:"interest on private loans is it legal",sub:"Wed 21:30"}],
  note:[
   {id:"n0",title:"Accounts",body:"September: − 900.\nOctober: − 1,250.\nNovember: − 1,050.\nAll borrowed from N."},
   {id:"n1",title:"Codes",body:"Private album: what I lost in October.\nThe note below: how much N. wants now, with the inconvenience."},
   {id:"n2",title:"For Laura",lock:"note",body:"Laura thinks I have someone else.\nIf only: someone else would at least cost less.\nOn Tuesday I'm going to the doctor. Then I'll tell Laura everything, even about Dad's watch."}],
  tel:[
   {id:"t1",title:"N.",sub:"Wed 21:05 · incoming, 1 min"},
   {id:"t2",title:"Dr Marino",sub:"Thu 09:50 · outgoing, 8 min"},
   {id:"t3",title:"Aunt Carmela",sub:"Sun 10:55 · missed"}]
 },
 photos:[
  {id:"p1",t:"Tue 22:35",title:"Bet",sc:"slip"},
  {id:"p2",t:"Mon 06:10",title:"Work",sc:"bus"},
  {id:"p3",t:"giu",title:"With Laura",sc:"lau"},
  {id:"p4",t:"Tue 18:40",title:"Bella",sc:"hrs"},
  {id:"h1",t:"12 Nov",title:"Pawn ticket",sc:"pawn",lock:"album"},
  {id:"h2",t:"Wed 21:15",title:"Screenshot",sc:"sum",lock:"album"}],
 pins:{note:"3600",album:"1250"},
 qs:[
  {t:"600",q:"There's an app on this phone that Laura didn't mention. How many euros did Antonio top up in November?",a:["600","600,00","600 euro|600 euros","600€"],show:"€600, in five top-ups",hint:"Open Betting and add up this month's top-ups.",news:"It isn't a phone for women. It's a phone for gambling."},
  {t:"a horse",q:"\"Tonight Bella can't lose\". Who, or what, is Bella?",any:["cavall|horse|mare"],show:"A mare: Bella di Notte",hint:"Look at the latest bets, and the Gallery.",news:"Bella races at Agnano, race 7, and on Tuesday she didn't even place. First name off the list."},
  {t:"Fuorigrotta",q:"Where does he spend three evenings a week? Write the neighbourhood.",any:["fuorigrotta"],show:"In Fuorigrotta",hint:"Maps keeps the frequent places.",news:"A ground-floor hall with a yellow star for a sign."},
  {t:"Stella d'Oro",q:"What's the name of that hall? It's the same as a contact's name.",any:["stella"],show:"Sala Stella d'Oro",hint:"The contact \"Stella\" signs her messages.",news:"Stella is a betting shop that sends promotions. Second name off the list."},
  {t:"customer support",q:"And Mary_91, who texts him at eleven at night? Which service does she work for?",any:["assistenza|support","clienti|customer","scommess|betting"],show:"Customer support for the betting app",hint:"She introduces herself in the first message.",news:"She suggested a spending limit. He said no."},
  {t:"3200",q:"How much has he lost in total between September and November?",a:["3200","3.200","3200 euro|3200 euros","3.200 euro|3,200 euros","3.200 €"],show:"3.200 €",hint:"He did the maths himself, in a note. Add up the three months.",news:"Under the figures he wrote: \"All borrowed from N.\""},
  {t:"Nino",q:"Who is N.? Write the name.",any:["nino"],show:"Nino",hint:"A friend mentions him as a warning.",news:"Nino lends money. Now that you know who he is, you've recovered his two deleted voice messages.",unlock:"nin"},
  {t:"3600",q:"How much does Nino want now, \"with the inconvenience\"?",a:["3600","3.600","3600 euro|3600 euros","3.600 euro|3,600 euros","3.600 €"],show:"3.600 €",hint:"Listen to the first recovered voice message and do the sum.",news:"Four hundred euros of \"inconvenience\" in a few days. And the last voice message mentions Laura."},
  {t:"21",q:"\"Waiting for you tonight, don't miss it\". What time is Nino expecting him on Saturday?",a:["21","21:00","alle 21|at 9 pm","le 21|9 pm","21.00","ventuno|twenty-one","ore 21|at 21"],show:"At 9 PM, at the usual bar",hint:"It's in the voice message and the calendar.",news:"The message that scared Laura wasn't an invitation. It was a reminder to pay."},
  {t:"500",q:"Nino isn't the only creditor. How much does he owe Aunt Carmela?",a:["500","500,00","500 euro|500 euros","500€"],show:"500 €",hint:"She asks him for it.",news:"A real aunt, who's been waiting since August for her glasses money."},
  {t:"200",q:"And Rosa?",a:["200","200,00","200 euro|200 euros","200€"],show:"200 €",hint:"She writes it, together with a favour.",news:"Rosa is a fellow driver: she covers his shifts and lends him money. \"Worried\", she says."},
  {t:"4300",q:"How much does he owe in total, between Nino, his aunt and Rosa?",a:["4300","4.300","4300 euro|4300 euros","4.300 euro|4,300 euros","4.300 €"],show:"4.300 €",hint:"Add up the three debts, using Nino's updated figure.",news:"That's where the household money goes."},
  {t:"orologio",q:"There's a pawn ticket in the private album. What did he pawn?",any:["orologio|watch"],show:"His father's watch",hint:"The album code is the amount lost in October, without the separator.",news:"Three hundred euros for his father's watch."},
  {t:"25",q:"There's good news too. On which day does he have an appointment with Dr Marino?",all:["25"],show:"Tuesday 25 at 5 PM",hint:"It's in the chat and the calendar.",news:"He called himself, on Thursday morning, for eight minutes."},
  {t:"azzardo",q:"What does Dr Marino's help desk deal with?",any:["azzardo|gambl","gioco|betting","ludopat|addict","dipenden|gaming"],show:"Gambling",hint:"The name of the help desk is in her message.",news:"A free, confidential help desk. Antonio wrote: \"I'm a bit ashamed.\""},
  {t:"Laura",q:"In the protected note he says who he'll tell everything to after the appointment. Who?",any:["laura"],show:"Laura",hint:"The code is the amount Nino wants now.",news:"\"Laura thinks I have someone else. If only: someone else would at least cost less.\""},
  {t:"nessuna",q:"N., Stella, Bella, Rosa, Mary, Aunt Carmela, Dr Marino. Who is Antonio's lover? If none, write NONE.",any:["nessun|none|nobody|no one"],show:"None",hint:"A loan shark, a betting shop, a mare, a colleague, a support line, an aunt, a psychologist.",news:"Seven names and no woman to fear."},
  {t:"a",q:"The verdict for Laura.",o:[["t","Cheating"],["n","Not cheating"],["a","Hiding something else"]],a:"a",show:"Hiding something else",hint:"There's no other woman. There's a debt.",news:""}],
 win:{title:"Antonio isn't cheating on Laura. He gambles, and he's in debt.",
  steps:["The second phone is for betting: €600 of top-ups in November, €3,200 lost in three months.","Bella is a mare, Stella a betting shop in Fuorigrotta, Mary the customer support line.","N. is Nino, who lends money: now he wants 3,600 by Saturday at 9 PM.","Antonio also owes €500 to Aunt Carmela and €200 to his colleague Rosa, and he's pawned his father's watch.","On Tuesday the 25th he has his first session at the Gambling Help Desk."],
  end:"Laura was expecting a woman's name. She stares at the pawn ticket for the watch. \"That was his father's,\" she says. \"On Tuesday I'll go with him to the doctor. But he's not going to see Nino on Saturday alone.\""}
};
LIB.tune(9,e=>{
 LIB.clean(e);e.map=LIB.nopins(e.map);
 e.lists.note.find(x=>x.id==="n0").lock="con";
 e.pins={album:"1250",con:"2125",note:"0912"};
 e.locks={album:{hint:"What I lost in October."},con:{name:"Protected note",hint:"The time he's expecting me, then the doctor's day."},note:{hint:"The hundreds lost in September, with the zero, then October's."}};
 e.spots=[
  {id:"s1",x:50,y:160,label:"Stella d'Oro",title:"Sala Stella d'Oro",sub:"Fuorigrotta · ★ 2.4",body:"Review: \"Open until one. Always the same faces, and always more tired.\""},
  {id:"s2",x:190,y:90,label:"Pawnshop",title:"Pawnshop",sub:"Historic centre",body:"Watches and gold. Six-month ticket, then the item goes to auction."},
  {id:"s3",x:280,y:170,label:"Depot",title:"The depot where Antonio works",sub:"",body:"Regular shifts. He finishes at 6 PM, every evening."}];
 LIB.hints(e,["An app Laura doesn't know, with his transactions.","Bella isn't a person.","The phone remembers where he goes in the evening.","That hall has a name, and a contact too.","Mary isn't who she seems.","Antonio did the maths, under lock and key.","An initial in the diary.","How much does he want now?","An evening appointment.","An aunt lent him money.","So did a colleague.","Add up all the debts.","Something ended up at the pawnshop.","An important appointment at the end of the month.","What does that help desk do?","Antonio wrote down who to tell.","Go back over who they all are.","The verdict."]);
});
})();
