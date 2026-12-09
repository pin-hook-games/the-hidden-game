(function(){
/* Caso tutorial (n. 81): «La torta sparita». Breve, guidato, insegna le basi:
   leggere le chat, trovare un codice, aprire l'album nascosto, toccare la mappa, rispondere a una chiamata, scartare una falsa pista.
   Soluzione: nessun furto. Dario ha spostato la torta nel frigo della sala riunioni B per la festa a sorpresa di Luca. */
const SC={
 cake:()=>LIB.obj("#f3d9c4","🎂","Luca's cake, delivered at 9:30"),
 team:()=>LIB.group(5,"The whole office","#33658a"),
 kit:()=>LIB.obj("#cfd8dc","🧊","Kitchen, 11:00: the fridge is empty"),
 dario:()=>LIB.obj("#e9e2d6","🚪","10:52 · Dario with a tray, heading to room B"),
 sign:()=>LIB.doc("Note on the room B fridge","#2f6b4f",["\"DO NOT OPEN\"","\"Important meeting at 4 PM\"","D."])
};
const MAP=LIB.city("Office",[[60,60,"Entrance"],[200,70,"Open space"],[320,90,"Kitchen"],[90,220,"Meeting room B"],[280,220,"Pietro's desk"]],[]);
LIB.add(81,["The missing cake","Your first case: two minutes to learn","Office"],{
 map:MAP,scenes:SC,owner:"Chiara · office phone",time:"11:05",date:"Fri 14 Nov",homeDate:"Friday 14 November",
 appIds:"msg tel mail gal map note",timer:0,
 brief:"Welcome. This is a practice case to learn how to play. Chiara lends you the office phone: today is Luca's birthday and the cake has vanished from the kitchen fridge. Everyone's blaming Pietro, the office sweet tooth. At the bottom you have two tabs: \"Phone\", where you dig around, and \"Investigation\", where you answer the questions one at a time.",
 quote:"\"Find out where the cake went before four, when Luca arrives. And don't accuse anyone without proof.\"",
 locks:{album:{hint:"The time the cake arrived, without the colon. You'll find it in the chat with the bakery."}},
 chats:[
  {id:"pas",name:"Dolce Vita Bakery",sub:"",m:[["Fri 9:31",0,"Good morning! Cake delivered at 9:30, we put it in the kitchen fridge as requested."],["Fri 9:32",1,"Thanks so much!"]]},
  {id:"pie",name:"Pietro",sub:"Colleague",m:[["Fri 11:01",1,"Pietro, was it you who ate Luca's cake?"],["Fri 11:02",0,"Me?? I've been in a meeting with the client since 10, ask Gianna!"]]},
  {id:"gia",name:"Gianna",sub:"Colleague",m:[["Fri 11:03",0,"Pietro's been with me and the client since 10, he hasn't moved. Poor guy 😂"]]},
  {id:"dar",name:"Dario",sub:"Colleague",m:[["Fri 10:50",0,"Chiara, I'll handle this afternoon's thing. You act normal 😉"],["Fri 11:04",0,"(voice) Don't worry about the cake, it's all under control! See you later!"]]}
 ],
 lists:{
  map:[{id:"x0",g:"Now",title:"Office, third floor",sub:"Fri 11:05",meta:"Current location",body:"Chiara's phone is at the office. Tap the points on the map to see what is in each room."}],
  mail:[{id:"m1",title:"Dario",sub:"Surprise party for Luca",meta:"Thursday",body:"Hi all, tomorrow at 4 PM surprise party for Luca in meeting room B. Remember: he mustn't know a thing!"}],
  note:[{id:"n1",title:"How to play",body:"1. Read chats, emails and notes.\n2. Protected content opens with a code: the hint tells you where to look.\n3. Tap the pins on the map to see what's there.\n4. In the \"Investigation\" tab, answer the questions: each correct answer unlocks the next.\n5. If you're stuck, ask for a hint."}],
  tel:[{id:"t1",title:"Dolce Vita Bakery",sub:"Fri 9:28 · incoming, 1 min"}]
 },
 spots:[
  {id:"s1",x:320,y:98,label:"Kitchen",title:"Kitchen",sub:"Big fridge",body:"There's only milk in the fridge. No crumbs on the floor: the cake wasn't eaten here."},
  {id:"s2",x:90,y:228,label:"Room B",title:"Meeting room B",sub:"Small fridge",body:"The small fridge in room B is closed with a note: \"DO NOT OPEN\". Inside you can glimpse a white box with a bow."},
  {id:"s3",x:280,y:228,label:"Pietro",title:"Pietro's desk",sub:"",body:"Tidy desk. Pietro has been in a meeting since 10."}],
 photos:[
  {id:"p1",t:"Fri 9:35",title:"The cake",sc:"cake"},
  {id:"p2",t:"set",title:"The office",sc:"team"},
  {id:"p3",t:"Fri 11:00",title:"The fridge",sc:"kit"},
  {id:"h1",t:"Fri 10:52",title:"From the corridor camera",sc:"dario",lock:"album"},
  {id:"h2",t:"Fri 10:58",title:"The room B fridge",sc:"sign",lock:"album"}],
 pins:{album:"0930"},
 events:[{id:"a",q:3,kind:"call",from:"Dario",lines:["\"Chiara! It's Dario, I'm calling on the sly.\"","\"I moved the cake to the room B fridge, so Luca won't see it!\"","\"This is great, it'll be the perfect surprise. See you later!\""]}],
 qs:[
  {t:"9:30",q:"What time was the cake delivered? Hint: open the Messages app.",all:["930"],show:"At 9:30",hint:"Open Messages and read the chat with Dolce Vita Bakery.",news:"Well done, you read the right chat. Now you also know the code for the hidden album: try opening it in the Gallery."},
  {t:"Pietro",q:"Everyone's blaming Pietro. Was he in a meeting since 10? Answer yes or no.",a:["si|yes","sì|yes","yes"],show:"Yes, with Gianna and the client",hint:"Read the chat with Gianna: she confirms where Pietro was.",news:"Pietro has an alibi: it's a false lead. Real cases will have plenty."},
  {t:"Dario",q:"Open the Gallery's hidden album (code: the delivery time). Who's heading to room B with a tray at 10:52?",any:["dario"],show:"Dario",hint:"Gallery → Hidden album → code 0930.",news:"A call may come in shortly: answer and listen."},
  {t:"sala B",q:"Tap the pins on the map. Where is the box with the bow now?",any:["sala b|room b","riunion|meeting","frigo piccolo|small fridge","sala|room"],show:"In the meeting room B fridge",hint:"Open Maps and tap the \"Room B\" pin.",news:"Dario's email explains everything: there's a surprise party at 4 PM."},
  {t:"d",q:"What happened to the cake?",o:[["p","Pietro ate it"],["d","Dario hid it for the surprise party"],["c","The courier took it away"]],a:"d",show:"Dario hid it for the party",hint:"Put together the photo, the map and Dario's email.",news:""}],
 win:{title:"No theft: the cake is safe.",
  steps:["The bakery delivered it at 9:30: that's where you got the album code.","Pietro was in a meeting: false lead ruled out thanks to Gianna.","The camera shows Dario with a tray heading to room B, and the map confirms the box in the small fridge.","Dario's email explains why: surprise party at 4 PM."],
  end:"You've learned the basics: reading, finding codes, using the map, listening to calls and ruling out false leads. In real cases the clues will be better hidden, with more codes and more people lying. Happy investigating."}
});
})();
