(function(){
/* Intrighi 17: La notte dello spoglio (Borgoverde, comune inventato). Soluzione: nessun broglio.
   Nel verbale della sezione 7 lo scrutatore Nicola ha scritto 13 invece di 44: 31 voti "mancanti" che non mancano.
   Il candidato sconfitto, Enzo Bellini, lo sapeva dalle 2:00 e ha convocato lo stesso la conferenza stampa: l'accusa è montata. */
const SC={
 seg:()=>LIB.group(3,"Polling station 7 · Manzoni school, 23:00","#33658a"),
 ver:()=>LIB.doc("Section 7 record · p. 3","#a02822",["Ponte list (Bellini): 13","Insieme list: 402","Blank: 9  Spoilt: 6","Total voters: 461"]),
 sch:()=>LIB.doc("Tally sheet · counted by hand","#2f6b4f",["Ponte: IIII IIII ... = 44","Insieme: 402","Bianche 9, nulle 6","Total: 461 + 31 = 492"]),
 caf:()=>LIB.obj("#f0d9a0","☕","The 4 AM coffee, after the count"),
 sms:()=>LIB.shot("Bellini · 2:04",["I've seen the 13. It's a mistake, I know.","But I'm still holding the press conference tomorrow."]),
 rip:()=>LIB.doc("Recount · Central office","#55606b",["Section 7: ballots cast 492","Ponte: 44","Insieme: 402","No missing ballots"])
};
const MAP=LIB.prov([[180,120,"#33658a","polling station 7",9,-14],[150,104,"#d43d55","municipio",-62,-6]]);

LIB.add(77,["The night of the count","Paolo Riva, presiding officer of a polling station, is accused of making 31 votes disappear","Borgoverde"],{
 map:MAP,scenes:SC,owner:"Paolo Riva",time:"16:00",date:"Thu 20 Nov",homeDate:"Thursday 20 November",
 appIds:"msg tel mail gal cal note",extraApps:[["news","News","newspaper","#e26b4c,#8a2a1a"]],
 late:"Paolo has been called to the prefecture to give evidence. The phone has to go with him.",
 brief:"In the Borgoverde run-off Enzo Bellini (Ponte list) lost by 27 votes. The next day at a press conference he accused the presiding officer of polling station 7, Paolo Riva, 31, a teacher: 31 votes were supposedly missing from his record. Paolo has given you his phone to find out what really happened that night.",
 quote:"\"I didn't steal anything. But I signed the record, and it says 13. Bellini says the votes disappeared at my polling station, and the papers believe him. I signed at two in the morning, I was dead tired. Help me understand where I went wrong, if I went wrong.\"",
 chats:[
  {id:"nic",name:"Nicola",sub:"Poll clerk",m:[
   ["Sun 23:50",0,"Paolo, I'll copy the totals onto the record, will you seal the envelopes meanwhile?"],
   ["Sun 23:51",1,"Yes, go ahead."],
   ["Mon 9:00",0,"Paolo, I've seen the paper. I think I messed up. The tally sheet says 44, I wrote 13 on the record. I copied the wrong line. I'm so sorry."],
   ["Mon 9:02",1,"Nicola, where's the tally sheet? Did you photograph it?"],
   ["Mon 9:05",0,"Yes, I'll send it to you. All the ballots are in the packet, sealed."]]},
  {id:"bel",name:"Enzo Bellini",sub:"Ponte list",m:[
   ["Mon 1:58",1,"Mr Bellini, your list representative asked me for the record. I gave him a copy."],
   ["",2,"1 message deleted by Enzo Bellini."],
   ["Mon 2:06",0,"Riva, I know it's a transcription error. But it's politics, nothing personal.","bel"],
   ["Mon 11:00",0,"Riva, see you in court."]]},
  {id:"rap",name:"Teo",sub:"Ponte list representative",m:[
   ["Mon 2:01",0,"Paolo, I sent the photo of the record to Bellini. I also told him the tally sheet said 44, I saw it myself. He replied that he knows."],
   ["Tue",0,"He removed me from the list's group because I told journalists it's a transcription error. I was there, Paolo. Nobody stole anything."]]},
  {id:"mam",name:"Mum",sub:"",m:[
   ["Tue",0,"Paolo, people stare at me at the market. Tell me it's not true."],
   ["Tue",1,"It's not true, Mum. It's a number copied wrong. I'll prove it."]]}
 ],
 lists:{
  news:[
   {id:"w1",g:"Borgoverde News",title:"Bellini: \"31 votes vanished at polling station 7\"",sub:"Monday, 11:00",body:"Press conference by the defeated candidate at 11: \"The polling station 7 record is the proof. I'll ask for the result to be annulled.\""},
   {id:"w2",g:"Borgoverde News",title:"Recount: no missing ballots",sub:"Wednesday",body:"The Central office reopened the section 7 packet: 492 ballots, 44 for Ponte. \"Clerical transcription error.\" Bellini lost anyway, by 27 votes."}],
  mail:[
   {id:"m1",title:"Prefecture",sub:"Summons",meta:"today",body:"Mr Paolo Riva is summoned today at 17:00 to give evidence about the section 7 record."},
   {id:"m2",title:"Central office",sub:"Recount result",meta:"Wednesday",body:"Section 7, ballots cast: 492. Ponte list: 44.\nOn the record: 13. Difference: 31.\nNo missing ballots, packet intact."}],
  cal:[
   {id:"c1",g:"Sunday",title:"Polling station 7 · count",sub:"23:00 - 2:00",body:""},
   {id:"c2",g:"Today",title:"Prefecture",sub:"17:00",body:""}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the time Bellini wrote to Teo that he knew, four digits.\nNote below: the number of ballots in the packet, with a zero in front."},
   {id:"n2",title:"For the prefecture",lock:"note",body:"I signed without double-checking the Ponte line. It's my fault, not Nicola's.\nBut nobody touched a ballot.\nAnd whoever knew at two in the morning chose to accuse me at eleven."}],
  tel:[
   {id:"t1",title:"Nicola",sub:"Mon 9:10 · outgoing, 20 min"},
   {id:"t2",title:"Teo",sub:"Mon 2:20 · incoming, 4 min"}]
 },
 photos:[
  {id:"p1",t:"Sun 23:00",title:"The polling station",sc:"seg"},
  {id:"p2",t:"Mon 1:55",title:"Record",sc:"ver"},
  {id:"p3",t:"Mon 9:06",title:"From Nicola",sc:"sch"},
  {id:"p4",t:"Mon 4:00",title:"Afterwards",sc:"caf"},
  {id:"h1",t:"Mon",title:"From Teo",sc:"sms",lock:"album"},
  {id:"h2",t:"Wed",title:"Recount",sc:"rip",lock:"album"}],
 pins:{note:"0492",album:"0204"},
 events:[{id:"a",q:3,kind:"sms",from:"Unknown number",text:"Thief. In Borgoverde votes are counted, not stolen. Shame on you."},
         {id:"b",q:8,kind:"call",from:"Teo",lines:["\"Paolo? Oh, sorry. It's Teo, Ponte's representative.\"","\"If you need me at the prefecture today, I'll repeat everything: at two I told Bellini about the 44, and he replied that he knew.\"","\"Tell him I kept the screenshot.\""]}],
 qs:[
  {t:"13",q:"How many votes for Ponte are written on the section 7 record?",a:["13","tredici|thirteen"],show:"13",hint:"Photo of the record in Gallery.",news:"The number the accusation started from."},
  {t:"44",q:"And how many does the hand-counted tally sheet show?",a:["44","quarantaquattro|forty-four"],show:"44",hint:"The photo Nicola sent.",news:"The difference is 31: exactly the \"vanished\" votes."},
  {t:"Nicola",q:"Who copied the totals onto the record?",any:["nicola"],show:"Nicola, the poll clerk",hint:"Chat with Nicola.",news:"\"I copied the wrong line.\""},
  {t:"492",q:"How many ballots were in the packet at the recount?",a:["492"],show:"492",hint:"Central office email and news.",news:"No missing ballots. Packet intact."},
  {t:"27",q:"After the recount, by how many votes did Bellini lose?",a:["27","27 voti|27 votes","ventisette|twenty-seven"],show:"By 27 votes",hint:"News.",news:"He lost anyway, even with his 31 votes restored."},
  {t:"Teo",q:"Who told Bellini, that night, that the tally sheet said 44?",any:["teo","rappresentant|representative"],show:"Teo, his list representative",hint:"Chat with Teo.",news:"\"He replied that he knows.\" Now that you know who warned Bellini, you've recovered the message Bellini sent Paolo and then deleted.",unlock:"bel"},
  {t:"2:04",q:"At what time did Bellini write to Teo that he'd seen the 13 and was sure it was a mistake?",all:["204"],show:"At 2:04",hint:"Private album: the code is that time, four digits.",news:"\"But I'm still holding the press conference tomorrow.\""},
  {t:"11",q:"At what time did he hold the press conference where he talked about vanished votes?",a:["11","alle 11|at 11","11:00","ore 11|11 am","le 11|at 11:00"],show:"At 11 in the morning",hint:"News.",news:"Nine hours after learning it was a mistake."},
  {t:"removed him from the group",q:"What did Bellini do to Teo when he spoke to the journalists?",any:["grupp|group","tolt|removed","cacciat|kicked","esclus|excluded","rimoss|threw"],show:"He removed him from the list's group",hint:"Chat with Teo.",news:"The one telling the truth was pushed out."},
  {t:"riga",q:"In the protected note, what does Paolo admit he didn't double-check before signing?",any:["riga|line","ponte","verbal|record","total"],show:"The Ponte line",hint:"The code is the number of ballots in the packet, with a zero in front.",news:"A mistake of his, in signing. Not a theft."},
  {t:"no",q:"Did anyone touch the ballots at polling station 7?",a:["no","nessuno|nobody","no nessuno|no nobody","mai|never"],show:"No",hint:"Packet intact, 492 ballots.",news:""},
  {t:"m",q:"What happened at polling station 7?",o:[["r","Paolo Riva made 31 votes disappear"],["n","Nicola stole the votes for Insieme"],["m","Transcription error: Bellini knew and set up the accusation"],["p","The packet was tampered with afterwards"],["i","Teo altered the tally sheet"]],a:"m",show:"Transcription error, accusation set up",hint:"Ballots counted at the recount and the 2:04 message.",news:""}],
 win:{title:"No fraud. A 13 instead of 44, and a set-up accusation.",
  steps:["On the tally sheet Ponte had 44 votes. Nicola, copying, wrote 13 on the record; Paolo signed without double-checking.","The recount found 492 ballots, none missing. Bellini lost anyway, by 27 votes.","At 2:01 Teo, his list representative, had told him about the 44. At 2:04 Bellini replied that he knew.","At 11 he held the press conference about \"vanished votes\" anyway, and removed Teo from the group when he told the truth."],
  end:"At the prefecture Paolo admits his signing error and hands over the 2:04 screenshot. The next day Borgoverde News runs the headline: \"Bellini knew\". At the market, Paolo's mother finds a bunch of flowers with no card. It's from Nicola."}
});
LIB.tune(77,e=>{
 LIB.drop(e,"note","n1");e.map=LIB.nopins(e.map);
 e.lists.mail.find(x=>x.id==="m2").lock="uff";
 e.pins={album:"0204",uff:"0723",note:"3111"};
 e.locks={album:{hint:"The minute he admitted he knew."},uff:{name:"Protected mail",hint:"The polling station number with the zero, then the time we started counting."},note:{hint:"The votes that seemed to have vanished, then the time of the press conference."}};
 e.spots=[
  {id:"s1",x:180,y:120,label:"Polling station 7",title:"Polling station 7 · Manzoni school",sub:"Borgoverde",body:"Count from 23:00 to 2:00. The packet was sealed in front of the list representatives."},
  {id:"s2",x:150,y:104,label:"Central office",title:"Town hall · Central office",sub:"Borgoverde",body:"This is where packets are reopened when someone disputes a record."},
  {id:"s3",x:204,y:142,label:"Hotel Centrale",title:"Hotel Centrale · meeting room",sub:"★ 3,9",body:"Review from the night porter: \"On Monday at 2:30 a candidate booked the room for a press conference at 11. He seemed to already know what to say.\""}];
 LIB.hints(e,["The record is in a photo.","Whoever counted by hand sent another photo.","Who copied the numbers?","The packet was reopened.","How much did he lose by, in the end?","Someone warned the loser that night.","A reply at two in the morning, hidden.","At what time did he speak to the journalists?","What happened to the one who told the truth?","Paolo wrote for the prefecture.","Did anyone touch the ballots?","Ballots counted and the two-in-the-morning message."]);
});
})();
