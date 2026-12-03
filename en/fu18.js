(function(){
/* Furti 18: Il borsone (Catania). Soluzione: il presidente Lo Presti.
   Le quote (14.400 €, consegnate da Salvo in 6 volte con ricevuta) non sono mai arrivate in banca. Il presidente gli ha suggerito di lasciare il borsone in macchina, «tanto la portiera non chiude». Il borsone «rubato» era vuoto. Falsa pista: il mutuo di Salvo. */
const SC={
 squ:()=>LIB.group(6,"Polisportiva Etna, under 16s","#2f6b4f"),
 ric:()=>LIB.doc("Receipts signed by the chairman","#33658a",["6 fee hand-overs","from September to November","total: €14,400","signed: G. Lo Presti"]),
 bor:()=>LIB.obj("#33658a","🎒","The fees bag"),
 est:()=>LIB.doc("Club bank statement · screenshot","#a02822",["Cash deposits: 0","since September","Balance: €312","(sent by the treasurer)"]),
 pul:()=>LIB.doc("Sicilia Bus coaches · reminder","#55606b",["Unpaid away trips","settembre-novembre","3.600 €","Polisportiva Etna"]),
 mut:()=>LIB.doc("Bank · mortgage instalment","#55606b",["October instalment","12 days late","paid on 12/11","Salvo Grasso"])
};
const MAP=LIB.city("Catania",[[40,52,"Centre"],[132,132,"Etna pitch"],[276,132,"Ognina"],[40,232,"Port"],[300,40,"Etna"],[200,200,"Avenue"]],
 [[150,140,"#d43d55","campo",9,-10]],[["M0 214Q200 176 400 226",60]]);

LIB.add(58,["The bag","The kids' parents want to know where the season's fees went","Catania"],{
 map:MAP,scenes:SC,owner:"Salvo Grasso",time:"19:00",date:"Thu 20 Nov",homeDate:"Thursday 20 November",
 appIds:"msg tel mail gal map cal note",
 late:"Salvo has to go and coach. He's taking his phone back.",
 brief:"Salvo Grasso, 40, coaches the under-16s at a sports club in Catania for free. He collected the parents' fees and handed them to the chairman. On Tuesday the bag with \"all the season's fees\" disappeared from his car, outside the pitch. The parents have given you his phone.",
 quote:"\"Salvo's a good person, but he was the last one with the bag. And some people say he's behind on his mortgage. We paid two hundred and forty euros per child. We want to know where it is.\"",
 chats:[
  {id:"pre",name:"Chairman Lo Presti",sub:"",m:[
   ["sett",0,"Salvo, bring me the fees in cash, I'll do the bank deposit. I'll sign a receipt for you every time."],
   ["",2,"1 message deleted."],
   ["Mon 22:00",0,"Salvo, tomorrow leave the bag with the rest in the car under the seat, I'll come and pick it up. The back door doesn't lock anyway, everyone knows that.","pre"],
   ["Wed",0,"Salvo, what bad luck. Anyway the money was in the bag, you said so yourself."]]},
  {id:"tes",name:"Treasurer",sub:"Sports club",m:[
   ["Wed",0,"Salvo, I'm sending you the bank statement. Since September not one euro in cash has come in. Where were you taking the fees?"],
   ["Wed",1,"To the chairman. I have all the receipts."]]},
  {id:"gen",name:"Under-16 parents",sub:"Group",m:[
   ["Tue",0,"Luca's mum: But was there really anything in the bag?"],
   ["Tue",1,"There were the last fees in it, 600 euros. I'd already given the rest to the chairman, with receipts."],
   ["Wed",0,"Ciro's dad: So why hasn't the coach been paid since September?"]]},
  {id:"pul",name:"Sicilia Bus",sub:"",m:[
   ["ott",0,"Coach, the away trips since September haven't been paid. The chairman always says next week."]]}
 ],
 lists:{
  mail:[
   {id:"m1",title:"Sicilia Bus",sub:"Reminder",meta:"novembre",body:"Polisportiva Etna: away trips September-November unpaid, €3,600."},
   {id:"m2",title:"Municipal pitch",sub:"Rent",meta:"novembre",body:"Pitch rent unpaid since September."}],
  map:[
   {id:"g1",g:"Tuesday",title:"Pitch",sub:"17:00 - 19:30",body:"Car parked in front of the gate."}],
  cal:[
   {id:"c1",g:"Every Tuesday",title:"Under-16 training",sub:"17:00",body:""}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: how many euros were really in the bag, with a zero in front.\nNote below: how much the club owes the coach company, without the separator."},
   {id:"n2",title:"For the parents",lock:"note",body:"I handed €14,400 to the chairman in six instalments, with his signature.\nNothing ever reached the bank. The coaches and the pitch haven't been paid.\nOn Tuesday there was €600 in the bag. He was the one who told me to leave it in the car.\nI paid the mortgage from my salary, late, like lots of people."}],
  tel:[
   {id:"t1",title:"Chairman Lo Presti",sub:"Mon 22:05 · incoming, 1 min"}]
 },
 photos:[
  {id:"p1",t:"sett",title:"The team",sc:"squ"},
  {id:"p2",t:"Tue",title:"The bag",sc:"bor"},
  {id:"p3",t:"nov",title:"Mortgage",sc:"mut"},
  {id:"h1",t:"nov",title:"Receipts",sc:"ric",lock:"album"},
  {id:"h2",t:"Wed",title:"Bank statement",sc:"est",lock:"album"},
  {id:"h3",t:"nov",title:"Coaches",sc:"pul",lock:"album"}],
 pins:{note:"3600",album:"0600"},
 events:[{id:"a",q:3,kind:"sms",from:"Chairman Lo Presti",text:"Salvo, the parents are worked up. If you tell them you left the bag unlocked yourself, that's the end of it. I'll calm them down."},
         {id:"b",q:7,kind:"call",from:"Ciro's dad",lines:["\"Coach? Oh, sorry. I called the municipal pitch.\"","\"They told me nobody's paid the rent since September. And that the chairman has bought himself a boat.\"","\"Tell the coach.\""]}],
 qs:[
  {t:"600",q:"How much was really in the bag on Tuesday?",a:["600","600 euro|600 euros","600 €","seicento|six hundred"],show:"€600, the last fees",hint:"Parents' group.",news:"Not \"all the season's fees\"."},
  {t:"Lo Presti",q:"Who did Salvo hand the fees to?",any:["presti","president|chairman|president"],show:"To chairman Lo Presti",hint:"Chat with the chairman.",news:"In cash, with a receipt."},
  {t:"6",q:"In how many hand-overs?",a:["6","sei|six","6 consegne|6 hand-overs"],show:"Six",hint:"Receipts, in the private album: the code is how many euros were in the bag, with a zero in front.",news:"All signed by the chairman."},
  {t:"0",q:"How many cash deposits appear in the club's account since September?",a:["0","zero","nessuno|none"],show:"Zero",hint:"Chat with the treasurer.",news:"Balance €312. Now you've recovered the message the chairman sent on Monday evening and then deleted.",unlock:"pre"},
  {t:"3600",q:"How much does the club owe the coach company?",a:["3600","3.600","3600 euro|3600 euros","3.600 euro|3,600 euros","3.600 €"],show:"3.600 €",hint:"Sicilia Bus email.",news:"And the pitch hasn't been paid either."},
  {t:"in the car",q:"Where had the chairman told him to leave the bag?",any:["macchin|car","sedil|seat","auto|vehicle"],show:"In the car, under the seat",hint:"Recovered message in the chairman's chat.",news:"\"The back door doesn't lock anyway.\""},
  {t:"mutuo",q:"The false trail: what is Salvo behind on?",any:["mutu|mortgage"],show:"A mortgage instalment",hint:"Gallery.",news:"Twelve days, paid from his salary."},
  {t:"barca",q:"What has the chairman bought himself, according to Ciro's dad?",any:["barc|boat"],show:"A boat",hint:"The phone call.",news:"With what money, you have to wonder."},
  {t:"p",q:"Who took the fees?",o:[["s","Salvo"],["l","A thief outside the pitch"],["p","Chairman Lo Presti"],["t","The treasurer"],["g","A parent"]],a:"p",show:"Chairman Lo Presti",hint:"Receipts and an empty account.",news:""}],
 win:{title:"The fees were taken by chairman Lo Presti.",
  steps:["Salvo handed the fees to the chairman in six instalments, with signed receipts.","Since September not one euro in cash has gone into the club's account. Coaches and pitch haven't been paid.","The bag only held €600. The chairman was the one who told him to leave it in the car, \"the door doesn't lock anyway\".","Salvo is one instalment behind on his mortgage."],
  end:"The parents take the receipts to the prosecutor's office. The club changes chairman, and the new one is Luca's mum. At the first training session in December Salvo finds a new bag on the bench, with a note: \"We'll look after the fees. You coach.\""}
});
LIB.tune(58,e=>{
 LIB.drop(e,"note","n1");e.map=LIB.nopins(e.map);
 const m2=e.lists.mail.find(x=>x.id==="m2");m2.lock="cam";m2.body="Pitch rent unpaid since September: €1,800.\nOn the phone the chairman told us the money \"is with the coach\".";
 e.pins={album:"0600",cam:"1624",note:"0618"};
 e.locks={album:{hint:"What was really there, with the zero in front."},cam:{name:"Protected mail",hint:"The kids' age group, then the fee without the last zero."},note:{hint:"How many times I handed it over, then the hundreds for the pitch."}};
 e.spots=[
  {id:"s1",x:150,y:140,label:"Etna pitch",title:"Etna pitch",sub:"Municipal pitch",body:"Car park in front of the gate, no cameras. Everyone knows the back door of the coach's car doesn't lock."},
  {id:"s2",x:50,y:226,label:"Marina",title:"Marina",sub:"★ 4,3",body:"Review: \"In October the chairman of a football club bought himself a new dinghy. Lovely, paid in cash.\""}];
 e.qs.splice(e.qs.length-1,0,{t:"1800",q:"How much does the club owe in pitch rent?",a:["1800","1.800","1800 euro|1800 euros","1.800 euro|1,800 euros","1.800 €"],show:"1.800 €",hint:"",news:"And at the pitch the chairman said the coach had the money."});
 LIB.hints(e,["Salvo told the parents.","Salvo always got someone to sign.","Count the signatures.","The person who keeps the accounts looked at the bank.","The people who take the team to away games haven't been paid.","A message on Monday evening, then gone.","Some people are looking at Salvo for another reason.","A parent made a few phone calls.","The pitch wrote too, locked.","Receipts and an empty account."]);
});
})();
