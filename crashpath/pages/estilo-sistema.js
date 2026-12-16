// Ficha del sistema visual del rediseño: colores, fuentes y reglas. Estaba al
// final de /estilo; se movió aquí (16/12/2026) para que /estilo se vea como el
// home de verdad. No es pública: noindex y fuera del sitemap.
import Head from "next/head";
import Seo from "../components/Seo";
import { CSS_BASE } from "../lib/estiloRediseno";

export const SISTEMA = {
  colores: [
    { n: "Papel", hex: "#F2EFE9", uso: "fondo general" },
    { n: "Blanco", hex: "#FFFFFF", uso: "barra, franjas" },
    { n: "Tinta", hex: "#141414", uso: "texto, líneas, secciones oscuras" },
    { n: "Gris piedra", hex: "#8A8A8A", uso: "líneas y detalles; para texto chico, #5E5A54" },
    { n: "Óxido", hex: "#D9481C", uso: "la marca; botones en #C23D14 y texto en #B5380F (contraste AA)" },
    { n: "Dorado", hex: "#D4A72C", uso: "solo sobre negro: night, tracklist" },
  ],
  fuentes: [
    { rol: "Logo", fam: "Grenze Gotisch", peso: 900, muestra: "Crashpath", nota: "la misma de los titulares" },
    { rol: "Titulares", fam: "Grenze Gotisch", peso: 900, muestra: "Night Session", nota: "grandes, pocas palabras" },
    { rol: "Gritos / tracklist", fam: "Anton", peso: 400, muestra: "SIDE A · GIMNASIO", nota: "MAYÚSCULAS" },
    { rol: "Datos / navegación", fam: "Space Mono", peso: 400, muestra: "MOONBOARD 25° Y 40° · 4–9 PM", nota: "MAYÚSCULAS espaciadas, 12 px mínimo" },
    { rol: "Texto", fam: "Archivo", peso: 400, muestra: "Llegas, te amarras los pies de gato y te pegas a la placa.", nota: "párrafos, 16 px o más" },
  ],
};

const claro = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return ((n >> 16) & 255) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114 > 150;
};

export default function EstiloSistema() {
  return (
    <div className="cp">
      <Seo title="Propuesta: sistema visual" path="/estilo-sistema" noindex />
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@400;600;700&family=Grenze+Gotisch:wght@900&family=Space+Mono:wght@400;700&display=swap"
        />
        <style>{CSS_BASE}</style>
      </Head>
      <div className="aviso">PROPUESTA DE REDISEÑO · SISTEMA VISUAL</div>
      <section className="sec sis">
        <div className="in">
          <div className="cab">
            <h2>Sistema</h2>
            <p>Lo que queda fijo para todo el sitio.</p>
          </div>
          <div className="sw">
            {SISTEMA.colores.map((c) => (
              <div key={c.hex} style={{ background: c.hex, color: claro(c.hex) ? "#111" : "#fff" }}>
                <b>{c.n}</b>
                {c.hex}
                <br />
                {c.uso}
              </div>
            ))}
          </div>
          <div className="tipos">
            {SISTEMA.fuentes.map((f) => (
              <div className="tipo" key={f.rol}>
                <small>
                  {f.rol.toUpperCase()}
                  <br />
                  {f.fam} · {f.nota}
                </small>
                <span style={{ fontFamily: `'${f.fam}'`, fontWeight: f.peso }}>{f.muestra}</span>
              </div>
            ))}
          </div>
          <ul className="reglas">
            <li>
              <b>BASE MELLOW</b>
              Papel y tinta, líneas de 1px, barra blanca arriba. Lo oscuro se reserva para precios, Night Session y el pie.
            </li>
            <li>
              <b>UN SOLO BOTÓN</b>
              Lo que se toca es óxido. Negro o con borde solo para la acción secundaria. WhatsApp siempre a mano: en la
              barra y, en celular, fijo abajo.
            </li>
            <li>
              <b>DORADO SOLO SOBRE NEGRO</b>
              Nunca sobre papel: ahí se ve sucio. Es el color de la noche.
            </li>
            <li>
              <b>GÓTICA CON MEDIDA</b>
              Logo y titulares de sección. Nunca en párrafos ni en botones.
            </li>
            <li>
              <b>LEGIBLE</b>
              Texto chico con contraste 4.5:1 o más. Mono a 12 px como mínimo; párrafos a 16 px.
            </li>
            <li>
              <b>FOTOS REALES</b>
              Nada de stock. Gente de Crashpath, ojo de pez, flash, noche. En WebP, con versión de celular.
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
