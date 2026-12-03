(function(){
const SC={
 bag:()=>`<rect width="400" height="300" fill="#3a3f47"/><path d="M0 210h400v90H0z" fill="#23262b"/><path d="M30 210Q200 150 370 210z" fill="#2d3138"/><rect x="130" y="92" width="140" height="130" rx="10" fill="#e8552f"/><rect x="130" y="92" width="140" height="34" rx="10" fill="#c9431f"/><circle cx="200" cy="170" r="30" fill="#fff"/><text x="200" y="183" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="38" fill="#e8552f">R</text><path d="M150 92v-20h100v20" stroke="#222" stroke-width="6" fill="none"/>`,
 roses:()=>`<rect width="400" height="300" fill="#e9e2d6"/><path d="M200 300L150 170h100z" fill="#7a9a5a"/><path d="M165 190h70l-12 60h-46z" fill="#c9b79a"/><g fill="#c8324a"><circle cx="160" cy="130" r="30"/><circle cx="215" cy="105" r="32"/><circle cx="250" cy="150" r="28"/><circle cx="195" cy="160" r="30"/></g><g fill="#8f1f33"><circle cx="160" cy="130" r="11"/><circle cx="215" cy="105" r="12"/><circle cx="250" cy="150" r="10"/><circle cx="195" cy="160" r="11"/></g><rect x="262" y="196" width="78" height="46" fill="#fff" stroke="#bbb"/><text x="270" y="216" font-family="serif" font-size="13" fill="#333">Best wishes,</text><text x="270" y="233" font-family="serif" font-size="13" fill="#333">with love</text>`,
 earn:()=>`<rect width="400" height="300" fill="#fff"/><rect width="400" height="56" fill="#e8552f"/><text x="20" y="36" font-family="sans-serif" font-weight="800" font-size="20" fill="#fff">Rapido · Earnings</text><g font-family="monospace" font-size="16" fill="#231a1e"><text x="20" y="100">Week 6-12 October</text><text x="20" y="140">Shifts         3</text><text x="20" y="170">Deliveries    41</text><text x="20" y="200">Tips       €24.50</text></g><text x="20" y="256" font-family="sans-serif" font-weight="800" font-size="34" fill="#e8552f">286,50 €</text>`,
 gym:()=>`<rect width="400" height="300" fill="#cfd6dc"/><rect y="220" width="400" height="80" fill="#8b949c"/><g fill="#5c6670"><rect x="40" y="40" width="70" height="180"/><rect x="118" y="40" width="70" height="180"/><rect x="196" y="40" width="70" height="180"/><rect x="274" y="40" width="70" height="180"/></g><g fill="#2f353b"><rect x="96" y="120" width="6" height="22"/><rect x="174" y="120" width="6" height="22"/><rect x="252" y="120" width="6" height="22"/><rect x="330" y="120" width="6" height="22"/></g><text x="153" y="74" text-anchor="middle" font-family="monospace" font-size="16" fill="#fff">27</text><rect x="150" y="238" width="100" height="14" rx="7" fill="#2f353b"/><rect x="138" y="228" width="16" height="34" rx="4" fill="#2f353b"/><rect x="246" y="228" width="16" height="34" rx="4" fill="#2f353b"/>`,
 paper:()=>`<rect width="400" height="300" fill="#8a7a6a"/><rect x="60" y="20" width="280" height="270" fill="#fff" transform="rotate(-3 200 150)"/><g transform="rotate(-3 200 150)" font-family="serif" fill="#231a1e"><text x="80" y="60" font-size="20" font-weight="700">CREDIFIN</text><text x="80" y="88" font-size="14">Personal loan agreement</text><text x="80" y="124" font-size="14">Amount financed: €8,000.00</text><text x="80" y="148" font-size="14">Term: 36 instalments of €262.00</text><text x="80" y="172" font-size="14">Start date: 15 June</text><text x="80" y="208" font-size="14">Sole borrower: M. Berti</text><path d="M80 250q30-22 50 0t50 0" stroke="#33658a" stroke-width="2" fill="none"/></g>`
,
 transfer:()=>`<rect width="400" height="300" fill="#eef2f5"/><rect x="40" y="24" width="320" height="252" rx="10" fill="#fff" stroke="#d5dbe0"/><rect x="40" y="24" width="320" height="46" rx="10" fill="#33658a"/><text x="60" y="54" font-family="sans-serif" font-weight="800" font-size="18" fill="#fff">Transfer completed</text><g font-family="monospace" font-size="13.5" fill="#231a1e"><text x="60" y="104">Date: 16 June</text><text x="60" y="134">Beneficiary:</text><text x="60" y="154">Officina Berti di Daniele Berti</text><text x="60" y="190">Amount: 8,000.00 EUR</text><text x="60" y="226">Reference: loan to Dani,</text><text x="60" y="246">to be repaid</text></g>`
};
const MAP_BOLOGNA=`<svg viewBox="0 0 400 260" role="img" aria-label="Stylised map of Bologna">
<rect width="400" height="260" fill="#ece8e1"/><path d="M0 232Q120 205 200 222T400 214V260H0Z" fill="#d7e2c9"/>
<ellipse cx="262" cy="207" rx="22" ry="13" fill="#b9d3a5"/>
<g stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"><path d="M0 152L122 143L278 138L400 126"/><path d="M200 140V70"/><path d="M238 86L300 6"/><path d="M262 106L384 36"/><path d="M252 182L334 252"/><path d="M142 172L58 218"/><path d="M212 62L226 8"/></g>
<ellipse cx="200" cy="140" rx="80" ry="63" fill="#f7f4ef" stroke="#fff" stroke-width="8"/><ellipse cx="200" cy="140" rx="80" ry="63" fill="none" stroke="#cfc8bd" stroke-width="1"/>
<g stroke="#e3ddd3" stroke-width="5" fill="none" stroke-linecap="round"><path d="M122 143L278 138"/><path d="M200 140V78"/></g>
<path d="M0 60L400 68" stroke="#7d756b" stroke-width="2" stroke-dasharray="7 4"/>
<rect x="186" y="56" width="30" height="12" rx="2" fill="#7d756b"/>
<g font-family="sans-serif" font-size="9.5" fill="#6b5d62"><text x="170" y="50">Central Station</text><text x="166" y="158">Piazza Maggiore</text><text x="150" y="24">Bolognina</text><text x="318" y="96">San Donato</text><text x="344" y="170">Roveri</text><text x="268" y="170">Santo Stefano</text><text x="36" y="200">Saragozza</text><text x="6" y="138">Via Emilia</text><text x="284" y="26" transform="rotate(-52 284 26)">Via Stalingrado</text><text x="300" y="240">Via Murri</text><text x="238" y="226">Giardini Margherita</text><text x="150" y="250">Colli</text></g>
<circle cx="200" cy="140" r="4" fill="#6b5d62"/>
<g font-family="sans-serif" font-size="10" font-weight="700" fill="#231a1e"><circle cx="318" cy="74" r="6" fill="#33658a"/><text x="328" y="72">Home</text><circle cx="372" cy="138" r="6" fill="#d43d55"/><text x="326" y="150">stop 19:58</text><circle cx="232" cy="34" r="6" fill="#d43d55"/><text x="242" y="38">stop 22:40</text><circle cx="240" cy="178" r="6" fill="#33658a"/><text x="196" y="194">FitClub</text></g></svg>`;
/* ---------------- episodio 1 ----------------
   Soluzione: Nasconde altro. Vale è Valerio Conte, responsabile dei turni; la sera Marco fa il rider;
   nasconde un prestito di 8.000 € chiesto per l'officina del fratello Dani. Stava per dirlo a Chiara il 25 ottobre. */
const EP1={
 scenes:SC,
 n:1,timer:1800,map:MAP_BOLOGNA,owner:"Marco Berti",time:"09:12",date:"Fri 17 Oct",homeDate:"Friday 17 October",
 brief:"Chiara has handed you the phone of her husband Marco, 34, a warehouse worker in Bologna. She took it this morning while he was asleep: it has to be back on the nightstand before he wakes up.",
 quote:"\"He goes out three evenings a week for the gym. He comes back after midnight, always exhausted, and he deletes his chats. And there are too many women in that phone: Vale, Giada, one who texts him at two in the morning. I want to know who the lover is.\"",
 apps:[["msg","Messages","forum","linear-gradient(160deg,#58d5c9,#1f8fd1)"],["tel","Phone","call","linear-gradient(160deg,#6fd47a,#1f9a4d)"],["mail","Mail","mail","linear-gradient(160deg,#5aa9ff,#2563d8)"],["web","Browser","public","linear-gradient(160deg,#8fd3ff,#3b82c4)"],
  ["gal","Gallery","photo_library","linear-gradient(160deg,#ffb86b,#e0527a)"],["map","Maps","map","linear-gradient(160deg,#7fd08a,#2f8f9d)"],["cal","Calendar","calendar_month","linear-gradient(160deg,#ff7b6b,#d93a3a)"],["note","Notes","sticky_note_2","linear-gradient(160deg,#ffd76a,#f0a020)"],
  ["social","Snap","photo_camera","linear-gradient(160deg,#a47bff,#5a3fd0)"],["bank","Bank","account_balance","linear-gradient(160deg,#4a5d7a,#1f2c44)"],["rider","Rapido","two_wheeler","linear-gradient(160deg,#ff8a5c,#e8552f)"],["gym","FitClub","fitness_center","linear-gradient(160deg,#55575c,#17181b)"]],
 names:{msg:"Messages",social:"Snap",gal:"Gallery",mail:"Mail",map:"Maps",bank:"Bank",rider:"Rapido",gym:"FitClub",cal:"Calendar",web:"Browser",note:"Notes",tel:"Phone"},
 chats:[
  {id:"chiara",name:"Chiara",sub:"Wife",m:[
   ["Mon 09:14",0,"On 12 September we hit 6 years and you didn't even book anything. Where's your head these days?"],
   ["Mon 09:20",1,"You're right. I'll make it up to you, promise."],
   ["Wed 12:02",0,"A finance company called the house, they were looking for you. What do they want?"],
   ["Wed 12:10",1,"Nothing, sales call. Hang up."],
   ["Wed 12:11",0,"Saturday lunch at my mum's on Via Murri, she's turning 70. Can you handle the flowers?"],
   ["Wed 12:15",1,"Already ordered."],
   ["Thu 18:40",0,"Gym again tonight?"],
   ["Thu 18:42",1,"Yes, legs. I'll be late, don't wait up."],
   ["Fri 00:21",1,"On my way home."]]},
  {id:"vale",name:"Vale",sub:"",m:[
   ["",2,"Marco deleted 37 messages from this chat"],
   ["",2,"4 deleted messages recovered","vale"],
   ["2 Jun 10:12",0,"Welcome to Rapido. Contract signed, you start tonight.","vale"],
   ["2 Jun 10:15",1,"Thanks Valerio. One thing: nobody at the warehouse can know. My contract bans a second job.","vale"],
   ["2 Jun 10:16",0,"Relax. Delete the chats, if it helps you sleep.","vale"],
   ["9 Sep 21:40",0,"Broken backpack? I'll swap it, but it's €40 off your next pay.","vale"],
   ["Mon 17:05",0,"Tue and Thu I'm putting you on 8 to 12. You in on Saturday?"],
   ["Mon 17:09",1,"Not Saturday, I've got a family lunch."],
   ["Mon 17:10",0,"Shame. Okay champ ❤️"],
   ["Thu 19:44",0,"Voice message, 0:12. Automatic transcript: \"Marco, it's Valerio. Tonight remember the new backpack, I'll collect the old one at the depot.\""],
   ["Thu 19:50",0,"Tonight station area and centre. It's raining: €2 extra per delivery."],
   ["Thu 19:51",1,"On my way."]]},
  {id:"teo",name:"Teo",sub:"Friend",m:[
   ["Tue 13:30",1,"If Chiara asks, on Tuesday I was at the gym with you."],
   ["Tue 13:41",0,"Again? Just tell her, you're not doing anything wrong."],
   ["Tue 13:43",1,"I can't. If she finds out I signed without telling her, it's over."],
   ["Tue 13:44",0,"It's worse if she finds out on her own."]]},
  {id:"dani",name:"Dani",sub:"Brother",m:[
   ["Sun 20:15",0,"Marco sorry, I can't give you anything this month either. The garage is at a standstill."],
   ["Sun 20:31",1,"Dani, I've been paying it for five months. On my own."],
   ["Sun 20:33",0,"I know. I swear I'll make it up."]]},
  {id:"giada",name:"Giada",sub:"",m:[
   ["Wed 16:20",0,"Hi Marco! We miss you so much 😊 Will you come and see me? There's a surprise for you this month."],
   ["Wed 16:48",1,"Thanks Giada, I'll drop by when I can."],
   ["Wed 16:49",0,"I'll be waiting, don't keep me hanging!"]]},
  {id:"ilenia",name:"Ilenia",sub:"Colleague",m:[
   ["Mon 19:02",0,"Marco, can you save me? My car's at the mechanic until Wednesday."],
   ["Mon 19:05",1,"I'll drive you, I finish at 19:30."],
   ["Tue 08:10",0,"Thanks for last night, you were a sweetheart 😘"],
   ["Tue 08:12",1,"No problem, it was on my way."]]},
  {id:"bea",name:"Bea",sub:"",m:[
   ["Sat 23:48",0,"I dreamt about you last night. I still think about you, you know."],
   ["Sun 00:30",0,"Will you answer? Just a coffee, like old times."],
   ["Sun 09:15",1,"Bea, I'm married. Please don't text me anymore."],
   ["Sun 09:40",0,"As you wish. But I know you think about it too."]]},
  {id:"mamma",name:"Mum",sub:"",m:[
   ["Sun 18:02",0,"Have you heard from your brother? He tells me everything's fine."],
   ["Sun 18:30",1,"Yes Mum. All fine."]]},
  {id:"mag",name:"Warehouse shift B",sub:"Group",m:[
   ["Thu 17:50",0,"Ivan: Berti, running off at 19:30 sharp again tonight?"],
   ["Thu 17:52",1,"I've got plans."],
   ["Thu 17:53",0,"Ivan: Three nights a week. Lucky her, whoever she is."],
   ["Thu 17:55",0,"Paola: Leave him alone, he looks like someone who doesn't sleep."]]}
 ],
 lists:{
  social:[
   {id:"s0",g:"Your profile",title:"@marco.brt",sub:"212 followers · 3 posts",body:"Bio: \"Bologna. Warehouse by day.\"\nLast post: 8 March, group photo at a christening."},
   {id:"s1",g:"Feed",title:"@giada_fit",sub:"New month, new deals!",meta:"Post · Tue",body:"\"New month, new deals! See you at reception. Anyone coming back after the summer gets a surprise.\"\nProfile bio: \"Reception @ FitClub Santo Stefano. Smiling is in my contract.\""},
   {id:"s2",g:"Feed",title:"@sere.berti",sub:"My three men",meta:"Post · Sun",body:"\"My three men.\" Tagged in the photo is @dani.officina, holding two children.\nProfile bio: \"Mum of Leo and Tommy.\""},
   {id:"s3",g:"Feed",title:"@chiara.bo",sub:"Six years",meta:"Post · 12 Sep",body:"\"Six years. Someone forgot.\"\n31 likes. Marco didn't like it."},
   {id:"s4",g:"Feed",title:"@dani.officina",sub:"Closed until further notice",meta:"Post · 20 Jun",body:"\"Officina Berti: closed for stocktaking until further notice.\"\nNo later posts."},
   {id:"s5",g:"Direct messages",title:"@sere.berti",sub:"You awake?",meta:"Wed 02:10",body:"02:10 · her: \"Marco, are you awake? I can't sleep anymore.\"\n02:14 · Marco: \"Just got in. Tell me.\"\n02:15 · her: \"I don't know how to thank you. Without you we'd be on the street.\"\n02:16 · her: \"Please, don't tell Chiara. I'm too ashamed.\"\n02:18 · Marco: \"Don't worry. It stays between us.\""},
   {id:"s6",g:"Direct messages",title:"@giada_fit",sub:"Saw you yesterday!",meta:"Fri 08:20",body:"her: \"I saw you last night outside the station with a huge orange backpack! Are you doing deliveries?\"\nMarco: \"Shh. Don't tell anyone.\"\nher: \"My lips are sealed. But come back to the gym, okay?\""},
   {id:"s7",g:"Direct messages",title:"@laura_m_88",sub:"Hey handsome",meta:"Mon 23:02",body:"\"Hey handsome, do we know each other?\"\nMarco never replied. The profile has 2 followers and no photos."}],
  mail:[
   {id:"m1",title:"FitClub",sub:"Your membership has expired",meta:"1 July",body:"Hi Marco,\nyour membership expired on 30 June and has not been renewed.\nReactivate it at reception: in October the first month is free."},
   {id:"m2",title:"Credifin",sub:"Reminder: instalment 5 of 36",meta:"10 October",body:"Dear Marco Berti,\nthis is a reminder that instalment 5 of 36 of personal loan no. 40718, €262.00, is due on 15 October."},
   {id:"m3",title:"Rapido",sub:"Your weekly summary",meta:"13 October",body:"Week of 6 to 12 October.\nShifts completed: 3. Deliveries: 41. Tips: €24.50.\nPaid into your account: €286.50."},
   {id:"m4",title:"Lella Flowers",sub:"Order confirmation no. 2291",meta:"12 October",body:"Bouquet of red roses.\nDelivery Saturday 18 October, 12:30, on Via Murri.\nCard: \"Best wishes, with love\"."},
   {id:"m6",title:"Studio Monti",sub:"Appointment reminder",meta:"8 October",body:"Dear Marco,\na reminder of our meeting on Thursday 9 October at 18:00 to review the repayment plan.\nPlease bring your latest payslips.\nDr Elena Monti, debt advisor."},
   {id:"m5",title:"Trattoria ai Colli",sub:"Booking confirmed",meta:"14 October",body:"Table for two, Saturday 25 October at 20:30.\nCustomer note: \"Quiet table please, I need to talk about something important.\""}],
  map:[
   {id:"g1",g:"Timeline · Thursday 16",title:"Roveri industrial zone",sub:"19:58 · 9 minutes",meta:"Stop",body:"Warehouses and depots. No name recorded for this stop.\nFrom home: 12 minutes by scooter."},
   {id:"g2",g:"Timeline · Thursday 16",title:"Central Station and old town",sub:"20:10 - 23:48",meta:"15 short stops",body:"15 stops of 2 to 5 minutes, all at different addresses: Via dell'Indipendenza, Piazza Maggiore, the ring roads, Bolognina."},
   {id:"g3",g:"Timeline · Thursday 16",title:"Bolognina, near Via Matteotti",sub:"22:40 · 24 minutes",meta:"Stop",body:"The longest stop of the evening. Residential area, with shops and restaurants at street level."},
   {id:"g4",g:"Timeline · Thursday 16",title:"Home, San Donato district",sub:"00:19",meta:"Arrival",body:"Back home at 00:19."},
   {id:"g6",g:"Timeline · Monday 13",title:"Casalecchio di Reno",sub:"19:52 · 4 minutes",meta:"Stop",body:"Four-minute stop in a residential area, then straight back towards San Donato."},
   {id:"g5",g:"Saved places",title:"FitClub, Santo Stefano district",sub:"Last visit: 28 June",meta:"Saved",body:"Last recorded visit: 28 June."}],
  bank:[
   {id:"b1",g:"October",title:"Credifin, instalment",sub:"15 Oct · − €262.00"},
   {id:"b2",g:"October",title:"Rapido Srl, payment",sub:"14 Oct · + €286.50"},
   {id:"b3",g:"October",title:"Lella Flowers",sub:"12 Oct · − €35.00"},
   {id:"b3b",g:"October",title:"Studio Monti, consultation",sub:"9 Oct · − €60.00"},
   {id:"b4",g:"October",title:"Rapido Srl, payment",sub:"7 Oct · + €301.00"},
   {id:"b5",g:"October",title:"Logistica Nord, salary",sub:"5 Oct · + €1,540.00"},
   {id:"b6",g:"September",title:"Rapido Srl, payment",sub:"30 Sep · + €274.00"},
   {id:"b6b",g:"September",title:"Rapido Srl, payment",sub:"23 Sep · + €292.00"},
   {id:"b6c",g:"September",title:"Logistica Nord, salary",sub:"19 Sep · + €1,540.00"},
   {id:"b6d",g:"September",title:"Rapido Srl, payment",sub:"16 Sep · + €255.50"},
   {id:"b7",g:"September",title:"Credifin, instalment",sub:"15 Sep · − €262.00"},
   {id:"b7b",g:"September",title:"Rapido Srl, backpack replacement",sub:"9 Sep · − €40.00"},
   {id:"b8",g:"June",title:"Credifin, payment",sub:"15 Jun · + €8,000.00"},
   {id:"b9",g:"June",title:"Officina Berti di D. Berti, transfer",sub:"16 Jun · − €8,000.00"},
   {id:"b10",g:"June",title:"FitClub, last monthly fee",sub:"1 Jun · − €39.00"}],
  rider:[
   {id:"r1",title:"Your profile",sub:"Active rider",meta:"Rapido · home delivery",body:"Marco B. Rider since 2 June. Rating 4.9.\nVehicle: scooter. Thermal backpack no. 318.\nArea manager: V. Conte."},
   {id:"r2",title:"October shifts",sub:"Tuesday, Thursday and one evening of choice",meta:"Calendar",body:"Tuesday 14: 8 PM to midnight, 14 deliveries.\nThursday 16: 8 PM to midnight, 15 deliveries.\nDepot: Roveri industrial zone."},
   {id:"r4",title:"Customer messages",sub:"Camilla R., Via Saragozza",meta:"Chat",body:"Camilla R., fourth floor · Tue 21:14: \"You again, my favourite rider! Next time come up for a coffee?\"\nMarco · Tue 21:15: \"Thanks, but I've got three more deliveries. Have a good evening.\"\nCamilla R. · Thu 21:02: \"Double tip if you come up 😉\"\nNo reply. Next delivery picked up at 21:06."},
   {id:"r3",title:"Thursday 16 orders",sub:"15 deliveries",meta:"History",body:"22:40 pickup at Pizzeria La Luna Storta, in Bolognina near Via Matteotti: late order, 24-minute wait.\nThe other 14 orders were picked up without waiting."}],
  gym:[
   {id:"y1",title:"Membership",sub:"Not active",meta:"FitClub",body:"Status: expired.\nLast entry: 28 June, 19:10."},
   {id:"y2",title:"Support",sub:"Write to your club",meta:"FitClub",body:"For renewals and promotions please ask at the Santo Stefano club reception."}],
  cal:[
   {id:"c0",g:"October",title:"Thu 9 · M.",sub:"18:00",body:"Event repeating every two weeks.\nNote: \"Bring payslips. Don't tell anyone.\""},
   {id:"c1",g:"October",title:"Tue 14 · Gym",sub:"20:00 - 24:00",body:"Recurring event: every Tuesday and Thursday, 8 PM to midnight.\nCreated on 2 June."},
   {id:"c2",g:"October",title:"Wed 15 · R.",sub:"Reminder",body:"Monthly reminder, on the 15th of each month: \"R. 262\"."},
   {id:"c3",g:"October",title:"Sat 18 · Lunch at Franca's",sub:"13:00",body:"Via Murri, 1 PM.\nBring the flowers."},
   {id:"c4",g:"October",title:"Sat 25 · Dinner with C.",sub:"20:30",body:"Event note: \"Tell her everything. The signature, Dani, the nights out. After her mother's birthday, not before.\""},
   {id:"c5",g:"Anniversaries",title:"12 September · Anniversary",sub:"Every year",body:"Wedding with Chiara."},
   {id:"c6",g:"Anniversaries",title:"3 March · Leo's birthday",sub:"Every year",body:"Leo, the eldest nephew."}],
  web:[
   {id:"w1",g:"History",title:"how to tell your wife about a debt",sub:"Wed 23:41"},
   {id:"w2",g:"History",title:"personal loan early repayment costs",sub:"Wed 23:35"},
   {id:"w3",g:"History",title:"romantic restaurant Bologna hills",sub:"Tue 12:50"},
   {id:"w4",g:"History",title:"6th anniversary gift late",sub:"Mon 09:31"},
   {id:"w5",g:"History",title:"home deliveries how many per hour to earn",sub:"Sun 22:10"},
   {id:"w6",g:"History",title:"sleeping 5 hours a night consequences",sub:"Sat 01:12"}],
  note:[
   {id:"n1",title:"Shopping",body:"Milk, eggs, detergent.\nHidden album: same code as Leo's birthday, day and month (DDMM)."},
   {id:"n2",title:"Private",lock:"note",body:"Instalment 262 for 36 months. With three nights a week I'll pay it off in 14 months in total, not 36.\nDani can't pay anything back.\nThe code for this note is known only to whoever remembers our anniversary."}],
  tel:[
   {id:"t1",title:"Vale",sub:"Thu 19:46 · outgoing, 1 min"},
   {id:"t6",title:"Ilenia",sub:"Mon 19:28 · incoming, 1 min"},
   {id:"t7",title:"Bea",sub:"Sat 23:50 · missed"},
   {id:"t8",title:"Studio Monti",sub:"Tue 7 Oct · outgoing, 3 min"},
   {id:"t2",title:"Credifin, freephone",sub:"Wed 11:50 · missed, 2 times"},
   {id:"t3",title:"Giada",sub:"Wed 16:10 · incoming, 2 min"},
   {id:"t4",title:"Chiara",sub:"Thu 13:05 · incoming, 4 min"},
   {id:"t5",title:"Dani",sub:"Sun 20:10 · incoming, 6 min"}]
 },
 photos:[
  {id:"p1",t:"Thu 19:56",title:"Car boot",sc:"bag"},
  {id:"p2",t:"Mon 08:30",title:"Screenshot",sc:"earn"},
  {id:"p3",t:"Sun 11:02",title:"Flowers",sc:"roses"},
  {id:"p4",t:"28 Jun",title:"Locker 27",sc:"gym"},
  {id:"h1",t:"15 Jun",title:"Document",sc:"paper",lock:"album"},
  {id:"h2",t:"16 Jun",title:"Receipt",sc:"transfer",lock:"album"}],
 pins:{note:"1209",album:"0303"},lockName:{note:"Protected note",album:"Hidden album"},
 qs:[
  {q:"What time did Marco leave home on Thursday evening? Write hours and minutes.",all:["1946"],show:"At 19:46",hint:"Maps shows the arrival time at the first stop and how far it is from home.",news:"At 19:46 Marco wasn't going to the gym: the first stop of the evening is an area of warehouses, on the other side of town."},
  {q:"By then he had already lied to Chiara. What time did he send Thursday's lie? Hours and minutes.",all:["1842"],show:"At 18:42: \"Yes, legs\"",hint:"Reread Thursday's chat with Chiara, knowing where he really went.",news:"An hour before leaving he told her he was going to train. The lie is certain. What's left is to find out what it covers."},
  {q:"On Thursday at 19:46 Marco called Vale. What is Vale's first and last name?",all:["valerio","conte"],show:"Valerio Conte",hint:"The first name can be heard in a voice message. The surname is in another app, where it appears with just the initial of the first name.",news:"Vale is a man, and he's his manager. Knowing who to look for, you've recovered 4 of the 37 messages deleted from his chat: reopen it.",unlock:"vale"},
  {q:"In the recovered messages Marco explains why he deletes his chats. Which company must not find out anything?",all:["logistica","nord"],show:"Logistica Nord, his employer",hint:"Marco mentions a contract. Look for who pays his salary.",news:"Marco could lose his job: his contract with Logistica Nord bans a second job. The secrecy isn't only about Chiara."},
  {q:"A second job, then. What's the name of the place where he stayed put for 24 minutes on Thursday?",all:["luna","storta"],show:"Pizzeria La Luna Storta",hint:"Maps tells you where and when. Another app tells you what he was doing at that time.",news:"The most suspicious stop of the evening was a late order. No lover lives in Bolognina."},
  {q:"How many euros did he earn in total from that job between September and October? Add up the payments in Bank.",a:["1409","1.409","1409,00","1.409,00","1409 euro|1409 euros","1.409 euro|1,409 euros","1409€"],show:"1.409,00 €",hint:"There are five payments. Don't count the salary or the deduction.",news:"In six weeks he scraped together €1,409, sleeping five hours a night. He needs this money for something specific."},
  {q:"Where does part of that money go on the 15th of every month? Write the company's name.",any:["credifin"],show:"Credifin, a finance company",hint:"In Bank there's a payment that repeats identically every month.",news:"Marco is repaying a loan Chiara knows nothing about. It's the finance company that called the house on Wednesday."},
  {q:"How many days after starting deliveries did Marco receive that loan?",a:["13","13 giorni|13 days","tredici|thirteen","tredici giorni|thirteen days"],show:"13 days: from 2 to 15 June",hint:"The start date is in the work app's profile. The other is the finance company's first transaction.",news:"He started working evenings before he even got the money. He already knew he'd have to repay it alone."},
  {q:"The money went out again the next day. What is the full name, first and last, of the person who received it?",all:["daniele","berti"],show:"Daniele Berti, his brother",hint:"The full name is on a document in the hidden album. For the code you need a note and an anniversary.",news:"The €8,000 went to his brother Dani's garage. Marco didn't keep anything for himself."},
  {q:"Now that you know who Dani is: who is the woman who texts him at two in the morning, to Marco? Write the family relationship.",any:["cognata|sister-in-law","mogliedelfratello|brother's wife","mogliedisuofratello|brothers wife","mogliedidani|dani's wife"],show:"His sister-in-law Serena, Dani's wife",hint:"Look at who's tagged in her photo and what Marco calls Leo in the Calendar.",news:"Serena thanks him in secret and begs him to keep quiet. The \"don't tell Chiara\" is about the loan."},
  {q:"After the 15 October instalment, how many euros does he still have to pay the finance company in total?",a:["8122","8.122","8122,00","8.122,00","8122 euro|8122 euros","8.122 euro|8,122 euros","8122€"],show:"€8,122: 31 instalments of 262",hint:"The finance company's email says how many instalments there are, which one he's reached and how much each is.",news:"With interest the debt exceeds the amount received. At the contract's pace he'd be paying until mid-2028."},
  {q:"But Marco has a plan. If it works, how many fewer monthly instalments will he pay compared with the contract?",a:["22","22 rate|22 instalments","ventidue|twenty-two","ventidue rate|twenty-two instalments","22 mesi|22 months"],show:"22 fewer instalments: 14 instead of 36",hint:"The plan is in a protected note. The code is a date Chiara throws back in his face.",news:"He works three nights a week to finish in 14 months. But someone is helping him do the maths."},
  {q:"Who is the \"M.\" Marco meets on Thursdays at 18:00? Write the surname.",all:["monti"],show:"Dr Monti, debt advisor",hint:"The initial is in the Calendar. The surname appears in an email, a call and a payment.",news:"The secret Thursday appointments are with an advisor helping him get back on track. Another woman off the list."},
  {q:"That leaves the colleagues. What did Marco give Ilenia on Monday evening to earn that \"you were a sweetheart\"?",any:["passaggio|lift","strappo|ride","accompagnat|drove","portataacasa|took her home","riportataacasa|drove her home"],show:"A lift home",hint:"Ilenia explains her problem in the chat. Monday's timeline in Maps tells the rest.",news:"Ilenia's car was at the mechanic. Marco dropped her in Casalecchio and left after four minutes."},
  {q:"Of the women who text him, which one did Marco tell he's married? Write the name.",any:["bea"],show:"Bea, an ex",hint:"Look in Messages for who suggests a coffee \"like old times\".",news:"Bea has been trying again since Saturday night. Marco turned her down in one line and hasn't replied since."},
  {q:"And the customer on the fourth floor? What did Marco do on Thursday, when she offered him a double tip to come up?",o:[["a","He went up"],["b","He declined by message"],["c","He didn't reply and carried on his round"],["d","He asked to change area"]],a:"c",show:"He didn't reply",hint:"The conversation is in the delivery app, not in Messages.",news:"Camilla has been inviting him for two evenings. On Tuesday he politely declined, on Thursday he didn't even reply."},
  {q:"So who are the red roses for? Write the person's name and the age they're turning.",all:["franca","70"],show:"For Franca, Chiara's mother: 70",hint:"Follow the delivery address and day. The name is in one app, the age in another.",news:"The roses are for his mother-in-law. It's the only thing Chiara asked him to do, and he did it."},
  {q:"Who saw Marco on Thursday evening with the delivery backpack? Write the name.",any:["giada"],show:"Giada, the gym receptionist",hint:"It's not in Messages. Look through the private conversations in another app.",news:"Giada knows about the deliveries and nothing else. Her affectionate messages are those of someone trying to sell him a membership again."},
  {q:"Who is the only person outside the family who knows Marco secretly signed something?",a:["teo","l'amico teo|his friend teo","amico teo|friend teo","il suo amico teo|teo his friend"],show:"Teo, the friend covering for him",hint:"Someone is his alibi and tells him to speak up.",news:"Teo covers for him and insists he tell the truth. In the end, Marco listened."},
  {q:"When and where did Marco decide to tell Chiara everything? Write the day and the name of the restaurant.",all:["25","colli"],show:"Saturday 25 October, at Trattoria ai Colli",hint:"An event in the Calendar and a booking in Mail talk about the same evening.",news:"The table for two wasn't for another woman. It was to confess everything to Chiara, after her mother's birthday."},
  {q:"Vale, Giada, Serena, Dr Monti, Ilenia, Bea, Camilla. Which of them is Marco's lover? If none, write NONE.",a:["nessuna|none","nessuno|nobody","nessuna di loro|none of them","nessun amante|no lover","non c'è|there isn't one","non ce|no one","non ha amanti|he has no lover","non ha un'amante|he doesn't have a lover"],show:"None",hint:"For each of them you've already found out who she is and what she wants from him.",news:"Seven names, seven explanations. There's no other woman in Marco's life."},
  {q:"The verdict for Chiara.",o:[["t","Cheating"],["n","Not cheating"],["a","Hiding something else"]],a:"a",show:"Hiding something else",hint:"There's no other person, but there's something Chiara doesn't know.",news:""}],
 win:{title:"Marco isn't cheating. He's hiding a debt.",
  steps:["He hasn't set foot in the gym since 30 June. Since June he's been a rider for Rapido three nights a week, and Vale is Valerio Conte, the shift manager.","On 15 June he borrowed €8,000 from a finance company and the next day passed it on to his brother Dani's garage, which isn't paying anything back.","The 2 AM woman is Serena, his sister-in-law. Giada is the gym receptionist, Dr Monti a debt advisor, Ilenia a colleague he gave a lift to. Bea is an ex he turned down, Camilla a customer he didn't reply to. The roses are for his mother-in-law.","The 24-minute stop in Bolognina was a late order at a pizzeria.","Marco had already booked a table for Saturday 25 October: he wanted to tell her everything."],
  end:"Chiara reads the report without a word. Then: \"Eight thousand euros. And for five months he'd rather let me believe the worst.\" She puts the phone back on the nightstand. On Saturday the 25th, at dinner, she'll let him speak first."}
};
EPISODES[1]=EP1;
LIB.tune(1,e=>{
 LIB.clean(e);
 e.map=LIB.city("Bologna",[[40,52,"Bolognina"],[132,132,"Centre"],[276,132,"San Donato"],[40,232,"Casalecchio"],[300,40,"Roveri"],[200,200,"Santo Stefano"]],[]);
 e.lists.rider.find(x=>x.id==="r3").lock="rid";
 e.pins={album:"0303",rid:"0318",note:"2640"};
 e.locks={album:{hint:"The eldest nephew's birthday (DDMM)."},rid:{name:"Protected orders",hint:"The number of my backpack, with a zero in front."},note:{hint:"The tens of the instalment, then the minutes of that pizzeria pickup."}};
 e.spots=[
  {id:"s1",x:62,y:70,label:"La Luna Storta",title:"Pizzeria La Luna Storta",sub:"Bolognina · ★ 3.9",body:"Review: \"Good pizzas, but the riders wait outside for up to twenty minutes. Poor lads.\""},
  {id:"s2",x:160,y:120,label:"Studio Monti",title:"Studio Monti",sub:"Debt and loan advice · ★ 4.8",body:"Review: \"The doctor helped me get out of a loan without my wife knowing. Then I told her myself.\""},
  {id:"s3",x:200,y:212,label:"FitClub",title:"FitClub",sub:"Santo Stefano · ★ 4.2",body:"Badge entry. Open until 11 PM."},
  {id:"s4",x:300,y:150,label:"Officina Berti",title:"Officina Berti",sub:"Closed",body:"Shutter down. A sign: \"Closed for stocktaking until further notice\"."}];
 LIB.hints(e,["The phone remembers where it stopped, and when.","What did he say at home, that evening?","A voice, and a surname somewhere people work.","Someone pays him a different salary.","Where did he stay longest, and doing what?","Only count what comes from that job.","Every month, on the same day, the same amount goes out.","Compare two dates: when he started and when the loan arrived.","The next day the money went out again to someone in the family.","A family photo tells you who's who.","The finance company keeps count.","Marco has a plan, written down and locked.","An initial every two weeks.","A colleague asked for help.","An old friend suggested a coffee.","A customer tried her luck.","Red roses, but for whom?","Someone saw him with the backpack.","Someone is his alibi.","An evening booked to tell everything.","Go back over who they all are.","What is Marco hiding from Chiara?"]);
});
})();
