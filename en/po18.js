(function(){
/* Intrighi 18: Il giornale (Monteforte, comune inventato). Soluzione: l'editore, Carlo Gentile, ha firmato con Ecoval un contratto
   di pubblicità da 60.000 euro, procurato da Arrighi (Rete Ascolto srl), e ha ordinato di non scrivere più della discarica.
   Falsa pista: la casa al mare di Silvio, comprata con il mutuo e l'eredità della madre. */
const SC={
 red:()=>LIB.group(5,"Eco di Monteforte newsroom","#33658a"),
 dis:()=>LIB.obj("#b7c48a","🚛","The landfill, October"),
 cas:()=>LIB.obj("#9cc7d6","🏠","The little seaside house, deed signed in September"),
 pag:()=>LIB.doc("Eco di Monteforte · page layout","#a02822",["P. 3: \"Landfill, the Region","knew\"  →  PULLED (C.G.)","In its place: advertising","Ecoval, full page"]),
 con:()=>LIB.doc("Advertising contract","#2f6b4f",["Ecoval spa / Eco di Monteforte","€60,000 · 12 months","Signed: Carlo Gentile, publisher","Intermediary: Rete Ascolto srl"]),
 fir:()=>LIB.doc("Resignation · draft","#55606b",["An editor-in-chief","cannot be asked to stay silent","S. Marra","(not yet handed in)"])
};
const MAP=LIB.prov([[70,56,"#33658a","redazione",9,-14],[96,40,"#d43d55","discarica",9,-8]]);

LIB.add(78,["The newspaper","Lisa Ferrante wants to know why her editor stopped writing about the landfill","Monteforte"],{
 map:MAP,scenes:SC,owner:"Silvio Marra",time:"19:30",date:"Fri 21 Nov",homeDate:"Friday 21 November",
 appIds:"msg tel mail gal cal note bank",
 late:"Silvio has come back to the newsroom looking for his phone. Lisa has to put it back on his desk.",
 brief:"Lisa Ferrante, a reporter at the Eco di Monteforte, has brought you the phone of her editor, Silvio Marra, left behind in the meeting room. For three weeks the paper hasn't written a line about the landfill, the story Lisa has been following for a year. In the newsroom they say Silvio has bought himself a house by the sea.",
 quote:"\"Silvio was the one who told me never to give up. Then one Monday he pulled my landfill piece from page three, without explanation. And six weeks ago he bought a house by the sea. Put two and two together, they tell me. I don't want to put two and two together: I want to know.\"",
 chats:[
  {id:"gen",name:"Carlo Gentile",sub:"Publisher",m:[
   ["3 Nov 9:00",0,"Silvio, from today the landfill isn't news. We have other priorities."],
   ["3 Nov 9:05",1,"Carlo, Lisa has the Region's documents. It's the story of the year."],
   ["3 Nov 9:10",0,"It's my paper. If you don't like it, you know where the door is."],
   ["",2,"1 message deleted on 3 November."],
   ["3 Nov 9:12",0,"We've signed with Ecoval, sixty thousand. Without that money we close in January and Lisa's the first one out. Make do with that.","gen"]]},
  {id:"lisa",name:"Lisa",sub:"Reporter",m:[
   ["3 Nov",0,"Silvio, why did you pull the piece? Just tell me that."],
   ["3 Nov",1,"I can't, Lisa. Not yet. Keep everything, don't throw anything away."]]},
  {id:"ban",name:"House mortgage",sub:"Bank",m:[
   ["set",0,"Dear customer, your €80,000 mortgage has been paid out. First instalment in October."]]},
  {id:"sor",name:"Anna",sub:"Sister",m:[
   ["set",0,"Silvio, Mum wanted you to use her money to get the little house by the sea. You did the right thing."],
   ["set",1,"I miss her so much, Anna."]]},
  {id:"arr",name:"N. Arrighi",sub:"",m:[
   ["4 Nov",0,"Mr Marra, a pleasure to meet you. Mr Gentile was very reasonable. I hope you will be too. The Ecoval pages come out on Tuesdays."]]}
 ],
 lists:{
  bank:[
   {id:"b1",g:"September",title:"House deed",sub:"− 120.000,00 €",body:"Payment to the notary for the purchase."},
   {id:"b2",g:"September",title:"Mortgage paid out",sub:"+ 80.000,00 €",body:""},
   {id:"b3",g:"August",title:"Inheritance · Marra Giovanna",sub:"+ 40.000,00 €",body:"Share of his mother's estate."}],
  mail:[
   {id:"m1",title:"Eco administration",sub:"Accounts at 30 October",meta:"ottobre",body:"Without new income the cash lasts until January."},
   {id:"m2",title:"Order of Journalists",sub:"The editor-in-chief",meta:"Thursday",body:"Reply to Mr Marra's query: the publisher cannot require the editor-in-chief not to publish true news of public interest."}],
  cal:[
   {id:"c1",g:"November",title:"3 Nov · Meeting with the publisher",sub:"9:00",body:""},
   {id:"c2",g:"Next week",title:"Mon · Hand in letter",sub:"9:00",body:"To Gentile."}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the day and month they pulled page three, four digits.\nNote below: the thousands of the Ecoval contract, with two zeros in front."},
   {id:"n2",title:"For Lisa",lock:"note",body:"On Monday I'm resigning and taking the contract to the Order.\nThe landfill piece is coming out anyway, under your byline, in another paper. I've already called.\nSorry about these three weeks. I needed the evidence in my hands before speaking."}],
  tel:[
   {id:"t1",title:"Order of Journalists",sub:"Wed · outgoing, 18 min"},
   {id:"t2",title:"Carlo Gentile",sub:"3 Nov 9:15 · outgoing, 1 min"}]
 },
 photos:[
  {id:"p1",t:"ott",title:"Newsroom",sc:"red"},
  {id:"p2",t:"ott",title:"Site visit",sc:"dis"},
  {id:"p3",t:"set",title:"The little house",sc:"cas"},
  {id:"h1",t:"3 Nov",title:"Layout",sc:"pag",lock:"album"},
  {id:"h2",t:"Wed",title:"Contract",sc:"con",lock:"album"},
  {id:"h3",t:"Thu",title:"Draft",sc:"fir",lock:"album"}],
 pins:{note:"0060",album:"0311"},
 events:[{id:"a",q:3,kind:"sms",from:"Lisa",text:"Did you manage to look? Meanwhile I'm rewriting the piece for the third time. I'm not giving up, like you taught me."},
         {id:"b",q:8,kind:"call",from:"Carlo Gentile",lines:["\"Silvio, the Ecoval page comes out on Tuesday, got it?\"","\"...Who's this? This isn't Silvio.\"","\"Put the editor on. Now.\""]}],
 qs:[
  {t:"3 November",q:"On which day did Silvio pull the landfill piece? Day and month.",all:["3","nov"],show:"Monday 3 November",hint:"Chat with the publisher and with Lisa.",news:"Meeting with the publisher at 9."},
  {t:"Carlo Gentile",q:"Who ordered him to pull it? First name and surname.",all:["carlo","gentile"],show:"Carlo Gentile, the publisher",hint:"Chat with the publisher.",news:"\"It's my paper.\" Now that you know who gave the order, you've recovered the message Gentile sent and then deleted.",unlock:"gen"},
  {t:"Ecoval",q:"Which company did the paper sign with, according to the recovered message?",any:["ecoval"],show:"Ecoval",hint:"Recovered message.",news:"The landfill company."},
  {t:"60000",q:"How much is the contract worth?",a:["60000","60.000","60 mila|60k","sessantamila|sixty thousand","60000 euro|60000 euros","60.000 euro|60,000 euros","60.000 €"],show:"60.000 €",hint:"Recovered message and private album.",news:"Without that money, the paper closes in January."},
  {t:"advertising",q:"In the 3 November page layout, what took the place of the page three piece?",any:["pubblic|advert","pagina|page"],show:"A full page of Ecoval advertising",hint:"Private album: the code is the day and month of 3 November.",news:"Initials of whoever pulled it: C.G."},
  {t:"Rete Ascolto",q:"Who acted as intermediary in the contract?",all:["rete","ascolto"],show:"Rete Ascolto srl",hint:"Contract in the album.",news:"Arrighi's company. The same man who writes to Silvio on 4 November."},
  {t:"Arrighi",q:"Who writes to Silvio the next day to tell him Gentile was \"reasonable\"?",any:["arrighi"],show:"N. Arrighi",hint:"Chat.",news:"\"The Ecoval pages come out on Tuesdays.\""},
  {t:"120000",q:"The house by the sea: how much did it cost?",a:["120000","120.000","120 mila|120k","centoventimila|a hundred and twenty thousand","120000 euro|120000 euros","120.000 euro|120,000 euros","120.000 €"],show:"120.000 €",hint:"Bank.",news:"Deed signed in September, before the page three business."},
  {t:"madre",q:"What did he pay for it with, besides the €80,000 mortgage?",any:["eredit|inherit","madre|mother","mamma|mum|mom","successione|estate"],show:"With his mother's inheritance",hint:"Bank and chat with his sister.",news:"€40,000 from the estate in August. The house has nothing to do with it."},
  {t:"Order",q:"Who did Silvio ask whether the publisher could force him to stay silent?",any:["ordin|order|journalists"],show:"The Order of Journalists",hint:"Mail and phone calls.",news:"Answer: no."},
  {t:"dimissioni",q:"In the protected note for Lisa, what will Silvio do on Monday?",any:["dimett|resign","dimission|resignation"],show:"Resign and take the contract to the Order",hint:"The code: the thousands of the contract, with two zeros in front.",news:"And Lisa's piece will come out in another paper, under her byline."},
  {t:"e",q:"Why did the Eco stop writing about the landfill?",o:[["s","Silvio was bought: the house by the sea"],["e","The publisher Gentile sold the silence to Ecoval, through Arrighi"],["l","Lisa had no evidence"],["r","The Region threatened a lawsuit"],["d","Silvio lost interest"]],a:"e",show:"The publisher sold the silence",hint:"Who gave the order, what did he sign, and what money bought the house?",news:""}],
 win:{title:"The silence was sold by the publisher, not the editor.",
  steps:["On 3 November the publisher Carlo Gentile ordered Silvio to pull Lisa's piece. In its place, a page of Ecoval advertising.","Gentile had signed a €60,000 contract with Ecoval. Intermediary: Rete Ascolto srl, Arrighi's company.","The next day Arrighi wrote to Silvio to praise the publisher's \"reasonableness\".","The house by the sea cost €120,000, paid in September with a mortgage and his mother's inheritance.","Silvio gathered the evidence, asked the Order and will resign on Monday."],
  end:"Lisa puts the phone back on the desk, open at the note. Ten minutes later Silvio calls her: \"You've read it, haven't you?\" \"Yes.\" \"Then get the piece ready. This time it's under your name.\""}
});
LIB.tune(78,e=>{
 LIB.drop(e,"note","n1");e.map=LIB.nopins(e.map);
 e.lists.mail.find(x=>x.id==="m2").lock="ord";
 e.pins={album:"0311",ord:"8040",note:"6004"};
 e.locks={album:{hint:"The day they pulled page three."},ord:{name:"Protected mail",hint:"The thousands of the mortgage, then those of the inheritance."},note:{hint:"The thousands of the contract, then the day the consultant got in touch."}};
 e.spots=[
  {id:"s1",x:70,y:56,label:"Eco di Monteforte",title:"Eco di Monteforte newsroom",sub:"Weekly · ★ 4.2",body:"Review: \"For three weeks they haven't written about the landfill. Odd, it was their big campaign.\""},
  {id:"s2",x:100,y:36,label:"Valle Scura",title:"Valle Scura landfill",sub:"Ecoval spa",body:"The story Lisa has been following for a year."},
  {id:"s3",x:318,y:208,label:"The little house",title:"Little house by the sea",sub:"San Leone al Mare",body:"Review from the nearby bar: \"The editor has been coming since September, with his sister. He says it was his mother's dream.\""}];
 LIB.hints(e,["Lisa remembers the day.","Who gave the order?","A recovered message names a company.","…and a figure.","What took the piece's place?","The contract has an intermediary.","The next day someone got in touch.","The house by the sea: how much?","…and with what money.","Silvio asked for an opinion, but the reply is locked.","Silvio wrote to Lisa.","Who gave the order, what did he sign, and what money bought the house?"]);
});
})();
