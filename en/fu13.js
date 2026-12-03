(function(){
/* Furti 13: Il conto di papà (Napoli). Soluzione: il cliente, il figlio Enzo.
   Ha installato l'app della banca «per aiutare» e da un suo dispositivo si è fatto 23 bonifici da 1.000 € con causale «spesa», sempre la domenica delle sue visite. Falsa pista: la vicina Assunta, che ha la delega per la pensione. */
const SC={
 gen:()=>LIB.two("#f0d9a0","#55606b","#7a3b5a","Gennaro with Enzo, Father's Day"),
 sco:()=>LIB.doc("Assunta's receipts","#2f6b4f",["Tuesday's shopping: €38.40","Pharmacy: €12.10","Change: €49.50 returned","\"all to the cent, Genna'\""]),
 dis:()=>LIB.doc("Bank app · authorised devices","#33658a",["1. This phone","2. Galaxy A54 · \"Enzo\"","authorised on 2 May","(by Enzo, to help)"]),
 bon:()=>LIB.doc("Transfers · June-November","#a02822",["23 transfers of €1,000","reference: \"shopping\"","always on a Sunday","device: Galaxy A54"]),
 vic:()=>LIB.two("#9cc7d6","#7a3b5a","#2f6b4f","Assunta, the neighbour, and the 11 o'clock coffee"),
 pre:()=>LIB.doc("Pension · collection by proxy","#55606b",["Assunta Esposito","collects every month","and hands it to Gennaro","receipt signature"])
};
const MAP=LIB.city("Napoli",[[40,52,"Vomero"],[132,132,"Sanità"],[276,132,"Centro storico"],[40,232,"Mergellina"],[300,40,"Capodimonte"],[200,200,"Port"]],
 [[150,120,"#d43d55","Gennaro's home",9,-10]],[["M0 214Q200 176 400 226",60]]);

LIB.add(53,["Dad's account","Enzo accuses the neighbour of emptying his father's account","Napoli"],{
 map:MAP,scenes:SC,owner:"Gennaro Russo",time:"11:00",date:"Sun 23 Nov",homeDate:"Sunday 23 November",
 appIds:"msg tel mail gal cal note bank",
 late:"Gennaro wants his phone: he's expecting a call from his granddaughter.",
 brief:"In six months, 23,000 euros have disappeared from the account of Gennaro Russo, 79, a pensioner. His son Enzo has brought you his father's phone. He's convinced it was Assunta, the neighbour who helps him with the shopping and collects his pension for him.",
 quote:"\"My father doesn't use the app, he doesn't even know what a bank transfer is. Assunta has the proxy, she comes and goes from his place. Who else could it be? Find the evidence, so we can report her.\" Enzo talks fast, and keeps looking at his phone.",
 chats:[
  {id:"enz",name:"Enzo",sub:"Son",m:[
   ["2 May",0,"Dad, I've put the bank app on for you. That way if you need anything I'll do it from my phone."],
   ["2 May",1,"Thank you son, I don't understand any of it."],
   ["Sun",0,"Dad, I'll come by at 10 today, like every Sunday."]]},
  {id:"ass",name:"Assunta",sub:"Neighbour",m:[
   ["Tue",0,"Genna', the shopping: 38.40. The pharmacy 12.10. I've left you the change in the jar, 49.50. I'll send you the receipts as always."],
   ["Fri",0,"I've collected the pension, it's in the drawer, count it."]]},
  {id:"nip",name:"Granddaughter Sofia",sub:"",m:[
   ["Sat",0,"Grandpa, Dad told me not to call you about money any more. But I've never asked you for money. Has he been losing at betting again?"]]},
  {id:"ban",name:"Banca",sub:"Notifications",m:[
   ["",2,"Archived notifications."],
   ["Sun 10:42",0,"Transfer of €1,000 made from the device Galaxy A54 \"Enzo\". Reference: shopping.","ban"]]}
 ],
 lists:{
  bank:[
   {id:"b1",g:"Authorised devices",title:"Galaxy A54 · \"Enzo\"",sub:"since 2 May",body:"Authorised by Enzo Russo."},
   {id:"b2",g:"Transactions",title:"23 transfers of €1,000",sub:"giugno-novembre",body:"Reference \"shopping\". All on Sundays, between 10 and 12. Beneficiary: account in the name of E. Russo."},
   {id:"b3",g:"Transactions",title:"Pension",sub:"every month",body:"Collected at the counter by proxy by A. Esposito."}],
  mail:[
   {id:"m1",title:"Banca",sub:"Summary",meta:"novembre",body:"Balance down by €23,000 since June."}],
  cal:[
   {id:"c1",g:"Every Sunday",title:"Enzo",sub:"10:00",body:""},
   {id:"c2",g:"Every Tuesday",title:"Assunta · shopping",sub:"",body:""}],
  note:[
   {id:"n1",title:"Codes",body:"Private album: the day and month the app was installed, four digits.\nNote below: how many thousands disappeared, with two zeros in front."},
   {id:"n2",title:"Written by Sofia on Grandpa's phone",lock:"note",body:"Grandpa, I've worked it out too. The transfers are on Sundays, when Dad's there.\nAssunta brings you receipts even for ten cents.\nDad's betting again. Don't report him, please. Talk to him."}],
  tel:[
   {id:"t1",title:"Enzo",sub:"every Sunday · incoming"}]
 },
 photos:[
  {id:"p1",t:"marzo",title:"With Enzo",sc:"gen"},
  {id:"p2",t:"Tue",title:"Receipts",sc:"sco"},
  {id:"p3",t:"estate",title:"Assunta",sc:"vic"},
  {id:"p4",t:"Fri",title:"Pension",sc:"pre"},
  {id:"h1",t:"2 May",title:"Devices",sc:"dis",lock:"album"},
  {id:"h2",t:"nov",title:"Transfers",sc:"bon",lock:"album"}],
 pins:{note:"0023",album:"0205"},
 events:[{id:"a",q:3,kind:"call",from:"Enzo",lines:["\"So, have you found the evidence against Assunta?\"","\"...What do you mean, look at the bank? The bank's got nothing to do with it, she's the one with the proxy.\"","\"Call me back when you've got something on her.\""]},
         {id:"b",q:7,kind:"sms",from:"Assunta",text:"Genna', I hear Enzo's going around saying I steal from you. From tomorrow I won't do your shopping any more. I'm sorry, after thirty years."}],
 qs:[
  {t:"23000",q:"How much has disappeared from the account?",a:["23000","23.000","23 mila|23 thousand","ventitremila|twenty-three thousand","23000 euro|23000 euros","23.000 euro|23,000 euros","23.000 €"],show:"23.000 €",hint:"Bank email.",news:"In six months."},
  {t:"23",q:"In how many transfers?",a:["23","ventitre|twenty-three"],show:"23 transfers of €1,000",hint:"Bank.",news:"Reference \"shopping\"."},
  {t:"domenica",q:"On which day of the week do they always go out?",any:["domenic|sunday"],show:"On Sundays",hint:"Bank.",news:"Between 10 and 12."},
  {t:"Enzo",q:"Who always drops by Gennaro's on Sunday at 10?",any:["enzo","figli|son"],show:"Enzo",hint:"Calendar and chat.",news:"The client."},
  {t:"49,50",q:"How much change did Assunta leave in the jar on Tuesday?",all:["4950"],show:"49,50 €",hint:"Chat with Assunta and receipts.",news:"Accounts to the cent. She leaves the pension in the drawer."},
  {t:"Galaxy A54",q:"From which device do the transfers go out?",any:["galaxy","a54"],show:"From the Galaxy A54 \"Enzo\"",hint:"Bank, authorised devices.",news:"Now you've reopened the bank's archived notifications.",unlock:"ban"},
  {t:"2 May",q:"When did Enzo install the app? Day and month.",all:["2","mag|may"],show:"On 2 May",hint:"Chat with Enzo.",news:"\"That way if you need anything I'll do it from my phone.\""},
  {t:"scommesse",q:"According to his granddaughter Sofia, why does Enzo need money?",any:["scommess|bet","gioc|gambl"],show:"Betting",hint:"Chat with Sofia.",news:"\"Again.\""},
  {t:"parlargli",q:"In the protected note, what does Sofia ask her grandfather to do instead of reporting him?",any:["parl|talk"],show:"Talk to him",hint:"The code: the thousands that disappeared, with two zeros in front.",news:"\"Don't report him, please.\""},
  {t:"e",q:"Who took Gennaro's money?",o:[["a","Assunta, the neighbour"],["e","Enzo, the son, through the app he installed"],["s","Sofia, the granddaughter"],["b","A bank error"],["h","A hacker"]],a:"e",show:"Enzo",hint:"Device, day of the week.",news:""}],
 win:{title:"The money was taken by Enzo. The client.",
  steps:["23 transfers of €1,000, reference \"shopping\", all on Sundays between 10 and 12.","They go out from the Galaxy A54 \"Enzo\", authorised on 2 May when he installed the app \"to help\".","On Sundays at 10 Enzo is at his father's.","Assunta brings receipts to the cent. The proxy is only for the pension.","Enzo has betting debts again."],
  end:"You don't hand Enzo the evidence against Assunta. You give the phone back to Gennaro, open on Sofia's note. On Sunday, when Enzo arrives at 10, he finds his father sitting with Assunta and Sofia. The phone is on the table. Assunta makes the coffee, as always."}
});
LIB.tune(53,e=>{
 LIB.drop(e,"note","n1");
 if(!e.names.map){e.apps.splice(4,0,["map","Mappe","map","linear-gradient(160deg,#7fd08a,#2f8f9d)"]);e.names.map="Mappe";e.lists.map=[];}
 e.map=LIB.city("Napoli",[[40,52,"Vomero"],[132,132,"Sanità"],[276,132,"Historic centre"],[40,232,"Mergellina"],[300,40,"Capodimonte"],[200,200,"Port"]],[],[["M0 214Q200 176 400 226",60]]);
 e.lists.mail.push({id:"m2",title:"Bank",sub:"App logins · details",meta:"novembre",lock:"acc",body:"Device Galaxy A54 \"Enzo\":\nlogins every Sunday between 10:30 and 11:15.\nLogin location: Via Foria 61."});
 e.pins={album:"0205",acc:"6102",note:"1023"};
 e.locks={album:{hint:"The day my son helped me with the phone."},acc:{name:"Protected mail",hint:"My front door number, then my floor."},note:{hint:"The time he logs in, then how many times he's done it."}};
 e.spots=[
  {id:"s1",x:150,y:110,label:"Gennaro's home",title:"Gennaro's home",sub:"Via Foria 61, second floor",body:"Assunta has lived on the landing opposite for thirty years."},
  {id:"s2",x:276,y:150,label:"Punto Gioco",title:"Punto Gioco",sub:"Betting shop · ★ 2.9",body:"Review: \"On Sundays at noon it's always the same guy in his fifties, he comes from Via Foria. He loses, and starts again.\""},
  {id:"s3",x:110,y:150,label:"Market",title:"Local market",sub:"Tuesdays and Fridays",body:"Review from a stallholder: \"Mrs Assunta does the shopping for half the building, and always wants the receipt.\""}];
 e.qs.splice(e.qs.length-1,0,{t:"via Foria",q:"Where does Enzo's Galaxy log in from, every Sunday?",any:["foria","casa|home"],show:"From Gennaro's home, Via Foria 61",hint:"",news:"While he's having coffee with his father."});
 LIB.hints(e,["The bank sent a summary.","Count the identical transactions.","Look at the calendar of the transactions.","There's someone who always comes on that day.","Assunta is precise to the cent.","The bank knows who's authorised.","Someone told his father what he'd installed.","The granddaughter worked it out before anyone.","Sofia wrote something on her grandfather's phone.","The bank also records where logins come from, but the email is locked.","Device, day of the week, location."]);
});
})();
