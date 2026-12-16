// Propuesta del home con el sistema del rediseño (rama `rediseno`). No es una
// página pública: lleva noindex y no está en el sitemap. Cuando Rodolfo la
// apruebe, esto reemplaza el diseño de components/Landing.js (y los textos pasan
// a lib/landingCopy.js). Idioma: ?lang=en muestra la versión en inglés.
//
// Lo que eligió Rodolfo (28/11 y 07/12/2026):
// - Base "Mellow": barra blanca, nombre sobre la foto, grilla con líneas finas,
//   mono para lo chico. Grano de fotocopia en todo el sitio.
// - Portada: f3 (sesión con crash pads), "Crashpath" grande y un botón de
//   WhatsApp. Sin cintas que corren.
// - El muro: una foto grande (la de la entrada con lockers).
// - Precios como tracklist de mixtape. Night Session con el sello
//   "Parental Explicit Crimps".
//
// Pulido (16/12/2026), igual que /estilo-guiadas:
// - Barra con idioma y WhatsApp; en celular, WhatsApp fijo abajo.
// - Datos del gimnasio a la vista (horario, MoonBoard, placa, mañanas).
// - Guiadas al día con la página de guiadas: Tona, Mesa de Los Santos, boulder
//   y Night Session; cada tarjeta lleva a su salida. En Boulder va la f2, donde
//   sale Rodolfo (lo pidió él, 16/12/2026).
// - Fotos en WebP con versión de celular (public/rediseno/home/).
// - La ficha del sistema (colores, fuentes, reglas) pasó a /estilo-sistema.

import { useState } from "react";
import { useRouter } from "next/router";
import Head from "next/head";
import Seo from "../components/Seo";
import { Foto as FotoBase, BotonWA, Barra, useBarraFija, waUrl, PieMarca, MapaPie } from "../components/Rediseno";
import { F, CSS_BASE } from "../lib/estiloRediseno";

const H = `${F}/home`;
const Foto = (props) => <FotoBase dir={props.dir || H} {...props} />;

