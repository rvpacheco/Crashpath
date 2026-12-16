// Textos de la página de guiadas en roca: /guiadas (es) y /en/guided-climbing (en).
// El diseño vive en components/Guiadas.js; aquí solo lo que se lee.
//
// ── DATOS POR LLENAR ────────────────────────────────────────────────────
// Todo lo que va entre [[ ]] es un dato que tiene que poner Rodolfo (precio,
// lugares, duración...). En la página se ve resaltado en amarillo para que no
// pase desapercibido.
//
// Mientras `publicada` sea false:
//   - la página existe pero lleva `noindex` (Google no la muestra),
//   - la tarjeta de guiadas del landing sigue mandando a WhatsApp,
//   - no está en el sitemap.
// Para publicarla: llenar todos los [[ ]] en los dos idiomas, poner
// `publicada: true` y agregar las dos rutas a public/sitemap.xml. Un test
// falla si queda algún [[ ]] con la página publicada o si falta en el sitemap.
//
// - **negrita** se pinta como <b>.
// - Precios en inglés con "COP" (en inglés "$200.000" se lee como dólares).
// - Si agregas una clave, agrégala en los dos idiomas: un test lo revisa.

export const GUIADAS = {
  publicada: false,

  es: {
    htmlLang: "es",
    seo: {
      title: "Guiadas de escalada en roca en Bucaramanga",
      description:
        "Salidas guiadas de escalada deportiva en roca natural cerca de Bucaramanga. Para principiantes y escaladores con experiencia. Equipo y guía incluidos, en español o inglés.",
      keywords:
        "escalada en roca Bucaramanga, guía de escalada Colombia, escalada deportiva Santander, salidas de escalada, escalar en Bucaramanga",
      path: "/guiadas",
      locale: "es_CO",
    },
    whatsappMensaje: "Hola, quiero información sobre las salidas de escalada en roca.",
    nav: { back: "← CrashPath", lang: { label: "EN", href: "/en/guided-climbing", hrefLang: "en", title: "English version" } },
    hero: {
      kicker: "GUIADAS · ROCA NATURAL",
      title: "Escala roca de verdad cerca de Bucaramanga",
      sub: "Te llevamos a escalar en roca natural con guía, equipo y logística resueltos. Tú solo llegas con ganas.",
      cta: "COTIZAR POR WHATSAPP",
      note: "Respondemos en español o en inglés.",
    },
    datos: {
      title: "En corto",
      items: [
        { label: "Duración", value: "[[DURACIÓN, ej. medio día / día completo]]" },
        { label: "Nivel", value: "[[NIVEL, ej. desde cero]]" },
        { label: "Grupo", value: "[[TAMAÑO, ej. 1 a 4 personas por guía]]" },
        { label: "Desde", value: "[[PRECIO DE REFERENCIA por persona]]" },
      ],
    },
    incluye: {
      title: "Qué incluye",
      items: [
        "Guía de escalada que habla **español e inglés**.",
        "Equipo técnico: cuerda, arnés, casco y [[¿ZAPATOS? ¿QUÉ MÁS?]].",
        "Logística de la salida: [[¿TRANSPORTE DESDE BUCARAMANGA? ¿PUNTO DE ENCUENTRO?]].",
        "Explicación de seguridad y técnica antes de escalar.",
        "[[¿SNACKS / FOTOS / SEGURO? Borrar si no aplica]]",
      ],
      noIncluye: "No incluye: [[ej. comidas, transporte, propinas]].",
    },
    lugares: {
      title: "Dónde escalamos",
      kicker: "Escalada deportiva en roca, a [[TIEMPO]] de Bucaramanga.",
      items: [
        { name: "[[LUGAR 1]]", desc: "[[Tipo de roca, cuántas vías, grados, cuánto se camina]]" },
        { name: "[[LUGAR 2]]", desc: "[[Tipo de roca, cuántas vías, grados, cuánto se camina]]" },
        { name: "[[LUGAR 3 — borrar si son dos]]", desc: "[[Tipo de roca, cuántas vías, grados, cuánto se camina]]" },
      ],
    },
    paraQuien: {
      title: "¿Es para mí?",
      items: [
        { name: "Nunca has escalado", desc: "[[Qué se hace con un principiante: vías fáciles, top rope, explicación paso a paso]]" },
        { name: "Escalas en gimnasio", desc: "Tu primera vez en roca: cómo leer la vía, pies en roca real y seguridad afuera. [[ajustar]]" },
        { name: "Ya escalas en roca", desc: "Vías de tu grado y alguien que conoce la zona. [[¿HASTA QUÉ GRADO?]]" },
      ],
    },
    llevar: {
      title: "Qué llevar",
      items: [
        "Ropa cómoda que se pueda ensuciar.",
        "Agua (al menos 2 litros) y algo de comer.",
        "Protector solar, gorra y repelente.",
        "Zapatos de escalada si tienes. [[¿SE ALQUILAN?]]",
      ],
    },
    reservar: {
      title: "Cómo reservar",
      steps: [
        "Escríbenos por WhatsApp con la **fecha**, **cuántas personas** y su **nivel**.",
        "Te confirmamos el lugar, la hora y el precio.",
        "[[ANTICIPO / FORMA DE PAGO, ej. 50% por transferencia para separar la fecha]]",
      ],
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        { q: "¿Necesito experiencia?", a: "[[RESPUESTA]]" },
        { q: "¿Qué pasa si llueve?", a: "[[RESPUESTA, ej. se reprograma sin costo]]" },
        { q: "¿Me recogen en el hotel?", a: "[[RESPUESTA]]" },
        { q: "¿Desde qué edad?", a: "[[RESPUESTA]]" },
        { q: "¿Cómo se paga?", a: "[[RESPUESTA]]" },
      ],
    },
    final: {
      title: "¿Armamos la salida?",
      sub: "Cuéntanos la fecha y cuántos son. Te respondemos con el plan y el precio.",
      cta: "ESCRIBIR POR WHATSAPP",
    },
    footer: "CrashPath · Bucaramanga · Gimnasio de escalada y guiadas en roca",
  },

  en: {
    htmlLang: "en",
    seo: {
      title: "Guided Rock Climbing in Bucaramanga, Colombia",
      description:
        "Guided outdoor sport climbing trips near Bucaramanga, Colombia. For first-timers and experienced climbers. Gear and English-speaking guide included.",
      keywords:
        "rock climbing Bucaramanga, climbing guide Colombia, outdoor climbing Colombia, sport climbing Santander, guided climbing trip Colombia",
      path: "/en/guided-climbing",
      locale: "en_US",
    },
    whatsappMensaje: "Hi! I'd like info about your guided rock climbing trips.",
    nav: { back: "← CrashPath", lang: { label: "ES", href: "/guiadas", hrefLang: "es", title: "Versión en español" } },
    hero: {
      kicker: "GUIDED · OUTDOOR ROCK",
      title: "Climb real rock near Bucaramanga",
      sub: "We take you climbing on natural rock with a guide, gear and logistics sorted. Just show up ready to climb.",
      cta: "GET A QUOTE ON WHATSAPP",
      note: "We reply in English or Spanish.",
    },
    datos: {
      title: "At a glance",
      items: [
        { label: "Duration", value: "[[DURATION, e.g. half day / full day]]" },
        { label: "Level", value: "[[LEVEL, e.g. no experience needed]]" },
        { label: "Group", value: "[[SIZE, e.g. 1 to 4 people per guide]]" },
        { label: "From", value: "[[REFERENCE PRICE per person, in COP]]" },
      ],
    },
    incluye: {
      title: "What's included",
      items: [
        "Climbing guide who speaks **English and Spanish**.",
        "Technical gear: rope, harness, helmet and [[SHOES? ANYTHING ELSE?]].",
        "Trip logistics: [[TRANSPORT FROM BUCARAMANGA? MEETING POINT?]].",
        "Safety and technique briefing before climbing.",
        "[[SNACKS / PHOTOS / INSURANCE? Delete if not]]",
      ],
      noIncluye: "Not included: [[e.g. meals, transport, tips]].",
    },
    lugares: {
      title: "Where we climb",
      kicker: "Outdoor sport climbing, [[TIME]] from Bucaramanga.",
      items: [
        { name: "[[SPOT 1]]", desc: "[[Rock type, number of routes, grades, approach walk]]" },
        { name: "[[SPOT 2]]", desc: "[[Rock type, number of routes, grades, approach walk]]" },
        { name: "[[SPOT 3 — delete if only two]]", desc: "[[Rock type, number of routes, grades, approach walk]]" },
      ],
    },
    paraQuien: {
      title: "Is it for me?",
      items: [
        { name: "Never climbed before", desc: "[[What a first-timer does: easy routes, top rope, step-by-step coaching]]" },
        { name: "You climb in a gym", desc: "Your first time on rock: reading the route, footwork on real rock and outdoor safety. [[adjust]]" },
        { name: "You already climb outdoors", desc: "Routes at your grade and someone who knows the area. [[UP TO WHAT GRADE?]]" },
      ],
    },
    llevar: {
      title: "What to bring",
      items: [
        "Comfortable clothes you don't mind getting dirty.",
        "Water (at least 2 liters) and some food.",
        "Sunscreen, a cap and insect repellent.",
        "Climbing shoes if you have them. [[RENTALS AVAILABLE?]]",
      ],
    },
    reservar: {
      title: "How to book",
      steps: [
        "Message us on WhatsApp with the **date**, **how many people** and their **level**.",
        "We confirm the spot, time and price.",
        "[[DEPOSIT / PAYMENT, e.g. 50% by bank transfer to hold the date]]",
      ],
    },
    faq: {
      title: "FAQ",
      items: [
        { q: "Do I need experience?", a: "[[ANSWER]]" },
        { q: "What if it rains?", a: "[[ANSWER, e.g. we reschedule at no cost]]" },
        { q: "Can you pick me up at my hotel?", a: "[[ANSWER]]" },
        { q: "What's the minimum age?", a: "[[ANSWER]]" },
        { q: "How do I pay?", a: "[[ANSWER]]" },
      ],
    },
    final: {
      title: "Ready to climb?",
      sub: "Tell us the date and how many of you are coming. We'll reply with the plan and the price.",
      cta: "MESSAGE US ON WHATSAPP",
    },
    footer: "CrashPath · Bucaramanga, Colombia · Climbing gym & guided rock climbing",
  },
};

/** Textos con datos por llenar ([[ ]]) en un idioma. */
export function pendientes(lang) {
  const out = [];
  const recorrer = (v) => {
    if (typeof v === "string") {
      if (v.includes("[[")) out.push(v);
    } else if (v && typeof v === "object") Object.values(v).forEach(recorrer);
  };
  recorrer(GUIADAS[lang]);
  return out;
}
