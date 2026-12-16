import { describe, it, expect, vi } from "vitest";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import React from "react";

vi.mock("next/head", () => ({
  default: ({ children }) => React.createElement("head", null, children),
}));

import { GUIADAS, pendientes } from "../lib/guiadasCopy.js";
import { whatsappUrl } from "../components/Guiadas.js";

const forma = (v) =>
  Array.isArray(v)
    ? v.map(forma)
    : v && typeof v === "object"
      ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, forma(v[k])]))
      : typeof v;

const render = async (ruta) => {
  const { default: Pagina } = await import(ruta);
  return renderToStaticMarkup(React.createElement(Pagina));
};

describe("textos de guiadas", () => {
  it("español e inglés tienen las mismas claves", () => {
    expect(forma(GUIADAS.en)).toEqual(forma(GUIADAS.es));
  });

  it("publicada solo si no queda ningún dato por llenar [[ ]]", () => {
    if (GUIADAS.publicada) {
      expect(pendientes("es")).toEqual([]);
      expect(pendientes("en")).toEqual([]);
    } else {
      // Mientras tanto, los marcadores tienen que estar (si no, ya se puede publicar).
      expect(pendientes("es").length).toBeGreaterThan(0);
    }
  });

  it("publicada => está en el sitemap; sin publicar => no", () => {
    const xml = readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");
    const esta = xml.includes("/guiadas") && xml.includes("/en/guided-climbing");
    expect(esta).toBe(GUIADAS.publicada);
  });
});

describe("páginas /guiadas y /en/guided-climbing", () => {
  it("/guiadas en español, con canonical, hreflang y WhatsApp con mensaje", async () => {
    const html = await render("../pages/guiadas.js");
    expect(html).toContain("Escala roca de verdad");
    expect(html).toContain('rel="canonical" href="https://www.crashpath.lat/guiadas"');
    expect(html).toContain('hrefLang="en" href="https://www.crashpath.lat/en/guided-climbing"');
    expect(html).toContain('data-toque="whatsapp_guiadas"');
    expect(html).toContain("wa.me/573208608016?text=Hola");
  });

  it("/en/guided-climbing en inglés, sin textos en español", async () => {
    const html = await render("../pages/en/guided-climbing.js");
    expect(html).toContain("Climb real rock near Bucaramanga");
    expect(html).toContain('property="og:locale" content="en_US"');
    expect(html).toContain("wa.me/573208608016?text=Hi");
    expect(html).not.toContain("Escala roca");
    expect(html).not.toContain("Qué incluye");
  });

  it("sin publicar lleva noindex y los datos que faltan se ven resaltados", async () => {
    const html = await render("../pages/guiadas.js");
    if (GUIADAS.publicada) {
      expect(html).not.toContain("noindex");
      expect(html).not.toContain("[[");
    } else {
      expect(html).toContain('name="robots" content="noindex, nofollow"');
      expect(html).toContain("<mark");
      expect(html).not.toContain("[["); // el marcador crudo no se ve; se pinta como <mark>
    }
  });

  it("el landing manda a la página solo si está publicada", async () => {
    const html = await render("../pages/index.js");
    if (GUIADAS.publicada) expect(html).toContain('href="/guiadas"');
    else {
      expect(html).not.toContain('href="/guiadas"');
      expect(html).toContain('data-toque="whatsapp_guiadas_tarjeta"');
    }
  });
});

it("el mensaje de WhatsApp va codificado en la URL", () => {
  expect(whatsappUrl("Hi! info & más")).toBe("https://wa.me/573208608016?text=Hi!%20info%20%26%20m%C3%A1s");
});