const COPY = {
  es: {
    nav: [
      ["#muro", "GIMNASIO"],
      ["#precios", "PRECIOS"],
      ["#night", "NIGHT SESSION"],
      ["#guiadas", "GUIADAS"],
    ],
    idioma: { href: "/estilo?lang=en", hrefLang: "en", title: "English version", label: "EN" },
    guiadasHref: "/estilo-guiadas",
    msg: "Hola Crashpath, quiero ir a escalar.",
    lugar: "GIMNASIO DE ESCALADA · BUCARAMANGA",
    cta: "Escríbenos",
    portadaAlt: "Sesión de boulder en roca con crashpads y amigos mirando",
    muroT: "El muro",
    muroP: "Sin reserva. Llegas y entrenas.",
    muroAlt: "El muro de Crashpath desde la entrada: MoonBoard, placa principal y crashpads",
    muroTexto:
      "Llegas, te amarras los pies de gato y entrenas: fuerza de dedos, técnica y resistencia en la MoonBoard y en la placa. Para todos los niveles.",
    muroDatos: [
      ["Horario", "Lunes a sábado, 4–9 PM"],
      ["Mañanas", "Por WhatsApp"],
      ["MoonBoard", "25° y 40°"],
      ["Placa", "Placa principal"],
      ["Reserva", "No hace falta"],
    ],
    compeT: "Primera compe en el muro",
    compeYT: "Ver en YouTube",
    compePlay: "Ver la compe",
    compeAria: "Ver el video de la primera compe",
    preciosT: "Precios",
    preciosP: "Efectivo o transferencia.",
    ladoA: "SIDE A · GIMNASIO",
    ladoB: "SIDE B · ROCA",
    gym: [
      ["Pase del día", "sin zapatos · con zapatos $30.000", "$20.000"],
      ["Tiquetera x8", "8 entradas · 60 días para usarla", "$120.000"],
      ["Mensualidad", "sin zapatos · con zapatos $150.000", "$120.000"],
    ],
    roca: [
      ["Guiadas deportiva", "Tona · Mesa de Los Santos · con cuerda"],
      ["Boulder", "Mesa de Los Santos · con crashpads"],
      ["Night Session", "boulder nocturno en roca · con linternas"],
    ],
    porWA: "por WhatsApp",
    preciosCta: "Escríbenos por WhatsApp",
    nightSub: "BOULDER NOCTURNO · BUCARAMANGA",
    nightMsg: "Hola Crashpath, quiero ir a la Night Session.",
    nightCta: "Quiero ir",
    nightVer: "Ver salidas",
    advAria: "Contenido explícito: crimps",
    guiadasT: "Guiadas",
    guiadasP: "Roca natural cerca de Bucaramanga. En español o en inglés.",
    guiadas: [
      ["tona", "guiadas/tona-guia", "Tona", "Deportiva en caliza, 5c a 7c (5.9–5.12).", "Guía escalando en Tona"],
      ["mojarra", "guiadas/mojarra-guia", "Mesa de Los Santos", "Arenisca sobre el Chicamocha, 5b a 9a (5.8–5.14).", "Guía asegurando a un escalador en arenisca"],
      ["boulder", "home/boulder-rodolfo", "Boulder", "Bloques de arenisca, Font 5 a 7C+ (V1–V10).", "Rodolfo, de Crashpath, escalando un bloque de arenisca con crashpads abajo"],
      ["boulder", "home/night-cueva", "Night Session", "Boulder de noche, con linternas.", "Boulder de noche en una cueva"],
    ],
    guiadasCta: "Ver las guiadas",
    pie: [
      ["HORARIO", ["LUNES A SÁBADO", "4:00 PM – 9:00 PM"]],
      ["DÓNDE", ["CARRERA 25 #33A-24", "BUCARAMANGA, COLOMBIA"]],
    ],
    contacto: "CONTACTO",
    pieLinea: "GIMNASIO DE ESCALADA Y GUIADAS EN ROCA",
  },
  en: {
    nav: [
      ["#muro", "GYM"],
      ["#precios", "PRICES"],
      ["#night", "NIGHT SESSION"],
      ["#guiadas", "GUIDED TRIPS"],
    ],
    idioma: { href: "/estilo", hrefLang: "es", title: "Versión en español", label: "ES" },
    guiadasHref: "/estilo-guiadas?lang=en",
    msg: "Hi Crashpath, I'd like to come climb.",
    lugar: "CLIMBING GYM · BUCARAMANGA, COLOMBIA",
    cta: "Message us",
    portadaAlt: "Outdoor bouldering session with crash pads and friends watching",
    muroT: "The wall",
    muroP: "No booking. Just show up and train.",
    muroAlt: "The Crashpath wall from the entrance: MoonBoard, main wall and crash pads",
    muroTexto:
      "Show up, put your shoes on and train: finger strength, technique and endurance on the MoonBoard and the main wall. All levels.",
    muroDatos: [
      ["Hours", "Mon–Sat, 4–9 PM"],
      ["Mornings", "On WhatsApp"],
      ["MoonBoard", "25° and 40°"],
      ["Wall", "Main wall"],
      ["Booking", "Not needed"],
    ],
    compeT: "First comp on the wall",
    compeYT: "Watch on YouTube",
    compePlay: "Watch the comp",
    compeAria: "Watch the video of the first comp",
    preciosT: "Prices",
    preciosP: "Cash or bank transfer.",
    ladoA: "SIDE A · GYM",
    ladoB: "SIDE B · ROCK",
    gym: [
      ["Day pass", "no shoes · with shoes COP 30,000", "COP 20,000"],
      ["8-visit pass", "8 visits · valid for 60 days", "COP 120,000"],
      ["Monthly", "no shoes · with shoes COP 150,000", "COP 120,000"],
    ],
    roca: [
      ["Guided sport climbing", "Tona · Mesa de Los Santos · roped"],
      ["Bouldering", "Mesa de Los Santos · with crash pads"],
      ["Night Session", "night bouldering on rock · headlamps"],
    ],
    porWA: "on WhatsApp",
    preciosCta: "Message us on WhatsApp",
    nightSub: "NIGHT BOULDERING · BUCARAMANGA",
    nightMsg: "Hi Crashpath, I'd like to join the Night Session.",
    nightCta: "I'm in",
    nightVer: "See the trips",
    advAria: "Explicit content: crimps",
    guiadasT: "Guided trips",
    guiadasP: "Real rock near Bucaramanga. In English or Spanish.",
    guiadas: [
      ["tona", "guiadas/tona-guia", "Tona", "Sport climbing on limestone, 5c to 7c (5.9–5.12).", "Guide climbing at Tona"],
      ["mojarra", "guiadas/mojarra-guia", "Mesa de Los Santos", "Sandstone above the Chicamocha, 5b to 9a (5.8–5.14).", "Guide belaying a climber on sandstone"],
      ["boulder", "home/boulder-rodolfo", "Bouldering", "Sandstone boulders, Font 5 to 7C+ (V1–V10).", "Rodolfo from Crashpath climbing a sandstone boulder, crash pads below"],
      ["boulder", "home/night-cueva", "Night Session", "Bouldering at night, with headlamps.", "Night bouldering in a cave"],
    ],
    guiadasCta: "See the guided trips",
    pie: [
      ["HOURS", ["MONDAY TO SATURDAY", "4:00 PM – 9:00 PM"]],
      ["WHERE", ["CARRERA 25 #33A-24", "BUCARAMANGA, COLOMBIA"]],
    ],
    contacto: "CONTACT",
    pieLinea: "CLIMBING GYM AND GUIDED ROCK CLIMBING",
  },
};

