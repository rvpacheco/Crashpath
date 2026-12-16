// Medición de toques en el sitio público: cuántas veces se toca cada botón
// importante (WhatsApp, Registrar visita) y cuántas veces se abre cada página,
// por página e idioma.
//
// Anónimo a propósito: no se guarda IP, ni cookie, ni quién tocó. Solo
// contadores por día (`models/Toque.js`), así que no hace falta banner de
// cookies y la colección no crece con el tráfico, solo con los días.
//
// Listas cerradas: el endpoint es público y cualquiera podría mandar basura.
// Con listas, lo peor que pasa es que inflen un contador que ya existe. Un
// test revisa que cada `data-toque` del código esté en BOTONES.
//
// Puro, salvo `registrarToque` (que recibe el modelo para poder probarlo).

/** Vista de página: se manda sola al abrir cada página medida. */
export const VISTA = "vista";

export const BOTONES = [
  VISTA,
  // Landing
  "registrar_hero",
  "whatsapp_hero",
  "registrar_gimnasio",
  "guiadas_tarjeta", // con la página de guiadas publicada
  "whatsapp_guiadas_tarjeta", // mientras no lo esté
  "registrar_dia",
  "registrar_tiquetera",
  "registrar_mensualidad",
  "registrar_nosotros",
  "whatsapp_nosotros",
  "whatsapp_footer",
  "instagram_footer",
  // /reservas
  "whatsapp_reservas",
  // Página de guiadas
  "whatsapp_guiadas",
  "whatsapp_guiadas_final",
];

/** Páginas que se miden (ruta → idioma). */
export const PAGINAS = {
  "/": "es",
  "/en": "en",
  "/reservas": "es",
  "/guiadas": "es",
  "/en/guided-climbing": "en",
};

const DIA_RE = /^\d{4}-\d{2}-\d{2}$/;

/** "YYYY-MM-DD" de hoy (o de `fecha`) en Bogotá. */
export function diaBogota(fecha = new Date()) {
  return new Date(fecha).toLocaleDateString("en-CA", { timeZone: "America/Bogota" });
}

/**
 * Valida lo que manda el navegador. Acepta objeto o el texto JSON que llega
 * con sendBeacon. Devuelve `{ ok: true, boton, pagina, idioma }` o
 * `{ ok: false }` sin explicar por qué (es un endpoint público).
 */
export function validarToque(entrada) {
  let b = entrada;
  if (typeof b === "string") {
    try {
      b = JSON.parse(b);
    } catch {
      return { ok: false };
    }
  }
  if (!b || typeof b !== "object") return { ok: false };

  const boton = typeof b.boton === "string" ? b.boton : "";
  // Quita barra final y query: "/en/" y "/reservas?x=1" cuentan como la página.
  const pagina = typeof b.pagina === "string" ? b.pagina.split(/[?#]/)[0].replace(/(.)\/+$/, "$1") : "";

  if (!BOTONES.includes(boton)) return { ok: false };
  if (!Object.prototype.hasOwnProperty.call(PAGINAS, pagina)) return { ok: false };

  // El idioma lo decide la página, no el navegador: no se puede falsear.
  return { ok: true, boton, pagina, idioma: PAGINAS[pagina] };
}

/** Suma 1 al contador del día. `Toque` es el modelo de Mongoose. */
export async function registrarToque(Toque, { boton, pagina, idioma }, ahora = new Date()) {
  await Toque.updateOne(
    { dia: diaBogota(ahora), pagina, idioma, boton },
    { $inc: { n: 1 } },
    { upsert: true }
  );
}

/**
 * Resume contadores (documentos de Toque) para leerlos: totales por botón, por
 * página y por día, y para cada página la tasa de toques por vista.
 */
export function resumirToques(docs) {
  const porBoton = {};
  const porPagina = {};
  const porDia = {};

  for (const d of docs) {
    if (!d || !BOTONES.includes(d.boton) || !DIA_RE.test(d.dia || "")) continue;
    const n = Number(d.n) || 0;

    if (d.boton !== VISTA) porBoton[d.boton] = (porBoton[d.boton] || 0) + n;

    const p = (porPagina[d.pagina] ||= { idioma: d.idioma, vistas: 0, toques: 0, botones: {} });
    if (d.boton === VISTA) {
      p.vistas += n;
    } else {
      p.toques += n;
      p.botones[d.boton] = (p.botones[d.boton] || 0) + n;
    }

    const dia = (porDia[d.dia] ||= { vistas: 0, toques: 0 });
    if (d.boton === VISTA) dia.vistas += n;
    else dia.toques += n;
  }

  for (const p of Object.values(porPagina)) {
    // Porcentaje de vistas que terminaron en un toque (aprox.: una persona puede tocar dos botones).
    p.toquesPorCadaCienVistas = p.vistas ? Math.round((p.toques / p.vistas) * 1000) / 10 : null;
  }

  const ordenado = (obj) => Object.fromEntries(Object.entries(obj).sort((a, b) => b[1] - a[1]));
  return {
    totalToques: Object.values(porBoton).reduce((a, b) => a + b, 0),
    porBoton: ordenado(porBoton),
    porPagina,
    porDia: Object.fromEntries(Object.entries(porDia).sort(([a], [b]) => a.localeCompare(b))),
  };
}
