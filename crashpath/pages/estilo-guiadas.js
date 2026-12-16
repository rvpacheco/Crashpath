// Propuesta de la página de guiadas con el sistema del rediseño (rama `rediseno`).
// No es pública: noindex y fuera del sitemap. Cuando Rodolfo la apruebe, esto
// reemplaza el diseño de components/Guiadas.js (y sus textos pasan a
// lib/guiadasCopy.js).
//
// La idea (Rodolfo, 16/12/2026): que se vea como una agencia de escalada seria,
// para que escaladores de otros países escriban, sin perder la vibra trasher.
// Por eso: fotos con gente y guía antes que paisaje, datos claros por destino y
// WhatsApp con el mensaje ya escrito en el idioma de la página.
//
// Pulido de diseño (16/12/2026):
// - Texto chico con contraste AA (≥ 4.5:1): óxido y gris un tono más oscuros
//   solo para texto y botones; la paleta no cambia.
// - Etiquetas en mono a 12 px como mínimo; Space Mono solo para datos y rótulos.
// - Destinos con alto fijo de fotos (antes medían 1.200 px y dejaban la columna
//   de datos vacía).
// - "Así es el día" en carrusel con scroll-snap en celular.
// - FAQ con <details> (sin JS) y barra de WhatsApp fija abajo en celular.
//
// [[ ]] = dato que falta y tiene que dar Rodolfo; se ve resaltado.
// Idioma: ?lang=en muestra la versión en inglés.

import { useRouter } from "next/router";
import Head from "next/head";
import Seo from "../components/Seo";
import { Foto as FotoBase, rich, BotonWA as BotonWABase, Barra, useBarraFija, waUrl, PieMarca, MapaPie } from "../components/Rediseno";
import { F, CSS_BASE } from "../lib/estiloRediseno";

const G = `${F}/guiadas`;
const Foto = (props) => <FotoBase dir={G} {...props} />;