// Video de la primera compe. Se ve la miniatura y YouTube carga solo al darle play,
// para no frenar la página en el celular.
const COMPE_ID = "5R5fp_YtHz8";
function Compe({ c }) {
  const [play, setPlay] = useState(false);
  return (
    <div className="compe">
      <div className="compe-cab">
        <h3>{c.compeT}</h3>
        <a href={`https://youtu.be/${COMPE_ID}`} target="_blank" rel="noopener noreferrer">
          {c.compeYT.toUpperCase()} →
        </a>
      </div>
      <div className="compe-video">
        {play ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${COMPE_ID}?autoplay=1&rel=0`}
            title={c.compeT}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button
            className="compe-play"
            style={{ backgroundImage: `url(https://i.ytimg.com/vi/${COMPE_ID}/maxresdefault.jpg)` }}
            onClick={() => setPlay(true)}
            aria-label={c.compeAria}
          >
            <span>▶ {c.compePlay.toUpperCase()}</span>
          </button>
        )}
      </div>
    </div>
  );
}

// Solo esta página. Lo común está en lib/estiloRediseno.js.
const css = `
/* Portada */
.h-hero{position:relative;min-height:min(86vh,800px);display:grid;align-content:end;background:#1d1b19;overflow:hidden;color:#fff}
.h-hero picture{position:absolute;inset:0}
.h-hero picture img{height:100%;object-position:center 45%}
.h-hero:after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.78) 0%,rgba(0,0,0,.35) 40%,transparent 65%)}
.h-hero-in{position:relative;z-index:2;padding:0 clamp(16px,4vw,48px) clamp(28px,5vw,64px);display:flex;flex-direction:column;align-items:flex-start}
.h-lugar{font-family:var(--mono);font-size:12px;letter-spacing:.2em;color:var(--oro);background:rgba(0,0,0,.55);padding:6px 10px}
.h-hero h1{margin:12px 0 0;font-family:var(--gotica);font-weight:900;font-size:clamp(72px,14vw,220px);line-height:.85;letter-spacing:-.01em;text-shadow:0 2px 24px rgba(0,0,0,.35)}
.h-hero .btn{margin-top:clamp(22px,3vw,32px);padding:16px 28px;font-size:13px}
@media(max-width:700px){.h-hero{min-height:min(82vh,700px)}.h-hero picture img{object-position:30% 50%}}
@media(max-width:560px){.h-hero .btn{width:100%}}

/* El muro */
.h-muro{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);margin-top:clamp(28px,4vw,44px);border:1px solid var(--tinta);background:var(--blanco)}
.h-muro picture{border-right:1px solid var(--tinta);min-height:100%}
.h-muro picture img{height:100%;min-height:360px}
.h-muro-info{padding:clamp(24px,3vw,40px);display:flex;flex-direction:column}
.h-muro-info p{margin:0;font-size:17px;line-height:1.6;color:#2e2c29;text-wrap:pretty}
.h-muro-info .btn{margin-top:28px;align-self:flex-start}
@media(max-width:900px){.h-muro{grid-template-columns:1fr}.h-muro picture{border-right:0;border-bottom:1px solid var(--tinta)}.h-muro picture img{aspect-ratio:16/10;min-height:0}.h-muro-info .btn{align-self:stretch}}
.cp .compe{margin-top:clamp(40px,5vw,64px)}
@media(min-width:900px){.cp .compe{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:32px;align-items:start}.cp .compe-cab{flex-direction:column;align-items:flex-start;gap:14px;border-top:2px solid var(--tinta);padding-top:16px}}
.cp .compe-cab h3{text-transform:uppercase}
.cp .compe-cab a{font-family:var(--mono);font-size:12px;letter-spacing:.14em;padding:8px 0}
.cp .compe-play span{white-space:nowrap;font-weight:700}

/* Precios */
.cp .portada{border-color:#333}
.cp .lista .t small{font-size:12px;color:#a8a39a;letter-spacing:.02em}
.cp .lista .n{color:#8f8a82}
.cp .lista .p{font-size:16px}
.cp .mix .btn{margin-top:6px}
@media(max-width:859px){.cp .portada{aspect-ratio:16/9}}
@media(max-width:560px){.cp .lista li{grid-template-columns:28px 1fr;row-gap:2px}.cp .lista .p{grid-column:2;font-size:15px}.cp .mix .btn{width:100%}}

/* Night Session */
.cp .night .acciones .btn{min-width:160px}

/* Guiadas */
.h-grilla{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:var(--tinta);border:1px solid var(--tinta);margin-top:clamp(28px,4vw,44px)}
.h-grilla a{background:var(--papel);padding:14px 14px 18px;display:flex;flex-direction:column;transition:background .15s}
.h-grilla a:hover{background:var(--blanco)}
.h-grilla picture{aspect-ratio:4/5;overflow:hidden;background:#d9d5cc}
.h-grilla img{height:100%;transition:transform .4s ease}
/* f2: Rodolfo en el bloque; el encuadre lo deja al centro */
.h-grilla img[src*="boulder-rodolfo"]{object-position:42% 50%}
.h-grilla a:hover img{transform:scale(1.04)}
.h-grilla h3{margin:14px 0 0;font-family:var(--grito);font-weight:400;font-size:26px;letter-spacing:.02em;line-height:1.05;text-transform:uppercase;display:flex;justify-content:space-between;gap:8px}
.h-grilla h3 span{color:var(--oxido-txt);font-family:var(--mono);font-size:16px;transition:transform .15s}
.h-grilla a:hover h3 span{transform:translateX(3px)}
.h-grilla p{margin:6px 0 0;font-size:15px;line-height:1.5;color:#3d3a36}
.h-guiadas-cta{margin-top:24px;display:flex;justify-content:flex-end}
@media(max-width:900px){.h-grilla{grid-template-columns:1fr 1fr}}
@media(max-width:520px){.h-grilla{grid-template-columns:1fr}.h-grilla picture{aspect-ratio:16/10}.h-guiadas-cta .btn{width:100%}}

/* Pie */
.cp .pie-cols a:hover{color:var(--oro)}
`;

