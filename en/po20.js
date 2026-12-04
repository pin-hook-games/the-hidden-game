(function(){
/* Intrighi 20 (finale): Tutti gli uomini di Arrighi (tutti e quattro i comuni inventati).
   Il telefono di Nicola Arrighi, dimenticato in un taxi, arriva alla giornalista Lisa Ferrante.
   Soluzione: Arrighi non lavora per un partito. Lo paga il «Tavolo»: tre imprenditori, Dario Sechi (Ecoval), Piero Lai (Cave Lete) e il costruttore Ugo Pala.
   L'uomo dentro le istituzioni è il vicesindaco di Borgoverde, Gianni Carini. Falsa pista: il funzionario regionale Barra, che è solo un pagato. */
const SC={
 tav:()=>LIB.group(4,"Il Faro restaurant, private room · 28 September","#33658a"),
 fog:()=>LIB.doc("Jobs 2025-26 · internal sheet","#a02822",["San Leone photomontage ✓","Monteforte fake profiles ✓","Flipped poll ✓","Landfill: file ✓ · Eco ✓ · Fabbri ✗"]),
 tax:()=>LIB.obj("#f0d9a0","🚕","Taxi 14, back seat"),
 rip:()=>LIB.doc("Monthly split","#2f6b4f",["Sechi (Ecoval): 10,000","Lai (Cave Lete): 10,000","Pala (construction): 10,000","→ Rete Ascolto srl"]),
 car:()=>LIB.two("#55606b","#7a3b5a","#33658a","With G.C., after dinner"),
 ban:()=>LIB.doc("Envelope · for G.C.","#55606b",["November","\"As always\"","(photo taken by N.A.","as a keepsake)"])
};
const MAP=LIB.prov([[70,56,"#d43d55","discarica",9,-14],[180,120,"#33658a","Il Faro",9,-12],[320,84,"#2f6b4f","Castelnuovo",9,-14],[318,208,"#7a3b5a","San Leone",-60,-14]]);

LIB.add(80,["All Arrighi's men","Lisa Ferrante has Arrighi's phone for one night. Who's behind him?","the whole province"],{
 map:MAP,scenes:SC,owner:"Nicola Arrighi",time:"23:30",date:"Sun 23 Nov",homeDate:"Sunday 23 November",
 appIds:"msg tel mail web gal map cal note bank drive",
 late:"The taxi driver is back: Arrighi has called the taxi company. The phone has to go back into taxi 14.",
 brief:"Tonight a Borgoverde taxi driver found a phone on his back seat and, recognising the name on the case, took it to Lisa Ferrante, the reporter who has been writing about the landfill for a year. It belongs to Nicola Arrighi. Lisa has it until dawn, then the driver hands it back. She wants just one thing: who pays Arrighi.",
 quote:"\"I've found his name in six different stories: a photomontage, three hundred fake profiles, a poll, a missing file, my newspaper, the Fabbri dossier. Everyone thinks he works for a party, or for that man at the Region, Barra. I think there's someone else above him. I have one night.\"",
 chats:[
  {id:"tav",name:"The Table",sub:"Group · 4",m:[
   ["28 Sep 21:00",0,"Sechi: Tonight at Il Faro, private room. Just us."],
   ["28 Sep 23:40",0,"Lai: Good. Everyone pays their share, every month, to Rete Ascolto."],
   ["3 Nov",0,"Pala: The Eco has stopped writing. Great work, Nicola."],
   ["21 Nov",0,"Sechi: The Fabbri dossier was a disaster. The designer is talking. Sort it out."],
   ["",2,"2 messages deleted."],
   ["21 Nov 23:00",1,"I'll sort out the designer. But remember: if I go down, I talk. I have the photos of G.C.'s envelope.","tav"]]},
  {id:"gc",name:"G.C.",sub:"",m:[
   ["4 Nov",0,"I got the mayor to read the story about the 2004 photo. On Thursday the quarry stays open."],
   ["4 Nov",1,"Well done. Lai says thanks. The envelope is in the usual place."],
   ["19 Nov",0,"Bindi has gone to the carabinieri. I need help."]]},
  {id:"bar",name:"Dr Barra",sub:"Region",m:[
   ["ott",0,"Done. File 2231 is gone. When does the rest arrive?"],
   ["ott",1,"When the Table decides, Sergio. You do as you're told."]]},
  {id:"pon",name:"Lista Ponte",sub:"",m:[
   ["giu",0,"Arrighi, will you do us a poll for the run-off?"],
   ["giu",1,"Sorry, I'm booked up until December."]]},
  {id:"ins",name:"Insieme · office",sub:"",m:[
   ["mag",0,"Dr Arrighi, we were looking for a consultant for the Castelnuovo campaign..."],
   ["mag",1,"I don't work for parties. I work for whoever pays."]]}
 ],
 lists:{
  bank:[
   {id:"b1",g:"Rete Ascolto srl · November",title:"Transfer from Ecoval spa",sub:"+ 10.000,00 €",body:"Reference: consultancy."},
   {id:"b2",g:"Rete Ascolto srl · November",title:"Transfer from Cave Lete srl",sub:"+ 10.000,00 €",body:"Reference: consultancy."},
   {id:"b3",g:"Rete Ascolto srl · November",title:"Transfer from Pala Costruzioni",sub:"+ 10.000,00 €",body:"Reference: consultancy."},
   {id:"b4",g:"Rete Ascolto srl · November",title:"M.L. graphic studio",sub:"− 950,00 €",body:"Invoice no. 41."},
   {id:"b5",g:"Rete Ascolto srl · October",title:"Cash withdrawal",sub:"− 3.000,00 €",body:"Note: \"G.C.\""}],
  drive:[
   {id:"d1",g:"Confidential",title:"Jobs 2025-26",sub:"Sheet",body:"San Leone photomontage ✓\nMonteforte fake profiles ✓\nMonteforte poll flipped ✓\nLandfill, file 2231 ✓\nEco di Monteforte, page three ✓\nFabbri dossier ✗ (the designer)"}],
  web:[
   {id:"w1",g:"Search",title:"Pala Costruzioni",sub:"Companies register",body:"Owner: Ugo Pala. Owner of the land that became buildable with San Leone's 23:58 resolution."},
   {id:"w2",g:"Search",title:"Cave Lete srl",sub:"Companies register",body:"Director: Piero Lai. Concession for the Monte Bruno quarry, Borgoverde."},
   {id:"w3",g:"Search",title:"Ecoval spa",sub:"Companies register",body:"Managing director: Dario Sechi. Operator of the Monteforte landfill."}],
  map:[
   {id:"g1",g:"Saved places",title:"Il Faro",sub:"Restaurant, Borgoverde",body:"Private room. \"The Table\"."}],
  mail:[
   {id:"m1",title:"Taxi company",sub:"Lost property",meta:"23:20",body:"Dear customer, we have logged your report. Taxi 14 will return the item tomorrow morning at 7:00."}],
  cal:[
   {id:"c1",g:"September",title:"28 Sep · The Table, Il Faro",sub:"21:00",body:""},
   {id:"c2",g:"Every month",title:"The 5th · G.C. envelope",sub:"",body:""}],
  note:[
   {id:"n1",title:"Codes",body:"Album: the day and month of the dinner at Il Faro, four digits.\nNote below: how much comes in each month from the whole Table, in thousands, with two zeros in front."},
   {id:"n2",title:"Insurance",lock:"note",body:"If they drop me: the photos of Carini's envelope are in my personal Drive, \"Faro\" folder.\nSechi, Lai and Pala all three signed the September email: \"Rete Ascolto handles the Table's communications\".\nI carried it out. They decided."}],
  tel:[
   {id:"t1",title:"G.C.",sub:"19 Nov · incoming, 12 min"},
   {id:"t2",title:"Sechi",sub:"21 Nov · incoming, 20 min"}]
 },
 photos:[
  {id:"p1",t:"23 Nov 23:05",title:"Taxi",sc:"tax"},
  {id:"p2",t:"ott",title:"The sheet",sc:"fog"},
  {id:"h1",t:"28 Sep",title:"Il Faro",sc:"tav",lock:"album"},
  {id:"h2",t:"28 Sep",title:"Split",sc:"rip",lock:"album"},
  {id:"h3",t:"5 Nov",title:"Envelope",sc:"ban",lock:"album"},
  {id:"h4",t:"28 Sep 23:50",title:"After dinner",sc:"car",lock:"album"}],
 pins:{note:"0030",album:"2809"},
 events:[{id:"a",q:3,kind:"call",from:"Sechi",lines:["\"Nicola, where have you got to? ...Hello?\"","\"Who's speaking? This is Arrighi's phone.\"","\"...Wrong number.\""]},
         {id:"b",q:7,kind:"sms",from:"G.C.",text:"Nicola, tomorrow morning Bindi goes to the magistrate. If they say my name, yours comes right after. Answer me."},
         {id:"c",q:10,kind:"sms",from:"Silvio Marra",text:"Lisa, Bianca Olmi, Ivo Marras and Andrea Fabbri are with me. Tomorrow at 9:00 at the prosecutor's office. Are you in?"}],
 qs:[
  {t:"6",q:"In the \"Jobs 2025-26\" sheet, how many jobs are there?",a:["6","sei|six"],show:"Six",hint:"Drive or Gallery.",news:"Photomontage, fake profiles, poll, file, newspaper, dossier. All of Lisa's stories."},
  {t:"Fabbri",q:"Which job is marked as failed?",any:["fabbri","dossier","grafic|design"],show:"The Fabbri dossier",hint:"The ✗ on the sheet.",news:"Because of the designer."},
  {t:"no",q:"Does Arrighi work for a party?",a:["no","nessuno|none","no nessuno|no none","mai|never"],show:"No",hint:"Chats with Insieme and Ponte.",news:"\"I don't work for parties. I work for whoever pays.\""},
  {t:"Table",q:"What is the group of people who pay him called?",any:["tavol|table"],show:"The Table",hint:"Messages.",news:"Four in the group: Arrighi plus three. Now that you know who they are, you've recovered Arrighi's last message to the Table.",unlock:"tav"},
  {t:"28 September",q:"On what evening did they meet at Il Faro? Day and month.",all:["28","set|sep"],show:"28 September",hint:"Calendar and the Table chat.",news:"The date is also the album code: inside is the split."},
  {t:"Sechi Lai Pala",q:"Who are the three at the Table? All three surnames are enough.",all:["sechi","lai","pala"],show:"Dario Sechi (Ecoval), Piero Lai (Cave Lete), Ugo Pala (construction)",hint:"Bank, the split in the album, Browser.",news:"The landfill, the quarry, the land from the 23:58 resolution."},
  {t:"10000",q:"How much does each one pay Rete Ascolto every month?",a:["10000","10.000","10 mila|10 thousand","diecimila|ten thousand","10000 euro|10000 euros","10.000 euro|10,000 euros","10.000 €"],show:"€10,000 each",hint:"Bank.",news:"Thirty thousand a month to buy silence, photos and polls."},
  {t:"asks for money",q:"Dr Barra from the Region: does he ask for money or give orders?",any:["soldi|money","chied|ask","pagat|paid","esegu|told"],show:"He asks for money: he's paid, not a boss",hint:"Chat with Barra.",news:"\"When the Table decides, Sergio. You do as you're told.\" Lisa's false lead."},
  {t:"Carini",q:"Who is \"G.C.\", the man who gets the envelope every month?",all:["carini"],show:"Gianni Carini, deputy mayor of Borgoverde",hint:"Chat with G.C.: he talks about the mayor, the 2004 photo and the quarry.",news:"The same man who was blackmailing Mayor Bindi to keep Lai's quarry open."},
  {t:"5",q:"On what day of the month does Carini get the envelope?",a:["5","il 5|the 5th","5 del mese|5th of the month","cinque|five"],show:"The 5th of every month",hint:"Calendar.",news:"And Arrighi photographed every envelope."},
  {t:"Faro",q:"In the protected note, which folder does Arrighi keep the photos of Carini's envelope in?",any:["faro"],show:"In the \"Faro\" folder",hint:"The code: the Table's monthly income in thousands, with two zeros in front.",news:"\"I carried it out. They decided.\" His insurance is the evidence against all of them."},
  {t:"t",q:"Who's behind Arrighi?",o:[["p","A party"],["b","Dr Barra from the Region"],["t","The Table: Sechi, Lai and Pala, with Carini inside the Council"],["s","Just Ecoval"],["n","Nobody: he works alone"]],a:"t",show:"The Table, with Carini",hint:"Who pays, who decides, who gets the envelope.",news:""}],
 win:{title:"Behind Arrighi is the Table. And inside the Council, Carini.",
  steps:["The \"Jobs 2025-26\" sheet lists six stories: the photomontage, the fake profiles, the poll, the missing file, the Eco, the Fabbri dossier.","Arrighi doesn't work for parties. Every month Ecoval (Sechi), Cave Lete (Lai) and Pala Costruzioni pay €10,000 each to Rete Ascolto.","The Table met at Il Faro on 28 September. Barra is only paid to carry out orders.","On the 5th of every month deputy mayor Gianni Carini gets an envelope. Arrighi photographed it, as insurance.","\"If I go down, I talk\": Arrighi himself kept the evidence against the Table."],
  end:"At 6:50 Lisa hands the phone back to the taxi driver, switched off, with everything inside where it was. At 9:00 she's in the front row at the prosecutor's office, with Silvio, Bianca, Ivo, Andrea and Mayor Bindi. Her piece comes out the next day in three newspapers. Headline: \"The Table\"."}
});
LIB.tune(80,e=>{
 LIB.drop(e,"note","n1");e.map=LIB.nopins(e.map);
 e.chats.find(c=>c.id==="gc").lock="gc";
 e.pins={album:"2809",gc:"1407",note:"1928"};
 e.locks={album:{hint:"The evening of the dinner."},gc:{name:"Protected chat",hint:"The taxi number, then the time it brings it back."},note:{hint:"The day G.C. asked for help, then the day of the dinner."}};
 e.spots=[
  {id:"s1",x:180,y:120,label:"Il Faro",title:"Il Faro restaurant",sub:"Borgoverde · ★ 4.4",body:"Review: \"The private room is always booked by the same four gentlemen. They pay in cash.\""},
  {id:"s2",x:152,y:142,label:"Taxi",title:"Taxi rank",sub:"Borgoverde",body:"Taxi 14 works the night shift. Tomorrow at 7:00 it returns a lost item."},
  {id:"s3",x:346,y:226,label:"Former holiday camp",title:"Former holiday camp area",sub:"San Leone al Mare",body:"Sign on the gate: \"Building site opening soon · Pala Costruzioni\"."}];
 LIB.hints(e,["An internal sheet lists the jobs.","One went badly.","Does he work for parties?","Whoever pays him has a group name.","A dinner in a private room.","Who pays in money? Bank, the split, searches.","How much, every month?","Does the regional official ask or order?","Who is G.C.? The chat is locked.","A fixed appointment.","His insurance is written in a note.","Who pays, who decides, who gets the envelope."]);
});
})();
