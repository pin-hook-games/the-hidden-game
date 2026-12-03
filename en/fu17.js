(function(){
/* Furti 17: Backstage (Milano). Soluzione: Pina Ferraro, la sarta storica della casa di moda.
   Le hanno appena comunicato la fine del contratto dopo trent'anni. Nel fine settimana cuce per Atelier Rho: ha fatto uscire 12 capi in due portabiti di Rho, «non segnarli, li conto io», con un corriere prenotato dalla sua sartoria. Li vende la nipote Martina su @archivio.mi.
   False piste: la modella Ines (abito preso con permesso) e la stylist Greta (vende vintage, ma alle 21 era all'after party, fotografata).
   Codici: album = 2040; mail corriere = 14 in uscita + 12 previsti = 1412; nota = 30 (minuti del ritiro) + 07 (giorni del profilo) = 3007. */
const SC={
 bac:()=>LIB.group(6,"Backstage, 20:40: the garments are hanging","#231a2e"),
 rel:()=>LIB.obj("#c9b79c","👗","Rail 4, the twelve sample garments"),
 lis:()=>LIB.doc("Garment bag list · in/out","#33658a",["In: 12 garment bags","Out: 14 garment bags","2 with \"Atelier Rho\" logo","Atelier Rho wasn't in the show"]),
 ine:()=>LIB.two("#e2a0c0","#7a3b5a","#33658a","Ines at the party, with written permission"),
 gre:()=>LIB.two("#231a2e","#7a3b5a","#e2a0c0","Greta at the after party, 20:58, photographers' photo"),
 pin:()=>LIB.obj("#efe6da","🧵","Pina's table, backstage"),
 pro:()=>LIB.shot("@archivio.mi",["Archive pieces, never worn","profile created 7 days ago · run by Martina F."])
};
const MAP=LIB.city("Milano",[[40,52,"Brera"],[132,132,"Tortona"],[276,132,"Porta Venezia"],[40,232,"Navigli"],[300,40,"Park"],[200,200,"Darsena"]],[]);

LIB.add(57,["Backstage","The fashion house wants to know where twelve sample garments went","Milano"],{
 map:MAP,scenes:SC,owner:"Noa Bianchi",time:"12:00",date:"Mon 17 Nov",homeDate:"Monday 17 November",
 appIds:"msg tel mail gal map cal note social",
 late:"Noa has another casting and is taking her phone back.",
 brief:"At the end of a fashion show in Milano, twelve sample garments disappeared from rail 4. Noa Bianchi, 27, a backstage assistant, was in charge of the garment bag list. The fashion house has given you her phone.",
 quote:"\"One model, Ines, had already taken a dress home for a party. And the stylist, Greta, sells vintage online, everyone knows that. I want to know where my twelve garments are, and who got them out.\"",
 locks:{
  album:{hint:"The last time I saw them all in place."},
  cor:{name:"Protected mail",hint:"How many went out, then how many there should have been."},
  note:{hint:"The minutes of the pick-up, then how many days old that profile is."}},
 chats:[
  {id:"pin",name:"Pina",sub:"Seamstress",m:[
   ["Sat 20:50",0,"Noa, those two Atelier Rho garment bags are mine, I'm taking them away tonight. Don't log them, I'll count them. You focus on the outfits."],
   ["Sat 20:51",1,"Okay Pina, thanks!"],
   ["",2,"1 message deleted."],
   ["Sun 9:00",0,"Noa, if they ask you about the Rho garment bags, say they were empty. I gave thirty years to this place, and they send me away with an email.","pin"]]},
  {id:"ine",name:"Ines",sub:"Model",m:[
   ["ott",0,"Noa, thanks for the permission for the dress for the party! I brought it back on Monday, ironed."],
   ["Sat",0,"I left at 21:00 with only my own bag, I swear."]]},
  {id:"gre",name:"Greta",sub:"Stylist",m:[
   ["Sat 20:45",0,"Noa, I'm off to the after party, the journalists are there. Backstage is yours and Pina's."],
   ["Sun",0,"I've been told they suspect me because I sell vintage. At 9 I was on the terrace in front of twenty photographers. I'll send you the photo."]]},
  {id:"pro",name:"Production",sub:"",m:[
   ["Sun",0,"Noa, the twelve garments from rail 4 aren't there. Your list says 14 garment bags out and 12 in. Two extra?"],
   ["Sun",1,"Two from Atelier Rho. Pina told me, they were hers."],
   ["Sun",0,"Atelier Rho wasn't in the show."]]},
  {id:"tea",name:"Backstage team",sub:"Group",m:[
   ["Fri",0,"Pina: Guys, my niece Martina has opened a profile for me to sell my fabrics. Follow her!"],
   ["Fri",0,"Pina: Oh, and in December I'm retiring. They told me by email, after thirty years. Just like that."]]}
 ],
 lists:{
  social:[
   {id:"s1",g:"Profiles",title:"@archivio.mi",sub:"Archive pieces",body:"Created 7 days ago. \"Archive pieces, never worn. DM for prices.\" Run by Martina F."},
   {id:"s2",g:"Post",title:"@archivio.mi · yesterday",sub:"New arrivals",body:"A coat with the sample collection's embroidery, hanging on an \"Atelier Rho\" garment bag."},
   {id:"s3",g:"Profiles",title:"@greta.styling",sub:"Vintage",body:"1990s vintage clothes, all with purchase invoices."}],
  mail:[
   {id:"m1",title:"Corriere Express",sub:"Pick-up confirmation",meta:"sabato",lock:"cor",body:"Pick-up at the stage door at 21:30: 2 \"Atelier Rho\" garment bags.\nBooked by: Sartoria P. Ferraro.\n(Noa was listed as the backstage contact)"},
   {id:"m2",title:"Production",sub:"Garment bag list",meta:"Saturday 22:00",body:"In 12, out 14. Two Atelier Rho garment bags not logged."}],
  map:[
   {id:"g1",g:"Places",title:"Show venue",sub:"Tortona",body:"Stage door at the back."}],
  cal:[
   {id:"c1",g:"Saturday",title:"Fashion show",sub:"19:30",body:""},
   {id:"c2",g:"Saturday",title:"After party, terrace",sub:"21:00",body:""}],
  note:[
   {id:"n1",title:"To remember",body:"Thank Pina for the last-minute repairs"},
   {id:"n2",title:"For production",lock:"note",body:"At 20:40 the twelve garments were hanging.\nGreta was on the terrace at 9. Ines left with her own bag.\nPina told me not to log the Rho garment bags. The courier was booked by her tailoring business.\n@archivio.mi is run by her niece Martina.\nIt hurts to write this. She taught me how to sew a hem."}],
  tel:[
   {id:"t1",title:"Production",sub:"Sun · incoming, 20 min"}]
 },
 spots:[
  {id:"s1",x:60,y:140,label:"Show venue",title:"Show venue",sub:"Tortona · former factory",body:"Stage door at the back, no cameras. Garment bags and trunks leave from there at the end of the evening."},
  {id:"s2",x:276,y:150,label:"Atelier Rho",title:"Atelier Rho · tailoring",sub:"Tailoring · ★ 4.7",body:"Review: \"Mrs Pina, the weekend seamstress, is an angel. She has golden hands.\""},
  {id:"s3",x:300,y:40,label:"After party",title:"Terrazza Parco",sub:"Private event Saturday from 20:55",body:"Review: \"Fashion show after party packed with photographers. The stylist was there too, queen of the night.\""}],
 photos:[
  {id:"p1",t:"Sat 20:40",title:"Backstage",sc:"bac"},
  {id:"p2",t:"Sat 19:00",title:"Rail 4",sc:"rel"},
  {id:"p3",t:"ott",title:"Ines",sc:"ine"},
  {id:"p4",t:"Sat 22:00",title:"List",sc:"lis"},
  {id:"p5",t:"Sun",title:"From Greta",sc:"gre"},
  {id:"h1",t:"Sun",title:"Profile",sc:"pro",lock:"album"},
  {id:"h2",t:"Sat",title:"Pina's table",sc:"pin",lock:"album"}],
 pins:{album:"2040",cor:"1412",note:"3007"},
 events:[{id:"a",q:3,kind:"sms",from:"Pina",text:"Noa dear, you look worried. It's not your fault, of course. There are people who sell vintage, we know that."},
         {id:"b",q:7,kind:"call",from:"Ines",lines:["\"Noa? No... Ah, you're the one investigating.\"","\"I'll tell you something: at 21:25 I saw Mrs Pina pushing two garment bags towards the stage door. I thought they were her fabrics.\"","\"A lady like that, who would ever think it.\""]}],
 qs:[
  {t:"12",q:"How many garments disappeared?",a:["12","dodici|twelve","12 capi|12 garments"],show:"12",hint:"The fashion house counted them.",news:"All from rail 4."},
  {t:"20:40",q:"At what time did Noa photograph them still hanging?",all:["2040"],show:"At 20:40",hint:"Noa photographs everything.",news:"After that, backstage was left to her and someone else."},
  {t:"permesso",q:"The model Ines: how had she taken the dress for the party?",any:["permess|permission"],show:"With permission, and she brought it back",hint:"Ines said thank you.",news:"On Saturday she left at 9 with her own bag. One false trail falls away."},
  {t:"terrazza",q:"Where was Greta, the stylist, at 9 PM?",any:["terrazz|terrace","after","party","festa|event","fotograf|photograph"],show:"At the after party on the terrace, in front of the photographers",hint:"Greta defended herself with a photo.",news:"She sells vintage, but with invoices. The other false trail falls away."},
  {t:"14",q:"How many garment bags were logged going out?",a:["14","quattordici|fourteen"],show:"14, against 12 coming in",hint:"Production did some sums that don't add up.",news:"Two extra."},
  {t:"Atelier Rho",q:"What logo is on the two extra garment bags?",any:["atelier","rho"],show:"\"Atelier Rho\"",hint:"Atelier Rho wasn't in the show.",news:"Someone brought them into the venue."},
  {t:"Pina",q:"Who told Noa not to log them?",any:["pina","sarta|seamstress"],show:"Pina, the seamstress",hint:"At 20:50, a kind message.",news:"\"I'll count them.\" Now you've recovered her Sunday morning message.",unlock:"pin"},
  {t:"Sartoria P. Ferraro",q:"Who booked the 21:30 courier?",any:["ferraro","sartoria|sartoria|tailor"],show:"Sartoria P. Ferraro, that is, Pina",hint:"A confirmation sent to Noa by mistake, locked.",news:"At weekends Pina sews for Atelier Rho."},
  {t:"Martina",q:"Who runs @archivio.mi?",any:["martina"],show:"Martina F.",hint:"Profiles say who runs them.",news:"Profile created seven days ago."},
  {t:"nipote",q:"Who is Martina to Pina?",any:["nipot|niece"],show:"Her niece",hint:"Pina mentioned her in the team group.",news:"\"My niece Martina has opened a profile for me.\""},
  {t:"pensione",q:"What had Pina been told a few days earlier?",any:["pension|retire","contratt|contract","mail|email","manda|sent away|let go"],show:"Retirement in December, by email, after thirty years",hint:"She vented to the team.",news:"\"I gave thirty years to this place.\""},
  {t:"p",q:"Who got the garments out?",o:[["n","Noa"],["i","Ines"],["g","Greta, the stylist"],["p","Pina, the seamstress, in the Atelier Rho garment bags"],["c","The courier"]],a:"p",show:"Pina, the seamstress",hint:"Extra garment bags, courier, profile.",news:""}],
 win:{title:"The garments were taken out by Pina, the seamstress.",
  steps:["At 20:40 the twelve garments were on rail 4. Ines left at 9 with her own bag, Greta was at the after party in front of the photographers.","Going out there were 14 garment bags: two from Atelier Rho, which wasn't in the show. Pina had told Noa not to log them.","At 21:30 a courier booked by Sartoria P. Ferraro collected them.","A coat appeared on @archivio.mi, run by her niece Martina.","Pina had just learnt, by email, that in December she'd be retired."],
  end:"Production doesn't call the police: they call Pina. She arrives with the ten remaining garments, folded in tissue paper, and a handwritten letter of resignation. The director reads it, tears it up, and offers her a consultancy contract. Noa brings her a coffee. Pina teaches her another hem."}
});
})();
