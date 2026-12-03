(function(){
/* episodio 17: Il bonifico del 5 (Perugia). Soluzione: Nasconde altro. Il bonifico è il mantenimento di un figlio nato prima del matrimonio, che ora ha 19 anni. */
const SC={
 site:()=>LIB.obj("#dfe5ea","🏗️","Bianchi site, the roof"),
 ter:()=>LIB.two("#8fb3c9","#7a3b5a","#1f3a66","With Teresa, Corso Vannucci"),
 dip:()=>LIB.doc("Secondary school diploma","#33658a",["Ferri Matteo","Science high school","Grade: 92 / 100","July 2025"]),
 bon:()=>LIB.doc("Standing order","#4a5d7a",["Every 5th of the month","To: Ferri Lucia","Amount: €350.00","Reference: M. · November"]),
 kid:()=>LIB.obj("#f6e3b0","🚲","2010 · on the back: \"For Dad\""),
 tri:()=>LIB.doc("Court of Perugia","#55606b",["Decree of 2006","Recognition of the son","Monthly allowance for the minor","until financial independence"])
};
const MAP=LIB.map({name:"Stylised map of Perugia and surroundings",
 water:[["M0 230Q120 200 240 240",8]],
 parks:[`<ellipse cx="330" cy="150" rx="50" ry="30" fill="#d7e2c9"/>`],
 roads:["M100 40Q160 100 120 180","M120 110H260","M260 110L340 150","M180 60V200","M60 150H200"],
 extra:`<rect x="112" y="92" width="18" height="18" rx="3" fill="#b0764a"/>`,
 labels:[[136,104,"Corso Vannucci"],[70,36,"Porta Sant'Angelo"],[186,56,"Monteluce"],[60,196,"Station"],[190,196,"Ponte San Giovanni"],[316,140,"Assisi"],[290,96,"towards Foligno"],[30,224,"Tiber"]],
 pins:[[150,140,"#33658a","Home and office",9,4],[340,160,"#d43d55","Sat 22 · 11:00",-80,22],[196,72,"#56666e","university",9,4]]});

EPISODES[17]={...LIB.apps("msg tel mail web gal map cal note bank drive"),
 n:17,timer:1800,map:MAP,scenes:SC,owner:"Giovanni Baldoni",time:"07:45",date:"Fri 21 Nov",homeDate:"Friday 21 November",
 brief:"Teresa has brought you the phone of her husband Giovanni, 52, a surveyor in Perugia. He's been on site since seven and keeps his personal phone in the office drawer, which she has the key to.",
 quote:"\"Every 5th of the month a transfer goes out to a certain Lucia Ferri. I don't know any Lucia Ferri. I found the bank statement by chance. He writes to her with a tenderness he doesn't use with me any more. Sixteen years of marriage. Who is this woman?\"",
 chats:[
  {id:"teresa",name:"Teresa",sub:"Wife",m:[
   ["Thu 20:00",0,"Shall we go to the market on Saturday morning?"],
   ["Thu 20:15",1,"On Saturday I have a site inspection in Assisi. I'll be back for lunch."],
   ["Thu 20:16",0,"On a Saturday?"]]},
  {id:"lucia",name:"Lucia F.",sub:"",m:[
   ["Mon 21:00",0,"He got 28 in his first exam. He was so happy he called me before his friends."],
   ["Mon 21:10",1,"That's wonderful. You did well, all these years."],
   ["Mon 21:12",0,"We both did, in our own way. You never missed a month."],
   ["Wed 19:00",0,"He wrote to you, didn't he? I didn't tell you anything so as not to force you. It's his decision, he's grown up now."],
   ["Wed 19:20",1,"He wrote to me. I cried in the car like an idiot."]]},
  {id:"num",name:"Unsaved number",sub:"",m:[
   ["",2,"Archived conversation."],
   ["Tue 22:10",0,"Hi Giovanni. It's Matteo. In June I turned 19.","mat"],
   ["Tue 22:11",0,"I'm not asking you for anything. I'd just like to meet you. I have your photo from 2010 on my bedside table.","mat"],
   ["Wed 07:00",1,"Hi Matteo. I've read your message twenty times. Yes.","mat"],
   ["Wed 07:05",0,"Saturday at 11 in Assisi, in front of the basilica? Elisa's coming too, my girlfriend, if you don't mind.","mat"],
   ["Wed 07:06",1,"I'll be there.","mat"]]},
  {id:"marchetti",name:"Ms Marchetti, lawyer",sub:"",m:[
   ["Thu 10:00",0,"Mr Baldoni, the allowance is due as long as the boy is studying. But my advice as a family lawyer is something else: tell your wife before she finds out from a bank statement."],
   ["Thu 10:30",1,"I know. I've known for sixteen years."]]},
  {id:"paola",name:"Paola",sub:"",m:[
   ["Thu 21:00",0,"Brother, Mum keeps asking about \"that little boy\". I've known since 2006 and kept quiet. But Teresa deserves to hear it from you."],
   ["Thu 21:20",1,"I'm seeing him on Saturday. Then I'll tell her."]]},
  {id:"rita",name:"Rita",sub:"",m:[
   ["Thu 08:30",0,"Mr Baldoni, Mrs Bianchi has called three times about the roof. She says you're the only one she trusts."],
   ["Thu 08:40",1,"I'll come by today at 3. Thanks Rita."]]},
  {id:"bianchi",name:"Mrs Bianchi",sub:"",m:[
   ["Thu 16:10",0,"Thank you for the visit, dear. I've left you a tart at the office ❤"],
   ["Thu 16:15",1,"Too kind. We start the roof on Monday."]]}
 ],
 lists:{
  bank:[
   {id:"b0",g:"Standing order",title:"To: Ferri Lucia",sub:"Every 5th of the month · €350.00",meta:"Active",body:"Amount: €350.00.\nThis month's reference: \"M. · November\".\nFirst transfer on record: 5 January 2007.\nNo months missed."},
   {id:"b1",g:"2025",title:"Ferri Lucia · M. · November",sub:"5 Nov · − €350.00"},
   {id:"b2",g:"2025",title:"Ferri Lucia · M. · October",sub:"5 Oct · − €350.00"},
   {id:"b3",g:"2025",title:"Ferri Lucia · M. · September",sub:"5 Sep · − €350.00"},
   {id:"b4",g:"2025",title:"From January to August",sub:"8 transfers · − €350.00 each"},
   {id:"b5",g:"2025",title:"University bookshop",sub:"2 Oct · − €180.00"}],
  mail:[
   {id:"m1",title:"University of Perugia",sub:"Textbook payment",meta:"2 October",body:"Receipt for the purchase of first-year Engineering textbooks.\nStudent: Ferri Matteo. Paid by: Baldoni Giovanni."},
   {id:"m2",title:"Marchetti law firm",sub:"Maintenance allowance",meta:"19 November",body:"The allowance set by the 2006 decree remains due until the son is financially independent.\nMs Marchetti, family law"}],
  map:[
   {id:"g1",g:"Saved places",title:"Assisi, basilica square",sub:"Saved Wednesday",meta:"Saturday at 11",body:"35 minutes by car."},
   {id:"g2",g:"Timeline",title:"Assisi",sub:"No visits this year",body:"No stops in Assisi or at Lucia Ferri's home in the last twelve months."}],
  cal:[
   {id:"c1",g:"November",title:"Sat 22 · M.",sub:"11:00",body:"Assisi. To Teresa: site inspection."},
   {id:"c2",g:"Every month",title:"The 5th · Transfer",sub:"",body:"Check it's gone out."},
   {id:"c3",g:"Anniversaries",title:"12 September · Anniversary",sub:"Since 2009",body:"Wedding with Teresa: 12 September 2009."},
   {id:"c4",g:"Anniversaries",title:"18 June · M.",sub:"Since 2006",body:"Every year. No notes."}],
  web:[
   {id:"w1",g:"History",title:"how to tell my wife I have a son",sub:"Wed 23:40"},
   {id:"w2",g:"History",title:"first meeting with an adult son what to say",sub:"Wed 07:30"},
   {id:"w3",g:"History",title:"engineering perugia first year exams",sub:"Mon 21:30"}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the diploma grade, written twice.\nThe note below: the year of the decree."},
   {id:"n2",title:"For Teresa",lock:"note",body:"When we met I told you children weren't in my plans.\nThere was already one, and he was two.\nI didn't tell you on the first day, and every day after it got harder.\nI've had a son for nineteen years and hidden him from you for sixteen. On Saturday I'm seeing him for the first time since he was riding a bike."}],
  drive:[
   {id:"d1",title:"Decree_2006.pdf",sub:"Scanned PDF",meta:"Court of Perugia",body:"Decree of 2006.\nRecognition of the son Matteo, born 18 June 2006, and monthly allowance to the mother, Ferri Lucia.\nThe parents never lived together."},
   {id:"d2",title:"Bianchi site",sub:"Folder",meta:"November",body:"Roof replacement. Work starts Monday 24."}],
  tel:[
   {id:"t1",title:"Lucia F.",sub:"Wed 19:25 · outgoing, 22 min"},
   {id:"t2",title:"Ms Marchetti, lawyer",sub:"Thu 09:50 · outgoing, 11 min"},
   {id:"t3",title:"Unsaved number",sub:"Tue 22:05 · missed"}]
 },
 photos:[
  {id:"p1",t:"Thu 15:20",title:"Roof",sc:"site"},
  {id:"p2",t:"set",title:"With Teresa",sc:"ter"},
  {id:"p3",t:"lug",title:"Receipt from L.",sc:"dip"},
  {id:"p4",t:"5 Nov",title:"Sent",sc:"bon"},
  {id:"h1",t:"2010",title:"Him",sc:"kid",lock:"album"},
  {id:"h2",t:"2006",title:"Decree",sc:"tri",lock:"album"}],
 pins:{note:"2006",album:"9292"},
 qs:[
  {t:"350",q:"Let's start with the transfer. How many euros is it?",a:["350","350,00","350 euro|350 euros","350€"],show:"350 €",hint:"In Bank there's the standing order details.",news:"Three hundred and fifty euros, every 5th of the month, to Lucia Ferri. Teresa was right."},
  {t:"2007",q:"From which year do the transfers on record start?",a:["2007","gennaio 2007|january 2007","dal 2007|since 2007"],show:"Since 2007",hint:"It's in the standing order details.",news:"Eighteen years without missing a month. A lover doesn't usually come with a fixed instalment."},
  {t:"3850",q:"How much has he paid in 2025, from January to November?",a:["3850","3.850","3850 euro|3850 euros","3.850 euro|3,850 euros","3.850 €"],show:"3.850 €",hint:"Eleven months times the transfer amount.",news:"Always the same amount, always on the same day."},
  {t:"M",q:"Every transfer has a reference starting with a letter. Which one?",a:["m","m."],show:"\"M.\"",hint:"Read the 2025 transactions.",news:"Not \"L.\" for Lucia. \"M.\""},
  {t:"Matteo",q:"In the chat with Lucia they always talk about a \"him\". What's his name? You'll find it on a receipt.",any:["matteo"],show:"Matteo",hint:"The university sent a receipt with the student's name.",news:"Matteo Ferri. Now that you know who \"M.\" is, you've opened the archived conversation with the unsaved number.",unlock:"mat"},
  {t:"19",q:"How old is Matteo?",a:["19","diciannove|nineteen","19 anni|19 years"],show:"19",hint:"He writes it in his first message.",news:"\"I'm not asking you for anything. I'd just like to meet you.\""},
  {t:"by name",q:"How does he address Giovanni? Write the word he uses.",any:["giovanni","nome|name"],show:"He calls him \"Giovanni\"",hint:"Read how the first message starts.",news:"Not \"Dad\". Not yet."},
  {t:"2006",q:"There's a court document in Drive. From which year?",a:["2006"],show:"From 2006",hint:"A scanned PDF.",news:"Recognition of the son and monthly allowance to the mother. The parents never lived together."},
  {t:"3",q:"Giovanni and Teresa got married in 2009. How many years before the wedding was Matteo born?",a:["3","tre|three","3 anni|3 years","tre anni|three years"],show:"Three years before",hint:"The anniversary is in the calendar, the date of birth in the decree.",news:"Matteo already existed when Teresa met her husband. There was no cheating. There was a silence."},
  {t:"92",q:"Lucia sent him the photo of the diploma. With what grade did Matteo graduate?",a:["92","92/100","92 su 100|92 out of 100","novantadue|ninety-two"],show:"92 out of 100",hint:"It's in Gallery.",news:"Giovanni keeps the photos of his milestones, received from his mother."},
  {t:"Engineering",q:"What is he studying now?",any:["ingegner|engineer"],show:"Engineering, in Perugia",hint:"University receipt.",news:"Giovanni paid for his first-year books. The son of a surveyor, he studies engineering in the same city."},
  {t:"Assisi",q:"Where will they meet for the first time? Write the city.",any:["assisi"],show:"In Assisi, on Saturday at 11",hint:"Matteo suggests it. To Teresa he talked about a site inspection.",news:"This is Saturday's \"site inspection\"."},
  {t:"his girlfriend",q:"Matteo will bring Elisa. Who is she?",any:["ragazza|girlfriend","fidanzata|partner"],show:"His girlfriend",hint:"He says so himself.",news:"Another woman who has nothing to do with it."},
  {t:"family law",q:"What does Ms Marchetti specialise in?",any:["famiglia|family"],show:"Family law",hint:"It's in her email signature.",news:"She gave him some unrequested advice: tell his wife before she finds out from a bank statement."},
  {t:"sorella",q:"Paola has known since 2006. Who is she to Giovanni?",any:["sorella|sister"],show:"His sister",hint:"Look at what she calls him.",news:"Rita is the office secretary, Mrs Bianchi a client with a roof to redo and a tart in the oven."},
  {t:"For Dad",q:"There's a photo from 2010 in the private album. What's written on the back?",any:["papa|dad"],show:"\"For Dad\"",hint:"The album code is the diploma grade, written twice.",news:"The same photo Matteo keeps on his bedside table. The last time they saw each other he was four."},
  {t:"2",q:"The confession is in the protected note. How old was Matteo when Giovanni met Teresa?",a:["2","due|two","2 anni|2 years","due anni|two years"],show:"Two",hint:"The code is the year of the decree.",news:"\"I didn't tell you on the first day, and every day after it got harder.\""},
  {t:"nessuna",q:"Lucia, Ms Marchetti, Paola, Rita, Mrs Bianchi, Elisa. Who is Giovanni's lover? If none, write NONE.",any:["nessun|none|nobody|no one"],show:"None",hint:"The mother of his son, a lawyer, a sister, a secretary, a client, Matteo's girlfriend.",news:"The tenderness with Lucia concerns one person only, and that's Matteo."},
  {t:"a",q:"The verdict for Teresa.",o:[["t","Cheating"],["n","Not cheating"],["a","Hiding something else"]],a:"a",show:"Hiding something else",hint:"There's no other woman. There's a son.",news:""}],
 win:{title:"Giovanni isn't cheating on Teresa. He has a nineteen-year-old son.",
  steps:["The €350 transfer on the 5th is the maintenance allowance set by a 2006 decree.","\"M.\" is Matteo Ferri, born three years before the wedding to Teresa. Lucia is his mother.","With Lucia, Giovanni only talks about the boy: the diploma with 92, the first Engineering exam.","On Tuesday Matteo wrote to him asking to meet. On Saturday at 11 they're meeting in Assisi.","His sister Paola has known since 2006. The lawyer advised him to tell Teresa."],
  end:"Teresa puts down the photo of the boy on the bike. She doesn't cry. \"Sixteen years,\" she says. \"I would have said yes. That's what he never understood: I would have said yes.\" On Saturday at 11, in front of the basilica, there could be four of them."}
};
LIB.tune(17,e=>{
 LIB.clean(e);e.map=LIB.nopins(e.map);
 e.lists.drive.find(x=>x.id==="d1").lock="dec";
 e.pins={album:"9292",dec:"0535",note:"1018"};
 e.locks={album:{hint:"The diploma grade, written twice."},dec:{name:"Protected file",hint:"The day of the transfer, with the zero, then the amount in tens."},note:{hint:"The last two digits of the year of that photo, then the day he was born."}};
 e.spots=[
  {id:"s1",x:340,y:160,label:"Assisi",title:"Basilica square",sub:"Assisi",body:"Saturday 22 at 11. A place halfway, where neither of them is at home."},
  {id:"s2",x:150,y:140,label:"Home and office",title:"Giovanni's home and office",sub:"",body:"Surveyor. Saturday \"site inspection\", says the calendar."},
  {id:"s3",x:196,y:72,label:"University",title:"University · Engineering",sub:"",body:"A first-year student bought his books with a receipt paid by someone else."}];
 LIB.hints(e,["A transfer that repeats.","Since when?","Add up this year.","The reference has a letter.","She always talks about a \"him\".","How old is he?","What does he call him?","A court document, locked.","Work out the difference between two years.","A photo of the diploma.","What is he studying?","Where will they meet?","Who will he bring?","What does the lawyer do?","Who has always known?","An old hidden photo.","The confession is locked.","Go back over who they all are.","The verdict."]);
});
})();
