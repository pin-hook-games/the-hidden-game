(function(){
/* Intrighi 7: Le firme (Castelnuovo, comune inventato). Soluzione: il segretario della lista, Renato Olmi.
   La notte prima della consegna ha aggiunto le 42 firme che mancavano, copiando nomi da un vecchio elenco di iscritti del 2015. */
const SC={
 tav:()=>LIB.obj("#e9dfd0","🖊️","The market stall"),
 m1:()=>LIB.doc("Forms · Monday evening","#2f6b4f",["Signatures collected: 360","Needed: 400","Missing: 40","Rita's photo, 21:10"]),
 nip:()=>LIB.two("#f0d9a0","#7a3b5a","#2f6b4f","With the grandchildren, chestnut festival"),
 pre:()=>LIB.doc("Prefecture · check","#a02822",["Signatures submitted: 402","Deceased signatories: 11","List admitted provisionally","Investigation into the collection"]),
 ult:()=>LIB.doc("Last sheet · Rita's photo","#55606b",["42 signatures, same green pen","Same slanted handwriting","Names in alphabetical order","Rita only uses blue pens"]),
 ele:()=>LIB.doc("2015 membership list","#33658a",["File on the branch computer","Last opened: Monday 23:40","User: secretariat","Names from Abate to Zucca"])
};
const MAP=LIB.prov([[320,84,"#d43d55","Alleanza Civica branch",-90,-16]]);

LIB.add(67,["The signatures","Candidate Dessì wants to know who forged the signatures for his list","Castelnuovo"],{
 map:MAP,scenes:SC,owner:"Rita Bassi",time:"17:30",date:"Thu 13 Nov",homeDate:"Thursday 13 November",
 appIds:"msg tel mail gal cal note drive",
 late:"Rita has been summoned to the prefecture and has to bring her phone. Time's up.",
 brief:"Franco Dessì, Alleanza Civica's mayoral candidate in Castelnuovo, has brought you the phone of Rita Bassi, 64, who collected the signatures to register the list. The prefecture has found that eleven signatories have been dead for years. Rita certified the forms, and formally the blame is hers.",
 quote:"\"Rita is the most honest person I know, but the signature under the forms is hers. She risks being charged, and I risk losing the list. She says she only submitted real signatures, collected one by one at the market. So where do those eleven come from?\"",
 chats:[
  {id:"olmi",name:"Renato Olmi",sub:"Secretary",m:[
   ["Mon 21:15",1,"Renato, we're at 360. We're 40 signatures short and tomorrow at 12 we have to submit. We won't make it."],
   ["Mon 21:20",0,"Bring me the forms at the branch, I'll count them tonight. I'll bring them back to you in the morning and you submit them, don't worry."],
   ["Tue 08:30",0,"Here they are, all sorted. We made it, in the end."],
   ["Tue 08:35",1,"What do you mean \"we made it\"? Last night we were 40 short."],
   ["",2,"1 message deleted on Tuesday."],
   ["Tue 08:36",0,"I filled them in myself, don't worry. You sign the certification and submit. Don't ask questions, Rita.","olm"]]},
  {id:"bianca",name:"Bianca",sub:"",m:[
   ["Wed 23:00",0,"Rita, it's Bianca, Renato's daughter. On Monday night Dad stayed at the branch until one. When he got home he wouldn't look me in the eye. I'm so sorry."],
   ["Wed 23:10",1,"Bianca, sweetheart, it's not your fault."]]},
  {id:"dessi",name:"Franco Dessì",sub:"Candidate",m:[
   ["Tue 12:30",0,"Rita, list submitted! 402 signatures, you're a legend."],
   ["Thu 09:00",0,"Rita, the prefecture says there are eleven dead people among the signatories. On Monday and Tuesday I was in Roma for the regional congress, I didn't see anything. Tell me you don't know anything."]]},
  {id:"tipo",name:"Tipografia Sole",sub:"",m:[
   ["9 Nov",0,"Mrs Bassi, the 30 forms are ready. Receipt in the list's name."]]},
  {id:"pino",name:"Pino",sub:"Insieme",m:[
   ["Insieme",0,"Thu 10:00"]]}
 ],
 lists:{
  mail:[
   {id:"m1",title:"Prefecture",sub:"Outcome of the check",meta:"Wednesday",body:"Signatures submitted: 402. Threshold: 400.\nSignatories found to be deceased: 11.\nAll 11 names are on the last sheet."},
   {id:"m2",title:"Alleanza Civica · branch",sub:"Computer access",meta:"Thursday, at Rita's request",body:"On Monday night the branch computer was used from 23:20 to 01:05, with the \"secretariat\" user.\nFile opened: \"2015 membership list\"."}],
  cal:[
   {id:"c1",g:"This week",title:"Mon · Market",sub:"08:00 - 13:00",body:"Last stall."},
   {id:"c2",g:"This week",title:"Tue · Submit list",sub:"12:00",body:"Court."}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the signatures I had on Monday evening, with a zero in front.\nNote below: the year of the old membership list."},
   {id:"n2",title:"My pens",lock:"note",body:"I only use blue pens, for forty years, since I was a teacher.\nEvery evening I photographed the forms, so nobody could say anything.\nI certified what I saw. What I didn't see, I didn't."}],
  drive:[
   {id:"d1",title:"Form photos",sub:"Folder",meta:"Every evening",body:"One photo per evening from 3 to 10 November.\nMonday 10, 21:10: 360 signatures, all in the signatories' blue or black pen."}],
  tel:[
   {id:"t1",title:"Renato Olmi",sub:"Tue 08:40 · outgoing, 2 min"},
   {id:"t2",title:"Franco Dessì",sub:"Thu 09:05 · incoming, 11 min"}]
 },
 photos:[
  {id:"p1",t:"Mon",title:"Stall",sc:"tav"},
  {id:"p2",t:"Mon 21:10",title:"Monday evening",sc:"m1"},
  {id:"p3",t:"ott",title:"Grandchildren",sc:"nip"},
  {id:"p4",t:"Wed",title:"Prefecture",sc:"pre"},
  {id:"h1",t:"Tue 08:40",title:"Last sheet",sc:"ult",lock:"album"},
  {id:"h2",t:"Thu 16:00",title:"From the branch",sc:"ele",lock:"album"}],
 pins:{note:"2015",album:"0360"},
 events:[{id:"a",q:3,kind:"call",from:"Renato Olmi",lines:["\"Franco? Is that you with Rita's phone?\"","\"Leave it, the responsibility is hers: she signed the certification. You save the list and don't dig.\"","\"Franco?\""]},
         {id:"b",q:8,kind:"sms",from:"Bianca",text:"Mr Dessì, I recorded something my father said on the phone on Tuesday. I don't know who to give it to yet. Maybe a magistrate."}],
 qs:[
  {t:"400",q:"How many signatures were needed to register the list?",a:["400","quattrocento|four hundred"],show:"400",hint:"Prefecture email.",news:"402 were submitted. A list that gets through by two signatures."},
  {t:"360",q:"How many signatures did Rita have on Monday evening?",a:["360","trecentosessanta|three hundred and sixty"],show:"360",hint:"Photo of the forms, Monday at 21:10.",news:"She photographed the forms every evening, all the photos are in Drive."},
  {t:"42",q:"How many signatures appeared between Monday evening and the submission?",a:["42","quarantadue|forty-two"],show:"42",hint:"Submitted minus collected by Monday evening.",news:"In one night, with no stall and no market."},
  {t:"11",q:"How many signatories turn out to be dead?",a:["11","undici|eleven"],show:"Eleven",hint:"Outcome of the check.",news:"All on the last sheet."},
  {t:"Olmi",q:"Who had the forms brought to him on Monday night?",any:["olmi","renato","segretari|secretary"],show:"Renato Olmi, the secretary",hint:"Chat at 21:20.",news:"\"I'll count them tonight.\" Tuesday morning: \"We made it.\" Now that you know who had them, you've recovered the message Olmi deleted.",unlock:"olm"},
  {t:"don't ask questions",q:"What did Olmi write to her at the end of the deleted message? \"Don't ask...\"",any:["domand|question"],show:"\"Don't ask questions, Rita.\"",hint:"Recovered message.",news:"\"I filled them in myself.\" He wrote it, then deleted it."},
  {t:"Roma",q:"The candidate Franco Dessì: where was he on Monday and Tuesday?",any:["roma|roma|rome"],show:"In Roma, at the regional congress",hint:"He writes it on Thursday.",news:"He wasn't there. And Pino, from the rival list, only read the statement."},
  {t:"01:00",q:"Until what time did Olmi stay at the branch, according to his daughter?",a:["1","l'una|one","all'una|at one","01:00","1:00","alle 1|at 1","l'1|1 am","fino all'una|until one","1.00","0100"],show:"Until one",hint:"Bianca's message.",news:"The branch computer confirms it: used from 23:20 to 01:05."},
  {t:"2015",q:"Which file was opened that night on the branch computer? The membership list from which year?",a:["2015","del 2015|from 2015"],show:"The 2015 membership list",hint:"Branch email.",news:"A list from ten years ago. Eleven of those names have died since."},
  {t:"verde",q:"The last sheet is in the private album. What colour is the pen of the 42 signatures?",any:["verd|green"],show:"Green",hint:"The album code is Monday evening's signatures, with a zero in front.",news:"Same pen, same handwriting, names in alphabetical order."},
  {t:"blu",q:"In the protected note Rita writes what pens she's used for forty years. What colour?",any:["blu|blue"],show:"Blue",hint:"The code is the year of the old list.",news:"\"I certified what I saw.\""},
  {t:"o",q:"Who forged the signatures?",o:[["r","Rita Bassi, who certified them"],["o","Renato Olmi, the secretary"],["d","Franco Dessì, the candidate"],["b","Bianca, Olmi's daughter"],["p","The rival Insieme list"],["t","The print shop"]],a:"o",show:"Renato Olmi",hint:"Who had the forms on the night 42 signatures appeared?",news:""}],
 win:{title:"The signatures were added by Renato Olmi, the secretary.",
  steps:["On Monday at 21:10 Rita had 360 signatures out of 400, and photographed them.","Olmi had the forms brought to him \"to count them\" and stayed at the branch until one.","That night he opened the 2015 membership list and added 42 signatures in green pen, names in alphabetical order.","Eleven of those names belong to dead people. On Tuesday he wrote to Rita: \"Don't ask questions\", then deleted the message.","Rita only uses blue pens. Dessì was in Roma, the rival list has nothing to do with it."],
  end:"Dessì looks at the two photos, the evening of the 360 and the green sheet. \"He saved my list with dead people,\" he says. The next day he withdraws his candidacy and accompanies Rita to the prefecture. Bianca waits for them outside, phone in hand."}
});
LIB.tune(67,e=>{
 LIB.drop(e,"note","n1");e.map=LIB.nopins(e.map);
 e.lists.mail.find(x=>x.id==="m2").lock="sez";
 e.pins={album:"0360",sez:"0400",note:"4205"};
 e.locks={album:{hint:"How many I had on Monday evening, with the zero."},sez:{name:"Protected mail",hint:"How many were needed, with the zero."},note:{hint:"How many appeared out of nowhere, then the minutes when the computer was switched off."}};
 e.spots=[
  {id:"s1",x:320,y:84,label:"Branch",title:"Alleanza Civica branch",sub:"Castelnuovo",body:"A computer in the office, a cabinet with the old lists. The keys are held by the secretary and his daughter."},
  {id:"s2",x:300,y:66,label:"Market",title:"Monday market",sub:"Square",body:"The last signature stall: Monday until 1 PM."},
  {id:"s3",x:344,y:104,label:"Court",title:"Court · electoral office",sub:"Castelnuovo",body:"Lists submitted on Tuesday morning. The signatures are counted there, one by one."}];
 LIB.hints(e,["The prefecture wrote down the threshold.","Rita photographs the forms every evening.","Do the maths.","The check found some strange names.","Someone had the forms brought to him.","A deleted message, recovered.","The candidate was far away.","The secretary's daughter mentioned a time.","The branch computer has a log, locked.","The last sheet is hidden.","Rita wrote about her pens.","Who had the forms on the night they appeared?"]);
});
})();
