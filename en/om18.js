(function(){
/* Omicidi 18: L'eredità di zia Pia (Lecce). Soluzione: non è un omicidio. Pia è morta nel sonno. Il cliente Raffaele vuole un'accusa contro la cugina per bloccare il testamento. */
const SC={
 pia:()=>LIB.two("#f0d9a0","#7a3b5a","#777","With Daniela, five o'clock coffee"),
 ulivi:()=>LIB.obj("#cfe3c9","🫒","The family olive grove"),
 tetto:()=>LIB.doc("Builder's receipt","#55606b",["Roof tile repair","Paid in cash","450,00 €","Monday, signed"]),
 raf:()=>LIB.shot("Raffaele",["Auntie I'll come at Christmas, I promise","(sent in 2022, 2023 and 2024)"]),
 fiori:()=>LIB.doc("Florist · receipt","#b0764a",["Flowers for the chapel","150,00 €","Monday 17:30","Collected by Daniela for Pia"]),
 brac:()=>LIB.doc("Lifeline bracelet","#2f6b4f",["Night between Monday and Tuesday","No fall, no alarm","Heart rate dropping from 03:10","Stopped from 03:40"])
};
const MAP=LIB.map({name:"Stylised map of Lecce",
 water:[],
 parks:[`<ellipse cx="320" cy="60" rx="50" ry="30" fill="#d7e2c9"/>`],
 roads:["M200 130m-70 0a70 70 0 1 0 140 0a70 70 0 1 0 -140 0","M200 130H380","M200 130V20","M200 130L60 220","M200 130L330 230"],
 extra:`<rect x="192" y="122" width="16" height="16" rx="3" fill="#b0764a"/>`,
 labels:[[212,126,"Sant'Oronzo"],[206,30,"Station"],[300,120,"San Lazzaro"],[60,214,"towards Gallipoli"],[300,50,"uliveto"],[290,236,"towards Otranto"]],
 pins:[[170,160,"#d43d55","Pia's home",9,16],[240,100,"#33658a","Daniela's home",9,-8]]});

LIB.add(38,["Aunt Pia's inheritance","Raffaele is convinced his cousin killed their aunt","Lecce"],{
 map:MAP,scenes:SC,owner:"Pia De Giorgi",time:"11:15",date:"Sat 22 Nov",homeDate:"Saturday 22 November",
 appIds:"msg tel mail web gal map cal note bank",extraApps:[["sal","Lifeline","fitness_center","#4fb3a5,#22705f"],["rec","Recorder","mic","#e2574c,#a02822"]],
 late:"Raffaele has come back to take the phone: he's in a hurry to get to the lawyer.",
 brief:"Raffaele has brought you the phone of his aunt Pia De Giorgi, 88, who died in her sleep on the night between Monday and Tuesday. He's convinced it wasn't a natural death and wants a written report to take to a lawyer by today.",
 quote:"\"My cousin Daniela was there every day, alone with her. Two days before, she withdrew six hundred euros from our aunt's account. And the will leaves her the house. Put two and two together. I need you to write it in black and white: Daniela had the opportunity and the motive.\"",
 chats:[
  {id:"dani",name:"Daniela",sub:"Niece",m:[
   ["Sat 15 · 09:00",1,"Dani, take out 600 euros for me: on Monday the builder's coming for the roof tiles and I want flowers for your grandad's chapel."],
   ["Sat 15 · 09:10",0,"I'll go to the bank, auntie. I'll bring you the receipts too, so you don't worry."],
   ["Mon 20:20",0,"Auntie, I'm home. I left your herbal tea on the bedside table and the hall light on. See you tomorrow morning at eight."],
   ["Mon 20:30",1,"Thank you, my dear. Sleep well."],
   ["Thu 12:00",0,"I'm writing here because I don't know where else. Raffaele insisted on taking auntie's phone himself today. I have nothing to hide."]]},
  {id:"raf",name:"Raffaele",sub:"Nephew",m:[
   ["2 Nov",0,"Auntie, you should revisit the will. The house to Daniela and only the olive trees to me isn't fair."],
   ["2 Nov",1,"The olive trees are worth more than the house, Raffaele. And you haven't visited me since 2022."],
   ["2 Nov",0,"You'll regret it."],
   ["3 Nov",0,"Sorry auntie, I was on edge. I'll come at Christmas."]]},
  {id:"greco",name:"Dr Greco",sub:"",m:[
   ["5 Nov",0,"Mrs Pia, I say this with affection: your heart is tired. It could happen at any moment, even in your sleep, without pain. Don't change your habits."],
   ["5 Nov",1,"Doctor, at eighty-eight I've taken that into account. As long as it's in my own bed."]]},
  {id:"lucia",name:"Lucia",sub:"Neighbour",m:[
   ["Sun 16 · 11:00",0,"Pia, coming to Mass? I'll pick you up."],
   ["Sun 16 · 11:05",1,"I'm coming. Daniela takes me on Sundays, but today I told her to rest: she comes every day, that girl."]]},
  {id:"notaio",name:"Notary Rizzo",sub:"",m:[
   ["3 Nov",1,"Notary, my 2023 will stays as it is. I'm writing to you so it's on record: my nephew asked me to change it and I said no."],
   ["3 Nov",0,"Noted, signora. House to Daniela, olive grove to Raffaele, as per your wishes."]]},
  {id:"pino",name:"Father Pino",sub:"",m:[
   ["Mon 18:00",0,"Pia, the flowers for the chapel have arrived, they're beautiful. Daniela brought them. God bless you."]]}
 ],
 lists:{
  sal:[
   {id:"x1",g:"Front door sensor",title:"Door closed",sub:"Mon 20:15",body:"Daniela leaves and locks up."},
   {id:"x2",g:"Front door sensor",title:"Openings during the night",sub:"None",body:"Between 20:15 on Monday and 08:02 on Tuesday the door never opened."},
   {id:"x3",g:"Front door sensor",title:"Door opened",sub:"Tue 08:02",body:"Daniela comes in, with her keys."},
   {id:"x4",g:"Bracelet",title:"Night between Monday and Tuesday",sub:"No fall · no alarm",body:"No fall, no alarm pressed.\nHeart rate steady until 03:10, then slowly dropping.\nStopped from 03:40."}],
  rec:[
   {id:"r0",g:"Memo",title:"1 protected note",sub:"\"You never know\"",meta:"To open",body:"Voice note from 3 November.\nTo listen to it you need to know whether anyone came in that night."},
   {id:"r1",g:"Recovered memo",u:"memo",title:"Pia · 3 November",sub:"0:19",body:"\"I'm telling this thing because you never know. Raffaele asked me to change the will and I said no. He told me I'll regret it. If one day he says nasty things about Daniela, don't believe him.\""}],
  mail:[
   {id:"m1",title:"Health authority",sub:"Certificate",meta:"Tuesday",body:"Death from natural causes: cardiac arrest during sleep, in an 88-year-old patient with known heart disease.\nNo grounds for further investigation.\nDr Greco"}],
  web:[
   {id:"w1",g:"History · Friday",title:"how to contest a will",sub:"Fri 09:12"},
   {id:"w2",g:"History · Friday",title:"unworthy heir if accused of murder",sub:"Fri 09:20"},
   {id:"w3",g:"History · Friday",title:"private investigator lecce written report prices",sub:"Fri 09:31"},
   {id:"w4",g:"History · November",title:"pasticciotto recipe without lard",sub:"10 Nov"}],
  map:[
   {id:"g1",g:"Phone location",title:"Pia's home",sub:"until Thursday",meta:"Then on the move",body:"The phone stayed in the house until Thursday at 12.\nFrom Thursday to today: at Raffaele's home, forty minutes from Lecce."}],
  bank:[
   {id:"b1",g:"Transactions",title:"Cash withdrawal",sub:"Sat 15 Nov · − €600.00"},
   {id:"b2",g:"Transactions",title:"Pension",sub:"1 Nov · + €1,180.00"}],
  cal:[
   {id:"c1",g:"This week",title:"Mon · Builder",sub:"10:00",body:"Roof tiles."},
   {id:"c2",g:"Every day",title:"Daniela",sub:"08:00 and 17:00",body:"Coffee."}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the time Daniela locks the door in the evening, four digits.\nNote below: the time she opens it again in the morning, four digits."},
   {id:"n2",title:"For those left behind",lock:"note",body:"Daniela comes every day and asks for nothing.\nRaffaele asks and never comes.\nThe will stays as it is. Love isn't something you inherit."}],
  tel:[
   {id:"t1",title:"Daniela",sub:"Mon 20:18 · incoming, 2 min"},
   {id:"t2",title:"Raffaele",sub:"2 Nov · incoming, 11 min"}]
 },
 photos:[
  {id:"p1",t:"Mon 17:00",title:"Coffee",sc:"pia"},
  {id:"p2",t:"ott",title:"The olive trees",sc:"ulivi"},
  {id:"p3",t:"Mon",title:"Roof",sc:"tetto"},
  {id:"p4",t:"3 Nov",title:"Promises",sc:"raf"},
  {id:"h1",t:"Mon 17:30",title:"Flowers",sc:"fiori",lock:"album"},
  {id:"h2",t:"Tue",title:"That night",sc:"brac",lock:"album"}],
 pins:{note:"0802",album:"2015"},
 events:[{id:"a",q:4,kind:"call",from:"Raffaele",lines:["\"So, is the report ready? The lawyer's expecting me at two.\"","\"There's no need to look at everything. Write that Daniela was alone with her and took the money. The rest is details.\"","\"Do you understand?\""]},
         {id:"b",q:10,kind:"sms",from:"Daniela",text:"If anyone's reading: my aunt raised me. The receipts for the six hundred euros are in the top drawer of the sideboard. I have nothing else to say."}],
 qs:[
  {t:"20:15",q:"Pia's house has a sensor on the door. What time did Daniela leave on Monday evening?",all:["2015"],show:"At 20:15",hint:"Open the Lifeline app.",news:"Five minutes later she wrote to her aunt that she'd got home. Pia replied at 20:30: she was alive and calm."},
  {t:"nessuna",q:"How many times did the door open during the night? If none, write NONE.",any:["nessun|none|nobody|no one","zero","mai|never"],a:["0"],show:"None",hint:"Second line of the sensor.",news:"Nobody came in between 20:15 and 08:02. Now that you know, you've opened the protected voice note in the Recorder.",unlock:"memo"},
  {t:"03:10",q:"The lifeline bracelet records the heart rate. At what time does it start to slow?",all:["310"],show:"At 03:10",hint:"Last line of the app.",news:"No fall, no alarm pressed. A slow decline, in her sleep, and then nothing."},
  {t:"in her sleep",q:"What had Dr Greco told her two weeks earlier? That it could happen even...",any:["sonno|sleep"],show:"In her sleep, without pain",hint:"Chat from 5 November.",news:"\"Your heart is tired.\" Pia knew and had taken it into account."},
  {t:"natural causes",q:"What does the health authority certificate say? Death from ... causes",any:["natural"],show:"Natural",hint:"It's in Mail.",news:"Cardiac arrest during sleep, no grounds for further investigation. So far there's no crime. Raffaele's \"motive\" remains."},
  {t:"Pia",q:"The 600-euro withdrawal: who asked for it?",any:["pia","zia|aunt"],show:"Pia herself",hint:"Chat with Daniela on Saturday the 15th.",news:"\"Take out 600 euros for me.\" She wrote it herself, with the reason."},
  {t:"450",q:"How much went to the builder?",a:["450","450 euro|450 euros","450€","450,00"],show:"450 €",hint:"There's a receipt in Gallery.",news:"Roof tiles repaired on Monday, receipt signed."},
  {t:"150",q:"The other receipt is in the private album. How much did the flowers for the chapel cost?",a:["150","150 euro|150 euros","150€","150,00"],show:"150 €",hint:"The album code is the time Daniela locks the door in the evening.",news:"Four hundred and fifty plus one hundred and fifty: exactly six hundred. Father Pino confirms the flowers arrived."},
  {t:"the olive grove",q:"What does the will leave Raffaele?",any:["ulivet|grove","ulivi|olive"],show:"The olive grove",hint:"The notary confirms it.",news:"Which according to Pia is worth more than the house. Raffaele wasn't cut out: he wanted more."},
  {t:"2022",q:"Since what year has Raffaele not visited his aunt?",a:["2022","dal 2022|since 2022"],show:"Since 2022",hint:"She throws it in his face on 2 November.",news:"And that day, when she refused to change the will, he wrote to her: \"You'll regret it\"."},
  {t:"Friday",q:"In the Browser there are searches made after Pia's death. On which day?",any:["venerdi|friday"],show:"Friday",hint:"Look at the dates in the history.",news:"\"How to contest a will.\" \"Unworthy heir if accused of murder.\" \"Private investigator, written report.\""},
  {t:"Raffaele",q:"Who had the phone on Friday?",any:["raffaele","cliente|client"],show:"Raffaele",hint:"Daniela and the phone's location say so.",news:"He took it on Thursday. The searches are his: he was looking for a way to take the house from Daniela, and you are that way."},
  {t:"don't believe him",q:"In the voice note Pia leaves an instruction, in case Raffaele speaks badly of Daniela. What?",any:["credete|believe","creder|trust"],show:"\"Don't believe him\"",hint:"Listen to the recovered memo.",news:"She'd foreseen it three weeks ago."},
  {t:"Raffaele",q:"In the protected note Pia writes about someone who \"asks and never comes\". Who?",any:["raffaele"],show:"Raffaele",hint:"The code is the time Daniela opens the door again in the morning.",news:"\"Love isn't something you inherit.\""},
  {t:"n",q:"What do you write in the report?",o:[["d","Daniela killed their aunt"],["g","Dr Greco got the treatment wrong"],["l","The neighbour Lucia was in the house"],["n","There was no murder: the client wants an accusation to block the will"]],a:"n",show:"No murder",hint:"Nobody came in, the heart stopped in her sleep, the money adds up to the cent.",news:""}],
 win:{title:"Nobody killed Aunt Pia. The client wanted to use you.",
  steps:["Between 20:15 on Monday and 08:02 on Tuesday the door never opened. The heart rate dropped slowly from 03:10.","The doctor had warned Pia two weeks earlier. The certificate states natural causes.","Pia herself had asked for the €600: 450 for the builder and 150 for the florist, with receipts.","On 2 November Raffaele had asked her to change the will. Pia had said no, and had it put on record.","On Friday, phone in hand, Raffaele searched for how to have an heir accused of murder declared \"unworthy\"."],
  end:"You write the report, but not the one Raffaele ordered. You send a copy to Notary Rizzo, along with Pia's voice note. When Raffaele reads it he turns red. \"I'm not paying for this,\" he says. It doesn't matter. Daniela will keep the house, and he'll keep his olive trees."}
});
LIB.tune(38,e=>{
 LIB.clean(e);e.map=LIB.nopins(e.map);
 e.lists.mail.find(x=>x.id==="m1").lock="asl";
 e.pins={album:"2015",asl:"0310",note:"1588"};
 e.locks={album:{hint:"The time Daniela locks up, in the evening."},asl:{name:"Protected mail",hint:"When the heart started to slow."},note:{hint:"The tens of the flowers, then her age."}};
 e.spots=[
  {id:"s1",x:170,y:160,label:"Pia's home",title:"Aunt Pia's home",sub:"",body:"Door sensor and lifeline bracelet. Nobody can come in without it being recorded."},
  {id:"s2",x:240,y:100,label:"Daniela's home",title:"Daniela's home",sub:"",body:"Every evening at 20:15 Daniela locks Pia's door and comes back here, two streets away."},
  {id:"s3",x:300,y:60,label:"Olive grove",title:"Family olive grove",sub:"",body:"The part the will leaves to Raffaele. He hasn't been here in years."}];
 LIB.hints(e,["The door has a sensor.","Did it open, at night?","The bracelet records the heart rate.","The doctor had warned her.","The health authority wrote, but the email is locked.","Who asked for the withdrawal?","The builder got his share.","Another receipt is hidden.","What does the will leave?","How long since he's seen her?","Searches made afterwards.","Who had the phone?","Pia left a voice note.","Pia wrote about those left behind.","What really happened?"]);
});
})();
