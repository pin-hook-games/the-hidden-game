(function(){
/* Furti 1: Il quadro della Galleria Vento (Milano). Soluzione: Bruno Galli, il tecnico luci ingaggiato per la serata.
   Il quadro doveva restare coperto da una tenda fino allo svelamento delle 22. Alle 17:05 Bruno chiede a Sofia di lasciargli la sala per tarare le luci al buio;
   alle 17:22 Sofia, dal bar di fronte, fotografa il suo furgone che carica la cassa 7 «imballi vuoti». Biglietto sulla consolle: «M.K. 45, ritiro dopo le 22, Lambrate».
   False piste: il corriere (ripartito alle 15:10) e Sofia stessa (prestito negato, fuori dalla sala nel momento chiave).
   Codici: cartella «Evento» = casse consegnate (06) + cassa da non aprire (07) = 0607; album = ora in cui Sofia lascia la sala = 1705; nota = 45 (biglietto, album) + 12 (civico della ditta, cartella) = 4512. */
const SC={
 mar:()=>LIB.obj("#9cc7d6","🖼️","\"Marea\", hung at 16:40"),
 ten:()=>LIB.obj("#2a2230","🎭","The black curtain closed, 16:45"),
 bol:()=>LIB.doc("Courier delivery note","#55606b",["Delivery 6 crates","Arrived 14:30","Left 15:10","Signed: S. Rinaldi"]),
 fur:()=>LIB.doc("Photo from the café · 17:22","#a02822",["White van double-parked","\"GALLI LIGHT\" sticker","loading crate no. 7","label: EMPTY PACKAGING"]),
 sal:()=>LIB.group(5,"Opening night, 19:30: the curtain is still closed","#33658a"),
 big:()=>LIB.doc("Note on the lighting desk","#2f6b4f",["M.K. · 45","pick-up after 10 PM","Lambrate","(written in pencil)"]),
 vuo:()=>LIB.obj("#e9e4da","⬜","10 PM: the curtain opens on a bare wall")
};
const MAP=LIB.city("Milano",[[40,52,"Brera"],[132,132,"Navigli"],[276,132,"Porta Romana"],[40,232,"Tortona"],[300,40,"Lambrate"],[200,200,"Darsena"]],
 []);

LIB.add(41,["The Galleria Vento painting","Ottone Vento wants to know who took \"Marea\" before the unveiling","Milano"],{
 map:MAP,scenes:SC,owner:"Sofia Rinaldi",time:"22:40",date:"Thu 13 Nov",homeDate:"Thursday 13 November",
 appIds:"msg tel mail gal map cal note drive",
 late:"Sofia came back to the gallery to ask about her phone. Ottone had to give it back to her.",
 brief:"At 10 PM, at the opening night of the Galleria Vento in Milano, the gallery owner Ottone Vento drew back the curtain covering the evening's painting, \"Marea\". Behind it was a bare wall. Under a bench he found the phone of his installer, Sofia Rinaldi, who has gone out to look for a taxi. He passed it to you straight away.",
 quote:"\"Sofia hung the painting and closed the curtain. Then for half an hour she was nowhere to be seen, and last month the bank turned down her loan. I don't want to think about it. There's also the afternoon courier, who I didn't like. Tell me who did it before the insurers arrive.\"",
 locks:{
  album:{hint:"The minute I was asked to leave the room."},
  ev:{name:"\"Event\" folder",hint:"How many arrived today, and the one nobody was supposed to open."},
  note:{hint:"A number written in pencil, then a house number."}},
 chats:[
  {id:"ott",name:"Ottone",sub:"Gallery",m:[
   ["13:00",0,"Sofia, \"Marea\" on the big wall. Curtain closed until 10 PM: the unveiling is the moment of the evening."],
   ["16:41",1,"Hung. I'll send you the photo."],
   ["16:46",1,"Curtain closed. Nobody sees it until 10 PM."],
   ["17:24",1,"The lighting van is blocking the driveway, the neighbours are calling me. I'll send you the photo."],
   ["22:05",0,"Sofia. The wall is bare. Where are you?"]]},
  {id:"bru",name:"Bruno · lighting",sub:"Technician for the evening",m:[
   ["17:05",0,"Sofia, can you leave me the room for twenty minutes? I need to calibrate the lights in the dark, with you inside I get the shadows wrong. I'll close the door."],
   ["17:06",1,"Okay, I'm at the café opposite."],
   ["17:26",0,"Done, you can come back in. Lights perfect. Don't open the curtain before 10, eh: the whole effect is in that moment."]]},
  {id:"cor",name:"Lampo Courier",sub:"",m:[
   ["14:30",0,"We're outside with 6 crates."],
   ["15:10",0,"Delivered and signed. Heading back to Bergamo, have a good opening."]]},
  {id:"sis",name:"Marta",sub:"Sister",m:[
   ["Wed",0,"Sofi, did the bank say no for the studio?"],
   ["Wed",1,"No. But that's fine, I've been offered a job at a gallery in Torino. I start in January."]]}
 ],
 lists:{
  mail:[
   {id:"m1",title:"Ottone Vento",sub:"Running order",meta:"Wednesday",body:"14:30 crates arrive.\n16:30 \"Marea\" on the wall, curtain closed.\n17:00 lighting: external technician, Galli Light.\n19:30 doors open.\n22:00 unveiling."},
   {id:"m2",title:"Bank",sub:"Loan application outcome",meta:"Monday",body:"Dear Ms Rinaldi, your application for €40,000 to open a studio has not been approved."}],
  drive:[
   {id:"d1",g:"Shared",title:"Event 13 November",sub:"Contracts and suppliers",lock:"ev",body:"Lighting: Galli Light, Bruno Galli, Via Rombon 12, Lambrate.\nReferences provided: \"M. Keller, collector, Zurich\"."},
   {id:"d2",g:"My Drive",title:"Torino",sub:"Employment contract",body:"Job from January at a gallery in Torino. Signed Tuesday."}],
  map:[
   {id:"g1",g:"Today's timeline",title:"Galleria Vento",sub:"13:00 - 17:05",body:""},
   {id:"g2",g:"Today's timeline",title:"Bar Solferino",sub:"17:06 - 17:25",body:""},
   {id:"g3",g:"Today's timeline",title:"Galleria Vento",sub:"17:26 - 22:10",body:""}],
  cal:[
   {id:"c1",g:"Today",title:"Opening night",sub:"19:30",body:""},
   {id:"c2",g:"January",title:"First day in Torino",sub:"",body:""}],
  note:[
   {id:"n1",title:"Shopping list",body:"Double-sided tape\nHooks\nCoffee for Ottone"},
   {id:"n2",title:"What I saw",lock:"note",body:"From the café I photographed the lighting van because it was blocking the driveway. I didn't think anything of it.\nThen, at 9 PM, I found that note on the lighting desk: M.K., 45, Lambrate.\nIn the contracts, Bruno's references: a collector from Zurich. His name is Keller.\nI'll tell Ottone as soon as I find my phone."}],
  tel:[
   {id:"t1",title:"Ottone",sub:"today 22:04 · incoming, missed"}]
 },
 spots:[
  {id:"s1",x:180,y:60,title:"Galleria Vento",sub:"Art gallery · open until 11 PM",body:"Entrance on Via Solferino. At the back there's a driveway: crates come and go through there."},
  {id:"s2",x:214,y:76,title:"Bar Solferino",sub:"Café · ★ 4.3",body:"Directly opposite the gallery.\nReview: \"From the window you can see the whole street. Great for waiting for someone.\""},
  {id:"s3",x:70,y:226,title:"Gallery storeroom",sub:"Via Tortona, unit 12",body:"Ottone keeps frames and plinths here. Nobody's been by today."},
  {id:"s4",x:322,y:44,title:"Spedizioni Lambrate",sub:"International shipping · ★ 3.9",u:"rev",body:"Review from tonight: \"At 10:30 PM a van with Galli Light on it blocked the entrance for half an hour: they had to ship a crate to Switzerland. Friendly staff, the technician less so.\""}],
 photos:[
  {id:"p1",t:"16:40",title:"On the wall",sc:"Tue"},
  {id:"p2",t:"16:45",title:"Curtain",sc:"ten"},
  {id:"p3",t:"15:10",title:"Delivery note",sc:"bol"},
  {id:"p4",t:"17:22",title:"From the café",sc:"fur"},
  {id:"p5",t:"22:00",title:"The unveiling",sc:"vuo"},
  {id:"h1",t:"19:30",title:"Opening night",sc:"sal",lock:"album"},
  {id:"h2",t:"21:02",title:"Lighting desk",sc:"big",lock:"album"}],
 pins:{note:"4512",album:"1705",ev:"0607"},
 events:[{id:"a",q:3,kind:"sms",from:"Ottone",text:"Whoever has Sofia's phone: she's outside looking for it. I'll tell her to wait a quarter of an hour."},
         {id:"b",q:8,kind:"call",from:"Swiss number",lines:["\"Bruno? ...Ah. Pardon, who's speaking?\"","\"Wrong number. Excuse me.\"","He hung up. Code +41."]}],
 qs:[
  {t:"16:40",q:"At what time was the painting in place, the last time anyone saw it?",all:["1640"],show:"At 16:40",hint:"Whoever hung it kept a record.",news:"Five minutes later the curtain was closed: until 10 PM nobody could notice anything."},
  {t:"svelamento",q:"What was supposed to happen at 10 PM?",any:["svel|unveil","tend|curtain","scopr|reveal","apri|open"],show:"The unveiling: the curtain was drawn back",hint:"The evening had a running order.",news:"Whoever took it had a five-hour head start."},
  {t:"15:10",q:"What time did the courier leave?",all:["1510"],show:"At 15:10",hint:"Someone signed, and he said goodbye.",news:"Before the painting was hung. It's not him."},
  {t:"bar",q:"Where was Sofia in the afternoon, when she left the room?",any:["bar|café|cafe|bar","solferin|solferino"],show:"At the café opposite, from 17:06 to 17:25",hint:"The phone remembers where it's been.",news:"Out of the room at exactly the moment the painting disappeared. But why had she gone out?"},
  {t:"Bruno",q:"Who asked her to leave the room, and why?",any:["bruno","tecnic|technician","luci|light"],show:"Bruno, the lighting technician: \"calibrate in the dark\"",hint:"Someone wanted the room to himself.",news:"\"I'll close the door.\" Twenty minutes alone with the painting."},
  {t:"empty packaging",q:"What are they loading into the van, in the photo Sofia took from the café?",any:["imball|packaging","vuot|empty","cass|crate"],show:"Crate no. 7, \"empty packaging\"",hint:"A photo taken to complain about the parking.",news:"Sofia sent it to Ottone about the driveway, without thinking."},
  {t:"Galli Light",q:"Whose is the van?",any:["gallilight","galli"],show:"Galli Light's, Bruno's company",hint:"It's written on the side. And it's also in the evening's running order.",news:"Now a place on the map has a new review.",unlock:"rev"},
  {t:"Switzerland",q:"Where was the crate shipped tonight supposed to go?",any:["svizz|switzerland|swiss","zurig|zurich"],show:"To Switzerland",hint:"In this city some people review everything.",news:"At 10:30 PM, while Ottone was looking at the bare wall."},
  {t:"Keller",q:"Who is Bruno really working for? The collector's name.",any:["keller"],show:"M. Keller, a collector from Zurich",hint:"Service providers sometimes leave references. And someone left a note.",news:"M.K. on the lighting desk note. 45 is the thousands."},
  {t:"Torino",q:"The false trail: why does Sofia no longer need the loan money?",any:["torin|torino|turin","lavor|job|work","assunt|hired","galleria|gallery"],show:"She already has a job in Torino from January",hint:"She replied to her sister.",news:"The motive Ottone attributed to her isn't there."},
  {t:"b",q:"Who took \"Marea\"?",o:[["c","The courier"],["s","Sofia Rinaldi, the installer"],["b","Bruno Galli, the lighting technician, for a Swiss collector"],["o","Ottone, for the insurance"],["k","A guest at the opening"]],a:"b",show:"Bruno Galli, the lighting technician",hint:"Who was left alone with the painting, and where did the crate go?",news:""}],
 win:{title:"\"Marea\" was taken by Bruno Galli, the lighting technician.",
  steps:["At 16:40 the painting was hung, at 16:45 covered by the curtain until the 10 PM unveiling. The courier had left at 15:10.","At 17:05 Bruno asked Sofia to leave him the room \"to calibrate the lights in the dark\".","At 17:22 Sofia, from the café opposite, photographed the Galli Light van loading crate 7, \"empty packaging\".","On the lighting desk there was a note: \"M.K. 45, pick-up after 10 PM, Lambrate\". Among Bruno's references is a collector from Zurich, M. Keller.","At 10:30 PM a Galli Light van was shipping a crate to Switzerland. Sofia already has a job in Torino: she no longer needed the loan."],
  end:"Ottone calls the carabinieri with the photo of the van. In Lambrate crate 7 is still on the shipper's pallet, with a label for Zurich. When Sofia comes back in, Ottone gives her back her phone and apologises. She brings him the coffee from the shopping list."}
});
})();
