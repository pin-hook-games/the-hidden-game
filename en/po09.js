(function(){
/* Intrighi 9: I rimborsi (Borgoverde, comune inventato). Soluzione: il tesoriere del gruppo, Alberto Vanni.
   Presentava ricevute di trasferte a Roma a nome dei consiglieri, firmando con il tablet del gruppo, e incassava sul proprio conto. */
const SC={
 grp:()=>LIB.group(5,"Insieme council group","#33658a"),
 cons:()=>LIB.doc("Council minutes","#55606b",["Tuesday 14 October, 18 - 22","Present: 19","including S. Valli (speaks at 20:15)","Borgoverde, council chamber"]),
 tax:()=>LIB.doc("Taxi receipt · Roma","#b0764a",["2 October","Real amount: €23.00","Claimed: €35.00","(tip \"allowed by the rules\"?)"]),
 fam:()=>LIB.two("#8fb3c9","#7a3b5a","#2f6b4f","With Gloria, old Borgoverde"),
 tab:()=>LIB.obj("#dfe5ea","📱","The group tablet, on the treasurer's desk"),
 ibn:()=>LIB.doc("2023 bank transfer","#2f6b4f",["Christmas dinner share","Sender: Vanni Alberto","IBAN ...4417","Recipient: S. Valli"])
};
const MAP=LIB.prov([[180,120,"#d43d55","council chamber",9,-12]]);

LIB.add(69,["The expenses","Sergio Valli wants to prove he didn't inflate his expenses","Borgoverde"],{
 map:MAP,scenes:SC,owner:"Sergio Valli",time:"08:00",date:"Fri 21 Nov",homeDate:"Friday 21 November",
 appIds:"msg tel mail gal map cal note bank",
 late:"Sergio has to hand his phone to the Guardia di Finanza at 8:30. Time's up.",
 brief:"Sergio Valli, 58, leader of the Insieme group in Borgoverde, has given you his phone. The Court of Auditors is challenging nine expense claims for trips to Roma that he says he never made. At 8:30 he has to report to the Guardia di Finanza.",
 quote:"\"Those receipts bear my name and my digital signature. I went to Roma twice in a year, not eleven times. I'm no saint, but not like this. If it was someone in the group, I want to know before the tax police do.\"",
 chats:[
  {id:"vanni",name:"Alberto Vanni",sub:"Treasurer",m:[
   ["Mon 18:00",0,"Sergio, don't worry about the Court of Auditors: there are the receipts anyway, everything's in order."],
   ["Mon 18:10",1,"Alberto, I've never seen those receipts."],
   ["",2,"2 messages deleted in March."],
   ["Mar 3",0,"Don't waste time on expenses: I'll prepare the receipts for everyone and sign with the group tablet.","van"],
   ["Mar 3",0,"You lot focus on politics, I'll handle the paperwork.","van"]]},
  {id:"gloria",name:"Gloria",sub:"Wife",m:[
   ["Thu 21:00",0,"On 14 October you were at the council until ten, I watched you on the stream while I was ironing. I'll tell anyone you like."],
   ["Thu 21:05",1,"Thanks Gloria."]]},
  {id:"marta",name:"Marta Rosi",sub:"Councillor",m:[
   ["Wed 10:00",0,"Sergio, they're challenging three trips to Roma for me too, which I never made. I don't even know how to sign with the tablet."],
   ["Wed 10:05",1,"So I'm not the only one."]]},
  {id:"osteria",name:"Osteria del Tevere",sub:"",m:[
   ["Thu 15:00",0,"Good afternoon, you asked if you'd ever been to us. There's no booking under the name Valli in our records. The receipts in your name were requested by phone by a certain Alberto."]]},
  {id:"corte",name:"Court of Auditors",sub:"",m:[
   ["7 Nov",0,"Challenge: 9 expense claims for trips to Roma, total €3,870.00, paid into the IBAN ending in 4417."]]}
 ],
 lists:{
  mail:[
   {id:"m1",title:"Court of Auditors",sub:"List of challenged claims",meta:"7 November",body:"9 trips to Roma between March and October, all with receipts from just two restaurants: Osteria del Tevere and Da Mimmo.\nDigital signature applied from the device \"Insieme group tablet\".\nTotal: €3,870.00."},
   {id:"m2",title:"Town council secretariat",sub:"Assigned devices",meta:"gennaio",body:"Insieme group tablet: held by the treasurer, Alberto Vanni.\nSergio Valli's phone: personal, not used for signatures."}],
  map:[
   {id:"g1",g:"Trips to Roma in 2025",title:"Roma",sub:"2 visits",body:"The phone was only in Roma on 2 April and 2 October."},
   {id:"g2",g:"14 October",title:"Borgoverde, council chamber",sub:"18:00 - 22:10",body:"One of the days of the challenged \"trip to Roma\"."}],
  bank:[
   {id:"b0",g:"Account",title:"Account IBAN",sub:"Ends in 2290"},
   {id:"b1",g:"Expenses received in 2025",title:"Expenses for trip of 2 April",sub:"+ 182,00 €"},
   {id:"b2",g:"Expenses received in 2025",title:"Expenses for trip of 2 October",sub:"+ 175,00 €"}],
  cal:[
   {id:"c1",g:"October",title:"14 Oct · Town council",sub:"18:00",body:""},
   {id:"c2",g:"This week",title:"Fri · Guardia di Finanza",sub:"08:30",body:""}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the last four digits of the IBAN the expenses went to.\nNote below: the last four digits of my IBAN."},
   {id:"n2",title:"The taxi",lock:"note",body:"On 2 October in Roma the taxi was 23 euros and I claimed 35. Twelve euros.\nI'm ashamed, I'll pay them back tomorrow.\nBut those 3,870 aren't mine, and whoever took them knows it."}],
  tel:[
   {id:"t1",title:"Alberto Vanni",sub:"Mon 18:15 · incoming, 5 min"},
   {id:"t2",title:"Osteria del Tevere",sub:"Thu 14:50 · outgoing, 3 min"}]
 },
 photos:[
  {id:"p1",t:"set",title:"Group",sc:"grp"},
  {id:"p2",t:"14 Oct",title:"Minutes",sc:"cons"},
  {id:"p3",t:"2 Oct",title:"Taxi",sc:"tax"},
  {id:"p4",t:"lug",title:"With Gloria",sc:"fam"},
  {id:"h1",t:"Thu",title:"The tablet",sc:"tab",lock:"album"},
  {id:"h2",t:"2023",title:"Found again",sc:"ibn",lock:"album"}],
 pins:{note:"2290",album:"4417"},
 events:[{id:"a",q:4,kind:"call",from:"Alberto Vanni",lines:["\"Sergio, listen carefully. Just tell the tax police you made the receipts yourself, it's simpler.\"","\"A fine and that's the end of it. If you start bringing the tablet into it we'll all go down.\"","\"Sergio?\""]},
         {id:"b",q:9,kind:"sms",from:"Marta Rosi",text:"Sergio, I checked: my challenged expenses also went to an IBAN ending in 4417. Mine ends in 8830."}],
 qs:[
  {t:"9",q:"How many expense claims is the Court of Auditors challenging?",a:["9","nove|nine","9 rimborsi|9 claims"],show:"Nine",hint:"The Court's message and Mail.",news:"Trips to Roma between March and October."},
  {t:"3870",q:"For how many euros in total?",a:["3870","3.870","3870 euro|3870 euros","3.870 euro|3,870 euros","3.870 €","3870,00","3.870,00"],show:"3.870 €",hint:"Same challenge.",news:"More than a month's allowance."},
  {t:"2",q:"How many times did Sergio really go to Roma in 2025?",a:["2","due|two","2 volte|2 times","due volte|twice"],show:"Twice",hint:"Maps keeps the list of trips.",news:"On 2 April and 2 October, both reimbursed normally into his account."},
  {t:"town council",q:"Where was Sergio on 14 October, the day of one of the challenged trips?",any:["consiglio|council","consiliare|chamber","borgoverde"],show:"At the town council in Borgoverde",hint:"Maps, minutes in Gallery, and his wife confirms it.",news:"From 18:00 to 22:10, with a speech at 20:15 recorded in the minutes."},
  {t:"Osteria del Tevere",q:"The receipts always come from two restaurants. One is Da Mimmo. What's the other?",any:["tevere"],show:"Osteria del Tevere",hint:"The Court's email.",news:"The osteria has no booking under the name Valli. The receipts were requested by \"a certain Alberto\"."},
  {t:"tablet",q:"From which device was the digital signature applied?",any:["tablet"],show:"From the Insieme group tablet",hint:"Same email.",news:"Not from Sergio's phone."},
  {t:"Vanni",q:"Who holds the group tablet?",any:["vanni","alberto","tesorier|treasurer"],show:"Alberto Vanni, the treasurer",hint:"Secretariat email.",news:"Now that you know who has the tablet, you've recovered the two messages Vanni wrote in March and then deleted.",unlock:"van"},
  {t:"for everyone",q:"In the recovered message, who did Vanni say he'd prepare the receipts for?",any:["tutti|everyone|everybody|all"],show:"\"For everyone\"",hint:"Messages from 3 March.",news:"\"I'll sign with the group tablet.\" Marta Rosi also has three trips she never made."},
  {t:"4417",q:"Which IBAN were the challenged expenses paid into? Last four digits.",a:["4417"],show:"...4417",hint:"The Court's message.",news:"Sergio's IBAN ends in 2290."},
  {t:"Alberto Vanni",q:"There's an old bank transfer in the private album. Whose is the IBAN ending in 4417? First name and surname.",all:["alberto","vanni"],show:"Alberto Vanni's",hint:"The album code is the last four digits of the expenses IBAN.",news:"The 2023 Christmas dinner share, paid from that account."},
  {t:"12",q:"In the protected note Sergio admits a mistake of his own. How many euros?",a:["12","dodici|twelve","12 euro|12 euros","dodici euro|twelve euros","12€"],show:"Twelve euros, on a taxi",hint:"The code is the last four digits of his IBAN.",news:"\"I'll pay them back tomorrow.\" Twelve euros aren't 3,870."},
  {t:"v",q:"Who took the expenses money?",o:[["s","Sergio Valli, the group leader"],["v","Alberto Vanni, the treasurer"],["m","Marta Rosi, the councillor"],["o","The Osteria del Tevere"],["g","Gloria, the wife"]],a:"v",show:"Alberto Vanni",hint:"Who had the tablet, and whose is the IBAN?",news:""}],
 win:{title:"The expenses were pocketed by Alberto Vanni, the treasurer.",
  steps:["Nine trips to Roma for €3,870, with receipts from just two restaurants and a signature from the group tablet.","The tablet was held by Vanni, who in March wrote: \"I'll prepare the receipts for everyone\".","On 14 October, the day of one \"trip\", Sergio was at the town council in Borgoverde.","The money went to the IBAN ending in 4417: Vanni's. Marta Rosi also has fake expenses paid into the same account.","Sergio's only mistake: twelve euros on a taxi."],
  end:"Sergio prints everything out and adds one sheet: the 2 October taxi receipt and a twelve-euro transfer to the council. \"This one's mine,\" he tells the tax police. \"The rest isn't.\" He comes out at 9:10. Alberto Vanni is summoned for 10."}
});
LIB.tune(69,e=>{
 LIB.drop(e,"note","n1");e.map=LIB.nopins(e.map);
 const m2=e.lists.mail.find(x=>x.id==="m2");m2.lock="seg";m2.body+="\nTablet no. 07.";
 e.pins={album:"4417",seg:"0902",note:"2207"};
 e.locks={album:{hint:"The end of the IBAN where the money went."},seg:{name:"Protected mail",hint:"The challenged trips, then the real ones, with the zeros."},note:{hint:"The start of the end of my IBAN, then the tablet number."}};
 e.spots=[
  {id:"s1",x:180,y:120,label:"Council chamber",title:"Borgoverde council chamber",sub:"Town council",body:"On 14 October a session from 18:00 to 23:00. The minutes record Sergio Valli present and speaking twice."},
  {id:"s2",x:206,y:142,label:"Da Mimmo",title:"Trattoria Da Mimmo",sub:"Borgoverde · ★ 4.0",body:"Review: \"This is where the party dinners happen. Receipts? They'll give you as many as you want.\""},
  {id:"s3",x:380,y:16,label:"Roma →",title:"Osteria del Tevere, Roma",sub:"★ 3,6",body:"Review: \"A gentleman from Borgoverde gets books of blank receipts. The owner laughs and hands them over.\""}];
 LIB.hints(e,["The Court of Auditors counted.","…and added up.","Sergio's phone remembers the trips.","On one of those days Sergio was at home, in public.","The receipts always come from the same places.","Who signed digitally, and with what?","The secretariat knows who has the tablet, but the email is locked.","An old message from March.","The Court wrote where the money went.","An old bank transfer, hidden.","Sergio admitted a mistake of his own.","Who had the tablet, and whose is the IBAN?"]);
});
})();
