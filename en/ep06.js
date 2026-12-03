(function(){
/* episodio 6: Il regalo sbagliato (Roma). Soluzione: Tradisce, con la collega Livia Serra. Il reso riguarda un orologio, non la collana. */
const SC={
 box:()=>LIB.gift("#1f3a66","Gioielleria Aurelia"),
 team:()=>LIB.group(5,"Studio Ferrante · Christmas photo","#55606b"),
 fam:()=>LIB.two("#8fb3c9","#7a3b5a","#2f6b4f","With Chiara, dance recital"),
 reso:()=>LIB.doc("Gioielleria Aurelia · RETURN","#7a3b5a",["Receipt no. 4471","Wristwatch","Return of 10 November","Refund: €240.00"]),
 neck:()=>LIB.obj("#cfe0ea","📿","\"I wear it under my lab coat\""),
 card:()=>LIB.doc("Card","#b0764a",["To my L.,","for our eight months.","P."])
};
const MAP=LIB.map({name:"Stylised map of Roma",
 water:[["M150 0Q130 60 170 100Q200 140 160 190Q140 230 170 260",13]],
 parks:[`<ellipse cx="250" cy="40" rx="50" ry="26" fill="#d7e2c9"/>`,`<ellipse cx="60" cy="180" rx="44" ry="30" fill="#d7e2c9"/>`],
 roads:["M180 110H380","M230 30V240","M300 60V230","M190 170H360","M20 90H140","M90 40V150","M40 220H150"],
 extra:`<circle cx="106" cy="92" r="9" fill="#b0764a"/><ellipse cx="270" cy="160" rx="13" ry="9" fill="none" stroke="#b0764a" stroke-width="4"/>`,
 labels:[[92,78,"San Pietro"],[56,60,"Prati"],[232,24,"Villa Borghese"],[308,52,"Parioli"],[246,150,"Colosseo"],[196,104,"Centre"],[36,172,"Monteverde"],[180,214,"Trastevere"],[330,224,"San Giovanni"],[124,30,"Tevere"]],
 pins:[[330,70,"#33658a","Home",9,4],[70,100,"#33658a","Practice",-44,4],[70,206,"#d43d55","Tue and Thu evening",9,4],[214,128,"#56666e","gioielleria",9,4]]});

EPISODES[6]={...LIB.apps("msg tel mail web gal map cal note bank drive"),
 n:6,timer:1800,map:MAP,scenes:SC,owner:"Paolo Ferrante",time:"07:10",date:"Fri 14 Nov",homeDate:"Friday 14 November",
 brief:"Anna has brought you the phone of her husband Paolo, 45, a dentist with a practice in Prati, Roma. He's at the pool until eight, like every Friday.",
 quote:"\"In his coat I found a receipt from a jeweller's: a necklace. I haven't received any necklace. I asked him and he showed me a second receipt: a return. He says it was for me, that he got the wrong model and took it back. It all seems fine. So why don't I believe it?\"",
 chats:[
  {id:"anna",name:"Anna",sub:"Wife",m:[
   ["Tue 19:05",1,"Practice dinner tonight, don't wait for me."],
   ["Tue 19:06",0,"Again? Fine."],
   ["Thu 19:10",1,"Another work dinner, with the suppliers. I'll be late."],
   ["Thu 23:55",0,"Are you still out?"]]},
  {id:"marzia",name:"Marzia",sub:"",m:[
   ["Mon 17:40",0,"Doctor, a reminder that tomorrow the practice is closed all day for pest control. I've rescheduled the patients."],
   ["Mon 17:45",1,"Thanks Marzia."],
   ["Wed 09:10",0,"I'm booking the practice dinner for Friday the 28th, it works for everyone."],
   ["Wed 09:12",1,"Perfect. You're a gem."]]},
  {id:"livia",name:"L. Serra",sub:"",m:[
   ["Mon 12:30",0,"Is the 3 o'clock patient yours or mine?"],
   ["Mon 12:31",1,"Yours. I've got Mrs Conti's dentures."],
   ["",2,"5 messages deleted."],
   ["Fri 7 · 20:15",0,"It's beautiful. You shouldn't have.","liv"],
   ["Fri 7 · 20:16",1,"I had to. Eight months, since that conference in Firenze in March.","liv"],
   ["Fri 7 · 20:18",0,"I'll wear it under my lab coat, so nobody asks.","liv"],
   ["Tue 23:50",0,"Tonight was perfect. Il Glicine is our place.","liv"],
   ["Wed 07:30",1,"Thursday again. I'll tell Anna it's the suppliers.","liv"]]},
  {id:"conti",name:"Mrs Conti",sub:"",m:[
   ["Tue 10:20",0,"Dear doctor ❤ the new dentures are wonderful. I can eat walnuts again!"],
   ["Tue 10:25",1,"I'm so glad, madam. Go easy on the walnuts."],
   ["Tue 10:26",0,"On Saturday I'm turning 81 and I'll bring you cannoli ❤❤"]]},
  {id:"giulia",name:"Giulia",sub:"",m:[
   ["Wed 11:00",0,"Good morning doctor, it's Giulia from Dentalnova. Shall I drop by on Thursday at 1 with the new implant catalogue?"],
   ["Wed 11:20",1,"Thursday at 1 is fine, ten minutes."],
   ["Thu 13:20",0,"Thanks for your time. I'll leave the samples at reception."]]},
  {id:"robi",name:"Robi",sub:"",m:[
   ["Sun 2 Nov",1,"I got Mum a watch for her birthday but she's not keen. Should I change it?"],
   ["Sun 2 Nov",0,"Little brother, Mum wants money for the cruise, forget the watch. Take it back."],
   ["Mon 10 Nov",1,"Return done."]]},
  {id:"chiara",name:"Chiara ❤",sub:"",m:[
   ["Thu 16:00",0,"Dad, are you coming to the recital on Saturday? Mum says you always have dinners."],
   ["Thu 16:10",1,"I'll be there on Saturday, promise."]]}
 ],
 lists:{
  mail:[
   {id:"m1",title:"Gioielleria Aurelia",sub:"Your order is ready",meta:"6 November",body:"Gold necklace with teardrop pendant: €890.00.\nEngraving requested on the back of the pendant: \"L.\"\nReady for collection in store from Friday 7 November.\nElena, Gioielleria Aurelia"},
   {id:"m2",title:"Gioielleria Aurelia",sub:"Return confirmation",meta:"10 November",body:"Return of receipt no. 4471: wristwatch, €240.00.\nRefund to your card within three days.\nEngraved items cannot be returned."},
   {id:"m3",title:"Trattoria Il Glicine",sub:"Booking confirmed",meta:"12 November",body:"Table for two, Thursday 13 November at 20:45.\nIn the name of Ferrante. The usual table on the veranda."},
   {id:"m4",title:"Dentalnova",sub:"Implant catalogue",meta:"12 November",body:"Dear doctor, please find the catalogue attached.\nGiulia Marini, Dentalnova representative"}],
  map:[
   {id:"g1",g:"Timeline · Tuesday 11",title:"Home, Parioli",sub:"until 19:40",meta:"Visit",body:"At home all day, until 19:40."},
   {id:"g2",g:"Timeline · Tuesday 11",title:"Monteverde, a trattoria",sub:"20:30 - 22:20",meta:"Visit",body:"Arrived 20:30."},
   {id:"g3",g:"Timeline · Tuesday 11",title:"Monteverde, a building three hundred metres away",sub:"22:30 - 23:40",meta:"Visit",body:"Until 23:40. Then back to Parioli."},
   {id:"g4",g:"Timeline · Thursday 13",title:"Monteverde, the same trattoria",sub:"20:40 - 22:30",meta:"Visit",body:"Same table, same time."},
   {id:"g5",g:"Timeline · Friday 7",title:"Jeweller's, in the centre",sub:"13:10 - 13:25",meta:"Visit",body:"Fifteen minutes in the shop."}],
  bank:[
   {id:"b1",g:"November",title:"Trattoria Il Glicine",sub:"13 Nov · − €104.00"},
   {id:"b2",g:"November",title:"Trattoria Il Glicine",sub:"11 Nov · − €96.00"},
   {id:"b3",g:"November",title:"Gioielleria Aurelia, refund",sub:"10 Nov · + €240.00"},
   {id:"b4",g:"November",title:"Gioielleria Aurelia",sub:"7 Nov · − €890.00"},
   {id:"b5",g:"November",title:"Gioielleria Aurelia",sub:"1 Nov · − €240.00"},
   {id:"b6",g:"October",title:"Trattoria Il Glicine",sub:"21 Oct · − €88.00"}],
  cal:[
   {id:"c1",g:"November",title:"Tue 11 · Practice dinner",sub:"20:30",body:"No guests."},
   {id:"c2",g:"November",title:"Thu 13 · Suppliers' dinner",sub:"20:45",body:"No guests."},
   {id:"c3",g:"November",title:"Sat 15 · Chiara's recital",sub:"17:00",body:"Don't miss it."},
   {id:"c4",g:"November",title:"Fri 28 · Practice dinner",sub:"20:30",body:"Created by Marzia. Guests: the whole practice."}],
  web:[
   {id:"w1",g:"History",title:"gold teardrop pendant necklace engraving",sub:"2 Nov"},
   {id:"w2",g:"History",title:"can you return an engraved piece of jewellery",sub:"8 Nov"},
   {id:"w3",g:"History",title:"trattoria monteverde veranda",sub:"20 Oct"}],
  note:[
   {id:"n1",title:"Misc",body:"Chiara's recital on Saturday.\nPrivate album: the price of the necklace, with a zero in front.\nThe note below: the day of the real practice dinner and the day of the return."},
   {id:"n2",title:"If Anna finds the receipt",lock:"note",body:"Say the necklace was for her.\nSay it was the wrong model.\nShow her the return: she won't read what's written on it."}],
  drive:[
   {id:"d1",title:"Practice contact list",sub:"Sheet",meta:"September",body:"Marzia Leoni, reception, lives in San Giovanni.\nDr Livia Serra, orthodontist, lives in Monteverde.\nIvana Russo, hygienist, lives in Ostia."},
   {id:"d2",title:"Conferences 2025",sub:"PDF",meta:"January",body:"Firenze, 14 - 16 March: attending Dr Ferrante and Dr Serra."}],
  tel:[
   {id:"t1",title:"L. Serra",sub:"Thu 23:58 · outgoing, 9 min"},
   {id:"t2",title:"Anna",sub:"Thu 23:50 · missed"},
   {id:"t3",title:"Gioielleria Aurelia",sub:"6 Nov · incoming, 1 min"}]
 },
 photos:[
  {id:"p1",t:"Fri 7",title:"Package",sc:"box"},
  {id:"p2",t:"Dec 2024",title:"The practice",sc:"team"},
  {id:"p3",t:"giu",title:"With Chiara",sc:"fam"},
  {id:"p4",t:"Mon 10",title:"Return",sc:"reso"},
  {id:"h1",t:"Fri 7 · 20:14",title:"From L.",sc:"neck",lock:"album"},
  {id:"h2",t:"Fri 7",title:"Card",sc:"card",lock:"album"}],
 pins:{note:"2810",album:"0890"},
 qs:[
  {t:"890",q:"Let's start with the receipt. How much did the necklace cost?",a:["890","890,00","890 euro|890 euros","890€","890,00 €"],show:"890 €",hint:"There's an email from the jeweller's and a charge in Bank.",news:"A gold necklace with a teardrop pendant, collected on Friday the 7th."},
  {t:"L",q:"The jeweller engraved the pendant. Which letter?",a:["l","l."],show:"\"L.\"",hint:"It's in the email saying the order is ready.",news:"His wife is called Anna. The pendant has an L."},
  {t:"orologio",q:"Now the return he showed Anna. Which item was returned?",any:["orologio|watch"],show:"A wristwatch",hint:"Read the return confirmation to the end.",news:"The return is real, but it's for another purchase. The engraved necklace can't even be returned."},
  {t:"650",q:"How many euros' difference is there between the necklace and the returned item?",a:["650","650,00","650 euro|650 euros","650€"],show:"650 €",hint:"Subtract the refund from the price of the necklace.",news:"Anna saw the word \"return\" and not the amount. That's exactly what Paolo wanted."},
  {t:"sorella",q:"Who was the watch for? Robi explains. Who is Robi to Paolo?",any:["sorella|sister"],show:"His sister",hint:"Look at what she calls him.",news:"The watch was for their mother's birthday. Robi is his sister Roberta: first name off the list."},
  {t:"disinfestazione",q:"On Tuesday the 11th Paolo wrote \"practice dinner\". Why was the practice closed that day?",any:["disinfest|pest"],show:"For pest control",hint:"The receptionist says so.",news:"Practice closed all day, patients rescheduled. No work dinner."},
  {t:"28",q:"What day of the month is the practice dinner really?",all:["28"],show:"Friday 28 November",hint:"Marzia booked it, and it's in the calendar with the guests.",news:"Marzia is the receptionist and organises everything openly. Second name off the list."},
  {t:"Monteverde",q:"So where did he spend Tuesday evening? Write the neighbourhood.",any:["monteverde"],show:"In Monteverde",hint:"Maps keeps the timeline.",news:"A trattoria, then a building three hundred metres away until 23:40."},
  {t:"200",q:"How much did he spend at that trattoria over the two evenings this week?",a:["200","200,00","200 euro|200 euros","200€"],show:"200 €",hint:"There are two payments in November in Bank. The October one doesn't count.",news:"Table for two, \"the usual\", on the veranda. He's known the place for a while."},
  {t:"Livia Serra",q:"Who from the practice lives in Monteverde? Write first and last name.",all:["livia","serra"],show:"Dr Livia Serra",hint:"The practice contact list is in Drive.",news:"The orthodontist. Now that you know who \"L.\" is, you've recovered the 5 deleted messages in her chat.",unlock:"liv"},
  {t:"camice",q:"Where does Livia wear the necklace so nobody asks questions? Under her...",any:["camice|coat|lab coat|scrubs"],show:"Under her lab coat",hint:"She writes it in the recovered messages.",news:"The necklace is around a colleague's neck, every day, two metres from Marzia."},
  {t:"marzo",q:"How long has it been going on? In which month did it start?",any:["marzo|march"],show:"In March, at a conference in Firenze",hint:"Paolo says so when he gives her the necklace. Drive confirms the conference.",news:"Eight months. The gift was celebrating exactly that."},
  {t:"81",q:"Let's check the others. Mrs Conti sends him hearts. How old is she turning on Saturday?",a:["81","ottantuno|eighty-one","81 anni|81 years"],show:"81",hint:"She writes it herself.",news:"A patient with new dentures, in love only with walnuts."},
  {t:"Dentalnova",q:"And Giulia? Which company does she work for?",any:["dentalnova"],show:"Dentalnova",hint:"She introduces herself in the first message.",news:"A rep with the implant catalogue. Ten minutes, at one, at the practice."},
  {t:"8",q:"The gift card is in the private album. How many months is it celebrating?",a:["8","otto|eight","8 mesi|8 months","otto mesi|eight months"],show:"Eight",hint:"The album code is the price of the necklace with a zero in front.",news:"\"To my L.\" The album also has the photo Livia sent him wearing the necklace."},
  {t:"the return",q:"The protected note is his plan. What does he have to show Anna?",any:["reso|return"],show:"The return",hint:"The code is made of two days: the real practice dinner and the return.",news:"\"She won't read what's written on it.\" He'd prepared the excuse before he was even found out."},
  {t:"Livia",q:"Marzia, Livia, Mrs Conti, Giulia, Robi, Elena from the jeweller's, Chiara. Who is Paolo's lover? If none, write NONE.",any:["livia","serra"],show:"Livia Serra",hint:"Who wears an L. around her neck?",news:"Six innocent explanations and a necklace."},
  {t:"t",q:"The verdict for Anna.",o:[["t","Cheating"],["n","Not cheating"],["a","Hiding something else"]],a:"t",show:"Cheating",hint:"There's another person.",news:""}],
 win:{title:"Paolo is cheating on Anna. With Livia Serra.",
  steps:["The €890 necklace has an \"L.\" engraved: it's for Dr Livia Serra, the practice orthodontist.","The return he showed Anna is for a €240 watch, bought for his mother.","On Tuesday the practice was closed for pest control: the \"practice dinner\" was a table for two in Monteverde, where Livia lives.","The affair began in March, at a conference in Firenze.","Marzia is the receptionist, Mrs Conti an 81-year-old patient, Giulia a rep, Robi his sister, Chiara his daughter."],
  end:"Anna rereads the return confirmation. \"Wristwatch,\" she says. \"All I had to do was read.\" She gets up. \"Chiara's recital is on Saturday. He's going, alone. I have an appointment with a lawyer.\""}
};
LIB.tune(6,e=>{
 LIB.clean(e);e.map=LIB.nopins(e.map);
 const d1=e.lists.drive.find(x=>x.id==="d1");d1.lock="rub";d1.body+="\nLivia Serra's address: via Ozanam 31.";
 e.pins={album:"0890",rub:"4471",note:"0831"};
 e.locks={album:{hint:"The price of that gift, with the zero."},rub:{name:"Protected file",hint:"The number of the return receipt."},note:{hint:"The months written on the card, with the zero, then her house number."}};
 e.spots=[
  {id:"s1",x:70,y:206,label:"Il Glicine",title:"Trattoria Il Glicine",sub:"Monteverde · ★ 4.5",body:"Review: \"On Tuesday and Thursday evenings it's always the same two, him in a jacket, her with her hair up. Table at the back.\""},
  {id:"s2",x:214,y:128,label:"Gioielleria Aurelia",title:"Gioielleria Aurelia",sub:"Centre · ★ 4.8",body:"Same-day engraving. Returns accepted within ten days, with receipt."},
  {id:"s3",x:70,y:100,label:"Studio Ferrante",title:"Ferrante dental practice",sub:"Parioli",body:"Six people at the practice, including dentists, hygienists and reception."}];
 LIB.hints(e,["A receipt says how much.","The pendant bears a mark.","A return says something else.","Work out the difference.","A sibling explains the watch.","Tuesday's excuse doesn't hold up.","Someone else organised the real dinner.","The phone remembers where it's been.","Add up the two evenings.","The practice contact list is locked.","Where do you wear jewellery without being noticed?","Since when?","An affectionate patient.","A sales rep.","A hidden card.","Paolo's plan is written down.","Go back over who they all are.","The verdict."]);
});
})();
