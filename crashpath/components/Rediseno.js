// Piezas comunes de las páginas del rediseño (/estilo y /estilo-guiadas).
// El CSS común vive en lib/estiloRediseno.js; aquí lo que lleva JSX.
import { useEffect, useRef, useState } from "react";
import { WA } from "../lib/estiloRediseno";

// <picture> con versión de celular (`-m`, ~800 px) y de escritorio (1600 px), en WebP.
// `prioridad`: la foto de portada, que se ve al abrir, carga primero.
export function Foto({ dir, n, alt = "", className, prioridad = false }) {
  return (
    <picture className={className}>
      <source media="(max-width: 700px)" srcSet={`${dir}/${n}-m.webp`} />
      <img
        src={`${dir}/${n}.webp`}
        alt={alt}
        loading={prioridad ? "eager" : "lazy"}
        // React 18 no conoce fetchPriority: va en minúscula como atributo.
        fetchpriority={prioridad ? "high" : undefined}
        decoding="async"
      />
    </picture>
  );
}

// **negrita** y [[dato por llenar]] resaltado.
export function rich(t) {
  return t.split(/(\*\*[^*]+\*\*|\[\[[^\]]+\]\])/g).map((p, i) => {
    if (p.startsWith("**")) return <b key={i}>{p.slice(2, -2)}</b>;
    if (p.startsWith("[[")) return <mark key={i}>{p.slice(2, -2)}</mark>;
    return p;
  });
}

export const waUrl = (msg) => (msg ? `${WA}?text=${encodeURIComponent(msg)}` : WA);

export function BotonWA({ msg, texto, clase = "" }) {
  return (
    <a className={`btn ${clase}`} href={waUrl(msg)} target="_blank" rel="noopener noreferrer">
      {texto} <span className="fl" aria-hidden="true">→</span>
    </a>
  );
}

// Barra de arriba: logo, secciones, idioma y WhatsApp.
export function Barra({ logoHref, nav, idioma, wa, navLabel }) {
  return (
    <header className="bar">
      <a className="logo" href={logoHref}>
        {/* La salamandra (el ícono de la pestaña). El nombre va al lado, así que el alt va vacío. */}
        <img src="/rediseno/logo-salamandra.png" alt="" width="36" height="36" />
        Crashpath
      </a>
      <div className="bar-der">
        <nav className="nav" aria-label={navLabel}>
          {nav.map(([h, t]) => (
            <a key={h} href={h}>
              {t}
            </a>
          ))}
        </nav>
        <a className="idioma" href={idioma.href} hrefLang={idioma.hrefLang} title={idioma.title}>
          {idioma.label}
        </a>
        <BotonWA clase="bar-cta" msg={wa.msg} texto="WhatsApp" />
      </div>
    </header>
  );
}

// Arriba del pie: el nombre grande con la salamandra al final, dentro de la misma
// línea. Es la versión de líneas con círculo del manual de marca
// (BRANDING_CRASHPATH.pdf, pág. 4), pasada al crema de las letras; su tamaño sale
// del tamaño de la letra, así que crece y se achica con el nombre.
export function PieMarca() {
  return (
    <div className="pie-marca">
      <p className="gran">
        Crashpath
        <img src="/rediseno/logo-salamandra-crema.png" alt="" width="330" height="330" loading="lazy" />
      </p>
    </div>
  );
}

// Mapa chico en el pie. Va por coordenadas (las de components/LocalBusinessJsonLd.js)
// y no por nombre, porque la búsqueda por nombre abre la ficha de Google, que tapa
// un mapa de este tamaño. "Cómo llegar" sí va por nombre: Google lo tiene como
// "Crash Path", así la ruta llega a la ficha del gym. En gris oscuro, para que
// combine con el pie; toma color al pasar el mouse.
const GEO = "7.122489,-73.119104";
const LUGAR = encodeURIComponent("Crash Path, Carrera 25 #33A-24, Bucaramanga");
export function MapaPie({ en }) {
  return (
    <div className="pie-mapa">
      <iframe
        src={`https://maps.google.com/maps?q=${GEO}&z=16&hl=${en ? "en" : "es"}&output=embed`}
        title={en ? "Map of Crashpath in Bucaramanga" : "Mapa de Crashpath en Bucaramanga"}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <a href={`https://www.google.com/maps/dir/?api=1&destination=${LUGAR}`} target="_blank" rel="noopener noreferrer">
        {en ? "GET DIRECTIONS" : "CÓMO LLEGAR"} →
      </a>
    </div>
  );
}

// Barra fija de WhatsApp (solo celular). Aparece cuando la portada, que ya tiene
// el mismo botón, sale de la pantalla. Devuelve [ref para la portada, barra].
export function useBarraFija({ msg, texto }) {
  const ref = useRef(null);
  const [portadaVisible, setPortadaVisible] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(([e]) => setPortadaVisible(e.isIntersecting), { threshold: 0.15 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  const barra = (
    <div className={`fijo${portadaVisible ? " oculto" : ""}`} aria-hidden={portadaVisible}>
      <BotonWA msg={msg} texto={texto} />
    </div>
  );
  return [ref, barra];
}
