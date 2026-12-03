(function(){
/* Intrighi 3: La foto (San Leone al Mare, comune inventato). Soluzione: Rocco Melis, alleato della stessa coalizione.
   Ha commissionato un fotomontaggio di Elena accanto a un imprenditore indagato per prenderle il posto in lista. */
const SC={
 ori:()=>LIB.group(3,"Lido Azzurro · 15 August, 23:10","#9cc7d6"),
 fal:()=>LIB.group(4,"The photo going round · \"Elena and Saro Greco\"","#9cc7d6"),
 lis:()=>LIB.doc("Ponte list · order","#33658a",["1. Marco Fadda, head of list","2. Elena Costa","3. Rocco Melis","4. Anna Puddu"]),
 kid:()=>LIB.two("#f0d9a0","#7a3b5a","#2f6b4f","With Sara at the market"),
 fat:()=>LIB.doc("Studio Pixel · invoice","#a02822",["Client: R. Melis","\"Graphic editing for leaflet\"","250,00 €","10 November"]),
 prof:()=>LIB.doc("@verita_sanleone profile","#55606b",["Created Tuesday 11 November","Posts: 1","Followers: 0","First post: Thursday 09:00"])
};
const MAP=LIB.prov([[318,208,"#d43d55","Lido Azzurro",-96,4],[300,196,"#33658a","casa",-40,-14]]);

LIB.add(63,["The photo","Elena wants to know who spread a fake photo of her","San Leone al Mare"],{
 map:MAP,scenes:SC,owner:"Elena Costa",time:"19:30",date:"Fri 14 Nov",homeDate:"Friday 14 November",
 appIds:"msg tel mail web gal cal note social",
 late:"Elena has to go on stage for her rally. She's asking for her phone back.",
 brief:"Elena Costa, 38, a candidate for the Ponte list in San Leone al Mare, has handed you her phone. Since yesterday morning a photo of her at a summer party has been going round, with her arm around a businessman under investigation. She says he wasn't there that evening. The rally is in half an hour.",
 quote:"\"They're asking me to withdraw. The opponents are sharing it everywhere and the first to do so was Aldo Russo. But I have that photo, the real one. I want to know who took my party and put someone else in it.\"",
 chats:[
  {id:"coal",name:"Ponte Coalition",sub:"Group · 9",m:[
   ["Thu 09:30",0,"Marco Fadda: Elena, what's this about? Clear it up by this evening."],
   ["Thu 09:40",1,"It's a photomontage. I have the original."],
   ["",2,"1 message deleted on Thursday at 09:03."],
   ["Thu 09:02",0,"Rocco Melis: If Elena withdraws the place on the list goes to me, right? Just asking so I can get organised.","roc"],
   ["Thu 10:00",0,"Rocco Melis: Elena, I'm with you. All the way."]]},
  {id:"ivo",name:"Ivo graphic designer",sub:"",m:[
   ["Thu 21:00",0,"Elena, I have to tell you something and I'm ashamed. A week ago I did a job for a \"satirical\" leaflet. They gave me a photo of you and one of Greco. I didn't know it would end like this."],
   ["Thu 21:05",1,"Who asked you, Ivo?"],
   ["Thu 21:30",0,"I'll send you the invoice. I don't want trouble, but I don't want to keep this to myself either."]]},
  {id:"russo",name:"Aldo Russo",sub:"Opponent",m:[
   ["Thu 11:00",0,"Elena, I shared that photo at 10:40. I was wrong: now that I've seen your denial I've taken it down and I'm apologising publicly. I didn't make it, I just saw it going round."],
   ["Thu 11:10",1,"Thanks Aldo. Taking it down is something."]]},
  {id:"saro",name:"Saro Greco's lawyer",sub:"",m:[
   ["Thu 15:00",0,"Dear madam, on 15 August my client was in Malta, with tickets and hotel. He too intends to sue whoever spread the photo."]]},
  {id:"lucia",name:"Lucia",sub:"Friend",m:[
   ["15 Aug",0,"[photo] The three of us at the Lido Azzurro! Will you post it in the group?"],
   ["Thu 08:50",0,"Ele, what's this photo? That evening it was me, you and Paola. That's it. I have it too."]]},
  {id:"marco",name:"Marco Fadda",sub:"Head of list",m:[
   ["Thu 19:00",0,"Elena, if the photo's still going round tomorrow I'll have to ask you to step back. I'm sorry."],
   ["Thu 19:10",1,"Give me a day, Marco."]]}
 ],
 lists:{
  social:[
   {id:"s1",g:"The photo going round",title:"@verita_sanleone",sub:"First post · Thursday 09:00",body:"\"Here's who candidate Costa goes dancing with.\"\nProfile created Tuesday 11 November. Only one post."},
   {id:"s2",g:"The photo going round",title:"@aldorusso_sindaco",sub:"Shared Thursday at 10:40",meta:"Removed",body:"Shared at 10:40, removed at 11:05 with an apology."},
   {id:"s3",g:"Your profile",title:"@elena.costa",sub:"Post from 16 August",body:"\"August bank holiday with my oldest friends.\" The real photo, three people."}],
  mail:[
   {id:"m1",title:"Ivo · Studio Pixel",sub:"Invoice",meta:"Thursday 21:32",body:"\"Here's the invoice for the job. The client asked me in person, on 7 November.\"\nClient: R. Melis. Graphic editing for leaflet. €250.00."},
   {id:"m2",title:"Ponte",sub:"List order",meta:"ottobre",body:"1. Marco Fadda. 2. Elena Costa. 3. Rocco Melis. 4. Anna Puddu.\nIf someone withdraws, the following candidates move up one place."}],
  web:[
   {id:"w1",g:"History",title:"how to spot a photomontage",sub:"Thu 09:10"},
   {id:"w2",g:"History",title:"saro greco under investigation port contracts",sub:"Thu 09:15"}],
  cal:[
   {id:"c1",g:"August",title:"15 Aug · Lido Azzurro",sub:"21:00",body:"With Lucia and Paola."},
   {id:"c2",g:"This week",title:"Fri · Rally",sub:"20:00",body:"Harbour square."}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the time of the fake photo's first post, four digits.\nNote below: Rocco's position on the list, then the money paid to the designer."},
   {id:"n2",title:"Rocco",lock:"note",body:"In October Rocco wanted second place and Marco chose me.\nSince then he smiles at me too much.\nI don't want to believe it. But if it's him, I'll say it from the stage."}],
  tel:[
   {id:"t1",title:"Ivo graphic designer",sub:"Thu 20:55 · incoming, 1 min"},
   {id:"t2",title:"Rocco Melis",sub:"Thu 10:02 · incoming, 3 min"}]
 },
 photos:[
  {id:"p1",t:"15 Aug 23:10",title:"The three of us",sc:"ori"},
  {id:"p2",t:"Thu 09:05",title:"The one going round",sc:"fal"},
  {id:"p3",t:"ott",title:"The list",sc:"lis"},
  {id:"p4",t:"set",title:"With Sara",sc:"kid"},
  {id:"h1",t:"Thu 21:32",title:"From Ivo",sc:"fat",lock:"album"},
  {id:"h2",t:"Thu 09:20",title:"The profile",sc:"prof",lock:"album"}],
 pins:{note:"3250",album:"0900"},
 events:[{id:"a",q:3,kind:"call",from:"Rocco Melis",lines:["\"Elena? It's Rocco. How are you, dear?\"","\"Listen, if you need a hand on stage tonight I'm here. And if you decide to step back, nobody will judge you. Think about it.\"","\"Elena?\""]},
         {id:"b",q:8,kind:"sms",from:"Lucia",text:"Ele, Paola's found the video from the evening too. It's just the three of us, and terrible music. Shall I send it to you?"}],
 qs:[
  {t:"Lido Azzurro",q:"Where was the party photo taken?",any:["lido","azzurro"],show:"At the Lido Azzurro, on 15 August",hint:"Calendar and Gallery.",news:"An August bank holiday party with friends."},
  {t:"3",q:"How many people are in the original photo?",a:["3","tre|three","3 persone|3 people","tre persone|three people"],show:"Three",hint:"Look at the 15 August photo in Gallery.",news:"Elena, Lucia and Paola. In the photo going round there's one extra."},
  {t:"Malta",q:"Where was Saro Greco on 15 August, according to his lawyer?",any:["malta"],show:"In Malta",hint:"The lawyer's message.",news:"With tickets and hotel. That evening he couldn't have been at the Lido Azzurro."},
  {t:"09:00",q:"Who posted the photo first? At what time did the first post go up?",all:["900"],show:"Thursday at 09:00",hint:"Open Snap.",news:"From a profile, @verita_sanleone, with only one post and zero followers."},
  {t:"2",q:"How many days before the first post was that profile created?",a:["2","due|two","2 giorni|2 days","due giorni|two days"],show:"Two days earlier",hint:"The profile was created on Tuesday the 11th.",news:"A profile born for a single photo."},
  {t:"10:40",q:"Aldo Russo shared it. At what time?",all:["1040"],show:"At 10:40",hint:"He writes it himself, and Snap says so.",news:"An hour and forty minutes later. And at 11:05 he took it down, with an apology. He's not the one who made it."},
  {t:"Ivo",q:"Who actually made the photomontage?",any:["ivo","grafic|graphic|designer","pixel"],show:"Ivo, the Studio Pixel graphic designer",hint:"Read Thursday evening's chat.",news:"\"A satirical leaflet\", they'd told him."},
  {t:"Rocco Melis",q:"Which client did Ivo work for? First name and surname.",all:["rocco","melis"],show:"Rocco Melis",hint:"The invoice is in Mail.",news:"An ally, on the same list. Now that you know who he is, you've recovered the message Rocco deleted in the coalition group.",unlock:"roc"},
  {t:"09:02",q:"At what time did Rocco write the message he later deleted?",all:["902"],show:"At 09:02",hint:"Ponte Coalition group.",news:"Two minutes after the first post. \"If Elena withdraws the place on the list goes to me, right?\""},
  {t:"terzo",q:"What position is Rocco on the list?",a:["3°","terzo|third","al terzo|in third","terzo posto|third place","n. 3|no. 3","numero 3|number 3","3 posto|3rd place","al terzo posto|in third place"],show:"Third, right after Elena",hint:"The list order is in Mail and in Gallery.",news:"If Elena withdraws, he moves up to second place."},
  {t:"250",q:"The invoice is in the private album. How much did Rocco pay?",a:["250","250 euro|250 euros","250€","250,00"],show:"250 €",hint:"The album code is the time of the first post.",news:"Dated 10 November, the day before the profile was born."},
  {t:"ottobre",q:"In the protected note Elena says since when Rocco has been \"smiling too much\". Since which month?",any:["ottobre|october"],show:"Since October, when Marco chose her",hint:"The code: Rocco's position on the list, then the money to the designer.",news:"\"If it's him, I'll say it from the stage.\""},
  {t:"r",q:"Who spread the fake photo?",o:[["a","Aldo Russo, the opponent"],["i","Ivo, the graphic designer"],["r","Rocco Melis, the ally"],["m","Marco Fadda, the head of list"],["g","Saro Greco"],["l","Lucia, the friend"]],a:"r",show:"Rocco Melis",hint:"Who paid for the montage and stands to gain the place?",news:""}],
 win:{title:"The photo was commissioned by Rocco Melis, the ally.",
  steps:["The real photo from 15 August has three people. Saro Greco was in Malta that evening.","The montage was made by Ivo, a graphic designer, paid €250 by Rocco Melis on 10 November.","The profile that posted it was born on the 11th, the first post is from Thursday at 09:00.","At 09:02 Rocco asked in the group whether, if Elena withdrew, the place would go to him, then deleted the message.","Aldo Russo only shared it and then took it down, Marco Fadda was asking for clarification."],
  end:"Elena goes on stage with her phone in her hand and the real photo on the screen. She doesn't name names. She shows the three friends, then the invoice, then looks towards the second row, where Rocco stops clapping."}
});
LIB.tune(63,e=>{
 LIB.drop(e,"note","n1");e.map=LIB.nopins(e.map);
 e.lists.mail.find(x=>x.id==="m1").lock="fat";
 e.pins={album:"0900",fat:"1508",note:"0711"};
 e.locks={album:{hint:"The time that profile spoke for the first time."},fat:{name:"Protected mail",hint:"The day of the party, then the month."},note:{hint:"The day he asked in person, then the day the profile was born."}};
 e.spots=[
  {id:"s1",x:330,y:220,label:"Lido Azzurro",title:"Lido Azzurro",sub:"Beach club · ★ 4.2",body:"On the August bank holiday, a beach party. Review: \"Lovely photos, and no politicians, thank goodness.\""},
  {id:"s2",x:300,y:196,label:"Ponte Committee",title:"Ponte list committee",sub:"San Leone al Mare",body:"In the window, the list of candidates in order."},
  {id:"s3",x:350,y:196,label:"Studio Pixel",title:"Studio Pixel · graphics",sub:"★ 3,3",body:"Review: \"He'll do any montage for you, as long as you pay. Even things he shouldn't.\""}];
 LIB.hints(e,["Elena remembers where she was on the August bank holiday.","Count the people in the real photo.","The other man's lawyer replied.","Who posted it first, and when?","The profile has a date of birth.","An opponent shared it, then apologised.","The designer called, and wrote.","An invoice, under lock and key.","In the coalition someone wrote too soon.","The list has an order.","The invoice is also somewhere hidden.","Elena wrote about a smile.","Who paid for the montage, and who gains the place?"]);
});
})();
