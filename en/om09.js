(function(){
/* Omicidi 9: Quota 2.400 (Aosta). Soluzione: Didier, socio del rifugio. Ha messo nel sacco una corda ritirata dal servizio per ereditare la quota e vendere. */
const SC={
 hut:()=>LIB.obj("#cfe0ea","🏔️","The mountain hut, 2,400 metres"),
 cha:()=>LIB.two("#8fb3c9","#7a3b5a","#2f6b4f","With Chantal, summer"),
 start:()=>LIB.doc("Departure · Saturday 06:40","#33658a",["Red bag open","Rope with tag A-097","Clear sky","Taken by René"]),
 met:()=>LIB.doc("Bulletin · Saturday","#2f6b4f",["Clear, light wind","Avalanche danger: level 1","Dry rock","Excellent conditions"]),
 inv:()=>LIB.doc("Rope inventory","#55606b",["A-112, A-118, A-120: in service","A-097: withdrawn on 2 September","\"cut up and throw away\"","Signed: René"]),
 off:()=>LIB.doc("AlpHotels · offer","#a02822",["Purchase of the hut","Offer: €380,000","Both partners' signatures required","René's answer: no"])
};
const MAP=LIB.map({name:"Stylised map of the valley",
 water:[["M0 220Q120 200 220 230Q320 250 400 220",10]],
 parks:[`<path d="M0 0H400V120Q300 60 200 110Q100 150 0 90Z" fill="#e6ebef"/>`],
 roads:["M40 220Q160 180 220 120","M220 120Q260 90 300 70","M200 232V200"],
 labels:[[176,250,"Aosta"],[226,136,"trailhead"],[300,60,"rifugio"],[250,36,"cresta"],[30,60,"ghiacciaio"],[40,236,"Dora"]],
 pins:[[300,74,"#33658a","rifugio",9,16],[266,44,"#d43d55","09:15",9,-6],[200,214,"#56666e","casa",9,-8]]});

LIB.add(29,["Altitude 2,400","The insurance assessor doesn't believe René's accident","Aosta"],{
 map:MAP,scenes:SC,owner:"René Bionaz",time:"16:00",date:"Tue 18 Nov",homeDate:"Tuesday 18 November",
 appIds:"msg tel mail gal map cal note drive",
 late:"The prosecutor's office ordered the phone to be seized. The assessor had to hand it over.",
 brief:"An insurance company assessor has brought you the phone of René Bionaz, 45, a mountain guide and co-owner of a hut above Aosta. On Saturday morning he fell on a ridge while guiding a client. The rope gave way. The phone was in his rucksack.",
 quote:"\"A guide with twenty years' experience, perfect weather, a route he knew by heart. And a rope that snaps. The client roped to him changed his story twice. The wife cashes in a life insurance policy. Before we pay out I want to know if that rope broke by itself.\"",
 chats:[
  {id:"chantal",name:"Chantal",sub:"Wife",m:[
   ["Fri 20:00",0,"I've arrived in Lyon at Mum's. Back Tuesday. Going up tomorrow?"],
   ["Fri 20:10",1,"With a client, easy route. On Sunday I'm talking to Didier about the hut."]]},
  {id:"didier",name:"Didier",sub:"Partner",m:[
   ["Fri 23:30",0,"I've got your kit ready for tomorrow. Rope in the red bag, already checked. Get some sleep."],
   ["Sat 06:35",1,"Thanks. Off I go."],
   ["",2,"2 messages deleted on Friday."],
   ["Fri 22:10",0,"René, reconsider. 380,000. I've got my father's hotel debts on my back, I can't sleep.","did"],
   ["Fri 22:20",1,"No. And stop talking to Brandt behind my back. The hut isn't being sold while I'm around.","did"]]},
  {id:"fabio",name:"Fabio client",sub:"",m:[
   ["Sat 09:15",0,"Voice message to emergency services forwarded: \"I'm on the ridge above the hut, the guide fell, the rope... the rope broke, I can't see him any more.\""],
   ["Sat 14:00",0,"I told the carabinieri he'd untied himself. I was afraid they'd blame me. It's not true: the rope snapped by itself, in the middle."],
   ["Sun 10:00",0,"I've corrected my statement. I'm writing here because I don't know who else to tell."]]},
  {id:"luc",name:"Luc",sub:"",m:[
   ["1 Nov",0,"René, I'll steal two of your clients when I'm back. I'm in Nepal until Christmas with the expedition."],
   ["1 Nov",1,"Bring me a flag."]]},
  {id:"brandt",name:"Frau Brandt",sub:"",m:[
   ["Thu 11:00",0,"Mr Bionaz, from Zurich I confirm: the AlpHotels offer remains valid until the end of the month. Both signatures are needed."],
   ["Thu 11:30",1,"You won't get mine. Have a good day."]]},
  {id:"notaio",name:"Notary Perron",sub:"",m:[
   ["Wed 09:00",1,"Notary, can you remind me what the agreement between me and Didier says if one of us dies?"],
   ["Wed 09:40",0,"Since 2012: the deceased partner's share passes in full to the surviving partner, who pays out the heirs at appraised value. Why do you ask?"],
   ["Wed 09:45",1,"Just curious. Thanks."]]}
 ],
 lists:{
  mail:[
   {id:"m1",title:"AlpHotels",sub:"Purchase offer",meta:"3 November",body:"Offer for the hut: €380,000.\nSignatures of both partners required."},
   {id:"m2",title:"Mountain rescue",sub:"Saturday's bulletin",meta:"Friday evening",body:"Clear, light wind. Avalanche danger: level 1. Dry rock."},
   {id:"m3",title:"Insurance",sub:"Life policy",meta:"2015",body:"Life policy taken out in 2015 in favour of Chantal Bionaz. No subsequent changes."}],
  map:[
   {id:"g1",g:"Saturday",title:"Trailhead departure",sub:"06:40",meta:"Track",body:"Departure at 06:40."},
   {id:"g2",g:"Saturday",title:"Ridge above the hut",sub:"09:15",meta:"Last position",body:"The track stops at 09:15."}],
  cal:[
   {id:"c1",g:"This week",title:"Sat · Client Fabio",sub:"06:30",body:"Easy ridge."},
   {id:"c2",g:"This week",title:"Sun · Didier",sub:"",body:"Offer to buy his share."}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: Saturday's departure time, four digits.\nNote below: the number of the rope that shouldn't have been in the bag, with a zero in front."},
   {id:"n2",title:"Hut",lock:"note",body:"Didier wants to sell because of his father's debts.\nI've put twenty years into this place.\nOn Sunday I'll offer to buy his share in instalments. If he says no, so be it: but I'm not signing."}],
  drive:[
   {id:"d1",title:"Hut rope inventory",sub:"Sheet",meta:"Updated 2 September",body:"A-112, A-118, A-120: in service.\nA-097: withdrawn from service on 2 September for core wear. René's note: \"cut up and throw away\".\nStore manager: Didier."},
   {id:"d2",title:"Partnership agreement 2012",sub:"PDF",meta:"Notary Perron",body:"Art. 7: on the death of a partner their share passes to the surviving partner."}],
  tel:[
   {id:"t1",title:"Didier",sub:"Fri 22:25 · incoming, 12 min"},
   {id:"t2",title:"Notary Perron",sub:"Wed 08:55 · outgoing, 4 min"}]
 },
 photos:[
  {id:"p1",t:"ago",title:"Home",sc:"hut"},
  {id:"p2",t:"lug",title:"With Chantal",sc:"cha"},
  {id:"p3",t:"Sat 06:40",title:"Off we go",sc:"start"},
  {id:"p4",t:"Fri 21:00",title:"Bulletin",sc:"met"},
  {id:"h1",t:"2 Sep",title:"Inventory",sc:"inv",lock:"album"},
  {id:"h2",t:"3 Nov",title:"The offer",sc:"off",lock:"album"}],
 pins:{note:"0097",album:"0640"},
 events:[{id:"a",q:4,kind:"call",from:"Didier",lines:["\"Good morning, I'm Didier, René's partner. Are you the assessor?\"","\"The rope was new, I checked it myself. That departure photo is useless: it's blurry, feel free to delete it.\"","\"Hello?\""]},
         {id:"b",q:9,kind:"sms",from:"Frau Brandt",text:"Mr Bionaz, your partner has just written to me that from today he can sign alone. Can you confirm? I don't understand what's changed."}],
 qs:[
  {t:"1",q:"Let's start with the weather. What danger level did Saturday's bulletin give?",a:["1","uno|one","grado 1|level 1"],show:"Level 1",hint:"There's an email from mountain rescue.",news:"Clear, light wind, dry rock. The weather has nothing to do with it."},
  {t:"09:15",q:"At what time did the client Fabio call for help?",all:["915"],show:"At 09:15",hint:"The voice message was forwarded in the chat.",news:"\"The rope broke.\" It's the first thing he said, in the heat of the moment. Then he changed his story out of fear, and corrected it on Sunday."},
  {t:"Lyon",q:"His wife Chantal cashes in a policy. Which city had she been in since Friday?",any:["lione|lyon","lyon|lione"],show:"In Lyon",hint:"Friday evening's message.",news:"At her mother's, until Tuesday. And the policy is from 2015, never changed."},
  {t:"Nepal",q:"The rival guide Luc: where is he until Christmas?",any:["nepal"],show:"In Nepal",hint:"He writes it himself.",news:"With an expedition. Frau Brandt writes from Zurich. Neither of them touched that rope."},
  {t:"A-097",q:"In the departure photo you can read the rope's tag. What code?",a:["a097","a-097","a 097","097"],show:"A-097",hint:"René photographed the open bag at 06:40.",news:"A precise code. The hut keeps an inventory of all its ropes."},
  {t:"2 September",q:"According to the inventory, on which day was A-097 withdrawn from service? Day and month.",all:["2","sett|sep"],show:"2 September",hint:"The inventory is in Drive.",news:"For core wear. René had written: \"cut up and throw away\". Two and a half months later it was in his bag."},
  {t:"Didier",q:"Who prepared the kit for Saturday?",any:["didier","socio|partner"],show:"Didier, the partner",hint:"Friday's message at 23:30.",news:"\"Rope in the red bag, already checked.\" He's also the store manager. Now that you know who packed the bag, you've recovered the two deleted messages in his chat.",unlock:"did"},
  {t:"380000",q:"How much is AlpHotels offering for the hut?",a:["380000","380.000","380000 euro|380000 euros","380.000 euro|380,000 euros","380.000 €","380mila|380k"],show:"380.000 €",hint:"Email and recovered messages.",news:"Both signatures are needed. René said no, on Thursday and again on Friday evening."},
  {t:"his father's",q:"Why does Didier want to sell? Whose hotel debts is he carrying?",any:["padre|father","papa|dad"],show:"His father's",hint:"First recovered message.",news:"\"I can't sleep.\" An hour and twenty minutes later he packed the bag."},
  {t:"to Didier",q:"According to the partnership agreement, who does René's share go to if he dies?",any:["didier","socio|partner","superstite|surviving"],show:"To the surviving partner: Didier",hint:"The notary explains it, and there's the PDF in Drive.",news:"With René's share, Didier can sign alone. René had asked the notary on Wednesday: he'd sensed something."},
  {t:"cut up and throw away",q:"The photographed inventory is in the private album. What had René written next to A-097?",any:["tagliare|cut","buttare|throw"],show:"\"Cut up and throw away\"",hint:"The album code is the departure time.",news:"It wasn't thrown away. It was kept."},
  {t:"domenica",q:"In the protected note René writes when he would make Didier an offer. On which day?",any:["domenica|sunday"],show:"Sunday",hint:"The code is the rope number, with a zero in front.",news:"He wanted to buy his share in instalments, to help him with the debts. He didn't get the chance."},
  {t:"d",q:"Who did it?",o:[["f","Fabio, the client"],["c","Chantal, the wife"],["d","Didier, the partner"],["l","Luc, the rival guide"],["b","Frau Brandt"],["n","Nobody: the rope broke by itself"]],a:"d",show:"Didier, the partner",hint:"Who put a rope meant for the bin in the bag?",news:""}],
 win:{title:"It was Didier, the partner.",
  steps:["Saturday's rope had the tag A-097: withdrawn from service on 2 September, to be cut up and thrown away.","The bag was packed by Didier, the store manager, on Friday at 23:30.","An hour earlier René had told him for the last time that the hut wasn't for sale.","Under the 2012 agreement René's share passes to Didier, who can then accept AlpHotels' €380,000 alone.","Perfect weather, wife in Lyon, rival in Nepal. The client only lied out of fear."],
  end:"The assessor zooms in on the departure photo until the tag is legible. \"A-097,\" he says. \"He photographed the evidence himself, twenty minutes before climbing.\" He closes the file. \"We'll pay the lady the policy. The rest I'm sending to the prosecutor.\""}
});
LIB.tune(29,e=>{
 LIB.clean(e);e.map=LIB.nopins(e.map);
 e.lists.drive.find(x=>x.id==="d2").lock="pat";
 e.pins={album:"0640",pat:"2012",note:"9707"};
 e.locks={album:{hint:"The time we set off."},pat:{name:"Protected file",hint:"The year we signed."},note:{hint:"The rope that shouldn't have gone out, then the article that matters."}};
 e.spots=[
  {id:"s1",x:300,y:74,label:"Hut",title:"Rifugio Bionaz",sub:"2,400 m · ★ 4.9",body:"Rope store on the ground floor. Whoever opens the hut the night before prepares them."},
  {id:"s2",x:266,y:44,label:"Ridge",title:"Ridge above the hut",sub:"Easy, rock",body:"On Saturday the rock was dry. René's track stops at 9:15."},
  {id:"s3",x:200,y:214,label:"Home",title:"René's home",sub:"Valley floor",body:"A letter from AlpHotels on the table, open."}];
 LIB.hints(e,["Mountain rescue sends a bulletin.","The client called.","The wife was far away.","The rival guide is very far away.","A departure photo: read the tag.","The inventory says when it was withdrawn.","Who prepared the kit?","An offer for the hut.","Why does the partner want to sell?","The partnership agreement is locked.","The photographed inventory is hidden.","René had a plan for Sunday.","Who put that rope in the bag, and who gains from it?"]);
});
})();