const COPY = {
  es: {
    nav: [
      ["#destinos", "SALIDAS"],
      ["#dia", "EL DÍA"],
      ["#precio", "PRECIO"],
      ["#faq", "PREGUNTAS"],
    ],
    otro: "EN",
    otroTitulo: "English version",
    lugar: "SANTANDER · COLOMBIA",
    titulo: "Guiadas en roca",
    bajada: "Salidas de escalada deportiva y boulder con guía de Crashpath, desde Bucaramanga. Tú escalas; del resto nos encargamos.",
    cta: "Arma tu salida",
    ctaDestinos: "Ver salidas",
    heroAlt: "Escalador en la cima de una arista de arenisca en la Mesa de Los Santos",
    sellos: ["Deportiva y boulder", "Español / English", "Grupos pequeños", "Primera vez o avanzado"],
    destinosT: "Salidas",
    destinosP: "Con cuerda o de boulder. Todo cerca de Bucaramanga.",
    destinos: [
      {
        id: "tona",
        nombre: "Tona",
        tag: "Paredes grises sobre el cañón",
        texto: "Montaña arriba de Bucaramanga: potreros, niebla y paredes largas de roca gris con vías equipadas. Caminata corta entre fincas hasta el pie de la pared.",
        foto: "tona-canon",
        alt: "Cañón de Tona entre montañas verdes",
        fotos: [
          ["tona-guia", "Guía de Crashpath escalando en Tona"],
          ["tona-sonrisa", "Escaladora sonriendo en la pared de Tona"],
        ],
        datos: [
          ["Desde Bucaramanga", "1 h 30 min en carro"],
          // Caliza: deducido de las fotos (roca gris en bloques, cueva al pie). Confirmar.
          ["Roca", "Caliza"],
          ["Estilo", "Deportiva, con cuerda"],
          // Francés según la tabla de Mountain Project (16/12/2026): 5.9 = 5c, 5.12d = 7c.
          ["Grados", "5c a 7c (5.9 a 5.12)"],
          ["Caminata", "20 min máximo"],
        ],
      },
      {
        id: "mojarra",
        nombre: "Mesa de Los Santos",
        tag: "Arenisca roja: aristas, placas y techos",
        texto: "Roca naranja colgada sobre el cañón del Chicamocha, con varios sectores. Placas largas para empezar y techos para los que ya vienen fuertes.",
        foto: "mojarra-techo",
        alt: "Escalador colgado de un techo de arenisca en la Mesa de Los Santos",
        fotos: [
          ["mojarra-guia", "Guía asegurando a un escalador en la Mesa de Los Santos"],
          ["mojarra-familia", "Escaladora con un bebé al pie de la roca"],
        ],
        datos: [
          ["Desde Bucaramanga", "1 h 30 min en carro"],
          ["Roca", "Arenisca"],
          ["Estilo", "Deportiva, con cuerda"],
          // 5.8 = 5b, 5.14d = 9a (Mountain Project). Si la más dura es 5.14a, sería 8b+.
          ["Grados", "5b a 9a (5.8 a 5.14)"],
          ["Caminata", "Depende del sector"],
        ],
      },
      {
        id: "boulder",
        nombre: "Boulder",
        tag: "Bloques de roca, de día o de noche",
        texto: "Sin cuerda: bloques bajos, crashpads y spot. Aprendes a caer, a leer el bloque y a probar movimientos. De noche salimos con linternas: es la Night Session.",
        foto: "boulder-techo",
        alt: "Escalador colgado de un techo de arenisca, con crashpads abajo",
        fotos: [
          ["boulder-spot", "Grupo haciendo spot a una escaladora en un bloque"],
          ["boulder-noche", "Boulder de noche con linternas: la Night Session"],
        ],
        datos: [
          ["Dónde", "Mesa de Los Santos, varios sectores"],
          ["Roca", "Arenisca"],
          ["Estilo", "Boulder, con crashpads"],
          // Fontainebleau: V1 = 5, V10 = 7C+ (Mountain Project).
          ["Grados", "Font 5 a 7C+ (V1 a V10)"],
          ["Horario", "De día o de noche"],
        ],
      },
    ],
    diaT: "Así es el día",
    diaP: "Una salida con cuerda, de principio a fin.",
    dia: [
      ["tona-grupo", "01", "Salimos", "Nos vemos en el gimnasio de Crashpath o te recogemos en tu hotel. La hora la cuadramos por WhatsApp.", "Grupo listo para salir, junto a una cerca"],
      ["tona-sendero", "02", "Caminamos", "Aproximación entre fincas hasta la roca, con el equipo al hombro.", "Escaladores caminando por un sendero con morrales"],
      ["tona-llegada", "03", "Llegamos", "Charla de seguridad, arneses y casco. El guía monta las vías.", "El grupo llega al pie de la pared"],
      ["tona-escalando", "04", "Escalamos", "Vías según tu nivel, con el guía asegurando y dando beta.", "Escaladora con casco rojo subiendo la pared"],
    ],
    incluyeT: "Qué incluye",
    incluye: ["Guía de Crashpath todo el día", "Cuerdas, cintas, arnés y casco", "Crashpads en boulder", "Transporte desde Bucaramanga", "Hidratación y snack"],
    llevasT: "Qué llevas",
    llevas: ["Ropa cómoda y chaqueta", "Bloqueador y gorra", "Agua y almuerzo", "Pies de gato si tienes (si no, te los alquilamos)"],
    precioT: "Precio",
    // Sin precio publicado por ahora (Rodolfo, 16/12/2026): se cotiza por WhatsApp.
    desde: "Se cotiza",
    precio: "por WhatsApp",
    precioNota: "Depende de la salida, la fecha y cuántos son. Escríbenos y te mandamos la cotización.",
    reservaT: "Cómo reservar",
    reserva: [
      "Escríbenos con la **fecha**, **cuántos son** y su **nivel**.",
      "Te mandamos la cotización con la salida, la hora y el precio.",
      "Cuadramos los detalles y separamos la fecha.",
    ],
    faqT: "Preguntas",
    faqP: "Lo que más nos preguntan.",
    faq: [
      ["¿Necesito experiencia?", "No. El guía escoge las vías según tu nivel y te explica todo desde cero."],
      ["¿Deportiva o boulder?", "En deportiva escalas paredes largas atado a una cuerda, con el guía asegurándote. En boulder escalas bloques bajos sin cuerda, con colchonetas (crashpads) abajo y alguien haciendo spot."],
      ["¿Qué pasa si llueve?", "Tenemos rutas que no se mojan."],
      ["¿Me recogen en el hotel?", "Sí, si quieres te recogemos. Si no, el punto de encuentro es el gimnasio de Crashpath, en Bucaramanga."],
    ],
    finalT: "¿Vamos a la roca?",
    finalP: "Dinos la fecha, cuántos son y si ya han escalado. Te respondemos por WhatsApp.",
    msg: "Hola Crashpath, quiero una salida guiada de escalada. Fecha: ___ · Personas: ___ · Salida: Tona / Mesa de Los Santos / Boulder",
    tambienT: "También",
    tambien: "Salidas al cañón del Chicamocha",
    pie: ["Guiadas", "Dónde", "Contacto"],
  },
  en: {
    nav: [
      ["#destinos", "TRIPS"],
      ["#dia", "THE DAY"],
      ["#precio", "PRICE"],
      ["#faq", "FAQ"],
    ],
    otro: "ES",
    otroTitulo: "Versión en español",
    lugar: "SANTANDER · COLOMBIA",
    titulo: "Guided climbing",
    bajada: "Guided sport climbing and bouldering trips with Crashpath, from Bucaramanga. You climb; we handle the rest.",
    cta: "Plan your trip",
    ctaDestinos: "See the trips",
    heroAlt: "Climber on top of a sandstone arête at Mesa de Los Santos",
    sellos: ["Sport and bouldering", "English / Español", "Small groups", "First timers to strong climbers"],
    destinosT: "Trips",
    destinosP: "Roped or bouldering. All close to Bucaramanga.",
    destinos: [
      {
        id: "tona",
        nombre: "Tona",
        tag: "Grey walls above the canyon",
        texto: "Up in the mountains above Bucaramanga: pastures, fog and long grey walls with bolted routes. A short walk through farmland to the base.",
        foto: "tona-canon",
        alt: "Tona canyon between green mountains",
        fotos: [
          ["tona-guia", "Crashpath guide climbing at Tona"],
          ["tona-sonrisa", "Smiling climber on the Tona wall"],
        ],
        datos: [
          ["From Bucaramanga", "1 h 30 min drive"],
          ["Rock", "Limestone"],
          ["Style", "Sport, roped"],
          ["Grades", "5c to 7c (5.9 to 5.12)"],
          ["Approach", "20 min max"],
        ],
      },
      {
        id: "mojarra",
        nombre: "Mesa de Los Santos",
        tag: "Red sandstone: arêtes, slabs and roofs",
        texto: "Orange rock hanging over the Chicamocha canyon, with several sectors. Long slabs to start and roofs for strong climbers.",
        foto: "mojarra-techo",
        alt: "Climber hanging from a sandstone roof at Mesa de Los Santos",
        fotos: [
          ["mojarra-guia", "Guide belaying a climber at Mesa de Los Santos"],
          ["mojarra-familia", "Climber with a baby at the base of the rock"],
        ],
        datos: [
          ["From Bucaramanga", "1 h 30 min drive"],
          ["Rock", "Sandstone"],
          ["Style", "Sport, roped"],
          ["Grades", "5b to 9a (5.8 to 5.14)"],
          ["Approach", "Depends on the sector"],
        ],
      },
      {
        id: "boulder",
        nombre: "Boulder",
        tag: "Rock boulders, by day or by night",
        texto: "No rope: low boulders, crash pads and spotting. Learn to fall, read the problem and try the moves. At night we go out with headlamps: that's the Night Session.",
        foto: "boulder-techo",
        alt: "Climber hanging from a sandstone roof, crash pads below",
        fotos: [
          ["boulder-spot", "Group spotting a climber on a boulder"],
          ["boulder-noche", "Night bouldering with headlamps: the Night Session"],
        ],
        datos: [
          ["Where", "Mesa de Los Santos, several sectors"],
          ["Rock", "Sandstone"],
          ["Style", "Bouldering, with crash pads"],
          ["Grades", "Font 5 to 7C+ (V1 to V10)"],
          ["When", "Day or night"],
        ],
      },
    ],
    diaT: "The day",
    diaP: "A roped trip, start to finish.",
    dia: [
      ["tona-grupo", "01", "We meet", "We meet at the Crashpath gym or pick you up at your hotel. We set the time on WhatsApp.", "Group ready to leave, by a fence"],
      ["tona-sendero", "02", "We hike", "Approach through farmland to the rock, gear on our backs.", "Climbers hiking a trail with backpacks"],
      ["tona-llegada", "03", "We gear up", "Safety talk, harness and helmet. Your guide sets up the routes.", "The group arriving at the base of the wall"],
      ["tona-escalando", "04", "We climb", "Routes for your level, with the guide belaying and giving beta.", "Climber with a red helmet on the wall"],
    ],
    incluyeT: "Included",
    incluye: ["Crashpath guide all day", "Ropes, quickdraws, harness and helmet", "Crash pads for bouldering", "Transport from Bucaramanga", "Water and a snack"],
    llevasT: "Bring",
    llevas: ["Comfortable clothes and a jacket", "Sunscreen and a cap", "Water and lunch", "Climbing shoes if you have them (if not, you can rent ours)"],
    precioT: "Price",
    desde: "Quoted",
    precio: "on WhatsApp",
    precioNota: "Depends on the trip, the date and your group size. Message us and we'll send you a quote.",
    reservaT: "How to book",
    reserva: [
      "Message us with the **date**, **group size** and **level**.",
      "We send you a quote with the trip, time and price.",
      "We sort out the details and book your date.",
    ],
    faqT: "FAQ",
    faqP: "What people ask us most.",
    faq: [
      ["Do I need experience?", "No. Your guide picks routes for your level and explains everything from scratch."],
      ["Sport climbing or bouldering?", "Sport climbing means longer walls tied to a rope, with the guide belaying you. Bouldering means low boulders without a rope, with crash pads below and someone spotting you."],
      ["What if it rains?", "We have routes that stay dry."],
      ["Do you pick me up at my hotel?", "Yes, if you like. Otherwise we meet at the Crashpath gym in Bucaramanga."],
    ],
    finalT: "Ready for the rock?",
    finalP: "Tell us the date, how many you are and your climbing experience. We reply on WhatsApp.",
    msg: "Hi Crashpath, I'd like a guided climbing trip. Date: ___ · People: ___ · Trip: Tona / Mesa de Los Santos / Bouldering",
    tambienT: "Also",
    tambien: "Trips to the Chicamocha canyon",
    pie: ["Guided trips", "Where", "Contact"],
  },
};

