(function(){
/* episodio 10: La babysitter (Bari). Soluzione: Non tradisce. Michele e la babysitter organizzano la festa a sorpresa per i 40 anni di Roberta. */
const SC={
 kids:()=>LIB.obj("#f6e3b0","🧸","Saturday, six hours of castles"),
 site:()=>LIB.obj("#dfe5ea","📐","Poggiofranco building site"),
 fam:()=>LIB.two("#8fb3c9","#7a3b5a","#1f3a66","With Roby, seafront"),
 terr:()=>LIB.obj("#9cc7d6","🌅","Terrazza Levante, site visit"),
 cake:()=>LIB.obj("#f3e3e8","🎂","Tasting no. 2: pistachio"),
 inv:()=>LIB.doc("Roby turns 40!","#c0417a",["Saturday 29 November","at 20:30","Terrazza Levante","Mum's the word"])
};
const MAP=LIB.map({name:"Stylised map of Bari",
 water:[["M0 30Q200 60 400 20",46]],
 roads:["M60 110H360","M100 80V240","M180 80V240","M260 80V240","M40 170H340","M60 220H300"],
 extra:`<path d="M150 74Q180 50 210 74" fill="#e2d6c4" stroke="#b0764a" stroke-width="3"/>`,
 labels:[[156,92,"Bari Vecchia"],[186,134,"Murat"],[270,104,"Madonnella"],[60,160,"Libertà"],[190,196,"Carrassi"],[40,236,"Poggiofranco"],[300,40,"Seafront"],[270,212,"San Pasquale"]],
 pins:[[200,190,"#33658a","Home",9,-8],[60,214,"#33658a","cantiere",9,-8],[170,150,"#d43d55","Tue 11",9,4],[320,90,"#d43d55","Thu 20",9,16]]});

EPISODES[10]={...LIB.apps("msg tel mail web gal map cal note bank drive"),
 n:10,timer:1800,map:MAP,scenes:SC,owner:"Michele De Santis",time:"07:30",date:"Fri 21 Nov",homeDate:"Friday 21 November",
 brief:"Roberta has brought you the phone of her husband Michele, 40, an architect in Bari. He's taking the kids to school and will be back in half an hour.",
 quote:"\"He and the babysitter text constantly, and every morning the chat is empty. Two afternoons neither of them answered the phone: Tuesday the 11th and yesterday. On Saturday he wrote to her \"you were amazing today\". She's twenty-three. I'm turning forty in a week and I feel like an idiot.\"",
 chats:[
  {id:"roby",name:"Roby",sub:"Wife",m:[
   ["Tue 11 · 16:20",0,"I called you three times. Where are you?"],
   ["Tue 11 · 17:40",1,"On site, no signal. Sorry."],
   ["Thu 16:10",0,"Unreachable again?"],
   ["Thu 17:55",1,"Site visit, phone in the car."]]},
  {id:"giorgia",name:"Giorgia",sub:"Babysitter",m:[
   ["",2,"Chat emptied every evening."],
   ["Sat 20:15",1,"You were amazing today.","grp"],
   ["Sat 20:16",0,"Six hours of pillow castles! But she didn't suspect anything?","grp"],
   ["Sat 20:18",1,"Nothing. Delete everything every evening: Roby takes your phone for the photos of the kids.","grp"],
   ["Tue 11 · 18:00",0,"I'd go for number 2, the pistachio one. Number 1 was too sweet.","grp"],
   ["Thu 18:10",0,"The terrace is perfect. I'll print the place cards on Monday.","grp"]]},
  {id:"gruppo",name:"Don't tell Roby",sub:"Group · 14 participants",m:[
   ["Mon 21:00",1,"Update: we're at 42 guests. Anyone still missing, reply by Wednesday."],
   ["Mon 21:05",0,"Paola: I'll take her to the terrace with the excuse of drinks with the girls."],
   ["Mon 21:07",0,"Ilaria: I land from Milano on Saturday at 17:40. Can't wait!"],
   ["Mon 21:10",0,"Grandma Lina: I'll have the kids on the evening of the 29th. Stay out late."],
   ["Mon 21:12",0,"Sabina: For the photos I'll arrive at 8, before everyone."]]},
  {id:"titti",name:"Titti",sub:"",m:[
   ["Mon 10 · 12:00",0,"Architect, I'll see you tomorrow at 3:30 for the tasting. Bring the girl with good taste."],
   ["Tue 11 · 18:05",1,"Decided: number 2. For 45 people."],
   ["Tue 11 · 18:06",0,"Pistachio, excellent choice. Pick up Saturday 29th at 6 PM."]]},
  {id:"paola",name:"Paola",sub:"",m:[
   ["Wed 22:00",0,"Roby called me in tears. She thinks you're seeing someone. Tell her, please."],
   ["Wed 22:10",1,"Ten days to go. Hold on."],
   ["Wed 22:11",0,"You're mad. A romantic madman, but mad."]]},
  {id:"greco",name:"Dr Greco",sub:"",m:[
   ["Thu 08:30",0,"Good morning, confirming Tommaso's check-up on Monday at 4 PM. Bring the vaccination record."],
   ["Thu 08:40",1,"Thank you doctor. The babysitter's coming with my wife."]]}
 ],
 lists:{
  mail:[
   {id:"m1",title:"Terrazza Levante",sub:"Private event confirmation",meta:"13 November",body:"Saturday 29 November from 20:30, room and terrace exclusively yours.\nQuote: €1,200.00. Deposit received: €300.00.\nSite visit scheduled for Thursday 20 at 4 PM."},
   {id:"m2",title:"Pasticceria Titti",sub:"Cake tasting",meta:"10 November",body:"Tuesday 11 November at 15:30 in our workshop in the Murat area.\nTwo options to taste."},
   {id:"m3",title:"Sabina Photo",sub:"Service quote",meta:"14 November",body:"Photo shoot for a private party, three hours: €250.00."}],
  map:[
   {id:"g1",g:"Timeline · Tuesday 11",title:"Murat, a pastry workshop",sub:"15:28 - 17:35",meta:"Visit",body:"Arrived 15:28, left 17:35."},
   {id:"g2",g:"Timeline · Thursday 20",title:"Seafront, a terrace",sub:"15:55 - 17:50",meta:"Visit",body:"Arrived 15:55, left 17:50."},
   {id:"g3",g:"Timeline · Saturday 15",title:"Building site, Poggiofranco",sub:"14:00 - 20:00",meta:"Visit",body:"On site from 2 to 8 PM. The babysitter was at home."}],
  bank:[
   {id:"b1",g:"November",title:"Giorgia, babysitter",sub:"15 Nov · − €60.00"},
   {id:"b2",g:"November",title:"Terrazza Levante, deposit",sub:"13 Nov · − €300.00"},
   {id:"b3",g:"November",title:"Pasticceria Titti, down payment",sub:"11 Nov · − €50.00"},
   {id:"b4",g:"November",title:"Milano - Bari flight for Ilaria",sub:"9 Nov · − €84.00"}],
  cal:[
   {id:"c1",g:"November",title:"Tue 11 · T.",sub:"15:30",body:"With G."},
   {id:"c2",g:"November",title:"Thu 20 · Site visit",sub:"16:00",body:"With G. Measure the terrace."},
   {id:"c3",g:"November",title:"Sat 29 · ★",sub:"20:30",body:"Roby's birthday: 40."}],
  web:[
   {id:"w1",g:"History",title:"surprise party 40th ideas",sub:"2 Nov"},
   {id:"w2",g:"History",title:"birthday speech for wife",sub:"Wed 23:10"},
   {id:"w3",g:"History",title:"how not to get caught when organising a surprise",sub:"Wed 23:30"}],
  note:[
   {id:"n1",title:"List",body:"Place cards: Giorgia.\nPrivate album: day and month of the party (DDMM).\nThe note below: number of guests and number of people in the group."},
   {id:"n2",title:"Speech",lock:"note",body:"Fifteen years ago I asked you to dance and you said \"just one\".\nWe've danced quite a few since.\nHappy birthday, Roby. Sorry about these three weeks: it was worth it."}],
  drive:[
   {id:"d1",title:"Guests_final",sub:"Sheet",meta:"Updated Monday",body:"42 guests confirmed, 3 maybe.\nFrom out of town: Ilaria from Milano, the cousins from Lecce."},
   {id:"d2",title:"Giorgia's rates",sub:"Note",meta:"September",body:"€10 an hour."}],
  tel:[
   {id:"t1",title:"Giorgia",sub:"Thu 15:40 · outgoing, 1 min"},
   {id:"t2",title:"Roby",sub:"Thu 16:05 · missed"},
   {id:"t3",title:"Terrazza Levante",sub:"Wed 11:00 · outgoing, 5 min"}]
 },
 photos:[
  {id:"p1",t:"Sat 19:50",title:"Living room",sc:"kids"},
  {id:"p2",t:"Sat 16:00",title:"Work",sc:"site"},
  {id:"p3",t:"ago",title:"With Roby",sc:"fam"},
  {id:"p4",t:"Thu 16:30",title:"View",sc:"terr"},
  {id:"h1",t:"Tue 11 · 16:10",title:"Tasting",sc:"cake",lock:"album"},
  {id:"h2",t:"Mon",title:"Invitation",sc:"inv",lock:"album"}],
 pins:{note:"4214",album:"2911"},
 qs:[
  {t:"6",q:"Let's start with Saturday's \"you were amazing today\". How many hours did Giorgia look after the kids that day?",a:["6","sei|six","6 ore|6 hours","sei ore|six hours"],show:"Six hours",hint:"There's a payment in Bank and a rate in Drive. And Maps says where he was.",news:"Sixty euros at ten euros an hour. On Saturday he was on site from 2 to 8 PM, she was home with the kids."},
  {t:"Murat",q:"On Tuesday the 11th they were both unreachable. Which neighbourhood was Michele in?",any:["murat"],show:"In the Murat area",hint:"Maps keeps that afternoon's timeline.",news:"He wasn't on site, as he told Roberta. He was in a workshop, for two hours."},
  {t:"Titti",q:"Whose workshop is it? Write the name of the business.",any:["titti"],show:"Pasticceria Titti",hint:"There's an email with the invitation, and a contact in the chats.",news:"A pastry shop. Titti asked him to bring \"the girl with good taste\"."},
  {t:"Terrazza Levante",q:"And yesterday afternoon? What's the name of the place on the seafront?",any:["levante"],show:"Terrazza Levante",hint:"There's a confirmation in Mail and an appointment in the calendar.",news:"A site visit to a venue booked exclusively. Two lies to Roberta, and no hotel room."},
  {t:"900",q:"How much is left to pay to Terrazza Levante?",a:["900","900,00","900 euro|900 euros","900€"],show:"900 €",hint:"Subtract the deposit from the quote.",news:"Twelve hundred euros for one evening. That's not the bill for a fling."},
  {t:"Roberta",q:"Who is all this for? Write the name.",any:["roberta","roby","moglie|wife"],show:"For Roberta",hint:"The group's name, the calendar and a Browser search.",news:"A surprise party. Now that you know, you've recovered the chat with Giorgia that was emptied every evening.",unlock:"grp"},
  {t:"40",q:"How old is Roberta turning?",a:["40","quaranta|forty","40 anni|40 years"],show:"Forty",hint:"It's written in the calendar.",news:"The same forty that make her feel \"like an idiot\"."},
  {t:"29",q:"On which day in November is the party?",all:["29"],show:"Saturday 29",hint:"Calendar and venue confirmation.",news:"In eight days. Michele has asked everyone to hold out."},
  {t:"14",q:"How many people are in the \"Don't tell Roby\" group?",a:["14","quattordici|fourteen"],show:"14",hint:"It's written under the group's name.",news:"Fourteen accomplices, including her best friend and her mother-in-law."},
  {t:"42",q:"And how many guests have confirmed?",a:["42","quarantadue|forty-two"],show:"42",hint:"He writes it in the group, and there's a sheet in Drive.",news:"Forty-two people who've been lying to Roberta for three weeks."},
  {t:"pistacchio",q:"Why is the chat with Giorgia emptied? He says why. And which flavour did she choose for the cake?",any:["pistacch|pistachio"],show:"Pistachio",hint:"Read the recovered messages.",news:"Roberta takes Giorgia's phone to look at the photos of the kids: that's why everything gets deleted."},
  {t:"aperitivo",q:"What excuse will Paola use to bring Roberta to the terrace?",any:["aperitiv|drinks|aperitivo|aperitif"],show:"Drinks with the girls",hint:"She writes it in the group.",news:"Paola is her best friend. On Wednesday Roberta called her in tears and she didn't give in."},
  {t:"Milano",q:"Which city is Ilaria coming from?",any:["milano"],show:"From Milano",hint:"She writes it, and Michele paid for her flight.",news:"A friend flying in on Saturday at 17:40. The ticket is in the transactions."},
  {t:"fotografa",q:"What does Sabina do for a living?",any:["fotograf|photograph","foto|photo"],show:"The photographer",hint:"There's a quote in Mail.",news:"She'll arrive at 8, before everyone."},
  {t:"pediatra",q:"And Dr Greco, who texts him at half eight in the morning?",any:["pediatr|paediatr|pediatr","medico|doctor","dottoressa|gp"],show:"She's the kids' paediatrician",hint:"Read whose appointment it is.",news:"A check-up for Tommaso, on Monday. Grandma Lina, meanwhile, will have the kids on the evening of the party."},
  {t:"20:30",q:"The invitation is in the private album. What time does the party start?",all:["2030"],show:"At 20:30",hint:"The album code is the date of the party, day and month.",news:"\"Mum's the word.\" Next to it is the photo of the cake Giorgia chose."},
  {t:"15",q:"The protected note is the speech. How many years have Michele and Roberta been together?",a:["15","quindici|fifteen","15 anni|15 years"],show:"Fifteen years",hint:"The code is made of two numbers: the guests and the people in the group.",news:"\"Sorry about these three weeks: it was worth it.\""},
  {t:"nessuna",q:"Giorgia, Titti, Paola, Ilaria, Sabina, Dr Greco, Grandma Lina. Who is Michele's lover? If none, write NONE.",any:["nessun|none|nobody|no one"],show:"None",hint:"Babysitter, pastry chef, friend, guest, photographer, paediatrician, mother-in-law.",news:"Seven women, all working for the same one."},
  {t:"n",q:"The verdict for Roberta. A surprise in her honour doesn't count as \"Hiding something else\".",o:[["t","Cheating"],["n","Not cheating"],["a","Hiding something else"]],a:"n",show:"Not cheating",hint:"Who is the secret for?",news:""}],
 win:{title:"Michele isn't cheating on Roberta. He's planning her a party.",
  steps:["On Saturday the 29th Roberta turns forty: Michele has booked Terrazza Levante for 42 guests.","On Tuesday the 11th he and Giorgia were tasting cakes at Titti's; on Thursday the 20th they were doing the site visit on the seafront.","The chat is emptied every evening because Roberta uses Giorgia's phone for the photos of the kids.","\"You were amazing\" comes after six hours of babysitting, while he was on site.","The \"Don't tell Roby\" group includes her friend Paola, Ilaria from Milano, the photographer Sabina and Grandma Lina."],
  end:"Roberta covers her mouth with her hand. \"How am I supposed to look surprised now?\" Then she looks at you, serious: \"You've never seen me. And this phone goes back on the cabinet, exactly where it was.\""}
};
LIB.tune(10,e=>{
 LIB.clean(e);e.map=LIB.nopins(e.map);
 e.lists.drive.find(x=>x.id==="d1").lock="inv";
 e.pins={album:"2911",inv:"0250",note:"2042"};
 e.locks={album:{hint:"The day and month of the party."},inv:{name:"Protected file",hint:"How much the photographer costs, with the zero."},note:{hint:"The time it starts, then the confirmed guests."}};
 e.spots=[
  {id:"s1",x:170,y:150,label:"Pasticceria Titti",title:"Pasticceria Titti",sub:"Murat · ★ 4.9",body:"Review: \"Cakes for important birthdays only by appointment, with a tasting.\""},
  {id:"s2",x:320,y:90,label:"Terrazza Levante",title:"Terrazza Levante",sub:"Seafront · ★ 4.6",body:"Room and terrace for private parties. Site visits by appointment."},
  {id:"s3",x:60,y:214,label:"Building site",title:"Poggiofranco building site",sub:"",body:"Michele works there from 2 to 8 PM."}];
 LIB.hints(e,["That \"amazing today\" has a time and a duration.","The phone remembers where they were on Tuesday.","Whose place is that?","And yesterday?","How much is left to pay?","Who is all this for?","How old is she turning?","When?","A group with a curious name.","The guest list is locked.","Why is that chat emptied?","An excuse to bring her there.","A guest is coming from far away.","What does Sabina do?","And the morning doctor?","The invitation is hidden.","The speech is locked.","Go back over who they all are.","The verdict."]);
});
})();
