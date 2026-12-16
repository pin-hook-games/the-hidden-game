/* Rigenera audio.js con l'elenco dei file in audio/ (node tools/build_audio.js), come imgs.js per le foto.
   voice.js ricava il file dalla telefonata: thg-NN-call-{id evento}{n. battuta}.mp3 */
const fs=require("fs");
const L=fs.readdirSync("audio").filter(f=>/^thg-\d\d-call-[a-z]\d+\.mp3$/.test(f)).sort();
fs.writeFileSync("audio.js","/* Vocali veri (generati da Muse, controllati da Claude). Generato da tools/build_audio.js. */\nwindow.THG_AUDIO_FILES="+JSON.stringify(L)+";\n");
console.log(L.length,"file audio");
