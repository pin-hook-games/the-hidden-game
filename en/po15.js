(function(){
/* Intrighi 15: La talpa (Castelnuovo, comune inventato). Soluzione: la talpa è Bianca, la figlia del cliente.
   Ha scoperto le firme false del padre (incarico 7 di questa serie) e porta le registrazioni a un magistrato. La talpa ha ragione. */
const SC={
 sez:()=>LIB.group(4,"Alleanza Civica branch · inner circle meeting","#7a3b5a"),
 pap:()=>LIB.two("#8fb3c9","#55606b","#7a3b5a","With Dad, my graduation"),
 kev:()=>LIB.shot("Kevin",["Sorry, I have to go","my night shift starts at 22"]),
 ami:()=>LIB.two("#f0d9a0","#7a3b5a","#2f6b4f","With Giulia, trainee lawyer"),
 not:()=>LIB.doc("Branch · 10 November, 23:45","#a02822",["Dad at the branch computer","On screen: 2015 membership list","Next to it: the signature forms","and a green pen"]),
 pro:()=>LIB.doc("Prosecutor's office · appointment","#33658a",["Dr Melis","Tuesday 25 November, 10:00","Bring: original recordings","and photos"])
};
const MAP=LIB.prov([[320,84,"#d43d55","sezione",9,-14],[180,120,"#56666e","procura",9,-12]]);

LIB.add(75,["The mole","Renato Olmi is looking for whoever records his list's confidential meetings","Castelnuovo"],{
 map:MAP,scenes:SC,owner:"Bianca Olmi",time:"21:00",date:"Mon 24 Nov",homeDate:"Monday 24 November",
 appIds:"msg tel mail gal cal note",extraApps:[["rec","Recorder","mic","#e2574c,#a02822"]],
 late:"Bianca has come home and asked for her phone. Renato can't keep it any longer.",
 brief:"Renato Olmi, secretary of Alleanza Civica in Castelnuovo, has brought you the phone of his daughter Bianca, 26, who takes the minutes at the list's meetings. Someone is recording the confidential meetings: a sentence Renato said to only four people has reached the prosecutor's office. Bianca is at the cinema and knows nothing about it.",
 quote:"\"There's a traitor in the branch. Since the signatures business blew up someone has been leaking our meetings. The first person I think of is the new lad, the one who came over from Insieme. My daughter lent me her phone for music in the car: she's at every meeting, she must have seen something. Find me the name.\"",
 chats:[
  {id:"papa",name:"Dad",sub:"",m:[
   ["Sun 20:00",0,"Bianca, the prosecutor's office knows something I said on Tuesday evening at the inner circle meeting. There's a mole. Do you trust anyone?"],
   ["Sun 20:10",1,"No, Dad. Nobody."],
   ["Sun 20:11",0,"Me neither. Except you."]]},
  {id:"giu",name:"Giulia",sub:"Lawyer friend",m:[
   ["Sun 22:00",1,"I'm going on Tuesday at ten. I'm scared."],
   ["Sun 22:05",0,"Bring the original recordings, uncut, and the photos from the night of the 10th. Dr Melis is serious."],
   ["Sun 22:06",1,"And what if Dad never speaks to me again?"],
   ["Sun 22:10",0,"You were the one who asked him to go on his own. You've done everything you could."]]},
  {id:"grp",name:"Inner circle meeting",sub:"Group · 4",m:[
   ["Tue 18 · 20:50",0,"Renato: Tonight at nine at the branch, just the four of us. Bianca takes the minutes."],
   ["Tue 18 · 21:10",0,"Kevin: Sorry, I have to go, my night shift starts at 22. Fill me in."],
   ["Tue 18 · 22:10",0,"Mura: Goodnight. I'm not around tomorrow, I'm going to Cagliari to see the cardiologist."]]},
  {id:"kev",name:"Kevin",sub:"",m:[
   ["Sat",0,"Bianca, your father looks at me as if I were a spy because I come from Insieme. I changed lists because I believe in it. On Tuesday I left at ten to ten, you know that."],
   ["Sat",1,"I know, Kevin. It's not you."]]},
  {id:"rita",name:"Rita Bassi",sub:"",m:[
   ["Wed 12 · 23:15",0,"Bianca, sweetheart, thank you for telling me. It's not your fault."],
   ["Fri",0,"I told the truth at the prefecture. If you need a witness, I'm here."]]}
 ],
 lists:{
  rec:[
   {id:"r0",g:"Memo",title:"3 protected recordings",sub:"10, 14 and 18 November",meta:"To open",body:"Three meeting recordings.\nTo open them you need to know what the sentence that reached the prosecutor's office is about."},
   {id:"r1",g:"Recordings · recovered",u:"reg",title:"Meeting 18 November",sub:"21:00 - 22:05",body:"Minute 40, 21:40. Renato: \"I put the forty signatures in myself, but nobody can prove it. Rita signed the certification, the responsibility is hers.\""},
   {id:"r2",g:"Recordings · recovered",u:"reg",title:"Meeting 14 November",sub:"20:30 - 21:15",body:"Renato: \"If the prefecture asks, we'll say Rita collected all the signatures.\""},
   {id:"r3",g:"Recordings · recovered",u:"reg",title:"Voice note 10 November",sub:"23:50 · 0:15",body:"Bianca, whispering: \"Dad's still at the branch, at the computer. He's opened the 2015 list. I don't know what to do.\""}],
  mail:[
   {id:"m1",title:"Prosecutor's office",sub:"Appointment confirmation",meta:"Friday",body:"Dear Ms Olmi, Dr Melis will see you on Tuesday 25 November at 10:00.\nPlease bring the original material."},
   {id:"m2",title:"Bianca to Dad",sub:"Unsent draft",meta:"sabato",body:"\"Dad, I'm asking you to go to the prosecutor's office yourself, before me...\" (draft)"}],
  cal:[
   {id:"c1",g:"This week",title:"Tue 25 · Dr Melis",sub:"10:00",body:""},
   {id:"c2",g:"This week",title:"Mon · Cinema with Giulia",sub:"20:30",body:""}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the day and month of the night at the branch, four digits.\nNote below: the day and month of the appointment at the prosecutor's office, four digits."},
   {id:"n2",title:"Letter to Dad",lock:"note",body:"Dad,\nI saw that night, and I heard you put the blame on Rita.\nI'm not doing this against you. I'm asking you to go to the prosecutor's office yourself, before me, and tell the truth on your own.\nIf you don't, I'll go on Tuesday. I love you all the same."}],
  tel:[
   {id:"t1",title:"Giulia",sub:"Sun 22:15 · outgoing, 40 min"},
   {id:"t2",title:"Dad",sub:"Sun 20:12 · incoming, 3 min"}]
 },
 photos:[
  {id:"p1",t:"18 Nov",title:"Meeting",sc:"sez"},
  {id:"p2",t:"2023",title:"With Dad",sc:"pap"},
  {id:"p3",t:"18 Nov 21:10",title:"Kevin",sc:"kev"},
  {id:"p4",t:"set",title:"With Giulia",sc:"ami"},
  {id:"h1",t:"10 Nov 23:45",title:"From the window",sc:"not",lock:"album"},
  {id:"h2",t:"Fri",title:"Tuesday",sc:"pro",lock:"album"}],
 pins:{note:"2511",album:"1011"},
 events:[{id:"a",q:4,kind:"sms",from:"Giulia",text:"Bianca, a reminder for tomorrow: originals, uncut. And enjoy the film tonight, not that you'll follow it."},
         {id:"b",q:9,kind:"call",from:"Rita Bassi",lines:["\"Bianca? It's Rita.\"","\"I wanted to say I'll come with you on Tuesday, if you like. You don't have to go in alone.\"","\"...Bianca? Oh, sorry, who's this?\""]}],
 qs:[
  {t:"18 November",q:"The sentence that reached the prosecutor's office was said at an inner circle meeting. On which day? Day and month.",all:["18","nov"],show:"Tuesday 18 November",hint:"Chat with her father and the meeting group.",news:"A nine o'clock evening meeting, at the branch."},
  {t:"4",q:"How many of them were there?",a:["4","quattro|four","in quattro|four of them","4 persone|4 people","quattro persone|four people"],show:"Four",hint:"\"Inner circle meeting\" group.",news:"Renato, Bianca taking the minutes, the treasurer Mura and Kevin, the lad who came over from Insieme."},
  {t:"21:10",q:"At what time did Kevin leave?",all:["2110"],show:"At 21:10",hint:"He writes it in the group, and there's a photo.",news:"Night shift at 22. Renato's favourite suspect."},
  {t:"the signatures",q:"What's the sentence that reached the prosecutor's office about?",any:["firm|signature"],show:"The forged signatures",hint:"Her father barely hints at it. Rita Bassi is the person who collected the signatures.",news:"Now that you know what it's about, you've opened the three protected recordings in the Recorder.",unlock:"reg"},
  {t:"21:40",q:"At what time did Renato say the sentence, in the 18 November recording?",all:["2140"],show:"At 21:40",hint:"First recovered recording.",news:"Half an hour after Kevin left. He can't have recorded it."},
  {t:"Rita",q:"Who does Renato blame in the recording?",any:["rita","bassi"],show:"Rita Bassi",hint:"Same recording.",news:"\"She signed the certification, the responsibility is hers.\" The woman who really did collect the signatures."},
  {t:"Bianca",q:"The recordings are on Bianca's phone. Who made them?",any:["bianca"],a:["lei|her|herself"],show:"Bianca",hint:"The 10 November voice note is in her voice.",news:"The mole Renato is looking for is his daughter."},
  {t:"10 November",q:"On which night did Bianca see her father at the branch computer? Day and month.",all:["10","nov"],show:"The night of 10 November",hint:"Recovered voice note.",news:"The night before the signatures were submitted. She photographed him through the window."},
  {t:"2015",q:"That photo is in the private album. Which file was open on the screen? The membership list from which year?",a:["2015","del 2015|from 2015"],show:"The 2015 membership list",hint:"The album code is the date of that night, day and month.",news:"Next to it, the forms and a green pen."},
  {t:"Melis",q:"Who does Bianca have an appointment with at the prosecutor's office?",any:["melis"],show:"With Dr Melis",hint:"Mail and Calendar.",news:"Tuesday the 25th at 10. Her lawyer friend told her to bring the originals."},
  {t:"before her",q:"In the protected letter Bianca asks her father to go to the prosecutor's office. When, compared to her?",any:["prima|before"],show:"Before her, on his own",hint:"The code is the date of the appointment at the prosecutor's office, day and month.",news:"\"I love you all the same.\""},
  {t:"b",q:"Who's the mole, and why are they recording?",o:[["k","Kevin, on behalf of Insieme"],["m","Mura, the treasurer, out of revenge"],["b","Bianca: she discovered her father's forged signatures and wants to protect Rita"],["r","Rita Bassi, to defend herself"],["n","There's no mole"]],a:"b",show:"Bianca, and she's right",hint:"Whose voice is in the recordings, and what did she see on 10 November?",news:""}],
 win:{title:"The mole is Bianca. And she's right.",
  steps:["The sentence that reached the prosecutor's office was said on 18 November at 21:40. Kevin had left at 21:10.","The recordings are on the phone of Bianca, who was taking the minutes. The 10 November note is in her voice.","That night she'd seen her father open the 2015 membership list next to the forms: the forged signatures that Rita Bassi was blamed for.","At the meeting Renato said he'd put the signatures in himself and that the blame was Rita's.","On Tuesday the 25th Bianca goes to see Dr Melis. In the letter she asks her father to go first."],
  end:"You don't give Renato a name. You give him back Bianca's phone, open at the letter. He reads it standing up, then sits down. \"My own daughter was the mole,\" he says. On Tuesday at 9:30, half an hour before her, Renato Olmi rings the bell at the prosecutor's office."}
});
LIB.tune(75,e=>{
 LIB.drop(e,"note","n1");e.map=LIB.nopins(e.map);
 e.lists.mail.find(x=>x.id==="m1").lock="pro";
 e.lists.cal.find(x=>x.id==="c1").title="Tue 25 · Prosecutor's office";
 e.pins={album:"1011",pro:"1040",note:"2510"};
 e.locks={album:{hint:"The night I saw Dad through the window."},pro:{name:"Protected mail",hint:"The minutes when Kevin left, then those of the sentence."},note:{hint:"The day of the appointment, then the time."}};
 e.spots=[
  {id:"s1",x:320,y:84,label:"Branch",title:"Alleanza Civica branch",sub:"Castelnuovo",body:"The office window looks onto the alley. From there you can see the computer screen."},
  {id:"s2",x:180,y:120,label:"Prosecutor's office",title:"Public prosecutor's office",sub:"Borgoverde",body:"By appointment, on the second floor."},
  {id:"s3",x:344,y:100,label:"Cinema Astra",title:"Cinema Astra",sub:"Castelnuovo",body:"Tonight at 20:30 a French film. Two tickets booked under the name Olmi."}];
 LIB.hints(e,["When was that sentence said?","Who was at that meeting?","Someone left early.","What has Castelnuovo been talking about for weeks?","The first recording has a precise minute.","Renato blames someone.","Whose voice is in the recordings?","A voice note has a date.","A photo through the window, hidden.","The prosecutor's office wrote, locked.","Bianca wrote to her father.","Whose voice is it, and what did she see?"]);
});
})();
