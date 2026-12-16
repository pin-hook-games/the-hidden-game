/* Rigenera audio.js dai file in audio/ e dalle battute di events.js (node tools/build_audio.js). */
const fs=require("fs");const src=fs.readFileSync("events.js","utf8");const EV=new Function(src+";return EVENTS;")();
const clean=t=>String(t).replace(/^\(vocale\)\s*/i,"").replace(/[«»"“”]/g,"").replace(/\s+/g," ").trim().toLowerCase();
const have=new Set(fs.readdirSync("audio"));const map={};let n=0;
for(const k in EV)for(const e of EV[k])if(e.kind==="call")e.lines.forEach((l,i)=>{const f=`thg-${String(k).padStart(2,"0")}-call-${e.id}${i+1}.mp3`;if(have.has(f)){map[clean(l)]="audio/"+f;n++;}});
fs.writeFileSync("audio.js","/* Vocali veri (generati da Muse, controllati da Claude): frase → file. Generato da tools/build_audio.js.\n   Se una frase non è qui, voice.js usa la sintesi vocale del telefono. */\nwindow.THG_AUDIO="+JSON.stringify(map)+";\n");
console.log(n,"battute collegate su",have.size,"file");
