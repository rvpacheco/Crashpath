// Sistema visual del rediseño (rama `rediseno`), compartido por las páginas de
// propuesta: /estilo y /estilo-guiadas. Cuando el rediseño pase al sitio real,
// esto se muda a los componentes de verdad.

export const F = "/rediseno";
export const WA = "https://wa.me/573208608016";

// Grano: ruido gris en una capa fija sobre toda la página. Con mezcla
// "overlay" se ve igual sobre papel que sobre negro.
export const GRANO = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

export const CSS_BASE = `
:root{--papel:#F2EFE9;--blanco:#fff;--tinta:#141414;--gris:#8A8A8A;--oxido:#D9481C;--oro:#D4A72C;
  --logo:'Grenze Gotisch',serif;--gotica:'Grenze Gotisch',serif;--grito:Anton,sans-serif;--mono:'Space Mono',monospace;--texto:Archivo,system-ui,sans-serif}
.cp{background:var(--papel);color:var(--tinta);font-family:var(--texto);position:relative;min-height:100vh}
.cp *{box-sizing:border-box}
.cp a{color:inherit;text-decoration:none}
.cp:after{content:"";position:fixed;inset:0;background-image:${GRANO};mix-blend-mode:overlay;opacity:.32;pointer-events:none;z-index:100}
.cp img{display:block;width:100%;object-fit:cover}

/* Aviso de que esto es una propuesta */
.aviso{background:#000;color:var(--oro);font-family:var(--mono);font-size:11px;letter-spacing:.1em;text-align:center;padding:8px 12px}

/* Barra */
.bar{position:sticky;top:0;z-index:50;display:flex;justify-content:space-between;align-items:center;padding:10px 16px;background:var(--blanco);border-bottom:1px solid var(--tinta)}
.logo{display:inline-flex;align-items:center;gap:10px;font-family:var(--logo);font-weight:900;font-size:32px;line-height:1}
.cp .logo img{width:36px;height:36px;flex:none}
@media(max-width:400px){.logo{font-size:28px;gap:8px}.cp .logo img{width:32px;height:32px}}
.nav{display:flex;gap:20px;font-family:var(--mono);font-size:11px;letter-spacing:.14em}
.nav a:hover{text-decoration:underline}
.menu{display:none;font-family:var(--mono);font-size:12px;letter-spacing:.12em;border:1px solid var(--tinta);padding:8px 10px}
@media(max-width:760px){.nav{display:none}.menu{display:inline-block}}

/* Hero base (Mellow) */
.hero{position:relative;height:min(78vh,680px);min-height:420px;background:#000 url(${F}/f3.jpg) center 45%/cover no-repeat}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;font-family:var(--mono);font-size:12px;letter-spacing:.1em;padding:14px 20px;background:var(--oxido);color:#fff;border:1px solid var(--oxido);text-transform:uppercase}
.btn:hover{filter:brightness(.92)}
.btn.negro{background:var(--tinta);border-color:var(--tinta)}
.btn.borde{background:transparent;color:var(--tinta);border-color:var(--tinta)}
.btn.oro{background:transparent;color:var(--oro);border-color:var(--oro)}
/* .cp a hereda el color: el botón lo fija para no quedar negro sobre negro */
.cp .btn{color:#fff}
.cp .btn.borde{color:var(--tinta)}
.cp .btn.oro{color:var(--oro)}

/* Portada: el nombre va sobre la foto */
.hero:after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.65),transparent 55%)}
.oa-txt{position:absolute;left:clamp(16px,4vw,48px);right:clamp(16px,4vw,48px);bottom:clamp(24px,5vw,56px);z-index:2;color:#fff;display:flex;flex-direction:column;align-items:flex-start}
.oa-txt h1{margin:0;font-family:var(--gotica);font-weight:900;font-size:clamp(64px,14vw,220px);line-height:.85;letter-spacing:-.01em;text-shadow:0 2px 24px rgba(0,0,0,.35)}
.oa-txt .btn{margin-top:clamp(24px,3vw,32px);padding:16px 28px;font-size:13px}
@media(max-width:560px){.oa-txt .btn{width:100%}}


/* Secciones */
.sec{padding:56px 16px}
.muro-foto{margin:24px 0 0;border:1px solid var(--tinta);overflow:hidden;aspect-ratio:16/9}
.muro-foto img{width:100%;height:100%;object-fit:cover;display:block}
.compe{margin-top:40px}
.compe-cab{display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap;margin-bottom:12px;font-family:var(--mono);font-size:12px;letter-spacing:.14em}
.compe-cab h3{margin:0;font-family:var(--grito);font-weight:400;font-size:clamp(24px,3vw,34px);letter-spacing:.02em;line-height:1}
.compe-video{position:relative;aspect-ratio:16/9;background:#000;border:1px solid var(--tinta);overflow:hidden}
.compe-video iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.compe-play{position:absolute;inset:0;width:100%;height:100%;padding:0;border:0;cursor:pointer;background:#000 center/cover no-repeat}
.compe-play:after{content:"";position:absolute;inset:0;background:rgba(0,0,0,.25);transition:background .2s}
.compe-play:hover:after{background:rgba(0,0,0,.1)}
.compe-play span{position:absolute;z-index:2;left:50%;top:50%;transform:translate(-50%,-50%);font-family:var(--mono);font-size:13px;letter-spacing:.14em;color:#fff;background:var(--oxido);padding:16px 26px}
@media(max-width:560px){.muro-foto{aspect-ratio:4/3}}
.sec,.night{scroll-margin-top:56px}
.in{max-width:1180px;margin:0 auto}
.cab{display:flex;justify-content:space-between;align-items:end;gap:12px;flex-wrap:wrap;border-bottom:1px solid currentColor;padding-bottom:12px}
.cab h2{margin:0;font-family:var(--gotica);font-weight:900;font-size:clamp(44px,7vw,84px);line-height:.85}
.cab p{margin:0;font-family:var(--mono);font-size:11px;letter-spacing:.14em;max-width:36ch;text-align:right}
@media(max-width:560px){.cab p{text-align:left}}

/* Grilla Mellow */
.grilla{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1px;background:var(--tinta);border:1px solid var(--tinta);margin-top:24px}
.grilla > *{background:var(--papel);padding:14px;display:flex;flex-direction:column}
.grilla .foto{aspect-ratio:4/3;overflow:hidden;background:#d9d5cc}
.grilla .foto img{height:100%;transition:transform .4s ease}
.grilla > *:hover .foto img{transform:scale(1.03)}
.grilla h3{margin:12px 0 0;font-family:var(--mono);font-size:12px;letter-spacing:.14em;display:flex;justify-content:space-between;gap:8px}
.grilla .pend{height:100%;display:grid;place-items:center;border:1px dashed var(--gris);font-family:var(--mono);font-size:11px;letter-spacing:.14em;color:var(--gris)}
.grilla p{margin:6px 0 0;font-size:15px;line-height:1.5;color:#4a4a4a}

/* Tracklist (rap) */
.oscuro{background:var(--tinta);color:var(--papel)}
.mix{display:grid;gap:24px;margin-top:26px}
@media(min-width:860px){.mix{grid-template-columns:360px 1fr;align-items:start}}
.portada{position:relative;aspect-ratio:1;overflow:hidden;border:1px solid #333}
.portada img{height:100%}
.lado{font-family:var(--grito);font-size:14px;letter-spacing:.22em;color:var(--oro);margin:0 0 4px}
.lista{list-style:none;margin:0 0 22px;padding:0}
.lista li{display:grid;grid-template-columns:34px 1fr auto;gap:12px;align-items:baseline;padding:14px 0;border-bottom:1px solid #2c2c2c}
.lista .n{font-family:var(--mono);font-size:12px;color:#7a7a7a}
.lista .t{font-family:var(--grito);font-size:clamp(22px,3vw,28px);letter-spacing:.02em;line-height:1.05}
.lista .t small{display:block;font-family:var(--mono);font-size:11px;letter-spacing:0;color:#9a9a9a;margin-top:4px}
.lista .p{font-family:var(--mono);font-size:15px;color:var(--oro);white-space:nowrap}
.nota{font-family:var(--mono);font-size:11px;letter-spacing:.08em;color:#9a9a9a}

/* Night Session */
.night{position:relative;min-height:min(92vh,760px);display:grid;align-content:end;overflow:hidden;background:#000;color:var(--papel)}
.night:before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,transparent 30%,rgba(0,0,0,.88) 100%),url(${F}/home/night.webp) center/cover;filter:saturate(1.15) contrast(1.1)}
@media(max-width:700px){.night:before{background-image:radial-gradient(ellipse at 50% 40%,transparent 30%,rgba(0,0,0,.88) 100%),url(${F}/home/night-m.webp)}}
.night-in{position:relative;z-index:2;text-align:center;padding:40px 16px 56px}
.night-in:before{content:"";position:absolute;z-index:-1;left:50%;bottom:0;width:min(1100px,110%);height:100%;transform:translateX(-50%);background:radial-gradient(ellipse at 50% 70%,rgba(0,0,0,.7),transparent 72%)}
.night h2{margin:0;font-family:var(--gotica);font-weight:900;font-size:clamp(70px,14vw,170px);line-height:.8;text-shadow:0 2px 8px rgba(0,0,0,.6),0 8px 36px rgba(0,0,0,.75)}
.night .sub{font-family:var(--grito);font-size:clamp(16px,2.4vw,22px);letter-spacing:.2em;color:var(--oro);margin-top:12px;text-shadow:0 1px 4px rgba(0,0,0,.85),0 3px 20px rgba(0,0,0,.8)}
.night .acciones{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:20px}
.adv{position:absolute;left:16px;top:16px;z-index:2;background:#fff;color:#000;border:3px solid #000;text-align:center;padding:3px 8px 5px;font-family:var(--grito);line-height:1}
.adv i{display:block;font-style:normal;font-size:10px;letter-spacing:.14em}
.adv b{display:block;background:#000;color:#fff;font-weight:400;font-size:22px;padding:3px 8px;margin:3px 0;letter-spacing:.04em}

/* Guiadas */
.guiadas .grilla > *{background:var(--papel)}

/* Pie */
.pie{background:#000;color:var(--papel);padding:48px 16px 28px}
.pie .gran{font-family:var(--logo);font-weight:900;font-size:clamp(64px,16vw,200px);line-height:.8;margin:0}
/* La salamandra mide lo que las letras altas y queda centrada entre el tope de la "h" y el final de la "p" que cuelga. */
.cp .pie-marca img{display:inline-block;height:.92em;width:auto;margin-left:.14em;vertical-align:-.222em}
@media(max-width:420px){.pie-marca .gran{font-size:clamp(48px,15vw,64px)}}
.pie-cols{display:grid;gap:18px;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));margin-top:28px;border-top:1px solid #333;padding-top:18px;font-family:var(--mono);font-size:12px;letter-spacing:.08em;line-height:1.9}
.pie-cols b{display:block;color:var(--oro);letter-spacing:.16em;font-weight:400}
.logos{background:var(--papel)}
@media(min-width:900px){.pie-cols{grid-template-columns:1fr 1fr 1fr 1.4fr}}
.cp .pie-mapa iframe{display:block;width:100%;height:150px;border:1px solid #333;filter:grayscale(1) invert(.9) contrast(.9);transition:filter .3s}
.cp .pie-mapa:hover iframe{filter:none}
.pie-mapa a{display:inline-block;margin-top:8px}
.pie small{display:block;margin-top:28px;font-family:var(--mono);font-size:11px;color:#777}

/* ── Pulido común (16/12/2026) ──────────────────────────────────────────
   Texto chico con contraste AA (≥ 4.5:1): óxido y gris un tono más oscuros
   solo para texto y botones; la paleta no cambia. */
.cp{--oxido-txt:#B5380F;--oxido-btn:#C23D14;--gris-txt:#5E5A54;--ritmo:clamp(64px,9vw,120px)}
.cp picture{display:block}
.cp mark{background:#ffe066;color:#3a2f00;padding:0 4px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.cp .btn{background:var(--oxido-btn);border-color:var(--oxido-btn);font-weight:700;transition:background .15s,border-color .15s,color .15s}
.cp .btn:hover{filter:none;background:#A63410;border-color:#A63410}
.cp .btn.negro{background:var(--tinta);border-color:var(--tinta)}
.cp .btn.negro:hover{background:#333;border-color:#333}
.cp .btn.claro{background:transparent;color:#fff;border-color:rgba(255,255,255,.85)}
.cp .btn.claro:hover{background:#fff;color:var(--tinta)}
.cp .btn.oro{background:transparent;color:var(--oro);border-color:var(--oro)}
.cp .btn.oro:hover{background:var(--oro);color:var(--tinta)}
.cp .btn .fl{transition:transform .15s}
.cp .btn:hover .fl{transform:translateX(3px)}
.cp a:focus-visible,.cp summary:focus-visible,.cp button:focus-visible{outline:2px solid var(--oro);outline-offset:3px}
.cp .sec{padding:var(--ritmo) 16px}
.cp .cab p{font-size:12px;color:var(--gris-txt);text-transform:uppercase}
.cp .oscuro .cab p{color:rgba(242,239,233,.72)}
@media(prefers-reduced-motion:reduce){.cp *{transition:none!important;scroll-behavior:auto!important}}
html:has(.cp){scroll-behavior:smooth}

/* Barra con secciones, idioma y WhatsApp */
.cp .bar{gap:16px}
.cp .nav{align-items:center}
.cp .nav a{padding:8px 0}
.cp .bar-der{display:flex;align-items:center;gap:20px}
.cp .bar-cta{min-height:40px;padding:10px 14px;font-size:11px}
.cp .idioma{font-family:var(--mono);font-size:12px;letter-spacing:.12em;border:1px solid var(--tinta);padding:9px 10px;line-height:1}
@media(max-width:760px){.cp .bar-der{gap:10px}}

/* Datos en filas (dt / dd) */
.datos{margin:24px 0 0;padding:0;border-top:2px solid var(--tinta)}
.datos div{display:flex;justify-content:space-between;align-items:baseline;gap:16px;padding:12px 0;border-bottom:1px solid #dcd7ce}
.datos dt{font-family:var(--mono);font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--gris-txt)}
.datos dd{margin:0;font-size:16px;font-weight:600;text-align:right}

/* WhatsApp fijo abajo en celular */
.fijo{display:none}
@media(max-width:760px){
  .fijo{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:60;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:rgba(20,20,20,.94);backdrop-filter:blur(6px);border-top:1px solid #333;transition:transform .25s ease}
  .fijo.oculto{transform:translateY(110%);visibility:hidden;transition:transform .25s ease,visibility 0s .25s}
  .fijo .btn{width:100%}
  .cp .pie{padding-bottom:calc(96px + env(safe-area-inset-bottom))}
  .cp .bar-cta{display:none}
}

/* Sistema */
.sis{background:var(--blanco)}
.sw{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-top:22px}
.sw div{padding:56px 10px 10px;font-family:var(--mono);font-size:11px;line-height:1.45;border:1px solid rgba(128,128,128,.35)}
.sw b{display:block;font-size:12px}
.tipos{margin-top:26px}
.tipo{display:grid;grid-template-columns:200px 1fr;gap:14px;align-items:baseline;border-top:1px solid var(--tinta);padding:12px 0}
.tipo small{font-family:var(--mono);font-size:11px;color:#666;line-height:1.5}
.tipo span{font-size:34px;line-height:1.1;overflow-wrap:anywhere}
@media(max-width:640px){.tipo{grid-template-columns:1fr}.tipo span{font-size:26px}}
.reglas{margin:26px 0 0;padding:0;list-style:none;display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(260px,1fr))}
.reglas li{border:1px solid var(--tinta);padding:14px;font-size:14px;line-height:1.55}
.reglas b{display:block;font-family:var(--mono);font-size:11px;letter-spacing:.14em;margin-bottom:4px}
`;
