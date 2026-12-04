/* Difficoltà crescente. In ogni categoria i casi 1-5 restano come sono;
   6-10 = livello 1, 11-15 = livello 2, 16-20 = livello 3.
   Aggiunge contenuti realistici di contorno (chat, mail, note, chiamate, segreteria, banca, calendario, foto)
   in modo deterministico per caso, così gli indizi veri sono sepolti nel rumore.
   Le note contengono anche numeri a quattro cifre che NON sono i codici del caso. */
(function(){
if(typeof EPISODES==="undefined"||typeof LIB==="undefined")return;
const rng=s=>()=>{s=(s*1103515245+12345)&0x7fffffff;return s/0x7fffffff;};
const pick=(r,a)=>a[Math.floor(r()*a.length)];
const shuffle=(r,a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const DAYS=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const hh=r=>String(7+Math.floor(r()*15)).padStart(2,"0")+":"+String(Math.floor(r()*60)).padStart(2,"0");
const day=r=>pick(r,DAYS)+" "+hh(r);

const CHATS=[
 ["Mum","",[[0,"Have you eaten?"],[1,"Yes Mum"],[0,"Coming for lunch on Sunday? I'm making lasagne"],[1,"We'll see, I'll let you know"],[0,"Remember to call your aunt, it's her birthday"],[0,"Have you seen how cold it is? Wrap up"]]],
 ["Building","Group",[[0,"Administrator: Thursday 8 to 12 no water due to works"],[0,"Mrs Bruno: someone left their bike in the hallway again"],[0,"Ferri apt. 4: who parked in front of the driveway?"],[1,"Not me"],[0,"Administrator: meeting on the 12th, agenda on the noticeboard"],[0,"Mrs Bruno: the lift is making a strange noise"]]],
 ["Courier","",[[0,"Your parcel is out for delivery today between 2 and 6 PM"],[0,"Nobody at the intercom. Leave it with the neighbour?"],[1,"Yes thanks, second floor"],[0,"Delivered"]]],
 ["Wednesday five-a-side","Group",[[0,"Who's in on Wednesday?"],[0,"I'm in"],[1,"In"],[0,"We're 9, need one more"],[0,"I'll bring the new ball"],[0,"Pitch 2 at 9 PM, don't be late"]]],
 ["Aunt Pina","",[[0,"Best wishes to you and the family"],[1,"Thanks Auntie, big hug"],[0,"When are you coming to visit?"],[0,"I sent you the aubergine parmigiana recipe"]]],
 ["Gym","",[[0,"Reminder: your membership expires at the end of the month"],[0,"New pilates class on Tuesdays at 7 PM"],[1,"Can I move Thursday's session?"],[0,"Sure, I'll put you down for Friday at 6 PM"]]],
 ["Dentist","Practice",[[0,"A reminder of your cleaning appointment"],[1,"Confirmed"],[0,"Thanks, see you soon"]]],
 ["Moretti Garage","",[[0,"The car is ready, you can come after 5 PM"],[1,"How much do I owe you?"],[0,"Service plus brake pads, 280"],[1,"Fine, I'll come tomorrow"]]],
 ["High-school friends","Group",[[0,"So, this dinner? We've been talking about it for three months"],[0,"Does Saturday the 18th work for everyone?"],[1,"Works for me"],[0,"Not me, my cousin's wedding"],[0,"The 25th then"],[0,"I'll book, the usual pizzeria"]]],
 ["Dad","",[[0,"I left the cellar keys under the doormat"],[1,"Thanks Dad"],[0,"Did you catch the match?"],[0,"I'll come by tomorrow to fix the shutter"]]],
 ["Physio","",[[0,"Exercises to do every morning, I'll send you the video"],[1,"Got it"],[0,"See you Tuesday"]]],
 ["Work · office","Group",[[0,"Meeting moved to 3 PM"],[0,"Who took the charger from room B?"],[1,"Me, I'll bring it back"],[0,"Remember to enter your holidays by Friday"],[0,"There's cake in the kitchen, it's Sara's birthday"]]],
 ["Brother","",[[0,"Can I borrow the drill?"],[1,"I'll leave it at Mum's"],[0,"Great. You around Saturday for Dad's birthday?"],[1,"Of course"]]],
 ["Neighbour","",[[0,"They left a parcel of yours with me"],[1,"Thanks, I'll come by tonight"],[0,"I also watered your plants, they were dry"]]],
 ["Bank","Alerts",[[0,"App accessed from a new device"],[0,"Card charge: Supermarket, €64.30"],[0,"Your statement is available"]]],
 ["Hairdresser","",[[0,"Confirming Saturday at 10"],[1,"Perfect"],[0,"If you'd like it earlier, a 9 o'clock slot has opened up"]]],
 ["Friend","",[[0,"So? How did it go?"],[1,"I'll tell you in person"],[0,"Come on, I'm curious"],[0,"Coffee tomorrow?"],[1,"8 o'clock at the usual bar"]]],
 ["Travel agency","",[[0,"Here's the quote for the week in Puglia"],[1,"Thanks, I'll think about it"],[0,"The price is locked until Friday"]]]
];
const MAILS=[
 ["Supermarket newsletter","This week's offers","30% off pasta and detergents. Valid until Sunday."],
 ["Energia Casa","Your bill is available","Amount: €87.40. Due: the 28th of the month. Direct debit active."],
 ["Shipping","Your order has shipped","Expected delivery within 2 working days. Tracking code available in the app."],
 ["Town hall","Waste tax payment notice","Second instalment due. Pay by the 16th to avoid penalties."],
 ["Streaming","New releases this month","Three new series and a premiere film. Enjoy."],
 ["Insurance","Car policy renewal","Your policy expires in 30 days. Renew online in a few minutes."],
 ["Online bookshop","You might like","Based on your purchases: Italian crime novels, paperback."],
 ["Phone carrier","You're almost out of data","You've used 90% of your data. Activate the extra add-on."],
 ["Bank","Important notice","We've updated your account terms. No action required."],
 ["Gym","We miss you!","We haven't seen you in two weeks. Come back with a friend: the first class is free."],
 ["Unknown","You've won a voucher!","Click here to claim your 500 euro voucher. Offer valid 24 hours."],
 ["HR office","This month's payslip","Your payslip is available in the reserved area."],
 ["Optician","Time for a check-up","It's been two years since your last eye test."],
 ["Trains","Ticket purchased","Return, seat 7A. Remember to check in."],
 ["Pharmacy","Your order is ready","You can pick it up at the pharmacy from tomorrow."]
];
const NOTES=[
 ["Shopping","milk\nbread\neggs\ncoffee\ndish soap\napples"],
 ["To do","pay car tax\ncall plumber\ngift for Marco\nrenew ID card"],
 ["Tiramisù recipe","4 eggs\n500 g mascarpone\nladyfingers\ncoffee\nunsweetened cocoa"],
 ["Films to watch","the one Luca recommended\nthe Spanish series\nthe ocean documentary"],
 ["Christmas gifts","Mum: scarf\nDad: book\nnephews: lego"],
 ["Sizes","shoes 42\njacket M\ntrousers 48"],
 ["Holiday ideas","Sardinia in June?\nPrague in October\nmountain weekend"],
 ["Books","finish the one on the nightstand\nbuy the new crime novel"]
];
const CODE_NOTES=[["Garage gate","Gate code: #"],["Bike","Bike lock: #"],["Guest Wi-Fi","Network: HOME_guests\nPassword: luna#"],["Mailbox","Combination: #"],["Home alarm","Code: # (change it!)"],["Gym locker","no. 31, combination #"],["Building door","Keypad: #"]];
const TEL=["Mum","Dad","Unknown number","Office","Moretti Garage","Dental practice","Courier","Brother","Friend","Bank","Call centre","Neighbour","Aunt Pina"];
const VOICE=[
 ["Voicemail · Dental practice","Good morning, we're calling to move Thursday's appointment. Please call us back when you can."],
 ["Voicemail · Unknown number","Hello, we're contacting you about a fibre offer, we'll call back."],
 ["Voicemail · Mum","It's me, you never answer. Call me back when you can, nothing serious."],
 ["Voicemail · Moretti Garage","The car is ready, you can come and pick it up."],
 ["Voicemail · Courier","I have a parcel for you, I'll come back tomorrow morning."],
 ["Voicemail · Office","Hi, it's about tomorrow's meeting: it's moved to ten."]
];
const BANK=[["Supermarket","− 64,30 €"],["Petrol","− 50,00 €"],["Pharmacy","− 18,40 €"],["Bar","− 3,20 €"],["Streaming subscription","− 12,99 €"],["Restaurant","− 46,00 €"],["Incoming transfer","+ 120,00 €"],["Withdrawal","− 100,00 €"],["Online shop","− 29,90 €"],["Electricity bill","− 87,40 €"]];
const CAL=[["Dentist","10:30"],["Dinner at Mum's","20:00"],["Five-a-side","21:00"],["Building meeting","18:30"],["Car service","8:30"],["Auntie's birthday","all day"],["Gym","19:00"],["Parent-teacher meeting","17:00"]];
const WEB=["weather tomorrow","pharmacy on duty hours","parmigiana recipe","football results","how to get wine out","flight deals","english translation","petrol price today","what's on tv tonight","shops open sunday"];
const PHOTOS=[["#c9b79a","🍝","Sunday lunch"],["#9cc7d6","🌅","Sunset from the balcony"],["#7a9a5a","🐶","The neighbours' dog"],["#e9e2d6","☕","Breakfast at the bar"],["#33658a","🏟️","At the stadium"],["#a8c3a0","🌳","Walk in the park"],["#d9a46b","🎂","Office birthday"],["#55606b","🚗","Parking spot, to remember where"]];

LIB.hard=(n,tier)=>{const e=EPISODES[n];if(!e||e._hard)return;e._hard=tier;
 const r=rng(n*7919+tier*31);const has=id=>(e.apps||[]).some(a=>a[0]===id);
 const used=new Set(Object.values(e.pins||{}).map(String));
 const code=()=>{let c;do{c=String(1000+Math.floor(r()*9000));}while(used.has(c));used.add(c);return c;};
 // chat di contorno, mescolate tra quelle vere
 if(e.chats){const add=shuffle(r,CHATS).slice(0,3+tier*3).map((c,i)=>({id:"x"+i,name:c[0],sub:c[1],m:c[2].slice(0,3+tier+Math.floor(r()*2)).map(x=>[day(r),x[0],(x[0]===0&&/^(Mamma|Papà|Zia Pina|Amica|Fratello|Vicina|Mum|Dad|Aunt Pina|Friend|Brother|Neighbour)$/.test(c[0])&&r()<.55?"(voice) ":"")+x[1]])}));
  const all=e.chats.slice();for(const c of add)all.splice(1+Math.floor(r()*all.length),0,c);e.chats=all;
  // chiacchiere più vecchie in cima alle chat vere: l'indizio non è più il primo messaggio
  const small=[[0,"You there?"],[1,"Yes, go ahead"],[0,"Nothing, I'll call you later"],[1,"Ok"],[0,"Morning"],[1,"Morning!"],[0,"Seen the weather?"],[1,"Rain all day"],[0,"Thanks again for yesterday"],[1,"Don't mention it"]];
  for(const c of e.chats){if(String(c.id).startsWith("x")||!c.m||c.lock)continue;const k=tier*2;const pre=[];for(let i=0;i<k;i++){const s=small[(i+n)%small.length];pre.push(["last wk",s[0],s[1]]);}c.m=pre.concat(c.m);}}
 const L=e.lists=e.lists||{};
 if(has("mail")){L.mail=L.mail||[];const add=shuffle(r,MAILS).slice(0,2+tier*3).map((m,i)=>({id:"xm"+i,title:m[0],sub:m[1],meta:pick(r,DAYS),body:m[2]}));L.mail=shuffle(r,L.mail.concat(add));}
 if(has("note")){L.note=L.note||[];const add=shuffle(r,NOTES).slice(0,1+tier).map((x,i)=>({id:"xn"+i,title:x[0],body:x[1]}));
  shuffle(r,CODE_NOTES).slice(0,tier+(tier>1?1:0)).forEach((x,i)=>add.push({id:"xc"+i,title:x[0],body:x[1].replace("#",code())}));
  L.note=shuffle(r,L.note.concat(add));}
 if(has("tel")){L.tel=L.tel||[];const add=[];for(let i=0;i<3+tier*4;i++){const who=pick(r,TEL);add.push({id:"xt"+i,title:who,sub:day(r)+" · "+pick(r,["incoming","outgoing","persa"])+(r()<.6?", "+(1+Math.floor(r()*9))+" min":"")});}
  if(tier>=2)shuffle(r,VOICE).slice(0,tier).forEach((v,i)=>add.push({id:"xv"+i,title:v[0],sub:day(r),body:v[1]}));
  L.tel=L.tel.concat(add);}
 if(has("bank")){L.bank=L.bank||[];const add=shuffle(r,BANK).slice(0,2+tier*2).map((b,i)=>({id:"xb"+i,g:"Transactions",title:b[0],sub:pick(r,DAYS)+" · "+b[1]}));L.bank=L.bank.concat(add);}
 if(has("cal")){L.cal=L.cal||[];const add=shuffle(r,CAL).slice(0,1+tier).map((c,i)=>({id:"xk"+i,g:"Other plans",title:c[0],sub:c[1],body:""}));L.cal=L.cal.concat(add);}
 if(has("web")){L.web=L.web||[];const add=shuffle(r,WEB).slice(0,2+tier*2).map((w,i)=>({id:"xw"+i,g:"History",title:w,sub:day(r)}));L.web=shuffle(r,L.web.concat(add));}
 if(e.photos&&e.scenes){shuffle(r,PHOTOS).slice(0,tier).forEach((p,i)=>{const k="x"+i;e.scenes[k]=()=>LIB.obj(p[0],p[1],p[2]);e.photos.splice(Math.floor(r()*e.photos.length),0,{id:"xp"+i,t:pick(r,DAYS),title:p[2],sc:k});});}
 // false piste "sospette" ma innocenti (livelli 2-3): segreti che sembrano colpe e non lo sono
 if(tier>=2&&e.chats){const FL=[
   {id:"xs1",name:"Michela",sub:"",m:[["Sat 22:40",0,"Remember, nobody must know anything about it"],["Sat 22:41",1,"Don't worry, my lips are sealed"],["",2,"1 message deleted."],["Sun 10:02",0,"So Friday at 9 PM at my place, come in the back way so he doesn't see you"],["Sun 10:05",1,"Ok. Deleting everything"],["Fri 23:50",0,"What a night! Ste's surprise party went perfectly 🎉"]]},
   {id:"xs2",name:"Unknown number",sub:"",m:[["Wed 7:12",0,"I've got the keys, I'll come when nobody's home"],["Wed 7:15",1,"Yes, after 9 the house is empty"],["Wed 18:30",0,"Done. Boiler invoice in the mailbox. Ferretti Plumbing"]]},
   {id:"xs3",name:"Roby",sub:"",m:[["Thu 13:01",0,"Did you take out the money?"],["Thu 13:20",1,"Yes, 500 in cash like you said"],["Thu 13:21",0,"Perfect, I'll take it to him tomorrow"],["Mon 9:00",0,"The mechanic said 500 settles everything, thanks for the loan!"]]}];
  shuffle(r,FL).slice(0,tier-1).forEach(c=>{const all=e.chats;all.splice(1+Math.floor(r()*all.length),0,c);});}
 if(e.timer)e.timer+=tier*300;
};
for(let n=1;n<=80;n++){const k=(n-1)%20+1;if(k>=6&&EPISODES[n])LIB.hard(n,k<=10?1:k<=15?2:3);}
})();
