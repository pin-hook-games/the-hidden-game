(function(){
/* Intrighi 14: La discarica (Monteforte, comune inventato). Soluzione: il funzionario regionale Sergio Barra, d'accordo con Arrighi, consulente di Ecoval.
   Il parere contrario del tecnico comunale Ivo Marras è sparito dal fascicolo: il protocollo salta un numero. */
const SC={
 dis:()=>LIB.obj("#cfd8df","🏭","The Valle Scura landfill"),
 par:()=>LIB.doc("Technical opinion · Ivo's photo","#2f6b4f",["Reference no. 2231","Landfill expansion: UNFAVOURABLE OPINION","Water table at 4 metres, wells at 600 metres","Surveyor Ivo Marras, 21 October"]),
 com:()=>LIB.group(6,"Valle Scura committee · meeting","#2f6b4f"),
 sin:()=>LIB.two("#8fb3c9","#55606b","#1f3a66","Mayor Ferrara at the waste conference"),
 fas:()=>LIB.doc("Regional file · index","#a02822",["Ref. 2229: Ecoval application","Ref. 2230: Ecoval report","Ref. 2232: Region's favourable opinion","Ref. 2231: missing"]),
 inc:()=>LIB.doc("Consultancy contract","#55606b",["Ecoval spa - Arrighi","\"Institutional relations\"","Matter: Valle Scura expansion","from 1 October"])
};
const MAP=LIB.prov([[70,56,"#33658a","municipio",9,-12],[110,90,"#d43d55","Valle Scura landfill",9,14],[124,108,"#56666e","pozzi",9,16]]);

LIB.add(74,["The landfill","The residents' committee wants to know who made the unfavourable opinion disappear","Monteforte"],{
 map:MAP,scenes:SC,owner:"Ivo Marras",time:"18:00",date:"Wed 19 Nov",homeDate:"Wednesday 19 November",
 appIds:"msg tel mail gal map cal note",
 late:"Ivo has been called back to the office for an \"urgent check\" and needs his phone.",
 brief:"The spokeswoman for the Valle Scura committee has brought you the phone of Ivo Marras, 53, a surveyor at Monteforte's technical office. In October Ivo gave an unfavourable opinion on the landfill expansion. The Region approved it anyway: his opinion isn't in the file.",
 quote:"\"The mayor said in public that he's in favour of the expansion, and everyone thinks he made the opinion disappear. Ivo says that's not how it was, but he's afraid for his job. He gave us his phone for an hour. The truth about our wells is in there.\"",
 chats:[
  {id:"barra",name:"Dr Barra",sub:"Region",m:[
   ["2 Nov",0,"Mr Marras, I'll drop by on Monday for a courtesy visit about the Valle Scura matter. Nothing formal."],
   ["3 Nov 11:30",0,"Thanks for the coffee. Think about it: your opinion is very harsh. Sometimes things can be reconsidered."],
   ["3 Nov 11:40",1,"The opinion stands, doctor. The water table is at four metres."],
   ["",2,"2 messages deleted on 5 November."],
   ["5 Nov 21:00",0,"Your opinion is no longer in the file, Mr Marras. Save yourself the trouble of looking for it.","bar"],
   ["5 Nov 21:02",0,"These things are decided higher up. Arrighi sends his regards.","bar"]]},
  {id:"sind",name:"Mayor Ferrara",sub:"",m:[
   ["4 Nov",0,"Marras, in public I said I'm in favour of the expansion because the Region asks me to. But I registered your opinion and sent it myself, on 21 October. If it's disappeared it wasn't through me."],
   ["4 Nov",1,"I know, mayor. Your signature is on the covering letter."]]},
  {id:"arr",name:"Arrighi",sub:"",m:[
   ["30 Oct",0,"Mr Marras, I'm a consultant for Ecoval. Would you be interested in a private job, well paid, on another matter?"],
   ["30 Oct",1,"No thanks. I'm a public employee."]]},
  {id:"com",name:"Valle Scura Committee",sub:"Group",m:[
   ["Wed 12:00",0,"Spokeswoman: Ivo, you've given us so much. We'll give you your phone back tonight, promise."]]},
  {id:"moglie",name:"Grazia",sub:"Wife",m:[
   ["Wed 07:00",0,"Ivo, our well is six hundred metres from that landfill. Do what's right."]]}
 ],
 lists:{
  mail:[
   {id:"m1",title:"Council registry",sub:"Transmission to the Region",meta:"21 October",body:"Technical opinion by surveyor Marras, reference no. 2231, sent to the Region with a letter signed by the mayor.\nDelivery receipt: 21 October, 16:10."},
   {id:"m2",title:"Region · environment office",sub:"Case officer",meta:"ottobre",body:"Valle Scura matter: case officer Dr Sergio Barra.\nHe's the only one with write access to the file."}],
  map:[
   {id:"g1",g:"Places",title:"Valle Scura landfill",sub:"Expansion approved",body:"Water table 4 metres deep."},
   {id:"g2",g:"Places",title:"Household wells",sub:"600 metres away",body:"About thirty families drink well water."}],
  cal:[
   {id:"c1",g:"October",title:"21 Oct · Valle Scura opinion",sub:"",body:"Unfavourable."},
   {id:"c2",g:"November",title:"3 Nov · Barra visit",sub:"11:00",body:"\"Courtesy\"."}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the reference number of my opinion.\nNote below: the depth of the water table and the distance of the wells, side by side: one digit, then three."},
   {id:"n2",title:"The opinion",lock:"note",body:"I photographed the opinion before submitting it. I always do, ever since I started.\nIf you remove it from the file, the reference number stays empty.\nNumbers can't be bought."}],
  tel:[
   {id:"t1",title:"Dr Barra",sub:"5 Nov · 21:05 · missed"},
   {id:"t2",title:"Mayor Ferrara",sub:"4 Nov · incoming, 7 min"}]
 },
 photos:[
  {id:"p1",t:"set",title:"Valle Scura",sc:"dis"},
  {id:"p2",t:"21 Oct",title:"Before submitting it",sc:"par"},
  {id:"p3",t:"ott",title:"Meeting",sc:"com"},
  {id:"p4",t:"ott",title:"The mayor",sc:"sin"},
  {id:"h1",t:"6 Nov",title:"File",sc:"fas",lock:"album"},
  {id:"h2",t:"Wed",title:"Sent by the committee",sc:"inc",lock:"album"}],
 pins:{note:"4600",album:"2231"},
 events:[{id:"a",q:3,kind:"call",from:"Dr Barra",lines:["\"Mr Marras? It's not you... I see. Who's speaking?\"","\"I'll just tell you this: photos of office documents on a private phone are a serious violation. Whoever has them would do well to delete them.\"","\"Hello?\""]},
         {id:"b",q:8,kind:"sms",from:"Mayor Ferrara",text:"Spokeswoman, if Marras's opinion has disappeared at the Region I want to know too. I have the 21 October delivery receipt. I'll send it to you."}],
 qs:[
  {t:"contrario",q:"What opinion had Ivo given on the expansion?",any:["contrari|unfavourable|unfavorable","negativ|negative|against"],a:["no"],show:"Unfavourable",hint:"His photo of the opinion is in Gallery.",news:"Water table at four metres, wells at six hundred."},
  {t:"2231",q:"With what reference number was the opinion sent?",a:["2231","n. 2231|no. 2231","numero 2231|number 2231"],show:"2231",hint:"Photo of the opinion and registry email.",news:"Sent to the Region on 21 October at 16:10, with a receipt."},
  {t:"the mayor",q:"Who signed the letter sending the opinion to the Region?",any:["sindaco|mayor","ferrara"],show:"Mayor Ferrara",hint:"Registry email and chat with the mayor.",news:"The mayor who's in favour in public sent the unfavourable opinion himself. It didn't go missing through him."},
  {t:"assente",q:"The regional file index is in the private album. What does it show for reference 2231?",any:["assent|missing","manca|absent","vuoto|empty","sparit|gone","nonce|not there"],show:"Missing",hint:"The album code is the reference number.",news:"After 2230 comes 2232. The number has been left empty."},
  {t:"Sergio Barra",q:"Who has write access to the file at the Region? First name and surname.",all:["sergio","barra"],show:"Dr Sergio Barra",hint:"Environment office email.",news:"The case officer. Now that you know who he is, you've recovered the two messages Barra sent Ivo and then deleted.",unlock:"bar"},
  {t:"3 November",q:"When did Barra drop by Ivo's for the \"courtesy visit\"? Day and month.",all:["3","nov"],show:"On 3 November",hint:"Chat and Calendar.",news:"\"Your opinion is very harsh. Sometimes things can be reconsidered.\""},
  {t:"Arrighi",q:"Who \"sends his regards\" to Ivo in Barra's deleted message?",any:["arrighi"],show:"Arrighi",hint:"Recovered messages from 5 November.",news:"\"Your opinion is no longer in the file. Save yourself the trouble of looking for it.\""},
  {t:"Ecoval",q:"Arrighi introduced himself to Ivo as a consultant for which company?",any:["ecoval"],show:"Ecoval",hint:"Chat from 30 October.",news:"The company that runs the landfill and applied for the expansion. He'd offered Ivo a private job."},
  {t:"institutional relations",q:"Arrighi's contract with Ecoval is in the album too. What is he paid for?",any:["relazion|relation","istituzional|institution"],show:"\"Institutional relations\" on the Valle Scura matter",hint:"Second photo in the album.",news:"Since 1 October, three weeks before the opinion."},
  {t:"600",q:"How many metres from the landfill are the household wells?",a:["600","600 metri|600 metres","seicento|six hundred","seicento metri|six hundred metres"],show:"600 metres away",hint:"Maps and Ivo's opinion.",news:"About thirty families drink that water, Ivo's included."},
  {t:"numbers",q:"In the protected note Ivo writes what can't be bought.",any:["numer|number"],show:"\"Numbers can't be bought\"",hint:"The code: the depth of the water table and the distance of the wells, side by side.",news:"Reference 2231 stays there, empty, saying the opinion existed."},
  {t:"b",q:"Who made the opinion disappear?",o:[["s","Mayor Ferrara"],["i","Ivo Marras, out of fear"],["b","Dr Barra, in league with Arrighi"],["c","The committee, to make a scandal"],["e","A regional archive error"]],a:"b",show:"Dr Barra, with Arrighi",hint:"Who could write in the file, and who said so by message?",news:""}],
 win:{title:"The opinion was made to disappear by Dr Barra, in league with Arrighi.",
  steps:["On 21 October Ivo gave an unfavourable opinion, reference 2231, sent to the Region with the mayor's signature.","In the regional file 2230 is followed by 2232: the opinion is missing.","Only the case officer, Dr Barra, can write in the file. On 3 November he'd gone to Ivo to ask him to \"reconsider\".","On 5 November he wrote to him that the opinion was gone, and that \"Arrighi sends his regards\".","Arrighi has been paid by Ecoval since 1 October for \"institutional relations\" on the same matter. The mayor had sent the opinion himself."],
  end:"The committee spokeswoman gives Ivo his phone back an hour late, with a copy of everything. \"Two, two, thirty-one,\" she says, and he almost laughs. The next day the committee files a complaint with the photo of the opinion, the file index and two deleted messages."}
});
LIB.tune(74,e=>{
 LIB.drop(e,"note","n1");e.map=LIB.nopins(e.map);
 const m2=e.lists.mail.find(x=>x.id==="m2");m2.lock="reg";m2.body+="\nMatter assigned to him on 5 October.";
 e.pins={album:"2231",reg:"0311",note:"0605"};
 e.locks={album:{hint:"The number my opinion had in the register."},reg:{name:"Protected mail",hint:"The day of the courtesy visit, then the month."},note:{hint:"The hundreds of metres to the wells, then the day the matter was assigned to him."}};
 e.spots=[
  {id:"s1",x:100,y:36,label:"Valle Scura",title:"Valle Scura landfill",sub:"Ecoval spa",body:"The water table is at 4 metres. The expansion requested by Ecoval would double the area."},
  {id:"s2",x:76,y:76,label:"Wells",title:"Houses with wells",sub:"Valle Scura area",body:"About thirty families drink well water, six hundred metres from the landfill."},
  {id:"s3",x:180,y:120,label:"Regional offices",title:"Region · environment office",sub:"Borgoverde · ★ 2.8",body:"Review: \"Dr Barra only sees people by appointment. Except certain consultants, who come and go as they please.\""}];
 LIB.hints(e,["Ivo always photographs his opinions.","…and the number he was given.","Who sent it to the Region?","Something's missing from the regional file.","Who can write in that file? The answer is locked.","A \"courtesy\" visit.","Recovered messages from 5 November.","Who does that consultant work for?","A hidden document.","How far away are the wells?","Ivo wrote what really matters.","Who could write in the file, and who was telling him what to do?"]);
});
})();
