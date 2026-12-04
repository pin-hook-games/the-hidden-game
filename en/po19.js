(function(){
/* Intrighi 19: Il candidato perfetto (Castelnuovo, comune inventato). Soluzione: il dossier è falso.
   La laurea di Andrea Fabbri è vera; il dossier usa il certificato di un omonimo (Andrea Fabbri nato nel 1979, non laureato).
   L'impaginazione è dello stesso grafico del fotomontaggio (incarico 3 di questa serie), pagato da Rete Ascolto srl (Arrighi).
   Falsa pista: il «master» gonfiato nel curriculum, che in realtà era un corso di 40 ore. */
const SC={
 com:()=>LIB.group(6,"Rally in the square, Castelnuovo","#2f6b4f"),
 lau:()=>LIB.doc("Degree certificate","#33658a",["University of Sassari","Andrea Fabbri, born 12/04/1988","Degree in Civil Engineering","110/110, July 2013"]),
 dos:()=>LIB.doc("DOSSIER · arrived at the newsroom","#a02822",["\"Fabbri has no degree\"","Attached: registry certificate","Andrea Fabbri, born 03/02/1979","no university qualification"]),
 cv:()=>LIB.doc("2019 CV","#55606b",["Master's in Public Works","Management","(40-hour course, Order of Engineers)","Engineer since 2013"]),
 met:()=>LIB.doc("File properties · dossier.pdf","#7a3b5a",["Author: studio_grafica_ML","Created: 9 Nov, 23:40","Same author as the file","\"foto_spiaggia_finale\""]),
 fat:()=>LIB.doc("Invoice no. 41","#2f6b4f",["M.L. graphic studio","to: Rete Ascolto srl","\"dossier layout\"","€950.00 · 10 November"])
};
const MAP=LIB.prov([[320,84,"#33658a","comitato",9,-14],[300,100,"#d43d55","redazione",-62,10]]);

LIB.add(79,["The perfect candidate","A dossier says Andrea Fabbri's degree is fake","Castelnuovo"],{
 map:MAP,scenes:SC,owner:"Andrea Fabbri",time:"10:00",date:"Sat 22 Nov",homeDate:"Saturday 22 November",
 appIds:"msg tel mail web gal cal note drive",
 late:"Fabbri has to go on stage for the debate in the square. He needs his phone for his notes.",
 brief:"Andrea Fabbri, 38, an engineer, is Insieme's mayoral candidate in the Castelnuovo by-election. Last night an anonymous dossier reached every newspaper: \"Fabbri has no degree\". His spokesman has passed you Andrea's phone: today at 6 PM there's the debate in the square.",
 quote:"\"I do have a degree, it's hanging in my living room. But they have a certificate, and a certificate in a newspaper is scarier than a scroll in my house. And then there's that business about the master's on my CV... I know I made it sound bigger than it was. Find me who made this dossier, before six.\"",
 chats:[
  {id:"por",name:"Marco",sub:"Spokesman",m:[
   ["Fri 22:00",0,"Andrea, it's gone to everyone. A PDF with a certificate. They say you don't have a degree."],
   ["Fri 22:05",1,"But that's absurd. I have the certificate!"],
   ["Fri 22:30",0,"Look closely at the certificate: the date of birth isn't yours."]]},
  {id:"gia",name:"Giada Pes",sub:"Journalist",m:[
   ["Sat 8:00",0,"Mr Fabbri, I'm sending you the properties of the PDF that reached us. The author is the same as the San Leone photomontage last year, the one of the councillor on the beach. Coincidence?"],
   ["Sat 8:10",1,"Thanks. I'll send you something too as soon as I can."]]},
  {id:"uni",name:"University office",sub:"",m:[
   ["Sat 9:00",0,"We confirm: Andrea Fabbri, born 12/04/1988, graduated in Civil Engineering on 18 July 2013, 110/110. The official certificate will reach you by certified email."]]},
  {id:"oli",name:"Olga",sub:"Order of Engineers",m:[
   ["Sat 9:30",0,"Andrea, the 2019 \"master's\" was our 40-hour course. Calling it a master's is a bit much, eh. But the degree is another matter."],
   ["Sat 9:31",1,"I know, Olga. Today I'll say it myself, before they ask."]]},
  {id:"anon",name:"Unknown number",sub:"",m:[
   ["Sat 9:45",0,"Mr Fabbri, I'm the graphic designer. I didn't know it was something like this. They told me it was satire. I have the invoice, if you need it. I don't want to end up like last time.","gra"]]}
 ],
 lists:{
  drive:[
   {id:"d1",g:"Documents",title:"Degree.pdf",sub:"Certificate",body:"Andrea Fabbri, born 12/04/1988. Civil Engineering, 110/110, July 2013."},
   {id:"d2",g:"Documents",title:"Dossier received.pdf",sub:"From Marco",body:"Registry certificate attached: Andrea Fabbri, born 03/02/1979, no university qualification."}],
  web:[
   {id:"w1",g:"Search",title:"«Andrea Fabbri» 1979",sub:"Sports yearbook",body:"Andrea Fabbri, born in 1979, former goalkeeper for Polisportiva Castelnuovo, now owner of a garage. Same name."},
   {id:"w2",g:"Search",title:"Rete Ascolto srl",sub:"Companies register",body:"Market research and polling. Sole director: Nicola Arrighi."}],
  mail:[
   {id:"m1",title:"Marco",sub:"The dossier",meta:"Fri 21:58",body:"Attached is the PDF that reached every newsroom at 21:30."},
   {id:"m2",title:"University certified email",sub:"Degree certificate",meta:"Sat 9:40",body:"This certifies that Andrea Fabbri, born 12/04/1988, was awarded a degree in Civil Engineering."}],
  cal:[
   {id:"c1",g:"Today",title:"Debate in the square",sub:"18:00",body:""}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the day and month of my birth, four digits.\nNote below: how much the graphic designer was paid, with a zero in front."},
   {id:"n2",title:"For tonight",lock:"note",body:"1. I show the degree certificate and the university's certified email.\n2. I admit the master's: it was a 40-hour course, I exaggerated. I apologise.\n3. The dossier was paid for by Rete Ascolto srl. Whoever paid for it can explain."}],
  tel:[
   {id:"t1",title:"Marco",sub:"Fri 22:10 · outgoing, 30 min"},
   {id:"t2",title:"Unknown number",sub:"Sat 9:50 · outgoing, 6 min"}]
 },
 photos:[
  {id:"p1",t:"ott",title:"Rally",sc:"com"},
  {id:"p2",t:"2013",title:"Certificate",sc:"lau"},
  {id:"p3",t:"Fri",title:"The dossier",sc:"dos"},
  {id:"p4",t:"2019",title:"CV",sc:"cv"},
  {id:"h1",t:"Sat 8:05",title:"From Giada",sc:"met",lock:"album"},
  {id:"h2",t:"Sat 9:52",title:"From the designer",sc:"fat",lock:"album"}],
 pins:{note:"0950",album:"1204"},
 events:[{id:"a",q:3,kind:"sms",from:"Marco",text:"Andrea, memes are already going round on social media with your face and a cardboard graduation cap. We have until six."},
         {id:"b",q:9,kind:"call",from:"Giada Pes",lines:["\"Fabbri? No, it's not him... Tell him something.\"","\"I called Rete Ascolto for a comment. They said they don't know any graphic designer. But he has the invoice, right?\"","\"Tonight I'll be in the front row.\""]}],
 qs:[
  {t:"1979",q:"What year was the Andrea Fabbri on the dossier's certificate born?",a:["1979","nel 1979|in 1979","03/02/1979","3 febbraio 1979|3 February 1979"],show:"1979",hint:"The dossier, in Gallery or Drive.",news:"Andrea, the candidate, was born in 1988."},
  {t:"12/04/1988",q:"And when was the candidate born? Full date.",all:["12","04","1988"],show:"12 April 1988",hint:"Degree certificate and the university's certified email.",news:"Two different people with the same name."},
  {t:"omonimo",q:"Who is the Andrea Fabbri born in 1979?",any:["omonim|same name|namesake","portier|goalkeeper","officin|garage","meccanic|mechanic"],show:"Someone with the same name: a former goalkeeper, who now owns a garage",hint:"Browser.",news:"He never went to university, and has nothing to do with politics."},
  {t:"2013",q:"In what year did the candidate graduate?",a:["2013","nel 2013|in 2013","luglio 2013|july 2013","18 luglio 2013|18 july 2013"],show:"In 2013, 110/110",hint:"University office.",news:"The degree is real, certified by certified email."},
  {t:"40",q:"The \"master's\" on the CV: how many hours was the course?",a:["40","40 ore|40 hours","quaranta|forty"],show:"40 ore",hint:"Chat with Olga from the Order.",news:"This is the only real exaggeration. Andrea has decided to admit it himself."},
  {t:"fotomontaggio",q:"According to Giada Pes, what other job has the PDF's author already done?",any:["fotomontag|photomontage|montage","spiaggi|beach","sanleone","consiglier|councillor"],show:"The San Leone photomontage",hint:"Chat with Giada. The album code: the candidate's day and month of birth.",news:"\"foto_spiaggia_finale\": same author, studio_grafica_ML. Now that you know who he is, you've recovered the designer's message.",unlock:"gra"},
  {t:"satira",q:"What does the designer say he'd been told?",any:["satir"],show:"That it was satire",hint:"Recovered message.",news:"He has the invoice. \"I don't want to end up like last time.\""},
  {t:"Rete Ascolto",q:"Who paid the designer's invoice?",all:["rete","ascolto"],show:"Rete Ascolto srl",hint:"Invoice in the private album.",news:"Arrighi's company."},
  {t:"950",q:"How much?",a:["950","950 euro|950 euros","950,00","950 €","950,00 €"],show:"950 €",hint:"Same invoice.",news:"On 10 November, the day after the file was created."},
  {t:"Arrighi",q:"Who owns Rete Ascolto srl?",any:["arrighi"],show:"Arrighi",hint:"Look it up in the Browser.",news:"His name comes up again."},
  {t:"the master's",q:"In the note for tonight, what will Andrea admit?",any:["master","cors|course","esager|exaggerat"],show:"The inflated master's",hint:"The code: how much the designer was paid, with a zero in front.",news:"Before they ask him."},
  {t:"f",q:"What is the dossier?",o:[["v","True: the degree is fake"],["m","Revenge by the namesake"],["f","Fake: a namesake's certificate, paid for by Rete Ascolto (Arrighi)"],["g","A joke by the designer"],["o","An initiative by the Order of Engineers"]],a:"f",show:"Fake, and it leads to Arrighi",hint:"Dates of birth, file author, invoice.",news:""}],
 win:{title:"The dossier is fake, and leads back to Arrighi again.",
  steps:["The certificate in the dossier belongs to a namesake born in 1979, a former goalkeeper with a garage. Andrea was born on 12 April 1988.","The university confirms by certified email: degree in Civil Engineering in 2013, 110/110.","The only true thing is the \"master's\" on the CV: a 40-hour course, and Andrea will admit it.","The PDF is by the same designer as the San Leone photomontage. He'd been told it was satire.","The €950 invoice is made out to Rete Ascolto srl, Arrighi's company."],
  end:"At 6 PM Andrea goes on stage with the degree certificate, the certified email and the invoice. He starts with the master's: \"I exaggerated, and I apologise.\" Then he holds up the invoice. In the front row, Giada Pes writes without looking up."}
});
LIB.tune(79,e=>{
 LIB.drop(e,"note","n1");e.map=LIB.nopins(e.map);
 const w2=e.lists.web.find(x=>x.id==="w2");w2.lock="rea";w2.body+=" Incorporated in August.";
 e.pins={album:"1204",rea:"4013",note:"1008"};
 e.locks={album:{hint:"The day and month I was born."},rea:{name:"Saved page",hint:"The hours of the course I called a master's, then the end of my graduation year."},note:{hint:"The day of the invoice, then the month that company was born."}};
 e.spots=[
  {id:"s1",x:320,y:84,label:"Insieme Committee",title:"Insieme committee",sub:"Castelnuovo",body:"The debate is tonight. Marco, the spokesman, hasn't slept since yesterday."},
  {id:"s2",x:300,y:66,label:"Square",title:"Debate square",sub:"18:00",body:"The stage is already up. Two lecterns, two microphones."},
  {id:"s3",x:344,y:104,label:"Officina Fabbri",title:"Officina Fabbri",sub:"Mechanic · ★ 4.6",body:"Review: \"Andrea, the former goalkeeper, is a wizard with engines. He doesn't want to hear about university.\""}];
 LIB.hints(e,["Read the dossier's certificate carefully.","The candidate has a certificate and a certified email.","Look for who else has that name.","The university replied.","The Order of Engineers remembers that course.","A journalist looked at the file's properties.","Someone wrote from an unknown number.","Who paid the designer?","…and how much.","Who owns that company? The page is locked.","Andrea has prepared for the evening.","Dates of birth, file author, invoice."]);
});
})();
