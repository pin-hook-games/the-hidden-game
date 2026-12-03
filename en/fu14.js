(function(){
/* Furti 14: La collezione (Torino). Soluzione: nessun furto. La moglie Silvana ha messo gli orologi in una cassetta di sicurezza prima di chiedere la separazione, su consiglio dell'avvocata.
   Allarme disinserito con il codice di Silvana, cassetta n. 214, elenco con i valori scritto da lei, appuntamento con l'avv. Ferraris. Falsa pista: il figlio Andrea e il bar. */
const SC={
 vet:()=>LIB.obj("#2b3a55","⌚","The display case, before"),
 vuo:()=>LIB.obj("#c9b79c","🗄️","The empty display case, Tuesday evening"),
 and:()=>LIB.two("#9cc7d6","#33658a","#7a3b5a","With Andrea, his graduation"),
 ele:()=>LIB.doc("Watch list · written by Silvana","#7a3b5a",["12 pieces","estimated total value","\"to be protected\"","S."]),
 cas:()=>LIB.doc("Bank · contract","#33658a",["Safe deposit box no. 214","holder: Silvana Gallo","opened Tuesday","at 11:30"]),
 bar:()=>LIB.obj("#f0d9a0","☕","The bar Andrea wants to open")
};
const MAP=LIB.city("Torino",[[40,52,"Crocetta"],[132,132,"San Salvario"],[276,132,"Po"],[40,232,"Lingotto"],[300,40,"Hills"],[200,200,"Valentino"]],
 [[60,60,"#d43d55","casa",9,-10],[200,60,"#33658a","banca",9,-10]]);

LIB.add(54,["The collection","Ugo found the watch display case empty and suspects his son","Torino"],{
 map:MAP,scenes:SC,owner:"Ugo Gallo",time:"20:00",date:"Wed 19 Nov",homeDate:"Wednesday 19 November",
 appIds:"msg tel mail gal map cal note drive",
 late:"Ugo wants to call the carabinieri and is taking his phone back.",
 brief:"On Tuesday evening Ugo Gallo, 63, a watch collector, found the display case in his study in Torino empty: twelve pieces gone. No alarm went off. Ugo suspects his son Andrea, who last month had asked him to sell one so he could open a bar. He's given you his phone.",
 quote:"\"The alarm didn't go off, the door wasn't forced. Only the family have keys. Andrea wanted to sell that watch, we argued. My wife says she knows nothing about it, but lately she's always out. Before I call the carabinieri I want to know if it was my son.\"",
 chats:[
  {id:"and",name:"Andrea",sub:"Son",m:[
   ["ott",0,"Dad, just sell one. For the bar I need 20,000."],
   ["ott",1,"The watches aren't for sale. End of discussion."],
   ["Wed",0,"Dad, on Tuesday I was in Milano for the barista course, from 9 to 6. I'll send you the certificate. How can you think it was me?"]]},
  {id:"sil",name:"Silvana",sub:"Wife",m:[
   ["Tue 9:40",0,"Ugo, today I have the hairdresser and then lunch with Marta. I'll be back late."],
   ["Tue 21:00",1,"Silvana, the watches! The display case is empty!"],
   ["Tue 21:15",0,"I don't know what to tell you, Ugo. Let's talk tomorrow, calmly."],
   ["",2,"1 message deleted."],
   ["Wed 7:30",0,"Ugo, they haven't disappeared. I put them somewhere safe. My lawyer will explain. Don't call the carabinieri, please.","sil"]]},
  {id:"all",name:"Home alarm",sub:"Notifications",m:[
   ["Tue 10:05",0,"System disarmed: code \"Silvana\"."],
   ["Tue 10:20",0,"System armed: code \"Silvana\"."]]},
  {id:"Tue",name:"Marta",sub:"Silvana's friend",m:[
   ["Tue",0,"Ugo, hi! Is Silvana okay? She was supposed to come for lunch on Tuesday but cancelled at the last minute."]]}
 ],
 lists:{
  drive:[
   {id:"d1",g:"Home (shared)",title:"watch_list.pdf",sub:"uploaded by Silvana",body:"12 pieces, with values. At the bottom: \"to be protected. S.\""},
   {id:"d2",g:"Home (shared)",title:"Ferraris law firm",sub:"uploaded by Silvana",body:"Appointment confirmed for Monday 10 November. Subject: separation. Note: \"secure valuable assets before telling him\"."}],
  mail:[
   {id:"m1",title:"Bank",sub:"Joint account",meta:"Tuesday 11:35",body:"Dear customers, please note that safe deposit box no. 214 has been opened on the joint account, holder Silvana Gallo, today at 11:30."}],
  map:[
   {id:"g1",g:"Tuesday timeline",title:"Tennis club",sub:"9:00 - 13:00",body:"Ugo was out of the house."}],
  cal:[
   {id:"c1",g:"Tuesday",title:"Tennis",sub:"9:00",body:""}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the time the alarm was disarmed, four digits.\nNote below: the box number, with a zero in front."},
   {id:"n2",title:"Letter from Silvana, received today",lock:"note",body:"Ugo, for three years you've talked more to your watches than to me.\nOn Monday I went to the lawyer. She told me to secure the valuables before telling you, because you're capable of selling them out of spite.\nThe watches are in box 214, all twelve of them. Nobody has stolen anything from you.\nAndrea has nothing to do with it. Apologise to him."}],
  tel:[
   {id:"t1",title:"Silvana",sub:"Tue 21:05 · outgoing, 2 min"}]
 },
 photos:[
  {id:"p1",t:"sett",title:"The display case",sc:"vet"},
  {id:"p2",t:"Tue 21:00",title:"Empty",sc:"vuo"},
  {id:"p3",t:"2023",title:"With Andrea",sc:"and"},
  {id:"p4",t:"ott",title:"The bar",sc:"bar"},
  {id:"h1",t:"Tue",title:"List",sc:"ele",lock:"album"},
  {id:"h2",t:"Tue",title:"Contract",sc:"cas",lock:"album"}],
 pins:{note:"0214",album:"1005"},
 events:[{id:"a",q:3,kind:"sms",from:"Andrea",text:"Dad, I've sent you the course certificate. If you want, I'll come home and we can talk. But don't accuse me without looking me in the eye."},
         {id:"b",q:7,kind:"call",from:"Ferraris law firm",lines:["\"Good evening, I was looking for Mr Gallo. I'm the lawyer Ferraris, I represent Mrs Silvana.\"","\"I just wanted to let him know that the assets are in safekeeping, pending an agreement. There has been no theft.\"","\"Please ask him to call me.\""]}],
 qs:[
  {t:"12",q:"How many watches are missing?",a:["12","dodici|twelve","12 orologi|12 watches","12 pezzi|12 pieces"],show:"12",hint:"Brief and Drive.",news:"The whole collection."},
  {t:"Milano",q:"Where was Andrea on Tuesday?",any:["milano","corso|course","barist|barista"],show:"In Milano, at the barista course",hint:"Chat with Andrea.",news:"From 9 to 6. The false trail falls away."},
  {t:"10:05",q:"At what time was the alarm disarmed on Tuesday?",all:["1005"],show:"At 10:05",hint:"Alarm notifications.",news:"And re-armed at 10:20."},
  {t:"Silvana",q:"With which code?",any:["silvan","moglie|wife"],show:"With the code \"Silvana\"",hint:"Same notifications.",news:"Ugo was at tennis."},
  {t:"pranzo",q:"Silvana had said she had the hairdresser and lunch with Marta. What did she cancel at the last minute?",any:["pranz|lunch","marta"],show:"Lunch with Marta",hint:"Chat with Marta.",news:"So where was she instead?"},
  {t:"214",q:"What's the number of the safe deposit box opened on Tuesday?",a:["214","n 214|no 214","n. 214|no. 214","cassetta 214|box 214","la 214|number 214"],show:"No. 214, in Silvana's name",hint:"Bank email. And the album: the code is the time of the alarm.",news:"Opened at 11:30. Now you've recovered Silvana's 7:30 message.",unlock:"sil"},
  {t:"Ferraris",q:"What's the name of Silvana's lawyer?",any:["ferrar"],show:"Ms Ferraris, lawyer",hint:"Drive.",news:"Appointment on 10 November. Subject: separation."},
  {t:"separazione",q:"What did Silvana go to the lawyer for?",any:["separaz|separat","divorz|divorc","lasciar|leav"],show:"A separation",hint:"Drive.",news:"\"Secure the assets before telling him.\""},
  {t:"apologise to him",q:"In the protected letter, what does Silvana ask Ugo to do about Andrea?",any:["scus|apolog|sorry"],show:"Apologise to him",hint:"The code: the box number with a zero in front.",news:"\"Andrea has nothing to do with it.\""},
  {t:"n",q:"What happened to the watches?",o:[["a","Andrea stole them"],["l","Expert thieves who didn't set off the alarm"],["n","No theft: Silvana put them in a safe deposit box"],["m","Marta sold them"],["u","Ugo, for the insurance"]],a:"n",show:"No theft",hint:"Alarm code and box 214.",news:""}],
 win:{title:"No theft. Silvana put the watches somewhere safe.",
  steps:["On Tuesday the alarm was disarmed at 10:05 with Silvana's code. Ugo was at tennis, Andrea in Milano.","At 11:30 safe deposit box 214 was opened, in Silvana's name.","Silvana had an appointment with the lawyer about the separation, who advised her to secure the assets.","All twelve watches are there."],
  end:"Ugo doesn't call the carabinieri. He calls Andrea, and they stay on the phone for an hour. At the end, surprisingly, he asks him how much a coffee machine costs. Then he calls the lawyer Ferraris, and for the first time in years asks Silvana to have dinner together, just to talk."}
});
LIB.tune(54,e=>{
 LIB.drop(e,"note","n1");e.map=LIB.nopins(e.map);
 const d2=e.lists.drive.find(x=>x.id==="d2");d2.lock="fer";
 e.lists.cal.push({id:"c2",g:"June",title:"21 June · Anniversary",sub:"(don't forget, Ugo)",body:""});
 e.pins={album:"1005",fer:"2106",note:"3010"};
 e.locks={album:{hint:"When the house stopped standing guard."},fer:{name:"Protected file",hint:"The date he always forgets."},note:{hint:"The minutes at the bank, then the day at the lawyer's."}};
 e.spots=[
  {id:"s1",x:60,y:60,label:"Home",title:"The Gallo home",sub:"Crocetta",body:"Alarm with personal codes: \"Ugo\", \"Silvana\", \"Andrea\". No windows forced."},
  {id:"s2",x:200,y:60,label:"Bank",title:"Bank · safe deposit boxes",sub:"Open 8:30-13 · ★ 4.2",body:"Review: \"Very discreet. On Tuesday morning there was an elegant lady with a travel bag, nobody asked her anything.\""},
  {id:"s3",x:300,y:40,label:"Tennis club",title:"Tennis club",sub:"Hills",body:"Ugo plays there every Tuesday, from 9 to 1. Everyone in the family knows."}];
 e.qs.splice(e.qs.length-1,0,{t:"10 November",q:"When did Silvana go to the lawyer? Day and month.",all:["10","nov"],show:"Monday 10 November",hint:"",news:"Eight days before the empty display case."});
 LIB.hints(e,["Count what's missing.","The son defended himself with a certificate.","The house keeps a record of who comes in.","Every code has a name.","A friend noticed an absence.","The bank writes to both of them.","Someone uploaded documents to the family folder, which is locked.","…and for what reason.","A letter that arrived today.","Who disarmed the alarm, and where did she go afterwards?","Alarm, box, lawyer."]);
});
})();
