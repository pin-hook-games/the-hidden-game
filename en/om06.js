(function(){
/* Omicidi 6: Diretta interrotta (Milano). Soluzione: il manager Fabrizio. Tratteneva 2.250 € al mese dallo sponsor e Niko stava per portare i contratti a un commercialista. */
const SC={
 set:()=>LIB.obj("#231a2e","🎮","The setup, Friday 20:55"),
 mum:()=>LIB.two("#8fb3c9","#7a3b5a","#2f6b4f","With Mum, no degree but happy"),
 cup:()=>LIB.obj("#f0d9a0","🏆","Spring tournament, first place"),
 hate:()=>LIB.shot("xX_Reaper",["I'll find you and pull the plug on your stream","You're finished Niko"]),
 can:()=>LIB.obj("#1c1c20","🥫","\"For the champion. F.\" · 20:31"),
 con:()=>LIB.doc("ThunderCan · contract","#a02822",["Creator: Niko","Fee: €6,000 a month","Paid to: F. Riva agency","Sent by Giada, Thursday"])
};
const MAP=LIB.map({name:"Stylised map of Milano",
 water:[["M70 226Q110 200 150 176",7],["M150 176V250",7]],
 parks:[`<ellipse cx="120" cy="100" rx="26" ry="16" fill="#d7e2c9"/>`],
 roads:["M160 60A70 70 0 1 1 159 60","M160 130L40 50","M160 130H340","M160 130V20","M160 130L230 240","M160 130L60 220"],
 labels:[[172,126,"Duomo"],[170,28,"Central Station"],[86,96,"Sempione"],[90,212,"Navigli"],[236,236,"Porta Romana"],[262,120,"Città Studi"],[250,60,"Isola"]],
 pins:[[280,140,"#d43d55","Niko's home",-76,-8],[100,196,"#56666e","Tommy's pub",9,-8]]});

LIB.add(26,["Stream cut off","Niko's mother wants to know what happened live on stream","Milano"],{
 map:MAP,scenes:SC,owner:"Niko Ferri",time:"09:30",date:"Mon 17 Nov",homeDate:"Monday 17 November",
 appIds:"msg tel mail gal map cal note bank",extraApps:[["live","Stream","photo_camera","#a47bff,#5a3fd0"]],
 late:"The cyber police came to collect the phone. Niko's mother had to hand it over.",
 brief:"His mother has brought you the phone of Niko Ferri, 24, a streamer. On Friday evening he collapsed in front of four thousand viewers and died in the ambulance. The can he was drinking contained a substance that shouldn't have been there.",
 quote:"\"Everyone saw him fall off his chair. There's a user who'd been threatening him for months, and they're investigating him. But that evening Niko was nervous about something else: he'd told me \"Mum, on Saturday I'm sorting out a money thing\". He never made it to Saturday.\"",
 chats:[
  {id:"mamma",name:"Mum",sub:"",m:[
   ["Fri 18:10",1,"Mum, on Saturday I'm sorting out a money thing and then I'll take you out for lunch."],
   ["Fri 18:12",0,"What money thing? You're worrying me."],
   ["Fri 18:13",1,"Nothing serious. I've just figured something out."]]},
  {id:"fab",name:"Fabrizio",sub:"Manager",m:[
   ["Fri 17:00",0,"What time are you going live tonight?"],
   ["Fri 17:02",1,"At 9 as always."],
   ["Fri 17:05",0,"I'll drop by first to bring you something from the sponsor. Special edition, open it on stream."],
   ["",2,"3 messages deleted on Thursday night."],
   ["Thu 23:40",0,"Who sent you that contract?","fab"],
   ["Thu 23:42",1,"The sponsor. It's 6,000, not 3,750. On Saturday I'm taking everything to an accountant.","fab"],
   ["Thu 23:45",0,"Don't go to anyone. For fourteen months I've been like a big brother to you. I'll come by tomorrow and we'll talk, just you and me.","fab"]]},
  {id:"giada",name:"Giada ThunderCan",sub:"",m:[
   ["Thu 16:00",0,"Hi Niko, here's the copy of the contract you asked for. As you know it's 6,000 a month, transferred to your agency."],
   ["Thu 16:10",1,"To the agency. Of course. Thanks Giada."],
   ["Sat 09:00",0,"We've heard. We're devastated. One thing for the investigators: we didn't send any can on Friday. The black edition comes out in January and doesn't exist in the warehouse yet."]]},
  {id:"tommy",name:"Tommy",sub:"Flatmate",m:[
   ["Fri 17:30",0,"Bro I'll give you the rent on Monday, I swear. Tonight I'm at the pub until 2, don't wait up."],
   ["Fri 17:31",1,"Monday, Tommy. That's the third month."]]},
  {id:"sara",name:"Sara",sub:"",m:[
   ["Wed 22:00",0,"I watched your stream from Barcelona. You've got better since we split up, it almost annoys me."],
   ["Wed 22:05",1,"Come back from Erasmus and I'll tell you to your face."]]},
  {id:"vyper",name:"Vyper",sub:"",m:[
   ["Fri 12:00",0,"Tonight while you show off I'll be in Cologne winning the real tournament."],
   ["Fri 12:05",1,"Bring me a fridge magnet."]]},
  {id:"pini",name:"Dr Pini",sub:"",m:[
   ["Thu 18:00",1,"Good evening doctor, I need you to check two contracts that don't match. Can I come by on Saturday?"],
   ["Thu 18:20",0,"Saturday at 10 at the office. Bring both copies and the bank statements."]]}
 ],
 lists:{
  live:[
   {id:"x1",g:"Last stream",title:"Friday evening",sub:"Started 21:00 · cut off at 21:47",meta:"4,112 viewers",body:"Started at 21:00.\nAt 21:20 Niko opens a black can on stream: \"gift from the sponsor\".\nAt 21:47 the stream cuts off."},
   {id:"x2",g:"Moderation",title:"User xX_Reaper",sub:"Account suspended",meta:"Reports: 11",body:"The platform's reply to Niko's report: \"The account belongs to a minor under 14 living in Lecce. It has been suspended and the parents have been informed.\""}],
  mail:[
   {id:"m1",title:"F. Riva Agency",sub:"Monthly statement",meta:"1 November",body:"ThunderCan sponsorship fee as per contract: €3,750.\nAgency commission 20%: €750.\nNet to Niko: €3,000.\nMonthly payments so far: 14."},
   {id:"m2",title:"ThunderCan",sub:"Release schedule",meta:"ottobre",body:"Black edition: launch in January. No samples available before December."}],
  map:[
   {id:"g1",g:"Friday",title:"Home, Città Studi",sub:"All day",meta:"Visit",body:"The phone didn't leave home. The smart intercom records an entry at 20:30 and an exit at 20:38: \"Fabrizio\"."}],
  bank:[
   {id:"b1",g:"Income",title:"F. Riva Agency, net sponsorship",sub:"1 Nov · + €3,000.00"},
   {id:"b2",g:"Income",title:"F. Riva Agency, net sponsorship",sub:"1 Oct · + €3,000.00"},
   {id:"b3",g:"Outgoings",title:"Rent, Tommy's share paid up front",sub:"5 Nov · − €450.00"}],
  cal:[
   {id:"c1",g:"This week",title:"Fri · Live",sub:"21:00",body:""},
   {id:"c2",g:"This week",title:"Sat · Dr Pini",sub:"10:00",body:"Two contracts. Bank statements."}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the time the last stream cut off, four digits.\nNote below: the age of the user threatening me and the months of the contract, side by side."},
   {id:"n2",title:"Accounts",lock:"note",body:"The sponsor pays 6,000. Fabrizio always showed me 3,750.\nThat's 2,250 a month I've never seen.\nHe found me when I had two hundred viewers. That's why it hurts so much."}],
  tel:[
   {id:"t1",title:"Fabrizio",sub:"Thu 23:50 · incoming, 14 min"},
   {id:"t2",title:"Dr Pini",sub:"Thu 17:55 · outgoing, 3 min"}]
 },
 photos:[
  {id:"p1",t:"Fri 20:55",title:"Ready",sc:"set"},
  {id:"p2",t:"giu",title:"Mum",sc:"mum"},
  {id:"p3",t:"apr",title:"Trophy",sc:"cup"},
  {id:"p4",t:"ott",title:"The usual",sc:"hate"},
  {id:"h1",t:"Fri 20:31",title:"From Fabri",sc:"can",lock:"album"},
  {id:"h2",t:"Thu 16:05",title:"The real one",sc:"con",lock:"album"}],
 pins:{note:"1414",album:"2147"},
 events:[{id:"a",q:4,kind:"call",from:"Fabrizio",lines:["\"Signora, it's Fabrizio. How are you?\"","\"Listen, on Niko's phone there are contracts and agency stuff. I handle those, don't worry: bring it to me and I'll sort everything out.\"","\"Signora?\""]},
         {id:"b",q:9,kind:"sms",from:"Dr Pini",text:"Signora, I'm the accountant. Your son was supposed to bring me two contracts on Saturday. If you find them, keep them yourself and give them to no one else."}],
 qs:[
  {t:"21:47",q:"At what time did Friday's stream cut off?",all:["2147"],show:"At 21:47",hint:"Open the Stream app.",news:"Forty-seven minutes after it started, twenty-seven after he opened a black can."},
  {t:"14",q:"The user who was threatening him is called xX_Reaper. How old is he?",a:["14","quattordici|fourteen","14 anni|14 years"],show:"14",hint:"The platform replied to Niko's report.",news:"A kid from Lecce, suspended and reported to his parents. He's only scary in writing."},
  {t:"2 am",q:"His flatmate Tommy owes him three months' rent. Until what time was he working on Friday?",a:["2","le 2|2 am","alle 2|at 2","02:00","2:00","le due|two","due|2 in the morning"],show:"Until 2, at the pub",hint:"He writes it himself.",news:"He was behind a bar in the Navigli. Name to cross off."},
  {t:"Barcelona",q:"His ex, Sara: which city is she writing from?",any:["barcellona|barcelona","barcelona|barcellona"],show:"From Barcelona",hint:"Wednesday's message.",news:"On Erasmus. And his rival Vyper was in Cologne for a tournament."},
  {t:"Fabrizio",q:"Who came into Niko's home half an hour before the stream?",any:["fabrizio","manager"],show:"Fabrizio, the manager",hint:"Maps shows the intercom.",news:"From 20:30 to 20:38. Eight minutes, to bring \"something from the sponsor\"."},
  {t:"gennaio",q:"The sponsor wrote on Saturday. In which month does the black can really come out?",any:["gennaio|january"],show:"In January",hint:"Giada's message and the release schedule email.",news:"On Friday that can didn't exist in any warehouse. Someone prepared it. Now that you know, you've recovered the three deleted messages in the chat with Fabrizio.",unlock:"fab"},
  {t:"6000",q:"How much does the sponsor really pay each month?",a:["6000","6.000","6000 euro|6000 euros","6.000 euro|6,000 euros","6.000 €"],show:"6.000 €",hint:"Giada writes it on Thursday.",news:"Transferred to the agency, not to Niko."},
  {t:"3750",q:"And what figure does the agency statement show?",a:["3750","3.750","3750 euro|3750 euros","3.750 euro|3,750 euros","3.750 €"],show:"3.750 €",hint:"There's an email with the monthly statement.",news:"On that figure Fabrizio also took a 20% commission."},
  {t:"31500",q:"How many euros never reached Niko across all the monthly payments so far?",a:["31500","31.500","31500 euro|31500 euros","31.500 euro|31,500 euros","31.500 €"],show:"31.500 €",hint:"The monthly difference times the number of payments shown in the statement.",news:"Two thousand two hundred and fifty euros a month, for fourteen months."},
  {t:"sabato",q:"On which day was Niko supposed to bring the two contracts to the accountant?",any:["sabato|saturday"],show:"Saturday at 10",hint:"Chat with Dr Pini and Calendar.",news:"\"On Saturday I'm sorting out a money thing.\" Fabrizio found out on Thursday night."},
  {t:"domani",q:"In the recovered messages, when does Fabrizio say he'd come by?",any:["domani|tomorrow","venerd|friday"],show:"\"I'll come by tomorrow\": that is, Friday",hint:"Last recovered message.",news:"\"Don't go to anyone.\" And the next day he really did come by, with a can."},
  {t:"F",q:"The photo of the can is in the private album. What letter is the note signed with?",a:["f","f."],show:"\"F.\"",hint:"The album code is the time the stream cut off.",news:"\"For the champion. F.\" Niko photographed it at 20:31, just after receiving it."},
  {t:"2250",q:"In the protected note Niko does the maths. How many euros a month is he talking about?",a:["2250","2.250","2250 euro|2250 euros","2.250 euro|2,250 euros","2.250 €"],show:"€2,250 a month",hint:"The code: the age of the user threatening him and the months of the contract, side by side.",news:"\"He found me when I had two hundred viewers. That's why it hurts so much.\""},
  {t:"f",q:"Who did it?",o:[["r","xX_Reaper, the user threatening him"],["f","Fabrizio, the manager"],["t","Tommy, the flatmate"],["s","Sara, the ex"],["v","Vyper, the rival"],["g","Giada, from the sponsor"],["n","Nobody: he was taken ill"]],a:"f",show:"Fabrizio, the manager",hint:"Who brought the can and had everything to lose on Saturday?",news:""}],
 win:{title:"It was Fabrizio, the manager.",
  steps:["The sponsor paid €6,000 a month. Fabrizio declared 3,750 and kept the difference: €31,500 in fourteen months.","On Thursday Niko received the real contract and booked an appointment with an accountant for Saturday.","On Thursday night Fabrizio wrote to him \"don't go to anyone, I'll come by tomorrow\".","On Friday at 20:30 he came into the house with a can \"from the sponsor\" that the sponsor never produced.","The user threatening him is 14 and lives in Lecce. Tommy was at the pub, Sara in Barcelona, Vyper in Cologne."],
  end:"His mother looks at the photo of the can with the note. \"For the champion,\" she reads. \"He used to come to ours for Christmas dinner.\" She grips the phone. \"I'll take the two contracts to Dr Pini myself. And then to the police.\""}
});
LIB.tune(26,e=>{
 LIB.clean(e);e.map=LIB.nopins(e.map);
 e.lists.mail.find(x=>x.id==="m1").lock="age";
 e.pins={album:"2147",age:"2100",note:"6020"};
 e.locks={album:{hint:"The minute the stream went dark."},age:{name:"Protected mail",hint:"The time the stream started."},note:{hint:"The sponsor's real hundreds, then the agency's percentage."}};
 e.spots=[
  {id:"s1",x:280,y:140,label:"Niko's home",title:"Niko's home",sub:"Città Studi",body:"The smart intercom records the name and time of whoever comes in with the code."},
  {id:"s2",x:100,y:196,label:"Tommy's pub",title:"Pub where Tommy works",sub:"Closes at 2 · ★ 4.2",body:"Review: \"The curly-haired barman never stops, from seven till two.\""},
  {id:"s3",x:190,y:100,label:"Dr Pini",title:"Dr Pini's office",sub:"Accountant",body:"On Saturday morning Niko had an appointment here, with two contracts."}];
 LIB.hints(e,["The platform knows when it cut off.","The platform replied about that user.","The flatmate has a long shift.","The ex is writing from far away.","The intercom remembers who comes in.","The sponsor wrote on Saturday.","How much does the sponsor really pay?","The agency statement is locked.","Count the months.","An appointment in the calendar.","Recovered messages.","The photo of the can is hidden.","Niko did the maths.","Who was in the house before the stream, and who stood to lose?"]);
});
})();
