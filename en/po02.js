(function(){
/* Intrighi 2: La mensa (Monteforte, comune inventato). Soluzione: il dirigente dell'ufficio tecnico, ing. Lupi.
   L'assessora Carla Neri ha firmato un bando con il limite di 15 km; Lupi dopo la firma lo ha cambiato in 3 km, su misura per Ristorazione Valle. */
const SC={
 kid:()=>LIB.group(6,"Rodari school canteen · October","#f0d9a0"),
 fam:()=>LIB.two("#8fb3c9","#7a3b5a","#55606b","With Paolo, old Monteforte"),
 pub:()=>LIB.doc("Published tender · art. 6","#55606b",["Central kitchen","within 3 km of the town hall","On pain of exclusion","Online noticeboard, 13 September"]),
 tra:()=>LIB.two("#b0764a","#1f3a66","#55606b","Giorgio's photo · Trattoria del Ponte"),
 fir:()=>LIB.doc("Signed tender · art. 6","#2f6b4f",["Central kitchen","within 15 km of the town hall","Signed: C. Neri, councillor","12 September, 18:00"]),
 ver:()=>LIB.doc("Tender minutes","#a02822",["Bids received: 5","Excluded under art. 6: 4","Only one admitted:","Ristorazione Valle srl"])
};
const MAP=LIB.prov([[70,56,"#d43d55","municipio",9,-12],[86,70,"#56666e","Ristorazione Valle, 2.8 km",9,14]]);

LIB.add(62,["The canteen","Carla Neri's lawyer wants to know who rigged the tender","Monteforte"],{
 map:MAP,scenes:SC,owner:"Carla Neri",time:"08:40",date:"Mon 17 Nov",homeDate:"Monday 17 November",
 appIds:"msg tel mail gal map cal note drive",
 late:"Carla has been summoned to the prosecutor's office at ten and has taken her phone back. The lawyer has to go with what he has.",
 brief:"The lawyer of Carla Neri, 51, Monteforte's councillor for schools, has brought you her phone. Carla is accused of tailoring the school canteen tender to suit one company. At ten she's being questioned.",
 quote:"\"The tender bears her signature, her brother-in-law works for the company that won, and for the papers that's the end of it. Carla says she signed a different text from the one published. If that's true, there must be something on that phone. Otherwise I'll be defending her badly.\"",
 chats:[
  {id:"lupi",name:"Eng. Lupi",sub:"Technical office",m:[
   ["12 Sep 17:30",0,"Councillor, I'll bring you the canteen tender to sign at 6. It's the agreed version."],
   ["12 Sep 18:05",1,"Signed. Make sure of the 15 km limit, so the companies from the valley can take part too."],
   ["",2,"2 messages deleted on 12 September."],
   ["12 Sep 22:30",0,"Councillor, I'll upload the final version to the noticeboard tonight, don't worry. Small formal corrections.","lup"],
   ["12 Sep 22:41",0,"Done. Goodnight.","lup"]]},
  {id:"tonino",name:"Tonino",sub:"Brother-in-law",m:[
   ["Sun 12:00",0,"Carla, I'm sorry about the papers. I've been in the warehouse since 2019, long before this tender. I'll tell anyone you want."],
   ["Sun 12:10",1,"I know, Tonì. It's not your fault."]]},
  {id:"Thu",name:"Giorgio",sub:"Councillor",m:[
   ["8 Sep",0,"Carla, last night at Trattoria del Ponte there were Lupi and Gino Pace from Ristorazione Valle. Third time in a month. Just letting you know."],
   ["8 Sep",1,"Thanks. It must be a coincidence."],
   ["Sat",0,"Some coincidence."]]},
  {id:"sind",name:"Mayor Ferrara",sub:"",m:[
   ["Sat 09:00",0,"Carla, I believe you, but until you clear this up I'm asking you to step down from the council executive. I never read the tender, I saw it published like everyone else."],
   ["Sat 09:10",1,"I understand. I'll clear it up."]]},
  {id:"pace",name:"Gino Pace",sub:"Ristorazione Valle",m:[
   ["20 Sep",0,"Dear councillor, thank you for your trust in our company. We'll live up to it."],
   ["20 Sep",1,"The trust is the tender's, not mine."]]},
  {id:"mara",name:"Mara",sub:"Secretariat",m:[
   ["12 Sep 18:10",0,"Councillor, the engineer has taken away the signed original. I took a photo of page 6 for you as you asked."],
   ["12 Sep 18:12",1,"Well done Mara. Send it to me."]]}
 ],
 lists:{
  mail:[
   {id:"m1",title:"Online noticeboard",sub:"Canteen tender publication",meta:"13 September",body:"Tender published on 13 September at 00:05.\nUploaded by user: Eng. Lupi, technical office."},
   {id:"m2",title:"Tenders office",sub:"Award minutes",meta:"20 September",body:"Bids received: 5. Excluded for lacking the art. 6 requirement: 4.\nWinner: Ristorazione Valle srl, the only one admitted.\nWinner's central kitchen: 2.8 km from the town hall."}],
  map:[
   {id:"g1",g:"Places",title:"Ristorazione Valle, central kitchen",sub:"2.8 km from the town hall",body:"The only central kitchen in the area within 3 km.\nThe other four companies are between 7 and 14 km away."}],
  cal:[
   {id:"c1",g:"September",title:"12 Sep · Sign canteen tender",sub:"18:00",body:"Lupi in the office."},
   {id:"c2",g:"This week",title:"Mon · Prosecutor's office",sub:"10:00",body:"With the lawyer."}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the km in the tender I signed and in the published tender, side by side, with a zero in front.\nNote below: the time the modified version was uploaded, four digits."},
   {id:"n2",title:"Why 15 km",lock:"note",body:"I wanted 15 km so the cooperatives from the valley could take part too.\nWith 3 km only one kitchen is left: Pace's.\nI didn't check the published text. It's the only fault I have."}],
  drive:[
   {id:"d1",title:"Canteen tender, versions",sub:"2 files",meta:"Technical office",body:"Version 1: signed 12 September 18:00, art. 6 \"within 15 km\".\nVersion 2: modified 12 September 22:40 by Eng. Lupi, art. 6 \"within 3 km\". No new signature."}],
  tel:[
   {id:"t1",title:"Eng. Lupi",sub:"12 Sep · 22:35 · missed"},
   {id:"t2",title:"Lawyer",sub:"Sun 19:00 · incoming, 22 min"}]
 },
 photos:[
  {id:"p1",t:"ott",title:"Canteen",sc:"kid"},
  {id:"p2",t:"lug",title:"With Paolo",sc:"fam"},
  {id:"p3",t:"13 Sep",title:"Published",sc:"pub"},
  {id:"p4",t:"8 Sep",title:"From Giorgio",sc:"tra"},
  {id:"h1",t:"12 Sep 18:11",title:"From Mara",sc:"fir",lock:"album"},
  {id:"h2",t:"20 Sep",title:"Minutes",sc:"ver",lock:"album"}],
 pins:{note:"2240",album:"0153"},
 events:[{id:"a",q:3,kind:"call",from:"Eng. Lupi",lines:["\"Counsel? It's Lupi, from the technical office.\"","\"The office has the tender documents, the ones on the councillor's phone are worthless drafts. Don't take them to the prosecutor, they'll only confuse things.\"","\"Hello?\""]},
         {id:"b",q:9,kind:"sms",from:"Mara",text:"Counsel, in case it helps: I took the photo of page 6 myself on the 12th at 18:11, with my own phone. I still have the original."}],
 qs:[
  {t:"Ristorazione Valle",q:"Which company won the canteen tender?",any:["ristorazione","valle"],show:"Ristorazione Valle",hint:"Award minutes in Mail.",news:"The only one admitted out of five. The owner is Gino Pace."},
  {t:"4",q:"How many companies were excluded?",a:["4","quattro|four","4 aziende|4 companies"],show:"Four",hint:"Same minutes.",news:"All for the same article: number 6."},
  {t:"3 km",q:"What does article 6 of the published tender require? A central kitchen within how many kilometres?",a:["3","3 km","tre|three","tre km|three km","3 chilometri|3 kilometres|3 kilometers","tre chilometri|three kilometres|three kilometers"],show:"Within 3 km of the town hall",hint:"There's a photo of the published tender in Gallery.",news:"Ristorazione Valle's central kitchen is 2.8 km away. The others between 7 and 14."},
  {t:"2019",q:"Carla's brother-in-law works for that company. Since what year?",a:["2019","dal 2019|since 2019"],show:"Since 2019",hint:"He writes it himself.",news:"A warehouse worker, hired six years before the tender. It's the kind of detail the papers like, not evidence."},
  {t:"15 km",q:"On the day of the signing Carla writes to Lupi to make sure of a limit. How many kilometres?",a:["15","15 km","quindici|fifteen","quindici km|fifteen km","15 chilometri|15 kilometres|15 kilometers","quindici chilometri|fifteen kilometres|fifteen kilometers"],show:"15 km",hint:"Chat with Eng. Lupi, 12 September.",news:"\"So the companies from the valley can take part too.\" The tender she signed isn't the one that was published."},
  {t:"Lupi",q:"Who uploaded the tender to the online noticeboard?",any:["lupi"],show:"Eng. Lupi",hint:"Online noticeboard email.",news:"At 00:05 on 13 September, with his login. Now that you know who uploaded it, you've recovered the two deleted messages in the chat with him.",unlock:"lup"},
  {t:"22:40",q:"At what time was the published version modified?",all:["2240"],show:"On 12 September at 22:40",hint:"The two versions are in Drive.",news:"Four hours and forty minutes after the signing, without a new signature. \"Small formal corrections.\""},
  {t:"Gino Pace",q:"Who was Lupi having dinner with at Trattoria del Ponte? First name and surname.",all:["gino","pace"],show:"With Gino Pace, the company's owner",hint:"The councillor Giorgio writes it, and there's his photo.",news:"Three times in a month, before the tender."},
  {t:"Mara",q:"Who photographed page 6 of the signed tender?",any:["mara","segreteri|secretar"],show:"Mara, from the secretariat",hint:"Chat from 12 September at 18:10.",news:"Lupi had taken away the original. Mara kept the proof, at Carla's request."},
  {t:"18:00",q:"That photo is in the private album. At what time was the page signed?",a:["18","18:00","alle 18|at 18","le 18|6 pm","18.00","1800"],show:"At 18:00",hint:"The album code: zero, then the km signed and published side by side.",news:"Carla's signature, \"within 15 km\". She never signed the 3 km version."},
  {t:"one kitchen",q:"In the protected note Carla explains what's left with the 3 km limit. How many kitchens?",a:["1","una|one","una sola|only one","una cucina|one kitchen","una sola cucina|a single kitchen"],show:"Only one: Pace's",hint:"The code is the time of the modification.",news:"\"I didn't check the published text. It's the only fault I have.\""},
  {t:"l",q:"Who rigged the tender?",o:[["c","Carla Neri, the councillor"],["t","Tonino, the brother-in-law"],["l","Eng. Lupi, the senior official"],["s","Mayor Ferrara"],["m","Mara, from the secretariat"],["g","Giorgio, the councillor"]],a:"l",show:"Eng. Lupi",hint:"Who changed the text after it was signed?",news:""}],
 win:{title:"The tender was changed by Eng. Lupi.",
  steps:["On 12 September at 6 PM Carla signed a tender requiring a central kitchen within 15 km.","At 22:40 Lupi changed article 6 to \"within 3 km\", without a new signature, and published it at midnight.","With 3 km only one kitchen was left, Ristorazione Valle's: four competitors excluded.","Lupi was having dinner with the owner Gino Pace, three times in the month before the tender.","Carla's brother-in-law has worked there since 2019, the mayor hadn't read the tender, Mara saved the signed page."],
  end:"The lawyer prints Mara's photo and the Drive version, side by side. \"Fifteen and three,\" he says. \"One number.\" At ten Carla walks into the prosecutor's office with two sheets of paper in her hand. She comes out forty minutes later, and the technical office gets a visit that same afternoon."}
});
LIB.tune(62,e=>{
 LIB.drop(e,"note","n1");e.map=LIB.nopins(e.map);
 e.lists.drive.find(x=>x.id==="d1").lock="ver";
 e.pins={album:"0153",ver:"1309",note:"1840"};
 e.locks={album:{hint:"The kilometres I wanted, then the ones they wrote, with a zero in front."},ver:{name:"Protected folder",hint:"The day and month it went up on the noticeboard."},note:{hint:"The time of my signature, then the minutes of whoever changed everything."}};
 e.spots=[
  {id:"s1",x:70,y:56,label:"Town hall",title:"Monteforte town hall",sub:"Technical office on the ground floor",body:"Eng. Lupi has the credentials to publish on the online noticeboard. The councillor doesn't."},
  {id:"s2",x:100,y:40,label:"Trattoria del Ponte",title:"Trattoria del Ponte",sub:"★ 4,5",body:"Review: \"The council engineer and the owner of Ristorazione Valle, every Thursday, always at the corner table.\""},
  {id:"s3",x:112,y:80,label:"Ristorazione Valle",title:"Ristorazione Valle · central kitchen",sub:"School canteens",body:"The only central kitchen within 3 km of the schools. The valley cooperatives are all between 7 and 14 km away."}];
 LIB.hints(e,["The tenders office announced the result.","Same document: how many were left out?","A photo of a page, the published one.","The brother-in-law defended himself.","On the day of the signing Carla had made a point.","Who has the keys to the online noticeboard?","The versions of the tender are kept, under lock and key.","A councillor saw a dinner.","Someone photographed the signed page.","That photo is hidden.","Carla explained why she'd chosen that limit.","Who changed the text after it was signed?"]);
});
})();
