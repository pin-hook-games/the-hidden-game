/* Rigenera audio.js (node tools/build_audio.js), come imgs.js per le foto.
   - Telefonate: thg-NN-call-{id evento}{n. battuta}.mp3, voice.js ricava il file dalla battuta.
   - Vocali in chat e registrazioni (thg-NN-voc-*, thg-NN-rec-*): tools/audio_text.json dice
     quale frase contiene ciascun file; voice.js lo suona quando il testo da leggere la contiene. */
const fs=require("fs");
const L=fs.readdirSync("audio").filter(f=>/^thg-\d\d-(call-[a-z]\d+|voc-[a-z0-9-]+|rec-[a-z0-9-]+)\.mp3$/.test(f)).sort();
const T=JSON.parse(fs.readFileSync("tools/audio_text.json","utf8"));const TX={};for(const f in T)if(L.includes(f))TX[f]=T[f];
fs.writeFileSync("audio.js","/* Vocali veri (generati da Muse, controllati da Claude). Generato da tools/build_audio.js. */\nwindow.THG_AUDIO_FILES="+JSON.stringify(L)+";\nwindow.THG_AUDIO_TXT="+JSON.stringify(TX)+";\n");
console.log(L.length,"file audio, di cui",Object.keys(TX).length,"vocali/registrazioni");
