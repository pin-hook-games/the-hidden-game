/* App secondarie e app del lavoro più realistiche (IT + EN).
   - App di contorno (meteo, orologio, musica, impostazioni...): schermate ricche e funzionanti.
   - App del lavoro dei casi (Rapido, Turni, Treni, Accessi, Drive...): aspetto del loro tipo.
   Indizi, codici e soluzioni non cambiano: le app del lavoro usano gli stessi dati (E.lists),
   cambia solo come sono mostrati. I dati inventati sono solo di contorno (niente che riguardi il caso). */
(function(){
const EN=document.documentElement.lang==="en";
const T=(it,en)=>EN?en:it;
const h=s=>String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const br=s=>h(s).replace(/\n/g,"<br>");
const hash=s=>{let x=7;for(const c of String(s))x=(x*31+c.charCodeAt(0))|0;return Math.abs(x);};
const seed=k=>{let a=(hash(k)+((typeof E!=="undefined"&&E)?E.n*977:0))>>>0||1;return()=>{a^=a<<13;a>>>=0;a^=a>>17;a^=a<<5;a>>>=0;return a/4294967296;};};
const now=()=>typeof phoneTime==="function"&&phoneTime()?phoneTime():"12:00";
const hr=()=>+now().slice(0,2);
const city=()=>{const c=(typeof SEASON!=="undefined"&&typeof E!=="undefined"&&E&&SEASON[E.n-1]&&SEASON[E.n-1][2])||T("Città","City");return String(c).split(/[,/(]/)[0].trim();};
const owner=()=>typeof E!=="undefined"&&E&&E.owner?E.owner.split(" · ")[0]:T("Proprietario","Owner");
const pad2=n=>String(n).padStart(2,"0");
const fmt=n=>EN?String(n):String(n).replace(".",",");
const ST={};const st=(app,def)=>ST[app]||(ST[app]=Object.assign({},def));
const re=()=>{if(typeof render==="function")render();};

/* ---------------- stile ---------------- */
const css=`
.a2{padding:0 14px 28px;font-size:14px}
.a2 h3{font-size:26px;margin:10px 0 12px;letter-spacing:-.4px}
.a2 h4{font-size:13px;text-transform:uppercase;letter-spacing:.4px;color:#8e8e93;margin:18px 4px 6px;font-weight:600}
.a2 .card{background:#fff;border-radius:14px;padding:12px 14px;margin:8px 0;box-shadow:0 1px 0 rgba(0,0,0,.04)}
.a2 .a2g{background:#fff;border-radius:12px;overflow:hidden;margin:8px 0}
.a2 .li{display:flex;align-items:center;gap:10px;padding:11px 14px;border-bottom:1px solid #eee;min-height:22px;width:100%;background:none;border-left:0;border-right:0;border-top:0;text-align:left;font:inherit;color:inherit}
.a2 .li:last-child{border-bottom:0}
.a2 .li .lt{flex:1;min-width:0}.a2 .li .lt small{display:block;color:#8e8e93;font-size:12px;margin-top:1px}
.a2 .li .rv{color:#8e8e93;font-size:13px;white-space:nowrap}
.a2 .ico{width:30px;height:30px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;font-size:16px;flex:none;color:#fff}
.a2 .chev:after{content:"›";color:#c7c7cc;font-size:20px;margin-left:6px}
.a2 .seg{display:flex;background:#e5e5ea;border-radius:9px;padding:2px;margin:8px 0}
.a2 .seg button{flex:1;border:0;background:none;padding:6px 4px;border-radius:7px;font:inherit;font-size:13px;color:#000}
.a2 .seg button.on{background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.15);font-weight:600}
.a2 .tgl{width:46px;height:28px;border-radius:14px;background:#e5e5ea;position:relative;flex:none;border:0}
.a2 .tgl:after{content:"";position:absolute;top:2px;left:2px;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3);transition:left .2s}
.a2 .tgl.on{background:#34c759}.a2 .tgl.on:after{left:20px}
.a2 .btn{border:0;border-radius:18px;padding:7px 14px;font:inherit;font-weight:600;font-size:13px;background:#e9e9ef;color:#0a84ff}
.a2 .btn.pri{background:#0a84ff;color:#fff}
.a2 .bar2{height:8px;border-radius:4px;background:#e5e5ea;overflow:hidden;display:flex}
.a2 .bar2 i{display:block;height:100%}
.a2 .muted{color:#8e8e93;font-size:12px}
.a2 .big{font-size:34px;font-weight:700;letter-spacing:-.5px}
.a2 .back2{border:0;background:none;color:#0a84ff;font:inherit;padding:8px 0 0}
/* meteo */
.a2.wx{color:#fff;min-height:100%;margin:0;padding:6px 14px 30px}
.wx .top{text-align:center;padding:14px 0 18px;text-shadow:0 1px 6px rgba(0,0,0,.15)}
.wx .top .c{font-size:28px}.wx .top .t{font-size:84px;font-weight:200;line-height:1}.wx .top .d{font-size:16px;opacity:.95}
.wx .pane{background:rgba(255,255,255,.16);backdrop-filter:blur(6px);border-radius:16px;padding:10px 12px;margin:10px 0}
.wx .pane h5{margin:0 0 8px;font-size:12px;text-transform:uppercase;opacity:.75;font-weight:600;letter-spacing:.3px}
.wx .hrs{display:flex;gap:14px;overflow-x:auto;padding-bottom:4px}
.wx .hrs div{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:13px;min-width:34px}
.wx .day{display:grid;grid-template-columns:52px 28px 34px 1fr 34px;align-items:center;gap:6px;padding:7px 0;border-top:1px solid rgba(255,255,255,.18);font-size:15px}
.wx .day:first-of-type{border-top:0}
.wx .rng{height:5px;border-radius:3px;background:rgba(255,255,255,.25);position:relative}
.wx .rng i{position:absolute;top:0;bottom:0;border-radius:3px;background:linear-gradient(90deg,#8fd3ff,#ffd166,#ff9f43)}
.wx .tiles{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.wx .tiles .pane{margin:0;min-height:96px}
.wx .tiles b{font-size:28px;font-weight:500;display:block}
.wx .cities{display:flex;gap:6px;justify-content:center;margin-top:4px}
.wx .cities button{border:0;background:rgba(255,255,255,.2);color:#fff;border-radius:12px;padding:4px 10px;font:inherit;font-size:12px}
.wx .cities button.on{background:#fff;color:#1d6fd6;font-weight:600}
/* orologio */
.a2.clk{background:#000;color:#fff;min-height:100%;margin:0}
.clk .seg{background:#1c1c1e}.clk .seg button{color:#fff}.clk .seg button.on{background:#636366}
.clk .wc{display:flex;justify-content:space-between;align-items:center;padding:12px 2px;border-bottom:1px solid #2c2c2e}
.clk .wc b{font-size:38px;font-weight:300}.clk .wc small{color:#8e8e93;display:block}
.clk .face{display:block;margin:10px auto}
.clk .clkd{font-size:64px;font-weight:200;text-align:center;font-variant-numeric:tabular-nums;margin:26px 0}
.clk .rb{display:flex;justify-content:space-between;padding:0 10px}
.clk .rb button{width:78px;height:78px;border-radius:50%;border:2px solid #000;outline:2px solid #333;font:inherit;font-size:16px;background:#333;color:#fff}
.clk .rb button.go{background:#0a3d1a;color:#30d158;outline-color:#0a3d1a}.clk .rb button.stop{background:#3d0f0c;color:#ff453a;outline-color:#3d0f0c}
.clk .laps div{display:flex;justify-content:space-between;padding:10px 4px;border-bottom:1px solid #2c2c2e;font-variant-numeric:tabular-nums}
.clk .al{display:flex;justify-content:space-between;align-items:center;padding:10px 2px;border-bottom:1px solid #2c2c2e}
.clk .al b{font-size:44px;font-weight:300}.clk .al.off b,.clk .al.off small{color:#636366}
.clk .pre{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
.clk .pre button{border:0;border-radius:16px;background:#1c1c1e;color:#ff9f0a;padding:8px 14px;font:inherit}
/* musica / podcast */
.a2 .np2{display:flex;flex-direction:column;align-items:center;padding:8px 0}
.a2 .art{width:230px;height:230px;border-radius:14px;box-shadow:0 12px 30px rgba(0,0,0,.25);display:flex;align-items:flex-end;padding:12px;box-sizing:border-box;color:#fff;font-weight:700;font-size:18px}
.a2 .tt{align-self:stretch;margin:16px 4px 4px}.a2 .tt b{font-size:19px;display:block}.a2 .tt span{color:#ff2d55}
.a2 .prog{align-self:stretch;margin:8px 4px}.a2 .prog .bar2{height:5px}.a2 .prog .bar2 i{background:#8e8e93}
.a2 .prog div:last-child{display:flex;justify-content:space-between;font-size:11px;color:#8e8e93;margin-top:4px;font-variant-numeric:tabular-nums}
.a2 .ctl{display:flex;gap:44px;align-items:center;justify-content:center;margin:6px 0 10px}
.a2 .ctl button{border:0;background:none;font-size:30px;color:#111;padding:0}
.a2 .ctl button.pp{font-size:44px}
.a2 .tr{display:flex;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid #eee}
.a2 .tr .sq{width:46px;height:46px;border-radius:6px;flex:none}
.a2 .tr.on b{color:#ff2d55}
/* impostazioni */
.a2 .prof{display:flex;gap:12px;align-items:center}
.a2 .stor{display:flex;height:14px;border-radius:4px;overflow:hidden;margin:8px 0}
.a2 .leg{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:11px;color:#636366}
.a2 .leg i{display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:4px}
.a2 .stc{display:flex;align-items:flex-end;gap:6px;height:90px;margin:10px 0 2px}
.a2 .stc i{flex:1;background:#0a84ff;border-radius:3px 3px 0 0}
.a2 .stc i.td{background:#5e5ce6}
.a2 .stl{display:flex;gap:6px;font-size:10px;color:#8e8e93}.a2 .stl span{flex:1;text-align:center}
/* salute / fitness */
.a2 .hk{display:flex;justify-content:space-between;align-items:baseline}
.a2 .hk small{color:#8e8e93}
.a2 .hk b{font-size:24px}
.a2 .lbl{font-weight:600;font-size:14px}
/* domotica */
.a2 .rooms{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.a2 .a2dev{background:#fff;border-radius:16px;padding:12px;border:0;text-align:left;font:inherit;color:#111;min-height:92px;display:flex;flex-direction:column;justify-content:space-between}
.a2 .a2dev.on{background:#fff7d6}.a2 .a2dev span{font-size:24px}.a2 .a2dev small{color:#8e8e93}
.a2 .a2th{display:flex!important;flex-direction:row!important;align-items:center;justify-content:space-between}
.a2 .a2th b{font-size:44px;font-weight:300}
.a2 .a2th button{width:44px;height:44px;border-radius:50%;border:0;background:#f2f2f7;font-size:22px}
/* traduttore */
.a2 .tbox{background:#fff;border-radius:14px;padding:14px;margin:8px 0;min-height:70px}
.a2 .tbox small{color:#0a84ff;font-weight:600}.a2 .tbox p{font-size:20px;margin:6px 0 0}
.a2 .tbox.out{background:#0a84ff;color:#fff}.a2 .tbox.out small{color:#cfe4ff}
.a2 .chips{display:flex;gap:6px;flex-wrap:wrap}.a2 .chips button{border:1px solid #d1d1d6;background:#fff;border-radius:14px;padding:6px 10px;font:inherit;font-size:12px}
/* fotocamera */
.a2.cam2{background:#000;margin:0;padding:0;min-height:100%;color:#fff}
.cam2 .vf2{height:420px;position:relative;overflow:hidden}
.cam2 .vf2 .sc{position:absolute;inset:-20px;transition:transform .3s}
.cam2 .vf2 .gr{position:absolute;inset:0;background:linear-gradient(#ffffff22,#ffffff22) 33.3% 0/1px 100% no-repeat,linear-gradient(#ffffff22,#ffffff22) 66.6% 0/1px 100% no-repeat,linear-gradient(#ffffff22,#ffffff22) 0 33.3%/100% 1px no-repeat,linear-gradient(#ffffff22,#ffffff22) 0 66.6%/100% 1px no-repeat}
.cam2 .zm{position:absolute;bottom:12px;left:50%;transform:translateX(-50%);display:flex;gap:6px;background:#0006;border-radius:20px;padding:4px}
.cam2 .zm button{width:34px;height:34px;border-radius:50%;border:0;background:#0008;color:#fff;font-size:11px}
.cam2 .zm button.on{color:#ffd60a;font-weight:700}
.cam2 .md{display:flex;gap:18px;justify-content:center;font-size:12px;letter-spacing:1px;margin:12px 0}
.cam2 .md button{border:0;background:none;color:#fff;font:inherit;font-size:12px}.cam2 .md button.on{color:#ffd60a;font-weight:700}
.cam2 .sb{display:flex;justify-content:space-between;align-items:center;padding:6px 34px}
.cam2 .shot{width:70px;height:70px;border-radius:50%;border:4px solid #fff;background:#fff;box-shadow:inset 0 0 0 3px #000}
.cam2 .shot.rec{background:#ff3b30}
.cam2 .thumb{width:44px;height:44px;border-radius:8px;background:#333 center/cover}
.cam2.fl .vf2:after{content:"";position:absolute;inset:0;background:#fff;animation:a2fl .25s}
@keyframes a2fl{from{opacity:1}to{opacity:0}}
/* store / tv / libri / file */
.a2 .hero{border-radius:16px;color:#fff;padding:16px;min-height:150px;display:flex;flex-direction:column;justify-content:flex-end;margin:6px 0}
.a2 .hero small{opacity:.85;text-transform:uppercase;font-size:11px;font-weight:700;letter-spacing:.5px}
.a2 .hero b{font-size:22px}
.a2 .rowx{display:flex;gap:10px;overflow-x:auto;padding-bottom:4px}
.a2 .rowx>div{flex:none;width:130px}
.a2 .poster{height:74px;border-radius:10px;position:relative;overflow:hidden}
.a2 .poster i{position:absolute;left:0;bottom:0;height:3px;background:#ff453a}
.a2 .cover{width:96px;height:140px;border-radius:4px 8px 8px 4px;box-shadow:2px 3px 8px rgba(0,0,0,.25);display:flex;align-items:flex-end;padding:8px;box-sizing:border-box;color:#fff;font-size:12px;font-weight:700}
.a2 .fgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;text-align:center;font-size:12px}
.a2 .fgrid button{border:0;background:none;font:inherit;color:inherit}
.a2 .fgrid .fi{font-size:44px;display:block}
.a2 .wl .wcard{border-radius:14px;height:120px;color:#fff;padding:14px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;margin-top:-64px;box-shadow:0 -4px 14px rgba(0,0,0,.18);position:relative;border:0;width:100%;text-align:left;font:inherit}
.a2 .wl .wcard:first-child{margin-top:0}
.a2 .wl .wcard.open{margin-bottom:70px}
.a2 .qr{width:120px;height:120px;margin:8px auto;display:block;background:#fff;padding:6px;border-radius:8px}
/* app del lavoro */
.wk{padding:0 0 28px}
.wk .wh{color:#fff;padding:16px 16px 18px;display:flex;gap:12px;align-items:center}
.wk .wh .wi{width:46px;height:46px;border-radius:12px;background:rgba(255,255,255,.22);display:flex;align-items:center;justify-content:center}
.wk .wh .wi svg{width:28px;height:28px;fill:#fff}
.wk .wh b{font-size:19px;display:block}.wk .wh small{opacity:.9;font-size:12px}
.wk .wh .on{margin-left:auto;background:rgba(255,255,255,.22);border-radius:12px;padding:4px 9px;font-size:11px;font-weight:600;white-space:nowrap}
.wk .wb{padding:4px 14px}
.wk .ag2{font-size:12px;text-transform:uppercase;color:#8e8e93;font-weight:600;letter-spacing:.3px;margin:16px 4px 6px}
.wk .it{display:flex;gap:10px;align-items:flex-start;background:#fff;border-radius:14px;padding:12px;margin:8px 0;width:100%;border:0;text-align:left;font:inherit;color:inherit;box-shadow:0 1px 2px rgba(0,0,0,.05)}
.wk .it.still{opacity:.95}
.wk .it .ix{flex:1;min-width:0}.wk .it .ix b{display:block;font-size:15px}.wk .it .ix span{display:block;color:#636366;font-size:13px;margin-top:2px}
.wk .it .ix small{display:inline-block;margin-top:6px;font-size:11px;font-weight:600;padding:2px 8px;border-radius:10px;background:#f2f2f7;color:#3a3a3c}
.wk .it .lk{color:#ff9f0a;font-weight:600}
.wk .dot{width:12px;height:12px;border-radius:50%;flex:none;margin-top:4px;box-shadow:0 0 0 3px #fff,0 0 0 4px #e5e5ea}
.wk .log{position:relative;padding-left:4px}
.wk .log .it{border-radius:0;margin:0;box-shadow:none;border-bottom:1px solid #f0f0f0}
.wk .log .it:first-child{border-radius:14px 14px 0 0}.wk .log .it:last-child{border-radius:0 0 14px 14px;border-bottom:0}
.wk .log .it:only-child{border-radius:14px}
.wk .tm{font-variant-numeric:tabular-nums;font-weight:700;font-size:15px;min-width:46px;color:#111}
.wk .tk{background:#fff;border-radius:16px;margin:10px 0;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,.08);border:0;width:100%;padding:0;text-align:left;font:inherit;color:inherit;display:block}
.wk .tk .tt2{padding:12px 14px;display:flex;justify-content:space-between;align-items:center;color:#fff}
.wk .tk .tr2{padding:12px 14px;font-size:17px;font-weight:700}
.wk .tk .tr2 small{display:block;font-weight:400;font-size:12px;color:#636366;margin-top:4px}
.wk .tk .perf{border-top:2px dashed #e5e5ea;margin:0 10px;position:relative}
.wk .tk .tb{padding:10px 14px;display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#636366}
.wk .tk .tb svg{width:44px;height:44px}
.wk .fl2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.wk .a2file{background:#fff;border-radius:14px;padding:12px;border:0;text-align:left;font:inherit;color:inherit;display:flex;flex-direction:column;gap:8px;min-height:120px;box-shadow:0 1px 2px rgba(0,0,0,.05)}
.wk .a2file .fty{width:38px;height:46px;border-radius:4px 12px 4px 4px;display:flex;align-items:flex-end;justify-content:center;color:#fff;font-size:10px;font-weight:800;padding-bottom:5px;box-sizing:border-box}
.wk .a2file b{font-size:13px;word-break:break-word}.wk .a2file small{color:#8e8e93;font-size:11px}
.wk .stat{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}
.wk .stat div{background:#fff;border-radius:12px;padding:10px;text-align:center}
.wk .stat b{display:block;font-size:18px}.wk .stat small{color:#8e8e93;font-size:11px}
.wk .prof3 .ix{flex:1}.wk .prof3 .ix b{display:block;font-size:17px}.wk .prof3 .ix span{display:block;color:#636366;font-size:13px}.wk .prof3 .ix small{display:inline-block;margin-top:4px;font-size:12px;font-weight:600}
.wk .avl{display:flex;justify-content:space-between;align-items:center;background:#fff;border-radius:14px;padding:12px 14px;margin:8px 0}.wk .avl b{display:block}.wk .avl small{color:#8e8e93}
.wk .prof3{display:flex;gap:12px;align-items:center;background:#fff;border-radius:16px;padding:14px;margin:10px 0;border:0;width:100%;text-align:left;font:inherit;color:inherit}
.wk .news1{background:#fff;border-radius:14px;overflow:hidden;margin:10px 0;border:0;width:100%;padding:0;text-align:left;font:inherit;color:inherit;display:block}
.wk .news1 .ni{height:110px}
.wk .news1 div:last-child{padding:12px}
.wk .news1 b{font-family:Georgia,serif;font-size:19px;line-height:1.25;display:block}
.wk .news1 small{color:#8e8e93;font-size:12px}
.wk .bal{background:#fff;border-radius:16px;padding:16px;margin:10px 0;text-align:center}
.wk .bal b{font-size:34px;display:block}
.wk .wd{padding:14px}
.wk .wd .dh{background:#fff;border-radius:16px;padding:14px;margin-bottom:10px}
.wk .wd .dh b{font-size:18px;display:block}.wk .wd .dh small{color:#8e8e93}
.wk .wd .dbody{background:#fff;border-radius:16px;padding:14px;line-height:1.5}
.wk .wd .a2b{display:block;width:fit-content;max-width:80%;padding:8px 12px;border-radius:16px;margin:4px 0;font-size:14px;line-height:1.35}
.wk .wd .a2b.a2r{margin-left:auto;background:#0a84ff;color:#fff;border-bottom-right-radius:4px}
.wk .wd .a2b.a2l{background:#e9e9eb;border-bottom-left-radius:4px}
.wk .wd .a2b small{display:block;font-size:10px;opacity:.7;margin-bottom:2px}
.wk .wd .kv{display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid #f0f0f0}
.wk .wd .kv:last-child{border-bottom:0}.wk .wd .kv span{color:#8e8e93}.wk .wd .kv b{text-align:right}
/* notte: le schermate con colori propri non si invertono */
.phone.night.inapp #view .ownbg{filter:invert(1) hue-rotate(180deg)!important}
.phone.night.inapp #view .ownbg :is(img,svg,canvas,video){filter:none!important}
.phone.night.inapp #view .ownbg [style*="background"]{filter:none!important}
`;
const sEl=document.createElement("style");sEl.textContent=css;document.head.appendChild(sEl);

/* ================= APP DI CONTORNO ================= */
const li=(a,b,opt)=>{opt=opt||{};const tag=opt.x?"button":"div";return `<${tag} ${opt.x?`type="button" data-a2="${opt.x}"`:""} class="li${opt.chev?" chev":""}">${opt.ic?`<span class="ico" style="background:${opt.bg||"#8e8e93"}">${opt.ic}</span>`:""}<span class="lt">${a}${opt.sub?`<small>${opt.sub}</small>`:""}</span>${b!=null&&b!==""?`<span class="rv">${b}</span>`:""}${opt.end||""}</${tag}>`;};
const seg=(app,key,cur,items)=>`<div class="seg">${items.map(([k,l])=>`<button type="button" class="${cur===k?"on":""}" data-a2="${app}:${key}:${k}">${l}</button>`).join("")}</div>`;
const tgl=(id,on)=>`<button type="button" class="tgl${on?" on":""}" data-a2="tg:${id}" aria-label="on/off"></button>`;
const TG={};const isOn=(id,def)=>id in TG?TG[id]:def;

/* ---- METEO ---- */
const WX=[["Sereno","Clear","☀️","🌙"],["Poco nuvoloso","Mostly clear","🌤️","☁️"],["Nuvoloso","Cloudy","☁️","☁️"],["Pioggia","Rain","🌧️","🌧️"],["Pioviggine","Drizzle","🌦️","🌧️"],["Nebbia","Fog","🌫️","🌫️"],["Temporale","Thunderstorm","⛈️","⛈️"]];
function meteo(){
 const s=st("meteo",{c:0});const cities=[city(),...(EN?["Rome","Milan"]:["Roma","Milano"]).filter(x=>x!==city())].slice(0,3);
 const r=seed("wx"+cities[s.c]);const base=7+Math.floor(r()*12),wi=[0,1,1,2,2,3,4,5][Math.floor(r()*8)];
 const night=hr()>=18||hr()<7;const w=WX[wi];const ic=i=>night&&WX[i][3]?WX[i][3]:WX[i][2];
 const bg=wi>=3?(night?"#2b3545,#11161f":"#6b7d93,#3d4a5c"):night?"#1b2a52,#060b1d":"#4fa3ff,#1d6fd6";
 const H0=hr();const temps=Array.from({length:24},(_,i)=>{const hh=(H0+i)%24;return Math.round(base-4+8*Math.sin((hh-8)/24*2*Math.PI)+(r()*2-1));});
 const hrs=temps.map((t,i)=>{const hh=(H0+i)%24;const wj=Math.min(6,Math.max(0,wi+Math.round(r()*2-1)));const nt=hh>=18||hh<7;return `<div><small>${i?pad2(hh):T("Ora","Now")}</small><span>${nt&&WX[wj][3]?WX[wj][3]:WX[wj][2]}</span><b>${t}°</b></div>`;}).join("");
 const D=EN?["Today","Thu","Fri","Sat","Sun","Mon","Tue","Wed","Thu","Fri"]:["Oggi","Gio","Ven","Sab","Dom","Lun","Mar","Mer","Gio","Ven"];
 const days=D.map((d,i)=>{const lo=base-6+Math.round(r()*4),hi=lo+5+Math.round(r()*5),wj=Math.floor(r()*5);return {d,lo,hi,wj};});
 const mn=Math.min(...days.map(x=>x.lo)),mx=Math.max(...days.map(x=>x.hi));
 const dayH=days.map(x=>`<div class="day"><span>${x.d}</span><span>${WX[x.wj][2]}</span><span style="opacity:.7">${x.lo}°</span><span class="rng"><i style="left:${(x.lo-mn)/(mx-mn)*100}%;right:${100-(x.hi-mn)/(mx-mn)*100}%"></i></span><span>${x.hi}°</span></div>`).join("");
 const hum=55+Math.floor(r()*35),wind=4+Math.floor(r()*22),uv=night?0:Math.floor(r()*4),vis=wi===5?1:8+Math.floor(r()*12),pr=1005+Math.floor(r()*20),feel=temps[0]-(wind>14?2:0)-(hum>80?1:0),aq=20+Math.floor(r()*50);
 const dir=(EN?["N","NE","E","SE","S","SW","W","NW"]:["N","NE","E","SE","S","SO","O","NO"])[Math.floor(r()*8)];
 const rain=wi>=3?Math.round(2+r()*12):0;
 return `<div class="a2 wx ownbg" style="background:linear-gradient(180deg,${bg})">
 <div class="cities">${cities.map((c,i)=>`<button type="button" class="${i===s.c?"on":""}" data-a2="meteo:c:${i}">${i?"":"➤ "}${h(c)}</button>`).join("")}</div>
 <div class="top"><div class="c">${h(cities[s.c])}</div><div class="t">${temps[0]}°</div><div class="d">${T(w[0],w[1])}</div><div class="d">${T("Max","H:")} ${days[0].hi}° ${T("Min","L:")} ${days[0].lo}°</div></div>
 <div class="pane"><h5>${wi>=3?T("Pioggia prevista nelle prossime ore.","Rain expected in the next hours."):T("Tempo stabile per il resto della giornata.","Steady conditions for the rest of the day.")}</h5><div class="hrs">${hrs}</div></div>
 <div class="pane"><h5>📅 ${T("Previsioni a 10 giorni","10-day forecast")}</h5>${dayH}</div>
 <div class="tiles">
  <div class="pane"><h5>🌡️ ${T("Percepita","Feels like")}</h5><b>${feel}°</b><small>${feel<temps[0]?T("Il vento la fa sembrare più fredda.","Wind makes it feel colder."):T("Simile alla temperatura reale.","Similar to the actual temperature.")}</small></div>
  <div class="pane"><h5>💧 ${T("Umidità","Humidity")}</h5><b>${hum}%</b><small>${T("Punto di rugiada","Dew point")} ${Math.round(temps[0]-(100-hum)/5)}°</small></div>
  <div class="pane"><h5>🌬️ ${T("Vento","Wind")}</h5><b>${wind} km/h</b><small>${T("Direzione","Direction")} ${dir} · ${T("raffiche","gusts")} ${wind+8} km/h</small></div>
  <div class="pane"><h5>☀️ ${T("Indice UV","UV index")}</h5><b>${uv}</b><small>${uv<3?T("Basso","Low"):T("Moderato","Moderate")}</small></div>
  <div class="pane"><h5>🌅 ${T("Tramonto","Sunset")}</h5><b>17:0${Math.floor(r()*9)}</b><small>${T("Alba","Sunrise")}: 07:${10+Math.floor(r()*30)}</small></div>
  <div class="pane"><h5>☔ ${T("Precipitazioni","Precipitation")}</h5><b>${rain} mm</b><small>${T("nelle ultime 24 ore","in the last 24 h")}</small></div>
  <div class="pane"><h5>👁️ ${T("Visibilità","Visibility")}</h5><b>${vis} km</b><small>${vis<3?T("Nebbia in zona.","Fog in the area."):T("Visibilità buona.","Clear view.")}</small></div>
  <div class="pane"><h5>⏲️ ${T("Pressione","Pressure")}</h5><b>${pr}</b><small>hPa</small></div>
 </div>
 <div class="pane"><h5>🍃 ${T("Qualità dell'aria","Air quality")}</h5><b style="font-size:22px">${aq} · ${aq<40?T("Buona","Good"):T("Discreta","Fair")}</b><div class="rng" style="margin-top:8px"><i style="left:0;right:${100-aq}%;background:linear-gradient(90deg,#34c759,#ffd60a)"></i></div></div>
 </div>`;}

/* ---- OROLOGIO ---- */
let swT=0,swRun=false,swLast=0,laps=[],tmLeft=0,tmRun=false,tmLast=0;
const swFmt=ms=>`${pad2(Math.floor(ms/60000))}:${pad2(Math.floor(ms/1000)%60)},${pad2(Math.floor(ms/10)%100)}`;
const tmFmt=s=>`${pad2(Math.floor(s/3600))}:${pad2(Math.floor(s/60)%60)}:${pad2(Math.floor(s)%60)}`;
function face(t){const [H,M]=t.split(":").map(Number);const a=(M/60)*360,b=((H%12)/12)*360+M/2;
 return `<svg class="face" viewBox="0 0 200 200" width="200" height="200"><circle cx="100" cy="100" r="96" fill="#1c1c1e"/>${Array.from({length:60},(_,i)=>{const g=i*6*Math.PI/180,l=i%5?6:12;return `<line x1="${100+88*Math.sin(g)}" y1="${100-88*Math.cos(g)}" x2="${100+(88-l)*Math.sin(g)}" y2="${100-(88-l)*Math.cos(g)}" stroke="${i%5?"#636366":"#fff"}" stroke-width="${i%5?1:2.5}"/>`;}).join("")}${[12,3,6,9].map((n,i)=>`<text x="${100+66*Math.sin(i*Math.PI/2)}" y="${106-66*Math.cos(i*Math.PI/2)}" fill="#fff" font-size="18" text-anchor="middle" font-family="system-ui">${n}</text>`).join("")}<line x1="100" y1="100" x2="${100+48*Math.sin(b*Math.PI/180)}" y2="${100-48*Math.cos(b*Math.PI/180)}" stroke="#fff" stroke-width="6" stroke-linecap="round"/><line x1="100" y1="100" x2="${100+72*Math.sin(a*Math.PI/180)}" y2="${100-72*Math.cos(a*Math.PI/180)}" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="100" r="5" fill="#ff9f0a"/></svg>`;}
const addH=(t,d)=>{const [a,b]=t.split(":").map(Number);return pad2(((a+d)%24+24)%24)+":"+pad2(b);};
function clock(){const s=st("clock",{tab:"wc"});const t=now();let body="";
 if(s.tab==="wc"){body=face(t)+[[T("Roma","Rome"),0],[T("Londra","London"),-1],["New York",-6],["Tokyo",8],["Sydney",10]].map(([c,d])=>`<div class="wc"><div><small>${d===0?T("Oggi, +0 h","Today, +0h"):(T("Oggi","Today")+", "+(d>0?"+":"")+d+" h")}</small><span style="font-size:20px">${c}</span></div><b>${addH(t,d)}</b></div>`).join("");}
 else if(s.tab==="al"){const AL=[["06:45",T("Feriali","Weekdays"),true],["07:30",T("Sveglia","Alarm"),false],["08:30",T("Sabato","Saturday"),false],["14:00",T("Pisolino","Nap"),false]];
  body=AL.map((a,i)=>{const on=isOn("al"+i,a[2]);return `<div class="al${on?"":" off"}"><div><b>${a[0]}</b><small style="display:block">${a[1]}</small></div>${tgl("al"+i,on)}</div>`;}).join("");}
 else if(s.tab==="sw"){body=`<div class="clkd" data-sw>${swFmt(swT)}</div><div class="rb"><button type="button" data-a2="sw:${swRun?"lap":"reset"}">${swRun?T("Giro","Lap"):T("Azzera","Reset")}</button><button type="button" class="${swRun?"stop":"go"}" data-a2="sw:${swRun?"stop":"go"}">${swRun?T("Ferma","Stop"):T("Avvia","Start")}</button></div><div class="laps">${laps.map((l,i)=>`<div><span>${T("Giro","Lap")} ${laps.length-i}</span><span>${swFmt(l)}</span></div>`).join("")}</div>`;}
 else {body=`<div class="clkd" data-tm>${tmFmt(tmLeft)}</div><div class="pre">${[1,3,5,10,15,30].map(m=>`<button type="button" data-a2="tm:set:${m*60}">${m} min</button>`).join("")}</div><div class="rb" style="margin-top:22px"><button type="button" data-a2="tm:cancel">${T("Annulla","Cancel")}</button><button type="button" class="${tmRun?"stop":"go"}" data-a2="tm:${tmRun?"pause":"go"}">${tmRun?T("Pausa","Pause"):T("Avvia","Start")}</button></div>`;}
 return `<div class="a2 clk ownbg">${seg("clock","tab",s.tab,[["wc",T("Mondiale","World")],["al",T("Sveglie","Alarms")],["sw",T("Cronometro","Stopwatch")],["tm","Timer"]])}${body}</div>`;}
setInterval(()=>{const t=performance.now();
 if(swRun){swT+=t-swLast;swLast=t;const e=document.querySelector("[data-sw]");if(e)e.textContent=swFmt(swT);}
 if(tmRun){tmLeft=Math.max(0,tmLeft-(t-tmLast)/1000);tmLast=t;const e=document.querySelector("[data-tm]");if(e)e.textContent=tmFmt(Math.ceil(tmLeft));if(tmLeft<=0){tmRun=false;if(navigator.vibrate)try{navigator.vibrate([200,100,200]);}catch(_){}if(typeof toast==="function")toast(T("⏰ Timer terminato","⏰ Timer done"));re();}}
 if(mp.play){mp.pos+=(t-mp.last)/1000;mp.last=t;const tr=TRACKS[mp.i];if(mp.pos>=tr[2]){mp.i=(mp.i+1)%TRACKS.length;mp.pos=0;re();}else{const e=document.querySelector("[data-mp]");if(e)e.style.width=(mp.pos/tr[2]*100)+"%";const e2=document.querySelector("[data-mpt]");if(e2)e2.textContent=mmss(mp.pos);const e3=document.querySelector("[data-mpr]");if(e3)e3.textContent="−"+mmss(tr[2]-mp.pos);}}
},100);

/* ---- MUSICA ---- */
const TRACKS=[["Strade di notte","Le Luci del Porto",214,"#ff6b8b,#5e2a84"],["Mare d'inverno","Sara Valli",187,"#5ac8fa,#1d3c78"],["Ritorno a casa","I Treni Lenti",241,"#ffb86b,#b8452a"],["Sabato","Nora & i Vicini",176,"#34c759,#0b5d3b"],["Luci sul porto","Le Luci del Porto",205,"#bf5af2,#2a1a5e"],["Domenica lenta","Tommaso Riva",229,"#ffd60a,#c76b00"],["Ultimo autobus","Sara Valli",198,"#64d2ff,#30508a"]];
const mp={i:0,pos:41,play:false,last:0};
const mmss=s=>`${Math.floor(s/60)}:${pad2(Math.floor(s)%60)}`;
function music(){const r=seed("mu");if(!ST.music){ST.music={};mp.i=Math.floor(r()*TRACKS.length);}const tr=TRACKS[mp.i];
 return `<div class="a2"><div class="np2"><div class="art" style="background:linear-gradient(145deg,${tr[3]})">${h(tr[0])}</div>
 <div class="tt"><b>${h(tr[0])}</b><span>${h(tr[1])}</span></div>
 <div class="prog"><div class="bar2"><i data-mp style="width:${mp.pos/tr[2]*100}%"></i></div><div><span data-mpt>${mmss(mp.pos)}</span><span data-mpr>−${mmss(tr[2]-mp.pos)}</span></div></div>
 <div class="ctl"><button type="button" data-a2="mp:prev">⏮</button><button type="button" class="pp" data-a2="mp:pp">${mp.play?"⏸":"▶"}</button><button type="button" data-a2="mp:next">⏭</button></div></div>
 <h4>${T("In coda · Playlist «Serate»","Up next · “Evenings” playlist")}</h4>${TRACKS.map((t,i)=>`<button type="button" class="tr${i===mp.i?" on":""}" data-a2="mp:pick:${i}" style="width:100%;border-left:0;border-right:0;border-top:0;background:none;font:inherit;text-align:left"><span class="sq" style="background:linear-gradient(145deg,${t[3]})"></span><span style="flex:1"><b>${h(t[0])}</b><small style="display:block;color:#8e8e93">${h(t[1])}</small></span><small style="color:#8e8e93">${mmss(t[2])}</small></button>`).join("")}</div>`;}

/* ---- PODCAST ---- */
const PODS=[["Storie dal mare","Stories from the sea","#0a84ff,#30b0c7",24],["Cinque minuti di economia","Five-minute economics","#34c759,#0b5d3b",9],["Il giallo della settimana","Mystery of the week","#ff9f0a,#c0392b",41],["Cucina di casa","Home cooking","#ff6b8b,#c837ab",28],["Parole in viaggio","Words on the road","#5e5ce6,#2a1a5e",33]];
function podcast(){const s=st("podcast",{i:0});const p=PODS[s.i];
 return `<div class="a2"><h3>Podcast</h3><div class="hero" style="background:linear-gradient(145deg,${p[2]})"><small>${T("In ascolto","Now playing")}</small><b>${T(p[0],p[1])} · Ep. ${12+s.i*3}</b><span style="font-size:13px;opacity:.9">${mp.play&&ST.pod?T("In riproduzione","Playing"):T(`${Math.floor(p[3]*.6)} min rimanenti`,`${Math.floor(p[3]*.6)} min left`)}</span></div>
 <h4>${T("I tuoi programmi","Your shows")}</h4><div class="a2g">${PODS.map((x,i)=>li(`<b>${T(x[0],x[1])}</b>`,T(`${x[3]} min`,`${x[3]} min`),{x:"pod:"+i,ic:"🎙️",bg:`linear-gradient(145deg,${x[2]})`,sub:T(`Ep. ${12+i*3} · ${["ieri","2 giorni fa","lunedì","la scorsa settimana","3 settimane fa"][i]}`,`Ep. ${12+i*3} · ${["yesterday","2 days ago","Monday","last week","3 weeks ago"][i]}`)})).join("")}</div></div>`;}

/* ---- IMPOSTAZIONI ---- */
function batt(){const b=document.getElementById("stBat");const m=b&&b.textContent.match(/\d+/);return m?+m[0]:72;}
function settings(){const s=st("set",{p:""});const r=seed("set");const net=["CASA_5G","FASTWEB-2.4","TIM-81923","Vodafone-A3","WiFi-Casa"][Math.floor(r()*5)];
 const own=owner();const av=typeof REAL!=="undefined"&&REAL.avatar?REAL.avatar(own,58):"";
 if(s.p==="st"){const d=EN?["M","T","W","T","F","S","S"]:["L","M","M","G","V","S","D"];const v=d.map(()=>2+r()*5);const avg=v.reduce((a,b)=>a+b,0)/7;
  return `<div class="a2"><button type="button" class="back2" data-a2="set:p:">‹ ${T("Impostazioni","Settings")}</button><h3>${T("Tempo di utilizzo","Screen Time")}</h3><div class="card"><div class="muted">${T("Media giornaliera","Daily average")}</div><div class="big">${Math.floor(avg)} h ${Math.floor(avg%1*60)} min</div><div class="stc">${v.map((x,i)=>`<i class="${i===6?"td":""}" style="height:${x/7*100}%"></i>`).join("")}</div><div class="stl">${d.map(x=>`<span>${x}</span>`).join("")}</div></div>
  <h4>${T("App più usate","Most used")}</h4><div class="a2g">${[[T("Messaggi","Messages"),"💬","#34c759"],["Social","📸","#c837ab"],["Browser","🌐","#0a84ff"],[T("Mappe","Maps"),"🗺️","#30b0c7"],[T("Musica","Music"),"🎵","#ff2d55"]].map((a,i)=>li(a[0],`${Math.max(4,Math.floor((5-i)*avg*9))} min`,{ic:a[1],bg:a[2]})).join("")}</div>
  <div class="a2g">${li(T("Sblocchi","Pickups"),Math.floor(60+r()*60)+T(" al giorno"," a day"))}${li(T("Notifiche","Notifications"),Math.floor(80+r()*120)+T(" al giorno"," a day"))}</div></div>`;}
 if(s.p==="bat"){const b=batt();const pts=Array.from({length:24},(_,i)=>Math.max(8,Math.min(100,b+(23-i)*3.2*(i<16?1:-.4)+(r()*6-3))));
  return `<div class="a2"><button type="button" class="back2" data-a2="set:p:">‹ ${T("Impostazioni","Settings")}</button><h3>${T("Batteria","Battery")}</h3><div class="card"><div class="muted">${T("Livello attuale","Current level")}</div><div class="big">${b}%</div><svg viewBox="0 0 240 70" width="100%" height="80" style="margin-top:8px"><polyline fill="none" stroke="#34c759" stroke-width="2.5" points="${pts.map((p,i)=>`${i*10.4},${70-p*.66}`).join(" ")}"/></svg><div class="stl"><span>-24 h</span><span>-12 h</span><span>${T("Ora","Now")}</span></div></div>
  <div class="a2g">${li(T("Modalità risparmio energetico","Low Power Mode"),"",{end:tgl("lpm",isOn("lpm",b<20))})}${li(T("Stato della batteria","Battery Health"),T("Capacità massima 87%","Maximum capacity 87%"),{chev:1})}</div>
  <h4>${T("Uso per app","Usage by app")}</h4><div class="a2g">${[["Social",31],[T("Mappe","Maps"),18],[T("Messaggi","Messages"),14],[T("Fotocamera","Camera"),9],["Browser",7]].map(a=>li(a[0],a[1]+"%")).join("")}</div></div>`;}
 if(s.p==="gen"){const cap=128,used=Math.round(54+r()*50);
  return `<div class="a2"><button type="button" class="back2" data-a2="set:p:">‹ ${T("Impostazioni","Settings")}</button><h3>${T("Info","About")}</h3><div class="a2g">${li(T("Nome","Name"),T("iPhone di ","")+h(own.split(" ")[0])+T("","'s phone"))}${li(T("Versione software","Software version"),"18.2")}${li(T("Modello","Model"),T("Telefono 15 · 128 GB","Phone 15 · 128 GB"))}${li(T("Brani","Songs"),String(Math.floor(r()*400)))}${li(T("Foto","Photos"),String(1200+Math.floor(r()*4000)).replace(/\B(?=(\d{3})+(?!\d))/g,EN?",":"."))}${li(T("Capacità","Capacity"),cap+" GB")}${li(T("Disponibile","Available"),(cap-used)+" GB")}</div>
  <h4>${T("Spazio","Storage")}</h4><div class="card"><div class="muted">${used} GB ${T("di","of")} ${cap} GB ${T("usati","used")}</div><div class="stor"><i style="width:${used*.32}%;background:#ff9f0a"></i><i style="width:${used*.25}%;background:#ff3b30"></i><i style="width:${used*.18}%;background:#34c759"></i><i style="width:${used*.25}%;background:#8e8e93"></i></div><div class="leg"><span><i style="background:#ff9f0a"></i>${T("Foto","Photos")}</span><span><i style="background:#ff3b30"></i>App</span><span><i style="background:#34c759"></i>${T("Messaggi","Messages")}</span><span><i style="background:#8e8e93"></i>${T("Sistema","System")}</span></div></div></div>`;}
 return `<div class="a2"><h3>${T("Impostazioni","Settings")}</h3>
 <div class="a2g"><div class="li prof">${av}<span class="lt"><b style="font-size:18px">${h(own)}</b><small>${T("Account, iCloud, contenuti multimediali e acquisti","Account, iCloud, Media & Purchases")}</small></span></div></div>
 <div class="a2g">${li(T("Uso in aereo","Airplane Mode"),"",{ic:"✈️",bg:"#ff9f0a",end:tgl("air",isOn("air",false))})}${li("Wi‑Fi",isOn("air",false)?T("No","Off"):net,{ic:"📶",bg:"#0a84ff",chev:1})}${li("Bluetooth",T("Sì","On"),{ic:"🔵",bg:"#0a84ff",chev:1})}${li(T("Cellulare","Cellular"),"",{ic:"📡",bg:"#34c759",chev:1})}${li("Hotspot",T("No","Off"),{ic:"🔗",bg:"#34c759",chev:1})}</div>
 <div class="a2g">${li(T("Notifiche","Notifications"),"",{ic:"🔔",bg:"#ff3b30",chev:1})}${li(T("Suoni e feedback aptico","Sounds & Haptics"),"",{ic:"🔊",bg:"#ff2d55",chev:1})}${li(T("Full immersion","Focus"),"",{ic:"🌙",bg:"#5e5ce6",chev:1})}${li(T("Tempo di utilizzo","Screen Time"),"",{ic:"⏳",bg:"#5e5ce6",chev:1,x:"set:p:st"})}</div>
 <div class="a2g">${li(T("Generali","General"),"",{ic:"⚙️",bg:"#8e8e93",chev:1,x:"set:p:gen"})}${li(T("Schermo e luminosità","Display & Brightness"),"",{ic:"☀️",bg:"#0a84ff",chev:1})}${li(T("Sfondo","Wallpaper"),"",{ic:"🖼️",bg:"#30b0c7",chev:1})}${li(T("Batteria","Battery"),batt()+"%",{ic:"🔋",bg:"#34c759",chev:1,x:"set:p:bat"})}${li(T("Privacy e sicurezza","Privacy & Security"),"",{ic:"✋",bg:"#0a84ff",chev:1})}</div>
 <div class="a2g">${li(T("Password","Passwords"),"",{ic:"🔑",bg:"#8e8e93",chev:1})}${li("Wallet",""	,{ic:"👛",bg:"#000",chev:1})}</div></div>`;}

/* ---- SALUTE ---- */
function health(){const r=seed("hl");const steps=Array.from({length:7},()=>2500+Math.floor(r()*9000));const t=steps[6];const mx=Math.max(...steps);
 const d=EN?["M","T","W","T","F","S","S"]:["L","M","M","G","V","S","D"];
 const hrp=Array.from({length:24},(_,i)=>58+Math.round(18*Math.sin(i/3)+r()*14));const sl=6+r()*2;
 return `<div class="a2"><h3>${T("Riepilogo","Summary")}</h3>
 <div class="card"><div class="hk"><span class="lbl" style="color:#ff6b3d">🔥 ${T("Passi","Steps")}</span><small>${T("Oggi","Today")}</small></div><b class="big">${t.toLocaleString(EN?"en-US":"it-IT")}</b><span class="muted"> ${T("passi","steps")}</span><div class="stc" style="height:70px">${steps.map((s,i)=>`<i class="${i===6?"td":""}" style="height:${s/mx*100}%;background:${i===6?"#ff6b3d":"#ffb38a"}"></i>`).join("")}</div><div class="stl">${d.map(x=>`<span>${x}</span>`).join("")}</div></div>
 <div class="card"><div class="hk"><span class="lbl" style="color:#ff2d55">❤️ ${T("Frequenza cardiaca","Heart Rate")}</span><small>${now()}</small></div><b class="big">${hrp[23]}</b><span class="muted"> BPM</span><svg viewBox="0 0 240 60" width="100%" height="64"><polyline fill="none" stroke="#ff2d55" stroke-width="2" points="${hrp.map((v,i)=>`${i*10.4},${60-(v-40)*.9}`).join(" ")}"/></svg><div class="muted">${T("Intervallo oggi","Today's range")}: ${Math.min(...hrp)}–${Math.max(...hrp)} BPM</div></div>
 <div class="card"><div class="hk"><span class="lbl" style="color:#5e5ce6">🛏️ ${T("Sonno","Sleep")}</span><small>${T("Ieri notte","Last night")}</small></div><b class="big">${Math.floor(sl)} h ${Math.floor(sl%1*60)} min</b><div class="stor" style="height:18px"><i style="width:12%;background:#bf5af2"></i><i style="width:48%;background:#5e5ce6"></i><i style="width:22%;background:#0a84ff"></i><i style="width:18%;background:#64d2ff"></i></div><div class="leg"><span><i style="background:#bf5af2"></i>${T("Sveglio","Awake")}</span><span><i style="background:#5e5ce6"></i>Core</span><span><i style="background:#0a84ff"></i>${T("Profondo","Deep")}</span><span><i style="background:#64d2ff"></i>REM</span></div></div>
 <div class="a2g">${li(T("Distanza a piedi e di corsa","Walking + Running Distance"),fmt((t*.00075).toFixed(1))+" km",{ic:"🚶",bg:"#ff6b3d"})}${li(T("Piani saliti","Flights Climbed"),String(Math.floor(r()*14)),{ic:"🪜",bg:"#ff6b3d"})}${li(T("Energia attiva","Active Energy"),Math.floor(t*.04)+" kcal",{ic:"🔥",bg:"#ff3b30"})}${li(T("Livello rumore ambientale","Environmental Sound"),(55+Math.floor(r()*20))+" dB",{ic:"👂",bg:"#5e5ce6"})}</div></div>`;}

/* ---- FITNESS ---- */
function fit(){const r=seed("ft");const m=[.3+r()*.8,.2+r()*.9,.3+r()*.7];const C=["#ff2d55","#a6ff00","#00e5ff"];
 const ring=(p,R,c)=>{const L=2*Math.PI*R;return `<circle cx="80" cy="80" r="${R}" stroke="${c}33" stroke-width="16" fill="none"/><circle cx="80" cy="80" r="${R}" stroke="${c}" stroke-width="16" fill="none" stroke-linecap="round" stroke-dasharray="${Math.min(p,1)*L} ${L}" transform="rotate(-90 80 80)"/>`;};
 return `<div class="a2 ownbg" style="background:#000;color:#fff;min-height:100%;margin:0;padding:6px 14px 28px"><h3>${T("Attività","Activity")}</h3><div style="display:flex;align-items:center;gap:16px"><svg viewBox="0 0 160 160" width="150" height="150">${ring(m[0],66,C[0])}${ring(m[1],46,C[1])}${ring(m[2],26,C[2])}</svg>
 <div><div style="color:${C[0]}">${T("Movimento","Move")}<br><b style="font-size:20px">${Math.floor(m[0]*450)}/450</b> kcal</div><div style="color:${C[1]};margin-top:6px">${T("Esercizio","Exercise")}<br><b style="font-size:20px">${Math.floor(m[1]*30)}/30</b> min</div><div style="color:${C[2]};margin-top:6px">${T("In piedi","Stand")}<br><b style="font-size:20px">${Math.floor(m[2]*12)}/12</b> ${T("ore","hrs")}</div></div></div>
 <h4>${T("Allenamenti","Workouts")}</h4>${[["🚶",T("Camminata all'aperto","Outdoor Walk"),fmt((1+r()*4).toFixed(2))+" km",T("Ieri","Yesterday")],["🏃",T("Corsa all'aperto","Outdoor Run"),fmt((3+r()*5).toFixed(2))+" km",T("Domenica","Sunday")],["🚴",T("Bici","Cycling"),fmt((8+r()*15).toFixed(2))+" km",T("Sabato","Saturday")]].map(w=>`<div style="background:#1c1c1e;border-radius:14px;padding:12px;margin:8px 0;display:flex;gap:12px;align-items:center"><span style="font-size:24px;background:#2c2c2e;border-radius:50%;width:44px;height:44px;display:flex;align-items:center;justify-content:center">${w[0]}</span><span style="flex:1">${w[1]}<b style="display:block;color:#a6ff00;font-size:20px">${w[2]}</b></span><small style="color:#8e8e93">${w[3]}</small></div>`).join("")}
 <h4>${T("Tendenze","Trends")}</h4><div style="background:#1c1c1e;border-radius:14px;padding:12px;display:grid;grid-template-columns:1fr 1fr;gap:10px"><div>⬆️ <small style="color:#8e8e93">${T("Movimento","Move")}</small><b style="display:block;color:${C[0]}">${Math.floor(280+r()*120)} kcal/${T("giorno","day")}</b></div><div>⬇️ <small style="color:#8e8e93">${T("Esercizio","Exercise")}</small><b style="display:block;color:${C[1]}">${Math.floor(12+r()*20)} min/${T("giorno","day")}</b></div></div></div>`;}

/* ---- WALLET ---- */
function wallet(){const s=st("wallet",{o:-1});const r=seed("wl");const own=owner();
 const C=[[T("Carta di debito","Debit card"),"•••• "+(1000+Math.floor(r()*9000)),"linear-gradient(135deg,#1c1c1e,#48484a)"],[T("Carta di credito","Credit card"),"•••• "+(1000+Math.floor(r()*9000)),"linear-gradient(135deg,#0a84ff,#5e5ce6)"],[T("Tessera trasporti","Transit card"),T("Credito ","Balance ")+fmt((r()*20).toFixed(2))+" €","linear-gradient(135deg,#34c759,#0b5d3b)"],[T("Carta fedeltà · Supermercato Sole","Loyalty card · Sole Market"),(200+Math.floor(r()*900))+T(" punti"," points"),"linear-gradient(135deg,#ff9f0a,#ff375f)"]];
 const o=s.o;const qr=()=>{const q=seed("qr"+o);let p="";for(let y=0;y<21;y++)for(let x=0;x<21;x++){const f=(x<7&&y<7)||(x>13&&y<7)||(x<7&&y>13);const on=f?((x%14===0||x%14===6||y%14===0||y%14===6)||(x%14>1&&x%14<5&&y%14>1&&y%14<5)):q()>.5;if(on)p+=`M${x} ${y}h1v1h-1z`;}return `<svg class="qr" viewBox="0 0 21 21"><path d="${p}" fill="#000"/></svg>`;};
 return `<div class="a2"><h3>Wallet</h3><div class="wl">${C.map((c,i)=>`<button type="button" class="wcard${o===i?" open":""}" data-a2="wallet:o:${o===i?-1:i}" style="background:${c[2]}"><small>${h(c[0])}</small><b style="font-size:17px">${h(c[1])}</b></button>`).join("")}</div>
 ${o>=0?`<div class="card" style="text-align:center">${o>=2?qr():""}<div class="muted">${h(own)}</div><div style="margin-top:6px">${o<2?T("Avvicina il telefono al lettore per pagare.","Hold near reader to pay."):T("Mostra il codice alla cassa.","Show the code at the till.")}</div></div>`:`<p class="muted" style="text-align:center;margin-top:16px">${T("Tocca una carta per aprirla. I movimenti del conto sono nell'app della banca.","Tap a card to open it. Account activity is in the bank app.")}</p>`}</div>`;}

/* ---- STORE ---- */
function store(){const s=st("store",{u:{}});const A=[["Ricette veloci","Quick Recipes","#ff9f0a,#ff375f","🍝"],["Meteo Plus","Weather Plus","#5ac8fa,#0a84ff","🌦️"],["Scacchi online","Chess Online","#3a3a3c,#000","♟️"],["Diario di viaggio","Travel Diary","#34c759,#0b5d3b","🧭"],["Note vocali","Voice Notes","#bf5af2,#5e5ce6","🎤"]];
 const up=A.slice(0,3);
 return `<div class="a2"><h3>${T("Oggi","Today")}</h3><div class="hero" style="background:linear-gradient(145deg,#5e5ce6,#bf5af2)"><small>${T("App del giorno","App of the day")}</small><b>${T("Diario di viaggio","Travel Diary")}</b><span style="font-size:13px">${T("Ricorda ogni tappa, anche senza rete.","Remember every stop, even offline.")}</span></div>
 <h4>${T("Aggiornamenti disponibili","Pending updates")}</h4><div class="a2g">${up.map((a,i)=>{const v=s.u[i];return li(`<b>${T(a[0],a[1])}</b>`,"",{ic:a[3],bg:`linear-gradient(145deg,${a[2]})`,sub:T("Correzioni di errori e miglioramenti delle prestazioni.","Bug fixes and performance improvements."),end:`<button type="button" class="btn" data-a2="store:${i}">${v?T("APRI","OPEN"):T("AGGIORNA","UPDATE")}</button>`});}).join("")}</div>
 <h4>${T("Da scoprire","Discover")}</h4><div class="a2g">${A.slice(3).map(a=>li(`<b>${T(a[0],a[1])}</b>`,"",{ic:a[3],bg:`linear-gradient(145deg,${a[2]})`,sub:T("Gratis · Acquisti in-app","Free · In-app purchases"),end:`<span class="btn">${T("OTTIENI","GET")}</span>`})).join("")}</div></div>`;}

/* ---- FILE ---- */
function files(){const s=st("files",{f:""});const F={doc:[["Garanzia_lavatrice.pdf","PDF","#ff3b30"],["Manuale_caldaia.pdf","PDF","#ff3b30"],["Ricette_nonna.docx","DOC","#0a84ff"]],dl:[["foto_vacanze.zip","ZIP","#8e8e93"],["biglietto_concerto.pdf","PDF","#ff3b30"]],sc:[["Scansione_001.pdf","PDF","#ff3b30"]]};
 const NM={doc:T("Documenti","Documents"),dl:"Download",sc:T("Scansioni","Scans")};
 if(s.f)return `<div class="a2"><button type="button" class="back2" data-a2="files:f:">‹ ${T("Sfoglia","Browse")}</button><h3>${NM[s.f]}</h3><div class="fgrid">${F[s.f].map(f=>`<div><span class="fi" style="color:${f[2]}">📄</span>${h(f[0])}<div class="muted">${f[1]} · ${(80+Math.floor(seed(f[0])()*900))} KB</div></div>`).join("")}</div></div>`;
 return `<div class="a2"><h3>${T("Sfoglia","Browse")}</h3><h4>${T("Posizioni","Locations")}</h4><div class="a2g">${li(T("Sul telefono","On My Phone"),"",{ic:"📱",bg:"#8e8e93",chev:1})}${li("iCloud Drive","",{ic:"☁️",bg:"#0a84ff",chev:1})}${li(T("Eliminati di recente","Recently Deleted"),T("Vuota","Empty"),{ic:"🗑️",bg:"#ff3b30"})}</div>
 <h4>${T("Cartelle","Folders")}</h4><div class="fgrid">${Object.keys(F).map(k=>`<button type="button" data-a2="files:f:${k}"><span class="fi">📁</span>${NM[k]}<div class="muted">${F[k].length} ${T("elementi","items")}</div></button>`).join("")}</div></div>`;}

/* ---- TV ---- */
function tv(){const S2=[["Il faro","The Lighthouse"],["Commissario a Sud","Inspector South"],["Cuochi in gara","Kitchen Battle"],["La valle","The Valley"],["Notte in città","City Nights"],["Il ritorno","The Return"]];
 const r=seed("tv");return `<div class="a2 ownbg" style="background:#000;color:#fff;min-height:100%;margin:0;padding:6px 14px 28px"><div class="hero" style="background:linear-gradient(160deg,#30508a,#0b1320);min-height:190px"><small>${T("Nuova stagione","New season")}</small><b>${T(S2[4][0],S2[4][1])}</b><span style="font-size:13px;opacity:.85">${T("Thriller · 8 episodi","Thriller · 8 episodes")}</span></div>
 <h4>${T("Continua a guardare","Continue watching")}</h4><div class="rowx">${S2.slice(0,4).map((s,i)=>`<div><div class="poster" style="background:linear-gradient(160deg,hsl(${i*80+20},45%,40%),#111)"><i style="width:${20+r()*70}%"></i></div><small>${T(s[0],s[1])}</small><div class="muted">${T("St.","S")}${1+i%2} ${T("ep.","E")}${2+i}</div></div>`).join("")}</div>
 <h4>${T("Da non perdere","Don't miss")}</h4><div class="rowx">${S2.slice(2).map((s,i)=>`<div><div class="poster" style="height:170px;background:linear-gradient(200deg,hsl(${i*60+200},40%,35%),#000)"></div><small>${T(s[0],s[1])}</small></div>`).join("")}</div></div>`;}

/* ---- LIBRI ---- */
function books(){const B=[["Il silenzio del porto","The Harbour Silence","#30508a,#0b1320",38],["Una stagione in collina","A Season in the Hills","#34c759,#0b5d3b",12],["Lettere da Trieste","Letters from Trieste","#ff9f0a,#8a3c00",0],["La casa sul canale","The House on the Canal","#bf5af2,#2a1a5e",0]];
 return `<div class="a2"><h3>${T("Lettura in corso","Reading Now")}</h3><div class="card" style="display:flex;gap:14px;align-items:center"><div class="cover" style="background:linear-gradient(160deg,${B[0][2]})">${T(B[0][0],B[0][1])}</div><div style="flex:1"><b>${T(B[0][0],B[0][1])}</b><div class="muted">${B[0][3]}% · ${T("4 ore rimanenti","4 hours left")}</div><div class="bar2" style="margin-top:8px"><i style="width:${B[0][3]}%;background:#ff9f0a"></i></div><button type="button" class="btn pri" style="margin-top:10px">${T("Continua","Continue")}</button></div></div>
 <div class="card"><div class="hk"><span class="lbl">${T("Obiettivo di lettura","Reading goal")}</span><small>${T("Oggi","Today")}</small></div><div class="big">${Math.floor(seed("bk")()*15)}/20 min</div></div>
 <h4>${T("La tua libreria","Your library")}</h4><div class="rowx">${B.map(b=>`<div style="width:100px"><div class="cover" style="background:linear-gradient(160deg,${b[2]})">${T(b[0],b[1])}</div><div class="muted" style="margin-top:4px">${b[3]?b[3]+"%":T("Nuovo","New")}</div></div>`).join("")}</div></div>`;}

/* ---- DOMOTICA ---- */
function home2(){const s=st("home",{t:20});const D=[["lr","💡",T("Soggiorno","Living room"),T("Luce","Light"),true],["kt","💡",T("Cucina","Kitchen"),T("Luce","Light"),false],["bd","💡",T("Camera","Bedroom"),T("Luce","Light"),false],["tvp","🔌",T("Soggiorno","Living room"),T("Presa TV","TV plug"),true],["cam","📹",T("Ingresso","Entrance"),T("Videocamera","Camera"),true],["rb","🧹",T("Casa","Home"),T("Robot aspirapolvere","Robot vacuum"),false]];
 return `<div class="a2"><h3>${T("Casa","Home")}</h3><div class="card a2th"><button type="button" data-a2="home:t:-1">−</button><div style="text-align:center"><div class="muted">🌡️ ${T("Termostato · Riscaldamento","Thermostat · Heating")}</div><b>${s.t}°</b><div class="muted">${T("In casa","Inside")} ${s.t-1}° · ${T("Umidità","Humidity")} 48%</div></div><button type="button" data-a2="home:t:1">+</button></div>
 <h4>${T("Accessori","Accessories")}</h4><div class="rooms">${D.map(d=>{const on=isOn("h"+d[0],d[4]);return `<button type="button" class="a2dev${on?" on":""}" data-a2="tg:h${d[0]}"><span>${d[1]}</span><div><b>${d[3]}</b><small style="display:block">${d[2]} · ${on?T("Acceso","On"):T("Spento","Off")}</small></div></button>`;}).join("")}</div>
 <h4>${T("Energia oggi","Energy today")}</h4><div class="card"><div class="big">${fmt((3+seed("en")()*5).toFixed(1))} kWh</div><div class="stc" style="height:60px">${Array.from({length:12},(_,i)=>`<i style="height:${15+seed("e"+i)()*85}%;background:#ffd60a"></i>`).join("")}</div></div></div>`;}

/* ---- TRADUTTORE ---- */
const PH=[["Dov'è la stazione?","Where is the station?","¿Dónde está la estación?","Où est la gare ?"],["Un caffè, per favore.","A coffee, please.","Un café, por favor.","Un café, s'il vous plaît."],["Quanto costa?","How much is it?","¿Cuánto cuesta?","Combien ça coûte ?"],["Ho perso il telefono.","I lost my phone.","He perdido mi teléfono.","J'ai perdu mon téléphone."],["A che ora chiude?","What time does it close?","¿A qué hora cierra?","À quelle heure ça ferme ?"],["Mi può aiutare?","Can you help me?","¿Me puede ayudar?","Pouvez-vous m'aider ?"],["Il conto, grazie.","The bill, please.","La cuenta, por favor.","L'addition, s'il vous plaît."]];
const LN=EN?["Italian","English","Spanish","French"]:["Italiano","Inglese","Spagnolo","Francese"];
function trad(){const s=st("trad",{p:0,a:EN?1:0,b:EN?0:1});
 return `<div class="a2"><h3>${T("Traduci","Translate")}</h3><div class="seg"><button type="button" class="on">${LN[s.a]}</button><button type="button" data-a2="trad:swap">⇄</button><button type="button" class="on" data-a2="trad:b">${LN[s.b]}</button></div>
 <div class="tbox"><small>${LN[s.a]}</small><p>${h(PH[s.p][s.a])}</p></div><div class="tbox out"><small>${LN[s.b]}</small><p>${h(PH[s.p][s.b])}</p></div>
 <h4>${T("Frasi recenti","Recent phrases")}</h4><div class="chips">${PH.map((p,i)=>`<button type="button" data-a2="trad:p:${i}">${h(p[s.a])}</button>`).join("")}</div>
 <p class="muted" style="margin-top:14px">${T("Tocca la lingua di destinazione per cambiarla.","Tap the target language to change it.")}</p></div>`;}

/* ---- FOTOCAMERA ---- */
function cam(){const s=st("cam",{z:1,m:1});const Z=[.5,1,2,3];const M=[T("VIDEO","VIDEO"),T("FOTO","PHOTO"),T("RITRATTO","PORTRAIT"),"PANO"];
 const last=(typeof window!=="undefined"&&window.THG_IMGS||[]).filter(f=>typeof E!=="undefined"&&E&&f.startsWith("thg-"+pad2(E.n)+"-"))[0];
 const night=hr()>=18||hr()<7;
 return `<div class="a2 cam2 ownbg"><div class="vf2"><div class="sc" style="transform:scale(${s.z<1?1:s.z*.9});background:${night?"radial-gradient(ellipse at 60% 40%,#3a3a4a,#0c0c12 70%)":"linear-gradient(180deg,#9cc3e6 0%,#c9d6df 45%,#8b8f86 46%,#5b5f58 100%)"}"></div><div class="gr"></div><div style="position:absolute;top:10px;left:0;right:0;display:flex;justify-content:space-between;padding:0 14px;font-size:13px"><span>⚡︎ ${T("Auto","Auto")}</span><span>HDR</span><span>${s.m===0?"● 00:00":"◎"}</span></div><div class="zm">${Z.map(z=>`<button type="button" class="${s.z===z?"on":""}" data-a2="cam:z:${z}">${z<1?".5":z}×</button>`).join("")}</div></div>
 <div class="md">${M.map((m,i)=>`<button type="button" class="${s.m===i?"on":""}" data-a2="cam:m:${i}">${m}</button>`).join("")}</div>
 <div class="sb"><span class="thumb" style="${last?`background-image:url(img/${last})`:""}"></span><button type="button" class="shot${s.m===0?" rec":""}" data-a2="cam:shot" aria-label="${T("Scatta","Shoot")}"></button><span style="font-size:26px">↻</span></div></div>`;}

const NEW={meteo,clock,music,podcast,set:settings,health,fit,wallet,store,files,tv,books,home:home2,trad,cam};
const NAMES={meteo:T("Meteo","Weather"),clock:T("Orologio","Clock"),music:T("Musica","Music"),podcast:"Podcast",set:T("Impostazioni","Settings"),health:T("Salute","Health"),fit:"Fitness",wallet:"Wallet",store:"Store",files:T("File","Files"),tv:"TV",books:T("Libri","Books"),home:T("Casa","Home"),trad:T("Traduci","Translate"),cam:T("Fotocamera","Camera")};
function hook(){if(!window.HOMEP||!window.HOMEP.screen){return setTimeout(hook,50);}
 const old=window.HOMEP.screen;window.HOMEP.screen=id=>NEW[id]?(typeof bar==="function"?bar(NAMES[id]):"")+NEW[id]():old(id);}
hook();

/* clic delle app di contorno */
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-a2]");if(!b)return;e.preventDefault();e.stopPropagation();
 const [a,k,v]=b.dataset.a2.split(":");
 if(a==="tg"){TG[k]=!isOn(k,b.classList.contains("on"));if(!b.classList.contains("a2dev"))b.classList.toggle("on",TG[k]);re();return;}
 if(a==="sw"){const t=performance.now();if(k==="go"){swRun=true;swLast=t;}else if(k==="stop"){swRun=false;}else if(k==="lap"){laps.unshift(swT);}else{swT=0;laps=[];}re();return;}
 if(a==="tm"){const t=performance.now();if(k==="set"){tmLeft=+v;tmRun=false;}else if(k==="go"){if(tmLeft<=0)tmLeft=60;tmRun=true;tmLast=t;}else if(k==="pause"){tmRun=false;}else{tmRun=false;tmLeft=0;}re();return;}
 if(a==="mp"){if(k==="pp"){mp.play=!mp.play;mp.last=performance.now();}else if(k==="next"){mp.i=(mp.i+1)%TRACKS.length;mp.pos=0;}else if(k==="prev"){if(mp.pos>3)mp.pos=0;else{mp.i=(mp.i+TRACKS.length-1)%TRACKS.length;mp.pos=0;}}else if(k==="pick"){mp.i=+v;mp.pos=0;mp.play=true;mp.last=performance.now();}re();return;}
 if(a==="pod"){st("podcast",{}).i=+k;re();return;}
 if(a==="store"){st("store",{u:{}}).u[k]=true;re();return;}
 if(a==="trad"){const s=st("trad",{});if(k==="swap"){[s.a,s.b]=[s.b,s.a];}else if(k==="b"){do{s.b=(s.b+1)%4;}while(s.b===s.a);}else if(k==="p")s.p=+v;re();return;}
 if(a==="home"){const s=st("home",{t:20});s.t=Math.max(15,Math.min(28,s.t+(+v)));re();return;}
 if(a==="cam"){const s=st("cam",{});if(k==="shot"){const c=b.closest(".cam2");if(c){c.classList.remove("fl");void c.offsetWidth;c.classList.add("fl");}if(navigator.vibrate)try{navigator.vibrate(15);}catch(_){}return;}s[k]=+v;re();return;}
 if(a==="work"){const s=st("work"+k,{});s.t=v;re();return;}
 const s=st(a,{});s[k]=v===undefined?"":(isNaN(+v)||v===""?v:+v);re();
},true);

/* ================= APP DEL LAVORO ================= */
const TYPE={rider:"rider",corse:"route",gym:"member",drive:"drive",auto:"log",treni:"tickets",tav:"creative",bet:"bet",sci:"dating",turni:"shifts",acc:"accounts",spesa:"shop",remo:"sport",centr:"log",farm:"pharma",live:"stream",badge:"log",chiavi:"log",all:"log",sal:"log",atti:"log",news:"news"};
const typeOf=k=>k==="casa"?(E.n===3?"estate":"log"):k==="corse"&&/Rapido/i.test(E.names[k]||"")?"rider":TYPE[k]||"generic";
const vis=k=>E.lists[k].filter(e=>!e.u||S.unl[e.u]);
const isLk=e=>typeof locked==="function"?locked(e):!!(e.lock&&!S.open[e.lock]);
const LK=T("Protetto da codice","Code protected");
const appRec=k=>(E.apps||[]).find(a=>a[0]===k)||[k,E.names[k],"",`linear-gradient(160deg,#8e8e93,#48484a)`];
const ic=n=>typeof icon==="function"?icon(n):"";
const tap=(e,inner,cls)=>e.body||isLk(e)?`<button type="button" class="${cls}" data-act="open" data-s="${h(e.id)}">${inner}</button>`:`<div class="${cls} still">${inner}</div>`;
const sub=e=>isLk(e)?`<span class="lk">🔒 ${LK}</span>`:h(e.sub||(e.body?e.body.split("\n")[0]:""));
const tag=e=>e.meta&&!isLk(e)?`<small>${h(e.meta)}</small>`:"";
const groupsOf=list=>{const out=[];list.forEach(e=>{const g=e.g||"";let G=out.find(x=>x.g===g);if(!G){G={g,items:[]};out.push(G);}G.items.push(e);});return out;};
const timeIn=s=>{const m=String(s||"").match(/(\d{1,2})[:.](\d{2})/);return m?pad2(m[1])+":"+m[2]:"";};
const dotCol=t=>/\b(nessun[ao]?|none|no one|never|mai)\b/i.test(t)?"#c7c7cc":/uscit|exit|out\b|chius|closed|disinser|disarm/i.test(t)?"#ff9f0a":/ingress|entr|enter|apert|open|inserit|armed|avvio|start/i.test(t)?"#34c759":/allarm|alarm|interrott|stopp|disattiv|deactiv|sostituit|replac|modific|edit/i.test(t)?"#ff3b30":"#0a84ff";
function head(k,extra){const a=appRec(k);const last=now();
 const STAT={rider:T("Offline","Offline"),route:T("Fuori servizio","Off duty"),log:T("Sincronizzato","Synced")+" "+last,drive:T("Sincronizzato","Synced"),tickets:"",bet:"",dating:T("Online","Online"),shifts:"",accounts:"",member:"",news:T("Aggiornato","Updated")+" "+last,stream:T("Offline","Offline")};
 const t=typeOf(k);const on=extra!=null?extra:STAT[t]||"";
 return `<div class="wh ownbg" style="background:${a[3]}"><span class="wi">${ic(a[2])}</span><span><b>${h(E.names[k])}</b><small>${h(SUBT[t]||T("Il tuo account","Your account"))}</small></span>${on?`<span class="on">${h(on)}</span>`:""}</div>`;}
const SUBT={rider:T("App per rider · consegne","Rider app · deliveries"),route:T("Turni e corse","Shifts and routes"),log:T("Registro eventi","Event log"),drive:T("I tuoi file","Your files"),tickets:T("Biglietti e viaggi","Tickets and trips"),bet:T("Conto di gioco","Betting account"),dating:T("Incontri","Dating"),shifts:T("Turni di lavoro","Work shifts"),accounts:T("Account e profili","Accounts and profiles"),member:T("Area soci","Members area"),shop:T("Lista della spesa","Shopping list"),sport:T("Allenamenti","Workouts"),pharma:T("Ricette e ritiri","Prescriptions and pickups"),stream:T("Dirette","Live streams"),news:T("Notizie locali","Local news"),estate:T("Case in affitto","Homes for rent"),creative:T("Disegno digitale","Digital drawing"),generic:T("Il tuo account","Your account")};

/* elenco per tipo */
function itemCard(e,lead){return tap(e,`${lead||""}<span class="ix"><b>${h(e.title)}</b><span>${sub(e)}</span>${tag(e)}</span>`,"it");}
function logList(k){return groupsOf(vis(k)).map(G=>`${G.g?`<div class="ag2">${h(G.g)}</div>`:""}<div class="log">${G.items.map(e=>{const tm=isLk(e)?"--:--":timeIn(e.sub)||timeIn(e.title);const t=(e.title+" "+(e.sub||"")+" "+(e.meta||""));return tap(e,`<span class="tm">${tm||"·"}</span><span class="dot" style="background:${isLk(e)?"#c7c7cc":dotCol(t)}"></span><span class="ix"><b>${h(e.title)}</b><span>${sub(e)}</span>${tag(e)}</span>`,"it");}).join("")}</div>`).join("");}
function qrMini(k){const q=seed("t"+k);let p="";for(let y=0;y<15;y++)for(let x=0;x<15;x++){const f=(x<5&&y<5)||(x>9&&y<5)||(x<5&&y>9);const on=f?(x%10===0||x%10===4||y%10===0||y%10===4||(x%10===2&&y%10===2)):q()>.5;if(on)p+=`M${x} ${y}h1v1h-1z`;}return `<svg viewBox="0 0 15 15"><path d="${p}" fill="#111"/></svg>`;}
function ticketList(k){const a=appRec(k);return groupsOf(vis(k)).map(G=>`${G.g?`<div class="ag2">${h(G.g)}</div>`:""}${G.items.map(e=>{if(!/→|->/.test(e.title))return itemCard(e,`<span class="dot" style="background:#8e8e93"></span>`);const [from,to]=e.title.split(/→|->/).map(x=>x.trim());
 return tap(e,`<div class="tt2" style="background:${a[3]}"><b>${T("Biglietto","Ticket")}</b><span>${isLk(e)?"🔒":h(e.meta||"")}</span></div><div class="tr2">${h(from)} → ${h(to)}<small>${isLk(e)?LK:h(e.sub||"")}</small></div><div class="perf"></div><div class="tb"><span>${T("1 adulto · 2ª classe","1 adult · 2nd class")}<br>${T("Codice","Code")} ${(seed(e.id)()*1e6|0).toString(36).toUpperCase()}</span>${qrMini(e.id)}</div>`,"tk");}).join("")}`).join("");}
const FT=t=>/\.pdf|pdf/i.test(t)?["PDF","#ff3b30"]:/foglio|sheet|\.xls|elenco|list/i.test(t)?["XLS","#34c759"]:/\.jpe?g|\.png|foto|photo|immagine|image/i.test(t)?["JPG","#ff9f0a"]:/\.mp3|audio|vocale|voice/i.test(t)?["MP3","#bf5af2"]:["DOC","#0a84ff"];
function driveList(k){return groupsOf(vis(k)).map(G=>`<div class="ag2">📁 ${h(G.g||T("I miei file","My files"))}</div><div class="fl2">${G.items.map(e=>{const f=FT(e.title+" "+(e.sub||""));return tap(e,`<span class="fty" style="background:${isLk(e)?"#c7c7cc":f[1]}">${isLk(e)?"🔒":f[0]}</span><b>${h(e.title)}</b><small>${isLk(e)?LK:h([e.meta,e.sub].filter(Boolean).join(" · "))}</small>`,"a2file");}).join("")}</div>`).join("");}
function datingList(k){const AV=n=>typeof REAL!=="undefined"&&REAL.avatar?REAL.avatar(n,48):"";return groupsOf(vis(k)).map(G=>`<div class="ag2">${h(G.g)}</div>${G.items.map(e=>{const nm=e.title.split(",")[0];return tap(e,`${AV(nm)}<span class="ix"><b>${h(e.title)}</b><span>${sub(e)}</span>${tag(e)}</span>${/attiv|online|active/i.test(e.meta||"")?`<span class="dot" style="background:#34c759;margin-top:6px"></span>`:""}`,"it");}).join("")}`).join("");}
function newsList(k){return groupsOf(vis(k)).map(G=>`<div class="ag2">${h(G.g)}</div>${G.items.map((e,i)=>tap(e,`<div class="ni ownbg" style="background:linear-gradient(135deg,hsl(${hash(e.id)%360},30%,55%),hsl(${hash(e.id)%360},30%,30%))"></div><div><small>${h(G.g)} · ${h(e.sub||"")}</small><b>${h(e.title)}</b></div>`,"news1")).join("")}`).join("");}
const AMT=/([+−-]?)\s?(\d[\d.]*,\d{2}|\d+[.,]\d{2})\s?€|€\s?(\d[\d.,]*)/;
function betList(k){const L=vis(k);const balE=L.find(e=>/saldo|balance/i.test(e.title));const rest=L.filter(e=>e!==balE);
 return `${balE?`<div class="bal"><div class="muted">${h(balE.g||T("Conto di gioco","Betting account"))} · ${h(balE.title.split(":")[0])}</div><b>${h((balE.title.split(":")[1]||balE.title).trim())}</b><div class="muted">${h(balE.sub||"")}</div></div>`:""}${groupsOf(rest).map(G=>`<div class="ag2">${h(G.g)}</div><div class="log">${G.items.map(e=>{const m=(e.sub||"").match(AMT);return tap(e,`<span class="dot" style="background:${/ricaric|deposit|top.?up/i.test(e.title)?"#34c759":/vincit|win/i.test(e.title)?"#0a84ff":"#ff3b30"}"></span><span class="ix"><b>${h(e.title)}</b><span>${sub(e)}</span>${tag(e)}</span>`,"it");}).join("")}</div>`).join("")}`;}
function shiftList(k){return groupsOf(vis(k)).map(G=>`<div class="ag2">${h(G.g)}</div>${G.items.map(e=>{const d=(e.title.match(/\d{1,2}/)||[""])[0];const wd=e.title.split(/\s/)[0].slice(0,3).toUpperCase();return tap(e,`<span style="width:46px;text-align:center;background:#f2f2f7;border-radius:10px;padding:4px 0;flex:none"><small style="display:block;color:#ff3b30;font-size:10px;font-weight:700">${h(wd)}</small><b style="font-size:20px">${h(d||"•")}</b></span><span class="ix"><b>${h(e.title)}</b><span>${sub(e)}</span>${tag(e)}</span>`,"it");}).join("")}`).join("");}
function riderList(k){const L=vis(k);const prof=L.find(e=>/profil|profile/i.test(e.title+" "+(e.g||"")));const rest=L.filter(e=>e!==prof);
 const rate=((prof&&(prof.body+" "+(prof.sub||"")+" "+prof.title).match(/(\d)[,.](\d)/))||null);
 return `${prof?tap(prof,`${typeof REAL!=="undefined"&&REAL.avatar?REAL.avatar(owner(),52):""}<span class="ix"><b>${h(prof.title)}</b><span>${sub(prof)}</span>${prof.meta?`<span>${h(prof.meta)}</span>`:""}${rate?`<small>⭐ ${rate[1]},${rate[2]}</small>`:""}</span>`,"prof3"):""}
 <div class="avl"><span><b>${T("Disponibile per consegne","Available for deliveries")}</b><small>${T("Sei offline","You are offline")}</small></span><span style="width:46px;height:28px;border-radius:14px;background:#e5e5ea;display:inline-block;position:relative"><i style="position:absolute;top:2px;left:2px;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 1px 3px #0004"></i></span></div>
 ${groupsOf(rest).map(G=>`${G.g?`<div class="ag2">${h(G.g)}</div>`:""}${G.items.map(e=>itemCard(e,`<span class="ico" style="background:${dotCol(e.title)};width:34px;height:34px;border-radius:10px;display:flex;align-items:center;justify-content:center;color:#fff;flex:none">${/turn|shift|calend/i.test(e.title+e.meta)?"📅":/messag|chat/i.test(e.title+e.meta)?"💬":/ordin|order|consegn|deliver/i.test(e.title)?"📦":"•"}</span>`)).join("")}`).join("")}`;}
function genericList(k,lead){return groupsOf(vis(k)).map(G=>`${G.g?`<div class="ag2">${h(G.g)}</div>`:""}${G.items.map(e=>itemCard(e,lead?lead(e):"")).join("")}`).join("");}
const LEAD={estate:e=>`<span class="ownbg" style="width:64px;height:64px;border-radius:10px;flex:none;background:linear-gradient(135deg,hsl(${hash(e.id)%60+20},35%,70%),hsl(${hash(e.id)%60+20},30%,45%));display:flex;align-items:center;justify-content:center;font-size:26px">${/ricerca|search/i.test(e.g||"")?"🔎":"🏠"}</span>`,
 member:()=>`<span style="font-size:24px">🏋️</span>`,pharma:()=>`<span style="font-size:24px">💊</span>`,stream:e=>`<span style="font-size:24px">${/moderaz|moderat/i.test(e.g||"")?"🛡️":"🔴"}</span>`,sport:()=>`<span style="font-size:24px">🚣</span>`,creative:()=>`<span style="font-size:24px">🎨</span>`,shop:e=>`<span style="font-size:22px">${/dispositiv|device/i.test(e.g||"")?"📱":"☐"}</span>`,accounts:e=>typeof REAL!=="undefined"&&REAL.avatar?REAL.avatar(e.title.split("·")[0].trim(),40):"",route:()=>`<span style="font-size:22px">🚌</span>`};
function workList(k){const t=typeOf(k);let body;
 if(t==="log")body=logList(k);else if(t==="tickets")body=ticketList(k);else if(t==="drive")body=driveList(k);else if(t==="dating")body=datingList(k);else if(t==="news")body=newsList(k);else if(t==="bet")body=betList(k);else if(t==="shifts")body=shiftList(k);else if(t==="rider")body=riderList(k);else if(t==="route")body=logList(k);else body=genericList(k,LEAD[t]);
 return bar(E.names[k])+`<div class="wk">${head(k)}<div class="wb">${body}</div></div>`;}

/* dettaglio */
function fmtBody(t,body){const lines=String(body||"").split("\n");
 const SP=/^\s*(.{1,70}?)\s*:\s*([«"“].*)$/;
 if(lines.filter(l=>SP.test(l)).length>=2){return lines.map(l=>{const m=l.match(SP);if(!m)return l.trim()?`<p class="muted" style="text-align:center;margin:8px 0">${h(l)}</p>`:"";const fn=owner().split(" ")[0].toLowerCase(),sp=m[1].toLowerCase();const me=(/(^|·\s*|,\s*)(tu|io|you|me)\b/i.test(m[1])||sp.split(/[\s·,]+/).includes(fn))&&!/\b(lei|lui|she|he)\b/i.test(m[1]);return `<div class="a2b ${me?"a2r":"a2l"}"><small>${h(m[1])}</small>${h(m[2].replace(/^[«"“]|[»"”]$/g,""))}</div>`;}).join("");}
 const kv=lines.filter(l=>/^[^:]{2,28}:\s+\S/.test(l));
 if(kv.length>=2&&kv.length>=lines.filter(Boolean).length*.6){return lines.filter(Boolean).map(l=>{const i=l.indexOf(":");return i>0&&i<29?`<div class="kv"><span>${h(l.slice(0,i))}</span><b>${h(l.slice(i+1).trim())}</b></div>`:`<p>${h(l)}</p>`;}).join("");}
 return `<div>${br(body)}</div>`;}
function workDetail(k){const e=E.lists[k].find(x=>x.id===S.sub);if(!e)return bar(E.names[k],k);
 if(isLk(e))return bar(E.names[k],k)+pinPad(e.lock);
 const t=typeOf(k);const a=appRec(k);
 let top=`<div class="dh"><b>${h(e.title)}</b><small>${h([e.g,e.sub,e.meta].filter(Boolean).join(" · "))}</small></div>`;
 if(t==="tickets"&&/→|->/.test(e.title))top=`<div class="tk" style="margin:0 0 10px"><div class="tt2" style="background:${a[3]}"><b>${T("Biglietto","Ticket")}</b><span>${h(e.meta||"")}</span></div><div class="tr2">${h(e.title)}<small>${h(e.sub||"")}</small></div><div class="perf"></div><div class="tb" style="justify-content:center">${qrMini(e.id).replace("<svg","<svg style=\"width:140px;height:140px\"")}</div></div>`;
 const ply=typeof VOICE!=="undefined"&&VOICE.has&&VOICE.has(e.body)?`<button type="button" class="vplay big" data-act="voice" data-who="${h(e.title)}" data-t="${h(e.body)}" style="margin:0 0 10px">▶ ${T("Ascolta","Listen")}</button>`:"";
 return bar(E.names[k],k)+`<div class="wk"><div class="wd">${top}${ply}<div class="dbody">${fmtBody(t,e.body)}</div></div></div>`;}

function hookAPPV(){if(typeof window.APPV==="undefined"){window.APPV={};}
 Object.keys(TYPE).concat(["casa"]).forEach(k=>{if(!APPV[k])APPV[k]={list:workList,detail:workDetail};});
 /* qualsiasi altra app di un caso che non ha già una vista dedicata */
 const STD=["msg","social","gal","mail","map","bank","cal","web","note","tel","rec","seg","contacts"];
 const old=window.loadEpisode;if(typeof old==="function"&&!old.__a2){const nw=function(){const r=old.apply(this,arguments);try{(E.apps||[]).forEach(a=>{const k=a[0];if(!STD.includes(k)&&E.lists&&E.lists[k]&&!APPV[k])APPV[k]={list:workList,detail:workDetail};});}catch(_){}return r;};nw.__a2=true;window.loadEpisode=nw;}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",hookAPPV);else hookAPPV();
window.A2={workList,workDetail,NEW};
})();
