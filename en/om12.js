(function(){
/* Omicidi 12: Il coro (Trento). Soluzione: la tesoriera Irma. Aveva svuotato la cassa e il maestro aveva chiesto l'estratto conto alla banca. */
const SC={
 coro:()=>LIB.group(7,"Monte Bondone Choir · autumn concert","#33658a"),
 ste:()=>LIB.two("#8fb3c9","#55606b","#1f3a66","With Stefano, Vienna"),
 tre:()=>LIB.doc("Train ticket","#2f8f6b",["Trento → Bolzano","Saturday, departing 21:40","1 adult","posted in the group by Gianni"]),
 ther:()=>LIB.obj("#e9dfd0","🫖","The conductor's red thermos"),
 rend:()=>LIB.doc("Statement to the general meeting","#55606b",["Declared cash balance: €6,200","Signed: the treasurer","Signatories on the account: 1","No auditor"]),
 bank:()=>LIB.doc("Cassa Rurale · balance","#a02822",["Choir account","Balance as of Saturday: €310.00","Cash withdrawals: 41 in three years","Full statement from Monday"])
};
const MAP=LIB.map({name:"Stylised map of Trento",
 water:[["M120 0Q100 120 140 260",14]],
 parks:[`<ellipse cx="50" cy="120" rx="46" ry="70" fill="#d7e2c9"/>`],
 roads:["M160 60H360","M200 30V240","M280 40V230","M160 150H350","M160 210H320"],
 labels:[[206,54,"Station"],[206,144,"Duomo"],[286,104,"Buonconsiglio"],[20,110,"Monte Bondone"],[96,30,"Adige"],[290,204,"Povo"]],
 pins:[[230,170,"#d43d55","choir hall",9,16],[300,80,"#33658a","conductor's home",-110,-8]]});

LIB.add(32,["The choir","The choir's vice-president wants to understand what happened to the conductor","Trento"],{
 map:MAP,scenes:SC,owner:"Bruno Dalpiaz",time:"11:00",date:"Tue 18 Nov",homeDate:"Tuesday 18 November",
 appIds:"msg tel mail gal map cal note",extraApps:[["rec","Recorder","mic","#e2574c,#a02822"]],
 late:"The conductor's son arrived from Vienna and asked for his father's phone. The vice-president had to hand it over.",
 brief:"The vice-president of the Monte Bondone Choir has brought you the phone of the conductor, Bruno Dalpiaz, 67. On Saturday evening, at the reception after the concert, he was taken ill and died in hospital. The tests point to a toxic plant substance.",
 quote:"\"The conductor only drank his own tea, from a thermos. That evening he'd dropped a tenor from the solo, and he wrote to him \"he'll pay for this\". There was also the business of the hall with the parish priest. I don't want to accuse anyone in the choir without knowing. But I want to know.\"",
 chats:[
  {id:"gruppo",name:"Monte Bondone Choir",sub:"Group · 42 singers",m:[
   ["Sat 17:00",0,"Irma: The conductor's red thermos is ready: tea with herbs from my garden, as always. Don't touch it, it's his alone!"],
   ["Sat 17:05",0,"Elda: I'm bringing the strudel. Irma, don't worry, nobody's touching the thermos."],
   ["Sat 21:20",0,"Gianni: Lovely concert even without my solo. I'm off, I've got the 21:40 train to Bolzano. [photo of the ticket]"],
   ["Sat 21:35",0,"Paolo: I'm staying at the organ until ten, so the reception has music."]]},
  {id:"gianni",name:"Gianni",sub:"",m:[
   ["Thu 22:00",0,"Maestro, taking the solo away from me two days before the concert. You'll pay for this."],
   ["Fri 08:00",1,"Gianni, you had a fever and were singing flat. At Christmas the solo's yours, I promise."],
   ["Fri 08:10",0,"You're right. Sorry about last night. At Christmas I'll make you cry."]]},
  {id:"irma",name:"Irma",sub:"Treasurer",m:[
   ["Wed 10:00",1,"Irma, for the general meeting I've asked the bank for the statement for the last three years. I'll collect it on Monday."],
   ["Wed 10:20",0,"Maestro, there's no need, I'll bring the accounts as always. The bank only makes a muddle."],
   ["Wed 10:25",1,"I'll collect it anyway. It's a formality."],
   ["Sat 12:00",0,"Tonight after the concert I'll explain everything calmly. Meanwhile I'll make your tea."]]},
  {id:"luca",name:"Father Luca",sub:"",m:[
   ["Fri 15:00",0,"Maestro, you're right about the hall: it stays with the choir on Tuesdays. I can't come on Saturday, I have a wedding in Rovereto at 9 PM."],
   ["Fri 15:10",1,"Thank you, Father Luca. Peace made."]]},
  {id:"stefano",name:"Stefano",sub:"Son",m:[
   ["Sat 09:00",0,"Dad, good luck tonight. I can't come down from Vienna, I'll watch the video."],
   ["Sat 09:10",1,"Elda will send it to you. We'll sing for you too."]]},
  {id:"elda",name:"Elda",sub:"",m:[
   ["Sat 22:10",0,"Maestro, where have they taken you? You only drank your tea and said it was more bitter than usual."]]}
 ],
 lists:{
  rec:[
   {id:"r0",g:"Memo",title:"1 protected note",sub:"\"For the general meeting\"",meta:"To open",body:"Voice note from Saturday morning.\nTo listen to it you need to know which accounts it's about."},
   {id:"r1",g:"Recovered memo",u:"mem",title:"Note · Saturday 10:20",sub:"0:21",body:"\"Note for the general meeting. The bank has given me the balance in advance: there's 310 euros in the account, not 6,200. Before telling the singers I'll talk to Irma tonight, after the concert. I want to hear it from her.\""}],
  mail:[
   {id:"m1",title:"Cassa Rurale",sub:"Balance in advance",meta:"Saturday 10:05",body:"Dear Maestro, as requested I'm sending you the choir account balance in advance: €310.00.\nThe three-year statement will be ready on Monday."},
   {id:"m2",title:"Minutes of the 2024 general meeting",sub:"Cash statement",meta:"December 2024",body:"The treasurer declares a balance of €6,200.\nFees: €120 a year for each of the 42 singers.\nSole signatory on the account: the treasurer."}],
  map:[
   {id:"g1",g:"Saturday",title:"Choir hall",sub:"18:00 - 22:05",meta:"Visit",body:"Concert at 20:00, reception from 21:15."}],
  cal:[
   {id:"c1",g:"This week",title:"Sat · Concert",sub:"20:00",body:"Then talk to I."},
   {id:"c2",g:"Next week",title:"Mon · Bank",sub:"09:00",body:"Collect the statement."},
   {id:"c3",g:"December",title:"General meeting",sub:"",body:"Statement."}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: how much the singers pay in total in a year.\nNote below: what's really in the account, with a zero in front."},
   {id:"n2",title:"Irma",lock:"note",body:"Irma has been with us for twenty-two years.\nIf she has a problem we'll help her, but that money belongs to the singers.\nI'll ask her to pay it back in instalments and give up the treasury. If she agrees, no report to the police."}],
  tel:[
   {id:"t1",title:"Cassa Rurale",sub:"Sat 09:50 · outgoing, 6 min"},
   {id:"t2",title:"Irma",sub:"Sat 11:40 · incoming, 9 min"}]
 },
 photos:[
  {id:"p1",t:"Sat 19:40",title:"Before going in",sc:"coro"},
  {id:"p2",t:"ago",title:"With Stefano",sc:"ste"},
  {id:"p3",t:"Sat 21:20",title:"From Gianni",sc:"tre"},
  {id:"p4",t:"Sat 21:25",title:"My tea",sc:"ther"},
  {id:"h1",t:"Dec 2024",title:"Statement",sc:"rend",lock:"album"},
  {id:"h2",t:"Sat 10:06",title:"Real balance",sc:"bank",lock:"album"}],
 pins:{note:"0310",album:"5040"},
 events:[{id:"a",q:4,kind:"call",from:"Irma",lines:["\"Anna, is that you? What a tragedy, I can't sleep.\"","\"Listen, on the conductor's phone there are some bank things he hadn't understood. Don't spread them around, they only create pointless suspicion.\"","\"Anna?\""]},
         {id:"b",q:8,kind:"sms",from:"Elda",text:"Anna, I'm writing here because I don't know what to do. On Saturday Irma washed out the red thermos before the ambulance had even arrived."}],
 qs:[
  {t:"Irma",q:"The conductor only drank from his thermos. Who prepared it for him on Saturday?",any:["irma","tesorier|treasurer"],show:"Irma, the treasurer",hint:"She writes it in the choir group.",news:"\"Tea with herbs from my garden. Don't touch it, it's his alone.\" She always makes it: that might mean nothing."},
  {t:"Bolzano",q:"The tenor Gianni had written \"you'll pay for this\". Which city did he take the 21:40 train to?",any:["bolzano"],show:"To Bolzano",hint:"He posted the ticket in the group.",news:"He left before the reception. And on Friday morning he'd apologised: the Christmas solo was already his."},
  {t:"Rovereto",q:"Father Luca had argued with him about the hall. Where was he on Saturday at 9 PM?",any:["rovereto"],show:"In Rovereto, for a wedding",hint:"Friday's message.",news:"And the argument was over: \"Peace made\". His son Stefano is in Vienna, the organist Paolo played until ten."},
  {t:"5040",q:"On to the money. How many euros do the singers pay in total in a year?",a:["5040","5.040","5040 euro|5040 euros","5.040 euro|5,040 euros","5.040 €"],show:"5.040 €",hint:"The minutes of the general meeting give the fee and the number of singers.",news:"Forty-two fees of 120 euros. A small amount, but every year."},
  {t:"6200",q:"What cash balance did the treasurer declare at the last general meeting?",a:["6200","6.200","6200 euro|6200 euros","6.200 euro|6,200 euros","6.200 €"],show:"6.200 €",hint:"Same minutes.",news:"Declared verbally and signed only by her. There's only one signatory on the account."},
  {t:"310",q:"How much is really in the account, according to the bank?",a:["310","310 euro|310 euros","310€","310,00"],show:"310 €",hint:"The bank wrote on Saturday morning.",news:"Now that you know both figures, you've opened the protected voice note in the Recorder.",unlock:"mem"},
  {t:"5890",q:"How many euros are missing compared with the declared balance?",a:["5890","5.890","5890 euro|5890 euros","5.890 euro|5,890 euros","5.890 €"],show:"5.890 €",hint:"Subtract the real balance from the declared one.",news:"Almost six thousand euros gone in forty-one cash withdrawals."},
  {t:"after the concert",q:"In the voice note the conductor says when he'd talk to Irma about it. When?",any:["concerto|concert","stasera|tonight","sabato|saturday"],show:"Saturday evening, after the concert",hint:"Listen to the recovered memo.",news:"He'd already hinted at it on Wednesday, by asking for the statement. On Saturday at noon she wrote to him: \"Meanwhile I'll make your tea\"."},
  {t:"Monday",q:"On which day would the conductor have collected the full statement?",any:["lunedi|monday"],show:"Monday",hint:"Chat with Irma, bank email and Calendar.",news:"On Monday everyone would have known. Saturday was the last chance."},
  {t:"1",q:"The old statement is in the private album. How many signatories are there on the choir account?",a:["1","una|one","una sola|just one","1 firma|1 signatory","una firma|one signatory"],show:"Just one",hint:"The album code is the total fees for one year.",news:"Only the treasurer could withdraw. No auditor, through twenty-two years of trust."},
  {t:"22",q:"In the protected note the conductor writes how many years Irma has been in the choir. How many?",a:["22","ventidue|twenty-two","22 anni|22 years","ventidue anni|twenty-two years"],show:"Twenty-two",hint:"The code is the real balance, with a zero in front.",news:"\"If she agrees, no report to the police.\" He only wanted her to pay it back in instalments."},
  {t:"i",q:"Who did it?",o:[["g","Gianni, the tenor"],["i","Irma, the treasurer"],["l","Father Luca"],["s","Stefano, the son"],["e","Elda, the soprano"],["p","Paolo, the organist"],["n","Nobody: he was taken ill"]],a:"i",show:"Irma, the treasurer",hint:"Who made the tea and had until Monday?",news:""}],
 win:{title:"It was Irma, the treasurer.",
  steps:["The choir account held €310, not the 6,200 declared: €5,890 was missing, withdrawn in cash by the only person with signing rights.","On Wednesday the conductor had told her he'd collect the bank statement on Monday.","On Saturday morning he learned the real balance and decided to talk to her after the concert.","The tea in the red thermos was made by her, \"with herbs from my garden\". The conductor found it more bitter than usual.","Gianni was on the train to Bolzano, Father Luca in Rovereto, Stefano in Vienna."],
  end:"The vice-president listens to the conductor's note. \"He wanted to hear it from her,\" she repeats. \"He would have forgiven her everything.\" She closes the phone. \"At the general meeting I'll read the statement myself. But first I'm going to the carabinieri with the bank statement.\""}
});
LIB.tune(32,e=>{
 LIB.clean(e);e.map=LIB.nopins(e.map);
 e.lists.mail.find(x=>x.id==="m1").lock="ban";
 e.pins={album:"5040",ban:"4212",note:"6210"};
 e.locks={album:{hint:"How much comes in in a year, all together."},ban:{name:"Protected mail",hint:"How many of us sing, then the fee in tens."},note:{hint:"The hundreds declared at the meeting, then the last two digits of the real account."}};
 e.spots=[
  {id:"s1",x:230,y:170,label:"Choir hall",title:"Choir hall",sub:"",body:"Reception from 21:15. The conductor's thermos on the music stand, as always. It's always the same person who fills it."},
  {id:"s2",x:300,y:80,label:"Conductor's home",title:"The conductor's home",sub:"",body:"On the desk, the calendar with \"Mon · Bank\" circled in red."},
  {id:"s3",x:180,y:120,label:"Cassa Rurale",title:"Cassa Rurale",sub:"★ 4,1",body:"Review from a clerk: \"On Saturday a distinguished gentleman came in to ask for the choir account balance. He left looking grim.\""}];
 LIB.hints(e,["The thermos always has the same hand.","The tenor was far away.","The priest was far away.","Do the maths: singers times fee.","The general meeting has minutes.","The bank replied, but the email is locked.","Work out the difference.","A voice note.","The calendar says when.","The old statement is hidden.","The conductor wrote about her.","Who gave him the thermos, and who feared Monday?"]);
});
})();
