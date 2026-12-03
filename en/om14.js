(function(){
/* Omicidi 14: Check-in online (Cagliari). Soluzione: l'ex socio Gianluca. Le prenotazioni in nero passavano dal suo conto ed Efisio stava regolarizzando tutto. */
const SC={
 bas:()=>LIB.obj("#f0d9a0","🏠","Bastione flat, terrace"),
 mar:()=>LIB.two("#9cc7d6","#7a3b5a","#1f3a66","With Marina, Poetto"),
 rev:()=>LIB.shot("Review by Mr Novak · 06:20",["Great flat! Writing from the gate.","Flight at 06:55. Key left inside."]),
 fer:()=>LIB.obj("#9cc7d6","⛴️","Tore on the ferry, Friday evening"),
 fog:()=>LIB.doc("Sheet G · summer","#a02822",["Off-platform bookings: 23","Paid into G. Pinna's account","Total: €9,200","Most requested: Bastione"]),
 lock:()=>LIB.doc("Bastione lock · Saturday","#33658a",["05:10 locked by guest","05:30 opened: owner","05:42 opened: profile socio_GL","06:05 locked from outside"])
};
const MAP=LIB.map({name:"Stylised map of Cagliari",
 water:[["M0 240Q150 200 260 240",40],["M330 120Q390 170 400 250",30]],
 parks:[`<ellipse cx="270" cy="110" rx="34" ry="24" fill="#d7e2c9"/>`],
 roads:["M40 170H320","M110 60V200","M190 50V200","M260 140V210","M80 110H230"],
 labels:[[120,54,"Castello"],[92,196,"Marina"],[170,104,"Villanova"],[236,84,"Monte Urpinu"],[340,96,"Poetto"],[120,236,"Port"],[30,160,"Stampace"],[20,60,"Elmas"]],
 pins:[[140,90,"#d43d55","Bastione",9,-8],[40,80,"#56666e","aeroporto",9,16],[200,150,"#33658a","casa",9,4]]});

LIB.add(34,["Online check-in","Marina wants to know who killed her partner Efisio","Cagliari"],{
 map:MAP,scenes:SC,owner:"Efisio Murgia",time:"09:40",date:"Mon 17 Nov",homeDate:"Monday 17 November",
 appIds:"msg tel mail gal map cal note drive",extraApps:[["chiavi","Keys","home","#7c8aa0,#39445a"]],
 late:"The police asked for the phone to extract the lock data. Marina had to hand it over.",
 brief:"Marina has brought you the phone of her partner Efisio Murgia, 50, who rented out three flats to tourists in Cagliari. On Saturday at 10 the cleaner found him dead in the Bastione flat. The foreign guest had left at dawn without saying goodbye to anyone.",
 quote:"\"Everyone's looking for that guest, a certain Novak, who vanished at five in the morning. But in those days Efisio had one thing on his mind: he wanted to \"put everything above board\". He told me someone wouldn't take it well. He didn't tell me who.\"",
 chats:[
  {id:"marina",name:"Marina",sub:"Partner",m:[
   ["Fri 22:00",1,"Early tomorrow I'm going by the Bastione, the guest leaves at dawn and a couple arrives at 11. Breakfast together after?"],
   ["Fri 22:05",0,"Nine at the café. Don't be late."],
   ["Sat 09:20",0,"Efisio? I'm waiting."]]},
  {id:"gian",name:"Gianluca",sub:"",m:[
   ["Wed 19:00",0,"I hear you want to go to the accountant."],
   ["Wed 19:10",1,"Monday. I'm declaring everything, including what you handled."],
   ["",2,"3 messages deleted on Friday."],
   ["Fri 20:10",0,"If you take that sheet to Melis you'll ruin me. That's 9,200 euros cash in hand, all in my account.","gl"],
   ["Fri 20:15",1,"You should have thought of that before. I don't want trouble with the tax police.","gl"],
   ["Fri 20:30",0,"Let's meet early tomorrow at the Bastione, before the cleaner arrives. I have a proposal for you.","gl"]]},
  {id:"novak",name:"Mr. Novak",sub:"Guest",m:[
   ["Sat 05:05",0,"Good morning, I leave now for the airport. Key inside, door closed. Thank you!"],
   ["Sat 05:28",1,"Safe trip! I am coming to check the flat."],
   ["Sat 06:20",0,"At the gate, flight at 06:55. I left you five stars."]]},
  {id:"atzeni",name:"Mrs Atzeni",sub:"Neighbour",m:[
   ["Thu 08:00",0,"Mr Murgia, one more party on the terrace and I'm calling the municipal police. I'm telling you from Sassari, I'm at my daughter's until Monday, but my grandson is watching the cameras for me."],
   ["Thu 08:20",1,"You're right, signora. I've added a no-parties rule to the listing."]]},
  {id:"rosa",name:"Rosa cleaning",sub:"",m:[
   ["Fri 18:00",0,"Efisio, tomorrow I'm coming on the quarter-to-ten bus, I'll be at the Bastione at 10."],
   ["Sat 10:04",0,"Efisio, the door's locked from outside but the light's on inside. I'm opening with my code."]]},
  {id:"tore",name:"Tore",sub:"Brother",m:[
   ["Fri 19:30",0,"[photo] I'm on the ferry to Civitavecchia. I'll give you back the 3,000 after Christmas, I swear."],
   ["Fri 19:40",1,"When you can, Tore. Safe travels."]]},
  {id:"melis",name:"Dr Melis",sub:"",m:[
   ["Wed 17:00",1,"Doctor, I want to regularise everything: including the bookings my former partner handled off the platform. On Monday I'll bring you the sheet."],
   ["Wed 17:30",0,"Good idea. Monday at 3. Bring the sheet and the bank statements."]]}
 ],
 lists:{
  chiavi:[
   {id:"x1",g:"Bastione · Saturday",title:"Door locked from inside and exit",sub:"05:10 · guest code",body:"The guest leaves and locks up."},
   {id:"x2",g:"Bastione · Saturday",title:"Door opened",sub:"05:30 · owner code",body:"Efisio comes in."},
   {id:"x3",g:"Bastione · Saturday",title:"Door opened",sub:"05:42 · profile socio_GL",meta:"Old profile",body:"Profile \"socio_GL\", created in 2022 and never deleted.\nNot used since March."},
   {id:"x4",g:"Bastione · Saturday",title:"Door locked from outside",sub:"06:05 · profile socio_GL",body:"Someone leaves and locks from outside. Efisio never opened it again."},
   {id:"x5",g:"Bastione · Saturday",title:"Door opened",sub:"10:04 · cleaning code",body:"Rosa comes in."}],
  mail:[
   {id:"m1",title:"Rental platform",sub:"New review",meta:"Saturday 06:20",body:"Mr Novak left 5 stars.\nReview sent from the Elmas airport network."},
   {id:"m2",title:"Chamber of commerce",sub:"Dissolution of company",meta:"marzo",body:"The company between Murgia Efisio and Pinna Gianluca has been dissolved since 31 March."}],
  map:[
   {id:"g1",g:"Saturday",title:"Home",sub:"until 05:15",meta:"Visit",body:"Left at 05:15."},
   {id:"g2",g:"Saturday",title:"Bastione flat",sub:"from 05:30",meta:"Last position",body:"The phone didn't move again."}],
  cal:[
   {id:"c1",g:"This week",title:"Sat · Bastione",sub:"05:30",body:"Check, then G.?"},
   {id:"c2",g:"Next week",title:"Mon · Dr Melis",sub:"15:00",body:"Sheet G and statements."}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the time the door was opened with the old profile on Saturday, four digits.\nNote below: the cash-in-hand euros that ended up in G.'s account."},
   {id:"n2",title:"Decision",lock:"note",body:"I ended things with Gianluca in March because he was pulling fast ones with the bookings.\nI don't want trouble with the tax police: I'm declaring everything and paying.\nMarina's right, you sleep better."}],
  drive:[
   {id:"d0",title:"Sheet G",sub:"Protected",meta:"To open",body:"Sheet with off-platform bookings.\nTo open it you need to know who the \"G\" is."},
   {id:"d1",u:"gl",title:"Sheet G, summer",sub:"Recovered",meta:"23 rows",body:"23 off-platform bookings between June and September.\nAll paid into Gianluca Pinna's account.\nTotal: €9,200."}],
  tel:[
   {id:"t1",title:"Gianluca",sub:"Fri 20:35 · incoming, 4 min"},
   {id:"t2",title:"Marina",sub:"Sat 09:25 · missed"}]
 },
 photos:[
  {id:"p1",t:"ago",title:"Bastione",sc:"bas"},
  {id:"p2",t:"lug",title:"With Marina",sc:"Tue"},
  {id:"p3",t:"Sat 06:20",title:"Five stars",sc:"rev"},
  {id:"p4",t:"Fri 19:30",title:"From Tore",sc:"fer"},
  {id:"h1",t:"Wed",title:"Sheet G",sc:"fog",lock:"album"},
  {id:"h2",t:"Sat",title:"Log",sc:"lock",lock:"album"}],
 pins:{note:"9200",album:"0542"},
 events:[{id:"a",q:4,kind:"call",from:"Gianluca",lines:["\"Marina, it's Gianluca. I heard, it's terrible.\"","\"Listen, Efisio had a sheet with some old accounts of ours, worthless stuff. If you find it on the phone delete it, it'll only save you hassle with the tax people.\"","\"Marina?\""]},
         {id:"b",q:9,kind:"sms",from:"Mr. Novak",text:"I just read the news. I am shocked. When I left at 5:10 a man was parking a grey scooter in front of the building. I can describe him to the police."}],
 qs:[
  {t:"05:10",q:"The Bastione lock records everything. What time did the guest Novak leave?",all:["510"],show:"At 05:10",hint:"Open the Keys app.",news:"He locked up and left, as he'd written five minutes earlier."},
  {t:"06:55",q:"What time was his flight?",all:["655"],show:"At 06:55",hint:"He writes it from the gate.",news:"At 06:20 he was already past security: the review was sent from the airport network. He didn't run away, he had a plane to catch."},
  {t:"05:30",q:"What time did Efisio come in?",all:["530"],show:"At 05:30",hint:"Second line of the lock log.",news:"With the owner's code, to get the flat ready for the next guests."},
  {t:"socio_GL",q:"Twelve minutes later the door opens again. With which profile?",any:["sociogl","socio|partner"],show:"With the profile \"socio_GL\"",hint:"Third line.",news:"A profile created in 2022 and never deleted, unused since March."},
  {t:"Gianluca Pinna",q:"Who does that profile belong to? Write first name and surname.",all:["gianluca","pinna"],show:"Gianluca Pinna, the former partner",hint:"The first name is in the chat, the surname in an email from the Chamber of commerce.",news:"The company was dissolved on 31 March, but his code still worked. Now that you know who \"G\" is, you've recovered the three deleted messages and the sheet in Drive.",unlock:"gl"},
  {t:"06:05",q:"At what time did that profile lock the door from outside?",all:["605"],show:"At 06:05",hint:"Fourth line.",news:"Twenty-three minutes inside with Efisio. Then nobody until Rosa, at 10:04."},
  {t:"23",q:"How many off-platform bookings are there in Sheet G?",a:["23","ventitré|twenty-three","ventitre|twenty three","23 prenotazioni|23 bookings"],show:"23",hint:"Recovered sheet in Drive.",news:"All between June and September, all paid into Gianluca's account."},
  {t:"9200",q:"For how many euros in total?",a:["9200","9.200","9200 euro|9200 euros","9.200 euro|9,200 euros","9.200 €"],show:"9.200 €",hint:"Sheet and recovered messages.",news:"\"You'll ruin me.\" For Gianluca that sheet meant a tax fraud charge."},
  {t:"Monday",q:"On which day would Efisio have taken the sheet to the accountant?",any:["lunedi|monday"],show:"Monday at 3 PM",hint:"Chat with Dr Melis and Calendar.",news:"Gianluca had until the weekend."},
  {t:"Sassari",q:"The neighbour Mrs Atzeni was threatening to call the municipal police. Which city was she writing from?",any:["sassari"],show:"From Sassari",hint:"Thursday's message.",news:"At her daughter's until Monday. His brother Tore had been on the ferry to Civitavecchia since Friday evening."},
  {t:"10",q:"What time did Rosa arrive at the Bastione?",a:["10","10:00","alle 10|at 10","le 10|10 am","10:04","10.04"],show:"At 10",hint:"She'd written it on Friday, and the lock confirms it.",news:"On the quarter-to-ten bus. She found the door locked from outside."},
  {t:"Bastione",q:"There's a photo of Sheet G in the private album. Which flat is the most requested off-platform?",any:["bastione"],show:"The Bastione",hint:"The album code is the time the door opened with the old profile.",news:"The same flat where Gianluca asked to meet \"before the cleaner arrives\"."},
  {t:"marzo",q:"In the protected note Efisio writes when he ended things with Gianluca. In which month?",any:["marzo|march"],show:"In March",hint:"The code is the cash-in-hand euros.",news:"\"I don't want trouble with the tax police: I'm declaring everything and paying.\""},
  {t:"g",q:"Who did it?",o:[["n","Mr Novak, the guest"],["g","Gianluca, the former partner"],["a","Mrs Atzeni"],["r","Rosa, the cleaner"],["t","Tore, the brother"],["m","Dr Melis"],["x","Nobody: it was an accident"]],a:"g",show:"Gianluca, the former partner",hint:"Whose code was used at 05:42?",news:""}],
 win:{title:"It was Gianluca Pinna, the former partner.",
  steps:["The guest Novak left at 05:10 and was at the gate at 06:20, with a flight at 06:55.","At 05:42 the door was opened with \"socio_GL\", Gianluca's old profile, and locked from outside at 06:05.","Efisio wanted to declare 23 cash-in-hand bookings, €9,200, all paid into Gianluca's account.","On Friday evening Gianluca asked to meet at the Bastione \"before the cleaner arrives\".","The neighbour was in Sassari, Tore on the ferry, Rosa arrived at 10."],
  end:"Marina looks at the lock log. \"An old code,\" she says. \"I told him to delete it in March. He always said tomorrow.\" She closes the phone. \"On Monday at 3 I'm going to Dr Melis myself. I'll take her the sheet anyway.\""}
});
LIB.tune(34,e=>{
 LIB.clean(e);e.map=LIB.nopins(e.map);
 e.lists.mail.find(x=>x.id==="m2").lock="cdc";
 e.pins={album:"0542",cdc:"0655",note:"2331"};
 e.locks={album:{hint:"The minute the door opened with the old profile."},cdc:{name:"Protected mail",hint:"The time of the guest's flight."},note:{hint:"The cash-in-hand bookings, then the day the company ended."}};
 e.spots=[
  {id:"s1",x:140,y:90,label:"Bastione",title:"Bastione flat",sub:"Holiday home · ★ 4.9",body:"Electronic lock with personal profiles. Old profiles, if nobody deletes them, still work."},
  {id:"s2",x:40,y:80,label:"Airport",title:"Cagliari airport",sub:"",body:"Flight at 6:55. The guest was at the gate at 6:10."},
  {id:"s3",x:200,y:150,label:"Home",title:"Efisio's home",sub:"",body:"Left at 5:15 for the Saturday morning check."}];
 LIB.hints(e,["The lock records everything.","The guest had a flight.","When did Efisio come in?","Twelve minutes later, another profile.","Whose profile is it? The chamber of commerce knows, but the email is locked.","When did he leave?","A sheet of bookings.","…and how much they were worth.","An appointment in the calendar.","The neighbour was far away.","The cleaner arrived later.","The photo of the sheet is hidden.","Efisio wrote when he ended things with him.","Who still had the keys, and who feared the accountant?"]);
});
})();
