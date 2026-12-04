(function(){
/* Intrighi 10: Il sondaggio (Monteforte, comune inventato). Soluzione: il consulente Arrighi.
   Ha ribaltato i numeri del sondaggio di Sofia e lo ha venduto ai giornali prima che le interviste fossero chiuse. Lavora per due candidati opposti. */
const SC={
 ist:()=>LIB.group(4,"Istituto Polis · the office","#33658a"),
 ori:()=>LIB.doc("Poll · original file","#2f6b4f",["Interviews: 800","Conti (Alleanza Civica): 46%","Ferrara (Lista Monteforte): 41%","Undecided: 13%"]),
 pub:()=>LIB.doc("Il Corriere di Valle · Friday","#a02822",["\"Ferrara soars: 47 to 40\"","Source: Istituto Polis","Arrived at the newsroom","Thursday at 10:00"]),
 mat:()=>LIB.two("#8fb3c9","#7a3b5a","#1f3a66","With Matteo, birthday dinner"),
 c2:()=>LIB.doc("Two contracts","#55606b",["Arrighi · communications consultancy","for D. Conti: from 1 September","for G. Ferrara: from 15 September","both ongoing"]),
 fat:()=>LIB.doc("Arrighi invoice","#a02822",["To: Il Corriere di Valle","\"Sale of poll data\"","2.000,00 €","Issued Thursday"])
};
const MAP=LIB.prov([[70,56,"#d43d55","Istituto Polis",9,-12]]);

LIB.add(70,["The poll","Prof. Danieli wants to know who flipped his institute's poll","Monteforte"],{
 map:MAP,scenes:SC,owner:"Sofia Leone",time:"12:00",date:"Sat 15 Nov",homeDate:"Saturday 15 November",
 appIds:"msg tel mail gal cal note drive",
 late:"Sofia has to go on the radio to explain the poll. She needs her phone.",
 brief:"Prof. Danieli, owner of the Istituto Polis in Monteforte, has brought you the phone of his analyst Sofia Leone, 33. On Friday a newspaper published one of the institute's polls with the results flipped. Sofia's boyfriend is a candidate on the list that comes out well.",
 quote:"\"In thirty years I've never published a false number. Sofia says those numbers aren't hers. But she's the one with the file, and the young man is standing with Ferrara. I want to believe her. The phone has to prove it, not me.\"",
 chats:[
  {id:"dan",name:"Prof. Danieli",sub:"",m:[
   ["Thu 20:30",1,"Professor, interviews closed at 8. Conti ahead by five points. I'll send you the report in the morning."],
   ["Fri 08:00",0,"Sofia, the Corriere says 47 to 40 for Ferrara. What did you send?"],
   ["Fri 08:05",1,"Nothing! The report hasn't left here yet."]]},
  {id:"mat",name:"Matteo",sub:"Boyfriend",m:[
   ["Fri 08:30",0,"Sofia, I swear I've never seen that poll. In fact it embarrasses me: it looks like a favour to us."],
   ["Fri 08:35",1,"I know, Matteo. I never sent you the file."]]},
  {id:"arr",name:"Arrighi",sub:"Business partner",m:[
   ["1 Sep",0,"Sofia, from today I'm the institute's business partner: give me access to the polls folder, so I can sell them better."],
   ["1 Sep",1,"The professor told me. But nothing goes out without his signature."],
   ["",2,"2 messages deleted on Thursday."],
   ["Thu 09:40",0,"Sofia, a couple of decimals either way don't change the science. The client's in a hurry.","arr"],
   ["Thu 09:45",0,"Never mind, I'll take care of it. You enjoy your day.","arr"]]},
  {id:"red",name:"Corriere di Valle",sub:"Newsroom",m:[
   ["Fri 11:00",0,"Dr Leone, the poll reached us on Thursday at 10 from your business partner, with an invoice. If there's an error we'll publish a correction."]]},
  {id:"conti",name:"Daria Conti",sub:"",m:[
   ["Fri 12:00",0,"Dr Leone, my consultant tells me not to worry, that \"numbers can be adjusted\". The same consultant, I found out yesterday, also works for Ferrara."]]}
 ],
 lists:{
  mail:[
   {id:"m1",title:"Istituto Polis",sub:"Survey schedule",meta:"ottobre",body:"Telephone interviews: from Monday 10 to Thursday 13 November, closing at 20:00.\nSample: 800 residents."},
   {id:"m2",title:"Drive",sub:"Polls folder · access",meta:"settembre",body:"Access granted to: s.leone (analyst), danieli (owner), a.arrighi (business partner, since 1 September)."}],
  cal:[
   {id:"c1",g:"This week",title:"Thu · Interviews close",sub:"20:00",body:""},
   {id:"c2",g:"This week",title:"Sat · Radio Valle",sub:"13:00",body:"Explain the poll."}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the interviews in the sample, with a zero in front.\nNote below: the time the file reached the newspaper, four digits."},
   {id:"n2",title:"The file",lock:"note",body:"On Thursday at 10 the interviews were still open. No number could be final.\nWhoever sold that file sold a number that didn't exist yet.\nAnd flipped it too."}],
  drive:[
   {id:"d1",title:"Sondaggio_Monteforte.xlsx",sub:"Original version",meta:"Thursday 20:15",body:"Saved by s.leone after the interviews closed.\nConti 46%, Ferrara 41%, undecided 13%."},
   {id:"d2",title:"Sondaggio_Monteforte_def.xlsx",sub:"Modified copy",meta:"Thursday 09:52",body:"Saved by a.arrighi at 09:52, with interviews still in progress.\nFerrara 47%, Conti 40%, undecided 13%."}],
  tel:[
   {id:"t1",title:"Arrighi",sub:"Thu 09:38 · incoming, 2 min"},
   {id:"t2",title:"Prof. Danieli",sub:"Fri 08:02 · incoming, 9 min"}]
 },
 photos:[
  {id:"p1",t:"ott",title:"Office",sc:"ist"},
  {id:"p2",t:"Thu 20:15",title:"The real file",sc:"ori"},
  {id:"p3",t:"Fri 07:50",title:"The newspaper",sc:"pub"},
  {id:"p4",t:"set",title:"With Matteo",sc:"mat"},
  {id:"h1",t:"Fri 12:10",title:"From Daria Conti",sc:"c2",lock:"album"},
  {id:"h2",t:"Fri 11:05",title:"From the newsroom",sc:"fat",lock:"album"}],
 pins:{note:"1000",album:"0800"},
 events:[{id:"a",q:3,kind:"call",from:"Arrighi",lines:["\"Professor, is that you with Sofia's phone? What a mess.\"","\"It must have been a transcription error by the girl. I only forwarded the file, in good faith. Let's not make a fuss.\"","\"Professor?\""]},
         {id:"b",q:9,kind:"sms",from:"Matteo",text:"Sofia, I asked Ferrara who does his communications. He said Arrighi. Since 15 September."}],
 qs:[
  {t:"800",q:"How many interviews are in the sample?",a:["800","ottocento|eight hundred","800 interviste|800 interviews"],show:"800",hint:"Email about the survey schedule.",news:"Interviews from Monday to Thursday, closing on Thursday at 8."},
  {t:"Conti",q:"In Sofia's original file, who's ahead?",any:["conti","daria"],show:"Daria Conti, 46 to 41",hint:"Photo of the file and Drive.",news:"A five-point lead for Conti."},
  {t:"Ferrara",q:"And in the poll published by the newspaper?",any:["ferrara"],show:"Ferrara, 47 to 40",hint:"Photo of the newspaper in Gallery.",news:"The winner has been flipped."},
  {t:"20:00",q:"At what time did the interviews close on Thursday?",a:["20","20:00","alle 20|at 20","le 20|8 pm","20.00","alle otto|at eight","le otto|eight"],show:"At 20:00",hint:"Survey schedule.",news:"Before that time no number was final."},
  {t:"10:00",q:"At what time did the newspaper receive the poll?",a:["10","10:00","alle 10|at 10","le 10|10 am","10.00","alle dieci|at ten","le dieci|ten"],show:"Thursday at 10:00",hint:"The newsroom writes it.",news:"Ten hours before closing. Whoever sent it sold numbers that didn't exist yet."},
  {t:"09:52",q:"At what time was the modified copy saved?",all:["952"],show:"Thursday at 09:52",hint:"Drive.",news:"Eight minutes before it was sent to the newspaper, with interviews still in progress."},
  {t:"a.arrighi",q:"With which user was it saved?",any:["aarrighi","arrighi"],show:"a.arrighi",hint:"Same Drive page.",news:"The institute's business partner since 1 September. Now that you have the name, you've recovered the two messages Arrighi deleted on Thursday.",unlock:"arr"},
  {t:"couple of decimals",q:"How did Arrighi justify the change to Sofia? \"A ... either way don't change the science.\"",any:["decimal"],show:"\"A couple of decimals either way\"",hint:"Recovered messages.",news:"Six points, not a couple of decimals. \"The client's in a hurry.\""},
  {t:"Matteo",q:"Sofia's boyfriend is a candidate with Ferrara. What's his name?",any:["matteo"],show:"Matteo",hint:"Chat.",news:"He says he's never seen the file. And he has no access in Drive."},
  {t:"2",q:"Daria Conti found something out about her consultant. How many candidates does Arrighi work for?",a:["2","due|two","per due|for two","2 candidati|2 candidates","due candidati|two candidates"],show:"For two: Conti and Ferrara",hint:"Conti's message, and there's a document in the album.",news:"One against the other, in the same election."},
  {t:"2000",q:"Arrighi's invoice to the newspaper is in the private album. How much did he get?",a:["2000","2.000","2000 euro|2000 euros","2.000 euro|2,000 euros","2.000 €","2.000,00"],show:"2.000 €",hint:"The album code is the interviews, with a zero in front.",news:"\"Sale of poll data.\" Fake data, sold as real."},
  {t:"didn't exist yet",q:"In the protected note Sofia writes that Arrighi sold a number that...",any:["esistev|exist","ancora|yet"],show:"\"Didn't exist yet\"",hint:"The code is the time the file reached the newspaper.",news:"\"And flipped it too.\""},
  {t:"a",q:"Who flipped the poll?",o:[["s","Sofia Leone, the analyst"],["m","Matteo, the boyfriend"],["d","Prof. Danieli"],["a","Arrighi, the business partner"],["c","Daria Conti"],["r","The newspaper's newsroom"]],a:"a",show:"Arrighi",hint:"Who saved the modified copy and sold it?",news:""}],
 win:{title:"The poll was flipped by Arrighi.",
  steps:["In Sofia's file, saved on Thursday at 20:15, Conti was ahead 46 to 41.","At 09:52 on Thursday, with interviews still open, Arrighi saved a copy with Ferrara ahead 47 to 40.","At 10 he sent it to the newspaper with a €2,000 invoice.","Arrighi was the institute's business partner and works as a consultant for both Conti and Ferrara.","Matteo had no access to the file, Sofia never sent it."],
  end:"Professor Danieli calls the newsroom in front of you and dictates the correction word for word. Then he revokes Arrighi's access to the folder. \"Thirty years,\" he says. \"And a man who works for everyone ruins it for me.\" Sofia goes on the radio at 1 PM with the real file."}
});
LIB.tune(70,e=>{
 LIB.drop(e,"note","n1");e.map=LIB.nopins(e.map);
 e.lists.drive.find(x=>x.id==="d2").lock="def";
 e.pins={album:"0800",def:"2000",note:"2052"};
 e.locks={album:{hint:"How many people we spoke to, with the zero."},def:{name:"Protected file",hint:"The time the interviews closed."},note:{hint:"The hundreds pocketed for the poll, then the minutes of the wrong save."}};
 e.spots=[
  {id:"s1",x:70,y:56,label:"Istituto Polis",title:"Istituto Polis",sub:"Research and polling · ★ 4.4",body:"Review: \"Serious, slow, precise. They won't give you a number before they have it.\""},
  {id:"s2",x:96,y:36,label:"Radio Valle",title:"Radio Valle",sub:"Monteforte",body:"On Saturday Sofia will be on air to explain the poll."},
  {id:"s3",x:180,y:120,label:"Rete Ascolto",title:"Rete Ascolto srl",sub:"Borgoverde",body:"The company of the institute's \"business partner\", since 1 September."}];
 LIB.hints(e,["The institute wrote down how big the sample is.","Sofia's file says who's winning.","The newspaper says something else.","The interviews had a schedule.","The newsroom said when it received it.","A second copy, under lock and key.","Same copy: who saved it?","Someone justified himself, then deleted it.","Sofia's boyfriend has a name.","A candidate found something out about her consultant.","A hidden invoice.","Sofia wrote down a thought, locked.","Who saved the modified copy and sold it?"]);
});
})();
