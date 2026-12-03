(function(){
/* Omicidi 7: Vendemmia (Verona). Soluzione: l'enologo Marco. Imbottigliava vino sfuso con le etichette della cantina e Guido aveva il referto del laboratorio. */
const SC={
 vine:()=>LIB.obj("#cfe3c9","🍇","Last day of the harvest"),
 ter:()=>LIB.two("#8fb3c9","#7a3b5a","#55606b","With Teresa, thirty years of the winery"),
 fest:()=>LIB.group(5,"Village festival · Sunday","#b0764a"),
 lab:()=>LIB.doc("Enolab · report","#33658a",["Batch 24B","Profile not compatible","with Valpolicella grapes","Received Thursday 9:10"]),
 truck:()=>LIB.doc("Courtyard camera","#231a1e",["Night of 10 November, 02:15","Tanker truck \"Trasporti Salento\"","12,000 litres","Opens the gate: badge M."]),
 bol:()=>LIB.doc("Delivery note","#55606b",["Bulk red wine","2 deliveries of 12,000 L","3 and 10 November","Recipient: M. Dal Bosco"])
};
const MAP=LIB.map({name:"Stylised map of Verona and the Valpolicella",
 water:[["M120 260Q150 200 220 190Q300 180 330 260",12]],
 parks:[`<ellipse cx="120" cy="60" rx="110" ry="46" fill="#d7e2c9"/>`],
 roads:["M60 110H360","M110 60V200","M220 80V190","M300 110V240","M40 160H200"],
 labels:[[90,40,"Valpolicella"],[60,104,"Negrar"],[226,74,"Fumane"],[200,236,"Verona"],[306,104,"Parona"],[30,154,"Sant'Ambrogio"]],
 pins:[[110,90,"#d43d55","Zanella winery",9,-8],[150,140,"#33658a","casa",9,4],[130,120,"#56666e","Pro Loco",9,18]]});

LIB.add(27,["Harvest","Teresa wants to know who killed her husband Guido","Verona"],{
 map:MAP,scenes:SC,owner:"Guido Zanella",time:"07:50",date:"Sat 15 Nov",homeDate:"Saturday 15 November",
 appIds:"msg tel mail gal map cal note",extraApps:[["badge","Winery","work","#7a3b5a,#3d1a2b"]],
 late:"The carabinieri came back for the phone. Teresa couldn't keep it any longer.",
 brief:"Teresa has brought you the phone of her husband Guido Zanella, 58, owner of a winery in the Valpolicella. On Friday morning the cellarman found him at the bottom of an empty vat. For the carabinieri he may have slipped. The phone was in his office.",
 quote:"\"Guido was born in that winery. On Thursday evening he went out saying \"I have to tell someone something\". On Sunday at the festival he'd argued with his brother Ettore in front of the whole village, over the usual inheritance business. Everyone thinks of Ettore. I want to be sure.\"",
 chats:[
  {id:"teresa",name:"Teresa",sub:"Wife",m:[
   ["Thu 20:40",1,"Voice message (0:08): \"Teresa, tonight I'm telling him. He has a family too, maybe he'll understand. Don't wait for me for dinner.\""],
   ["Thu 20:42",0,"Telling whom? Guido?"],
   ["Thu 23:30",0,"Guido answer."]]},
  {id:"ettore",name:"Ettore",sub:"Brother",m:[
   ["Sun 22:10",0,"You humiliated me in front of everyone. The winery was Dad's too."],
   ["Mon 08:00",1,"You sold your share in 2009, Ettore. But you're right about the tone. Come for lunch on Sunday."],
   ["Mon 08:30",0,"I'll come. On Thursday evening I have the Pro Loco meeting until late, let's talk on Friday."]]},
  {id:"marco",name:"Marco winemaker",sub:"",m:[
   ["Wed 17:00",0,"Guido, 24B is our best Ripasso in years, trust me."],
   ["",2,"2 messages deleted on Thursday."],
   ["Thu 09:30",1,"Marco, I have the report on 24B. Tonight at 9 at the winery. Just us.","lot"],
   ["Thu 09:41",0,"Don't do anything stupid. With that wine I saved your vintage after the hail. Nobody will notice.","lot"]]},
  {id:"dragan",name:"Dragan cellar",sub:"",m:[
   ["Thu 18:25",0,"Boss I've finished the racking, I'm off at 18:30. Vat 6 is empty and open for tomorrow's cleaning, careful on the walkway."],
   ["Thu 18:26",1,"Thanks Dragan. See you tomorrow."],
   ["Fri 06:40",0,"Boss the light in 6 is on and your phone is ringing in the office. Where are you?"]]},
  {id:"hoff",name:"Herr Hoffmann",sub:"",m:[
   ["Tue 10:00",0,"Mr Zanella, two clients say the Ripasso 24B isn't like other years. I'm back in Munich, send me the analysis or I'll suspend the order."],
   ["Tue 10:30",1,"You're right to ask. I'll have an external lab do it, at my expense."]]},
  {id:"nadia",name:"Nadia",sub:"",m:[
   ["ott",0,"Mr Guido I wanted to tell you that I'm happy in Trento. Thank you for the reference letter, even though you were the one who fired me."],
   ["ott",1,"You deserved the letter. The firing less so: it was Marco who insisted."]]},
  {id:"renzo",name:"Renzo",sub:"",m:[
   ["Wed 12:00",0,"Guido, we'll talk about the posts on the boundary when I'm back. I'm hunting in Slovenia until Sunday."],
   ["Wed 12:10",1,"Alright. Good hunting."]]}
 ],
 lists:{
  badge:[
   {id:"x1",g:"Access log · Thursday",title:"Dragan · exit",sub:"18:30"},
   {id:"x2",g:"Access log · Thursday",title:"Marco Dal Bosco · entry",sub:"21:02"},
   {id:"x3",g:"Access log · Thursday",title:"Guido Zanella · entry",sub:"21:10"},
   {id:"x4",g:"Access log · Thursday",title:"Marco Dal Bosco · exit",sub:"21:55"},
   {id:"x5",g:"Access log · Thursday",title:"Guido Zanella · exit",sub:"No exit recorded"},
   {id:"x6",g:"Night access · November",title:"Vehicle gate",sub:"3 and 10 November, 02:15",meta:"Marco's badge",body:"Two night-time openings of the vehicle gate, both with Marco Dal Bosco's badge.\nNo deliveries in the calendar on those dates."}],
  mail:[
   {id:"m1",title:"Enolab",sub:"Analysis report, batch 24B",meta:"Thursday 9:10",body:"The sample from batch 24B has a profile not compatible with Valpolicella grapes.\nThe wine most likely comes from another area."},
   {id:"m2",title:"Pro Loco",sub:"Minutes of the meeting",meta:"Friday",body:"Meeting on Thursday from 20:30 to 23:15.\nPresent: 14 members, including Zanella Ettore, who kept the cash box until closing."},
   {id:"m3",title:"Consortium",sub:"Reminder",meta:"ottobre",body:"Anyone who bottles wine from elsewhere under the appellation loses the label for the entire business."}],
  map:[
   {id:"g1",g:"Thursday",title:"Home",sub:"until 21:00",meta:"Visit",body:"At home until 21:00."},
   {id:"g2",g:"Thursday",title:"Winery",sub:"from 21:10",meta:"Last position",body:"The phone stayed in the office from 21:12."}],
  cal:[
   {id:"c1",g:"This week",title:"Thu · M.",sub:"21:00",body:"Winery. Bring the report."},
   {id:"c2",g:"This week",title:"Fri · Clean vat 6",sub:"07:00",body:"Dragan."},
   {id:"c3",g:"This week",title:"Sun · Ettore for lunch",sub:"13:00",body:"Make peace."}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the time the gate opens at night, four digits.\nNote below: the time Marco came in on Thursday, four digits."},
   {id:"n2",title:"What do I do",lock:"note",body:"If I report it, I lose the label and thirty years of work.\nIf I keep quiet, I'm an accomplice.\nI'll give him a chance: he recalls the 24B bottles himself and resigns. Otherwise on Monday I go to the consortium."}],
  tel:[
   {id:"t1",title:"Enolab",sub:"Thu 09:15 · outgoing, 7 min"},
   {id:"t2",title:"Marco winemaker",sub:"Thu 09:45 · incoming, 11 min"},
   {id:"t3",title:"Teresa",sub:"Thu 23:28 · missed"}]
 },
 photos:[
  {id:"p1",t:"ott",title:"Harvest",sc:"vine"},
  {id:"p2",t:"set",title:"With Teresa",sc:"ter"},
  {id:"p3",t:"Sun",title:"The festival",sc:"fest"},
  {id:"p4",t:"Thu 09:12",title:"Report",sc:"lab"},
  {id:"h1",t:"Thu 14:00",title:"From the camera",sc:"truck",lock:"album"},
  {id:"h2",t:"Thu 14:20",title:"In his drawer",sc:"bol",lock:"album"}],
 pins:{note:"2102",album:"0215"},
 events:[{id:"a",q:3,kind:"sms",from:"Ettore",text:"Teresa, I know what the village is saying. On Thursday I was at the Pro Loco until quarter past eleven, holding the cash box. Ask anyone."},
         {id:"b",q:8,kind:"call",from:"Marco winemaker",lines:["\"Teresa, it's Marco. What a tragedy.\"","\"Listen, on Guido's phone there are some wrong work analyses, stuff that could damage the winery. Give it to me, I'll deal with it.\"","\"Teresa?\""]}],
 qs:[
  {t:"21:10",q:"The winery records entries with a badge. What time did Guido come in on Thursday evening?",all:["2110"],show:"At 21:10",hint:"Open the Winery app.",news:"And there's no exit recorded. From that evening Guido never left the winery."},
  {t:"Marco",q:"Who was already inside when he arrived?",any:["marco","dalbosco","enolog|winemaker|oenolog"],show:"Marco Dal Bosco, the winemaker",hint:"Look at who came in eight minutes earlier.",news:"Came in at 21:02. They were alone."},
  {t:"21:55",q:"What time did Marco leave?",all:["2155"],show:"At 21:55",hint:"Same list.",news:"Forty-five minutes. Then nobody until morning, when Dragan found the light on."},
  {t:"18:30",q:"The cellarman Dragan found him. What time had he left on Thursday?",all:["1830"],show:"At 18:30",hint:"Badge and chat.",news:"Two and a half hours earlier. He's the one who warned that vat 6 was empty and open."},
  {t:"Pro Loco",q:"His brother Ettore had argued with him. Where was he on Thursday from 20:30?",any:["proloco","riunione|meeting"],show:"At the Pro Loco meeting",hint:"There are minutes in Mail.",news:"Until 23:15, holding the cash box, with thirteen witnesses. And Guido had invited him to lunch to make peace."},
  {t:"Munich",q:"The importer Hoffmann was threatening to suspend the order. Which city had he gone back to?",any:["monaco|munich|monaco"],show:"To Munich",hint:"Tuesday's message.",news:"He's the one who raised the doubt. Nadia works in Trento, Renzo is hunting in Slovenia."},
  {t:"24B",q:"Which batch were the German clients complaining about?",a:["24b","24 b","lotto 24b|batch 24b"],show:"Batch 24B",hint:"Hoffmann writes it.",news:"Guido had it analysed at his own expense. Now that you know what he was looking for, you've recovered the two deleted messages in the chat with Marco.",unlock:"lot"},
  {t:"9:10",q:"What time did the lab report arrive on Thursday?",all:["910"],show:"At 9:10",hint:"Enolab email.",news:"\"Profile not compatible with Valpolicella grapes.\" Twenty minutes later Guido summoned Marco."},
  {t:"02:15",q:"At night someone was opening the vehicle gate. At what time?",a:["02:15","2:15","alle 2:15|at 2:15","alle 02:15|at 02:15","02.15","2.15","0215","le 2 e un quarto|quarter past 2","le due e un quarto|quarter past two"],show:"At 02:15",hint:"At the bottom of the access list.",news:"On 3 and 10 November, with Marco's badge. No deliveries in the calendar."},
  {t:"24000",q:"The delivery note is in the private album. How many litres of bulk wine arrived in total?",a:["24000","24.000","24000 litri|24000 litres|24000 liters","24.000 litri|24,000 litres|24,000 liters","24mila|24k"],show:"24,000 litres",hint:"The album code is the time of the night-time openings. Then add up the two deliveries.",news:"Two tanker trucks from Salento, addressed to Marco. Wine bought in bulk and bottled as Ripasso."},
  {t:"the hail",q:"In the recovered messages Marco justifies himself: he \"saved the vintage\" after what?",any:["grandin|hail"],show:"After the hail",hint:"Second recovered message.",news:"\"Nobody will notice.\" They noticed in Munich."},
  {t:"resign",q:"In the protected note Guido writes the chance he wanted to give him: recall the bottles and...",any:["dimett|resign","dimission|resignation","andarsene|leave","andar via|quit"],show:"Resign",hint:"The code is the time Marco came in on Thursday.",news:"\"Otherwise on Monday I go to the consortium.\" Marco risked his job and a fraud charge."},
  {t:"m",q:"Who did it?",o:[["e","Ettore, the brother"],["m","Marco, the winemaker"],["d","Dragan, the cellarman"],["h","Hoffmann, the importer"],["n","Nadia, the former employee"],["r","Renzo, the neighbour"],["x","Nobody: he slipped"]],a:"m",show:"Marco, the winemaker",hint:"Who was alone with him from 21:10 to 21:55?",news:""}],
 win:{title:"It was Marco Dal Bosco, the winemaker.",
  steps:["Marco had brought in 24,000 litres of bulk wine at night and bottled it as batch 24B.","On Thursday at 9:10 the lab confirmed to Guido that the wine wasn't from the Valpolicella.","Guido summoned him to the winery at 9 PM. He wanted him to recall the bottles and resign.","The badges show they were alone from 21:10 to 21:55, next to the open vat 6.","Ettore was at the Pro Loco until 23:15. Hoffmann was in Munich."],
  end:"Teresa listens to the voice message again: \"He has a family too, maybe he'll understand.\" She shakes her head. \"He wanted to give him a chance.\" Then she picks up the report. \"On Sunday Ettore's coming to lunch anyway. I owe him that.\""}
});
LIB.tune(27,e=>{
 LIB.clean(e);e.map=LIB.nopins(e.map);
 e.lists.mail.find(x=>x.id==="m1").lock="lab";
 e.pins={album:"0215",lab:"1423",note:"2409"};
 e.locks={album:{hint:"When the gate opens, at night."},lab:{name:"Protected mail",hint:"The members present, then the time the meeting ended."},note:{hint:"The thousands of litres that arrived at night, then the time of the report."}};
 e.spots=[
  {id:"s1",x:110,y:90,label:"Zanella Winery",title:"Zanella Winery",sub:"Valpolicella · ★ 4.6",body:"The vehicle gate at the back only opens with a badge. At night, no guard."},
  {id:"s2",x:150,y:140,label:"Home",title:"Guido's home",sub:"",body:"Five minutes from the winery."},
  {id:"s3",x:130,y:120,label:"Pro Loco",title:"Pro Loco headquarters",sub:"",body:"Thursday meeting from 20:30 to 23:15. Fourteen members, signed minutes."}];
 LIB.hints(e,["The winery records who comes in.","Who was already inside?","…and when did he leave?","Who found him, and when had he left?","The brother has an alibi with fourteen witnesses.","The importer was far away.","The German clients were complaining about something.","The lab replied, but the email is locked.","The vehicle gate opens at night.","The delivery note is hidden.","Recovered messages: a justification.","Guido wrote what he wanted to do.","Who was in the winery with him, and who risked everything?"]);
});
})();
