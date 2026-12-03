(function(){
/* Intrighi 5: La variante (Borgoverde, comune inventato). Soluzione: il consigliere di opposizione Ugo Mauri.
   Ha saputo dei lotti in commissione riservata e li ha fatti comprare alla suocera, poi ha votato contro per non dare nell'occhio. */
const SC={
 pra:()=>LIB.obj("#cfe3c9","🌾","Prato Lungo, the four plots"),
 vis:()=>LIB.doc("Land registry · plots A - D","#55606b",["Buyer: Cattaneo Ines","Deed: 12 September","Price: €60,000 in total","Designation then: agricultural"]),
 aug:()=>LIB.two("#f3e3e8","#7a3b5a","#777","Post by Marisa Mauri · \"Happy birthday Mum Ines, 81!\""),
 com:()=>LIB.group(5,"Planning committee · 5 September","#33658a"),
 pag:()=>LIB.doc("Registry · payment","#a02822",["Transfer for the deed","Joint account:","Cattaneo Ines and Mauri Marisa","12 September, €60,000"]),
 let:()=>LIB.doc("Letter to the technical office","#2f6b4f",["I ask that my land","(plot E, inherited in 1987)","remain excluded from the zoning change","P. Fontana, 5 September"])
};
const MAP=LIB.prov([[180,120,"#33658a","municipio",9,-12],[232,150,"#d43d55","Prato Lungo, plots A - D",-60,26],[250,138,"#56666e","plot E",9,-6]]);

LIB.add(65,["The zoning change","Lisa Ferrante is investigating who bought the land before the zoning change","Borgoverde"],{
 map:MAP,scenes:SC,owner:"Piero Fontana",time:"14:30",date:"Wed 12 Nov",homeDate:"Wednesday 12 November",
 appIds:"msg tel mail gal map cal note social",
 late:"Piero needs his phone for the three o'clock council meeting. Lisa has to give it back.",
 brief:"The journalist Lisa Ferrante has brought you the phone of Piero Fontana, 55, a majority councillor in Borgoverde. Someone bought four plots of agricultural land a month before the council made them building land. Piero has lent it to her for an hour: he says everything he knows is on it.",
 quote:"\"I received an anonymous tip pointing at him: he has a field bordering those plots. Piero swears he's clean and gave me his phone to prove it. I want a name, not a convenient target. Help me work out who knew in advance.\"",
 chats:[
  {id:"lisa",name:"Lisa Ferrante",sub:"",m:[
   ["Tue 18:00",0,"Councillor, I've had a tip-off: it says you're behind the Prato Lungo land."],
   ["Tue 18:10",1,"Come tomorrow and I'll give you my phone for an hour. Look at everything."]]},
  {id:"mauri",name:"Ugo Mauri",sub:"Opposition",m:[
   ["5 Sep 20:00",0,"Piero, what we said in committee today stays between us, eh. Not even at home."],
   ["5 Sep 20:05",1,"Of course. That's why it's confidential."],
   ["",2,"2 messages deleted on 13 October."],
   ["13 Oct 22:10",0,"Tomorrow in the chamber I'm voting against the zoning change. Don't take it personally: for us it's a matter of image.","mau"],
   ["13 Oct 22:12",0,"I'll do the speech about concrete, that one always works.","mau"]]},
  {id:"arch",name:"Arch. Rizzi",sub:"Technical office",m:[
   ["5 Sep 18:30",0,"Councillor, I've received your letter: plot E stays out of the zoning change as you ask. I confess you're the first person to ask not to profit from it."],
   ["5 Sep 18:35",1,"It was my grandfather's field. I want to plant olive trees there, not apartment blocks."]]},
  {id:"galli",name:"Sandra Galli",sub:"Committee",m:[
   ["Sun 11:00",0,"Piero, they asked me about the 5 September committee. After that day I went to Argentina to see my daughter, I came back in October. I haven't told anyone anything, I swear."]]},
  {id:"rizzo",name:"Tullio Rizzo",sub:"Committee",m:[
   ["Sun 12:00",0,"Fontana, I didn't even understand that map. At eighty-three I sit on the committee out of habit. And all my money is at the Post Office, you can check."]]}
 ],
 lists:{
  social:[
   {id:"s1",g:"Feed",title:"@marisa.mauri",sub:"Happy birthday Mum Ines!",meta:"Post · 2 October",body:"\"Happy birthday Mum Ines, 81 and still sharper than all of us!\"\nIn the photo: Marisa, her husband Ugo Mauri and Mrs Ines Cattaneo."},
   {id:"s2",g:"Feed",title:"@ugomauri_consigliere",sub:"The speech about concrete",meta:"Post · 14 October",body:"\"Tonight I voted against the Prato Lungo zoning change. Borgoverde is not for sale.\""}],
  mail:[
   {id:"m1",title:"Town council",sub:"Vote result",meta:"14 October",body:"Prato Lungo zoning change: approved.\nPlots A, B, C and D change from agricultural to building land. Plot E remains agricultural.\nAgainst: 4, including councillor Mauri."},
   {id:"m2",title:"Planning committee",sub:"Confidential minutes",meta:"5 September",body:"Confidential session of 5 September.\nPresent: Fontana, Mauri, Galli, Rizzo and Arch. Rizzi.\nThe map of the plots to be made building land was presented. The content is not public until the vote."},
   {id:"m3",title:"Anonymous tip forwarded by Lisa",sub:"\"Look at Fontana\"",meta:"Tuesday",body:"\"Councillor Fontana is behind the Prato Lungo land: his field borders it.\"\nSent from an address created that same day."}],
  map:[
   {id:"g1",g:"Saved places",title:"Prato Lungo, plots A - D",sub:"Building land since 14 October",body:"Four plots, about 6 hectares."},
   {id:"g2",g:"Saved places",title:"Plot E",sub:"Agricultural",body:"Fontana family land since 1987. Excluded from the zoning change."}],
  cal:[
   {id:"c1",g:"September",title:"5 Sep · Planning committee",sub:"16:00",body:"Confidential."},
   {id:"c2",g:"October",title:"14 Oct · Town council",sub:"18:00",body:"Zoning change vote."}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the day and month of the deeds, four digits.\nNote below: the day and month of the confidential committee, four digits."},
   {id:"n2",title:"Prato Lungo",lock:"note",body:"Seven days after the committee someone bought everything.\nThere were five of us in that room. Galli had left, Rizzo didn't understand the map, the architect is a serious official.\nThat leaves one. And he always votes against."}],
  tel:[
   {id:"t1",title:"Ugo Mauri",sub:"Tue 18:20 · missed"},
   {id:"t2",title:"Arch. Rizzi",sub:"5 Sep · outgoing, 4 min"}]
 },
 photos:[
  {id:"p1",t:"ott",title:"Prato Lungo",sc:"pra"},
  {id:"p2",t:"ott",title:"Registry",sc:"vis"},
  {id:"p3",t:"2 Oct",title:"Saved from Snap",sc:"aug"},
  {id:"p4",t:"5 Sep",title:"Committee",sc:"com"},
  {id:"h1",t:"ott",title:"The payment",sc:"pag",lock:"album"},
  {id:"h2",t:"5 Sep",title:"My letter",sc:"let",lock:"album"}],
 pins:{note:"0509",album:"1209"},
 events:[{id:"a",q:3,kind:"call",from:"Ugo Mauri",lines:["\"Piero? Ah, sorry, it's the journalist. I'm told you have Fontana's phone.\"","\"A friendly piece of advice: look at his field, the one bordering the plots. Don't waste time on the rest.\"","\"Hello?\""]},
         {id:"b",q:10,kind:"sms",from:"Unknown number",text:"It's Ines Cattaneo, I hear you're asking questions. I don't know anything about land. My son-in-law did everything, I just signed at the notary where he told me to."}],
 qs:[
  {t:"4",q:"How many plots became building land with the zoning change?",a:["4","quattro|four","4 lotti|4 plots","quattro lotti|four plots"],show:"Four, A to D",hint:"Vote result in Mail.",news:"About six hectares at Prato Lungo. Plot E stayed agricultural."},
  {t:"14 October",q:"On which day was the zoning change approved?",all:["14","ott|oct"],show:"On 14 October",hint:"Same email, and Calendar.",news:"From that evening the land is worth many times as much."},
  {t:"12 September",q:"When were the four plots bought? Day and month.",all:["12","sett|sep"],show:"On 12 September",hint:"The registry documents are in Gallery.",news:"Thirty-two days before the vote, at agricultural land prices."},
  {t:"60000",q:"How much was paid in total?",a:["60000","60.000","60000 euro|60000 euros","60.000 euro|60,000 euros","60.000 €","60mila|60k"],show:"60.000 €",hint:"Same registry documents.",news:"As fields. Now they're building land."},
  {t:"Ines Cattaneo",q:"Whose name are the plots in? First name and surname.",all:["ines","cattaneo"],show:"Ines Cattaneo",hint:"Registry.",news:"A pensioner. What's an old lady doing with six hectares of building land?"},
  {t:"81",q:"How old is Ines Cattaneo?",a:["81","ottantuno|eighty-one","81 anni|81 years"],show:"81",hint:"There's a birthday post on Snap.",news:"The post is by her daughter, Marisa."},
  {t:"Ugo Mauri",q:"In the birthday photo there's also Marisa's husband. Who is he? First name and surname.",all:["ugo","mauri"],show:"Ugo Mauri, the opposition councillor",hint:"Read the post's caption.",news:"Ines is Mauri's mother-in-law. Now that you know, you've recovered the two messages Mauri sent Piero and then deleted.",unlock:"mau"},
  {t:"5 September",q:"On which day did the confidential committee see the map of the plots?",all:["5","sett|sep"],show:"On 5 September",hint:"Minutes in Mail and Calendar.",news:"Seven days before the deeds. There were five people in that room, and Mauri was there."},
  {t:"contro",q:"How did Mauri vote in the council?",any:["contro|against","contrar|opposed"],a:["no"],show:"Against",hint:"Vote result and Mauri's post.",news:"\"Don't take it personally: for us it's a matter of image.\" The vote against was the cover."},
  {t:"Argentina",q:"The committee member Sandra Galli: where was she after 5 September?",any:["argentina"],show:"In Argentina, at her daughter's",hint:"Sunday's message.",news:"Back in October. The committee member Rizzo, eighty-three, keeps his money at the Post Office and says he didn't understand the map."},
  {t:"Piero",q:"Who asked for plot E to be excluded from the zoning change?",any:["piero","fontana","luistesso|himself","sestesso|piero himself"],show:"Piero himself",hint:"Chat with Arch. Rizzi.",news:"His grandfather's field, since 1987: he wanted it left agricultural. The tip against him comes from an address created that same day."},
  {t:"Marisa",q:"The payment registry document is in the private album. Who is the account the money came from held jointly with?",any:["marisa"],show:"With Marisa Mauri",hint:"The album code is the date of the deeds, day and month.",news:"The money isn't the mother-in-law's. It's the Mauri family's."},
  {t:"cinque",q:"In the protected note Piero counts how many people were in the committee room. How many?",a:["5","cinque|five","in cinque|five of us","5 persone|5 people","cinque persone|five people"],show:"Five",hint:"The code is the date of the committee, day and month.",news:"\"That leaves one. And he always votes against.\""},
  {t:"m",q:"Who bought the land knowing about the zoning change?",o:[["p","Piero Fontana, the councillor"],["m","Ugo Mauri, through his mother-in-law"],["i","Ines Cattaneo, on her own"],["g","Sandra Galli"],["r","Tullio Rizzo"],["a","Arch. Rizzi"],["c","Nobody: it's a coincidence"]],a:"m",show:"Ugo Mauri, through his mother-in-law",hint:"Who knew on the 5th, paid on the 12th and voted against on the 14th?",news:""}],
 win:{title:"The land was bought by Ugo Mauri, in his mother-in-law's name.",
  steps:["On 5 September the confidential committee saw the map of plots to be made building land. Mauri was present.","On 12 September plots A - D were bought for €60,000 in the name of Ines Cattaneo, 81, his mother-in-law.","The money came from an account held jointly with Marisa Mauri, his wife.","On 14 October Mauri voted against the zoning change \"for image\", and then sent an anonymous tip against Fontana.","Piero had asked for his own field to be excluded. Galli was in Argentina, Rizzo hadn't understood the map."],
  end:"Lisa gives the phone back to Piero five minutes before the council meeting. \"The piece comes out on Friday,\" she says. \"With the right name.\" She keeps a copy of the payment registry document. In a notebook, next to \"Mauri\", she also writes another name she's seen going around these past weeks: Arrighi."}
});
LIB.tune(65,e=>{
 LIB.drop(e,"note","n1");e.map=LIB.nopins(e.map);
 e.lists.mail.find(x=>x.id==="m2").lock="com";
 e.pins={album:"1209",com:"0604",note:"6005"};
 e.locks={album:{hint:"When someone bought everything."},com:{name:"Protected mail",hint:"The hectares of the zoning change, then the plots, with the zeros."},note:{hint:"The thousands paid, then the day of the closed room."}};
 e.spots=[
  {id:"s1",x:204,y:142,label:"Prato Lungo",title:"Prato Lungo, plots A-D",sub:"Building land since October",body:"Four plots, about 6 hectares. Until September they were wheat fields."},
  {id:"s2",x:222,y:158,label:"Plot E",title:"Plot E",sub:"Fontana family since 1987",body:"The only one left agricultural, at the owner's request."},
  {id:"s3",x:162,y:104,label:"Notary's office",title:"Notary's office",sub:"Borgoverde",body:"Review: \"In September an elderly lady came in to sign with her son-in-law. He did the talking, she did the signing.\""}];
 LIB.hints(e,["The council voted and wrote down the result.","…and the date.","Someone bought the plots beforehand: the registry says so.","Same registry: how much?","Whose name are they in?","A birthday party, in public.","Who's in the photo, besides the birthday girl?","The confidential committee has minutes, locked.","How did he vote, and how did he tell it?","One committee member was far away.","An architect received a request.","The account the money came from is hidden.","Piero counted the people in that room.","Who knew, who paid, who voted against?"]);
});
})();