export default function Estilo() {
  const { query } = useRouter();
  const lang = query.lang === "en" ? "en" : "es";
  const c = COPY[lang];
  const [portadaRef, barraFija] = useBarraFija({ msg: c.msg, texto: c.cta });

  return (
    <div className="cp" lang={lang}>
      <Seo title="Propuesta visual" path="/estilo" noindex />
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@400;600;700&family=Grenze+Gotisch:wght@900&family=Space+Mono:wght@400;700&display=swap"
        />
        <link rel="preload" as="image" href={`${H}/portada-m.webp`} media="(max-width: 700px)" />
        <link rel="preload" as="image" href={`${H}/portada.webp`} media="(min-width: 701px)" />
        <style>{CSS_BASE + css}</style>
      </Head>

      <div className="aviso">PROPUESTA DE REDISEÑO · NO ES EL SITIO REAL</div>

      <Barra
        logoHref={lang === "en" ? "/estilo?lang=en" : "/estilo"}
        nav={c.nav}
        navLabel={lang === "en" ? "Sections" : "Secciones"}
        idioma={c.idioma}
        wa={{ msg: c.msg }}
      />

      <main>
        {/* PORTADA */}
        <section className="h-hero" ref={portadaRef}>
          <Foto n="portada" alt={c.portadaAlt} prioridad />
          <div className="h-hero-in">
            <span className="h-lugar">{c.lugar}</span>
            <h1>Crashpath</h1>
            <BotonWA msg={c.msg} texto={c.cta} />
          </div>
        </section>

        {/* EL MURO */}
        <section className="sec" id="muro">
          <div className="in">
            <div className="cab">
              <h2>{c.muroT}</h2>
              <p>{c.muroP}</p>
            </div>
            <div className="h-muro">
              <Foto n="muro" alt={c.muroAlt} />
              <div className="h-muro-info">
                <p>{c.muroTexto}</p>
                <dl className="datos">
                  {c.muroDatos.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <BotonWA clase="negro" msg={c.msg} texto={c.cta} />
              </div>
            </div>
            <Compe c={c} />
          </div>
        </section>

        {/* PRECIOS: TRACKLIST */}
        <section className="sec oscuro" id="precios">
          <div className="in">
            <div className="cab">
              <h2>{c.preciosT}</h2>
              <p>{c.preciosP}</p>
            </div>
            <div className="mix">
              <Foto n="mix" className="portada" />
              <div>
                <p className="lado">{c.ladoA}</p>
                <ol className="lista">
                  {c.gym.map(([t, d, p], i) => (
                    <li key={t}>
                      <span className="n">{String(i + 1).padStart(2, "0")}</span>
                      <span className="t">
                        {t}
                        <small>{d}</small>
                      </span>
                      <span className="p">{p}</span>
                    </li>
                  ))}
                </ol>
                <p className="lado">{c.ladoB}</p>
                <ol className="lista" start={c.gym.length + 1}>
                  {c.roca.map(([t, d], i) => (
                    <li key={t}>
                      <span className="n">{String(c.gym.length + i + 1).padStart(2, "0")}</span>
                      <span className="t">
                        {t}
                        <small>{d}</small>
                      </span>
                      <span className="p">{c.porWA}</span>
                    </li>
                  ))}
                </ol>
                <BotonWA msg={c.msg} texto={c.preciosCta} />
              </div>
            </div>
          </div>
        </section>

        {/* NIGHT SESSION */}
        <section className="night" id="night">
          <div className="adv" role="img" aria-label={c.advAria}>
            <i>PARENTAL</i>
            <b>EXPLICIT</b>
            <i>CRIMPS</i>
          </div>
          <div className="night-in">
            <h2>Night Session</h2>
            <div className="sub">{c.nightSub}</div>
            <div className="acciones">
              <BotonWA msg={c.nightMsg} texto={c.nightCta} />
              <a className="btn oro" href={`${c.guiadasHref}#boulder`}>
                {c.nightVer}
              </a>
            </div>
          </div>
        </section>

        {/* GUIADAS */}
        <section className="sec" id="guiadas">
          <div className="in">
            <div className="cab">
              <h2>{c.guiadasT}</h2>
              <p>{c.guiadasP}</p>
            </div>
            <div className="h-grilla">
              {c.guiadas.map(([id, foto, t, d, alt]) => (
                <a key={t} href={`${c.guiadasHref}#${id}`}>
                  <Foto dir={F} n={foto} alt={alt} />
                  <h3>
                    {t}
                    <span aria-hidden="true">→</span>
                  </h3>
                  <p>{d}</p>
                </a>
              ))}
            </div>
            <div className="h-guiadas-cta">
              <a className="btn negro" href={c.guiadasHref}>
                {c.guiadasCta} <span className="fl" aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

      </main>

      {/* PIE */}
      <footer className="pie">
        <PieMarca />
        <div className="pie-cols">
          {c.pie.map(([t, lineas]) => (
            <div key={t}>
              <b>{t}</b>
              {lineas.map((l, i) => (
                <span key={l}>
                  {i > 0 && <br />}
                  {l}
                </span>
              ))}
            </div>
          ))}
          <div>
            <b>{c.contacto}</b>
            <a href={waUrl(c.msg)} target="_blank" rel="noopener noreferrer">
              WHATSAPP +57 320 860 8016
            </a>
            <br />
            <a href="https://www.instagram.com/crash_path/" target="_blank" rel="noopener noreferrer">
              IG @CRASH_PATH
            </a>
          </div>
          <MapaPie en={lang === "en"} />
        </div>
        <small>
          © {new Date().getFullYear()} CRASHPATH · {c.pieLinea}
        </small>
      </footer>

      {barraFija}
    </div>
  );
}
