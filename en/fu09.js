(function(){
/* Furti 9: La ricetta (Parma). Soluzione: il responsabile ricerca Corradi.
   Ha usato l'utenza di Irene alle 9:40 del 6 novembre dal PC del laboratorio 2 mentre lei era in treno per Bari, ha copiato la formula su una chiavetta (inventario) e ha già firmato con la concorrente Gustalia. Falsa pista: la foto della lavagna. */
const SC={
 lav:()=>LIB.doc("Lab whiteboard · photo","#55606b",["Process notes","temperatures and times","(no quantities)","photo for studying"]),
 tre:()=>LIB.doc("Train ticket","#33658a",["Parma → Bari","6 November, departing 7:10","arriving 14:55","Irene Bocchi"]),
 acc:()=>LIB.doc("Access log · FORMULA_X file","#a02822",["6 Nov 9:40 · user i.bocchi","workstation: lab 2 PC","operation: copy","external device: USB"]),
 inv:()=>LIB.doc("USB stick inventory","#2f6b4f",["Stick no. 6","collected: 5 Nov","by: F. Corradi","not returned"]),
 pro:()=>LIB.shot("F. Corradi's profile",["New adventure at Gustalia!","R&D Director from January"]),
 tea:()=>LIB.group(5,"The research group, Parma","#7a3b5a")
};
const MAP=LIB.city("Parma",[[40,52,"Centre"],[132,132,"Oltretorrente"],[276,132,"Station"],[40,232,"Industrial estate"],[300,40,"Cittadella"],[200,200,"Ring road"]],
 [[70,226,"#d43d55","azienda",9,-8],[276,150,"#33658a","stazione",9,-8]]);

LIB.add(49,["The recipe","Irene's mother wants to understand why her daughter was fired","Parma"],{
 map:MAP,scenes:SC,owner:"Irene Bocchi",time:"20:00",date:"Fri 21 Nov",homeDate:"Friday 21 November",
 appIds:"msg tel mail gal map cal note social",
 late:"Irene needs her phone for a job interview tomorrow morning.",
 brief:"The formula for a product made by a food company in Parma has ended up with a competitor. The log shows the file was copied with the login of Irene Bocchi, 25, an intern. She's been fired. Her mother has given you her phone.",
 quote:"\"My daughter photographed a whiteboard to study, and that photo ended up in a chat between colleagues. Is that enough to say she sold a recipe? She says other people knew her password too. Tell me the truth, whatever it is.\"",
 chats:[
  {id:"cor",name:"Dr Corradi",sub:"Head of research",m:[
   ["set",0,"Irene, for the Monday analyses go ahead and use the lab 2 PC. Write the password on a post-it, so if you're away I can use it."],
   ["5 Nov",0,"You're at your grandma's in Bari tomorrow, right? Don't worry, I'll take care of things."],
   ["",2,"1 message deleted."],
   ["12 Nov",0,"Irene, I'm sorry. Don't tell management about the post-it, you'd make your position worse.","cor"]]},
  {id:"lab",name:"Lab",sub:"Group",m:[
   ["ott",1,"I took a photo of the whiteboard to revise, I'll pass it on to you."],
   ["ott",0,"Marta: Thanks! But there's nothing about the quantities, right?"],
   ["ott",1,"No, just temperatures and times."]]},
  {id:"non",name:"Grandma",sub:"Bari",m:[
   ["6 Nov 15:10",0,"Have you arrived? I'm waiting for you with orecchiette!"],
   ["6 Nov 15:12",1,"Just got off, Grandma!"]]},
  {id:"hr",name:"Human resources",sub:"",m:[
   ["12 Nov",0,"Ms Bocchi, on 6 November at 9:40 your login copied the formula to an external device. Your contract is terminated."]]}
 ],
 lists:{
  social:[
   {id:"s1",g:"Profiles",title:"Federico Corradi",sub:"Head of R&D",body:"Updated on 3 November: \"New adventure at Gustalia! R&D Director from January.\""},
   {id:"s2",g:"Profiles",title:"Gustalia",sub:"Food company",body:"Announcement of 18 November: \"Our new product is coming soon\". The same as the formula."}],
  mail:[
   {id:"m1",title:"Company IT",sub:"Access log",meta:"12 November",body:"FORMULA_X: 6 Nov 9:40, user i.bocchi, lab 2 PC, copied to USB."},
   {id:"m2",title:"Stores",sub:"USB stick inventory",meta:"13 November",body:"Stick no. 6 collected on 5 November by F. Corradi, not returned."}],
  map:[
   {id:"g1",g:"Timeline 6 November",title:"Parma station",sub:"7:00",body:""},
   {id:"g2",g:"Timeline 6 November",title:"On the train, near Ancona",sub:"9:40",body:""},
   {id:"g3",g:"Timeline 6 November",title:"Bari",sub:"15:00",body:""}],
  cal:[
   {id:"c1",g:"November",title:"Thu 6 · Bari, at Grandma's",sub:"7:10 train",body:""}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the time the file was copied, four digits.\nNote below: the day and month Corradi updated his profile, four digits."},
   {id:"n2",title:"For Mum",lock:"note",body:"On the 6th at 9:40 I was on the train near Ancona.\nThe PC 2 password was on the post-it because Corradi had asked me.\nOn 3 November he'd already written that he was going to Gustalia, and on the 5th he took stick 6."}],
  tel:[
   {id:"t1",title:"Grandma",sub:"6 Nov 15:15 · outgoing, 5 min"}]
 },
 photos:[
  {id:"p1",t:"ott",title:"Whiteboard",sc:"lav"},
  {id:"p2",t:"6 Nov",title:"Ticket",sc:"tre"},
  {id:"p3",t:"estate",title:"The group",sc:"tea"},
  {id:"h1",t:"12 Nov",title:"Access log",sc:"acc",lock:"album"},
  {id:"h2",t:"13 Nov",title:"USB sticks",sc:"inv",lock:"album"},
  {id:"h3",t:"3 Nov",title:"Profile",sc:"pro",lock:"album"}],
 pins:{note:"0311",album:"0940"},
 events:[{id:"a",q:3,kind:"sms",from:"Marta",text:"Irene, management asked me about your whiteboard photo. I told the truth: there were no quantities. Love you."},
         {id:"b",q:8,kind:"call",from:"Dr Corradi",lines:["\"Irene? I wanted to tell you I put in a good word for you.\"","\"...Who's speaking? Is this Irene's number?\"","\"Never mind. Wrong number.\""]}],
 qs:[
  {t:"dosi",q:"What was NOT in the whiteboard photo?",any:["dos|quantit|dose"],show:"The quantities",hint:"Lab group.",news:"Only temperatures and times. The false trail doesn't hold up."},
  {t:"9:40",q:"At what time was the file copied, on 6 November?",all:["940"],show:"At 9:40",hint:"Chat with human resources.",news:"With Irene's login, from the lab 2 PC."},
  {t:"7:10",q:"At what time had Irene's train to Bari left?",all:["710"],show:"At 7:10",hint:"Gallery.",news:"At 9:40 she was on the train."},
  {t:"Ancona",q:"Where was Irene at 9:40, according to Maps?",any:["ancona","treno|train"],show:"On the train, near Ancona",hint:"Maps.",news:"She couldn't have been at the lab PC in Parma."},
  {t:"post-it",q:"Where was her password written?",any:["postit|post-it|postit","post"],show:"On a post-it",hint:"Chat with Corradi.",news:"He'd asked her to. Now you've recovered the message Corradi sent her on the 12th.",unlock:"cor"},
  {t:"Corradi",q:"Who had asked her to write it on the post-it?",any:["corradi","federico"],show:"Dr Corradi",hint:"Same chat.",news:"And on the 12th he tells her not to mention it to management."},
  {t:"6",q:"Which USB stick did Corradi collect on 5 November and not return?",a:["6","la 6|number 6","n 6|no 6","numero 6|no. 6","sei|six","chiavetta 6|stick 6"],show:"No. 6",hint:"Stores email, or private album. The code is the time of the copy.",news:"The day before the copy."},
  {t:"Gustalia",q:"Which company is Corradi going to work for?",any:["gustal"],show:"Gustalia, the competitor",hint:"Snap.",news:"He updated his profile on 3 November. Gustalia announces \"the new product\" on the 18th."},
  {t:"c",q:"Who leaked the formula?",o:[["i","Irene"],["m","Marta, with the whiteboard photo"],["c","Corradi, with Irene's password"],["g","A Gustalia hacker"],["d","Management"]],a:"c",show:"Corradi",hint:"Where was Irene at 9:40, and who had her password?",news:""}],
 win:{title:"The formula was leaked by Corradi.",
  steps:["The file was copied on 6 November at 9:40 with Irene's login. She was on the train near Ancona.","The password was on a post-it, at Corradi's request.","On the 5th Corradi collected stick 6 and didn't return it.","On 3 November he'd already announced he was going to Gustalia, which is now launching the product.","The whiteboard photo didn't contain the quantities."],
  end:"The family's lawyer sends the company the train ticket, Maps and the message about the post-it. A week later the company withdraws the dismissal and reports Corradi. Irene, though, has already had Saturday's interview, and it went well."}
});
LIB.tune(49,e=>{
 LIB.drop(e,"note","n1");e.map=LIB.nopins(e.map);
 e.chats.find(c=>c.id==="hr").m.push(["12 Nov",0,"Her staff number 3816 has been deactivated."]);
 e.lists.mail.push({id:"m3",title:"Gustalia · Human resources",sub:"Forwarded by mistake",meta:"4 November",lock:"gus",body:"(Forwarded by Dr Corradi to the lab group, then \"recalled\")\nDear Dr Corradi, we confirm your employment from 7 January. The signing bonus is tied to the delivery of \"project X\" by 15 November."});
 e.pins={album:"0940",gus:"3816",note:"0515"};
 e.locks={album:{hint:"The minute I was on a train, and my name wasn't."},gus:{name:"Protected mail",hint:"The number they took away along with my job."},note:{hint:"The day he took something small, then its deadline."}};
 e.spots=[
  {id:"s1",x:70,y:226,label:"Alimenti Parma",title:"Alimenti Parma",sub:"Lab 2 on the ground floor",body:"Review from a former employee: \"Passwords on post-its stuck to the monitors. A classic.\""},
  {id:"s2",x:276,y:150,label:"Station",title:"Parma station",sub:"Frecciarossa to Bari, 7:10",body:"The 7:10 train doesn't stop in Parma after 7:12. At 9:40 it's between Rimini and Ancona."},
  {id:"s3",x:310,y:40,label:"Gustalia",title:"Gustalia · research and development",sub:"Food company",body:"Review: \"They're about to launch a product identical to one from a Parma company. Coincidence.\""}];
 e.qs.splice(e.qs.length-1,0,{t:"15 November",q:"By when did Corradi have to deliver \"project X\" to get the bonus?",all:["15","nov"],show:"By 15 November",hint:"",news:"The formula left on the 6th. The bonus was within reach."});
 LIB.hints(e,["What was, and wasn't, in that photo.","The company wrote when.","The trip to Grandma's left a piece of paper.","The phone knew where she was.","A password isn't secret if it's written down.","Who had asked her to?","The stores keep an inventory.","Professional profiles that change too soon.","A mistaken forward, locked with a number she no longer needs.","Where was Irene at 9:40, and who had her password?"]);
});
})();
