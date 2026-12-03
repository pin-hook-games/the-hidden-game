(function(){
/* episodio 15: Il calcetto del giovedì (Catania). Soluzione: Tradisce, con la collega Martina Greco. Il campo è chiuso da settembre e gli amici lo coprono. */
const SC={
 team:()=>LIB.group(6,"Real Colletto · 2024 tournament","#2f6b4f"),
 off:()=>LIB.obj("#dfe5ea","💻","Office, Friday release"),
 bea:()=>LIB.two("#8fb3c9","#7a3b5a","#1f3a66","With Bea, Etna"),
 sign:()=>LIB.doc("Ognina Sports Centre","#a02822",["PITCH CLOSED FOR WORKS","from 15 September","Expected to reopen: January","We apologise for any inconvenience"]),
 bag:()=>LIB.obj("#cfd8df","🎒","In the boot since September"),
 mar:()=>LIB.two("#b0764a","#7a3b5a","#1f3a66","Aci Castello · Thu 13")
};
const MAP=LIB.map({name:"Stylised map of Catania",
 water:[["M300 0Q330 120 290 260",70]],
 parks:[`<ellipse cx="80" cy="30" rx="70" ry="22" fill="#d7c9b8"/>`],
 roads:["M150 20V250","M80 90H250","M60 160H250","M210 60V230","M90 220H240","M210 60L250 20"],
 labels:[[50,26,"towards Etna"],[156,84,"Borgo"],[156,154,"Centre"],[100,214,"Station"],[216,110,"Ognina"],[224,24,"Aci Castello"],[330,140,"Ionian Sea"],[60,150,"Cibali"]],
 pins:[[120,170,"#33658a","Home",9,-8],[170,110,"#33658a","ufficio",-52,-8],[232,130,"#56666e","pitch, closed",-80,16],[246,36,"#d43d55","Thursday evening",-74,16]]});

EPISODES[15]={...LIB.apps("msg tel mail web gal map cal note bank drive"),
 n:15,timer:1800,map:MAP,scenes:SC,owner:"Andrea Privitera",time:"07:20",date:"Fri 21 Nov",homeDate:"Friday 21 November",
 brief:"Bea has brought you the phone of her boyfriend Andrea, 30, a programmer in Catania. He's in the shower, then he has breakfast at the café: you have half an hour.",
 quote:"\"Every Thursday five-a-side with his friends. He comes home at midnight, smelling nice, and I never see his bag: he says he leaves it in the car. I asked Ciccio how the match went and he said \"fine\" looking at the floor. I have the team photos, though. They're all there, in their kit.\"",
 chats:[
  {id:"bea",name:"Bea",sub:"Girlfriend",m:[
   ["Thu 19:40",1,"Off to the pitch. Don't wait up."],
   ["Thu 19:41",0,"Win!"],
   ["Thu 23:50",1,"5-3 to us. I scored twice."],
   ["Thu 23:51",0,"Well done my striker ❤"]]},
  {id:"giovedi",name:"Thursday",sub:"Group · 5 participants",m:[
   ["Thu 6 · 19:00",1,"Lads, tonight if Bea asks: 4-4, a draw."],
   ["Thu 6 · 19:02",0,"Nino: Got it."],
   ["Thu 13 · 19:00",1,"Tonight: 2-1 to them. We lost, I'm in a mood."],
   ["Thu 13 · 19:05",0,"Ciccio: Andrea, I don't like this."],
   ["Thu 20 · 18:55",1,"Tonight: 5-3 to us, I scored twice."],
   ["Thu 20 · 19:10",0,"Ciccio: No. I'm not lying to Bea any more. I'll give you until Sunday, then I'll tell her myself."],
   ["Thu 20 · 19:12",0,"Nino: Ciccio's right. The pitch has been closed for two months, sooner or later she'll walk past it."]]},
  {id:"marti",name:"Marti UX",sub:"",m:[
   ["Wed 16:00",0,"Can you send me the login screenshots by tonight?"],
   ["Wed 16:05",1,"Done. Check the folder."],
   ["",2,"Personal conversation archived."],
   ["lug",0,"Roma was a beautiful mistake.","Tue"],
   ["lug",1,"It wasn't a mistake.","Tue"],
   ["set",1,"The pitch is closing for works. Thursdays stay free: I'm keeping them for us.","Tue"],
   ["Thu 20 · 18:30",0,"Ylenia's on the night shift at the hospital tonight. House to ourselves, bring sushi.","Tue"],
   ["Thu 20 · 18:31",1,"I'll be at yours at 20:40.","Tue"]]},
  {id:"lucia",name:"Lucia café",sub:"",m:[
   ["10 Nov",1,"Lucia, is the pitch café open?"],
   ["10 Nov",0,"No way, love. Works until Christmas, we reopen in January. I miss you, you and your orange sodas."]]},
  {id:"sara",name:"Sara",sub:"",m:[
   ["Mon 09:00",0,"Andrea, confirming the weekly call every Monday at 9:30. I need the delivery times."],
   ["Mon 09:05",1,"I'll be there."]]},
  {id:"fede",name:"Federica",sub:"",m:[
   ["2021",0,"I've left your things with the porter. Good luck."],
   ["2021",1,"Thanks. You too."]]},
  {id:"nonna",name:"Grandma Tina ❤",sub:"",m:[
   ["Sun 10:00",0,"Andreuccio, on Sunday I turn 85, are you coming with Beatrice? I'm making pasta alla Norma."],
   ["Sun 10:05",1,"We're coming grandma ❤"]]},
  {id:"giusy",name:"Giusy",sub:"",m:[
   ["Thu 20 · 22:00",0,"Andrea it's Giusy, Ciccio's sister. My brother came home in a black mood. What did you make him do?"],
   ["Fri 00:10",1,"Nothing Giusy. I'll talk to him."]]}
 ],
 lists:{
  mail:[
   {id:"m1",title:"Ognina Sports Centre",sub:"Closure for works",meta:"8 September",body:"The five-a-side pitch will be closed for resurfacing from 15 September.\nFees already paid will be refunded.\nExpected to reopen in January."},
   {id:"m2",title:"Ognina Sports Centre",sub:"Fee refund",meta:"30 September",body:"Refund of the autumn fee: €90.00."},
   {id:"m3",title:"Sushi Scogliera",sub:"Order confirmed",meta:"20 November",body:"Order for two people, €45.00.\nDelivery at 20:45 in Aci Castello, buzzer Greco - Russo."}],
  map:[
   {id:"g1",g:"Timeline · Thursday 20",title:"Office",sub:"09:00 - 19:30",meta:"Visit",body:"In the office until 19:30."},
   {id:"g2",g:"Timeline · Thursday 20",title:"Aci Castello, a building on the seafront",sub:"20:40 - 23:30",meta:"Visit",body:"Arrived 20:40, left 23:30.\nThe same address appears every Thursday since 18 September."},
   {id:"g3",g:"Places",title:"Ognina Sports Centre",sub:"Last visit: 11 September",body:"No visits after 11 September."}],
  bank:[
   {id:"b1",g:"November",title:"Sushi Scogliera",sub:"20 Nov · − €45.00"},
   {id:"b2",g:"November",title:"Sushi Scogliera",sub:"13 Nov · − €42.00"},
   {id:"b3",g:"November",title:"Sushi Scogliera",sub:"6 Nov · − €38.00"},
   {id:"b4",g:"September",title:"Ognina Sports Centre, refund",sub:"30 Sep · + €90.00"}],
  cal:[
   {id:"c1",g:"November",title:"Every Thursday · Five-a-side",sub:"20:30",body:"Recurring event. Last edited: 12 September, pitch address removed."},
   {id:"c2",g:"November",title:"Sun 23 · Grandma Tina, 85",sub:"13:00",body:"With Bea."},
   {id:"c3",g:"November",title:"Mon · Call with Sara",sub:"09:30",body:"Client. Delivery times."}],
  web:[
   {id:"w1",g:"History",title:"sushi aci castello delivery",sub:"Thu 18:35"},
   {id:"w2",g:"History",title:"friend threatening to tell my girlfriend everything",sub:"Thu 23:55"},
   {id:"w3",g:"History",title:"believable five-a-side match scores",sub:"6 Nov"}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: last night's score and, right after, the last two digits of the year of the team photo.\nThe note below: day and month the pitch closed."},
   {id:"n2",title:"Sunday",lock:"note",body:"Ciccio's right and I hate him for it.\nEither I tell Bea by Sunday, or he does.\nOn Sunday it's grandma's birthday. I can't do it there."}],
  drive:[
   {id:"d1",title:"Team directory",sub:"Company sheet",meta:"October",body:"Andrea Privitera, development, lives in central Catania.\nMartina Greco, UX, lives in Aci Castello.\nSara Leone, client, Milano office."},
   {id:"d2",title:"Business trips 2025",sub:"PDF",meta:"July",body:"Roma, 8 - 10 July: Privitera and Greco, client presentation."}],
  tel:[
   {id:"t1",title:"Ciccio",sub:"Thu 23:40 · missed"},
   {id:"t2",title:"Marti UX",sub:"Thu 18:28 · incoming, 2 min"},
   {id:"t3",title:"Bea",sub:"Thu 19:38 · outgoing, 1 min"}]
 },
 photos:[
  {id:"p1",t:"Jun 2024",title:"The team",sc:"team"},
  {id:"p2",t:"Wed",title:"Work",sc:"off"},
  {id:"p3",t:"ago",title:"With Bea",sc:"bea"},
  {id:"p4",t:"11 Sep",title:"Sign",sc:"sign"},
  {id:"h1",t:"12 Sep",title:"Bag",sc:"bag",lock:"album"},
  {id:"h2",t:"Thu 13 · 21:30",title:"From M.",sc:"Tue",lock:"album"}],
 pins:{note:"1509",album:"5324"},
 qs:[
  {t:"2024",q:"Bea has the team photos. What year are they from?",a:["2024","giugno 2024|june 2024","del 2024|from 2024"],show:"From 2024",hint:"Look at the date in Gallery, and the writing on the photo.",news:"The last photo in kit is a year and a half old. There isn't one from this autumn."},
  {t:"15 September",q:"And the pitch? From which day has it been closed for works? Day and month.",all:["15","sett|sep"],show:"From 15 September",hint:"The sports centre sent an email, and there's a photo of a sign.",news:"Closed for resurfacing. They even refunded the fee."},
  {t:"gennaio",q:"When does it reopen? Lucia says so too.",any:["gennaio|january"],show:"In January",hint:"Sports centre email and chat with Lucia.",news:"Lucia runs the pitch café, and misses the orange sodas. First name to cross off."},
  {t:"5-3",q:"And yet last night Andrea \"won\". What was the score?",all:["5","3"],show:"5-3, with two goals from him",hint:"He wrote it to Bea at ten to midnight.",news:"The exact same score had been agreed at 18:55 in the \"Thursday\" group, before kick-off time even arrived."},
  {t:"Ciccio",q:"In the group the friends agree what to tell Bea. Who refused to carry on?",any:["ciccio"],show:"Ciccio",hint:"Read the last Thursday.",news:"\"I'm not lying to Bea any more.\" That's why he was looking at the floor. Giusy is his sister, and only asks what happened."},
  {t:"Aci Castello",q:"Where was Andrea really last night? Write the place.",any:["castello"],show:"In Aci Castello",hint:"Maps keeps the timeline.",news:"A building on the seafront, every Thursday since 18 September: the first Thursday after the pitch closed."},
  {t:"2 hours 50",q:"How long did he stay there? Write hours and minutes.",all:["2","50"],a:["170","170 minuti|170 minutes"],show:"2 hours 50 minutes",hint:"From arrival to departure.",news:"From 20:40 to 23:30. Then home, \"smelling nice\"."},
  {t:"Martina Greco",q:"Who lives in Aci Castello? Write first name and surname.",all:["martina","greco"],show:"Martina Greco",hint:"There's a company directory in Drive, and a surname on the sushi buzzer.",news:"The colleague who does UX. Now that you know who she is, you've opened the personal conversation archived in the \"Marti UX\" chat.",unlock:"Tue"},
  {t:"luglio",q:"How long has it been going on? In which month did it start?",any:["luglio|july"],show:"In July, on a business trip to Roma",hint:"Recovered messages, and a PDF of business trips in Drive.",news:"\"Roma was a beautiful mistake.\" Four months."},
  {t:"125",q:"On Thursdays they have dinner at her place. How much did Andrea spend on sushi in November?",a:["125","125,00","125 euro|125 euros","125€"],show:"125 €",hint:"In Bank there are three orders, one per Thursday.",news:"Three Thursdays, three orders for two people, delivered to the Greco - Russo buzzer."},
  {t:"night shift",q:"Russo is Ylenia, the flatmate. Why was the house free last night?",any:["notte|night","ospedale|hospital","turno|shift","lavor|work"],show:"Ylenia was on the night shift at the hospital",hint:"Martina writes it.",news:"Ylenia is Martina's flatmate, she has nothing to do with it."},
  {t:"9:30",q:"Let's check the others. What time is Monday's call with Sara?",all:["930"],show:"At 9:30",hint:"She writes it herself.",news:"A client from Milano who wants delivery times."},
  {t:"85",q:"And \"Grandma Tina ❤\"? How old is she turning on Sunday?",a:["85","ottantacinque|eighty-five","85 anni|85 years"],show:"85",hint:"She writes it herself.",news:"His grandma, who's expecting him and Bea on Sunday for pasta alla Norma. Federica is an ex from 2021."},
  {t:"the bag",q:"There's a photo of the car boot in the private album. What's been in there since September?",any:["borsa|bag","borsone|holdall","zaino|backpack|rucksack"],show:"The five-a-side bag",hint:"The album code: last night's score and the last two digits of the year of the team photo.",news:"The bag has never left the car. Next to it, a photo with Martina in Aci Castello."},
  {t:"domenica",q:"There's an ultimatum in the protected note. By which day does he have to tell Bea?",any:["domenica|sunday"],show:"By Sunday",hint:"The code is the date the pitch closed, day and month.",news:"\"Ciccio's right and I hate him for it.\""},
  {t:"Martina",q:"Martina, Lucia, Sara, Federica, Grandma Tina, Giusy, Ylenia. Who is Andrea's lover? If none, write NONE.",any:["martina","marti","greco"],show:"Martina Greco",hint:"Who orders sushi with him every Thursday?",news:"Thursday five-a-side hasn't been played since September."},
  {t:"t",q:"The verdict for Bea.",o:[["t","Cheating"],["n","Not cheating"],["a","Hiding something else"]],a:"t",show:"Cheating",hint:"There's another person.",news:""}],
 win:{title:"Andrea is cheating on Bea. With Martina Greco.",
  steps:["The pitch has been closed for works since 15 September. The team photos are from 2024.","In the \"Thursday\" group the friends agree on the score to tell Bea. Ciccio refused to carry on.","Every Thursday from 20:40 Andrea is in Aci Castello, at the home of his colleague Martina Greco.","The affair started in July, on a business trip to Roma.","Lucia runs the pitch café, Sara is a client, Ylenia the flatmate, Giusy Ciccio's sister, Tina his grandma."],
  end:"Bea looks at the team photo. \"June 2024. I was there too, at that tournament.\" She stands up. \"Ciccio gave him until Sunday. I'm giving him until he gets out of the shower.\""}
};
LIB.tune(15,e=>{
 LIB.clean(e);e.map=LIB.nopins(e.map);
 e.lists.mail.find(x=>x.id==="m3").lock="sus";
 e.pins={album:"5324",sus:"8523",note:"4550"};
 e.locks={album:{hint:"Last night's score, then the end of the year of the team photo."},sus:{name:"Protected mail",hint:"Grandma's age, then the day of the party."},note:{hint:"The price of that dinner, then the minutes over two hours."}};
 e.spots=[
  {id:"s1",x:246,y:36,label:"Aci Castello",title:"A building on the seafront",sub:"Aci Castello",body:"The buzzer: \"Greco · Russo\". Every Thursday evening, a car parked here until late."},
  {id:"s2",x:232,y:130,label:"Sports Centre",title:"Ognina Sports Centre",sub:"★ 4,0",body:"Sign on the gate: \"Five-a-side pitch closed for works until January\"."},
  {id:"s3",x:170,y:110,label:"Office",title:"Andrea's office",sub:"",body:"On Thursdays he leaves at 19:30."}];
 LIB.hints(e,["The team photos are a year old.","The pitch has a sign.","When does it reopen?","A score told to Bea.","Someone in the group is uncomfortable.","The phone remembers where it was.","From arrival to departure.","The team directory says where they live.","A business trip, in summer.","Home-delivered dinners, but the confirmation is locked.","The flatmate was away.","A work call.","A heart next to a name.","The boot is hidden.","An ultimatum in a locked note.","Go back over who they all are.","The verdict."]);
});
})();
