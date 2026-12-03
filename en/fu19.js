(function(){
/* Furti 19: Le buste degli sposi (Sorrento). Soluzione: Dario Sorrentino, il fotografo ufficiale.
   Durante il taglio della torta (23:10) smette di scattare dalle 23:09 alle 23:21 (la torta la riprende l'assistente), porta la scatola nel furgone dello studio (uscita 23:12, rientro 23:19). A settembre, stesso fotografo, stessa villa, era sparita un'altra scatola.
   False piste: il cameriere Gaetano (uscito alle 22:30) e il cugino Lello (debiti di gioco; assente alla torta perché era andato in farmacia per le medicine della zia).
   Codici: album = 2255; registro parcheggio = 24 tavoli + tavolo 01 = 2401; nota = 09 (ultimo scatto prima del buco) + 19 (rientro del furgone) = 0919. */
const SC={
 tav:()=>LIB.obj("#f0d9a0","🎁","The envelope box, table at the entrance · 22:55"),
 tor:()=>LIB.group(6,"Guests' photo · 23:10 · cutting the cake","#7a3b5a"),
 sps:()=>LIB.two("#9cc7d6","#f2f2f2","#2b3a55","Antonio and me, saying \"I do\""),
 vuo:()=>LIB.obj("#c9b79c","🪑","The table at the entrance · 23:40 · empty"),
 far:()=>LIB.doc("Receipt · sent by Lello","#2f6b4f",["Duty pharmacy","Saturday 23:20","over-the-counter medicines","(for Aunt Carmela)"]),
 gal:()=>LIB.doc("Official photo preview · Studio Sorrentino","#33658a",["DSC_0411 · 23:08","DSC_0412 · 23:09","DSC_0413 · 23:21","(no photos of the cake cutting)"]),
 cam:()=>LIB.doc("On-call waiter · shift","#55606b",["Gaetano","end of shift: 22:30","signed out","(venue's sheet)"])
};
const MAP=LIB.city("Sorrento",[[40,52,"Centre"],[132,132,"Villa Le Terrazze"],[276,132,"Marina"],[40,232,"Main road"],[300,40,"Hills"],[200,200,"Gulf"]],[],[["M0 214Q200 176 400 226",60]]);

LIB.add(59,["The newlyweds' envelopes","Francesca and Antonio want to know who took the box with the envelopes","Sorrento"],{
 map:MAP,scenes:SC,owner:"Francesca De Luca",time:"13:00",date:"Sun 23 Nov",homeDate:"Sunday 23 November",
 appIds:"msg tel mail gal map cal note web",
 late:"Francesca and Antonio are leaving for their honeymoon. She needs her phone for the tickets.",
 brief:"On Saturday, at Francesca and Antonio's wedding at a villa in Sorrento, the box with the guests' envelopes disappeared. Nobody can say when. Francesca, 30, has given you her phone: it has hundreds of photos from the evening, sent by everyone.",
 quote:"\"Everyone says it was the on-call waiter, the one who left before the end. Antonio, on the other hand, is afraid it was his cousin Lello, who has gambling debts and wasn't there for the cake. I don't want to accuse anyone. The photos are there, minute by minute. You look at them.\"",
 locks:{
  album:{hint:"The last time someone photographed it on the table."},
  par:{name:"Car park log",hint:"How many tables there were, then ours."},
  note:{hint:"When he stopped shooting, then when his van came back."}},
 chats:[
  {id:"inv",name:"Wedding photos",sub:"Guests' group",m:[
   ["Sat 22:55",0,"Aunt Rita: What a lovely envelope box! (photo)"],
   ["Sat 23:10",0,"Mum: CUTTING THE CAKE ❤️ (photo)"],
   ["Sat 23:40",0,"Aunt Rita: But where's the box?"]]},
  {id:"lel",name:"Lello",sub:"Antonio's cousin",m:[
   ["Sat 21:30",0,"Franci, can I borrow your phone for a sec? Mine's dead, I need to look something up."],
   ["Sat 23:13",0,"Franci sorry, I'm dashing to the pharmacy for Aunt Carmela, she left her medicines at home. Back soon, I'll miss the cake, forgive me."],
   ["Sun",0,"I'm sending you the pharmacy receipt, so you don't think badly of me. I know what people say about me."]]},
  {id:"dar",name:"Dario · photographer",sub:"Studio Sorrentino",m:[
   ["Sun 10:00",0,"Francesca, here's the photo preview! The final ones within a month."],
   ["Sun 10:05",1,"Dario, but the cake cutting? There isn't a single photo!"],
   ["",2,"1 message deleted."],
   ["Sun 10:20",0,"Ciro, my assistant, filmed the cake. At that moment I had to move the van, it was blocking my way out.","dar"]]},
  {id:"vil",name:"Villa Le Terrazze",sub:"",m:[
   ["Sun",0,"Mrs De Luca, the waiter Gaetano finished his shift at 22:30 and signed out. We're also emailing you the attended car park log."]]},
  {id:"ant",name:"Antonio",sub:"Husband",m:[
   ["Sun",0,"Love, Lello owes money to half of Napoli for betting. I'm afraid it was him."]]}
 ],
 lists:{
  web:[
   {id:"w1",g:"History · Saturday",title:"betting debts what happens if I don't pay",sub:"21:32",body:"Search made on your phone at 21:32."},
   {id:"w2",g:"History · Saturday",title:"duty pharmacy Sorrento",sub:"23:12",body:"Search made on your phone: Lello was still using it."}],
  mail:[
   {id:"m1",title:"Villa Le Terrazze",sub:"Evening programme",meta:"ottobre",body:"22:30 on-call waiters finish service.\n23:10 cutting the cake.\n23:30 fireworks."},
   {id:"m2",title:"Villa Le Terrazze",sub:"Attended car park log",meta:"domenica",lock:"par",body:"Saturday evening:\n23:12 · out · Studio Sorrentino van\n23:14 · out · R. Esposito's car (Lello)\n23:19 · back in · Studio Sorrentino van\n23:31 · back in · R. Esposito's car"}],
  map:[
   {id:"g1",g:"Places",title:"Villa Le Terrazze",sub:"Sorrento",body:"Attended car park below the villa."}],
  cal:[
   {id:"c1",g:"Saturday",title:"Our wedding",sub:"",body:""}],
  note:[
   {id:"n1",title:"To do",body:"Pay the photographer's balance\nThank Aunt Rita for the photos"},
   {id:"n2",title:"Written by Antonio last night",lock:"note",body:"I was wrong to suspect Lello. He was at the pharmacy for Aunt Carmela, there's the receipt.\nThe photographer stopped shooting at 23:09 and started again at 23:21: right during the cake, the most important photo.\nHis van leaves at 23:12 and comes back at 23:19.\nAnd in September, same villa, same photographer, another box disappeared.\nWe're not paying him the balance."}],
  tel:[
   {id:"t1",title:"Antonio",sub:"Sun 9:00 · incoming, 20 min"}]
 },
 spots:[
  {id:"s1",x:150,y:140,label:"Villa Le Terrazze",title:"Villa Le Terrazze",sub:"Wedding venue · ★ 4.5",body:"24 tables, bride and groom's table no. 1.\nReview from September: \"At our wedding the envelope box disappeared during the cake cutting. Nobody understood how. The photographer was the same one who always works here.\""},
  {id:"s2",x:60,y:226,label:"Car park",title:"Attended car park",sub:"Below the villa",body:"The attendant logs every entry and exit, plate and time."},
  {id:"s3",x:276,y:120,label:"Duty pharmacy",title:"Duty pharmacy",sub:"Open all night · ★ 4.8",body:"Review: \"On Saturday around 23:20 there was a young man in a suit and tie, in a rush, for an aunt. Very polite.\""},
  {id:"s4",x:310,y:40,label:"Studio Sorrentino",title:"Studio Sorrentino",sub:"Wedding photographer · ★ 3.6",body:"Review: \"Lovely photos, but delivered a year late. He always says he has money problems.\""}],
 photos:[
  {id:"p1",t:"18:00",title:"\"I do\"",sc:"sps"},
  {id:"p2",t:"22:55",title:"The envelopes",sc:"tav"},
  {id:"p3",t:"23:10",title:"The cake",sc:"tor"},
  {id:"p4",t:"23:40",title:"Empty",sc:"vuo"},
  {id:"p5",t:"Sun",title:"Shift",sc:"cam"},
  {id:"h1",t:"Sun",title:"From Lello",sc:"far",lock:"album"},
  {id:"h2",t:"Sun",title:"Preview",sc:"gal",lock:"album"}],
 pins:{album:"2255",par:"2401",note:"0919"},
 events:[{id:"a",q:3,kind:"sms",from:"Dario · photographer",text:"Francesca, no rush on the balance, eh. Enjoy your trip. And don't think too much about that box, maybe it'll turn up."},
         {id:"b",q:8,kind:"call",from:"Ciro",lines:["\"Good morning, I'm Ciro, the photographer's assistant. I wanted to send you the video of the cake.\"","\"Dario? No, he wasn't there during the cake. He told me to film everything myself, he had to do something at the van.\"","\"Odd, it's the moment he never misses.\""]}],
 qs:[
  {t:"22:55",q:"At what time was the box photographed on the table for the last time?",all:["2255"],show:"At 22:55",hint:"The guests photograph everything.",news:"At 23:40 it was gone."},
  {t:"22:30",q:"At what time did the waiter Gaetano finish his shift?",all:["2230"],show:"At 22:30",hint:"The venue has a signed sheet.",news:"Before the box disappeared. One false trail falls away."},
  {t:"23:10",q:"At what time was the cake cut?",all:["2310"],show:"At 23:10",hint:"The evening had a programme.",news:"Everyone around the cake, all eyes in one direction."},
  {t:"Lello",q:"Who's missing from the guests' photos of the cake cutting?",any:["lello","cugin|cousin"],show:"Lello, Antonio's cousin",hint:"Look at who isn't smiling in that photo.",news:"The one with the debts. But where was he?"},
  {t:"farmacia",q:"Where had Lello gone?",any:["farmac|pharmac","medicin|medicine"],show:"To the pharmacy, for Aunt Carmela's medicines",hint:"He wrote it himself, and then sent proof.",news:"Receipt from 23:20. The second false trail falls away."},
  {t:"23:09",q:"In the official photo preview, at what time is the last shot before the gap?",all:["2309"],show:"At 23:09. The next one is at 23:21",hint:"The photographer sent a preview. The most important moment is missing.",news:"Twelve minutes without shots, during the cake. Now you've recovered the message Dario sent and then corrected.",unlock:"dar"},
  {t:"Ciro",q:"Who filmed the cake cutting instead of the photographer?",any:["ciro","assistent|assistant","video"],show:"Ciro, his assistant",hint:"The photographer justified himself.",news:"\"I had to move the van.\""},
  {t:"23:12",q:"At what time did the studio's van leave the car park?",all:["2312"],show:"At 23:12, back at 23:19",hint:"Whoever looks after the cars keeps a log, locked.",news:"Seven minutes. Enough time to take a box and come back."},
  {t:"settembre",q:"When had another envelope box already disappeared at the same villa, with the same photographer?",any:["settembr|september"],show:"In September",hint:"The previous couple left a review.",news:"Same moment: the cake cutting."},
  {t:"saldo",q:"In the protected note, what do they decide not to pay?",any:["sald|balance","fotograf|photographer"],show:"The photographer's balance",hint:"Antonio wrote that night.",news:""},
  {t:"d",q:"Who took the envelopes?",o:[["g","Gaetano, the waiter"],["l","Lello, the cousin"],["d","Dario, the official photographer"],["r","Aunt Rita"],["v","The villa's staff"]],a:"d",show:"Dario, the photographer",hint:"Who's always there but never appears in the photos?",news:""}],
 win:{title:"The envelopes were taken by Dario, the photographer.",
  steps:["At 22:55 the box was on the table. Gaetano had left at 22:30.","Lello wasn't at the cake: he was at the pharmacy for his aunt, receipt from 23:20.","The photographer took no shots from 23:09 to 23:21, right during the cake cutting: his assistant filmed it.","The studio's van left at 23:12 and came back at 23:19.","In September, same villa and same photographer, another box had disappeared."],
  end:"Before leaving, Antonio goes to Studio Sorrentino with the lawyer. The box is still in the van, closed, under a tarp. In a drawer at the studio there's another one, the one from September. The newlyweds leave. Lello takes Aunt Carmela to return the September box to its rightful owners."}
});
})();
