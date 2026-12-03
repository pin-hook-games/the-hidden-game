(function(){
/* episodio 14: Ritorno di fiamma (Palermo). Soluzione: Tradisce, con l'ex moglie Daniela. La chat sulla casa è la copertura. */
const SC={
 rest:()=>LIB.obj("#f0d9a0","🍝","Trattoria Lo Cascio, dining room"),
 fish:()=>LIB.obj("#cfe0ea","🐟","Market, Rosalia's stall"),
 el:()=>LIB.two("#8fb3c9","#7a3b5a","#1f3a66","With Elena, ten years married"),
 house:()=>LIB.obj("#f6e3b0","🏠","The Mondello house, for sale"),
 cef:()=>LIB.two("#9cc7d6","#a0522d","#1f3a66","Cefalù · \"Like twenty years ago\""),
 rec:()=>LIB.doc("Baglio dei Mori, Cefalù","#b0764a",["Double room, 2 guests","25 October: €160.00","15 November: €175.00","Paid in cash"])
};
const MAP=LIB.map({name:"Stylised map of Palermo",
 water:[["M260 0Q300 80 400 110",60]],
 parks:[`<ellipse cx="90" cy="50" rx="50" ry="26" fill="#d7e2c9"/>`,`<ellipse cx="40" cy="200" rx="34" ry="40" fill="#d7c9b8"/>`],
 roads:["M150 20V240","M210 60V240","M60 130H300","M80 190H300","M150 80H240"],
 labels:[[60,44,"La Favorita"],[156,74,"Libertà"],[160,124,"Politeama"],[216,184,"Kalsa"],[156,236,"Station"],[250,150,"Cala"],[70,184,"Zisa"],[150,14,"towards Mondello"],[330,50,"Gulf"],[10,236,"Monreale"]],
 pins:[[230,200,"#33658a","trattoria",9,16],[110,150,"#33658a","Home",-40,4],[176,88,"#d43d55","6 stops",9,4],[236,216,"#56666e","mercato",9,16]]});

EPISODES[14]={...LIB.apps("msg tel mail web gal map cal note bank drive",[["seg","Signal","mic","#5b6ee1,#2b348f"]]),
 n:14,timer:1800,map:MAP,scenes:SC,owner:"Simone Lo Cascio",time:"09:30",date:"Sat 22 Nov",homeDate:"Saturday 22 November",
 brief:"Elena has brought you the phone of her husband Simone, 47, owner of a trattoria in the Kalsa, in Palermo. He's at the fish market and always leaves his personal phone at the till.",
 quote:"\"Daniela, his ex-wife, moved back to Palermo in September. Since then his head's been elsewhere. I read their chat: they only talk about selling an old house they still own together. Nothing at all. Maybe it's my jealousy. You tell me, so I can stop.\"",
 chats:[
  {id:"elena",name:"Elena",sub:"Wife",m:[
   ["Tue 14:50",1,"Going to the fish supplier, back by half five."],
   ["Fri 14:45",1,"Supplier. See you later."],
   ["Sat 15 · 08:00",1,"Off to the wine fair in Marsala. Back tomorrow."],
   ["Sat 15 · 08:02",0,"On your own?"],
   ["Sat 15 · 08:05",1,"Who else would I go with."]]},
  {id:"daniela",name:"Daniela",sub:"",m:[
   ["Mon 10:00",0,"The agency has an offer for Mondello: 310,000. What do you think?"],
   ["Mon 10:20",1,"Let's accept. We'll talk to the notary."],
   ["Wed 11:00",0,"Completion set for Tuesday 2 December at 11."],
   ["Wed 11:05",1,"I'll be there. I'll bring the documents."]]},
  {id:"rosalia",name:"Rosalia fish",sub:"",m:[
   ["Fri 15:40",0,"Simone, I waited for you at the market at three as agreed. You didn't come."],
   ["Fri 15:41",0,"That's the third time this month. If you're not interested in the swordfish tell me, and I'll give it to someone else."],
   ["Fri 18:10",1,"Sorry Rosalia, something came up. I'll come by on Monday."]]},
  {id:"teresa",name:"Teresa",sub:"",m:[
   ["Tue 17:30",0,"Simò, I saw you on Via Libertà. With Daniela. Arm in arm."],
   ["Tue 17:45",1,"It was about the house."],
   ["Tue 17:46",0,"I'm your sister, not an idiot. For a house you shake hands, you don't link arms."]]},
  {id:"marzia",name:"Marzia",sub:"",m:[
   ["Thu 23:10",0,"Boss, on Tuesday and Friday afternoon I opened the dining room again. I'm owed overtime."],
   ["Thu 23:20",1,"You're right. I'll put it in your pay packet."]]},
  {id:"agata",name:"Agata",sub:"",m:[
   ["Mon 09:00",0,"Simone, the November supplier invoices are missing. And there are two cash withdrawals with no receipt, on 24 October and 14 November."],
   ["Mon 09:30",1,"My own expenses. Put them down as personal."],
   ["Mon 09:31",0,"As your accountant, I'll note it. As Elena's friend, I'd rather not know."]]},
  {id:"vitale",name:"Dr Vitale",sub:"",m:[
   ["Wed 12:00",0,"Good morning, confirming the deed for 2 December. I need the documents of both sellers."],
   ["Wed 12:10",1,"Mrs Daniela will bring them this week."]]}
 ],
 lists:{
  seg:[
   {id:"x0",g:"Conversations",title:"1 protected conversation",sub:"Disappearing messages",meta:"To open",body:"A conversation with disappearing messages turned on.\nTo recover it you need to know who it's with."},
   {id:"x1",g:"Recovered · D.",u:"dan",title:"19 September",sub:"We shouldn't have",body:"her: \"We shouldn't have.\"\nyou: \"I know. But I've thought of you for seven years.\""},
   {id:"x2",g:"Recovered · D.",u:"dan",title:"7 October",sub:"Tuesday and Friday",body:"you: \"Tuesday and Friday from three to five at yours. At home I'll say I'm going to the supplier.\"\nher: \"And to talk we only use this one. On the other chat, only the house.\""},
   {id:"x3",g:"Recovered · D.",u:"dan",title:"14 November",sub:"Cefalù tomorrow",body:"you: \"Cefalù tomorrow, like in October. I told Elena Marsala.\"\nher: \"Like twenty years ago.\""},
   {id:"x4",g:"Recovered · D.",u:"dan",title:"20 November",sub:"After the completion",body:"her: \"After 2 December we won't have the house as an excuse any more.\"\nyou: \"Then I'll have to choose.\""}],
  mail:[
   {id:"m1",title:"Cuffaro Agency",sub:"Purchase offer",meta:"17 November",body:"Mondello villa, owned by Lo Cascio - Ferrante in equal shares.\nOffer: €310,000.\nMrs Cuffaro, estate agent"},
   {id:"m2",title:"Vitale notary's office",sub:"Sellers' details",meta:"19 November",body:"Seller 1: Lo Cascio Simone, resident in the Kalsa.\nSeller 2: Ferrante Daniela, resident in the Libertà area since 10 September."},
   {id:"m3",title:"Marsala wine fair",sub:"Newsletter",meta:"1 November",body:"This year's edition will be held from 5 to 7 December."}],
  map:[
   {id:"g1",g:"Repeated stops · November",title:"Libertà area, the same front door",sub:"6 stops",meta:"15:00 - 17:00",body:"Tuesday 4, Friday 7, Tuesday 11, Friday 14, Tuesday 18, Friday 21.\nAlways from about 3 to 5 PM."},
   {id:"g2",g:"Repeated stops · November",title:"Fish market",sub:"1 stop",meta:"Mon 17",body:"Only one visit this month, on a Monday morning."},
   {id:"g3",g:"Weekend",title:"Cefalù",sub:"Sat 15 - Sun 16 November",meta:"One night",body:"A baglio farmhouse outside town. Same place as 25 October.\nNo visit to Marsala."}],
  bank:[
   {id:"b1",g:"Withdrawals",title:"Cash withdrawal",sub:"14 Nov · − €180.00"},
   {id:"b2",g:"Withdrawals",title:"Cash withdrawal",sub:"24 Oct · − €160.00"},
   {id:"b3",g:"Payments",title:"Florist, Libertà area",sub:"18 Nov · − €35.00"},
   {id:"b4",g:"Payments",title:"Fish market, Rosalia",sub:"17 Nov · − €420.00"}],
  cal:[
   {id:"c1",g:"November",title:"Every Tue and Fri · Supplier",sub:"15:00 - 17:00",body:"Recurring event created on 7 October."},
   {id:"c2",g:"November",title:"Sat 15 · Marsala",sub:"All day",body:""},
   {id:"c3",g:"December",title:"Tue 2 · Completion",sub:"11:00",body:"Notary Vitale."}],
  web:[
   {id:"w1",g:"History",title:"baglio cefalù double room",sub:"13 Nov"},
   {id:"w2",g:"History",title:"how to turn on disappearing messages",sub:"7 Oct"},
   {id:"w3",g:"History",title:"getting back with ex-wife after seven years",sub:"20 Nov"}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the day and month of the first message on Signal.\nThe note below: the day of the completion and the number of stops in November."},
   {id:"n2",title:"After the 2nd",lock:"note",body:"After the completion we won't have any excuse to see each other.\nElena picked me up when I was in pieces.\nDaniela is the one I was in pieces over.\nI have to choose, and I can't."}],
  drive:[
   {id:"d1",title:"Supplier orders",sub:"Sheet",meta:"November",body:"Fish: Rosalia, delivery agreed on Fridays at 3 PM at the market.\nNovember: three pick-ups missed, one done on a Monday."}],
  tel:[
   {id:"t1",title:"Daniela",sub:"Fri 14:40 · outgoing, 1 min"},
   {id:"t2",title:"Rosalia fish",sub:"Fri 15:20 · missed"},
   {id:"t3",title:"Elena",sub:"Sat 15 · 21:00 · missed"}]
 },
 photos:[
  {id:"p1",t:"Thu",title:"Dining room",sc:"rest"},
  {id:"p2",t:"Mon 17 · 07:40",title:"Market",sc:"fish"},
  {id:"p3",t:"giu",title:"With Elena",sc:"el"},
  {id:"p4",t:"set",title:"Mondello",sc:"house"},
  {id:"h1",t:"Sun 16 Nov",title:"Us",sc:"cef",lock:"album"},
  {id:"h2",t:"Sun 16 Nov",title:"Bill",sc:"rec",lock:"album"}],
 pins:{note:"0206",album:"1909"},
 qs:[
  {t:"Mondello",q:"Elena read the chat with Daniela. Where is the house they're selling?",any:["mondello"],show:"In Mondello",hint:"It's in the chat and in the agency's offer.",news:"A villa in joint ownership, an offer, a completion. The chat is clean. Too clean: there isn't even a \"how are you\"."},
  {t:"6",q:"Let's leave the words and look at the movements. How many stops did Simone make at the same front door in November?",a:["6","sei|six","6 soste|6 stops","sei soste|six stops"],show:"Six",hint:"Maps keeps the list of repeated stops.",news:"Six times in the same place, always from three to five."},
  {t:"Tuesday and Friday",q:"On which days of the week?",all:["mart|tue","ven|fri"],show:"Tuesdays and Fridays",hint:"Read the dates of the stops.",news:"The same days he writes to Elena \"going to the supplier\"."},
  {t:"3",q:"And did he see the supplier? How many times this month did Simone not turn up at Rosalia's?",a:["3","tre|three","3 volte|3 times","tre volte|three times"],show:"Three times",hint:"Rosalia throws it in his face, and there's a sheet in Drive.",news:"Rosalia sells fish and waits for him in vain on Fridays at three. She's the alibi, not the lover."},
  {t:"Libertà",q:"Which area is that front door in?",any:["liberta"],show:"In the Libertà area",hint:"It's in the title of the stop.",news:"On the other side of the city from the market."},
  {t:"Daniela",q:"Who has lived in the Libertà area since September? Write the name.",any:["daniela","ferrante"],show:"Daniela, the ex-wife",hint:"The notary wrote down the residence of both sellers.",news:"Resident there since 10 September. Now that you know who it's with, you've recovered the disappearing conversation in the Signal app.",unlock:"dan"},
  {t:"settembre",q:"On Signal it's a different story. In which month did it start again?",any:["settembre|september"],show:"In September",hint:"Look at the date of the first recovered message.",news:"On 19 September, nine days after she came back. \"I've thought of you for seven years.\""},
  {t:"the house",q:"They set themselves a rule: on the other chat they only talk about...",any:["casa|house","vendita|sale","mondello"],show:"Only the house",hint:"It's in the 7 October message.",news:"The chat Elena read was written for someone to read."},
  {t:"Teresa",q:"Someone saw them together in the street. Who?",any:["teresa","sorella|sister"],show:"Teresa, Simone's sister",hint:"She wrote to him on Tuesday afternoon.",news:"\"For a house you shake hands, you don't link arms.\""},
  {t:"Cefalù",q:"On Saturday the 15th he told Elena he was going to Marsala. Where did he really go?",any:["cefalu"],show:"To Cefalù",hint:"Maps records the weekend.",news:"A baglio outside town. The Marsala wine fair, by the way, is in December."},
  {t:"2",q:"How many times has he been to that baglio?",a:["2","due|two","2 volte|2 times","due volte|twice"],show:"Twice: 25 October and 15 November",hint:"Maps says \"same place as...\". And there are two withdrawals with no receipt.",news:"Two nights away, paid in cash. The withdrawals are from the day before."},
  {t:"335",q:"The baglio bill is in the private album. How much did he spend in total for the two nights?",a:["335","335,00","335 euro|335 euros","335€"],show:"335 €",hint:"The album code is the date of the first message on Signal, day and month.",news:"The album also has a photo of the two of them in Cefalù, captioned \"Like twenty years ago\"."},
  {t:"commercialista",q:"Agata noticed those withdrawals. What does she do for a living?",any:["commercialist|accountant","contabil|bookkeep"],show:"The accountant",hint:"She says so herself.",news:"And she's Elena's friend. \"I'd rather not know.\""},
  {t:"straordinari",q:"Marzia texts him at eleven at night. What is she asking for?",any:["straordinar|overtime","soldi|money","pagat|paid|pay"],show:"Overtime",hint:"Read her message.",news:"The waitress opens the dining room in his place every Tuesday and Friday afternoon. She wants to be paid, nothing more."},
  {t:"notaio",q:"And Dr Vitale? What is her profession?",any:["notai|notar"],show:"The notary",hint:"There's an email from her office.",news:"The notary for the completion. Mrs Cuffaro is the estate agent."},
  {t:"the completion",q:"There's a deadline in the protected note. After which event will they \"have no more excuses\"?",any:["rogito|completion","vendita|sale","atto|deed"],show:"After the completion on 2 December",hint:"The code is made of two numbers: the day of the completion and the November stops.",news:"\"I have to choose, and I can't.\""},
  {t:"Daniela",q:"Daniela, Rosalia, Teresa, Marzia, Agata, Dr Vitale, Mrs Cuffaro. Who is Simone's lover? If none, write NONE.",any:["daniela"],show:"Daniela",hint:"The false trail was the chat. The real trail is everything else.",news:"The only chat Elena read was the only innocent one."},
  {t:"t",q:"The verdict for Elena.",o:[["t","Cheating"],["n","Not cheating"],["a","Hiding something else"]],a:"t",show:"Cheating",hint:"It wasn't jealousy.",news:""}],
 win:{title:"Simone is cheating on Elena. With his ex-wife Daniela.",
  steps:["The chat with Daniela only talks about the Mondello house because that's what they decided: for everything else they use Signal, with disappearing messages.","Every Tuesday and Friday from 3 to 5 PM Simone is in the Libertà area, where Daniela has lived since 10 September. At home he says \"supplier\".","The supplier Rosalia waited for him in vain three times.","On 25 October and 15 November they slept in a baglio in Cefalù. He'd told Elena Marsala.","His sister Teresa saw them. Agata is the accountant, Marzia the waitress, Vitale the notary."],
  end:"Elena nods slowly. \"So it wasn't jealousy,\" she says. \"It was memory.\" She looks at the completion date. \"On 2 December they sell the house. From the 3rd he can take his time choosing. I've already chosen.\""}
};
LIB.tune(14,e=>{
 LIB.clean(e);e.map=LIB.nopins(e.map);
 e.lists.drive.find(x=>x.id==="d1").lock="ord";
 e.pins={album:"1909",ord:"0212",note:"3515"};
 e.locks={album:{hint:"The day and month of the first disappearing message."},ord:{name:"Protected file",hint:"The notary's day, with the zero, then the month."},note:{hint:"The last two digits of the baglio bill, then the time of the Friday deliveries."}};
 e.spots=[
  {id:"s1",x:176,y:88,label:"Libertà area",title:"A front door in the Libertà area",sub:"",body:"Tuesday and Friday afternoon, from three to five, a car always parked in the same spot."},
  {id:"s2",x:236,y:216,label:"Fish market",title:"Fish market",sub:"★ 4,4",body:"Review by Rosalia: \"I do the deliveries to restaurants myself, on Fridays at 3 PM. I see the owners once a month.\""},
  {id:"s3",x:110,y:150,label:"Home",title:"Simone and Elena's home",sub:"Kalsa",body:"Elena read a chat that only talked about the Mondello house."},
  {id:"s4",x:364,y:36,label:"Cefalù →",title:"Baglio outside Cefalù",sub:"★ 4,8",body:"Review: \"Romantic rooms, candlelit dinner. We always come back.\""}];
 LIB.hints(e,["Elena knows about a house for sale.","The phone remembers where he stops.","…and on which days.","The supplier confirms, but the file is locked.","Where is that front door?","Who lives there?","The other app tells a different story.","A rule between the two of them.","Someone saw them together.","On Saturday the 15th he wasn't where he said.","How many times?","The bill is hidden.","Who noticed the withdrawals?","A member of staff texts late.","Who is the doctor?","A date in a locked note.","Go back over who they all are.","The verdict."]);
});
})();
