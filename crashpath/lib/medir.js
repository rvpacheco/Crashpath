// Lado del navegador de la medición de toques (ver lib/toques.js).
//
// Para medir un botón basta con ponerle `data-toque="nombre"` (el nombre tiene
// que estar en BOTONES). Un solo listener en _app.js atrapa todos los clics.
// Las vistas de página se mandan solas en cada cambio de ruta.

import { PAGINAS, VISTA } from "./toques";

function enviar(boton, pagina) {
  if (typeof window === "undefined") return;
  if (!Object.prototype.hasOwnProperty.call(PAGINAS, pagina)) return;
  const cuerpo = JSON.stringify({ boton, pagina });
  try {
    // sendBeacon sobrevive a que la página se vaya (el toque abre WhatsApp o navega).
    if (navigator.sendBeacon && navigator.sendBeacon("/api/toque", cuerpo)) return;
    fetch("/api/toque", { method: "POST", body: cuerpo, keepalive: true, headers: { "Content-Type": "text/plain" } }).catch(() => {});
  } catch {
    /* medir nunca rompe la página */
  }
}

const rutaActual = () => window.location.pathname.replace(/(.)\/+$/, "$1");

export function medirVista(ruta) {
  enviar(VISTA, (ruta || rutaActual()).split(/[?#]/)[0].replace(/(.)\/+$/, "$1"));
}

/** Instala el listener de clics. Devuelve la función para quitarlo. */
export function escucharToques() {
  const alClic = (e) => {
    const el = e.target?.closest?.("[data-toque]");
    if (el) enviar(el.getAttribute("data-toque"), rutaActual());
  };
  // Captura: se registra antes de que el enlace navegue.
  document.addEventListener("click", alClic, true);
  return () => document.removeEventListener("click", alClic, true);
}
