(function(){
/* Intrighi 16: Le spiagge (San Leone al Mare, comune inventato). Soluzione: il responsabile del demanio, geom. Franco Atzori.
   Ha corretto a mano il punteggio della gara: tolto 10 punti a Remo sul criterio dell'accessibilità. La società vincitrice è intestata a suo nipote. */
const SC={
 lid:()=>LIB.obj("#9cc7d6","🏖️","Lido Remo, thirty years of summers"),
 g1:()=>LIB.doc("Score sheet · public session","#2f6b4f",["Lido Remo: 82 points","Sole e Mare srl: 79","Gigi Serra: 70","(Remo accessibility: 15)"]),
 ram:()=>LIB.obj("#f0d9a0","♿","The walkway down to the sea, 2023"),
 fam:()=>LIB.two("#9cc7d6","#7a3b5a","#2f6b4f","With my niece, summer"),
 g2:()=>LIB.doc("Score sheet · published the next day","#a02822",["Lido Remo: 72 points","Sole e Mare srl: 79","Gigi Serra: 70","(Remo accessibility: 5) · signed: F. Atzori"]),
 vis:()=>LIB.doc("Registry · Sole e Mare srl","#55606b",["Incorporated in July","Sole partner: Davide Pinna, 24","Occupation: student","Capital: €10,000"])
};
const MAP=LIB.prov([[318,208,"#33658a","municipio",-60,-14],[350,230,"#d43d55","Lido Remo",9,4]]);

LIB.add(76,["The beaches","Remo Costa wants to know how he lost his concession after thirty years","San Leone al Mare"],{
 map:MAP,scenes:SC,owner:"Remo Costa",time:"11:00",date:"Tue 18 Nov",homeDate:"Tuesday 18 November",
 appIds:"msg tel mail gal map cal note social",
 late:"Remo has to go to the lawyer to sign the appeal. He's taking his phone back.",
 brief:"Remo Costa, 61, ran the Lido Remo in San Leone al Mare for thirty years. In October the tender for the new concession was won by a company born in July. Remo was there when the scores were opened and swears he'd won. He's given you his phone.",
 quote:"\"I was there, at the public session. I photographed the sheet: 82 me, 79 them. The next day online it said 72. Ten points vanished overnight. Everyone says it was my old rival, Gigi Serra. But Gigi came third. Who really gains?\"",
 chats:[
  {id:"atz",name:"Surveyor Atzori",sub:"State property office",m:[
   ["15 Oct",0,"Mr Costa, the published score sheet is the final one. There was a calculation error in the session, I corrected it myself."],
   ["15 Oct",1,"A ten-point error, only on mine?"],
   ["",2,"1 message deleted on 14 October."],
   ["14 Oct 23:10",0,"Remo, thirty years is a long time. Time to take it easy. I'm saying it as a friend.","atz"]]},
  {id:"gigi",name:"Gigi Serra",sub:"",m:[
   ["16 Oct",0,"Remo, we've been at war for twenty years, but this isn't my doing. I came third, I lost too. And nobody knows the Sole e Mare people."],
   ["16 Oct",1,"I know, Gigi. This time we're on the same side."]]},
  {id:"avv",name:"Loi, lawyer",sub:"",m:[
   ["Mon 10:00",0,"Remo, for the appeal we need to know who's behind Sole e Mare. I've requested the company record."],
   ["Mon 18:00",0,"Sole partner a 24-year-old lad, a student. With ten thousand euros of capital he wins a beach. Odd."]]},
  {id:"nip",name:"Sara",sub:"Niece",m:[
   ["Sun 20:00",0,"Uncle, I found that Davide Pinna's profile. Look who's in his birthday photo."],
   ["Sun 20:05",1,"Send it to me."]]},
  {id:"ass",name:"Councillor Cardia",sub:"",m:[
   ["17 Oct",0,"Mr Costa, the committee worked correctly. I don't get involved in the scores, the head of the state property office handles them."]]}
 ],
 lists:{
  social:[
   {id:"s1",g:"Profiles",title:"@davide.pinna",sub:"Davide · 24",body:"Bio: \"Economics student. Future seaside entrepreneur.\""},
   {id:"s2",g:"Post",title:"@davide.pinna · birthday",sub:"\"Thanks Uncle Franco for everything!\"",meta:"luglio",body:"\"Thanks Uncle Franco for everything, I couldn't have done it without you!\"\nIn the photo, with his arm around his shoulder: surveyor Franco Atzori."}],
  mail:[
   {id:"m1",title:"Town council · state property office",sub:"Tender result",meta:"15 October",body:"Lido Remo concession: awarded to Sole e Mare srl, 79 points.\nSecond: Lido Remo, 72. Third: Gigi Serra, 70.\nScore sheet signed by the head of the state property office, surveyor Franco Atzori."},
   {id:"m2",title:"Ditta Fadda",sub:"Walkway invoice",meta:"2023",body:"Wooden walkway down to the water's edge and beach wheelchair for disabled people.\n€6,400.00."}],
  map:[
   {id:"g1",g:"Places",title:"Lido Remo",sub:"Concession until 31 December",body:"Then it passes to Sole e Mare srl."}],
  cal:[
   {id:"c1",g:"October",title:"14 Oct · Public session",sub:"10:00",body:"Scores opened."},
   {id:"c2",g:"This week",title:"Tue · Lawyer",sub:"12:00",body:"Appeal."}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: my score in the session and the published one, side by side.\nNote below: how much I spent on the walkway."},
   {id:"n2",title:"Thirty years",lock:"note",body:"I built the walkway for my brother, who's in a wheelchair.\nI earned those fifteen points plank by plank.\nIf they take them away, at least let them tell me why."}],
  tel:[
   {id:"t1",title:"Surveyor Atzori",sub:"15 Oct · outgoing, 2 min"},
   {id:"t2",title:"Loi, lawyer",sub:"Mon 18:05 · incoming, 15 min"}]
 },
 photos:[
  {id:"p1",t:"ago",title:"The lido",sc:"lid"},
  {id:"p2",t:"14 Oct 10:40",title:"In the session",sc:"g1"},
  {id:"p3",t:"2023",title:"The walkway",sc:"ram"},
  {id:"p4",t:"ago",title:"With Sara",sc:"fam"},
  {id:"h1",t:"15 Oct",title:"Online",sc:"g2",lock:"album"},
  {id:"h2",t:"Mon",title:"Registry",sc:"vis",lock:"album"}],
 pins:{note:"6400",album:"8272"},
 events:[{id:"a",q:3,kind:"call",from:"Surveyor Atzori",lines:["\"Mr Costa? Ah, it's not him. Who's speaking?\"","\"Tell him an appeal costs a lot and that the score sheet is signed. If he insists, the next inspection of his licences won't be so friendly.\"","\"Hello?\""]},
         {id:"b",q:8,kind:"sms",from:"Gigi Serra",text:"Remo, I asked around. Davide Pinna is Atzori's sister's son. Everyone at the bar knows it, nobody says it."}],
 qs:[
  {t:"82",q:"What score did Remo have at the public session?",a:["82","82 punti|82 points","ottantadue|eighty-two"],show:"82",hint:"Photo of the score sheet in Gallery.",news:"Ahead of Sole e Mare, which had 79."},
  {t:"72",q:"And in the score sheet published the next day?",a:["72","72 punti|72 points","settantadue|seventy-two"],show:"72",hint:"Result email and private album. The album code: score in the session and published score, side by side.",news:"Ten points fewer, only for him."},
  {t:"accessibility",q:"On which criterion did the points disappear?",any:["accessib","disabil|disab"],show:"Accessibility",hint:"Compare the two score sheets.",news:"From 15 to 5. Exactly where Remo was strongest."},
  {t:"6400",q:"How much had Remo spent on the walkway and beach wheelchair?",a:["6400","6.400","6400 euro|6400 euros","6.400 euro|6,400 euros","6.400 €"],show:"6.400 €",hint:"Invoice in Mail.",news:"It wasn't a calculation error: it was the lido's most expensive project."},
  {t:"terzo",q:"The rival Gigi Serra: what position did he come?",a:["3","terzo|third","al terzo|in third","3°","terzo posto|third place","al terzo posto|in third place"],show:"Third",hint:"Score sheets and chat with Gigi.",news:"He lost too. He gains nothing."},
  {t:"Franco Atzori",q:"Who signed the published score sheet? First name and surname.",all:["franco","atzori"],show:"Surveyor Franco Atzori, head of the state property office",hint:"Result email.",news:"\"A calculation error, I corrected it myself.\" Now that you know who signed, you've recovered the message Atzori sent Remo and then deleted.",unlock:"atz"},
  {t:"23:10",q:"When, the night before publication, did Atzori write to Remo \"time to take it easy\"?",all:["2310"],show:"On 14 October at 23:10",hint:"Recovered message.",news:"The evening of the session, before \"correcting\"."},
  {t:"24",q:"Who's behind Sole e Mare? How old is the sole partner?",a:["24","24 anni|24 years","ventiquattro|twenty-four"],show:"24: Davide Pinna, a student",hint:"Chat with the lawyer and company record in the album.",news:"A company born in July, ten thousand euros of capital."},
  {t:"Uncle Franco",q:"In Davide Pinna's birthday post, who does he thank?",all:["zio|uncle","franco"],show:"\"Uncle Franco\"",hint:"Open Snap.",news:"In the photo is surveyor Atzori, with his arm around his shoulder."},
  {t:"nipote",q:"Who is Davide Pinna to Franco Atzori?",any:["nipot|nephew"],show:"His nephew",hint:"Snap post, and Gigi confirms it.",news:"His sister's son. The beach goes to the nephew of the official handing out the points."},
  {t:"fratello",q:"In the protected note Remo says who he built the walkway for.",any:["fratell|brother"],show:"For his brother, who's in a wheelchair",hint:"The code is how much he spent on the walkway.",news:"\"I earned those fifteen points plank by plank.\""},
  {t:"a",q:"Who rigged the scores?",o:[["g","Gigi Serra, the rival"],["a","Surveyor Atzori, head of the state property office"],["c","Councillor Cardia"],["d","Davide Pinna, on his own"],["e","Nobody: it was a calculation error"]],a:"a",show:"Surveyor Atzori",hint:"Who signed the corrected score sheet, and whose nephew is the winner?",news:""}],
 win:{title:"The points were taken away by surveyor Franco Atzori.",
  steps:["At the public session Remo had 82 points and Sole e Mare 79. Remo photographed the sheet.","The next day the score sheet signed by Atzori gave Remo 72: ten points fewer on accessibility, where Remo had spent €6,400 on a walkway.","Sole e Mare was born in July, sole partner Davide Pinna, 24, a student.","Davide thanks \"Uncle Franco\" on social media: he's Atzori's nephew.","Gigi Serra came third and lost too."],
  end:"Remo signs the appeal with the two score sheets and the birthday photo attached. Then he calls Gigi: \"Coffee tonight?\" For the first time in twenty years, Gigi says yes."}
});
LIB.tune(76,e=>{
 LIB.drop(e,"note","n1");e.map=LIB.nopins(e.map);
 e.lists.mail.find(x=>x.id==="m1").lock="esi";
 e.pins={album:"8272",esi:"1410",note:"1079"};
 e.locks={album:{hint:"My score in the session, then the one the next day."},esi:{name:"Protected mail",hint:"The day of the public session, then the month."},note:{hint:"The thousands of capital of that company, then the points it won with."}};
 e.spots=[
  {id:"s1",x:350,y:230,label:"Lido Remo",title:"Lido Remo",sub:"Beach club · ★ 4.8",body:"Review: \"The only lido where my father in his wheelchair can get right down to the water.\""},
  {id:"s2",x:318,y:208,label:"State property office",title:"Town council · state property office",sub:"San Leone al Mare",body:"The head signs the score sheets. They're read out in the public session and published the next day."},
  {id:"s3",x:300,y:190,label:"Bar Spiaggia",title:"Gigi Serra's Bar Spiaggia",sub:"★ 4,0",body:"Review: \"Gigi always grumbles about Remo, but this year he's grumbling about the council.\""}];
 LIB.hints(e,["Remo photographed the sheet in the session.","The next day the sheet was different.","Compare the two score sheets.","Remo spent a lot on one thing.","The rival lost too.","Who signed the corrected score sheet? The result is locked.","A night-time message, then deleted.","Who's behind the winning company?","A birthday, in public.","Who is that lad to the official?","Remo wrote who he built the walkway for.","Who signed the score sheet, and whose nephew is the winner?"]);
});
})();
