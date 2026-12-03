(function(){
/* ---------------- episodio 4: Trasferta a Milano (Milano e Bologna) ----------------
   Soluzione: Nasconde altro. Davide è stato a Milano tutti e tre i giorni. A Bologna c'era la sua auto,
   prestata all'amico Fabio Neri, che tradisce la moglie Claudia con Katia e ha prenotato a nome di Davide. */
const SC={
 stand:()=>LIB.stand("TECNOPACK · B14","17:42"),
 dinner:()=>LIB.group(6,"Client dinner · Wed 21:48"),
 selfie:()=>LIB.two("#cfd8df","#7a3b5a","#1f3a66","Stand B14, day one"),
 pan:()=>LIB.gift("#c0392b","For Ele, from the station"),
 fab:()=>LIB.two("#b0764a","#a0522d","#55606b","Wed 23:05 · \"Thanks bro\""),
 rho:()=>LIB.doc("Hotel Fiera Nord, Rho","#33658a",["Sala Davide · Tecnopack","Room 318","Guests: 1","Nights: 18 and 19 November","Check-out: Thu 20, 07:45"])
};
const MAP=LIB.map({name:"Stylised map of Milano, with an inset of Bologna",
 water:[["M70 226Q110 200 150 176",7],["M150 176V250",7]],
 parks:[`<ellipse cx="140" cy="108" rx="26" ry="16" fill="#d7e2c9"/>`],
 roads:["M150 60A70 70 0 1 1 149 60","M150 20A110 110 0 0 1 258 150","M150 130L20 40","M150 130H262","M150 130V30","M150 130L60 220"],
 extra:`<rect x="142" y="122" width="16" height="16" rx="3" fill="#b0764a"/><rect x="176" y="44" width="26" height="10" rx="2" fill="#7d756b"/><rect x="272" y="20" width="118" height="110" rx="8" fill="#f6f2ec" stroke="#b8ada0"/><path d="M286 78H376M330 40V118" stroke="#fff" stroke-width="5"/><text x="282" y="36" font-family="sans-serif" font-size="10" font-weight="700" fill="#231a1e">BOLOGNA</text><text x="290" y="120" font-family="sans-serif" font-size="9" fill="#6b5d62">Santo Stefano</text><rect x="272" y="150" width="118" height="46" rx="8" fill="#f6f2ec" stroke="#b8ada0"/><text x="282" y="168" font-family="sans-serif" font-size="10" font-weight="700" fill="#231a1e">PIACENZA</text><text x="282" y="184" font-family="sans-serif" font-size="9" fill="#6b5d62">home and station</text>`,
 labels:[[160,126,"Duomo"],[206,52,"Central Station"],[108,104,"Sempione"],[96,212,"Navigli"],[14,34,"Rho Fiera"],[216,150,"Porta Venezia"]],
 pins:[[28,48,"#33658a","fair, Tue-Thu",9,16],[52,70,"#33658a","hotel",9,4],[120,196,"#56666e","dinner Wed",9,4],[344,84,"#d43d55","car, Wed night",-58,-10]]});

EPISODES[4]={
 n:4,timer:1800,map:MAP,scenes:SC,owner:"Davide Sala",time:"06:30",date:"Fri 21 Nov",homeDate:"Friday 21 November",
 brief:"Irene has brought you the phone of her husband Davide, 41, a sales rep for a packaging company in Piacenza. He got back last night from three days at a trade fair in Milano and is still asleep: you have until he wakes up.",
 quote:"\"He was supposed to be in Milano. But our car's tracker says Bologna, two nights. And in his email there's a confirmation from a hotel in Bologna: double room, in his name. I asked him where the car was and he said it was at the station. I want her name.\"",
 apps:[["msg","Messages","forum","linear-gradient(160deg,#58d5c9,#1f8fd1)"],["tel","Phone","call","linear-gradient(160deg,#6fd47a,#1f9a4d)"],["mail","Mail","mail","linear-gradient(160deg,#5aa9ff,#2563d8)"],["web","Browser","public","linear-gradient(160deg,#8fd3ff,#3b82c4)"],
  ["gal","Gallery","photo_library","linear-gradient(160deg,#ffb86b,#e0527a)"],["map","Maps","map","linear-gradient(160deg,#7fd08a,#2f8f9d)"],["cal","Calendar","calendar_month","linear-gradient(160deg,#ff7b6b,#d93a3a)"],["note","Notes","sticky_note_2","linear-gradient(160deg,#ffd76a,#f0a020)"],
  ["auto","FindMyCar","car","linear-gradient(160deg,#7c8aa0,#39445a)"],["treni","Trains","train","linear-gradient(160deg,#e2574c,#a02822)"],["bank","Bank","account_balance","linear-gradient(160deg,#4a5d7a,#1f2c44)"],["drive","Drive","folder","linear-gradient(160deg,#f6c453,#d98a1f)"]],
 names:{msg:"Messages",tel:"Phone",mail:"Mail",web:"Browser",gal:"Gallery",map:"Maps",cal:"Calendar",note:"Notes",auto:"FindMyCar",treni:"Trains",bank:"Bank",drive:"Drive"},
 chats:[
  {id:"irene",name:"Irene",sub:"Wife",m:[
   ["Tue 08:10",1,"Arrived. The fair is huge."],
   ["Wed 22:15",0,"All okay? Where are you?"],
   ["Wed 23:12",1,"At the hotel in Rho, exhausted. Goodnight."],
   ["Thu 07:30",0,"Where's the car? It's not in the garage."],
   ["Thu 07:41",1,"At the station, in the car park. Why?"],
   ["Thu 07:42",0,"Nothing."]]},
  {id:"fabio",name:"Fabio",sub:"",m:[
   ["Mon 18:20",0,"Can I borrow your car from Tuesday? Mine's at the body shop."],
   ["Mon 18:31",1,"Okay. Keys in the mailbox."],
   ["",2,"4 messages deleted."],
   ["Mon 21:40",0,"I booked in Bologna in your name, the confirmation will come to you: Claudia checks my email. Cover for me again.","fab"],
   ["Mon 21:44",1,"Fabio, this is the third time. In June and September I'd already sworn never again.","fab"],
   ["Mon 21:45",0,"The last one, I swear. Katia really wants it: it's her birthday.","fab"],
   ["Wed 23:05",0,"[photo] Katia says thanks for the car.","fab"],
   ["Thu 19:02",0,"Car back in your garage, tank filled. Thanks bro."]]},
  {id:"claudia",name:"Claudia",sub:"",m:[
   ["Thu 08:10",0,"Davide sorry to bother you. Fabio's with you at the fair, right? His phone's been off since yesterday."],
   ["Thu 08:14",1,"Yes, he's here at the stand, talking to a client. I'll get him to call you."],
   ["Thu 08:15",0,"Thanks, what a relief. I was worried."]]},
  {id:"marta",name:"Marta",sub:"",m:[
   ["Tue 18:35",0,"Stand B14 all set. I'm heading back to Monza tonight, see you tomorrow at 8."],
   ["Wed 17:45",0,"Nice photo! Send it to the boss too."],
   ["Wed 23:30",0,"Long evening but the engineer is signing. Well done. Night!"],
   ["Thu 12:10",0,"Dismantle at 4?"],
   ["Thu 12:11",1,"Yes. I've got the 18:20 train."]]},
  {id:"ferri",name:"Eng. Ferri",sub:"",m:[
   ["Tue 15:20",0,"Good afternoon Davide, confirming dinner tomorrow. There'll be six of us: I'm bringing the purchasing department too."],
   ["Tue 15:25",1,"Perfect. I've booked for 20:30 on the Navigli."],
   ["Thu 09:05",0,"Thanks for the evening. I'll send you the order on Monday. Giulia Ferri"]]},
  {id:"sabrina",name:"Sabrina",sub:"",m:[
   ["Thu 11:20",0,"Good morning Mr Sala, this is Sabrina from Hotel Portico Rosso. A charger was left in your room."],
   ["Thu 11:32",1,"Thanks. Mr Neri will come and pick it up."],
   ["Thu 11:33",0,"Very good. Goodbye and thank you for choosing us."]]},
  {id:"noemi",name:"Noemi",sub:"",m:[
   ["Mon 16:00",0,"Good afternoon, this is Noemi from the Vetrina agency. I'll be at stand B14 tomorrow at 8:30."],
   ["Mon 16:05",1,"Perfect, ask for Marta."],
   ["Thu 16:20",0,"Thanks, it was a pleasure working with you. The invoice will come from the agency."]]},
  {id:"ele",name:"Ele ❤",sub:"",m:[
   ["Wed 19:40",0,"Dad, will you bring me the small panettone from the station?"],
   ["Wed 19:42",1,"Promise."],
   ["Wed 19:43",0,"And are you coming to my match on Saturday?"],
   ["Wed 19:44",1,"Of course, captain."]]}
 ],
 lists:{
  auto:[
   {id:"x0",g:"Now",title:"Home garage, Piacenza",sub:"Parked since Thu 19:00",meta:"Current location",body:"The vehicle has been in the home garage since Thursday at 19:00."},
   {id:"x1",g:"History",title:"Departure from Piacenza",sub:"Tue 18 · 09:40",meta:"Movement",body:"The vehicle leaves the home garage at 09:40 on Tuesday 18."},
   {id:"x2",g:"History",title:"Bologna, Via Mazzini area",sub:"Tue 18 · 11:15",meta:"Long stop",body:"Parked on the street from Tuesday 11:15 to Wednesday 21:10."},
   {id:"x3",g:"History",title:"Bologna, Hotel Portico Rosso",sub:"Wed 19 · 21:25",meta:"Parking",body:"Parked in the hotel car park, Santo Stefano area, from Wednesday 21:25 to Thursday 17:10."},
   {id:"x4",g:"History",title:"Return to Piacenza",sub:"Thu 20 · 19:00",meta:"Movement",body:"Left Bologna at 17:10, arrived in the garage at 19:00."}],
  treni:[
   {id:"r1",g:"Your tickets",title:"Piacenza → Milano Centrale",sub:"Tue 18 · 07:12 - 08:05",meta:"Used",body:"Fast regional, 1 adult.\nDeparts 07:12, arrives 08:05.\nTicket validated on board."},
   {id:"r2",g:"Your tickets",title:"Milano Centrale → Piacenza",sub:"Thu 20 · 18:20 - 19:13",meta:"Used",body:"Fast regional, 1 adult.\nDeparts 18:20, arrives 19:13.\nTicket validated on board."},
   {id:"r3",g:"History",title:"No other trips in November",sub:""}],
  mail:[
   {id:"m1",title:"Hotel Portico Rosso",sub:"Booking confirmation",meta:"17 November",body:"Double room, 2 guests, night of 19 November.\nIn the name of: Sala Davide.\nPaid with card ending in 7731.\nChecked in Wednesday 19 at 21:30.\nBologna, Santo Stefano area."},
   {id:"m2",title:"Hotel Fiera Nord",sub:"Booking confirmation",meta:"3 November",body:"Tecnopack company booking for Sala Davide.\nNights of 18 and 19 November, Rho.\nPaid with company card."},
   {id:"m3",title:"Vetrina Agency",sub:"Hostess invoice",meta:"20 November",body:"Trade fair hostess service, Ms Noemi.\n€140.00 per day for 3 days, hours 8:30 - 18.\nPayment within 30 days."},
   {id:"m4",title:"Packaging Trade Fair",sub:"Exhibitor pass",meta:"10 November",body:"Tecnopack, hall 7, stand B14.\nRegistered exhibitors: Sala Davide, Brambilla Marta.\nRecorded entries: Tuesday, Wednesday and Thursday."},
   {id:"m5",title:"Al Naviglio Vecchio",sub:"Booking confirmed",meta:"18 November",body:"Wednesday 19 at 20:30, table for 6.\nIn the name of Tecnopack."}],
  map:[
   {id:"g1",g:"Timeline · Tuesday 18",title:"Milano Centrale",sub:"08:05",meta:"Arrival",body:"Arrived at the station at 08:05."},
   {id:"g2",g:"Timeline · Tuesday 18",title:"Rho Fiera",sub:"08:50 - 18:30",meta:"Visit",body:"At the fair all day."},
   {id:"g3",g:"Timeline · Wednesday 19",title:"Rho Fiera",sub:"08:30 - 18:40",meta:"Visit",body:"At the fair all day."},
   {id:"g4",g:"Timeline · Wednesday 19",title:"Navigli, a restaurant",sub:"20:25 - 22:40",meta:"Visit",body:"Arrived 20:25, left 22:40."},
   {id:"g5",g:"Timeline · Wednesday 19",title:"Hotel Fiera Nord, Rho",sub:"23:10",meta:"Arrival",body:"Arrived at the hotel at 23:10. No movement until 07:50."},
   {id:"g6",g:"Timeline · Thursday 20",title:"Rho Fiera",sub:"08:20 - 16:30",meta:"Visit",body:"At the fair until dismantling."},
   {id:"g7",g:"Places visited in 2025",title:"Bologna",sub:"No visits",body:"This phone has never been to Bologna this year."}],
  bank:[
   {id:"b0",g:"Cards",title:"Personal card",sub:"Ending in 2046"},
   {id:"b1",g:"November",title:"Neri Fabio, petrol and motorway",sub:"20 Nov · + €60.00"},
   {id:"b2",g:"November",title:"Station bar, Milano Centrale",sub:"20 Nov · − €6.50"},
   {id:"b3",g:"November",title:"Train tickets",sub:"17 Nov · − €19.60"},
   {id:"b4",g:"November",title:"Football school, Elena's fee",sub:"10 Nov · − €45.00"},
   {id:"b5",g:"November",title:"Tecnopack, salary",sub:"10 Nov · + €2,150.00"}],
  cal:[
   {id:"c1",g:"November",title:"Tue 18 - Thu 20 · Fair, Milano",sub:"All day",body:"Stand B14 with Marta. 07:12 train."},
   {id:"c2",g:"November",title:"Wed 19 · Client dinner",sub:"20:30",body:"Eng. Ferri and purchasing. Table for 6."},
   {id:"c3",g:"November",title:"Sat 22 · Ele's match",sub:"15:00",body:"Under 13. Bring the oranges."},
   {id:"c4",g:"November",title:"Sun 23 · Talk to F.",sub:"",body:"Enough."}],
  web:[
   {id:"w1",g:"History",title:"how to say no to a friend",sub:"Mon 22:10"},
   {id:"w2",g:"History",title:"is lying for a friend complicity",sub:"Thu 08:40"},
   {id:"w3",g:"History",title:"gift 12 year old girl football",sub:"Wed 13:05"},
   {id:"w4",g:"History",title:"navigli restaurant groups",sub:"Mon 11:20"},
   {id:"w5",g:"History",title:"trains piacenza milano centrale",sub:"10 Nov"}],
  note:[
   {id:"n1",title:"Fair",body:"Stand B14, hall 7.\nPrivate album: the stand number, written twice.\nThe note below: the time of the outbound train."},
   {id:"n2",title:"Things I can't tell Irene",lock:"note",body:"1. That Fabio had the car.\n2. That Katia was with him in Bologna.\n3. That I told Claudia he was with me.\nOn Sunday I'll talk to him. I'm not covering for him anymore."}],
  drive:[
   {id:"d1",title:"Fair expense report",sub:"Sheet",meta:"20 November",body:"Return train.\nHotel in Rho, two nights.\nClient dinner, 6 covers.\nNo fuel or motorway expenses."},
   {id:"d2",title:"Stand B14 shifts",sub:"PDF",meta:"12 November",body:"Davide and Marta: present Tuesday, Wednesday and Thursday, 9 to 6.\nHostess: 8:30 to 6."}],
  tel:[
   {id:"t1",title:"Fabio",sub:"Mon 21:35 · incoming, 6 min"},
   {id:"t2",title:"Irene",sub:"Wed 22:10 · missed"},
   {id:"t3",title:"Claudia",sub:"Thu 08:09 · missed"},
   {id:"t4",title:"Hotel Portico Rosso",sub:"Thu 11:18 · missed"},
   {id:"t5",title:"Ele ❤",sub:"Thu 18:10 · outgoing, 4 min"}]
 },
 photos:[
  {id:"p1",t:"Wed 17:42",title:"The stand",sc:"stand"},
  {id:"p2",t:"Wed 21:48",title:"Client dinner",sc:"dinner"},
  {id:"p3",t:"Tue 09:30",title:"With Marta",sc:"selfie"},
  {id:"p4",t:"Thu 18:02",title:"Promise kept",sc:"pan"},
  {id:"h1",t:"Wed 23:05",title:"From Fabio",sc:"fab",lock:"album"},
  {id:"h2",t:"Thu 07:45",title:"Receipt",sc:"rho",lock:"album"}],
 pins:{note:"0712",album:"1414"},lockName:{note:"Protected note",album:"Private album"},
 qs:[
  {q:"Let's start with him. What time did Davide arrive at Milano Centrale on Tuesday 18?",all:["805"],show:"At 08:05",hint:"There's an app with the train tickets.",news:"The ticket was validated on board: on Tuesday morning Davide was on that train."},
  {q:"And the car? When it left the garage in Piacenza, how many minutes had Davide already been in Milano?",a:["95","95 minuti|95 minutes","95 min","1 ora e 35|1 hour 35","1 ora e 35 minuti|1 hour 35 minutes","un'ora e 35|an hour and 35","un'ora e 35 minuti|an hour and 35 minutes","1h35"],show:"95 minutes",hint:"Compare the train's arrival time with the first line of the FindMyCar history.",news:"The car moved when he was already at the fair. Someone else was driving."},
  {q:"Which city did the car spend Wednesday night in?",any:["bologna"],show:"In Bologna",hint:"The tracker history.",news:"In the Hotel Portico Rosso car park, Santo Stefano area. So far Irene is right."},
  {q:"The hotel confirmation is in Davide's name. Which card was it paid with? Write the last four digits.",a:["7731"],show:"Card ending in 7731",hint:"It's written in the confirmation.",news:"Davide's card ends in 2046. Someone else paid for that room."},
  {q:"Where did Davide really sleep on Wednesday night? Write the name of the hotel.",any:["fieranord","fiera nord"],show:"At Hotel Fiera Nord, in Rho",hint:"Maps records the last arrival of the day.",news:"At 23:10 his phone enters a hotel in Rho and doesn't move until morning."},
  {q:"We need proof the phone was with him. What time was the photo of Wednesday's dinner taken?",all:["2148"],show:"At 21:48",hint:"Every photo in the Gallery has a time.",news:"A table full of clients on the Navigli. Davide is in the photo."},
  {q:"How many minutes before that photo did someone check in in Bologna under his name?",a:["18","18 minuti|18 minutes","diciotto|eighteen","18 min"],show:"18 minutes before, at 21:30",hint:"The check-in time is in the hotel confirmation.",news:"Nobody gets from Bologna to Milano in eighteen minutes. Someone in Bologna was using his name."},
  {q:"Who had the car? Write first and last name.",all:["fabio","neri"],show:"Fabio Neri",hint:"The first name is in a chat, the surname in a transfer.",news:"His friend Fabio. Now that you know who he was talking to, you've recovered the 4 deleted messages: they're in his chat.",unlock:"fab"},
  {q:"\"Cover for me again\". How many other times had Davide already covered for him?",a:["2","due|two","2 volte|2 times","due volte|twice"],show:"Twice: in June and September",hint:"Davide says so himself in the recovered messages.",news:"This is the third. Davide had promised himself he'd stop, and he didn't."},
  {q:"Who was the woman in the Bologna room? Write the name.",any:["katia"],show:"Katia",hint:"Fabio mentions her twice.",news:"Katia was celebrating her birthday. She doesn't appear anywhere else in the phone: Davide doesn't even know her."},
  {q:"Fabio is married. At what time on Thursday did Davide lie to his wife Claudia?",all:["814"],show:"At 08:14",hint:"Claudia wrote to him to find out where her husband was.",news:"\"He's here at the stand.\" Davide isn't cheating, but he lied twice in the same morning: to Claudia and to Irene."},
  {q:"Sabrina writes about an item left \"in your room\". What is it?",any:["caricabatter|charger","caricatore|charging"],show:"A charger",hint:"Read the chat with Sabrina.",news:"Sabrina works at reception in Bologna. Davide replies that \"Mr Neri\" will come by: he knows perfectly well whose it is."},
  {q:"Let's move on to the others. Which stand did Davide work at with Marta?",a:["b14","b 14","stand b14","b-14"],show:"Stand B14",hint:"It's in the notes, the pass and the chats.",news:"Marta Brambilla is his colleague. Every evening she went back to Monza, and the photo together was taken at the stand."},
  {q:"Eng. Ferri thanks him \"for the evening\". How many people were at that dinner?",a:["6","sei|six","6 persone|6 people","sei persone|six people"],show:"Six",hint:"She says so, and so do the restaurant and the calendar.",news:"Engineer Giulia Ferri is a client. The whole purchasing department was at the dinner."},
  {q:"And Noemi? How much did her work at the fair cost in total?",a:["420","420,00","420 euro|420 euros","420€","420,00 €"],show:"€420: three days at 140",hint:"There's an invoice from the agency with the daily rate.",news:"Noemi is the stand hostess, paid by the company through an agency."},
  {q:"Who is \"Ele ❤\" to Davide?",any:["figlia|daughter"],show:"His daughter Elena",hint:"Look at what she calls him.",news:"Elena is twelve, plays football and wanted the small panettone from the station."},
  {q:"The receipt from the Rho hotel is in the private album. How many guests are recorded in the room?",a:["1","uno|one","un ospite|one guest","1 ospite|1 guest","una persona|one person","solo lui|just him"],show:"One",hint:"The album code is the stand number, written twice.",news:"A room for one, two nights. The album also has the photo Fabio sent him from Bologna."},
  {q:"The protected note lists what he can't tell Irene. On which day did he decide to talk to Fabio?",any:["domenica|sunday"],show:"Sunday",hint:"The note's code is the time of the outbound train.",news:"\"I'm not covering for him anymore.\" He wrote it in the calendar too, with a single word: enough."},
  {q:"On which of the three days was Davide in Bologna? If none, write NONE.",any:["nessun|none|no day","mai|never"],show:"None",hint:"Maps also keeps a list of places visited during the year.",news:"His phone has never been to Bologna. Only his car was there."},
  {q:"Who is really cheating in this story? Write the name.",any:["fabio"],show:"Fabio",hint:"Who booked, paid and slept in Bologna?",news:"Fabio is cheating on Claudia. Davide lent him his car, his name and a lie."},
  {q:"The verdict for Irene.",o:[["t","Cheating"],["n","Not cheating"],["a","Hiding something else"]],a:"a",show:"Hiding something else",hint:"Davide doesn't have another woman, but he isn't innocent.",news:""}],
 win:{title:"Davide isn't cheating on Irene. He's covering for someone who is.",
  steps:["Davide took the 07:12 train and stayed in Milano for three days: fair, client dinner, single room at the hotel in Rho.","The car left the garage at 09:40, when he'd already been in Milano for 95 minutes. His friend Fabio Neri was driving it.","Fabio booked in Bologna in Davide's name and paid with his own card. Katia was with him.","On Thursday at 08:14 Davide lied to Claudia, Fabio's wife. It was the third time he'd covered for him.","Marta is his colleague, Eng. Ferri a client, Noemi the hostess, Sabrina the receptionist and Ele is his daughter."],
  end:"Irene sighs, then stops. \"So he lied to me about the car to protect Fabio.\" She picks up the phone. \"Claudia is a friend of mine. Now I'm the one with the problem.\""}
};
LIB.tune(4,e=>{
 LIB.clean(e);e.map=LIB.nopins(e.map);
 e.lists.mail.find(x=>x.id==="m1").lock="hot";
 e.pins={album:"1414",hot:"0714",note:"0131"};
 e.locks={album:{hint:"Our stand, written twice."},hot:{name:"Protected mail",hint:"The hall, then the stand without the letter."},note:{hint:"The guests in my room, with the zero, then the end of the card used in Bologna."}};
 e.spots=[
  {id:"s1",x:28,y:48,label:"Rho Fiera",title:"Rho Fiera",sub:"Hall 7",body:"Packaging trade fair, Tuesday to Thursday, 9 to 6."},
  {id:"s2",x:52,y:72,label:"Hotel Fiera Nord",title:"Hotel Fiera Nord",sub:"Rho · ★ 3.6",body:"Review: \"Handy for the fair. The single rooms are tiny.\""},
  {id:"s3",x:120,y:196,label:"Al Naviglio Vecchio",title:"Al Naviglio Vecchio",sub:"Navigli · ★ 4.4",body:"On Wednesday evening a table for six in the name of a packaging company."},
  {id:"s4",x:344,y:84,label:"Bologna",title:"Hotel Portico Rosso",sub:"Bologna, Santo Stefano · ★ 4.2",body:"Review: \"On Wednesday evening a couple arrived in a car with Piacenza plates. He didn't take his sunglasses off even at reception.\""}];
 LIB.hints(e,["The train journey has a time.","Compare the train and the garage.","The car remembers where it spent the night.","A card that isn't his.","Davide's phone remembers where he slept.","A photo with a time.","Compare two times.","Someone paid him back for the petrol.","A friend asks him to cover for him, again.","A name in a locked note.","A lie to his friend's wife.","A colleague left something behind.","Where was he working?","A business dinner.","A service paid by the day.","A heart next to a name.","The hotel receipt is hidden.","Davide wrote down when to speak.","On which day was he in Bologna?","Who's really cheating?","The verdict."]);
});
})();
