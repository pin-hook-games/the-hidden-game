(function(){
/* ---------------- episodio 5: L'account segreto (Verona) ----------------
   Soluzione: Non tradisce. Il secondo profilo, @linea.storta, è dove Elisa pubblica in anonimo le sue illustrazioni.
   Il giovedì frequenta un corso serale, e un editore le ha proposto un albo. Aspetta i mille follower per dirlo a Nicola. */
const SC={
 fox:()=>LIB.art("fox"),
 trip:()=>LIB.group(7,"Trip with class 2B · Lake Garda","#6fa3c7"),
 desk:()=>LIB.desk(),
 lake:()=>LIB.two("#6fa3c7","#7a3b5a","#2f6b4f","With Nicola, August"),
 nic:()=>LIB.art("portrait"),
 cover:()=>LIB.art("cover")
};
const MAP=LIB.map({name:"Stylised map of Verona",
 water:[["M0 70Q70 30 120 70Q150 110 200 96Q250 40 300 90Q330 150 270 190Q230 230 260 260",13]],
 parks:[`<ellipse cx="350" cy="60" rx="44" ry="30" fill="#d7e2c9"/>`],
 roads:["M30 150H230","M60 110V240","M130 120V240","M190 120V230","M20 200H210","M300 110H400","M330 90V240","M290 200H400"],
 extra:`<ellipse cx="150" cy="170" rx="20" ry="13" fill="none" stroke="#b0764a" stroke-width="5"/><rect x="196" y="126" width="14" height="14" rx="3" fill="#b0764a"/>`,
 labels:[[126,198,"Arena"],[176,120,"Piazza Erbe"],[40,104,"San Zeno"],[110,36,"Borgo Trento"],[306,136,"Veronetta"],[340,224,"Borgo Venezia"],[232,150,"Adige"],[324,50,"Hills"],[70,232,"Porta Nuova"]],
 pins:[[150,44,"#33658a","Home",9,4],[360,206,"#33658a","School",-44,-8],[318,152,"#d43d55","Thursday 5-7 PM",9,4],[204,150,"#56666e","Sat 10:30",-52,16]]});

EPISODES[5]={
 n:5,timer:1800,map:MAP,scenes:SC,owner:"Elisa Marchi",time:"09:05",date:"Fri 21 Nov",homeDate:"Friday 21 November",
 brief:"Nicola has brought you the phone of his wife Elisa, 36, a literature teacher at a middle school in Verona. She's in class until two and this morning she left her phone on the hall cabinet.",
 quote:"\"She has a second profile, with a made-up name. Hundreds of private messages, almost all from men. One writes to her every evening. On Thursdays she disappears from five to seven and says it's after-school club, but after-school club ends at five. And on Saturday she has a date with someone called S. You tell me what I'm supposed to think.\"",
 apps:[["msg","Messages","forum","linear-gradient(160deg,#58d5c9,#1f8fd1)"],["tel","Phone","call","linear-gradient(160deg,#6fd47a,#1f9a4d)"],["mail","Mail","mail","linear-gradient(160deg,#5aa9ff,#2563d8)"],["web","Browser","public","linear-gradient(160deg,#8fd3ff,#3b82c4)"],
  ["gal","Gallery","photo_library","linear-gradient(160deg,#ffb86b,#e0527a)"],["map","Maps","map","linear-gradient(160deg,#7fd08a,#2f8f9d)"],["cal","Calendar","calendar_month","linear-gradient(160deg,#ff7b6b,#d93a3a)"],["note","Notes","sticky_note_2","linear-gradient(160deg,#ffd76a,#f0a020)"],
  ["social","Snap","photo_camera","linear-gradient(160deg,#a47bff,#5a3fd0)"],["bank","Bank","account_balance","linear-gradient(160deg,#4a5d7a,#1f2c44)"],["tav","Canvas","brush","linear-gradient(160deg,#ff9a8b,#c0417a)"],["drive","Drive","folder","linear-gradient(160deg,#f6c453,#d98a1f)"]],
 names:{msg:"Messages",tel:"Phone",mail:"Mail",web:"Browser",gal:"Gallery",map:"Maps",cal:"Calendar",note:"Notes",social:"Snap",bank:"Bank",tav:"Canvas",drive:"Drive"},
 chats:[
  {id:"nicola",name:"Nicola",sub:"Husband",m:[
   ["Wed 21:50",0,"Who's always texting you at this hour?"],
   ["Wed 21:52",1,"Nobody. Notifications."],
   ["Thu 16:40",0,"Late again today?"],
   ["Thu 16:45",1,"Yes, after-school club. I'll be home by half seven."],
   ["Thu 16:46",0,"Okay."]]},
  {id:"bertani",name:"Bertani",sub:"",m:[
   ["Thu 08:10",0,"I'll cover for you at after-school club again today. That's four times: you owe me dinner 😄"],
   ["Thu 08:15",1,"You're a saint. Dinner's a promise."],
   ["Thu 08:16",0,"I'll bring Carla, so you finally meet. And you bring Nicola."]]},
  {id:"samuele",name:"Samuele",sub:"",m:[
   ["Wed 18:05",0,"Good evening Elisa, it's Samuele. So, Saturday: the first time better in person, as agreed."],
   ["Wed 18:20",1,"All right. Nobody at home knows yet, please don't call."],
   ["Wed 18:22",0,"Utmost discretion. Bring the drawings."]]},
  {id:"piero",name:"Piero",sub:"",m:[
   ["Tue 17:10",0,"Miss, the Japanese nibs arrive next Tuesday. Shall I put aside the 300-gram paper for you too?"],
   ["Tue 17:25",1,"Yes thanks Piero. I'll come by after school."],
   ["Tue 17:26",0,"I'll be waiting. For you the shop stays open after hours."]]},
  {id:"dade",name:"Dade",sub:"",m:[
   ["Thu 22:05",0,"So, what's the count?"],
   ["Thu 22:06",1,"964."],
   ["Thu 22:07",0,"Come on, you're nearly there. And then you'll tell him?"],
   ["Thu 22:08",1,"At a thousand. Promise."],
   ["Thu 22:10",0,"Sis, I think Nicola would just be proud. I'll keep the tablet for you in the meantime."]]},
  {id:"doc",name:"Teachers 2B",sub:"Group",m:[
   ["Thu 13:02",0,"Head: A reminder of the class council on Tuesday 25th at 3 PM."],
   ["Thu 13:10",0,"Bertani: I'll be there. Marchi, are you bringing the boards?"],
   ["Thu 13:12",1,"I'll bring them."]]}
 ],
 lists:{
  social:[
   {id:"s0",g:"Profile 1",title:"@elisa.marchi",sub:"212 followers · 87 posts",body:"Bio: \"I teach literature. Verona.\"\nLast post: the trip with class 2B."},
   {id:"s1",g:"Profile 2",title:"@linea.storta",sub:"964 followers · 143 posts",body:"Bio: \"Crooked drawings, at night. Goal: a thousand. Then I'll tell everyone.\"\nNo name, no photo of her face.\nProfile created on 14 February.\nPrivate messages received: 318."},
   {id:"s2",g:"Messages to @linea.storta",title:"@ombra_blu",sub:"Answer me at least tonight",meta:"Every evening",body:"Fri 14 · him: \"Goodnight, mystery artist.\"\nSat 15 · him: \"Who are you really?\"\nSun 16 · him: \"I think of you when you draw.\"\nSun 16 · her: \"Thank you, that's kind. I only reply to work messages.\"\nMon 17 · him: \"Cold. I like it.\"\nTue 18 · him: \"Verona, right? You can tell from the bridges.\"\nWed 19 · him: \"One coffee and I'll disappear.\"\nThu 20 · him: \"Answer me at least tonight.\"\nConversation muted since Monday 17."},
   {id:"s3",g:"Messages to @linea.storta",title:"@marco.inchiostro",sub:"Shall we do something together?",meta:"12 Nov",body:"him: \"Shall we make a zine together? I'll do the words, you the drawings. Twenty pages, a hundred copies.\"\nher: \"Gladly, but after Christmas. First I need to talk to someone about it.\"\nhim: \"Got it. I'll wait.\""},
   {id:"s4",g:"Messages to @linea.storta",title:"@theo_reads",sub:"5 messages",meta:"Reported",body:"him: \"You're a woman, right?\"\nhim: \"Send me a photo of yourself, not a drawing.\"\nhim: \"Why don't you answer?\"\nhim: \"Rude.\"\nhim: \"I'll find you anyway.\"\nNo reply. Account reported on 9 November."},
   {id:"s5",g:"Messages to @linea.storta",title:"Hidden requests",sub:"3 requests",meta:"To open",body:"3 message requests from an account you don't follow.\nTo open them you need to know who's sending them."},
   {id:"e1",g:"Recovered requests · @edizioni.adige",u:"ed",title:"Samuele Corsi · 3 Nov",sub:"We'd like to offer you a picture book",body:"\"Good morning, I'm Samuele Corsi from Edizioni Adige. We've been following your profile for months: we'd like to offer you a picture book of your very own.\""},
   {id:"e2",g:"Recovered requests · @edizioni.adige",u:"ed",title:"Samuele Corsi · 10 Nov",sub:"I understand the need for privacy",body:"\"I understand the need for privacy. That's why we'd rather meet in person the first time, with no agents involved.\""},
   {id:"e3",g:"Recovered requests · @edizioni.adige",u:"ed",title:"Samuele Corsi · 17 Nov",sub:"Saturday in Piazza Erbe",body:"\"Saturday 22nd at 10:30 at the café under the arcades in Piazza Erbe. It'll be me and the director, Paola Zeni.\""}],
  mail:[
   {id:"m1",title:"Bottega del Segno",sub:"Enrolment confirmed",meta:"29 September",body:"Evening illustration course, October to May.\nEvery Thursday 5 to 7 PM, in Veronetta.\nMonthly fee: €80.00."},
   {id:"m2",title:"Colori del Borgo",sub:"Your order",meta:"18 November",body:"Japanese nibs, pack of 10: arriving Tuesday 25.\n300-gram paper: available.\nPiero"},
   {id:"m3",title:"Samuele Corsi",sub:"Draft agreement",meta:"19 November",body:"Dear Elisa,\nattached is the draft agreement. We'll talk it over on Saturday.\nSamuele Corsi, editor\nEdizioni Adige, Verona"},
   {id:"m4",title:"Snap",sub:"@linea.storta is growing",meta:"16 November",body:"Your profile @linea.storta has passed 950 followers.\nYour most saved post: \"N., my favourite\"."},
   {id:"m5",title:"School office",sub:"Thursday after-school club",meta:"14 November",body:"Thursday after-school club, 4 to 5 PM.\nMr Bertani is covering for Mrs Marchi at her request."}],
  map:[
   {id:"g1",g:"Timeline · Thursday 20",title:"School, Borgo Venezia",sub:"07:50 - 15:55",meta:"Visit",body:"At school until 15:55."},
   {id:"g2",g:"Timeline · Thursday 20",title:"Veronetta, a ground-floor workshop",sub:"17:02 - 19:05",meta:"Visit",body:"Arrived 17:02, left 19:05.\nThe same address appears every Thursday since October."},
   {id:"g3",g:"Timeline · Thursday 20",title:"Home, Borgo Trento",sub:"19:28",meta:"Arrival",body:"Back home at 19:28."},
   {id:"g4",g:"Saved places",title:"Colori del Borgo",sub:"Stationery and fine art",meta:"Saved",body:"Art supplies shop near school."},
   {id:"g5",g:"Saved places",title:"Café in Piazza Erbe",sub:"Saturday",meta:"Saved",body:"Saved Wednesday 19."}],
  bank:[
   {id:"b1",g:"November",title:"Colori del Borgo",sub:"18 Nov · − €64.90"},
   {id:"b2",g:"November",title:"Colori del Borgo",sub:"12 Nov · − €22.00"},
   {id:"b3",g:"November",title:"Salary",sub:"10 Nov · + €1,640.00"},
   {id:"b4",g:"November",title:"Colori del Borgo",sub:"4 Nov · − €38.50"},
   {id:"b5",g:"November",title:"Bottega del Segno, November fee",sub:"3 Nov · − €80.00"},
   {id:"b6",g:"October",title:"Colori del Borgo",sub:"21 Oct · − €41.00"},
   {id:"b7",g:"October",title:"Bottega del Segno, October fee",sub:"1 Oct · − €80.00"}],
  cal:[
   {id:"c1",g:"November",title:"Every Thursday · B.d.S.",sub:"17:00 - 19:00",body:"Recurring event, since October.\nReminder: don't mention it in the staff room."},
   {id:"c2",g:"November",title:"Sat 22 · S.",sub:"10:30",body:"Piazza Erbe. Bring the portfolio."},
   {id:"c3",g:"November",title:"Tue 25 · Class council",sub:"15:00",body:"Bring the boards. Then to Piero's."},
   {id:"c4",g:"December",title:"Sat 6 · Dinner at Bertani's",sub:"20:00",body:"With Carla and Nicola."}],
  web:[
   {id:"w1",g:"History",title:"picture book contract first-time author",sub:"Wed 22:40"},
   {id:"w2",g:"History",title:"how to tell my husband a good secret",sub:"Wed 22:10"},
   {id:"w3",g:"History",title:"mute a conversation on snap",sub:"Mon 21:30"},
   {id:"w4",g:"History",title:"report a harassing user",sub:"9 Nov"},
   {id:"w5",g:"History",title:"afraid of being laughed at for a hobby",sub:"2 Nov"}],
  note:[
   {id:"n1",title:"Reminder",body:"Boards for the 25th.\nSketch album: the day I opened the profile, day and month (DDMM).\nThe note below: how many are left to a thousand, written twice."},
   {id:"n2",title:"For when I reach a thousand",lock:"note",body:"Tell Nicola when I reach a thousand followers.\nShow him his portrait first.\nI haven't told him because I'm afraid he'll laugh, like that time with the paintings at his mother's.\nIf he laughs this time too, too bad. But I'd rather he didn't."}],
  tav:[
   {id:"v1",g:"Recent work",title:"Crooked fox, version 3",sub:"Edited Thu 19:40",body:"Posted on @linea.storta: 412 likes."},
   {id:"v2",g:"Recent work",title:"Portrait N.",sub:"Edited Sun 16:20",body:"The most saved on the profile: 212 saves.\nThe original is in the sketch album."},
   {id:"v3",g:"Recent work",title:"Cover proof",sub:"Edited Wed 23:15",body:"File prepared for Saturday."},
   {id:"v4",g:"Devices",title:"Drawing tablet",sub:"Last sync: Davide's house",body:"The tablet connects from an address other than home."}],
  drive:[
   {id:"d1",title:"Class 2B register",sub:"Sheet",meta:"Updated Thu",body:"November tests and absences."},
   {id:"d2",title:"Teacher timetable",sub:"PDF",meta:"September",body:"Mrs Marchi: Thursday lessons until 4 PM, then after-school club 4 - 5."},
   {id:"d3",title:"Portfolio for Saturday",sub:"Folder",meta:"12 files",body:"Twelve chosen plates and a cover proof."}],
  tel:[
   {id:"t1",title:"Dade",sub:"Thu 22:00 · incoming, 3 min"},
   {id:"t2",title:"Nicola",sub:"Thu 19:10 · missed"},
   {id:"t3",title:"Bottega del Segno",sub:"Tue 12:30 · incoming, 1 min"},
   {id:"t4",title:"Colori del Borgo",sub:"Tue 17:05 · incoming, 1 min"}]
 },
 photos:[
  {id:"p1",t:"Thu 19:40",title:"Fox",sc:"fox"},
  {id:"p2",t:"ott",title:"School trip",sc:"trip"},
  {id:"p3",t:"Sun 15:10",title:"Desk",sc:"desk"},
  {id:"p4",t:"ago",title:"At the lake",sc:"lake"},
  {id:"h1",t:"Sun 16:20",title:"Nicola, Sunday on the sofa",sc:"nic",lock:"album"},
  {id:"h2",t:"Wed 23:15",title:"Cover",sc:"cover",lock:"album"}],
 pins:{note:"3636",album:"1402"},lockName:{note:"Protected note",album:"Sketch album"},
 qs:[
  {q:"The second profile exists. How many followers does it have?",a:["964","964 follower|964 followers"],show:"964",hint:"There are two profiles in Snap. Look at the second.",news:"It's called @linea.storta, it has no name or face, and it has received 318 private messages. Nicola was right, so far."},
  {q:"What does Elisa post on that profile? Write one word.",any:["illustrazion|illustration","disegn|drawing"],show:"Her illustrations",hint:"Read the bio, then open the Gallery and the Canvas app.",news:"Drawings signed with a made-up name. What's left is to find out whether they're really hers, and who all those men are."},
  {q:"If she draws, she buys supplies. How many euros did she spend at Colori del Borgo in November?",a:["125,40","125.40","125,4","125,40 euro|125.40 euros","125,40€","125,40 €"],show:"125,40 €",hint:"There are three payments in November in Bank. The October one doesn't count.",news:"Three purchases in a month at an art supplies shop. The drawings are hers."},
  {q:"Piero keeps the shop open for her \"after hours\". What is Elisa waiting for from him on Tuesday?",any:["pennin|nib"],show:"The Japanese nibs",hint:"He says so in the chat and an email from the shop confirms it.",news:"Piero is the shopkeeper, and he's kind to his best customer. First name off the list."},
  {q:"@ombra_blu writes to her every evening. How many times did Elisa reply to him in the last week?",a:["1","una|once","una volta|one time","1 volta|1 time","una sola|just once","una sola volta|only once"],show:"Just once",hint:"Count the lines that start with \"her\".",news:"\"I only reply to work messages.\" Seven messages from him, one cold reply from her."},
  {q:"And after that reply? What did Elisa do to the conversation with @ombra_blu?",any:["silenzi|mute","mut|silenc"],show:"She muted it",hint:"It's written at the bottom of the conversation, and there's a Browser search from the same day.",news:"The evening admirer has been talking to himself since Monday. Second name off the list."},
  {q:"On to Thursday. Which neighbourhood is Elisa in from 5 to 7 PM?",any:["veronetta"],show:"In Veronetta",hint:"Maps keeps yesterday's timeline.",news:"A ground-floor workshop, every Thursday since October. After-school club ends at 5 and takes place at school."},
  {q:"What does she attend at that workshop? Write what it is.",any:["corso|course|class","illustrazion|illustration"],show:"An evening illustration course",hint:"There's an enrolment email and a monthly fee in Bank.",news:"Bottega del Segno, €80 a month. It isn't a man: it's a school."},
  {q:"Bertani says she owes him dinner. How many times has he covered for her at after-school club?",a:["4","quattro|four","4 volte|4 times","quattro volte|four times"],show:"Four",hint:"He writes it himself.",news:"Her colleague covers for her so she can go to the course. He'll bring his wife Carla to the dinner, and wants Nicola to come too."},
  {q:"That leaves \"S.\", Saturday's appointment. Which publisher does Samuele work for?",any:["adige"],show:"Edizioni Adige",hint:"Samuele also emailed her, with his full signature.",news:"An editor. Now that you know who he is, you've opened the 3 hidden requests on Snap: they're at the bottom of the @linea.storta messages.",unlock:"ed"},
  {q:"What did Edizioni Adige offer her?",any:["albo|picture book","libro|book"],show:"A picture book of her own",hint:"Read the first of the recovered requests.",news:"They've been following her for months without knowing who she is. \"In person\" means without agents, not without witnesses."},
  {q:"Who else will be in Piazza Erbe on Saturday? Write the surname.",any:["zeni"],show:"The director, Paola Zeni",hint:"It's in the last recovered request.",news:"A coffee at 10:30 with the editor and the editorial director. Third and fourth names off the list."},
  {q:"@marco.inchiostro wants to do something \"together\". What?",any:["fanzine|zine"],show:"A zine",hint:"Open his conversation.",news:"Another illustrator. Elisa put it off until after Christmas: first she wants to talk \"to someone\" about it."},
  {q:"@theo_reads is the most insistent. What did Elisa do to his account?",any:["segnal|report"],show:"She reported him",hint:"Look at the last line of the conversation.",news:"Five messages, no reply and a report. It's the reason the profile has neither name nor face."},
  {q:"Someone knows the secret. Who is Dade to Elisa?",any:["fratello|brother"],show:"Her brother Davide",hint:"Look at what he calls her, and where the tablet connects from.",news:"Her brother keeps the drawing tablet at his house. He's the only one who knows, and he's rooting for Nicola."},
  {q:"Elisa has set herself a goal. How many followers is she short?",a:["36","trentasei|thirty-six","36 follower|36 followers"],show:"36",hint:"The goal is in the profile bio. Do the subtraction.",news:"A thousand followers, then she tells everyone. Thirty-six to go."},
  {q:"In the protected note she explains why she hasn't told Nicola yet. What is she afraid of? That he'll...",any:["rida|laugh","ride|mock","ridere|make fun","giro|tease","derid|ridicul"],show:"That he'll laugh at her",hint:"The code is the number you just found, written twice.",news:"There's a precedent: some paintings, at her mother-in-law's. Elisa isn't hiding a man. She's hiding a talent from someone who laughed once."},
  {q:"The most saved drawing on the profile is in the sketch album. Who's portrayed?",any:["nicola","marito|husband"],show:"Nicola, asleep on the sofa",hint:"The album code is the date she opened the profile, day and month.",news:"@linea.storta's best-loved post is called \"N., my favourite\". Nearly a thousand strangers have already seen Nicola asleep."},
  {q:"Piero, @ombra_blu, Bertani, Samuele, @marco.inchiostro, @theo_reads, Dade. Who is Elisa's lover? If nobody, write NOBODY.",any:["nessun|nobody|none|no one"],show:"Nobody",hint:"Shopkeeper, admirer, colleague, editor, illustrator, harasser, brother.",news:"Seven men and no lover."},
  {q:"The verdict for Nicola. A secret that takes nothing away from the couple doesn't count as \"Hiding something else\".",o:[["t","Cheating"],["n","Not cheating"],["a","Hiding something else"]],a:"n",show:"Not cheating",hint:"What does Nicola lose from this secret?",news:""}],
 win:{title:"Elisa isn't cheating on Nicola. She draws.",
  steps:["@linea.storta is the profile where Elisa anonymously posts her illustrations: 964 followers, and at a thousand she'll tell everyone.","On Thursdays from 5 to 7 PM she attends an evening course in Veronetta. Her colleague Bertani covers for her at after-school club.","\"S.\" is Samuele Corsi, editor at Edizioni Adige: on Saturday he's offering her a picture book, together with the director.","She replied to the evening admirer once, then muted him. The most insistent one was reported.","Only her brother Davide knows. The most saved drawing on the profile is a portrait of Nicola asleep."],
  end:"Nicola looks at his own portrait for a long time. \"I sleep with my mouth open,\" he says. Then he opens Snap on his own phone, searches for @linea.storta and taps Follow. \"Nine hundred and sixty-five. Thirty-five to go.\""}
};
LIB.tune(5,e=>{
 LIB.clean(e);e.map=LIB.nopins(e.map);
 const m3=e.lists.mail.find(x=>x.id==="m3");m3.lock="acc";m3.body+="\nProposed advance: €1,800.";
 e.pins={album:"1402",acc:"1201",note:"5018"};
 e.locks={album:{hint:"The day my second profile was born (DDMM)."},acc:{name:"Protected mail",hint:"The plates chosen for Saturday, then the cover."},note:{hint:"How many are left to a thousand, then the hundreds of the advance."}};
 e.spots=[
  {id:"s1",x:318,y:152,label:"Bottega del Segno",title:"Bottega del Segno",sub:"Veronetta · evening courses",body:"Review: \"The Thursday illustration course is the best in town. People who do something completely different by day.\""},
  {id:"s2",x:340,y:190,label:"Colori del Borgo",title:"Colori del Borgo",sub:"Fine art · ★ 4.9",body:"Review: \"Piero closes at 7, but for regulars he stays open. Nibs you can't find anywhere else.\""},
  {id:"s3",x:204,y:150,label:"Café in Piazza Erbe",title:"Café in Piazza Erbe",sub:"★ 4,3",body:"Saturday at 10:30, a table booked in the name of Corsi, Edizioni Adige."}];
 LIB.hints(e,["A second profile has numbers.","What does she put in it?","The money tells of a hobby.","The shopkeeper is kind, for a specific reason.","A night-time admirer.","…and what she did afterwards.","The phone remembers where she goes on Thursdays.","What do people do in a workshop, in the evening?","A colleague insists on dinner.","An initial in the diary.","A job offer, under lock and key.","Who else will be there?","A fellow artist suggests something.","The most insistent one got an answer.","Someone knows the secret.","A goal in numbers.","A locked note explains why.","The hidden sketches.","Go back over who they all are.","The verdict."]);
});
})();
