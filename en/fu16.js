(function(){
/* Furti 16: Il trattore (Cuneo). Soluzione: il rivenditore Aimar.
   Cinque furti, tutti a clienti di Aimar Macchine, tutti con il GPS disturbato a pochi metri dalla cascina. In officina Aimar fattura ricambi per il telaio del trattore rubato a Beppe l'anno prima. Il camion visto dalla telecamera del caseificio ha il logo coperto male. Falsa pista: il vicino Giraudo. */
const SC={
 tra:()=>LIB.obj("#b7c48a","🚜","The new tractor, on lease"),
 gps:()=>LIB.doc("Tracker · last signal","#33658a",["Sun 2:40, Bruno farm","\"signal interference\"","15 metres from the barn","then nothing"]),
 lis:()=>LIB.doc("Consortium · thefts this year","#55606b",["5 tractors stolen","all bought from Aimar Macchine","all with \"signal interference\"","all with leases still running"]),
 fat:()=>LIB.doc("Parts invoice · Aimar Macchine","#a02822",["Chassis no. 7741","cab and hydraulic pump","issued in October","(the tractor stolen from Beppe in 2024)"]),
 cam:()=>LIB.doc("Valle dairy camera · 2:52","#2f6b4f",["Truck with low-loader trailer","logo on the side covered by a tarp","you can read \"...MAR MACCH...\"","heading towards Saluzzo"]),
 gir:()=>LIB.two("#b7c48a","#55606b","#7a3b5a","Giraudo and his wife in Liguria, Sunday")
};
const MAP=LIB.city("Cuneo",[[40,52,"Cuneo"],[132,132,"Bruno farm"],[276,132,"Valle dairy"],[40,232,"Saluzzo"],[300,40,"Mountains"],[200,200,"Main road"]],
 [[150,140,"#d43d55","cascina",9,-10],[280,150,"#33658a","caseificio",9,-8],[60,226,"#2f6b4f","Aimar Macchine",9,-8]],[["M0 100Q200 80 400 120",8]]);

LIB.add(56,["The tractor","The consortium wants to know who's taking the valley's tractors","Cuneo"],{
 map:MAP,scenes:SC,owner:"Beppe Bruno",time:"14:00",date:"Tue 18 Nov",homeDate:"Tuesday 18 November",
 appIds:"msg tel mail gal map cal note",
 late:"Beppe has to go and do the milking. He's taking his phone back.",
 brief:"On Sunday night Beppe Bruno, 46, a farmer in the province of Cuneo, had his second tractor in a year stolen. It's the fifth theft in the valley. The farmers' consortium has passed you Beppe's phone; he has filed six police reports in his life and none of them did any good.",
 quote:"\"The first tractor was stolen last year, the second on Sunday. I've been in a boundary dispute with my neighbour Giraudo for three years, and he knows where I keep the keys. But two tractors? You need a truck, you need people who know what they're doing. Find out who it is.\"",
 chats:[
  {id:"gir",name:"Giraudo",sub:"Neighbour",m:[
   ["Sun",0,"Bruno, I heard about the tractor. We've argued about the boundary, but not this kind of thing. On Sunday I was in Liguria at my daughter's, with my wife. I'll send you the photo."]]},
  {id:"aim",name:"Aimar Macchine",sub:"Dealer",m:[
   ["Mar 2024",0,"Beppe, I'll give you the new tractor on an easy lease. And I'll even fit the tracker, so you can sleep easy."],
   ["Mon",0,"Beppe, what bad luck. If you like I'll find you a good used one, I'll give you a friend's price."]]},
  {id:"con",name:"Farmers' consortium",sub:"",m:[
   ["Mon",0,"Beppe, we're at five thefts. All tractors bought from Aimar, all with signal interference. I'm forwarding you the list."]]},
  {id:"cas",name:"Valle dairy",sub:"Marisa",m:[
   ["Mon",0,"Beppe, our camera on the road caught a truck at 2:52 on Sunday. Logo covered by a tarp, but you can read part of it. I'll send you the photo."]]},
  {id:"mec",name:"Tonino",sub:"Retired mechanic",m:[
   ["",2,"1 message deleted."],
   ["Tue 9:00",0,"Beppe, my nephew works in the Aimar stores. He saw a parts invoice for chassis 7741. Isn't that your old tractor, the one stolen last year? They're rebuilding it with a different cab.","mec"]]}
 ],
 lists:{
  mail:[
   {id:"m1",title:"Agricultural leasing",sub:"Contract",meta:"2024",body:"Tractor bought from Aimar Macchine. Lease in 48 instalments. Chassis: 9120."},
   {id:"m2",title:"Carabinieri",sub:"Report 2024",meta:"2024",body:"Tractor theft, chassis no. 7741, bought from Aimar Macchine in 2021."}],
  map:[
   {id:"g1",g:"Places",title:"Valle dairy",sub:"On the main road",body:"Three kilometres from the farm, towards Saluzzo."},
   {id:"g2",g:"Places",title:"Aimar Macchine",sub:"Saluzzo",body:""}],
  cal:[
   {id:"c1",g:"Sunday",title:"Dinner at the cousins'",sub:"20:00",body:"Home at one."}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the time the signal was lost, four digits with the zero in front.\nNote below: the chassis number of the tractor stolen in 2024."},
   {id:"n2",title:"For the consortium",lock:"note",body:"Aimar sells us the tractor, fits the tracker himself and knows where it is.\nWhen the lease is halfway through, the tractor disappears. He strips it and sells it on.\nMy old 7741 is in his workshop with a new cab.\nGiraudo was in Liguria on Sunday."}],
  tel:[
   {id:"t1",title:"Valle dairy",sub:"Mon · incoming, 4 min"}]
 },
 photos:[
  {id:"p1",t:"2024",title:"The tractor",sc:"tra"},
  {id:"p2",t:"Mon",title:"List",sc:"lis"},
  {id:"p3",t:"Sun",title:"From Giraudo",sc:"gir"},
  {id:"p4",t:"Mon",title:"Dairy",sc:"cam"},
  {id:"h1",t:"Sun",title:"Signal",sc:"gps",lock:"album"},
  {id:"h2",t:"Tue",title:"Invoice",sc:"fat",lock:"album"}],
 pins:{note:"7741",album:"0240"},
 events:[{id:"a",q:3,kind:"call",from:"Aimar Macchine",lines:["\"Beppe? Ah, it's not him.\"","\"Tell him I've got a used tractor that's perfect for him. Friend's price, eh.\"","\"And tell him not to waste time with the carabinieri, they never find anything anyway.\""]},
         {id:"b",q:7,kind:"sms",from:"Marisa, dairy",text:"Beppe, I've rewatched the video: the truck also went by in August, the night of the theft at the Ghigos'. Same tarp, same trailer."}],
 qs:[
  {t:"Liguria",q:"Where was the neighbour Giraudo on Sunday night?",any:["liguri","figlia|daughter"],show:"In Liguria, at his daughter's",hint:"Chat with Giraudo.",news:"The false trail falls away."},
  {t:"5",q:"How many tractors have been stolen in the valley this year?",a:["5","cinque|five"],show:"Five",hint:"Consortium chat and Gallery.",news:"All bought from the same dealer."},
  {t:"Aimar",q:"From which dealer?",any:["aimar"],show:"Aimar Macchine",hint:"Consortium list.",news:"Who also fits the tracker."},
  {t:"2:40",q:"At what time was the signal from Beppe's tractor lost?",all:["240"],show:"At 2:40",hint:"Gallery or list: all with \"signal interference\". The album code is this time.",news:"15 metres from the barn. Someone knew where the tracker was."},
  {t:"2:52",q:"At what time did the dairy camera catch the truck?",all:["252"],show:"At 2:52",hint:"Chat with the dairy.",news:"Twelve minutes later."},
  {t:"MAR MACCH",q:"What can you read under the truck's tarp?",any:["marmacch","macch"],show:"\"...MAR MACCH...\"",hint:"Dairy photo.",news:"AIMAR MACCHINE. Now you've recovered Tonino's message.",unlock:"mec"},
  {t:"7741",q:"The chassis on the Aimar parts invoice: what number?",a:["7741"],show:"7741",hint:"Tonino's message.",news:"The tractor stolen from Beppe in 2024."},
  {t:"Saluzzo",q:"Which direction was the truck heading?",any:["saluzz"],show:"Towards Saluzzo",hint:"Dairy photo and Maps.",news:"Where Aimar Macchine is based."},
  {t:"leasing",q:"In the protected note: when do the tractors disappear, according to Beppe?",any:["leasing|lease","meta|half","rate|instalment"],show:"Halfway through the lease",hint:"The code: the 2024 chassis.",news:"Aimar sells them, makes them disappear and sells them again."},
  {t:"a",q:"Who's taking the tractors?",o:[["g","Giraudo, the neighbour"],["a","Aimar, the dealer"],["c","The dairy"],["b","Beppe, for the insurance"],["t","Tonino"]],a:"a",show:"Aimar",hint:"Who sells, who knows where the tracker is, whose is the truck?",news:""}],
 win:{title:"The tractors are being taken by Aimar, the dealer.",
  steps:["Five thefts in the valley, all tractors sold by Aimar and all with signal interference.","Aimar fits the tracker. Beppe's went dead at 2:40, 15 metres from the barn.","At 2:52 a truck with the lettering \"...MAR MACCH...\" badly covered goes past the dairy, towards Saluzzo.","In Aimar's workshop chassis 7741 is being rebuilt, the tractor stolen from Beppe in 2024.","Giraudo was in Liguria."],
  end:"The carabinieri raid Aimar Macchine with the consortium. In the shed at the back they find three stripped tractors, one of them Beppe's. Giraudo comes by the farm with a bottle of wine: \"About the boundary, shall we split it half and half?\" Beppe thinks about it, then opens the bottle."}
});
LIB.tune(56,e=>{
 LIB.drop(e,"note","n1");e.map=LIB.nopins(e.map);
 const m1=e.lists.mail.find(x=>x.id==="m1");m1.lock="lea";
 m1.body="Tractor bought from Aimar Macchine. Lease in 48 instalments: no. 24 paid in October, we're halfway.\nClause 9: in case of theft, the remaining balance is paid by the insurer directly to the dealer, Aimar Macchine.";
 e.pins={album:"0240",lea:"9120",note:"2452"};
 e.locks={album:{hint:"When the tractor stopped saying where it was."},lea:{name:"Protected mail",hint:"The chassis number of the tractor I had now."},note:{hint:"How far along I was with the instalments, then the minutes of the truck."}};
 e.spots=[
  {id:"s1",x:150,y:140,label:"Bruno farm",title:"Bruno farm",sub:"Farm",body:"Barn fifteen metres from the road. The tractor stolen on Sunday had chassis 9120."},
  {id:"s2",x:280,y:150,label:"Valle dairy",title:"Valle dairy",sub:"Cheeses · ★ 4.9",body:"Camera on the main road, on all night.\nReview: \"Delicious toma, and Marisa sees everything that goes past.\""},
  {id:"s3",x:60,y:226,label:"Aimar Macchine",title:"Aimar Macchine",sub:"New and used tractors · ★ 4.0",body:"Review: \"They fit the tracker for you and do the lease. Full service, almost too much.\""}];
 e.qs.splice(e.qs.length-1,0,{t:"Aimar Macchine",q:"According to the lease contract, who collects the insurance if the tractor is stolen?",any:["aimar","rivendit|dealer"],show:"The dealer, Aimar Macchine",hint:"",news:"Aimar gets paid twice: by the insurer, and by reselling the stripped tractor."});
 LIB.hints(e,["The neighbour defended himself with a photo.","The consortium keeps count.","What do those tractors have in common?","The last time the tractor made itself heard.","A camera on the road, a few minutes later.","The tarp doesn't cover everything.","An old mechanic has a nephew who talks.","Where does that road lead?","Beppe wrote to the consortium.","The contract has a clause, locked with the current chassis.","Who sells, who knows about the tracker, who collects?"]);
});
})();
