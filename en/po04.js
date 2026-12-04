(function(){
/* Intrighi 4: I pacchi (Castelnuovo, comune inventato). Soluzione: l'accusa è costruita.
   I volantini nei pacchi li ha infilati Mirko Sala, volontario da quattro giorni e attivista di Alleanza Civica, che ha avvisato la giornalista prima della distribuzione. */
const SC={
 pac:()=>LIB.obj("#e9dfd0","📦","84 parcels ready · Friday 21:30"),
 vol:()=>LIB.group(6,"The Saturday volunteers","#2f6b4f"),
 fly:()=>LIB.doc("The leaflet in the parcels","#33658a",["Vote Gianni Moro","Insieme list","\"Castelnuovo leaves nobody behind\"","Printed at Tipografia Sole"]),
 don:()=>LIB.two("#f0d9a0","#55606b","#231a1e","With Father Mario, patron saint's festival"),
 cena:()=>LIB.group(5,"Alleanza Civica dinner · 7 November","#7a3b5a"),
 reg:()=>LIB.doc("Volunteer register","#55606b",["Registered: 11","Latest: Mirko Sala","Registered Wednesday 12 November","Warehouse keys: Saturday, 6:30"])
};
const MAP=LIB.prov([[320,84,"#d43d55","parish warehouse",-80,-16]]);

LIB.add(64,["The parcels","Father Mario doesn't believe Tonino is buying votes","Castelnuovo"],{
 map:MAP,scenes:SC,owner:"Tonino Greco",time:"16:00",date:"Sun 16 Nov",homeDate:"Sunday 16 November",
 appIds:"msg tel mail gal cal note social",
 late:"Tonino has to go back to the carabinieri station for another statement. Father Mario gives him back his phone.",
 brief:"Father Mario, the parish priest of Castelnuovo, has brought you the phone of Tonino Greco, 60, chairman of the association that distributes food parcels. On Saturday morning, inside the parcels, there were leaflets for a candidate. A journalist was already there taking photos. Now he's accused of buying votes.",
 quote:"\"Tonino is a childhood friend of that candidate, everyone knows it, and that's why they believe it. But I've known Tonino for forty years: for him those parcels are sacred. Tell me how those leaflets got in there. He can't explain it.\"",
 chats:[
  {id:"vol",name:"Parcel volunteers",sub:"Group · 11",m:[
   ["Fri 21:35",1,"[photo] 84 parcels ready and taped shut. Thanks everyone, tomorrow morning at 9 we hand them out."],
   ["Fri 21:50",0,"Mirko: Tomorrow morning I'll open the warehouse at 6:30, so you'll find everything ready. Leave me the keys."],
   ["Fri 21:52",1,"Thanks Mirko, you've only just arrived and you're already helping out."],
   ["Sat 08:55",0,"Rita: Tonino, the tape on the parcels has been cut and resealed. Who opened them?"]]},
  {id:"lisa",name:"Lisa Ferrante",sub:"Journalist",m:[
   ["Sat 09:10",0,"Mr Greco, I'm Lisa Ferrante from Borgoverde Oggi. I photographed the distribution. Would you like to comment on the leaflets?"],
   ["Sat 09:20",1,"I've never seen those leaflets. I swear."],
   ["Sun 10:00",0,"I owe you honesty: on Saturday at 7:10 a volunteer phoned me saying there were leaflets in the parcels. That's why I came. I won't say who it was, but it was a young voice."]]},
  {id:"gianni",name:"Gianni Moro",sub:"Candidate",m:[
   ["Sat 12:00",0,"Tonino, are you mad? I never asked you for anything like that. I had those leaflets printed but I haven't distributed them yet."],
   ["Sat 12:05",1,"It wasn't me, Gianni. You know that."],
   ["Sat 12:20",0,"I know. But someone took a box from my committee on Thursday evening, during the open evening."]]},
  {id:"don",name:"Father Mario",sub:"",m:[
   ["Sat 13:00",0,"Tonino, don't worry. The truth always comes out. Bring me your phone, I know someone."]]},
  {id:"rita",name:"Rita",sub:"Volunteer",m:[
   ["Sat 09:00",0,"Tonino, I arrived at 8:30 and the warehouse was already open. Mirko was there alone, and there were empty boxes from the print shop in the bin."]]},
  {id:"comm",name:"Insieme Committee",sub:"Group",m:[
   ["Thu 22:00",0,"Volunteer: At tonight's open evening a box of 100 leaflets disappeared. Has anyone seen it?"]]}
 ],
 lists:{
  social:[
   {id:"s1",g:"Feed",title:"@alleanzacivica_castelnuovo",sub:"Volunteers' dinner, 7 November",meta:"Post",body:"\"Thanks to our young people!\" In the photo, second from the right, wearing the list's T-shirt: Mirko Sala."},
   {id:"s2",g:"Feed",title:"@borgoverde_oggi",sub:"Parcels and leaflets: the Castelnuovo case",meta:"Sat 11:00",body:"Article with photos of the distribution."},
   {id:"s3",g:"Profiles",title:"@mirko.sala",sub:"Mirko · Castelnuovo",body:"Bio: \"Young people for Alleanza Civica.\""}],
  mail:[
   {id:"m1",title:"Association",sub:"New volunteer registration",meta:"Wednesday 12 November",body:"New volunteer: Mirko Sala.\nIntroduced by: nobody. Volunteered himself after the announcement in church."},
   {id:"m2",title:"Prefecture",sub:"Summons",meta:"sabato",body:"Mr Greco is summoned on Monday to clarify the distribution of 15 November."}],
  cal:[
   {id:"c1",g:"This week",title:"Fri · Parcel preparation",sub:"18:00 - 21:30",body:""},
   {id:"c2",g:"This week",title:"Sat · Distribution",sub:"09:00",body:"84 families."}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the time I photographed the sealed parcels on Friday, four digits.\nNote below: the time Mirko said he'd open the warehouse, four digits."},
   {id:"n2",title:"Gianni",lock:"note",body:"Gianni has been my friend since we were six.\nI've never asked him for anything for the association and he's never asked me for anything.\nWhoever put those leaflets in wanted to hit him, and used me."}],
  tel:[
   {id:"t1",title:"Mirko",sub:"Fri 21:55 · outgoing, 1 min"},
   {id:"t2",title:"Lisa Ferrante",sub:"Sat 09:12 · incoming, 4 min"}]
 },
 photos:[
  {id:"p1",t:"Fri 21:30",title:"Ready",sc:"pac"},
  {id:"p2",t:"ott",title:"Volunteers",sc:"vol"},
  {id:"p3",t:"Sat 09:15",title:"Found in the parcels",sc:"fly"},
  {id:"p4",t:"giu",title:"Father Mario",sc:"don"},
  {id:"h1",t:"Sat 15:00",title:"Saved from Snap",sc:"cena",lock:"album"},
  {id:"h2",t:"Wed",title:"Register",sc:"reg",lock:"album"}],
 pins:{note:"0630",album:"2130"},
 events:[{id:"a",q:3,kind:"call",from:"Mirko",lines:["\"Father Mario? It's Mirko, the new volunteer.\"","\"I wanted to say that on Saturday at dawn I saw Tonino putting something in the parcels. I didn't want to say it, but it's only right.\"","\"Hello?\""]},
         {id:"b",q:8,kind:"sms",from:"Gianni Moro",text:"Tonino, the committee volunteer found out who was there on Thursday at the open evening: among the guests there was a young man from Alleanza Civica. I don't know his name."}],
 qs:[
  {t:"84",q:"How many parcels were prepared for Saturday?",a:["84","ottantaquattro|eighty-four","84 pacchi|84 parcels"],show:"84",hint:"Tonino writes it in the group.",news:"One per family, taped shut on Friday evening."},
  {t:"21:30",q:"At what time did Tonino photograph the sealed parcels?",all:["2130"],show:"Friday at 21:30",hint:"Gallery.",news:"There's no leaflet in sight in the photo. The parcels were taped shut."},
  {t:"tagliati",q:"What did the volunteer Rita notice on Saturday morning, about the tape?",any:["tagliat|cut","aperti|opened","richius|reseal"],show:"That it had been cut and resealed",hint:"Volunteers' group, Saturday 08:55.",news:"Someone opened the parcels between Friday evening and Saturday morning."},
  {t:"Mirko",q:"Who had the warehouse keys that night?",any:["mirko","sala"],show:"Mirko, the new volunteer",hint:"He'd offered to open up.",news:"Rita found him alone, with empty boxes from the print shop in the bin."},
  {t:"06:30",q:"At what time had he said he'd open up?",a:["6:30","06:30","alle 6:30|at 6:30","alle 06:30|at 06:30","6.30","0630","630","le 6 e mezza|half past 6","le sei e mezza|half past six"],show:"At 6:30",hint:"Friday's message at 21:50.",news:"Two and a half hours before the distribution."},
  {t:"Wednesday",q:"On which day did Mirko join the association?",any:["mercoled|wednesday"],show:"Wednesday 12 November",hint:"Association email.",news:"Three days before the distribution, without anyone introducing him."},
  {t:"07:10",q:"At what time was the journalist tipped off about the leaflets?",a:["7:10","07:10","alle 7:10|at 7:10","alle 07:10|at 07:10","7.10","0710","710"],show:"Saturday at 7:10",hint:"She admits it on Sunday.",news:"Almost two hours before a single parcel was opened in front of the families. Whoever called already knew what would be found."},
  {t:"Alleanza Civica",q:"Mirko appears in a photo on Snap. Which list does he belong to?",any:["alleanza|alliance|alleanza","civica|civic|civica"],show:"Alleanza Civica",hint:"Look for his profile and the post about the 7 November dinner.",news:"Gianni Moro's rival list. Wearing the T-shirt, in the front row."},
  {t:"100",q:"On Thursday evening a box of leaflets had disappeared from the Insieme committee. How many leaflets?",a:["100","cento|a hundred","100 volantini|100 leaflets"],show:"100",hint:"Committee group.",news:"During an open evening. Gianni had printed them, but not distributed them."},
  {t:"11",q:"The volunteer register is in the private album. How many members in total?",a:["11","undici|eleven","11 iscritti|11 members"],show:"Eleven",hint:"The album code is the time of the photo of the sealed parcels.",news:"The latest is Mirko, with the warehouse keys for Saturday at 6:30."},
  {t:"six years old",q:"In the protected note Tonino writes how long he's known Gianni. Since what age?",a:["6","sei|six","6 anni|6 years","sei anni|six years","da sei anni|since six","a sei anni|at six","dai sei anni|since age six","dai 6 anni|since age 6|six years old|6 years old|since they were six|since they were 6"],show:"Since they were six",hint:"The code is the time Mirko would have opened the warehouse.",news:"\"Whoever put those leaflets in wanted to hit him, and used me.\""},
  {t:"c",q:"What really happened?",o:[["t","Tonino bought votes for Gianni Moro"],["g","Gianni Moro asked Tonino to put the leaflets in"],["c","The accusation is a set-up: the leaflets were put in by a rival activist"],["r","Rita opened the parcels"]],a:"c",show:"The accusation is a set-up",hint:"Who opened the warehouse, took the leaflets and called the journalist?",news:""}],
 win:{title:"The accusation is a set-up. The leaflets were put in by Mirko Sala.",
  steps:["On Friday at 21:30 the 84 parcels were taped shut, with no leaflets.","Mirko, a member for three days, got the keys so he could open the warehouse at 6:30.","Rita found the tape cut and resealed, and empty print shop boxes in the bin.","At 7:10 a young voice tipped off the journalist. The leaflets came from the box that disappeared from the Insieme committee on Thursday.","Mirko is an Alleanza Civica activist. Tonino and Gianni Moro knew nothing."],
  end:"Father Mario reads the note about the childhood friendship and smiles faintly. \"Six,\" he says. \"I gave them both their first communion.\" On Monday he accompanies Tonino to the prefecture in person, with the 21:30 photo printed out in his pocket."}
});
LIB.tune(64,e=>{
 LIB.drop(e,"note","n1");e.map=LIB.nopins(e.map);
 const m1=e.lists.mail.find(x=>x.id==="m1");m1.lock="vol";m1.body+="\nRegistered Wednesday 12 November.";
 e.pins={album:"2130",vol:"0084",note:"1112"};
 e.locks={album:{hint:"When I closed the last parcel."},vol:{name:"Protected mail",hint:"Saturday's families, with two zeros in front."},note:{hint:"How many of us there were in total, then the day he arrived."}};
 e.spots=[
  {id:"s1",x:320,y:84,label:"Warehouse",title:"Association warehouse",sub:"Castelnuovo",body:"One door, one key. On Saturday at dawn it was opened by the person who'd volunteered."},
  {id:"s2",x:340,y:104,label:"Insieme Committee",title:"Insieme Committee",sub:"Castelnuovo",body:"On Thursday evening a box of leaflets disappeared from the back. Nobody reported it."},
  {id:"s3",x:298,y:70,label:"Parish",title:"Parish",sub:"Castelnuovo",body:"Last Sunday the priest announced at Mass that the association was looking for volunteers."}];
 LIB.hints(e,["Tonino counts everything.","A photo, on Friday evening.","A volunteer noticed something about the tape.","Someone had offered to open up.","…and had named a time.","The association knows when he arrived, but the email is locked.","The journalist admitted something.","A photo of a dinner, on Snap.","Something had gone missing from the rival committee.","The volunteer register is hidden.","Tonino wrote about a friend.","Who opened the warehouse, and who called the journalist?"]);
});
})();
