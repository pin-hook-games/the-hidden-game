(function(){
/* Intrighi 8: La delibera delle 23:58 (San Leone al Mare, comune inventato). Soluzione: il vicesindaco Ferri.
   Dopo la seduta ha fatto resettare la password di un impiegato in ferie e ha sostituito la tavola 3: un'area verde diventata edificabile, sul terreno del cognato. */
const SC={
 aul:()=>LIB.group(7,"Town council · Monday evening","#33658a"),
 t1:()=>LIB.doc("Plan 3 · as voted","#2f6b4f",["Former holiday camp site","Designation: public green space","Voted Monday at 21:40","Unanimous"]),
 sky:()=>LIB.obj("#e6ebef","⛷️","Mattia at the mountain hut · Monday 23:30"),
 cat:()=>LIB.two("#9cc7d6","#7a3b5a","#1f3a66","With Giulio, Capo Sud"),
 t2:()=>LIB.doc("Plan 3 · as published","#a02822",["Former holiday camp site","Designation: building land","File modified Monday 23:58","User: m.loi"]),
 vis:()=>LIB.doc("Registry · former holiday camp site","#55606b",["Owner: Immobiliare Golfo","Sole partner: Ugo Pala","Bought in September","as restricted land"])
};
const MAP=LIB.prov([[318,208,"#33658a","municipio",-60,-14],[346,226,"#d43d55","former camp",9,4]]);

LIB.add(68,["The 23:58 resolution","Councillor Serra has seen that the published resolution isn't the one voted","San Leone al Mare"],{
 map:MAP,scenes:SC,owner:"Ada Romano",time:"09:00",date:"Thu 20 Nov",homeDate:"Thursday 20 November",
 appIds:"msg tel mail gal cal note",extraApps:[["atti","Acts","folder","#4a5d7a,#1f2c44"]],
 late:"Ada has to go into the office and open the executive meeting. She's asking for her phone back.",
 brief:"Councillor Pino Serra has brought you the phone of Ada Romano, 47, town clerk of San Leone al Mare. Resolution 112, voted on Monday evening, was published with a different attachment. Ada is the only one who can publish council acts, and that's why she's being accused.",
 quote:"\"I was in the chamber: plan 3 said public green space. The one online says building land. Ada swears she published the right version and knows nothing about the rest. She gave me the phone herself. She wants it known who did it before this morning's executive meeting.\"",
 chats:[
  {id:"ferri",name:"Deputy Mayor Ferri",sub:"",m:[
   ["Mon 22:00",0,"Ada, great work tonight. Do the publication tomorrow morning, no rush."],
   ["Mon 22:05",1,"I already published it at 19:30, before the session, as the rules require. Tonight I'm only updating the vote result."],
   ["",2,"2 messages deleted on Monday night."],
   ["Mon 23:30",0,"Ada, there's a graphics error in plan 3. I'll fix it, I won't bother you.","fer"],
   ["Mon 23:31",0,"No need for you to check. Goodnight.","fer"]]},
  {id:"mattia",name:"Mattia Loi",sub:"Records office",m:[
   ["Mon 23:35",0,"[photo] Greetings from the mountain hut, ma'am! Skiing tomorrow, back next Monday. Don't look for me 😄"],
   ["Wed 10:00",0,"I'm told my user account changed a plan on Monday night. I was at two thousand metres with no computer. And I haven't changed my password in months: I didn't change it."]]},
  {id:"serra",name:"Pino Serra",sub:"Councillor",m:[
   ["Tue 09:00",0,"Ada, plan 3 online isn't the one we voted. What's going on?"],
   ["Tue 09:20",1,"I don't know, Pino. I'll check right away."]]},
  {id:"it",name:"IT support",sub:"",m:[
   ["Tue 11:00",1,"Who asked for a password reset for m.loi on Monday evening?"],
   ["Tue 11:30",0,"Phone request at 23:40 from Deputy Mayor Ferri's number. He said it was urgent for the publication and the user was on holiday."]]},
  {id:"sind",name:"Mayor Pes",sub:"",m:[
   ["Tue 12:00",0,"Ada, on Monday I left right after the vote, I was in Cagliari at dawn. Do all the checks."]]}
 ],
 lists:{
  atti:[
   {id:"x1",g:"Resolution 112",title:"Publication",sub:"Mon 19:30 · user a.romano",body:"Text and attachments published by Ada at 19:30."},
   {id:"x2",g:"Resolution 112",title:"Vote result",sub:"Mon 22:10 · user a.romano",body:"Result updated: approved unanimously at 21:40."},
   {id:"x3",g:"Resolution 112",title:"Plan 3 replaced",sub:"Mon 23:58 · user m.loi",meta:"Change",body:"Plan 3 attachment replaced.\nUser: m.loi.\nDevice: laptop not registered with the council."}],
  mail:[
   {id:"m1",title:"Session recording",sub:"Monday, minute 92",meta:"Tuesday",body:"The chair reads: \"Plan 3, former holiday camp site, designated as public green space.\"\nVote at 21:40, unanimous."},
   {id:"m2",title:"Personnel office",sub:"Leave",meta:"novembre",body:"Mattia Loi: on leave from 17 to 23 November."}],
  cal:[
   {id:"c1",g:"This week",title:"Mon · Town council",sub:"20:00",body:"Resolution 112."},
   {id:"c2",g:"This week",title:"Thu · Executive",sub:"09:30",body:""}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the time plan 3 was changed, four digits.\nNote below: the resolution number, with a zero in front."},
   {id:"n2",title:"Ferri",lock:"note",body:"On Monday night Ferri wrote to me not to check.\nIn twenty-two years nobody has ever told me not to check.\nThe former holiday camp site belongs to Immobiliare Golfo. The partner, Ugo Pala, married Ferri's sister: he's his brother-in-law.\nToday at the executive I'll say it, with the documents in front of me."}],
  tel:[
   {id:"t1",title:"Deputy Mayor Ferri",sub:"Mon 23:29 · incoming, 1 min"},
   {id:"t2",title:"IT support",sub:"Tue 11:05 · outgoing, 6 min"}]
 },
 photos:[
  {id:"p1",t:"Mon 20:00",title:"Session",sc:"aul"},
  {id:"p2",t:"Mon 19:25",title:"Plan 3, before",sc:"t1"},
  {id:"p3",t:"Mon 23:35",title:"From Mattia",sc:"sky"},
  {id:"p4",t:"ago",title:"With Giulio",sc:"cat"},
  {id:"h1",t:"Tue 09:15",title:"Plan 3, now",sc:"t2",lock:"album"},
  {id:"h2",t:"Tue 15:00",title:"Registry",sc:"vis",lock:"album"}],
 pins:{note:"0112",album:"2358"},
 events:[{id:"a",q:4,kind:"call",from:"Deputy Mayor Ferri",lines:["\"Ada? Ah, Councillor Serra, good morning.\"","\"Look, it's an IT error, the lad from the records office did it. Let's not drag the clerk into it, I'll do her the favour of closing the matter myself.\"","\"Can you hear me?\""]},
         {id:"b",q:9,kind:"sms",from:"Mattia Loi",text:"Ma'am, the hut has the guest register and photos of the dinner. At 23:58 I was at the table with twelve others. I'll send them to you."}],
 qs:[
  {t:"112",q:"What number is the disputed resolution?",a:["112","n. 112|no. 112","numero 112|number 112","la 112|the 112"],show:"112",hint:"Acts app.",news:"Approved unanimously on Monday at 21:40."},
  {t:"public green space",q:"In plan 3 as voted in the chamber, how is the former holiday camp site designated?",any:["verde|green"],show:"Public green space",hint:"Session recording and photo in Gallery.",news:"The chair read it out at minute 92."},
  {t:"19:30",q:"At what time did Ada publish the resolution?",all:["1930"],show:"Monday at 19:30",hint:"Acts app, first line.",news:"Before the session, as the rules require. At 22:10 she only updated the vote result."},
  {t:"23:58",q:"At what time was plan 3 replaced?",all:["2358"],show:"At 23:58",hint:"Acts app, last line.",news:"From a laptop not registered with the council."},
  {t:"m.loi",q:"With which user was the change made?",any:["mloi","loi"],show:"m.loi",hint:"Same line.",news:"The account of Mattia Loi, from the records office. Not Ada's."},
  {t:"at the hut",q:"Where was Mattia Loi on Monday night?",any:["rifugi|hut","montagna|mountain","sciare|ski","sci|skiing"],show:"At the mountain hut, on leave",hint:"He sent a photo at 23:35.",news:"On leave from the 17th to the 23rd, at two thousand metres, without a computer. And he says he didn't change his password."},
  {t:"23:40",q:"At what time did someone ask IT support to reset m.loi's password?",all:["2340"],show:"At 23:40",hint:"Chat with IT support.",news:"Eighteen minutes before the change."},
  {t:"Ferri",q:"From which number did the request come?",any:["ferri","vicesindaco|deputy"],show:"From Deputy Mayor Ferri",hint:"Same chat.",news:"\"Urgent for the publication, the user is on leave.\" Now that you know, you've recovered the two messages Ferri sent Ada and then deleted.",unlock:"fer"},
  {t:"graphics error",q:"How did Ferri justify the change, in the deleted message? \"A ... error\"",any:["grafic|graphic"],show:"\"A graphics error\"",hint:"Recovered messages.",news:"\"No need for you to check.\" He wrote it at 23:31, nine minutes before asking for the reset."},
  {t:"Cagliari",q:"Mayor Pes: where was she at dawn on Tuesday?",any:["cagliari"],show:"In Cagliari",hint:"Tuesday's message.",news:"She left right after the vote."},
  {t:"edificabile",q:"The published plan 3 is in the private album. What has the site become?",any:["edificabil|building","costruir|build"],show:"Building land",hint:"The album code is the time of the change.",news:"From public green space to building land, overnight."},
  {t:"cognato",q:"The site belongs to Immobiliare Golfo, partner Ugo Pala. Who is Ugo Pala to the deputy mayor?",any:["cognat|brother-in-law|brother in law"],show:"His brother-in-law",hint:"Ada wrote it in the protected note. The code is the resolution number, with a zero in front.",news:"Bought in September as restricted land. With the new plan it's worth ten times as much."},
  {t:"f",q:"Who changed the resolution?",o:[["a","Ada Romano, the clerk"],["m","Mattia Loi, the employee"],["f","Deputy Mayor Ferri"],["s","Mayor Pes"],["p","Pino Serra, the councillor"],["i","IT support"]],a:"f",show:"Deputy Mayor Ferri",hint:"Who asked for a password reset for an employee on leave?",news:""}],
 win:{title:"Plan 3 was changed by Deputy Mayor Ferri.",
  steps:["In the chamber plan 3 designated the former holiday camp as public green space. Ada published that one, at 19:30.","At 23:30 Ferri wrote to her about a \"graphics error\" and told her not to check, then deleted the messages.","At 23:40 he had the password of Mattia Loi, on leave at the mountain hut, reset, and at 23:58 the plan was replaced using that account.","In the new plan the site is building land. It belongs to Ugo Pala's Immobiliare Golfo, Ferri's brother-in-law.","Mattia was at dinner with twelve others, the mayor in Cagliari."],
  end:"Pino Serra gives the phone back to Ada at 9:25. She walks into the executive with two sheets: the 19:30 plan and the 23:58 one. She puts them in front of the deputy mayor, who for the first time in twenty-two years can't find anything to say."}
});
LIB.tune(68,e=>{
 LIB.drop(e,"note","n1");e.map=LIB.nopins(e.map);
 e.lists.atti.find(x=>x.id==="x3").lock="att";
 e.pins={album:"2358",att:"0112",note:"5840"};
 e.locks={album:{hint:"The minute the plan changed."},att:{name:"Protected act",hint:"The resolution number, with the zero in front."},note:{hint:"The minutes of whoever changed the plan, then the minutes when he asked for a password."}};
 e.spots=[
  {id:"s1",x:318,y:208,label:"Town hall",title:"San Leone town hall",sub:"Town clerk's office",body:"Only the clerk publishes council acts. But anyone with a technical office account can replace an attachment."},
  {id:"s2",x:66,y:44,label:"Rifugio Monte Lete",title:"Rifugio Monte Lete",sub:"1,400 m · ★ 4.8",body:"Review: \"No signal after 10 PM, just the wifi in the dining room. Perfect for switching off.\""},
  {id:"s3",x:346,y:226,label:"Former camp",title:"Former holiday camp site",sub:"San Leone al Mare",body:"A new sign on the gate: \"Private property · Immobiliare Golfo\".",u:"fer"}];
 LIB.hints(e,["Every resolution has a number.","In the chamber it was read aloud.","Ada knows when she published.","The acts remember every change, but that line is locked.","Same line: under which name?","The owner of that name was far away, with a photo.","IT support received a request.","…from which number?","Someone justified himself, then deleted it.","The mayor was far away.","The published plan is hidden.","Ada wrote who's behind the land.","Who asked for the password of an employee on leave?"]);
});
})();
