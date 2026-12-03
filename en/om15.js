(function(){
/* Omicidi 15: La palestra chiude alle 23 (Bologna). Soluzione: Loris, il fornitore di integratori. Alex aveva fatto analizzare il prodotto dopo il ricovero di un cliente. */
const SC={
 gym:()=>LIB.obj("#dfe5ea","🏋️","Weights room, Thursday evening"),
 team:()=>LIB.group(4,"The gym staff","#33658a"),
 jar:()=>LIB.obj("#f0d9a0","🧪","PowerMax, 500 g tub"),
 mat:()=>LIB.shot("Mattia",["Out on Monday, feeling better","It's not your fault, Alex"]),
 ref:()=>LIB.doc("LabSport · report","#a02822",["Sample: PowerMax","Undeclared substance","banned in sport","Analysis cost: €180.00"]),
 cons:()=>LIB.doc("Cash delivery","#55606b",["40 tubs of PowerMax","Delivered on 3 October","No invoice","Signed: L. Benassi"])
};
const MAP=LIB.map({name:"Stylised map of Bologna",
 water:[],
 parks:[`<ellipse cx="320" cy="210" rx="56" ry="30" fill="#d7e2c9"/>`],
 roads:["M200 130m-80 0a80 80 0 1 0 160 0a80 80 0 1 0 -160 0","M200 130H380","M200 130V20","M200 130L60 230","M200 130L40 60"],
 extra:`<rect x="192" y="122" width="16" height="16" rx="3" fill="#b0764a"/>`,
 labels:[[212,126,"Two Towers"],[206,30,"Station"],[300,120,"San Donato"],[60,60,"Borgo Panigale"],[60,224,"Saragozza"],[296,200,"Hills"]],
 pins:[[310,140,"#d43d55","palestra",9,16],[150,180,"#33658a","Alex's home",9,16]]});

LIB.add(35,["The gym closes at 11 PM","The gym owner wants to know who killed his instructor","Bologna"],{
 map:MAP,scenes:SC,owner:"Alex Monti",time:"14:10",date:"Sat 15 Nov",homeDate:"Saturday 15 November",
 appIds:"msg tel mail gal map cal note drive",extraApps:[["badge","Access","fitness_center","#4fb3a5,#22705f"]],
 late:"The police asked for the phone. The owner had to hand it over together with the gym's records.",
 brief:"The owner of a gym in Bologna has brought you the phone of Alex Monti, 33, a personal trainer. On Friday morning he was found in the staff changing room. On Thursday evening he'd stayed on after the 11 PM closing. The phone was in his locker.",
 quote:"\"There's a jealous husband who'd waited for him outside twice, and that's where the police started. But on Thursday Alex wrote to me \"I'm staying after closing, I have an appointment, then I'll explain something bad\". Something bad. If it concerns my gym, I want to know before anyone else.\"",
 chats:[
  {id:"renzo",name:"Renzo owner",sub:"",m:[
   ["Thu 21:30",1,"Renzo, I'm staying after closing, I have an appointment. Then tomorrow I'll explain something bad about the products we sell at the counter."],
   ["Thu 21:40",0,"You're worrying me. You set the alarm."]]},
  {id:"paola",name:"Paola R.",sub:"Client",m:[
   ["Wed 10:00",0,"Alex, I apologise for my husband. I explained to him that between you and me there's nothing but squats. He understood, and he's ashamed."],
   ["Wed 10:10",1,"No problem, Paola."],
   ["Fri 12:00",0,"I've heard. I'm saying it here so it's in writing: on Thursday evening my husband was with me at our daughter's recital, until midnight."]]},
  {id:"mattia",name:"Mattia",sub:"Client",m:[
   ["8 Nov",0,"Alex, I'm in A&E, my heart was racing. They asked me what I'm taking. I told them about PowerMax."],
   ["8 Nov",1,"On my way. Stop taking it right now and keep the tub."],
   ["Thu 18:00",0,"Out on Monday, feeling better. It's not your fault. My brother's angry, but at whoever makes that stuff."]]},
  {id:"loris",name:"Loris supplements",sub:"",m:[
   ["Tue 09:00",0,"Alex, need more tubs? I've got a good price."],
   ["",2,"3 messages deleted on Thursday."],
   ["Thu 12:10",1,"I had PowerMax analysed. You know what's in it. Tomorrow I'm taking the report to the NAS carabinieri.","pm"],
   ["Thu 12:20",0,"Calm down. Give me back the leftover tubs, I'll refund you and we forget everything.","pm"],
   ["Thu 12:25",1,"No. If you want to talk I'm at the gym tonight after closing. But tomorrow I'm going.","pm"]]},
  {id:"giulia",name:"Giulia",sub:"Colleague",m:[
   ["Thu 20:50",0,"I finish at 9 and I'm running: train to Rimini at 21:38. You nicked three of my clients this month but I love you anyway."],
   ["Thu 20:55",1,"Have a good weekend, Giuli."]]},
  {id:"katia",name:"Katia reception",sub:"",m:[
   ["Thu 23:02",0,"I've closed the till and the main door. I'm going out the back, the alarm's yours. Are you sure you want to stay on your own?"],
   ["Thu 23:03",1,"I'm waiting for someone, ten minutes."]]}
 ],
 lists:{
  badge:[
   {id:"x1",g:"Thursday evening",title:"Giulia · exit",sub:"21:04"},
   {id:"x2",g:"Thursday evening",title:"Katia · exit via the back",sub:"23:05"},
   {id:"x3",g:"Thursday evening",title:"Service badge no. 7 · entry via the back",sub:"23:20",meta:"Suppliers",body:"Service badges are given to suppliers for out-of-hours deliveries."},
   {id:"x4",g:"Thursday evening",title:"Service badge no. 7 · exit",sub:"23:48"},
   {id:"x5",g:"Thursday evening",title:"Alex · exit",sub:"No exit recorded"}],
  mail:[
   {id:"m1",title:"LabSport",sub:"Analysis report",meta:"Wednesday",body:"The PowerMax sample contains a substance not declared on the label and banned in sport.\nCost of analysis: €180.00, paid by A. Monti."},
   {id:"m2",title:"Trenitalia",sub:"Forwarded by Giulia",meta:"Thursday",body:"Bologna - Rimini, Thursday, departing 21:38. \"So you can't say I make up excuses to get out of closing.\""}],
  map:[
   {id:"g1",g:"Thursday",title:"Gym",sub:"from 14:00",meta:"Last position",body:"The phone stayed in the staff locker."}],
  cal:[
   {id:"c1",g:"This week",title:"Thu · L.",sub:"23:15",body:"After closing."},
   {id:"c2",g:"This week",title:"Fri · NAS",sub:"09:00",body:"Report and tubs."}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the time the service badge came in on Thursday, four digits.\nNote below: the tubs bought without an invoice, written with four digits."},
   {id:"n2",title:"To do",lock:"note",body:"I sold that stuff to eleven clients without knowing what was in it.\nMattia ended up in hospital.\nI'll call them one by one, then report it. Even if it costs me my job."}],
  drive:[
   {id:"d0",title:"Service badge assignments",sub:"Protected",meta:"To open",body:"List of badges given to suppliers.\nTo look it up you need to know which product is involved."},
   {id:"d1",u:"pm",title:"Service badges",sub:"List",meta:"Recovered",body:"Badge no. 3: laundry.\nBadge no. 5: equipment maintenance.\nBadge no. 7: supplements supplier, Loris Benassi (PowerMax)."}],
  tel:[
   {id:"t1",title:"Loris supplements",sub:"Thu 12:30 · incoming, 8 min"},
   {id:"t2",title:"LabSport",sub:"Wed 16:00 · incoming, 4 min"}]
 },
 photos:[
  {id:"p1",t:"Thu 20:00",title:"Gym floor",sc:"gym"},
  {id:"p2",t:"set",title:"Staff",sc:"team"},
  {id:"p3",t:"8 Nov",title:"Mattia's one",sc:"jar"},
  {id:"p4",t:"Thu 18:00",title:"Mattia",sc:"mat"},
  {id:"h1",t:"Wed",title:"Report",sc:"ref",lock:"album"},
  {id:"h2",t:"3 Oct",title:"Delivery",sc:"cons",lock:"album"}],
 pins:{note:"0040",album:"2320"},
 events:[{id:"a",q:4,kind:"call",from:"Loris supplements",lines:["\"Renzo? It's Loris, the supplements guy. What a terrible business.\"","\"Listen, Alex had some of my tubs in his locker and some papers from a lab. I'll come by and collect everything, take it off your hands.\"","\"Renzo?\""]},
         {id:"b",q:9,kind:"sms",from:"Katia reception",text:"Renzo, going out the back on Thursday I passed the supplements guy's white van pulling into the car park. It was five past eleven."}],
 qs:[
  {t:"23:20",q:"The gym closes at 11 PM. At what time was a badge used after closing?",all:["2320"],show:"At 23:20",hint:"Open the Access app.",news:"Through the back, when only Alex was inside."},
  {t:"7",q:"Which badge? Write the number.",a:["7","sette|seven","n. 7|no. 7","numero 7|number 7","il 7|the 7"],show:"Service badge no. 7",hint:"Same line.",news:"It's not a member's badge or an employee's. It's one of those given to suppliers."},
  {t:"23:48",q:"At what time did that badge leave?",all:["2348"],show:"At 23:48",hint:"Next line.",news:"Twenty-eight minutes inside. Alex is never recorded leaving."},
  {t:"at the recital",q:"Paola's jealous husband: where was he on Thursday evening?",any:["saggio|recital"],show:"At his daughter's recital",hint:"Paola writes it on Friday.",news:"Until midnight, with his wife. And on Wednesday he'd already apologised. Name to cross off."},
  {t:"Rimini",q:"His colleague Giulia, whose \"three clients\" Alex had nicked: which city did she take the 21:38 train to?",any:["rimini"],show:"To Rimini",hint:"Chat and forwarded ticket.",news:"Left at 21:04. Katia the receptionist left at 23:05, before the badge came in."},
  {t:"PowerMax",q:"A client, Mattia, ended up in A&E. What product was he taking?",any:["powermax","power max"],show:"PowerMax",hint:"He writes it on 8 November.",news:"A supplement sold at the gym counter. Now that you know what it's about, you've recovered the three deleted messages in the chat with Loris and a list in Drive.",unlock:"pm"},
  {t:"180",q:"Alex had the product analysed. How much did he pay out of his own pocket?",a:["180","180 euro|180 euros","180€","180,00"],show:"180 €",hint:"Lab email.",news:"\"Substance not declared on the label and banned in sport.\""},
  {t:"NAS",q:"Who would he have taken the report to on Friday morning?",any:["carabinier"],a:["nas","al nas|to the nas","ai nas|the nas health inspectors","il nas|health inspectors"],show:"The NAS carabinieri (health inspectors)",hint:"Recovered messages and Calendar.",news:"Loris offered him a refund to \"forget everything\". Alex said no, and arranged to meet him after closing."},
  {t:"Loris Benassi",q:"Who is service badge no. 7 assigned to? First name and surname.",all:["loris","benassi"],show:"Loris Benassi, the supplier",hint:"Recovered list in Drive.",news:"The only badge that came in on Thursday after 11 PM is his."},
  {t:"ottobre",q:"The delivery receipt is in the private album. In which month did Loris bring the tubs?",any:["ottobre|october"],show:"In October",hint:"The album code is the time the service badge came in.",news:"Forty tubs, in cash and without an invoice. The report is in the album too."},
  {t:"11",q:"In the protected note Alex counts the clients he sold the product to. How many?",a:["11","undici|eleven","11 clienti|11 clients","undici clienti|eleven clients"],show:"Eleven",hint:"The code is the tubs without an invoice, written with four digits.",news:"\"I'll call them one by one, then report it. Even if it costs me my job.\""},
  {t:"l",q:"Who did it?",o:[["r","Paola's husband"],["l","Loris, the supplier"],["m","Mattia's brother"],["g","Giulia, the colleague"],["k","Katia, from reception"],["t","Renzo, the owner"],["x","Nobody: he was taken ill"]],a:"l",show:"Loris, the supplier",hint:"Whose badge was used at 23:20?",news:""}],
 win:{title:"It was Loris Benassi, the supplier.",
  steps:["Loris sold the gym a supplement, PowerMax, containing a banned substance. A client ended up in hospital.","Alex had it analysed at his own expense and on Thursday wrote to him that on Friday he'd go to the NAS.","He arranged to meet him at the gym after closing.","At 23:20 service badge no. 7, assigned to Loris, came in through the back. It left at 23:48.","The jealous husband was at a recital, Giulia on a train, Katia had left at 23:05."],
  end:"The owner reads Alex's note. \"Eleven clients,\" he says. \"He would have called them all.\" He puts the phone down. \"I'll call them myself, today. And I'll take those tubs off the counter with my own hands.\""}
});
LIB.tune(35,e=>{
 LIB.clean(e);e.map=LIB.nopins(e.map);
 e.lists.mail.find(x=>x.id==="m1").lock="lab";
 e.pins={album:"2320",lab:"2138",note:"4018"};
 e.locks={album:{hint:"The minute someone came in through the back after closing."},lab:{name:"Protected mail",hint:"The time of the colleague's train."},note:{hint:"The tubs without an invoice, then the tens paid for the analysis."}};
 e.spots=[
  {id:"s1",x:310,y:140,label:"Gym",title:"Gym",sub:"Closes at 11 PM · ★ 4.3",body:"Back door for suppliers, opened with service badges."},
  {id:"s2",x:150,y:180,label:"Alex's home",title:"Alex's home",sub:"",body:"In the kitchen, a box of unopened PowerMax tubs."},
  {id:"s3",x:200,y:60,label:"Station",title:"Central station",sub:"",body:"Train to Rimini at 21:38, left on time."}];
 LIB.hints(e,["A badge was used after closing.","Which one?","…and when did it leave?","The jealous husband has an alibi.","The colleague was on a train.","A client ended up in A&E.","The lab replied, but the email is locked.","Who would he have taken the report to?","Service badges have a holder.","The delivery receipt is hidden.","Alex counted the clients.","Who came in through the back, and who feared the NAS?"]);
});
})();
