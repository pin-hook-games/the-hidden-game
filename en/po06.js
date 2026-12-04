(function(){
/* Intrighi 6: Trecento profili (Monteforte, comune inventato). Soluzione: li paga l'azienda dei rifiuti Ecoval, tramite il consulente Arrighi.
   Il sindaco non sapeva; Luca, il social manager, aveva rifiutato di coordinarli. */
const SC={
 gra:()=>LIB.doc("Luca's analysis","#33658a",["Coordinated profiles: 300","They post every evening at 21:00","all within 4 minutes","Target: Daria Conti"]),
 sin:()=>LIB.two("#8fb3c9","#55606b","#1f3a66","With Mayor Ferrara, an opening"),
 mem:()=>LIB.shot("Monteforte Meme · 2021",["Page closed in 2022","\"Thanks everyone, it's been fun\""]),
 cam:()=>LIB.obj("#cfe3c9","🚛","Ecoval trucks in the square"),
 inv:()=>LIB.doc("Rete Ascolto srl · invoice","#a02822",["Client: Ecoval spa","\"Online listening\"","€4,000 a month","since September"]),
 sca:()=>LIB.doc("Waste contract","#55606b",["Monteforte Town Council - Ecoval","Expiry: 31 December","Renewal without tender: possible","New tender: proposed by D. Conti"])
};
const MAP=LIB.prov([[70,56,"#d43d55","municipio",9,-12]]);

LIB.add(66,["Three hundred profiles","Mayor Ferrara swears he doesn't know who's paying for the fake profiles","Monteforte"],{
 map:MAP,scenes:SC,owner:"Luca Pinna",time:"10:00",date:"Tue 18 Nov",homeDate:"Tuesday 18 November",
 appIds:"msg tel mail gal cal note social",
 late:"The mayor has his press conference and wants his social media manager back, with the phone. Time's up.",
 brief:"The mayor of Monteforte, Ferrara, has brought you the phone of Luca Pinna, 29, who runs his social media accounts. Since September three hundred fake profiles have been attacking opposition councillor Daria Conti every evening. Everyone thinks Luca runs them, on the mayor's behalf.",
 quote:"\"I know nothing about it, and I want to prove it before the press conference. Luca has the skills to do it and he used to run anonymous pages: he's the perfect culprit. He says no. If it was him I'll fire him today. If it wasn't, I want to know who.\"",
 chats:[
  {id:"sin",name:"Mayor Ferrara",sub:"",m:[
   ["Tue 3 Nov",1,"Mayor, I've found three hundred profiles attacking Conti. They're not ours. Shall I report them?"],
   ["Tue 3 Nov",0,"Report everything to the cyber police, today. I don't even want people to think it's us."],
   ["Mon 18:00",0,"Luca, press conference tomorrow. Tell me the truth."]]},
  {id:"arr",name:"Arrighi",sub:"Consultant",m:[
   ["4 Sep",0,"Luca, I've got a little job for you: coordinating a few profiles, nothing illegal. 1,500 a month, in cash."],
   ["4 Sep",1,"No thanks. I work for the council."],
   ["",2,"2 messages deleted on 4 September."],
   ["4 Sep",0,"Shame. Anyway the mayor doesn't need to know: we're working for him, but he mustn't know anything.","arr"],
   ["4 Sep",0,"It's being handled by the people with the biggest interest in him winning the election. And in renewing certain contracts.","arr"]]},
  {id:"daria",name:"Daria Conti",sub:"Opposition",m:[
   ["Sun 22:00",0,"Pinna, I know it's not you. You even corrected me once when I got a figure wrong, without any malice. But someone wants me out: look at who I'm bothering with the waste tender."]]},
  {id:"post",name:"Cyber police",sub:"",m:[
   ["5 Nov",0,"Report received, no. 4471. We need the list of profiles and the posting times."],
   ["5 Nov",1,"I'll send them to you today."]]},
  {id:"vale",name:"Vale",sub:"Former partner",m:[
   ["Sun",0,"Luca, they asked me about the Monteforte Meme page. I told the truth: we closed it in 2022 and haven't done anything like that since."]]}
 ],
 lists:{
  social:[
   {id:"s1",g:"Ads",title:"Ad transparency",sub:"Who pays for the sponsored posts",body:"The posts from the profiles attacking Conti are sponsored by: Rete Ascolto srl.\nTotal spent since September: €6,100."},
   {id:"s2",g:"Profiles",title:"@contidimissioni_ora and 299 others",sub:"Created between 1 and 10 September",body:"No real photos, no real friends."}],
  mail:[
   {id:"m1",title:"Companies register",sub:"Rete Ascolto srl record",meta:"Monday",body:"Rete Ascolto srl, incorporated in August.\nSole director: Arrighi.\nOnly declared client: Ecoval spa."},
   {id:"m2",title:"Town council",sub:"Council meeting agenda",meta:"settembre",body:"Conti motion: \"New tender for the waste service when the Ecoval contract expires, 31 December.\""}],
  cal:[
   {id:"c1",g:"This week",title:"Tue · Press conference",sub:"11:00",body:""},
   {id:"c2",g:"December",title:"31 Dec · Ecoval contract expires",sub:"",body:""}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the cyber police report number.\nNote below: how much Arrighi was offering me a month."},
   {id:"n2",title:"Ecoval",lock:"note",body:"Every evening at 9 three hundred posts go out against Conti.\nConti is the only one asking for a real tender on waste.\nThe one afraid of the tender isn't the mayor. It's whoever would lose it."}],
  tel:[
   {id:"t1",title:"Arrighi",sub:"4 Sep · incoming, 3 min"},
   {id:"t2",title:"Cyber police",sub:"5 Nov · outgoing, 7 min"}]
 },
 photos:[
  {id:"p1",t:"3 Nov",title:"The numbers",sc:"gra"},
  {id:"p2",t:"giu",title:"With the mayor",sc:"sin"},
  {id:"p3",t:"2022",title:"Good times",sc:"mem"},
  {id:"p4",t:"ott",title:"Square",sc:"cam"},
  {id:"h1",t:"Mon",title:"Found online",sc:"inv",lock:"album"},
  {id:"h2",t:"set",title:"The contract",sc:"sca",lock:"album"}],
 pins:{note:"1500",album:"4471"},
 events:[{id:"a",q:4,kind:"call",from:"Arrighi",lines:["\"Mayor? Ah, no, this is Pinna's phone. Sorry.\"","\"While I'm at it: that old chat with me means nothing, we were talking about something else. If the lad wants, feel free to delete it.\"","\"Hello?\""]},
         {id:"b",q:9,kind:"sms",from:"Daria Conti",text:"Pinna, I've just received an offer: withdraw the motion on the waste tender \"in exchange for peace on social media\". Guess who sent it."}],
 qs:[
  {t:"300",q:"How many profiles are attacking Daria Conti?",a:["300","trecento|three hundred","300 profili|300 profiles"],show:"Three hundred",hint:"Luca's analysis is in Gallery.",news:"All created in the first ten days of September."},
  {t:"21:00",q:"At what time do they post?",all:["2100"],a:["21","alle 21|at 21","le 21|9 pm","alle nove|at nine","le nove|nine"],show:"Every evening at 21:00",hint:"Same analysis.",news:"All within four minutes. They're not people: it's a machine."},
  {t:"2022",q:"Luca used to run an anonymous page. In what year did he close it?",a:["2022","nel 2022|in 2022"],show:"In 2022",hint:"His former partner says so, and there's a screenshot.",news:"The past that makes him the perfect culprit. But that was three years ago."},
  {t:"cyber police",q:"Who did Luca report the profiles to, on the mayor's orders?",any:["postale|cyber|postal","polizia|police"],show:"The cyber police",hint:"Chat with the mayor and with the police.",news:"On 3 November, the same day he found them. Whoever runs the profiles doesn't report them."},
  {t:"1500",q:"In September Arrighi had offered Luca a job. For how many euros a month?",a:["1500","1.500","1500 euro|1500 euros","1.500 euro|1,500 euros","1.500 €"],show:"€1,500, in cash",hint:"Chat with Arrighi.",news:"\"Coordinating a few profiles.\" Luca said no. Now that you know what he was offering, you've recovered Arrighi's two deleted messages.",unlock:"arr"},
  {t:"mustn't know",q:"What does Arrighi write about the mayor in the recovered message? That he...",any:["sapere|know","nonsa|doesn't know|mustn't know"],show:"\"Mustn't know anything\"",hint:"First recovered message.",news:"\"We're working for him, but he mustn't know.\" The mayor is the pretext, not the client."},
  {t:"Rete Ascolto",q:"Who pays for the profiles' sponsored posts?",any:["rete","ascolto"],show:"Rete Ascolto srl",hint:"On Snap there's the ad transparency.",news:"Six thousand one hundred euros since September."},
  {t:"Arrighi",q:"Who runs Rete Ascolto srl?",any:["arrighi"],show:"Arrighi",hint:"There's a company record in Mail.",news:"A company born in August, a month before the profiles."},
  {t:"Ecoval",q:"Who is Rete Ascolto's only client?",any:["ecoval"],show:"Ecoval, the waste company",hint:"Same company record.",news:"The company that holds the council's waste contract."},
  {t:"31 December",q:"When does the waste contract with Ecoval expire?",all:["31","dic|dec"],show:"On 31 December",hint:"Council email and Calendar.",news:"Daria Conti is asking for a new tender. The profiles have been attacking her since she tabled the motion."},
  {t:"4000",q:"There's a Rete Ascolto invoice in the private album. How much does Ecoval pay a month?",a:["4000","4.000","4000 euro|4000 euros","4.000 euro|4,000 euros","4.000 €"],show:"€4,000 a month",hint:"The album code is the report number.",news:"\"Online listening.\" That's what it's called, on the invoices."},
  {t:"the tender",q:"In the protected note Luca writes about who's afraid of something. Of what?",any:["gara|tender"],show:"The tender",hint:"The code is how much Arrighi was offering him a month.",news:"\"The one afraid of the tender isn't the mayor. It's whoever would lose it.\""},
  {t:"e",q:"Who's paying for the three hundred profiles?",o:[["l","Luca Pinna, the social media manager"],["f","Mayor Ferrara"],["d","Daria Conti, to play the victim"],["e","Ecoval, through Arrighi"],["v","Vale, the former partner"]],a:"e",show:"Ecoval, through Arrighi",hint:"Follow who pays for the ads, and who pays the people paying for them.",news:""}],
 win:{title:"The profiles are paid for by Ecoval, through Arrighi.",
  steps:["Three hundred profiles born in September post every evening at 9 against Daria Conti, who's asking for a new waste tender.","The ads are paid for by Rete Ascolto srl, Arrighi's company born in August with only one client: Ecoval, whose contract expires on 31 December.","Ecoval pays €4,000 a month for \"online listening\".","In September Arrighi had offered Luca €1,500 a month to coordinate the profiles: \"the mayor mustn't know\". Luca refused.","In November Luca reported them to the cyber police, on the mayor's orders."],
  end:"The mayor reads Arrighi's message twice. \"We're working for him,\" he repeats, \"but he mustn't know.\" At the press conference he doesn't talk about Luca. He announces that the waste service will go to tender, and hands the Rete Ascolto invoice to the journalists."}
});
LIB.tune(66,e=>{
 LIB.drop(e,"note","n1");e.map=LIB.nopins(e.map);
 e.lists.mail.find(x=>x.id==="m1").lock="vis";
 e.pins={album:"4471",vis:"2100",note:"4008"};
 e.locks={album:{hint:"The number I was given when I filed the report."},vis:{name:"Protected mail",hint:"The time they all go out together."},note:{hint:"The hundreds a month on the invoice, then the month the company was born."}};
 e.spots=[
  {id:"s1",x:70,y:56,label:"Town hall",title:"Monteforte town hall",sub:"Mayor's press office",body:"Where Luca runs the social media. The mayor only drops by to sign things."},
  {id:"s2",x:100,y:36,label:"Ecoval",title:"Ecoval spa · plant",sub:"Waste · ★ 2.1",body:"Review from an employee: \"The contract with the council expires in December, but the bosses are relaxed. They say it's all sorted.\""},
  {id:"s3",x:180,y:120,label:"Rete Ascolto",title:"Rete Ascolto srl",sub:"Borgoverde",body:"A brass plaque on a front door. Nobody answers the intercom."}];
 LIB.hints(e,["Luca analysed the profiles.","…and when they post.","An old partner knows about Luca's past.","The mayor gave him an order.","Someone had offered him a job.","A recovered message says a lot about the mayor.","The ads have a payer, and it's public.","Companies have a record, locked.","Same record: who does it work for?","The council has a deadline.","A hidden invoice.","Luca wrote about who's afraid.","Follow who pays for the ads, and who pays the people paying for them."]);
});
})();
