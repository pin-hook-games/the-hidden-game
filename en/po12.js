(function(){
/* Intrighi 12: I fondi dell'alluvione (San Leone al Mare, comune inventato). Soluzione: l'accusa è costruita.
   Non manca niente: due bonifici da 9.000 € sono scritti due volte nel foglio pubblicato. Il consigliere Cocco lo sapeva da una settimana e ha programmato lo stesso il post. */
const SC={
 all:()=>LIB.obj("#9cc7d6","🌊","San Leone after the flood, 2 October"),
 vol:()=>LIB.group(6,"Volunteers at work, Via del Porto","#55606b"),
 fog:()=>LIB.doc("Published sheet · income","#a02822",["Rows 14 and 15: Fondazione Mare, 9,000","Rows 31 and 32: Banca del Golfo, 9,000","Sheet total: €160,000","(each transfer entered twice)"]),
 tet:()=>LIB.doc("Mortgage for the roof","#55606b",["Bank: Credito Sardo","Amount: €22,000","Signed in June","Instalment: €210 a month"]),
 est:()=>LIB.doc("Fundraiser bank statement","#2f6b4f",["\"San Leone rinasce\" account","Income: €142,000","Documented outgoings: €138,500","Balance: €3,500"]),
 pos:()=>LIB.doc("Scheduled post","#55606b",["Author: Bruno Cocco","Created: 10 November, 22:00","Published: 14 November, 09:00","\"Where are the 18,000 euros?\""])
};
const MAP=LIB.prov([[318,208,"#33658a","municipio",-60,-14],[300,224,"#d43d55","via del Porto",-74,18]]);

LIB.add(72,["The flood funds","The committee wants to know where 18,000 euros went","San Leone al Mare"],{
 map:MAP,scenes:SC,owner:"Nadia Ferro",time:"17:00",date:"Sat 15 Nov",homeDate:"Saturday 15 November",
 appIds:"msg tel mail gal cal note bank social",
 late:"The committee meeting is starting and Nadia wants her phone to reply. Time's up.",
 brief:"The chairman of the San Leone al Mare residents' committee, Luigi Sanna, has brought you the phone of councillor Nadia Ferro, 42. After the October flood Nadia managed the fundraiser. On Friday councillor Bruno Cocco wrote that 18,000 euros are missing. The meeting is tonight.",
 quote:"\"Nadia gave me the phone herself, and that struck me. But in those months she had the roof of her house redone, and people put two and two together. I represent people who lost everything. If the money is missing I'll say so tonight. If it isn't, I'll say that too.\"",
 chats:[
  {id:"rag",name:"Paola Deiana",sub:"Accountant",m:[
   ["7 Nov",0,"Councillor, I've found the error in the published sheet: two 9,000 transfers were entered twice, Fondazione Mare and Banca del Golfo. The sheet says 160,000, but the money that came in is 142,000. The account matches to the cent."],
   ["7 Nov",1,"Thanks Paola. We'll correct the sheet on Monday."],
   ["7 Nov",0,"I already explained it to councillor Cocco this morning too, he'd asked me for the accounts. He said \"got it, thanks\"."]]},
  {id:"cocco",name:"Bruno Cocco",sub:"Councillor",m:[
   ["7 Nov",0,"Councillor, the accountant explained everything to me. A typo, it happens."],
   ["",2,"1 message deleted on 14 November."],
   ["Fri 09:20",0,"It's nothing personal, Nadia. It's the election campaign.","coc"]]},
  {id:"marito",name:"Gianni",sub:"Husband",m:[
   ["giu",0,"Signed the mortgage for the roof. 210 a month for ten years, but at last it doesn't rain in the bedroom."],
   ["giu",1,"About time."]]},
  {id:"sanna",name:"Luigi Sanna",sub:"Committee",m:[
   ["Fri 10:00",0,"Councillor, people are furious. Give me your phone, I'm asking as an honest person."],
   ["Fri 10:05",1,"I'll give it to you. Look at everything, even what embarrasses me."]]},
  {id:"fond",name:"Fondazione Mare",sub:"",m:[
   ["Fri 15:00",0,"Dear councillor, we confirm we made just one €9,000 transfer on 6 October. We're proud of it."]]}
 ],
 lists:{
  bank:[
   {id:"b0",g:"\"San Leone rinasce\" account",title:"Total income",sub:"+ 142.000,00 €"},
   {id:"b1",g:"\"San Leone rinasce\" account",title:"Documented outgoings",sub:"− 138.500,00 €",body:"Invoices from firms, materials and payments to families, one by one."},
   {id:"b2",g:"\"San Leone rinasce\" account",title:"Balance",sub:"3.500,00 €"},
   {id:"b3",g:"Personal account",title:"Roof mortgage instalment",sub:"every month · − €210.00"}],
  social:[
   {id:"s1",g:"Feed",title:"@brunococco",sub:"\"Where are the 18,000 euros?\"",meta:"Fri 09:00",body:"\"The council has lost 18,000 euros of the flood funds. Where are they, councillor Ferro?\"\nScheduled post."},
   {id:"s2",g:"Feed",title:"@sanleone_rinasce",sub:"The income sheet",meta:"ottobre",body:"Sheet published on 30 October: total €160,000."}],
  mail:[
   {id:"m1",title:"Accounts office",sub:"Note on the sheet error",meta:"7 November",body:"Rows 14-15 and 31-32 show the same transfer twice.\nCorrect total: €142,000, matching the bank statement.\nNote copied to councillor Cocco, who had asked for an explanation."}],
  cal:[
   {id:"c1",g:"October",title:"2 Oct · Flood",sub:"",body:""},
   {id:"c2",g:"This week",title:"Sat · Committee meeting",sub:"18:00",body:""}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the money that really came in, in thousands, with a zero in front.\nNote below: the day and month the accountant found the error, four digits."},
   {id:"n2",title:"The sheet",lock:"note",body:"The mistake is mine: I signed the sheet without double-checking it.\nBut the money is all there, and I was sure Cocco knew.\nTonight I'll apologise for the sheet. For the rest, no."}],
  tel:[
   {id:"t1",title:"Paola Deiana",sub:"7 Nov · incoming, 12 min"},
   {id:"t2",title:"Bruno Cocco",sub:"Fri 09:15 · incoming, 1 min"}]
 },
 photos:[
  {id:"p1",t:"2 Oct",title:"Flood",sc:"all"},
  {id:"p2",t:"ott",title:"Volunteers",sc:"vol"},
  {id:"p3",t:"7 Nov",title:"The double rows",sc:"fog"},
  {id:"p4",t:"giu",title:"The mortgage",sc:"tet"},
  {id:"h1",t:"Fri",title:"Statement",sc:"est",lock:"album"},
  {id:"h2",t:"Fri 11:00",title:"Sent by a friend",sc:"pos",lock:"album"}],
 pins:{note:"0711",album:"0142"},
 events:[{id:"a",q:4,kind:"call",from:"Bruno Cocco",lines:["\"Sanna? It's Cocco. I'm told you have Ferro's phone.\"","\"Don't be taken in by bank statements, they're easy to fix. Tonight at the meeting people want answers, not numbers.\"","\"Hello?\""]},
         {id:"b",q:9,kind:"sms",from:"Paola Deiana",text:"Mr Sanna, it's the accountant. I'm sending you the 7 November note: councillor Cocco was copied in too. He read it, he replied \"got it, thanks\"."}],
 qs:[
  {t:"18000",q:"How many euros would be missing according to councillor Cocco?",a:["18000","18.000","18000 euro|18000 euros","18.000 euro|18,000 euros","18.000 €","18mila|18k"],show:"18.000 €",hint:"His post on Snap.",news:"Published on Friday at 9:00."},
  {t:"160000",q:"What total does the income sheet published in October show?",a:["160000","160.000","160000 euro|160000 euros","160.000 euro|160,000 euros","160.000 €","160mila|160k"],show:"160.000 €",hint:"On Snap and in Gallery.",news:"It's the number Cocco starts his sum from."},
  {t:"142000",q:"How much money really came into the fundraiser account?",a:["142000","142.000","142000 euro|142000 euros","142.000 euro|142,000 euros","142.000 €","142mila|142k"],show:"142.000 €",hint:"Bank app.",news:"The difference is exactly 18,000."},
  {t:"2",q:"How many transfers are entered twice in the sheet?",a:["2","due|two","2 bonifici|2 transfers","due bonifici|two transfers"],show:"Two, of 9,000 each",hint:"Photo of the double rows and chat with the accountant.",news:"Fondazione Mare and Banca del Golfo. Two times nine is eighteen."},
  {t:"Fondazione Mare",q:"One of the two donors confirmed they made just one transfer. Which one?",any:["fondazion|foundation|fondazione","mare"],show:"Fondazione Mare",hint:"Friday afternoon's message.",news:"Just one transfer, on 6 October. Entered twice in the sheet."},
  {t:"3500",q:"How much is left in the fundraiser account today?",a:["3500","3.500","3500 euro|3500 euros","3.500 euro|3,500 euros","3.500 €"],show:"3.500 €",hint:"Bank app.",news:"Income minus documented outgoings, to the cent. Nothing is missing."},
  {t:"mutuo",q:"How did Nadia pay for the roof of her house?",any:["mutuo|mortgage"],show:"With a mortgage",hint:"Chat with her husband and photo in Gallery.",news:"Signed in June, four months before the flood. 210 euros a month."},
  {t:"7 November",q:"When did the accountant explain the error to Cocco? Day and month.",all:["7","nov"],show:"On 7 November",hint:"Chat with the accountant and email from the accounts office.",news:"A week before the post. He replied: \"A typo, it happens.\" Now that you know, you've recovered the message Cocco sent and deleted on Friday.",unlock:"coc"},
  {t:"election campaign",q:"How did Cocco justify the post, in the deleted message? \"It's nothing personal, it's...\"",any:["campagna|campaign","elettoral|election"],show:"\"It's the election campaign\"",hint:"Recovered message.",news:"He knew the money was there. He posted anyway."},
  {t:"10 November",q:"The post's details are in the private album. When was it created? Day and month.",all:["10","nov"],show:"On 10 November at 22:00",hint:"The album code is the money that really came in, in thousands, with a zero in front.",news:"Three days after the accountant's explanation, scheduled to go out on Friday morning."},
  {t:"the sheet",q:"In the protected note Nadia writes what she'll apologise for tonight.",any:["foglio|sheet"],show:"For the sheet, signed without double-checking it",hint:"The code is the day and month the accountant found the error.",news:"\"For the rest, no.\""},
  {t:"c",q:"What happened to the 18,000 euros?",o:[["n","Nadia Ferro took them for the roof"],["r","The accountant took them"],["c","They're not missing: it's an error in the sheet, and Cocco knew"],["f","They never arrived from Fondazione Mare"]],a:"c",show:"They're not missing. The accusation is a set-up.",hint:"Compare the sheet with the account, and look at when Cocco found out.",news:""}],
 win:{title:"Nothing is missing. The accusation is a set-up.",
  steps:["The published sheet says €160,000, but €142,000 came into the account: two 9,000 transfers were entered twice.","The outgoings are documented one by one. €3,500 remains in the account.","On 7 November the accountant also explained the error to Cocco, who replied \"a typo, it happens\".","On 10 November Cocco scheduled the post for Friday morning. Then he wrote to Nadia: \"It's the election campaign.\"","Nadia's roof was paid for with a mortgage signed in June."],
  end:"Luigi Sanna opens the meeting with the bank statement projected on the wall. \"Zero euros are missing,\" he says. Then he reads the accountant's note, with the name of who was copied in. Nadia apologises for the sheet. Cocco, at the back of the room, leaves before the questions."}
});
LIB.tune(72,e=>{
 LIB.drop(e,"note","n1");e.map=LIB.nopins(e.map);
 e.lists.mail.find(x=>x.id==="m1").lock="rag";
 e.pins={album:"0142",rag:"0210",note:"1014"};
 e.locks={album:{hint:"What really came in, in thousands, with the zero."},rag:{name:"Protected mail",hint:"The day of the water, then the month."},note:{hint:"The day the post was due to go out, then the first wrong row."}};
 e.spots=[
  {id:"s1",x:318,y:208,label:"Town hall",title:"San Leone town hall",sub:"Accounts office on the second floor",body:"The accountant Paola Deiana checks every transfer, one by one."},
  {id:"s2",x:300,y:238,label:"Via del Porto",title:"Via del Porto",sub:"Flooded area",body:"Building sites opened with the fundraiser money. A sign: \"Works funded by the solidarity of residents\"."},
  {id:"s3",x:346,y:194,label:"Cocco committee",title:"Bruno Cocco's election committee",sub:"Opened on 1 November",body:"Review: \"Posters already printed: Cocco for mayor. The elections are six months away.\""}];
 LIB.hints(e,["Someone shouted it in public.","The published sheet gives a figure.","The account gives another.","Someone found identical rows.","A donation confirmed on Friday.","How much is left in the account?","Nadia has a debt of her own, and says so.","The accountant warned someone, but the email is locked.","A recovered message explains why.","A scheduled post, hidden.","Nadia admits a mistake of her own.","Compare the sheet with the account, and look at when he found out."]);
});
})();
