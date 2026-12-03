(function(){
/* episodio 16: La collega nuova (Trieste). Soluzione: Nasconde altro. A Ilaria hanno offerto un posto a Utrecht da gennaio, e non sa come dirlo a Vittoria. */
const SC={
 lab:()=>LIB.obj("#dfe5ea","🔬","Lab, third floor"),
 han:()=>LIB.two("#cfd8df","#7a3b5a","#c9a15a","With Hanna, the day of the news"),
 vit:()=>LIB.two("#9cc7d6","#7a3b5a","#1f3a66","With Vittoria, sailing at Barcola"),
 sea:()=>LIB.obj("#9cc7d6","⛵","Vittoria's boat"),
 off:()=>LIB.doc("Universiteit Utrecht","#c0392b",["Contract offer","Cossutta Ilaria · researcher","Three years, from 12 January","Reply by 30 November"]),
 flat:()=>LIB.obj("#f6e3b0","🏡","Utrecht · 3 rooms, for two")
};
const MAP=LIB.map({name:"Stylised map of Trieste",
 water:[["M0 0Q120 120 60 260",110]],
 parks:[`<ellipse cx="340" cy="70" rx="60" ry="40" fill="#d7e2c9"/>`],
 roads:["M130 60Q200 110 180 240","M150 110H360","M170 170H340","M240 60V230","M310 110V240"],
 extra:`<rect x="150" y="118" width="40" height="26" fill="#e2d6c4" stroke="#b0764a"/>`,
 labels:[[150,112,"Piazza Unità"],[116,50,"Barcola"],[200,84,"Station"],[250,160,"San Giacomo"],[316,60,"Carso"],[316,104,"University"],[196,236,"Port"],[30,150,"Gulf"]],
 pins:[[250,190,"#33658a","Home",9,4],[340,124,"#33658a","istituto",9,16],[186,214,"#56666e","Vittoria's work",9,-8]]});

EPISODES[16]={...LIB.apps("msg tel mail web gal map cal note bank drive"),
 n:16,timer:1800,map:MAP,scenes:SC,owner:"Ilaria Cossutta",time:"08:40",date:"Sat 22 Nov",homeDate:"Saturday 22 November",
 brief:"Vittoria has brought you the phone of her partner Ilaria, 35, a researcher at a physics institute in Trieste. Ilaria is swimming, like every Saturday morning.",
 quote:"\"In October a new colleague arrived at the institute, Hanna. Since then Ilaria comes home late, she's evasive, and she has \"interviews\" in her diary that she doesn't explain. I saw a message to Hanna: \"I couldn't have done it without you\". We've been together six years. I want to know if I should be worried.\"",
 chats:[
  {id:"vittoria",name:"Vittoria",sub:"Partner",m:[
   ["Thu 19:30",0,"Dinner at eight?"],
   ["Thu 19:45",1,"I'll be late, I have an interview. Go ahead and eat."],
   ["Thu 19:46",0,"An interview with whom, at eight in the evening?"],
   ["Thu 21:30",1,"I'll explain later. I swear."]]},
  {id:"hanna",name:"Hanna",sub:"",m:[
   ["13 Nov · 21:40",1,"It went well. I couldn't have done it without you."],
   ["13 Nov · 21:42",0,"You absolutely could have. I only corrected the English in your application and told you what my old department is like."],
   ["19 Nov · 10:00",0,"So? Have you answered Eva?"],
   ["19 Nov · 10:05",1,"No. First I have to tell Vittoria and I can't find the words."],
   ["19 Nov · 10:06",0,"You have until the 30th. Don't wait until the 29th."]]},
  {id:"devetak",name:"Prof. Devetak",sub:"",m:[
   ["5 Nov · 09:00",0,"Ilaria, I've sent the reference letter. I'm sorry to lose you, but it's the right opportunity."],
   ["5 Nov · 09:10",1,"Thank you. I'd ask you again to keep it confidential, I haven't talked about it at home."]]},
  {id:"chiara",name:"Chiara",sub:"",m:[
   ["Wed 15:00",0,"Good morning Ilaria, it's Chiara from the agency. The three-room flat is still available from January: 1,400 a month. Shall I hold it?"],
   ["Wed 15:20",1,"Give me until the end of the month. It doesn't depend only on me."]]},
  {id:"sara",name:"Sara",sub:"",m:[
   ["Tue 18:00",0,"Ila, for Vitto's 40th in February shall we do a surprise weekend on the boat? Don't tell her anything!"],
   ["Tue 18:30",1,"Sara... in February I don't know where we'll be. I'll call you back."],
   ["Tue 18:31",0,"What do you mean? I'm her sister, you're worrying me."]]},
  {id:"marta",name:"Marta",sub:"",m:[
   ["2022",0,"I found your physics books in the cellar. Shall I post them to you?"],
   ["2022",1,"Yes, thanks. Take care."]]}
 ],
 lists:{
  mail:[
   {id:"m0",g:"Drafts",title:"3 hidden drafts",sub:"Never sent",meta:"To open",body:"Drafts saved in a protected folder.\nTo open it you need to know who signed the offer."},
   {id:"z1",g:"Recovered drafts · to Vittoria",u:"utr",title:"Draft 1 · 14 November",sub:"I need to tell you something",body:"\"Vitto, I need to tell you something and I don't know where to start.\""},
   {id:"z2",g:"Recovered drafts · to Vittoria",u:"utr",title:"Draft 2 · 17 November",sub:"They've offered me",body:"\"They've offered me a job in Utrecht. Three years. I haven't said yes yet.\""},
   {id:"z3",g:"Recovered drafts · to Vittoria",u:"utr",title:"Draft 3 · 20 November",sub:"You have everything here",body:"\"You have the port, the boat, your mother. I have an opportunity that won't come back. I've looked for a home for two. Will you come with me?\""},
   {id:"m1",g:"Inbox",title:"Universiteit Utrecht",sub:"Contract offer",meta:"14 November",body:"Dear Dr Cossutta,\nwe are pleased to offer you a three-year research contract, starting on 12 January.\nWe look forward to your reply by 30 November.\nProf. Eva Jansen, head of department"},
   {id:"m2",g:"Inbox",title:"Universiteit Utrecht",sub:"Selection interviews",meta:"20 October",body:"Three video interviews: 28 October, 6 November and 13 November, at 20:00 Italian time."},
   {id:"m3",g:"Inbox",title:"Physics Institute",sub:"Welcome, Hanna de Vries",meta:"6 October",body:"We welcome Dr Hanna de Vries, who joins us from Utrecht University for a year of research.\nHanna is here with her husband Pieter and their two children."}],
  map:[
   {id:"g1",g:"Timeline · Thursday 13",title:"Institute, University",sub:"08:30 - 21:35",meta:"Visit",body:"At the institute until 21:35. No other movements."},
   {id:"g2",g:"Searches",title:"Utrecht, Netherlands",sub:"Neighbourhoods near the river port",body:"Saved search: \"home for two, near the water\"."}],
  bank:[
   {id:"b1",g:"November",title:"Sworn translation of qualifications",sub:"10 Nov · − €140.00"},
   {id:"b2",g:"November",title:"Dutch course, beginner",sub:"17 Nov · − €95.00"}],
  cal:[
   {id:"c1",g:"October",title:"Tue 28 · Interview",sub:"20:00",body:"Online."},
   {id:"c2",g:"November",title:"Thu 6 · Interview",sub:"20:00",body:"Online."},
   {id:"c3",g:"November",title:"Thu 13 · Interview",sub:"20:00",body:"Online. The last one."},
   {id:"c4",g:"November",title:"Sun 30 · REPLY",sub:"",body:"First: Vittoria."},
   {id:"c5",g:"February",title:"Vittoria's birthday, 40",sub:"",body:""}],
  web:[
   {id:"w1",g:"History",title:"utrecht house to rent two people",sub:"Wed 23:10"},
   {id:"w2",g:"History",title:"port jobs utrecht rotterdam italians",sub:"Wed 23:40"},
   {id:"w3",g:"History",title:"how to ask your partner to move abroad",sub:"Thu 22:00"},
   {id:"w4",g:"History",title:"long distance relationship trieste netherlands flights",sub:"Thu 22:20"}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: day and month I'm supposed to start.\nThe note below: the deadline day and the number of interviews, with a zero in between."},
   {id:"n2",title:"Pros and cons",lock:"note",body:"Pros: the job I've dreamed of for ten years.\nCons: Vittoria works at the port, has the boat, has her mother in Muggia.\nI can't ask her to leave everything. I can't leave without asking her either."}],
  drive:[
   {id:"d1",title:"Candidatura_Utrecht_def.pdf",sub:"PDF",meta:"Hanna's revision",body:"Cover letter, corrected by Hanna on 20 October."},
   {id:"d2",title:"Utrecht home",sub:"Agency listing",meta:"Wednesday",body:"Three rooms, for two people, ten minutes from the river port.\n€1,400 a month, available from January."}],
  tel:[
   {id:"t1",title:"Hanna",sub:"13 Nov · 21:36 · outgoing, 6 min"},
   {id:"t2",title:"Prof. Devetak",sub:"14 Nov · incoming, 9 min"},
   {id:"t3",title:"Vittoria",sub:"Thu 20:10 · missed"}]
 },
 photos:[
  {id:"p1",t:"Mon",title:"Lab",sc:"lab"},
  {id:"p2",t:"14 Nov",title:"Hanna",sc:"han"},
  {id:"p3",t:"ago",title:"Us",sc:"vit"},
  {id:"p4",t:"lug",title:"The boat",sc:"sea"},
  {id:"h1",t:"14 Nov",title:"Offer",sc:"off",lock:"album"},
  {id:"h2",t:"Wed",title:"Home?",sc:"flat",lock:"album"}],
 pins:{note:"3003",album:"1201"},
 qs:[
  {t:"3",q:"Let's start with the \"interviews\". How many did Ilaria have between October and November?",a:["3","tre|three","3 colloqui|3 interviews","tre colloqui|three interviews"],show:"Three",hint:"They're all in the calendar.",news:"Three interviews at eight in the evening, all online. On Thursday the 13th she didn't leave the institute until 21:35."},
  {t:"Utrecht",q:"Who were those interviews with? Write the university's city.",any:["utrecht"],show:"With Utrecht University",hint:"There's an email listing the three dates.",news:"Selection interviews, at 8 PM Italian time. They weren't dates."},
  {t:"Utrecht",q:"And Hanna, the new colleague? Which university does she come from?",any:["utrecht"],show:"From Utrecht",hint:"The institute sent a welcome email.",news:"Hanna de Vries comes from exactly there, and she's in Trieste with her husband Pieter and their two children."},
  {t:"the application",q:"\"I couldn't have done it without you\". What did Hanna help her with?",any:["candidatur|application","inglese|english","domanda|cv","colloqui|interview","lettera|letter"],show:"With the application",hint:"Hanna explains it herself in her reply.",news:"She corrected her English and told her about the department. The message that scared Vittoria was a thank you."},
  {t:"3",q:"How did it go? For how many years is the contract she was offered?",a:["3","tre|three","3 anni|3 years","tre anni|three years"],show:"Three years",hint:"Read the offer in Mail.",news:"A three-year research contract in the Netherlands."},
  {t:"12 January",q:"From when? Day and month.",all:["12","gen|jan"],show:"From 12 January",hint:"It's in the same email.",news:"In less than two months."},
  {t:"30",q:"By which day in November does she have to reply?",all:["30"],show:"By 30 November",hint:"Mail and calendar.",news:"Eight days. In the calendar she wrote: \"First: Vittoria.\""},
  {t:"Jansen",q:"Who signed the offer? Write the surname.",any:["jansen"],show:"Prof. Eva Jansen",hint:"It's at the bottom of the email.",news:"\"Eva\" is the head of department. Now that you know who she is, you've opened the folder of never-sent drafts.",unlock:"utr"},
  {t:"Vittoria",q:"Who are the three drafts addressed to?",any:["vittoria","vitto","compagna|partner"],show:"To Vittoria",hint:"Look at the title of the recovered folder.",news:"She's been trying since 14 November, the very day of the offer. Three attempts, none sent."},
  {t:"Will you come with me?",q:"What question does the last draft end with?",any:["vieniconme|come with me","vieni|come"],show:"\"Will you come with me?\"",hint:"Draft of 20 November.",news:"She isn't planning to leave on her own."},
  {t:"2",q:"The home confirms it. How many people is she looking for it for?",a:["2","due|two","2 persone|2 people","due persone|two people","per due|for two"],show:"For two",hint:"Browser, Maps and the agency listing in Drive.",news:"Three rooms near the river port. She even searched for port jobs for Italians."},
  {t:"1400",q:"How much does that home cost a month?",a:["1400","1.400","1400 euro|1400 euros","1.400 euro|1,400 euros","1.400 €"],show:"1.400 €",hint:"Chiara writes it.",news:"Chiara is the agent holding it for her until the end of the month."},
  {t:"referenze",q:"Prof. Devetak knows everything. What did she send to Utrecht for her?",any:["referenz|reference","lettera|letter","raccomandaz|recommendation"],show:"A reference letter",hint:"She writes it on 5 November.",news:"Her supervisor, who's sorry to lose her."},
  {t:"sorella",q:"Sara asks her \"not to tell her anything\". Who is Sara to Vittoria?",any:["sorella|sister"],show:"Her sister",hint:"She says so herself.",news:"She's organising Vittoria's fortieth, in February. Ilaria replied that she doesn't know where they'll be."},
  {t:"2022",q:"And Marta? In which year is the last message?",a:["2022"],show:"In 2022",hint:"Look at the date.",news:"An ex, and a box of physics books."},
  {t:"3",q:"The Utrecht home is in the private album. How many rooms does it have?",a:["3","tre|three","3 stanze|3 rooms","tre stanze|three rooms"],show:"Three",hint:"The album code is the date she's supposed to start, day and month.",news:"Next to it is the photo of the offer. Under the home she wrote only a question mark."},
  {t:"at the port",q:"In the protected note she lists the \"cons\". Where does Vittoria work?",any:["porto|port"],show:"At the port",hint:"The code: the deadline day, a zero, the number of interviews.",news:"\"I can't ask her to leave everything. I can't leave without asking her either.\""},
  {t:"nessuna",q:"Hanna, Prof. Devetak, Prof. Jansen, Chiara, Sara, Marta. Who is Ilaria having an affair with? If nobody, write NOBODY.",any:["nessun|none|nobody|no one"],show:"Nobody",hint:"A married colleague, a supervisor, a head of department, an agent, a sister-in-law, an ex.",news:"No other woman. There's another city."},
  {t:"a",q:"The verdict for Vittoria.",o:[["t","Cheating"],["n","Not cheating"],["a","Hiding something else"]],a:"a",show:"Hiding something else",hint:"There's no cheating. There's a decision that concerns them both.",news:""}],
 win:{title:"Ilaria isn't cheating on Vittoria. She's been offered Utrecht.",
  steps:["The \"interviews\" were three video selection rounds with Utrecht University.","Hanna comes from exactly there: she corrected her application. She's in Trieste with her husband and children.","On 14 November the offer arrived: three years, from 12 January, reply by 30 November.","Ilaria wrote three drafts to Vittoria without sending them. The last one ends with \"Will you come with me?\"","She looked for a home for two near a port. Sara is Vittoria's sister, Chiara an agent, Marta an ex."],
  end:"Vittoria reads the last draft twice. \"A home near the port,\" she says. \"She looked for a home near the port.\" She puts the phone back on the table. \"When she gets back from the pool I won't say anything. I'll wait for her to ask me. She has until the 30th.\""}
};
LIB.tune(16,e=>{
 LIB.clean(e);e.map=LIB.nopins(e.map);
 e.lists.drive.find(x=>x.id==="d2").lock="cas";
 e.pins={album:"1201",cas:"2135",note:"0314"};
 e.locks={album:{hint:"The day I'm supposed to start."},cas:{name:"Protected file",hint:"The time I left the institute."},note:{hint:"The rooms, with the zero, then the hundreds of the rent."}};
 e.spots=[
  {id:"s1",x:340,y:124,label:"Institute",title:"Physics Institute",sub:"",body:"Ilaria often stays late. The new colleague, Hanna, has the office next door."},
  {id:"s2",x:250,y:190,label:"Home",title:"Ilaria and Vittoria's home",sub:"",body:"On the fridge, a postcard from Amsterdam from years ago."},
  {id:"s3",x:186,y:214,label:"Port",title:"The port",sub:"",body:"Vittoria works here, on the family boat."}];
 LIB.hints(e,["Count the interviews in the diary.","Who were they with?","The new colleague comes from...","What did she help her with?","The offer has a duration.","…and a start date.","There's a deadline to reply.","Who signed?","Three hidden drafts.","The last one ends with a question.","A home searched for how many people?","How much is it? The listing is locked.","A professor helped.","Sara is family.","An old name.","The home is hidden.","Pros and cons, under lock and key.","Go back over who they all are.","The verdict."]);
});
})();