// Solo esta página. Lo común está en lib/estiloRediseno.js.
const css = `
/* Lo general (botones, barra, contraste, barra fija) está en lib/estiloRediseno.js. */

/* Portada */
.g-hero{position:relative;min-height:min(88vh,820px);display:grid;align-content:end;color:#fff;background:#1d1b19;overflow:hidden}
.g-hero picture{position:absolute;inset:0}
.g-hero picture img{height:100%;object-position:62% 40%;filter:contrast(1.1) saturate(1.1) brightness(.92)}
.g-hero:after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.88) 0%,rgba(0,0,0,.55) 38%,rgba(0,0,0,.12) 70%,rgba(0,0,0,.35) 100%)}
.g-hero-in{position:relative;z-index:2;padding:0 clamp(16px,4vw,48px) clamp(32px,6vw,72px);max-width:1180px;width:100%;margin:0 auto}
.g-lugar{display:inline-block;font-family:var(--mono);font-size:12px;letter-spacing:.2em;color:var(--oro);background:rgba(0,0,0,.55);padding:6px 10px}
.g-hero h1{margin:14px 0 0;font-family:var(--gotica);font-weight:900;font-size:clamp(60px,11vw,168px);line-height:.85;letter-spacing:-.01em;text-wrap:balance;text-shadow:0 2px 8px rgba(0,0,0,.45),0 8px 36px rgba(0,0,0,.5)}
.g-hero p{max-width:42ch;margin:20px 0 0;font-size:clamp(17px,1.7vw,20px);line-height:1.5;text-wrap:pretty;text-shadow:0 1px 10px rgba(0,0,0,.7)}
.g-acc{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
@media(max-width:700px){.g-hero{min-height:min(84vh,720px)}.g-hero picture img{object-position:48% 30%}}
@media(max-width:560px){.g-acc .btn{width:100%}}

.g-sellos{display:grid;grid-template-columns:repeat(4,1fr);background:var(--tinta);color:var(--papel);margin:0;padding:0;list-style:none}
.g-sellos li{padding:18px clamp(14px,2vw,24px);font-family:var(--mono);font-size:12px;letter-spacing:.12em;text-transform:uppercase;border-right:1px solid #333;display:flex;gap:10px;align-items:center;line-height:1.4}
.g-sellos li:last-child{border-right:0}
.g-sellos li:before{content:"✦";color:var(--oro);flex:none}
@media(max-width:760px){.g-sellos{grid-template-columns:1fr 1fr}.g-sellos li{font-size:11px;letter-spacing:.08em;padding:16px 14px}.g-sellos li:nth-child(2){border-right:0}.g-sellos li:nth-child(-n+2){border-bottom:1px solid #333}}

/* Destinos */
.g-dest{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);margin-top:clamp(28px,4vw,48px);border:1px solid var(--tinta);background:var(--blanco)}
.g-dest+.g-dest{margin-top:clamp(24px,3vw,40px)}
.g-dest.alt{grid-template-columns:minmax(0,1fr) minmax(0,1.3fr)}
.g-dest.alt .g-dest-fotos{order:2;border-left:1px solid var(--tinta);border-right:0}
.g-dest-fotos{display:grid;grid-template-rows:1.5fr 1fr;grid-template-columns:1fr 1fr;gap:1px;background:var(--tinta);border-right:1px solid var(--tinta);height:clamp(520px,46vw,660px)}
.g-dest-fotos picture{overflow:hidden;min-height:0}
.g-dest-fotos picture:first-child{grid-column:1/-1}
.g-dest-fotos img{height:100%;transition:transform .5s ease}
.g-dest-fotos picture:hover img{transform:scale(1.03)}
#tona .g-dest-fotos picture:first-child img{object-position:50% 60%}
#mojarra .g-dest-fotos picture:first-child img{object-position:50% 18%}
#boulder .g-dest-fotos picture:first-child img{object-position:40% 50%}
.g-dest-info{padding:clamp(24px,3.2vw,44px);display:flex;flex-direction:column}
.g-dest-info .tag{font-family:var(--mono);font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--oxido-txt)}
.g-dest-info h3{margin:10px 0 0;font-family:var(--gotica);font-weight:900;font-size:clamp(52px,6vw,84px);line-height:.88}
.g-dest-info p{font-size:17px;line-height:1.6;color:#2e2c29;margin:18px 0 0;max-width:46ch;text-wrap:pretty}
.g-datos{margin:24px 0 0;padding:0;border-top:2px solid var(--tinta)}
.g-datos div{display:flex;justify-content:space-between;align-items:baseline;gap:16px;padding:12px 0;border-bottom:1px solid #dcd7ce}
.g-datos dt{font-family:var(--mono);font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--gris-txt)}
.g-datos dd{margin:0;font-size:16px;font-weight:600;text-align:right}
.g-dest-info .btn{margin-top:auto;align-self:flex-start}
.g-dest-info .g-datos+.btn{margin-top:28px}
@media(max-width:900px){
  .g-dest,.g-dest.alt{grid-template-columns:1fr}
  .g-dest.alt .g-dest-fotos{order:0;border-left:0}
  .g-dest-fotos{height:auto;border-right:0;border-bottom:1px solid var(--tinta);grid-template-rows:auto auto}
  .g-dest-fotos picture:first-child{aspect-ratio:16/10}
  .g-dest-fotos picture{aspect-ratio:1}
  .g-dest-info .btn{align-self:stretch}
}

/* El día */
.g-dia{display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(12px,1.6vw,20px);margin:clamp(28px,4vw,44px) 0 0;padding:0;list-style:none}
.g-dia li{min-width:0}
.g-dia picture{position:relative;aspect-ratio:4/5;overflow:hidden;border:1px solid #2c2c2c;background:#1f1f1f}
.g-dia picture img{position:absolute;inset:0;height:100%}
.g-dia .n{display:block;margin-top:16px;font-family:var(--mono);font-size:12px;letter-spacing:.16em;color:var(--oro)}
.g-dia h3{margin:6px 0 0;font-family:var(--grito);font-weight:400;font-size:28px;letter-spacing:.03em;line-height:1.05;text-transform:uppercase}
.g-dia p{margin:8px 0 0;font-size:16px;line-height:1.55;color:rgba(242,239,233,.86);text-wrap:pretty}
.g-dia mark{color:#3a2f00}
@media(max-width:900px){
  .g-dia{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:14px;margin-right:-16px;padding-right:16px;scrollbar-width:none}
  .g-dia::-webkit-scrollbar{display:none}
  .g-dia li{flex:0 0 min(78%,340px);scroll-snap-align:start}
}
.g-desliza{display:none;margin:14px 0 0;font-family:var(--mono);font-size:12px;letter-spacing:.12em;color:rgba(242,239,233,.6)}
@media(max-width:900px){.g-desliza{display:block}}

/* Incluye / llevas / precio */
.g-listas{display:grid;grid-template-columns:1fr 1fr 1.1fr;border:1px solid var(--tinta);background:var(--blanco)}
.g-listas>div{padding:clamp(24px,3vw,36px);border-right:1px solid var(--tinta)}
.g-listas>div:last-child{border-right:0}
.g-listas h2{margin:0 0 14px;font-family:var(--grito);font-weight:400;font-size:clamp(28px,3vw,34px);letter-spacing:.02em;line-height:1;text-transform:uppercase}
.g-listas ul{margin:0;padding:0;list-style:none}
.g-listas li{padding:11px 0;border-bottom:1px solid #e2ded6;font-size:16px;line-height:1.45;display:flex;gap:12px}
.g-listas li:last-child{border-bottom:0}
.g-listas li:before{content:"→";color:var(--oxido-txt);font-family:var(--mono);flex:none}
.g-precio{background:var(--tinta);color:var(--papel);scroll-margin-top:72px}
.g-precio .desde{display:block;font-family:var(--mono);font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--oro)}
.g-precio .monto{margin-top:8px;font-family:var(--gotica);font-weight:900;font-size:clamp(40px,3.8vw,52px);line-height:1}
.g-precio>p{font-size:15px;line-height:1.55;color:rgba(242,239,233,.78);margin:14px 0 0}
.g-precio h3{margin:24px 0 0;padding-top:18px;border-top:1px solid #333;font-family:var(--mono);font-weight:400;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--oro)}
.g-precio ol{margin:10px 0 24px;padding:0;list-style:none;counter-reset:p}
.g-precio ol li{counter-increment:p;display:grid;grid-template-columns:26px 1fr;gap:6px;padding:7px 0;font-size:15px;line-height:1.5;color:rgba(242,239,233,.9)}
.g-precio ol li:before{content:counter(p,decimal-leading-zero);font-family:var(--mono);font-size:12px;color:var(--oro);padding-top:3px}
.g-precio .btn{width:100%}
@media(max-width:900px){.g-listas{grid-template-columns:1fr}.g-listas>div{border-right:0;border-bottom:1px solid var(--tinta)}.g-listas>div:last-child{border-bottom:0}}

/* FAQ */
.g-faq{margin-top:clamp(24px,3vw,36px);border-top:2px solid var(--tinta);max-width:860px}
.g-faq details{border-bottom:1px solid #cfc9be}
.g-faq summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:20px 0;font-size:clamp(18px,2vw,21px);font-weight:600;line-height:1.3}
.g-faq summary::-webkit-details-marker{display:none}
.g-faq summary:after{content:"+";flex:none;width:32px;height:32px;display:grid;place-items:center;border:1px solid var(--tinta);font-family:var(--mono);font-size:18px;font-weight:400;transition:background .15s,color .15s}
.g-faq details[open] summary:after{content:"−";background:var(--tinta);color:var(--papel)}
.g-faq summary:hover{color:var(--oxido-txt)}
.g-faq p{margin:0 0 22px;max-width:62ch;font-size:16px;line-height:1.6;color:#2e2c29}

/* Cierre */
.g-final{position:relative;color:#fff;text-align:center;padding:clamp(96px,14vw,176px) 16px;overflow:hidden;background:#000}
.g-final picture{position:absolute;inset:0}
.g-final picture img{height:100%;object-position:50% 45%;filter:grayscale(.15) contrast(1.05)}
.g-final:after{content:"";position:absolute;inset:0;background:linear-gradient(to bottom,rgba(0,0,0,.35),rgba(0,0,0,.72) 55%,rgba(0,0,0,.82))}
.g-final>div{position:relative;z-index:2;max-width:980px;margin:0 auto}
.g-final h2{margin:0;font-family:var(--gotica);font-weight:900;font-size:clamp(56px,10vw,136px);line-height:.85;text-wrap:balance;text-shadow:0 6px 30px rgba(0,0,0,.6)}
.g-final p{max-width:44ch;margin:20px auto 28px;font-size:18px;line-height:1.55;text-wrap:pretty}
.g-final .tambien{margin:28px auto 0;font-family:var(--mono);font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.85)}
.g-final .tambien b{color:var(--oro);font-weight:400;margin-right:8px}

`;

