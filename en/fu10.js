(function(){
/* Furti 10: Il reliquiario (Assisi). Soluzione: il restauratore Ruggeri.
   L'ha ritirato il 30 ottobre «per un intervento» che non c'è nell'elenco approvato dalla curia, con una ricevuta senza timbro. L'antiquario Lenzi lo ha fotografato già senza il granato. Falsa pista: il sagrestano Gino e l'auto nuova (presa a rate). */
const SC={
 rel:()=>LIB.obj("#c9b79c","⛪","The silver reliquary, on the altar"),
 ric:()=>LIB.doc("Collection receipt","#55606b",["Silver reliquary","collected for restoration work","30 October · signed: M. Ruggeri","(no diocesan stamp)"]),
 ele:()=>LIB.doc("Approved works 2025","#33658a",["1. Altarpiece · cleaning","2. Wooden crucifix","3. Candlesticks","(the reliquary isn't listed)"]),
 len:()=>LIB.doc("Photo from the antiques dealer · 4 November","#a02822",["Silver reliquary","central garnet missing","\"Offered by a restorer\"","Antichità Lenzi, Perugia"]),
 aut:()=>LIB.car("#9a1c1c","Gino's new car"),
 gin:()=>LIB.doc("Finance agreement · Gino","#2f6b4f",["Used car","60 instalments of €180","signed in September","(photo sent by Gino)"])
};
const MAP=LIB.city("Assisi",[[40,52,"Basilica"],[132,132,"Piazza del Comune"],[276,132,"Santa Maria"],[40,232,"Perugia →"],[300,40,"Fortress"],[200,200,"Valley"]],
 [[170,120,"#d43d55","the church",9,-10],[70,226,"#33658a","Ruggeri workshop",9,-8]]);

LIB.add(50,["The reliquary","The diocese wants to know where Father Sergio's silver reliquary is","Assisi"],{
 map:MAP,scenes:SC,owner:"Father Sergio",time:"17:00",date:"Sat 22 Nov",homeDate:"Saturday 22 November",
 appIds:"msg tel mail gal map cal note",
 late:"Father Sergio has to celebrate the 6 PM Mass. He needs his phone for the readings.",
 brief:"A 17th-century silver reliquary has disappeared from a church in Assisi. The parish priest, Father Sergio, 70, says he gave it to the restorer \"for a small job\", but the diocese knows nothing about it. In town everyone's looking at the sacristan, who has just bought a car. Father Sergio has entrusted you with his phone.",
 quote:"\"The restorer Ruggeri has worked for us for ten years, he told me the diocese had agreed. I believed him. Then the sacristan Gino turned up with a red car, and people talk. I don't want to accuse anyone. I want the reliquary back on the altar for Christmas.\"",
 chats:[
  {id:"rug",name:"Ruggeri",sub:"Restorer",m:[
   ["29 Oct",0,"Father Sergio, tomorrow I'll come and collect the reliquary to fix the garnet setting. The diocese knows, I already have authorisation."],
   ["30 Oct",1,"Alright, I'll sign the receipt for you."],
   ["20 Nov",0,"Father Sergio, a few more weeks. Silver is delicate."]]},
  {id:"cur",name:"Diocese · cultural heritage office",sub:"",m:[
   ["Mon",0,"Father Sergio, in our 2025 list there's no work on the reliquary. Who authorised it?"]]},
  {id:"gin",name:"Gino",sub:"Sacristan",m:[
   ["Sun",0,"Father Sergio, in town they're saying I stole it because I have a car. It's second-hand and I'm paying for it in instalments, over five years. I'll send you the contract."],
   ["Sun",0,"And I'll tell you something else: on 4 November in Perugia, at Lenzi's, the antiques dealer, Ruggeri was there with a bag. I saw him myself, I was waiting for the bus.","gin"]]},
  {id:"len",name:"Antichità Lenzi",sub:"",m:[
   ["Wed",0,"Father, I was given your number. On 4 November a restorer offered me a reliquary. I took some photos and said I'd think about it. When I read about the church, I understood. I'm sending you the photos."]]}
 ],
 lists:{
  mail:[
   {id:"m1",title:"Diocese",sub:"List of approved works 2025",meta:"gennaio",body:"1. Altarpiece, cleaning.\n2. Wooden crucifix, consolidation.\n3. Candlesticks, polishing.\nNo other work authorised."}],
  map:[
   {id:"g1",g:"Places",title:"Ruggeri workshop",sub:"Road to Perugia",body:""}],
  cal:[
   {id:"c1",g:"October",title:"Thu 30 · Reliquary collected",sub:"Ruggeri, 10:00",body:""},
   {id:"c2",g:"December",title:"24 Dec · Midnight Mass",sub:"",body:"Reliquary on the altar."}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the day and month I handed over the reliquary, four digits.\nNote below: the day and month it was seen in Perugia, four digits."},
   {id:"n2",title:"Examination of conscience",lock:"note",body:"I signed without asking for the stamp. The trust was my fault.\nIn Lenzi's photos the garnet is already gone. Ruggeri said he needed to fix the setting: the setting is empty.\nGino pays 180 euros a month for that car. I owe him an apology."}],
  tel:[
   {id:"t1",title:"Diocese",sub:"Mon · incoming, 10 min"}]
 },
 photos:[
  {id:"p1",t:"Easter",title:"On the altar",sc:"rel"},
  {id:"p2",t:"30 Oct",title:"Receipt",sc:"ric"},
  {id:"p3",t:"gennaio",title:"List",sc:"ele"},
  {id:"p4",t:"Sun",title:"From Gino",sc:"gin"},
  {id:"h1",t:"ott",title:"Gino's car",sc:"aut",lock:"album"},
  {id:"h2",t:"Wed",title:"From Lenzi",sc:"len",lock:"album"}],
 pins:{note:"0411",album:"3010"},
 events:[{id:"a",q:3,kind:"sms",from:"Ruggeri",text:"Father Sergio, I hear the diocese is asking questions. Don't worry, it's a bureaucratic misunderstanding, I'll sort everything out next week."},
         {id:"b",q:7,kind:"call",from:"Gualtieri",lines:["\"Father, it's Gualtieri, the assessor. The diocese called me about the valuation of the reliquary.\"","\"Could you tell me what door and lock the sacristy has? I'll note it down for the file.\"","\"Thank you. And happy Christmas.\""]}],
 qs:[
  {t:"Ruggeri",q:"Who did Father Sergio hand the reliquary to?",any:["ruggeri","restaurat|restorer"],show:"To the restorer Ruggeri",hint:"Chat and receipt.",news:"\"The diocese knows, I have authorisation.\""},
  {t:"30 October",q:"When? Day and month.",all:["30","ott|oct"],show:"On 30 October",hint:"Calendar and receipt.",news:"Signed receipt, with no diocesan stamp."},
  {t:"no",q:"Is the reliquary in the list of approved works?",a:["no","non c'e|it isn't","nonce|not listed","manca|missing","non c'è|isn't"],show:"No",hint:"Diocese email.",news:"The authorisation never existed."},
  {t:"rate",q:"How did Gino pay for his car?",any:["rat|instal","finanz|financ"],show:"In instalments, 60 of €180",hint:"Chat with Gino and Gallery.",news:"A used car. The false trail falls away."},
  {t:"Perugia",q:"In which city did Gino see Ruggeri with a bag?",any:["perugia"],show:"In Perugia, at an antiques dealer's",hint:"Chat with Gino.",news:"On 4 November."},
  {t:"Lenzi",q:"What's the antiques dealer's name?",any:["lenzi"],show:"Antichità Lenzi",hint:"Chat.",news:"Now that you know who he is, you have Gino's second message.",unlock:"gin"},
  {t:"granato",q:"What's missing from the reliquary in the antiques dealer's photos?",any:["granat|garnet","pietr|stone"],show:"The central garnet",hint:"Private album: the code is the day and month of the hand-over.",news:"Ruggeri said he needed to fix the setting. The setting is empty."},
  {t:"4 November",q:"When did Ruggeri offer the reliquary to the antiques dealer? Day and month.",all:["4","nov"],show:"On 4 November",hint:"Chat with Lenzi.",news:"Five days after collecting it."},
  {t:"scuse",q:"In the protected note, what does Father Sergio think he owes Gino?",any:["scus|apolog|sorry"],show:"An apology",hint:"The code: the day and month of Perugia.",news:"\"The trust was my fault.\""},
  {t:"r",q:"Who took the reliquary?",o:[["g","Gino, the sacristan"],["r","Ruggeri, the restorer"],["l","Lenzi, the antiques dealer"],["d","Father Sergio"],["c","The diocese"]],a:"r",show:"Ruggeri",hint:"Authorisation, Lenzi's photos.",news:""}],
 win:{title:"The reliquary was taken by Ruggeri, the restorer.",
  steps:["On 30 October Ruggeri collected it with an unstamped receipt, talking about an authorisation.","The reliquary isn't in the diocese's list.","On 4 November he offered it to the antiques dealer Lenzi in Perugia, already without the garnet.","Gino bought a used car, in instalments: 60 of €180."],
  end:"The carabinieri find the reliquary in Ruggeri's workshop, wrapped in a cloth. The garnet is in a little tin box, ready for another buyer. At Christmas the reliquary is back on the altar. Gino polishes it for two hours, and won't accept any help."}
});
LIB.tune(50,e=>{
 LIB.drop(e,"note","n1");e.map=LIB.nopins(e.map);
 e.lists.mail.push({id:"m2",title:"Antichità Lenzi",sub:"Offer",meta:"5 November",lock:"len",body:"Father, I'm writing to you out of honesty. On 4 November I offered the restorer €28,000 for the reliquary, without the stone. I told him I'd think about it. Now I know it wasn't his."});
 e.pins={album:"3010",len:"1638",note:"0428"};
 e.locks={album:{hint:"The day I entrusted it, in good faith."},len:{name:"Protected mail",hint:"The year the reliquary was made."},note:{hint:"The day of Perugia, then the thousands of an offer."}};
 e.spots=[
  {id:"s1",x:170,y:120,label:"San Felice",title:"Church of San Felice",sub:"Parish church",body:"On the high altar, usually, the silver reliquary from 1638. Now there's a velvet cloth."},
  {id:"s2",x:70,y:226,label:"Restauri Ruggeri",title:"Restauri Ruggeri",sub:"Restorer · ★ 4.5",body:"Review: \"Skilled, but he keeps things for months. And not everything always comes back.\""},
  {id:"s3",x:96,y:244,label:"Antichità Lenzi",title:"Antichità Lenzi, Perugia",sub:"Antiques dealer",body:"Review: \"Honest. If something doesn't convince him, he won't buy it.\""}];
 e.qs.splice(e.qs.length-1,0,{t:"28000",q:"How much did the antiques dealer offer for the reliquary?",a:["28000","28.000","28 mila|28 thousand","ventottomila|twenty-eight thousand","28000 euro|28000 euros","28.000 euro|28,000 euros","28.000 €"],show:"€28,000, without the stone",hint:"",news:"And then he warned Father Sergio."});
 LIB.hints(e,["A signed receipt.","…and dated.","The diocese has a list.","The sacristan sent a contract.","The sacristan saw something while waiting for the bus.","The antiques dealer got in touch himself.","Look closely at the antiques dealer's photos.","When did he offer it to him?","Father Sergio wrote his examination of conscience.","The antiques dealer put a figure in writing, locked with the reliquary's age.","Authorisation, photos, offer."]);
});
})();
