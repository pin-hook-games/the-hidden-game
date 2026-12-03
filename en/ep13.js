(function(){
/* episodio 13: Il capo scrive di notte (Milano). Soluzione: Nasconde altro. Noemi non ricambia: conserva i messaggi per fare una segnalazione. */
const SC={
 off:()=>LIB.obj("#dfe5ea","🗂️","Studio Colli, desk"),
 al:()=>LIB.two("#8fb3c9","#7a3b5a","#1f3a66","With Alessio, Navigli"),
 taxi:()=>LIB.obj("#f6e3b0","🚕","Pietro called me a taxi"),
 irene:()=>LIB.two("#cfd8df","#7a3b5a","#a0522d","Lunch break with Irene"),
 s1:()=>LIB.shot("Dott. Colli · 8 set · 00:12",["Still awake?","I was thinking of you."]),
 s2:()=>LIB.doc("For the help desk","#33658a",["14 screenshots with date and time","From 8 September to 19 November","My replies: work only","Witness: Marco B."])
};
const MAP=LIB.map({name:"Stylised map of Milano",
 water:[["M70 226Q110 200 150 176",7],["M150 176V250",7]],
 parks:[`<ellipse cx="120" cy="100" rx="26" ry="16" fill="#d7e2c9"/>`],
 roads:["M160 60A70 70 0 1 1 159 60","M160 130L40 50","M160 130H340","M160 130V20","M160 130L230 240","M160 130L60 220"],
 extra:`<rect x="152" y="122" width="16" height="16" rx="3" fill="#b0764a"/>`,
 labels:[[172,126,"Duomo"],[170,28,"Central Station"],[86,96,"Sempione"],[90,212,"Navigli"],[236,236,"Porta Romana"],[250,120,"Porta Venezia"],[300,150,"Città Studi"]],
 pins:[[110,190,"#33658a","Home",9,-8],[210,110,"#33658a","studio",9,-8],[222,220,"#d43d55","Mon 24 · 18:00",9,-8]]});

EPISODES[13]={...LIB.apps("msg tel mail web gal map cal note drive",[["rec","Recorder","mic","#e2574c,#a02822"]]),
 n:13,timer:1800,map:MAP,scenes:SC,owner:"Noemi Ricci",time:"08:05",date:"Thu 20 Nov",homeDate:"Thursday 20 November",
 brief:"Alessio has brought you the phone of his girlfriend Noemi, 27, an assistant at an accountancy firm in Milano. She's at the gym before work and always leaves her phone at home.",
 quote:"\"Her boss texts her after midnight. Things a boss doesn't write. And she doesn't block him, doesn't delete anything, in fact she keeps it all. If something bothers you, you delete it, right? I say she likes it. Prove me wrong.\"",
 chats:[
  {id:"colli",name:"Dr Colli",sub:"Boss",m:[
   ["3 Nov · 00:20",0,"Still awake? I am."],
   ["3 Nov · 09:02",1,"Good morning. The Rossetti accounts are on your desk."],
   ["5 Nov · 00:41",0,"You looked very elegant today."],
   ["7 Nov · 01:05",0,"You should smile more in meetings. With me."],
   ["7 Nov · 09:10",1,"Good morning. A reminder of Monday's F24 tax deadline."],
   ["10 Nov · 00:15",0,"You never answer me in the evening."],
   ["12 Nov · 00:47",0,"Tomorrow wear Thursday's dress."],
   ["12 Nov · 09:05",1,"Good morning. The Bianchi file is ready for signature."],
   ["14 Nov · 00:33",0,"A dinner, just the two of us. No one needs to know."],
   ["14 Nov · 09:00",1,"Good morning. For non-work matters, please don't write to me."],
   ["17 Nov · 00:58",0,"Don't play hard to get. Your contract expires in January."],
   ["18 Nov · 01:12",0,"Think carefully."],
   ["19 Nov · 00:09",0,"I'm still waiting."]]},
  {id:"irene",name:"Irene",sub:"",m:[
   ["14 Nov · 13:10",0,"Don't delete anything. Nothing. Take screenshots with the date and time and save them off the phone."],
   ["14 Nov · 13:12",1,"I've been doing it since September. But if I keep them Alessio thinks I like it."],
   ["14 Nov · 13:14",0,"If you delete them, it's your word against his. It happened to me two years ago: I had nothing to show."],
   ["17 Nov · 14:00",0,"I've booked you an appointment at the help desk. Monday at 6."]]},
  {id:"marco",name:"Marco",sub:"",m:[
   ["12 Nov · 18:40",0,"I heard what he said to you in the meeting. It's not okay."],
   ["12 Nov · 18:45",1,"I know. I'm collecting everything."],
   ["12 Nov · 18:46",0,"If needed, I'll testify. Feel free to write that down."]]},
  {id:"tosi",name:"Ms Tosi, lawyer",sub:"",m:[
   ["18 Nov · 10:00",0,"Good morning Noemi, I'm the help desk lawyer. On Monday bring your employment contract and all the screenshots, in date order."],
   ["18 Nov · 10:10",1,"I've already put them in order. There are 14."]]},
  {id:"davide",name:"Davide HR",sub:"",m:[
   ["",2,"No messages sent."],
   ["bozza",1,"Good morning Davide, I'd like to report confidentially... (unsent draft, 10 November)"]]},
  {id:"simone",name:"Simone",sub:"",m:[
   ["Dec 2023",0,"Merry Christmas Noe. No hard feelings."],
   ["Dec 2023",1,"Merry Christmas to you too."]]},
  {id:"luca",name:"Luca",sub:"",m:[
   ["Sun 20:00",0,"Sis, Mum says you've lost weight. Everything okay at work?"],
   ["Sun 20:10",1,"Tough time. I'll tell you later."]]}
 ],
 lists:{
  rec:[
   {id:"r0",g:"Voice memos",title:"4 recordings",sub:"Locked",meta:"To open",body:"Four protected voice notes.\nTo listen to them you need to know who they're for."},
   {id:"r1",g:"Recovered memos",u:"sp",title:"Note · 3 November",sub:"0:40",body:"\"Today, 3 November. First message of the month, at twenty past midnight. I replied at nine, only about the accounts.\""},
   {id:"r2",g:"Recovered memos",u:"sp",title:"Note · 12 November",sub:"1:05",body:"\"In the meeting, in front of Marco, he commented on my dress. Marco heard everything.\""},
   {id:"r3",g:"Recovered memos",u:"sp",title:"Note · 14 November",sub:"0:50",body:"\"I wrote to him not to contact me about non-work matters. I have the screenshot.\""},
   {id:"r4",g:"Recovered memos",u:"sp",title:"Note · 17 November",sub:"0:35",body:"\"He mentioned my contract expiring. For the lawyer this is the most important point.\""}],
  mail:[
   {id:"m1",title:"Workplace Support Help Desk",sub:"Appointment confirmation",meta:"17 November",body:"Confidential, free meeting on Monday 24 November at 6 PM.\nPorta Romana office.\nMs Tosi, lawyer, will be present."},
   {id:"m2",title:"Studio Colli",sub:"Fixed-term contract",meta:"gennaio",body:"Fixed-term assistant contract.\nExpiry: 31 January."}],
  map:[
   {id:"g1",g:"Saved places",title:"Workplace Support Help Desk",sub:"Porta Romana",meta:"Saved Monday",body:"Twelve minutes by tram from the office."},
   {id:"g2",g:"Timeline · recent evenings",title:"Home, Navigli",sub:"Every evening from 19:30",body:"No evenings out in the last thirty days, except two dinners with Alessio."}],
  cal:[
   {id:"c1",g:"November",title:"Mon 24 · Help desk",sub:"18:00",body:"Bring contract and screenshots. To Alessio: overtime."},
   {id:"c2",g:"January",title:"Sat 31 · Contract expires",sub:"",body:"Before then."}],
  web:[
   {id:"w1",g:"History",title:"boss texts at night what to do",sub:"8 Sep"},
   {id:"w2",g:"History",title:"keeping messages as evidence",sub:"9 Sep"},
   {id:"w3",g:"History",title:"free workplace harassment help desk milano",sub:"14 Nov"},
   {id:"w4",g:"History",title:"how to tell my boyfriend without him making a scene",sub:"Wed 23:00"}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: how many screenshots I have, and how many night-time messages he sent me in November.\nThe note below: day and time of the help desk."},
   {id:"n2",title:"For Alessio",lock:"note",body:"I didn't tell you because you'd go to the office and make a scene.\nI'd lose my job before I could file the report, and he'd say it's all your jealousy.\nAfter Monday I'll tell you everything. I'm keeping the messages because they're the only thing I have."}],
  drive:[
   {id:"d1",title:"For the help desk",sub:"Folder · 14 files",meta:"Updated Wednesday",body:"14 screenshots, from 8 September to 19 November, renamed with date and time.\nA notes file with the witnesses' names."}],
  tel:[
   {id:"t1",title:"Irene",sub:"17 Nov · incoming, 14 min"},
   {id:"t2",title:"Dr Colli",sub:"18 Nov · 23:50 · missed"},
   {id:"t3",title:"Porter's lodge, Pietro",sub:"12 Nov · 20:10 · outgoing, 1 min"}]
 },
 photos:[
  {id:"p1",t:"Mon",title:"Office",sc:"off"},
  {id:"p2",t:"Sat",title:"With Alessio",sc:"al"},
  {id:"p3",t:"12 Nov · 20:15",title:"Taxi",sc:"taxi"},
  {id:"p4",t:"14 Nov",title:"Irene",sc:"irene"},
  {id:"h1",t:"8 Sep",title:"The first one",sc:"s1",lock:"album"},
  {id:"h2",t:"Wed",title:"Index",sc:"s2",lock:"album"}],
 pins:{note:"2418",album:"1409"},
 qs:[
  {t:"9",q:"Let's count. How many messages did Dr Colli send her after midnight in November?",a:["9","nove|nine","9 messaggi|9 messages"],show:"Nine",hint:"Open the chat with him and count his. Her replies don't count.",news:"Nine messages between midnight and quarter past one. On this Alessio is right."},
  {t:"0",q:"How many of those messages did Noemi reply to at night?",a:["0","zero","nessuno|none","a nessuno|not one","mai|never"],show:"None",hint:"Look at the time of her replies.",news:"Never at night. She only replies the next morning, during office hours."},
  {t:"09:05",q:"What time did she reply to the 00:47 message of 12 November?",all:["905"],show:"At 09:05",hint:"It's the line right below.",news:"\"The Bianchi file is ready for signature.\" He talks about dresses, she talks about files."},
  {t:"14",q:"On 14 November she writes something different. On which day in November did she ask him not to write to her any more?",all:["14"],show:"14 November",hint:"It's her only reply that doesn't talk about a file.",news:"She asked him in writing. Three days later he mentioned the contract expiring."},
  {t:"collega",q:"So why doesn't she delete anything? Irene advised her to. Who is Irene to Noemi?",any:["colleg|colleague","amica|friend"],show:"A colleague",hint:"Read their chat: Irene talks about something that happened to her too.",news:"\"If you delete them, it's your word against his.\" Keeping the messages isn't a sign of enjoyment: it's evidence."},
  {t:"14",q:"How many screenshots has she collected so far?",a:["14","quattordici|fourteen","14 schermate|14 screenshots"],show:"14",hint:"There's a folder in Drive, and she also writes it to a lawyer.",news:"Fourteen screenshots with date and time, since 8 September. She started the day after the first message."},
  {t:"sportello",q:"Who is she collecting them for? Where does she have an appointment on Monday?",any:["sportello|help desk","ascolto|support"],show:"At the Workplace Support Help Desk",hint:"There's a confirmation in Mail and an event in the calendar.",news:"A confidential, free help desk. Now that you know who they're for, you've opened the four voice notes in the Recorder.",unlock:"sp"},
  {t:"Porta Romana",q:"Which area of Milano is the help desk in?",any:["portaromana","romana"],show:"In Porta Romana",hint:"Mail and Maps.",news:"Twelve minutes by tram from the office. She'll tell Alessio she's doing overtime."},
  {t:"the contract",q:"What did Ms Tosi ask her to bring, besides the screenshots?",any:["contratto|contract"],show:"Her employment contract",hint:"It's in her message.",news:"The help desk lawyer. The contract matters because it expires on 31 January, and he used it as a threat."},
  {t:"testimoniare",q:"Marco is in the second voice note. What did he offer to do?",any:["testimon|testif|witness"],show:"To testify",hint:"He writes it in the chat too.",news:"Marco is a colleague who heard everything in the meeting. Another name to cross off."},
  {t:"mai",q:"Davide is from HR. When did Noemi write to him? If she didn't, write NEVER.",any:["mai|never","bozza|draft"],show:"Never: there's only a draft",hint:"Open the chat with him.",news:"A draft from 10 November, never sent. Davide works for the same firm as Dr Colli."},
  {t:"2023",q:"And Simone? In which year is the last message?",a:["2023","dicembre 2023|december 2023"],show:"In 2023",hint:"Look at the date.",news:"An ex, and a Christmas greeting from two years ago."},
  {t:"portiere",q:"Pietro appears in a call and in a photo. What does he do for a living?",any:["portin|porter","portier|doorman","custod|concierge|caretaker"],show:"The building's porter",hint:"Look at how the number is saved.",news:"On the evening of 12 November he called her a taxi so she wouldn't go out alone."},
  {t:"8 September",q:"The first screenshot is in the private album. What day is it from? Day and month.",all:["8","sett|sep"],show:"8 September",hint:"The album code is made of two numbers: the screenshots and the November night-time messages.",news:"It's been going on for more than two months. The index she prepared for the lawyer is ordered like a case file."},
  {t:"Monday",q:"In the protected note she says when she'll talk to Alessio. After which day of the week?",any:["lunedi|monday"],show:"After Monday",hint:"The code is the day and time of the help desk appointment.",news:"\"You'd go to the office and make a scene. I'd lose my job before I could file the report.\""},
  {t:"nessuno",q:"Dr Colli, Marco, Davide, Simone, Pietro, Luca. Who is Noemi having an affair with? If nobody, write NOBODY.",any:["nessun|none|nobody|no one"],show:"Nobody",hint:"One harasses her. The others are a witness, an office, an ex, a porter, a brother.",news:"No affair. There's a man who keeps pushing and a woman preparing the paperwork."},
  {t:"b",q:"So what is Noemi hiding from Alessio?",o:[["a","An affair with her boss"],["b","She's collecting evidence to report her boss"],["c","A new job at another firm"],["d","Nothing: Alessio made it all up"]],a:"b",show:"She's collecting evidence to report her boss",hint:"Screenshots, notes, a witness, a lawyer.",news:"Only the verdict is left."},
  {t:"a",q:"The verdict for Alessio.",o:[["t","Cheating"],["n","Not cheating"],["a","Hiding something else"]],a:"a",show:"Hiding something else",hint:"There's no cheating. There's something she hasn't told him.",news:""}],
 win:{title:"Noemi isn't cheating on Alessio. She's preparing a report.",
  steps:["Dr Colli sent her nine night-time messages in November. She never replied at night, and never about anything but work.","On 14 November she asked him in writing to stop. Three days later he mentioned her contract expiring.","On the advice of her colleague Irene she keeps everything: 14 screenshots since 8 September and four voice notes.","On Monday the 24th at 6 PM she has an appointment at the Workplace Support Help Desk with Ms Tosi. Marco is ready to testify.","She didn't tell Alessio for fear of a scene that would have cost her the job and the report."],
  end:"Alessio says nothing for a while. \"I thought she liked it,\" he says in the end. \"She was keeping the evidence and I was keeping a grudge.\" He asks what time the help desk is on Monday. \"I won't go in. I'll wait for her outside.\""}
};
LIB.tune(13,e=>{
 LIB.clean(e);e.map=LIB.nopins(e.map);
 e.lists.drive.find(x=>x.id==="d1").lock="spo";
 e.pins={album:"1409",spo:"1411",note:"0819"};
 e.locks={album:{hint:"How much evidence I have, then how many night-time messages in November."},spo:{name:"Protected file",hint:"The day I told him to stop, then the month."},note:{hint:"The day of the first piece of evidence, with the zero, then the day of the last."}};
 e.spots=[
  {id:"s1",x:222,y:220,label:"Help desk",title:"Workplace Support Help Desk",sub:"Porta Romana · ★ 4.9",body:"Review: \"They listen without judging. They helped me put the evidence in order.\""},
  {id:"s2",x:210,y:110,label:"Studio Colli",title:"Studio Colli",sub:"",body:"Review from a former employee: \"The owner texts at night. Don't reply.\""},
  {id:"s3",x:110,y:190,label:"Home",title:"Noemi and Alessio's home",sub:"Navigli",body:"No evenings out in the last month, except two."}];
 LIB.hints(e,["Count the night-time messages.","Did she reply, at night?","When she replies, she does it during the day.","One day she changes tone.","A colleague gave her some advice.","The evidence is gathered in a locked place.","Who is she collecting it for?","Where is it?","A lawyer asked her for something.","A colleague offered to help her.","HR, never.","An old name, an old year.","Who is Pietro?","The first piece of evidence is hidden.","Noemi wrote when she'll talk about it.","Go back over who they all are.","What is she hiding?","The verdict."]);
});
})();