export default function EstiloGuiadas() {
  const { query } = useRouter();
  const lang = query.lang === "en" ? "en" : "es";
  const c = COPY[lang];
  const otroHref = lang === "en" ? "/estilo-guiadas" : "/estilo-guiadas?lang=en";
  const BotonWA = ({ clase = "", texto = c.cta }) => <BotonWABase msg={c.msg} texto={texto} clase={clase} />;
  const [heroRef, barraFija] = useBarraFija({ msg: c.msg, texto: c.cta });

  return (
    <div className="cp g" lang={lang}>
      <Seo title="Propuesta: guiadas" path="/estilo-guiadas" noindex />
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@400;600;700&family=Grenze+Gotisch:wght@900&family=Space+Mono:wght@400;700&display=swap"
        />
        <link rel="preload" as="image" href={`${G}/mojarra-arista-m.webp`} media="(max-width: 700px)" />
        <link rel="preload" as="image" href={`${G}/mojarra-arista.webp`} media="(min-width: 701px)" />
        <style>{CSS_BASE + css}</style>
      </Head>

      <div className="aviso">PROPUESTA DE REDISEÑO · NO ES EL SITIO REAL</div>

      <Barra
        logoHref={lang === "en" ? "/estilo?lang=en" : "/estilo"}
        nav={c.nav}
        navLabel={lang === "en" ? "Sections" : "Secciones"}
        idioma={{ href: otroHref, hrefLang: lang === "en" ? "es" : "en", title: c.otroTitulo, label: c.otro }}
        wa={{ msg: c.msg }}
      />

      <main>
        {/* PORTADA */}
        <section className="g-hero" ref={heroRef}>
          <Foto n="mojarra-arista" alt={c.heroAlt} prioridad />
          <div className="g-hero-in">
            <span className="g-lugar">{c.lugar}</span>
            <h1>{c.titulo}</h1>
            <p>{c.bajada}</p>
            <div className="g-acc">
              <BotonWA />
              <a className="btn claro" href="#destinos">
                {c.ctaDestinos}
              </a>
            </div>
          </div>
        </section>
        <ul className="g-sellos">
          {c.sellos.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>

        {/* DESTINOS */}
        <section className="sec" id="destinos">
          <div className="in">
            <div className="cab">
              <h2>{c.destinosT}</h2>
              <p>{c.destinosP}</p>
            </div>
            {c.destinos.map((d, i) => (
              <article key={d.id} id={d.id} className={`g-dest${i % 2 ? " alt" : ""}`}>
                <div className="g-dest-fotos">
                  <Foto n={d.foto} alt={d.alt} />
                  {d.fotos.map(([f, alt]) => (
                    <Foto key={f} n={f} alt={alt} />
                  ))}
                </div>
                <div className="g-dest-info">
                  <div className="tag">{d.tag}</div>
                  <h3>{d.nombre}</h3>
                  <p>{d.texto}</p>
                  <dl className="g-datos">
                    {d.datos.map(([k, v]) => (
                      <div key={k}>
                        <dt>{k}</dt>
                        <dd>{rich(v)}</dd>
                      </div>
                    ))}
                  </dl>
                  <BotonWA clase="negro" />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EL DÍA */}
        <section className="sec oscuro" id="dia">
          <div className="in">
            <div className="cab">
              <h2>{c.diaT}</h2>
              <p>{c.diaP}</p>
            </div>
            <ol className="g-dia">
              {c.dia.map(([f, n, t, p, alt]) => (
                <li key={n}>
                  <Foto n={f} alt={alt} />
                  <span className="n">{n}</span>
                  <h3>{t}</h3>
                  <p>{rich(p)}</p>
                </li>
              ))}
            </ol>
            <p className="g-desliza" aria-hidden="true">
              {lang === "en" ? "SWIPE →" : "DESLIZA →"}
            </p>
          </div>
        </section>

        {/* INCLUYE / LLEVAS / PRECIO */}
        <section className="sec" id="incluye">
          <div className="in">
            <div className="g-listas">
              <div>
                <h2>{c.incluyeT}</h2>
                <ul>
                  {c.incluye.map((x) => (
                    <li key={x}>
                      <span>{rich(x)}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2>{c.llevasT}</h2>
                <ul>
                  {c.llevas.map((x) => (
                    <li key={x}>
                      <span>{rich(x)}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="g-precio" id="precio">
                <h2>{c.precioT}</h2>
                <span className="desde">{c.desde}</span>
                <div className="monto">{rich(c.precio)}</div>
                <p>{c.precioNota}</p>
                <h3>{c.reservaT}</h3>
                <ol>
                  {c.reserva.map((x) => (
                    <li key={x}>
                      <span>{rich(x)}</span>
                    </li>
                  ))}
                </ol>
                <BotonWA />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="sec" id="faq" style={{ paddingTop: 0 }}>
          <div className="in">
            <div className="cab">
              <h2>{c.faqT}</h2>
              <p>{c.faqP}</p>
            </div>
            <div className="g-faq">
              {c.faq.map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{rich(a)}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CIERRE */}
        <section className="g-final">
          <Foto n="tona-sonrisa" />
          <div>
            <h2>{c.finalT}</h2>
            <p>{c.finalP}</p>
            <BotonWA />
            <p className="tambien">
              <b>{c.tambienT}</b>
              {c.tambien}
            </p>
          </div>
        </section>
      </main>

      <footer className="pie">
        <PieMarca />
        <div className="pie-cols">
          <div>
            <b>{c.pie[0].toUpperCase()}</b>
            TONA · MESA DE LOS SANTOS · BOULDER · CHICAMOCHA
          </div>
          <div>
            <b>{c.pie[1].toUpperCase()}</b>
            CARRERA 25 #33A-24
            <br />
            BUCARAMANGA, COLOMBIA
          </div>
          <div>
            <b>{c.pie[2].toUpperCase()}</b>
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
        <small>© {new Date().getFullYear()} CRASHPATH</small>
      </footer>

      {barraFija}
    </div>
  );
}
