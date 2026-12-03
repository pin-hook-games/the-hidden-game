(function(){
/* ---------------- episodio 3: Lei cancella le chat (Firenze) ----------------
   Soluzione: Nasconde altro. Non c'è nessun altro: Giorgia ha firmato per un monolocale in San Frediano
   e sabato 29, mentre Luca è a Livorno, se ne va. Andrea è un'agente immobiliare, ed è una donna. */
const SC={
 room:()=>LIB.room(),
 boxes:()=>LIB.boxes(),
 inv:()=>LIB.doc("Filippo and Marta","#b0764a",["Saturday 13 December","at 16:30","Fiesole","print proof no. 3"]),
 old:()=>LIB.two("#8fb3c9","#7a3b5a","#1f3a66","With Luca, summer 2021"),
 keys:()=>LIB.keys(),
 contract:()=>LIB.doc("Lease agreement","#33658a",["Tenant: Conti Giorgia","sole tenant","Term: 4 years","Rent: €780.00 per month","Signed on 19 November"])
};
const MAP=LIB.map({name:"Stylised map of Firenze",
 water:[["M0 150Q90 136 170 150Q250 166 400 132",14]],
 parks:[`<ellipse cx="150" cy="222" rx="60" ry="26" fill="#d7e2c9"/>`,`<ellipse cx="40" cy="120" rx="34" ry="16" fill="#d7e2c9"/>`],
 roads:["M20 90H380","M60 50V140","M140 30V140","M210 20V146","M290 30V136","M100 176H330","M190 160V250","M0 60H120","M300 60H400"],
 extra:`<rect x="196" y="82" width="16" height="16" rx="8" fill="#b0764a"/><rect x="118" y="52" width="26" height="10" rx="2" fill="#7d756b"/>`,
 labels:[[190,76,"Duomo"],[96,48,"S. M. Novella"],[232,116,"Santa Croce"],[306,54,"Campo di Marte"],[62,170,"San Frediano"],[150,196,"Santo Spirito"],[128,232,"Boboli"],[22,30,"Rifredi"],[352,126,"Arno"],[12,112,"Cascine"]],
 pins:[[334,76,"#33658a","Home",-34,-8],[214,104,"#33658a","Office",9,4],[84,184,"#d43d55","the chosen flat",9,4],[168,176,"#56666e","Wed 18:02",9,14],[258,104,"#56666e","Sat 15",9,4],[40,44,"#56666e","Sat 15",9,4]]});

EPISODES[3]={
 n:3,timer:1800,map:MAP,scenes:SC,owner:"Giorgia Conti",time:"08:15",date:"Thu 20 Nov",homeDate:"Thursday 20 November",
 brief:"Luca has brought you the phone of his girlfriend Giorgia, 29, a graphic designer at a studio in Firenze. She's gone running along the Arno without her phone: she'll be back in half an hour.",
 quote:"\"She changed her passcode, but I saw her type it. She empties her conversations, a whole one with her sister. Her diary says \"at Andrea's, 6 PM\". And then there's a guy called Tommi who tells her \"nobody will know\". We've been together five years: I want to know who he is.\"",
 apps:[["msg","Messages","forum","linear-gradient(160deg,#58d5c9,#1f8fd1)"],["tel","Phone","call","linear-gradient(160deg,#6fd47a,#1f9a4d)"],["mail","Mail","mail","linear-gradient(160deg,#5aa9ff,#2563d8)"],["web","Browser","public","linear-gradient(160deg,#8fd3ff,#3b82c4)"],
  ["gal","Gallery","photo_library","linear-gradient(160deg,#ffb86b,#e0527a)"],["map","Maps","map","linear-gradient(160deg,#7fd08a,#2f8f9d)"],["cal","Calendar","calendar_month","linear-gradient(160deg,#ff7b6b,#d93a3a)"],["note","Notes","sticky_note_2","linear-gradient(160deg,#ffd76a,#f0a020)"],
  ["social","Scatto","photo_camera","linear-gradient(160deg,#a47bff,#5a3fd0)"],["bank","Bank","account_balance","linear-gradient(160deg,#4a5d7a,#1f2c44)"],["casa","CasaFacile","home","linear-gradient(160deg,#ff8f6b,#d9482f)"],["drive","Drive","folder","linear-gradient(160deg,#f6c453,#d98a1f)"]],
 names:{msg:"Messages",tel:"Phone",mail:"Mail",web:"Browser",gal:"Gallery",map:"Maps",cal:"Calendar",note:"Notes",social:"Scatto",bank:"Bank",casa:"CasaFacile",drive:"Drive"},
 chats:[
  {id:"luca",name:"Luca",sub:"Boyfriend",m:[
   ["Mon 20:10",0,"Did you change your phone passcode?"],
   ["Mon 20:14",1,"Yes, the studio asked us to for security."],
   ["Tue 13:02",0,"On the 29th I'm in Livorno for the match with the guys. Back Sunday evening."],
   ["Tue 13:20",1,"Ok. Have fun."],
   ["Wed 22:40",0,"You've been weird lately."],
   ["Wed 22:41",1,"I'm just tired."]]},
  {id:"andrea",name:"Andrea",sub:"",m:[
   ["Tue 10:15",0,"Hi Giorgia, confirming tomorrow at 6 PM at my office. Bring ID."],
   ["Tue 10:20",1,"Perfect. See you tomorrow."],
   ["Wed 19:05",0,"Done! You did great. Good luck with everything else 🤍"],
   ["Wed 19:07",1,"Thanks Andrea. My hands were shaking."]]},
  {id:"tommi",name:"Tommi",sub:"",m:[
   ["Mon 17:30",0,"Hi, it's Tommaso. Is Saturday the 29th at 9 okay? Which buzzer do I ring?"],
   ["Mon 17:36",1,"Ring Conti. Please be on time: it all has to be done by lunch."],
   ["Mon 17:38",0,"Don't worry. Nobody will know before it's time 😉"]]},
  {id:"filippo",name:"Filippo",sub:"",m:[
   ["Tue 12:40",0,"You're a treasure. Marta mustn't see anything until Saturday!"],
   ["Tue 12:44",1,"Don't worry, I'll send you the final proof tonight."],
   ["Tue 12:45",0,"I owe you lunch. Make that two."],
   ["Wed 09:10",0,"I've sent you the transfer. They're beautiful."]]},
  {id:"sarti",name:"Mr Sarti",sub:"",m:[
   ["Wed 20:30",0,"Miss, transfer received. As far as I'm concerned you can move in a few days early."],
   ["Wed 20:41",1,"Thank you, that's kind. But I have to wait until the 29th."]]},
  {id:"leo",name:"Leo ❤",sub:"",m:[
   ["Sun 18:02",0,"Voice note (0:12): \"Auntie Gio, when are you coming to see my dinosaur?\""],
   ["Sun 18:10",1,"Not Saturday, sweetie. The one after, yes. And I'll have something new to show you."]]},
  {id:"dario",name:"Dario",sub:"",m:[
   ["Tue 21:15",0,"Gio, I need a hand for the 6th. Don't tell Luca!"],
   ["Tue 21:20",1,"Tell me."],
   ["Tue 21:22",0,"Surprise party for his 32nd. You bring him to the bar at 9 PM with an excuse."],
   ["Tue 21:40",1,"Dario... I don't know if I'll be there on the 6th."],
   ["Tue 21:41",0,"What do you mean, you won't be there?"]]},
  {id:"marti",name:"Marti",sub:"",m:[
   ["",2,"This conversation was emptied on Wednesday at 23:50."],
   ["Sun 12 Oct",1,"Marti, I have to tell you something. I want to leave Luca.","sis"],
   ["Sun 12 Oct",0,"What?? Is there someone else?","sis"],
   ["Sun 12 Oct",1,"No. There's nobody. I just don't love him anymore, not for a long time.","sis"],
   ["Sun 12 Oct",0,"Does he know?","sis"],
   ["Sun 12 Oct",1,"No. Every time I try, he looks at me and I can't.","sis"],
   ["Mon 17 Nov",0,"Did you sign?","sis"],
   ["Mon 17 Nov",1,"Wednesday. Then I'll delete everything: sometimes he takes my phone.","sis"],
   ["Wed 23:45",0,"You have to tell him before Saturday the 29th, Gio. Not with a note.","sis"],
   ["Wed 23:48",1,"I know. I've written a letter. I can't give it to him.","sis"]]}
 ],
 lists:{
  casa:[
   {id:"a0",g:"Saved search",title:"Studio or one-bedroom, Firenze",sub:"Up to €850 · 1 person",meta:"Active since 14 October",body:"Area: within 20 minutes' walk of the centre.\nBudget: up to €850 a month.\nTenants: 1 person.\nPets: no."},
   {id:"a1",g:"Saved listings",title:"Studio, Via dell'Orto 11",sub:"San Frediano · 34 m² · €780",meta:"Offer accepted",body:"Furnished studio on the second floor, 34 m².\n€780 a month, bills excluded.\nLandlord: Mr Guido Sarti.\nStatus: offer accepted by the landlord."},
   {id:"a2",g:"Saved listings",title:"Studio, Santa Croce area",sub:"28 m² · €850",meta:"Viewed",body:"28 m², ground floor.\n€850 a month.\nYour note: \"Too expensive and dark.\""},
   {id:"a3",g:"Saved listings",title:"One-bedroom, Rifredi",sub:"40 m² · €690",meta:"Viewed",body:"40 m², third floor, no lift.\n€690 a month.\nYour note: \"Too far from the studio.\""},
   {id:"a4",g:"Agency messages",title:"Casa Arno Immobiliare",sub:"Name on the contract",meta:"14 November",body:"\"As requested, the contract will be in your name only. No guarantor needed, your payslip is enough.\""}],
  mail:[
   {id:"m1",title:"Casa Arno Immobiliare",sub:"Offer accepted: signing the contract",meta:"14 November",body:"Dear Giorgia,\nthe landlord has accepted. We'll sign on Wednesday the 19th at 6 PM at our agency in Santo Spirito.\nAt signing you pay two months' deposit plus the first month's rent, in a single transfer to the landlord.\nDr Andrea Rossi, estate agent"},
   {id:"m2",title:"Arno Removals",sub:"Quote no. 204 accepted",meta:"17 November",body:"Saturday 29 November, 9:00.\nFrom Via Masaccio (Campo di Marte) to Via dell'Orto 11 (San Frediano).\nPersonal belongings only, no furniture: 14 boxes and a desk.\n€190.00, payable on delivery.\nTommaso Neri"},
   {id:"m3",title:"Banca del Giglio",sub:"Your new account is active",meta:"3 November",body:"Personal account opened on 3 November.\nSole holder: Conti Giorgia.\nCorrespondence goes only to this address."},
   {id:"m4",title:"Filippo Galli",sub:"Re: wedding invitations",meta:"18 November",body:"Giorgia, proof no. 3 is perfect. Marta will cry.\nI'll pay you tomorrow, as agreed.\nIf you do the seating plan too, I'll marry you. Kidding: I'm already getting married!"},
   {id:"m5",title:"Scatto",sub:"You blocked an account",meta:"2 November",body:"You blocked @jacopo.m.\nThey can no longer see your posts or message you."}],
  map:[
   {id:"g1",g:"Timeline · Saturday 15",title:"Rifredi",sub:"09:40 - 10:05",meta:"Visit",body:"25 minutes in a building, third floor."},
   {id:"g2",g:"Timeline · Saturday 15",title:"Santa Croce area",sub:"11:10 - 11:30",meta:"Visit",body:"20 minutes on a ground floor."},
   {id:"g3",g:"Timeline · Saturday 15",title:"San Frediano, Via dell'Orto",sub:"12:15 - 13:20",meta:"Visit",body:"More than an hour. The longest stop of the day."},
   {id:"g4",g:"Timeline · Wednesday 19",title:"Studio, near Santa Croce",sub:"09:00 - 17:40",meta:"Visit",body:"At the studio until 17:40."},
   {id:"g5",g:"Timeline · Wednesday 19",title:"Santo Spirito, a ground-floor office",sub:"18:02 - 18:55",meta:"Visit",body:"Arrived 18:02, left 18:55.\nThe office's sign doesn't appear in the timeline."},
   {id:"g6",g:"Timeline · Wednesday 19",title:"Home, Via Masaccio",sub:"19:30",meta:"Arrival",body:"Back home at 19:30."}],
  bank:[
   {id:"b1",g:"Personal account · opened 3 November",title:"Sarti Guido, deposit and first month",sub:"19 Nov · − €2,340.00"},
   {id:"b2",g:"Personal account · opened 3 November",title:"From salary",sub:"17 Nov · + €800.00"},
   {id:"b3",g:"Personal account · opened 3 November",title:"Galli Filippo, wedding invitations",sub:"19 Nov · + €180.00"},
   {id:"b4",g:"Personal account · opened 3 November",title:"From salary",sub:"10 Nov · + €700.00"},
   {id:"b5",g:"Personal account · opened 3 November",title:"From savings",sub:"3 Nov · + €900.00"},
   {id:"b6",g:"Joint account with Luca",title:"Rent Via Masaccio",sub:"5 Nov · − €1,050.00"},
   {id:"b7",g:"Joint account with Luca",title:"Supermarket",sub:"15 Nov · − €86.40"},
   {id:"b8",g:"Joint account with Luca",title:"Hardware shop, boxes and tape",sub:"15 Nov · − €31.00"}],
  cal:[
   {id:"c1",g:"November",title:"Sat 15 · Viewings",sub:"Morning",body:"Three places. Decide by Monday."},
   {id:"c2",g:"November",title:"Wed 19 · At Andrea's",sub:"18:00",body:"Bring ID and latest payslip."},
   {id:"c3",g:"November",title:"Sat 29 · T.",sub:"09:00",body:"Luca away until Sunday evening."},
   {id:"c4",g:"December",title:"Mon 1 · Keys",sub:"",body:"From today it's mine."},
   {id:"c5",g:"December",title:"Sat 6 · Luca's birthday",sub:"All day",body:"Annual: 6 December."},
   {id:"c6",g:"December",title:"Sat 13 · Filippo and Marta's wedding",sub:"16:30",body:"Fiesole. Invitation for two."}],
  web:[
   {id:"w1",g:"History",title:"how to leave someone without hurting them",sub:"Wed 23:58"},
   {id:"w2",g:"History",title:"cancel joint rental contract",sub:"Tue 13:40"},
   {id:"w3",g:"History",title:"small removal firenze prices",sub:"14 Nov"},
   {id:"w4",g:"History",title:"furnished studio firenze one person",sub:"14 Oct"},
   {id:"w5",g:"History",title:"recover deleted chats",sub:"13 Oct"},
   {id:"w6",g:"History",title:"is it normal to feel nothing after five years",sub:"11 Oct"}],
  note:[
   {id:"n1",title:"To do",body:"Tell M. first.\nBoxes from the hardware shop.\nPrivate album: Luca's birthday, day and month (DDMM).\nThe note below: the day I leave and the new house number."},
   {id:"n2",title:"For L.",lock:"note",body:"Luca,\nthere's nobody else, and maybe that's worse.\nFor months I've stayed out of habit and fear of hurting you.\nOn Saturday, when you get back, I won't be here. You deserve someone who stays because they want to.\nForgive me."}],
  social:[
   {id:"s0",g:"Your profile",title:"@gio.conti",sub:"1,204 followers · 318 posts",body:"Bio: \"Designer. Firenze. Typefaces and other people's dogs.\"\nBlocked accounts: 1 (@jacopo.m, since 2 November)."},
   {id:"s1",g:"Feed",title:"@martina.conti",sub:"Leo turns 6!",meta:"Post · 2 Nov",body:"\"Leo turns 6! Thanks to Auntie Gio for the dinosaur.\"\nProfile bio: \"Leo's mum. Big sister by profession.\""},
   {id:"s2",g:"Feed",title:"@luca.bandini",sub:"Five years together",meta:"Post · 9 Nov",body:"\"Five years together. My rock.\"\n61 likes. Giorgia didn't like it."},
   {id:"s3",g:"Feed",title:"@filippo.galli",sub:"30 to go!",meta:"Post · 13 Nov",body:"\"30 days to I do. The invitations are being made by the best colleague in the world.\""},
   {id:"s4",g:"Direct messages",title:"@jacopo.m",sub:"Blocked conversation",meta:"2 Nov",body:"him: \"I see you don't post photos with him anymore.\"\nhim: \"If you're single again, you know where to find me.\"\nhim: \"Come on, answer.\"\nhim: \"Same as always.\"\nYou blocked this account on 2 November."},
   {id:"s5",g:"Direct messages",title:"@dario.b",sub:"Party poster",meta:"18 Nov",body:"him: \"Will you do the poster for the 6th? "+"Thirty-two and doesn't look it"+".\"\nNo reply."}],
  drive:[
   {id:"d1",title:"Invitations_Filippo_Marta_final.pdf",sub:"PDF",meta:"18 novembre",body:"Wedding invitations, proof no. 3 approved.\nClient: Filippo Galli. Fee: €180."},
   {id:"d2",title:"Payslip October.pdf",sub:"PDF",meta:"Sent to Casa Arno Immobiliare",body:"Document shared on 14 November with: Casa Arno Immobiliare."},
   {id:"d3",title:"Box list",sub:"Sheet",meta:"16 November",body:"Books: 5. Clothes: 4. Studio: 3. Kitchen: 2.\nThe desk is mine. The sofa stays with him."}],
  tel:[
   {id:"t1",title:"Marti",sub:"Wed 23:20 · outgoing, 24 min"},
   {id:"t2",title:"Andrea",sub:"Wed 17:50 · incoming, 1 min"},
   {id:"t3",title:"Mr Sarti",sub:"Wed 20:25 · incoming, 2 min"},
   {id:"t4",title:"Tommi",sub:"Mon 17:25 · incoming, 3 min"},
   {id:"t5",title:"Luca",sub:"Wed 13:05 · missed"}]
 },
 photos:[
  {id:"p1",t:"Sat 12:40",title:"Room",sc:"room"},
  {id:"p2",t:"Sun 16:10",title:"In the cellar",sc:"boxes"},
  {id:"p3",t:"Tue 19:30",title:"Proof no. 3",sc:"inv"},
  {id:"p4",t:"2021",title:"With Luca",sc:"old"},
  {id:"h1",t:"Wed 19:02",title:"Mine",sc:"keys",lock:"album"},
  {id:"h2",t:"Wed 18:50",title:"Signed",sc:"contract",lock:"album"}],
 pins:{note:"2911",album:"0612"},lockName:{note:"Protected note",album:"Private album"},
 qs:[
  {q:"Her diary says \"At Andrea's, 6 PM\". What is Andrea's surname?",any:["rossi"],show:"Rossi",hint:"Andrea also emailed her, and signs with her full name there.",news:"Andrea Rossi signs as \"Dr\". She's a woman."},
  {q:"What does Dr Andrea Rossi do for a living?",any:["immobiliar|estate|real estate|realtor","agente|agent"],show:"Estate agent",hint:"Look at the signature at the bottom of her email.",news:"Luca was looking for a rival and found an agency. What's left is to work out what Giorgia is looking for."},
  {q:"Giorgia viewed three places. Which neighbourhood is the one she chose in?",any:["frediano"],show:"San Frediano",hint:"In the listings app one of the three has a different status from the others.",news:"A studio on Via dell'Orto, across the Arno from home."},
  {q:"How many people did she set the search for?",a:["1","una|one","uno|one person","una persona|1 person","1 persona|just one","una sola|only her","solo lei|herself","da sola|alone","sola|just her"],show:"One person",hint:"The saved search has filters.",news:"One person, and a contract in her name only. Luca isn't part of the plan."},
  {q:"How many euros did she pay in total when signing the contract?",a:["2340","2.340","2340,00","2.340,00","2340 euro|2340 euros","2.340 euro|2,340 euros","2340€","2.340 €"],show:"€2,340: three months at 780",hint:"The agency's email says how many months, the listing says how much one is.",news:"Wednesday's \"at Andrea's\" was the signing. Mr Sarti is the landlord and has already been paid."},
  {q:"Where did that money come from? How many euros are left in the personal account after that payment?",a:["240","240,00","240 euro|240 euros","240€","240,00 €"],show:"240 €",hint:"Add up all the income in the account opened on 3 November and subtract the transfer.",news:"An account opened in secret three weeks ago, filled in a hurry and emptied in a day."},
  {q:"Who is Tommi? What day of the month is his job booked for?",all:["29"],show:"Saturday 29 November, at 9",hint:"Tommaso sent a quote.",news:"Tommaso Neri does removals. \"Nobody will know\" is what he tells every client who asks."},
  {q:"What is she taking? How many boxes did she declare?",a:["14","quattordici|fourteen","14 scatoloni|14 boxes","quattordici scatoloni|fourteen boxes"],show:"14 boxes and a desk",hint:"It's written in the quote, and matches a list in Drive.",news:"Only her things, no furniture. The sofa stays with him."},
  {q:"Why that Saturday? Which city will Luca be in on the 29th?",any:["livorno"],show:"In Livorno",hint:"He told her himself.",news:"She chose the only weekend Luca's away. He gets back Sunday evening to a half-empty flat."},
  {q:"The notes say \"tell M. first\". Who is M.? Write the full name and who she is to Giorgia.",all:["martina","sorella|sister"],show:"Martina, her sister",hint:"The contact name is shortened. The full name and the relationship are on Snap.",news:"Now that you know who she was talking to, you've recovered the emptied conversation: it's in Messages, in the chat with Marti.",unlock:"sis"},
  {q:"Martina already asked Luca's question. In which month did Giorgia first tell her she wanted to leave him?",any:["ottobre|october"],show:"In October",hint:"The recovered messages have a date.",news:"\"There's nobody. I just don't love him anymore.\" She wrote it to someone she had no reason to deceive."},
  {q:"Let's check the others anyway. What is Giorgia making for Filippo?",any:["partecipazion|invitation","invit|wedding"],show:"The wedding invitations",hint:"There's a file in Drive and an incoming payment.",news:"Filippo is marrying Marta on 13 December. The \"treasure\" is a designer working for free until midnight."},
  {q:"And \"Leo ❤\"? How old is he?",a:["6","sei|six","6 anni|6 years","sei anni|six years"],show:"Six",hint:"His mother posted something.",news:"Leo is her nephew, Martina's son. The heart is deserved."},
  {q:"Jacopo wrote to her four times. What did Giorgia do to his account?",any:["blocc|block"],show:"She blocked him",hint:"Her profile says so, and an email from Snap.",news:"Jacopo was waiting for her to be single again. He was blocked on 2 November."},
  {q:"Dario asks her not to tell Luca. What is he organising for 6 December?",any:["festa|party","sorpresa|surprise","compleanno|birthday"],show:"The surprise party for Luca",hint:"Read the chat to the end.",news:"Dario is Luca's best friend. Giorgia told him she might not be there on the 6th, and now you know why."},
  {q:"The contract is in the private album. How many years did she sign for?",a:["4","quattro|four","4 anni|4 years","quattro anni|four years"],show:"Four years",hint:"The album code is a date. The \"To do\" note says which one, the calendar gives the number.",news:"Four years, sole tenant. This isn't a getaway for a few weeks."},
  {q:"The note \"For L.\" is protected. What is the last word of the letter?",any:["perdonami|forgive"],show:"\"Forgive me.\"",hint:"The code is made of two numbers: the day of the move and the house number of the new place.",news:"The letter is already written. What's missing is the courage to hand it over."},
  {q:"Andrea, Tommaso, Filippo, Mr Sarti, Jacopo, Leo, Dario. Who is Giorgia's lover? If nobody, write NOBODY.",any:["nessun|nobody|none|no one"],show:"Nobody",hint:"Each of the seven has an explanation. She wrote one herself to her sister.",news:"Seven names, seven explanations. There's no other man."},
  {q:"So what is Giorgia hiding from Luca?",o:[["a","An affair with a colleague"],["b","She's decided to leave him and already has her own place"],["c","A debt with the bank"],["d","A job in another city"]],a:"b",show:"She's decided to leave him and already has her own place",hint:"Put together the contract, the removal and the letter.",news:"Now only the verdict is left."},
  {q:"The verdict for Luca.",o:[["t","Cheating"],["n","Not cheating"],["a","Hiding something else"]],a:"a",show:"Hiding something else",hint:"There's no other person, but there's a big secret.",news:""}],
 win:{title:"Giorgia isn't cheating on Luca. She's about to leave him.",
  steps:["Andrea is Dr Andrea Rossi, estate agent. On Wednesday at 6 PM Giorgia signed for a studio in San Frediano: four years, in her name only.","She opened a personal account on 3 November and paid €2,340 to the landlord, Mr Sarti.","Tommi is Tommaso Neri, removals: on Saturday the 29th, while Luca is in Livorno, he takes away 14 boxes and a desk.","She told her sister Martina in October: \"There's nobody. I just don't love him anymore.\"","Filippo is marrying Marta, Leo is her six-year-old nephew, Jacopo is blocked and Dario is organising Luca's birthday."],
  end:"Luca lingers over the letter he never received. \"I'd have preferred another man,\" he says quietly. \"With another man at least I'd have known who to be angry with.\""}
};
LIB.tune(3,e=>{
 LIB.clean(e);e.map=LIB.nopins(e.map);
 e.lists.casa.find(x=>x.id==="a1").lock="ann";
 e.pins={album:"0612",ann:"0850",note:"1104"};
 e.locks={album:{hint:"His birthday (DDMM)."},ann:{name:"Protected listing",hint:"The maximum budget I'd set myself, with the zero."},note:{hint:"The new house number, then the years of the contract, with the zero."}};
 e.spots=[
  {id:"s1",x:84,y:184,label:"Via dell'Orto",title:"Via dell'Orto 11",sub:"San Frediano",body:"A green front door, second floor. There's already a name pencilled on the buzzer: \"Conti\"."},
  {id:"s2",x:168,y:176,label:"Santo Spirito",title:"Ground-floor office",sub:"Santo Spirito",body:"No sign on the door. Inside, a desk and two chairs."},
  {id:"s3",x:334,y:76,label:"Home",title:"Via Masaccio flat",sub:"Campo di Marte",body:"The lease is in two people's names."}];
 LIB.hints(e,["An appointment in the diary, and an email.","What does the person waiting for her do?","The phone remembers where it stopped longest.","How did she set up the search?","Add up what went out at the signing.","A new account, hers alone.","A job booked for a specific Saturday.","She made a list.","Why that day?","An initial in a to-do note.","Her sister already asked the question.","A job for a client who's a friend.","A heart next to a name.","An insistent admirer.","A friend is organising something.","The contract is hidden.","A sealed letter.","Go back over who they all are.","So what is she hiding?","The verdict."]);
});
})();
