(function(){
/* Intrighi 1: Fuori onda (Borgoverde, comune inventato). Soluzione: l'addetto stampa Dario Fumagalli ha scaricato la registrazione e l'ha passata, tagliata.
   Ha già in tasca un contratto con la lista avversaria che parte dopo il voto. */
const SC={
 com:()=>LIB.group(5,"Insieme Committee · opening","#33658a"),
 ann:()=>LIB.two("#8fb3c9","#7a3b5a","#1f3a66","With Anna, harvest festival"),
 fil:()=>LIB.shot("Borgoverde Oggi · Wednesday 08:00",["\"We'll sacrifice the Fornaci neighbourhood,","they don't vote for us there anyway.\" (0:12)"]),
 tre:()=>LIB.doc("Train ticket","#2f8f6b",["Borgoverde → Milano Centrale","Tuesday, departing 18:34","1 adult","forwarded by Elisa at 18:22"]),
 con:()=>LIB.doc("Letter of appointment","#a02822",["Alleanza Civica · communications","Appointee: Dario Fumagalli","Start date: 1 December","Signed on 6 November"]),
 acc:()=>LIB.doc("Drive · file activity","#33658a",["Meeting 18 November.m4a","Uploaded by M. Sarti at 18:42","Downloaded by d.fumagalli","Tuesday at 23:50"])
};
const MAP=LIB.prov([[180,120,"#d43d55","comitato",-60,-14],[206,150,"#56666e","Fornaci",9,14]]);

LIB.add(61,["Off the record","Anna wants to know who betrayed her husband Michele","Borgoverde"],{
 map:MAP,scenes:SC,owner:"Michele Sarti",time:"09:15",date:"Thu 20 Nov",homeDate:"Thursday 20 November",
 appIds:"msg tel mail web gal cal note drive",extraApps:[["rec","Recorder","mic","#e2574c,#a02822"]],
 late:"Michele is back from his round of the markets and has taken his phone back. The investigation stops here.",
 brief:"Anna has brought you the phone of her husband, Michele Sarti, 46, mayoral candidate for the Insieme list in Borgoverde. On Wednesday morning a local website published twelve seconds of a private meeting of his. The vote is on Sunday. Michele is at the market until ten.",
 quote:"\"In that audio he seems to despise an entire neighbourhood. He swears the sentence was different. There were only three people in that room, and one of them sold my husband out. Tell me who, before Sunday. He doesn't want to believe it's one of his own.\"",
 chats:[
  {id:"anna",name:"Anna",sub:"Wife",m:[
   ["Wed 08:10",0,"Michele, have you seen Borgoverde Oggi?"],
   ["Wed 08:12",1,"Yes. It's been cut. I was quoting them, not speaking for myself."],
   ["Wed 08:13",0,"Then prove it."]]},
  {id:"dario",name:"Dario",sub:"Press officer",m:[
   ["Tue 17:40",0,"Meeting at six in your office, it's me, you and Elisa. Are you recording as usual?"],
   ["Tue 17:41",1,"Yes, then I'll upload it to the shared folder."],
   ["Wed 08:30",0,"What a disaster. It must have been the driver, Bruno: he'd sworn revenge on you."],
   ["",2,"2 messages deleted on Tuesday night."],
   ["Tue 23:45",0,"Michele, I'm keeping a copy of the Meetings folder, just in case. No need for you to open it tonight.","rec"],
   ["Tue 23:52",0,"All sorted. Goodnight boss.","rec"]]},
  {id:"elisa",name:"Elisa",sub:"Campaign manager",m:[
   ["Tue 18:20",0,"Michele sorry, I have to run: I've got the 18:34 train to Milano, tomorrow I have my mother's appointment. You can fill me in on the rest."],
   ["Tue 18:22",0,"[ticket] So you can see I'm not making it up."],
   ["Wed 08:20",0,"I'm in Milano and I'm only reading this now. At 18:20 I was already out, but I swear on my mother I never leaked anything."]]},
  {id:"bruno",name:"Bruno",sub:"Former driver",m:[
   ["ott",0,"You fired me for being late three times. You'll regret it, Michele."],
   ["Wed 09:00",0,"I saw the audio. It wasn't me: for three weeks I've been driving lorries from Genova to Rotterdam, I haven't set foot in that room since. But I'm enjoying it a bit, I admit."]]},
  {id:"bindi",name:"Laura Bindi",sub:"Alleanza Civica",m:[
   ["Wed 10:00",0,"Michele, I didn't ask for that audio and I won't use it in my rallies. That's not how I want to win. See you at Friday's debate."],
   ["Wed 10:05",1,"I believe you, Laura. See you Friday."]]},
  {id:"arrighi",name:"Arrighi",sub:"Consultant",m:[
   ["Wed 11:00",0,"Candidate, if you like this audio disappears from social media within forty-eight hours. I have the right people. Mates' rates."],
   ["Wed 11:30",1,"No thanks, Arrighi."],
   ["Wed 11:31",0,"As you wish. My offer stands for everyone, you know how it is."]]}
 ],
 lists:{
  rec:[
   {id:"r0",g:"Memo",title:"Meeting 18 November",sub:"Full recording · protected",meta:"To open",body:"40-minute recording, from 18:00 to 18:40.\nTo listen to the right point you need to know which neighbourhood to look for."},
   {id:"r1",g:"Memo · point found",u:"mem",title:"Minute 31, 18:31",sub:"0:20",body:"Dario: \"Shall we go with their proposal on the traffic plan?\"\nMichele: \"If we do what Alleanza Civica says, we'll sacrifice the Fornaci neighbourhood, they don't vote for us there anyway: that's what they think, and it's exactly what I won't do.\"\nThe website published only the words in the middle."}],
  mail:[
   {id:"m1",title:"Borgoverde Oggi",sub:"Request for comment",meta:"Wednesday 07:30",body:"Dear candidate, at 08:00 we're publishing an audio clip received on Tuesday at 23:58 from an anonymous address.\nWould you like to comment?\nLisa Ferrante, newsroom"},
   {id:"m2",title:"Drive",sub:"Shared folder \"Meetings\"",meta:"settembre",body:"The Meetings folder is shared with: d.fumagalli (press officer).\nNobody else has access."}],
  web:[
   {id:"w1",g:"History",title:"Borgoverde Oggi · candidate Sarti's audio",sub:"Wed 08:05"},
   {id:"w2",g:"History",title:"how to prove an audio clip has been cut",sub:"Wed 08:40"}],
  cal:[
   {id:"c1",g:"This week",title:"Tue · Strategy meeting",sub:"18:00 - 18:40",body:"Me, Dario, Elisa. Office."},
   {id:"c2",g:"This week",title:"Fri · Debate with L. Bindi",sub:"21:00",body:"Municipal theatre."},
   {id:"c3",g:"This week",title:"Sun · Election",sub:"",body:""}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the time the file was downloaded on Tuesday night, four digits.\nNote below: the minute of the incriminating sentence and the people in the room, side by side: three digits, then zero."},
   {id:"n2",title:"Dario",lock:"note",body:"In October Dario asked me for a pay rise. I told him: after the vote.\nHe's good, and he knows it. Maybe too good.\nIf I'm wrong about him, I'll quit politics."}],
  drive:[
   {id:"d1",title:"Meeting 18 November.m4a",sub:"Audio",meta:"Activity",body:"Uploaded by m.sarti on Tuesday at 18:42.\nDownloaded by d.fumagalli on Tuesday at 23:50.\nNo other access."}],
  tel:[
   {id:"t1",title:"Dario",sub:"Wed 08:25 · incoming, 6 min"},
   {id:"t2",title:"Elisa",sub:"Wed 08:18 · incoming, 4 min"}]
 },
 photos:[
  {id:"p1",t:"set",title:"Committee",sc:"com"},
  {id:"p2",t:"ott",title:"With Anna",sc:"ann"},
  {id:"p3",t:"Wed 08:01",title:"Screenshot",sc:"fil"},
  {id:"p4",t:"Tue 18:22",title:"From Elisa",sc:"tre"},
  {id:"h1",t:"Wed 13:00",title:"From a friend at the town hall",sc:"con",lock:"album"},
  {id:"h2",t:"Wed 09:10",title:"Activity",sc:"acc",lock:"album"}],
 pins:{note:"3130",album:"2350"},
 events:[{id:"a",q:4,kind:"call",from:"Dario",lines:["\"Anna? It's Dario. Michele told me you have his phone.\"","\"Do me a favour: in the Meetings folder there are confidential campaign files. Don't open them, you might mess things up. I'll take care of it.\"","\"Anna?\""]},
         {id:"b",q:9,kind:"sms",from:"Lisa Ferrante",text:"Mrs Sarti, I can't reveal sources. I can only tell you that the file I received was called \"Meeting 18 November\". The same name your husband had given it."}],
 qs:[
  {t:"Fornaci",q:"In the published audio Michele talks about a neighbourhood. Which one?",any:["fornac"],show:"Fornaci",hint:"There's a screenshot in Gallery and a page in the Browser.",news:"\"We'll sacrifice it, they don't vote for us there anyway.\" Twelve seconds. Now that you know which passage to look for, you've found the right point in the full recording.",unlock:"mem"},
  {t:"Alleanza Civica",q:"In the full recording, whose thinking is Michele reporting?",any:["alleanza|alliance|alleanza","civica|civic|civica"],show:"Alleanza Civica's, the rival list",hint:"Open the Recorder.",news:"\"It's exactly what I won't do.\" The real sentence says the opposite of the published one."},
  {t:"18:31",q:"At what time in the meeting was that sentence said?",all:["1831"],show:"At 18:31",hint:"It's in the title of the point found.",news:"Minute 31 of 40."},
  {t:"3",q:"How many people were in the room?",a:["3","tre|three","3 persone|3 people","tre persone|three people"],show:"Three",hint:"Dario and the Calendar say so.",news:"Michele, Dario and Elisa. One of the three leaked the audio."},
  {t:"18:20",q:"At what time did Elisa leave the meeting?",all:["1820"],show:"At 18:20",hint:"She writes it, and sends the train ticket.",news:"Eleven minutes before the sentence. At 18:34 she was on a train to Milano."},
  {t:"Genova",q:"The former driver Bruno had sworn revenge. Which city does his work start from now?",any:["genova"],show:"From Genova",hint:"Read his Wednesday message.",news:"Lorries to Rotterdam for three weeks. He was never in that room. And Dario was the first to mention his name."},
  {t:"23:58",q:"At what time did the newsroom receive the audio?",all:["2358"],show:"Tuesday at 23:58",hint:"Lisa Ferrante's email.",news:"From an anonymous address, five hours after the meeting."},
  {t:"Dario Fumagalli",q:"Who is the Meetings folder shared with, where Michele uploads the recordings? First name and surname.",all:["dario","fumagalli"],show:"With Dario Fumagalli",hint:"Drive email and file details.",news:"Now you've recovered two messages Dario sent that night. Nobody else has access. Not Elisa, not Bruno, not the opponents.",unlock:"rec"},
  {t:"23:50",q:"At what time did Dario download the file?",all:["2350"],show:"Tuesday at 23:50",hint:"File activity in Drive.",news:"Eight minutes before the audio reached the newsroom. Five minutes earlier he'd written to Michele: \"No need for you to open it tonight.\""},
  {t:"1 December",q:"In the private album there's an appointment signed by Dario with Alleanza Civica. From what date does it start?",a:["1 dicembre|1 december","1° dicembre|1st december","primo dicembre|first of december","dal 1 dicembre|from 1 december","1/12","01/12","1 dic|1 dec"],show:"From 1 December",hint:"The album code is the time of the download.",news:"Signed on 6 November, starting after the vote. Dario was already working for the opponents."},
  {t:"ottobre",q:"In the protected note Michele recounts a request from Dario. In which month?",any:["ottobre|october"],show:"In October: a pay rise",hint:"The code: the minute of the sentence, the people in the room, then a zero.",news:"\"I told him: after the vote.\" Dario found someone who'd pay sooner."},
  {t:"d",q:"Who passed the audio to the website?",o:[["e","Elisa, the campaign manager"],["b","Bruno, the former driver"],["d","Dario Fumagalli, the press officer"],["l","Laura Bindi, the opponent"],["a","Arrighi, the consultant"],["f","Lisa Ferrante, the journalist"]],a:"d",show:"Dario Fumagalli",hint:"Who downloaded the file eight minutes before it was sent?",news:""}],
 win:{title:"It was Dario Fumagalli, the press officer.",
  steps:["In the full recording Michele quotes the opponents to say the opposite: the website only published the words in the middle.","The sentence is from 18:31. Elisa had left at 18:20 to catch a train.","The meetings folder was shared only with Dario, who downloaded the file at 23:50. The newsroom received it at 23:58.","Since 6 November Dario had an appointment with Alleanza Civica, starting on 1 December.","Bruno drives lorries out of Genova, Laura Bindi didn't use the audio, Arrighi only wanted to sell a service."],
  end:"Anna listens to minute 31 in full. \"He was saying the opposite,\" she repeats. Then she sends the full file to Lisa Ferrante. On Friday evening, at the debate, Michele plays it from the stage. Dario doesn't show up."}
});
LIB.tune(61,e=>{
 LIB.drop(e,"note","n1");e.map=LIB.nopins(e.map);
 e.lists.drive.find(x=>x.id==="d1").lock="drv";
 e.pins={album:"2350",drv:"1840",note:"0142"};
 e.locks={album:{hint:"The minute someone took the meeting home."},drv:{name:"Protected file",hint:"The day of the meeting, then how long it lasted."},note:{hint:"The first day of a new job, then the minutes when I uploaded the file."}};
 e.spots=[
  {id:"s1",x:180,y:120,label:"Insieme Committee",title:"Insieme election committee",sub:"Borgoverde",body:"Meeting room on the first floor, only one door. On Tuesday evening there were three people."},
  {id:"s2",x:150,y:150,label:"Station",title:"Borgoverde station",sub:"Regional trains",body:"18:34 departure for Milano: anyone leaving the committee at 18:20 only just makes it."},
  {id:"s3",x:206,y:100,label:"Borgoverde Oggi",title:"Borgoverde Oggi newsroom",sub:"News website · ★ 3.7",body:"Review: \"They publish everything that arrives at night, without wondering where it came from.\""}];
 LIB.hints(e,["The paper published a sentence, and someone saved it.","The whole meeting was recorded.","The right point in the recording has a time.","Who was there, that Tuesday?","One of them left early, on a train.","The former driver wrote from far away.","The paper says when it received it.","The recordings are in a shared folder.","Every file remembers who downloaded it, but that page is locked.","Someone signed an appointment with the opponents.","Michele wrote down a memory, locked.","Who downloaded the file a few minutes before it reached the paper?"]);
});
})();
