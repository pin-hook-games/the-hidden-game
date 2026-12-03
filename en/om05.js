(function(){
/* Omicidi 5: La badante (Padova). Soluzione: il nipote Carlo. Ha scambiato una compressa nel portapillole mentre Oksana era a fare la spesa. */
const SC={
 box1:()=>LIB.doc("Pill organiser · Monday evening","#2f6b4f",["EVENING compartment","2 round white","1 round pink","Photo from 20:00"]),
 box2:()=>LIB.doc("Pill organiser · Wednesday evening","#a02822",["EVENING compartment","2 round white","1 oblong white","Photo from 20:00"]),
 lina:()=>LIB.two("#f0d9a0","#7a3b5a","#777","With Mrs Lina, Prato della Valle"),
 dau:()=>LIB.obj("#cfe0ea","🎓","Katia, first year in Lviv"),
 rec:()=>LIB.doc("Supermarket · receipt","#55606b",["Wednesday 15:22","Milk, bread, apples, detergent","Total €18.40","Mrs Lina's card"]),
 pha:()=>LIB.doc("Farmacia al Santo · pick-ups","#33658a",["Tuesday 17:40","Sleeping pill, 30 tablets","Collected by: Carlo M.","Prescription: not from Dr Rizzi"])
};
const MAP=LIB.map({name:"Stylised map of Padova",
 water:[["M0 60Q120 40 200 70Q300 100 400 60",9],["M250 90Q270 160 240 260",7]],
 parks:[`<ellipse cx="170" cy="210" rx="34" ry="24" fill="#d7e2c9"/>`],
 roads:["M40 120H360","M100 30V240","M180 80V180","M300 100V240","M60 180H330"],
 labels:[[200,30,"Station"],[104,20,"Arcella"],[306,94,"Portello"],[190,112,"Centre"],[140,250,"Prato della Valle"],[190,150,"Il Santo"],[30,236,"Guizza"]],
 pins:[[130,160,"#d43d55","Lina's home",9,-8],[210,170,"#56666e","farmacia",9,16],[90,200,"#56666e","supermercato",9,16]]});

LIB.add(25,["The carer","Oksana's lawyer wants to prove it wasn't her","Padova"],{
 map:MAP,scenes:SC,owner:"Oksana Kovalenko",time:"15:40",date:"Mon 24 Nov",homeDate:"Monday 24 November",
 appIds:"msg tel mail gal map cal note bank",extraApps:[["farm","Pharmacy","fitness_center","#4fb3a5,#22705f"],["rec","Recorder","mic","#e2574c,#a02822"]],
 late:"The magistrate asked for the phone for the questioning. The lawyer had to take it away.",
 brief:"The lawyer has brought you the phone of Oksana Kovalenko, 47, carer for Mrs Lina Marchetti, who died in her sleep aged 84 on the night between Thursday and Friday. Tests found a sleeping pill in her blood that Lina wasn't supposed to take. The grandchildren are accusing Oksana, who is being questioned today.",
 quote:"\"Oksana prepared the medicines, she was alone in the house with her and had received a transfer of three thousand euros from the lady. For the family it's all clear. She says she's never seen that drug. She does have one habit, though: she photographs everything. Take a look.\"",
 chats:[
  {id:"paola",name:"Paola (Lina's daughter)",sub:"Toronto",m:[
   ["Mon 20:01",1,"[photo of the pill organiser] Monday evening, all taken."],
   ["Mon 20:30",0,"Thank you Oksana. From Toronto it feels like I'm there. Two photos a day, at 8 and at 20: don't skip one."],
   ["Wed 20:02",1,"[photo of the pill organiser] Wednesday evening. The lady says one tablet looks different, but I prepared them on Monday as always."],
   ["Wed 20:40",0,"It'll be a different brand. Go ahead and give it to her."]]},
  {id:"carlo",name:"Carlo (nephew)",sub:"",m:[
   ["Tue 19:00",0,"Oksana, tomorrow at 3 I'll drop by my aunt's. You go and do the shopping, no rush, I'll stay."],
   ["Tue 19:05",1,"Alright Mr Carlo. I'll be back by 4."],
   ["Fri 08:30",0,"What did you give her last night?? Answer!"],
   ["Fri 08:31",0,"Everyone knows about the transfer. Don't think you'll get away with it."]]},
  {id:"fede",name:"Federica (granddaughter)",sub:"",m:[
   ["Sun 16 · 18:00",0,"Oksana, from Milano I can't come down before Christmas. How's grandma?"],
   ["Sun 16 · 18:10",1,"Fine. She eats, she walks, she argues with the television."],
   ["Fri 10:00",0,"My brother is saying terrible things about you. I don't know what to think."]]},
  {id:"rizzi",name:"Dr Rizzi",sub:"",m:[
   ["Fri 07:40",1,"Doctor, the lady won't wake up. Come right away."],
   ["Fri 07:42",0,"On my way. Call 118."],
   ["Fri 15:00",0,"Oksana, for the record: I never prescribed Lina a sleeping pill. With her heart medicines it was forbidden, and she knew it."]]},
  {id:"bort",name:"Mr Bortolin",sub:"",m:[
   ["Mon 11:00",0,"Good morning, confirming next Monday's viewing for the sale of the house for Mrs Lina. Then I'll take her to see Villa Serena myself."],
   ["Mon 11:05",1,"I'll let her know. She's very pleased."],
   ["Tue 10:30",0,"This morning on the drive I ran into the nephew Carlo and mentioned the viewing. He pulled a face. I hope I didn't put my foot in it."]]},
  {id:"tono",name:"Mr Tono (neighbour)",sub:"",m:[
   ["8 Nov",0,"Tell the lady I'll cut the hedge when I'm back. Since the 10th I've been in hospital for my hip, three weeks."],
   ["8 Nov",1,"Get well soon Mr Tono."]]}
 ],
 lists:{
  farm:[
   {id:"x1",g:"Marchetti family account · pick-ups",title:"Sleeping pill, 30 tablets",sub:"Tue 17:40 · collected by Carlo M.",meta:"With authorisation",body:"Collected on Tuesday at 17:40 by Carlo Marchetti, with the family authorisation.\nPrescription from an out-of-hours doctor, not Dr Rizzi.\nOblong white tablet."},
   {id:"x2",g:"Marchetti family account · pick-ups",title:"Heart medication, monthly",sub:"3 Nov · collected by Oksana K.",meta:"Prescription Dr Rizzi",body:"Two round white tablets and one round pink every evening."}],
  rec:[
   {id:"r0",g:"Memo",title:"1 protected recording",sub:"\"For Paola\"",meta:"To open",body:"Recorded on Monday at Mrs Lina's request.\nTo listen to it you need to know what it's about."},
   {id:"r1",g:"Recovered memo",u:"casa",title:"Lina · Monday 11:20",sub:"0:24",body:"\"Oksana, record this, so my daughter hears my voice. Paola: I'm selling the house and moving to Villa Serena, I've decided. Carlo is forty-five and lives upstairs without paying a euro: it's time he fended for himself. I'll tell him on Sunday at lunch.\""}],
  mail:[
   {id:"m1",title:"Villa Serena",sub:"Waiting list",meta:"Monday",body:"Dear Mrs Marchetti, there is a single room available from January.\nMonthly fee: €2,400."}],
  map:[
   {id:"g1",g:"Timeline · Wednesday",title:"Mrs Lina's home",sub:"until 15:05",meta:"Visit",body:"At home until 15:05."},
   {id:"g2",g:"Timeline · Wednesday",title:"Supermarket",sub:"15:12 - 15:40",meta:"Visit",body:"Twenty-eight minutes."},
   {id:"g3",g:"Timeline · Wednesday",title:"Mrs Lina's home",sub:"from 15:52",meta:"Return",body:"Back at 15:52. The smart doorbell records: \"Carlo, in 15:10, out 15:44\"."}],
  bank:[
   {id:"b1",g:"Transactions",title:"Marchetti Lina, loan for Katia",sub:"2 Sep · + €3,000.00"},
   {id:"b2",g:"Transactions",title:"Loan repayment, instalment 1",sub:"1 Oct · − €750.00"},
   {id:"b3",g:"Transactions",title:"Loan repayment, instalment 2",sub:"1 Nov · − €750.00"},
   {id:"b4",g:"Transactions",title:"Lviv University, tuition fees",sub:"5 Sep · − €2,900.00"}],
  cal:[
   {id:"c1",g:"Every day",title:"Pill organiser photo",sub:"08:00 and 20:00",body:"To Paola."},
   {id:"c2",g:"This week",title:"Wed · Shopping",sub:"15:00",body:"Mr Carlo is staying."},
   {id:"c3",g:"Next week",title:"Mon · Mr Bortolin",sub:"10:00",body:"Viewing."}],
  note:[
   {id:"n1",title:"Reminder",body:"I prepare the pill organiser on Monday for the whole week.\nPrivate album: the time the doorbell records Mr Carlo coming in on Wednesday.\nNote below: the two photo times, side by side."},
   {id:"n2",title:"Friday morning",lock:"note",body:"At 7:40 the lady wouldn't wake up. I called the doctor.\nI didn't touch anything, the pill organiser is on the bedside table.\nI'm afraid they won't believe me: I'm a foreigner and there's the loan.\nBut I have all the photos."}],
  tel:[
   {id:"t1",title:"Dott. Rizzi",sub:"Fri 07:40 · outgoing, 2 min"},
   {id:"t2",title:"Bortolin Agency",sub:"Mon 10:40 · outgoing, 9 min (for the lady)"}]
 },
 photos:[
  {id:"p1",t:"Mon 20:00",title:"Monday evening",sc:"box1"},
  {id:"p2",t:"ott",title:"Walk",sc:"lina"},
  {id:"p3",t:"set",title:"Katia",sc:"dau"},
  {id:"p4",t:"Wed 15:22",title:"Shopping",sc:"rec"},
  {id:"h1",t:"Wed 20:00",title:"Wednesday evening",sc:"box2",lock:"album"},
  {id:"h2",t:"Fri 16:00",title:"From the pharmacy",sc:"pha",lock:"album"}],
 pins:{note:"0820",album:"1510"},
 events:[{id:"a",q:4,kind:"call",from:"Carlo (nephew)",lines:["\"Counsel? I'm told you have the carer's phone.\"","\"There are photos of my aunt's house on it, private family stuff. Delete them, they're useless.\"","\"Did you hear me?\""]},
         {id:"b",q:10,kind:"sms",from:"Federica (granddaughter)",text:"Counsel, just one thing: Carlo has lived above grandma for fifteen years and has never paid rent. I don't know if it helps."}],
 qs:[
  {t:"2",q:"Oksana photographs the pill organiser. How many photos a day does she send to Lina's daughter?",a:["2","due|two","2 foto|2 photos","due foto|two photos"],show:"Two, at 8 and at 20",hint:"Paola says so in the chat, and it's in the calendar.",news:"Every day, for months. Someone who wants to poison someone doesn't usually document the doses."},
  {t:"rosa",q:"On Monday evening, what colour is the third tablet in the evening compartment?",any:["rosa|pink"],show:"Pink",hint:"Monday's photo is in Gallery.",news:"Two round white and one pink: the heart medication, as prescribed."},
  {t:"15:10",q:"On Wednesday afternoon someone came into the house. At what time does the doorbell record it?",all:["1510"],show:"At 15:10",hint:"Maps also shows the smart doorbell.",news:"Carlo, the nephew, from 15:10 to 15:44. Thirty-four minutes alone with his aunt and the bedside table."},
  {t:"at the supermarket",q:"Where was Oksana during those minutes?",any:["supermercat|supermarket","spesa|shopping"],show:"At the supermarket",hint:"Wednesday's timeline and a receipt in Gallery.",news:"Receipt from 15:22, paid with Lina's card. She came back at 15:52."},
  {t:"Carlo",q:"Who had told her to go out \"with no rush\"?",any:["carlo"],show:"Carlo",hint:"Tuesday evening's message.",news:"He chose the time and sent her out."},
  {t:"oblong white",q:"Wednesday evening's photo is in the private album. What does the third tablet look like?",any:["allungat|oblong","bianca|white","oblung|elongated"],show:"White and oblong",hint:"The album code is the time Carlo came in.",news:"It's no longer pink. Lina had noticed, and Paola replied from Toronto to give it to her anyway."},
  {t:"sonnifero",q:"In the pharmacy app there's a pick-up on Tuesday. What kind of drug?",any:["sonnifer|sleeping"],show:"A sleeping pill, 30 tablets",hint:"Open the Pharmacy app.",news:"Oblong white tablet. Collected the day before the visit."},
  {t:"Carlo",q:"Who collected it?",any:["carlo"],show:"Carlo Marchetti",hint:"It's on the same line.",news:"With the family authorisation and a prescription from an out-of-hours doctor."},
  {t:"n",q:"Had Dr Rizzi prescribed that drug to Lina?",o:[["s","Yes, for a long time"],["n","No: with her medicines it was forbidden"],["x","Unknown"]],a:"n",show:"No: it was forbidden",hint:"Rizzi writes it on Friday afternoon.",news:"The family doctor has nothing to do with it. Now we need the why."},
  {t:"1500",q:"First the transfer that incriminates Oksana. How many euros has she already paid back?",a:["1500","1.500","1500 euro|1500 euros","1.500 euro|1,500 euros","1.500 €"],show:"€1,500, in two instalments",hint:"Look at the transactions in Bank.",news:"A loan for her daughter's university, paid back in instalments. Not a gift, not a motive."},
  {t:"Milano",q:"Where does the granddaughter Federica live?",any:["milano"],show:"In Milano",hint:"She writes it herself.",news:"She isn't coming down before Christmas. And the neighbour Tono has been in hospital since the 10th for his hip."},
  {t:"venderla",q:"What did Lina want to do with the house?",any:["vend|sell|sale"],show:"Sell it",hint:"Chat with Mr Bortolin.",news:"A viewing booked for Monday. Now that you know about the sale, you've opened the protected recording in the Recorder.",unlock:"casa"},
  {t:"Villa Serena",q:"Where did she want to go and live?",any:["serena"],show:"At Villa Serena",hint:"Chat, email and recording.",news:"A room from January, 2,400 euros a month: to pay for it she needed to sell."},
  {t:"domenica",q:"In the recording Lina says when she would tell Carlo. On which day?",any:["domenica|sunday"],show:"Sunday, at lunch",hint:"Listen to the recovered memo.",news:"But Carlo found out on Tuesday morning from the agent, on the drive. On Tuesday at 17:40 he was at the pharmacy."},
  {t:"niente",q:"How much rent does Carlo pay to live upstairs? If nothing, write NOTHING.",any:["niente|nothing","nulla|none","zero","gratis|free"],a:["0"],show:"Nothing",hint:"Lina says so in the memo.",news:"With the sale he'd lose the home he's lived in for free for fifteen years."},
  {t:"7:40",q:"In the protected note Oksana describes Friday morning. What time did she call the doctor?",all:["740"],show:"At 7:40",hint:"The code is the two photo times, side by side.",news:"\"I didn't touch anything.\" The pill organiser on the bedside table stayed as someone else had left it."},
  {t:"c",q:"Who did it?",o:[["o","Oksana, the carer"],["c","Carlo, the nephew"],["f","Federica, the granddaughter"],["r","Dr Rizzi"],["b","Mr Bortolin"],["t","Mr Tono"],["n","Nobody: it was a mistake"]],a:"c",show:"Carlo, the nephew",hint:"Who collected the sleeping pill and was left alone with the pill organiser?",news:""}],
 win:{title:"It was Carlo, the nephew. Oksana is innocent.",
  steps:["On Monday evening the pill organiser held two white tablets and one pink. On Wednesday evening the pink one had become white and oblong.","On Tuesday at 17:40 Carlo collected a sleeping pill in oblong white tablets from the pharmacy.","On Wednesday he sent Oksana to do the shopping and stayed in the house from 15:10 to 15:44.","On Tuesday morning he'd found out that Lina was selling the house he lives in without paying.","The transfer to Oksana was a loan, already half paid back."],
  end:"The lawyer lines up the two photos of the pill organiser, Monday and Wednesday. \"Twice a day, for months,\" she says. \"They accused her because she photographed the medicines. It's the only reason she's going home today.\""}
});
LIB.tune(25,e=>{
 LIB.clean(e);e.map=LIB.nopins(e.map);
 e.lists.farm.find(x=>x.id==="x1").lock="far";
 e.pins={album:"1510",far:"1505",note:"2840"};
 e.locks={album:{hint:"The minute someone came in while I wasn't there."},far:{name:"Protected pick-up",hint:"The time I went out for the shopping."},note:{hint:"The minutes I was out, then the minutes of a pharmacy pick-up."}};
 e.spots=[
  {id:"s1",x:130,y:160,label:"Lina's home",title:"Mrs Lina's home",sub:"Ground floor",body:"The nephew Carlo lives upstairs. The smart doorbell records who comes in."},
  {id:"s2",x:210,y:170,label:"Pharmacy",title:"Central Pharmacy",sub:"★ 4,0",body:"Review: \"With the family authorisation they'll give you anything. Too much, even.\""},
  {id:"s3",x:90,y:200,label:"Supermarket",title:"Supermarket",sub:"★ 3,9",body:"On Wednesday at 15:30 Oksana at till 3, with a full trolley. The cashier knows her."}];
 LIB.hints(e,["Oksana photographs the pill organiser.","Look closely at the colours, Monday evening.","Someone came in on Wednesday afternoon.","Where was Oksana?","Someone had told her not to hurry.","Wednesday evening's photo is hidden.","The pharmacy records pick-ups, but one is locked.","…and who collected it.","The doctor wrote the prescription.","The transfer that incriminates Oksana has a story.","The granddaughter lives far away.","Lina recorded her voice.","…and where she wanted to go.","…and when she'd tell him.","Does the nephew pay rent?","Oksana wrote about Friday morning.","Who lost out if the house was sold?"]);
});
})();
