import { describe, it, expect, vi } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { validarToque, registrarToque, resumirToques, BOTONES, PAGINAS, diaBogota } from "../lib/toques.js";

describe("validarToque", () => {
  it("acepta un botón y una página conocidos; el idioma lo pone la página", () => {
    expect(validarToque({ boton: "whatsapp_hero", pagina: "/en", idioma: "es" })).toEqual({
      ok: true,
      boton: "whatsapp_hero",
      pagina: "/en",
      idioma: "en",
    });
  });

  it("acepta el texto JSON que manda sendBeacon", () => {
    expect(validarToque(JSON.stringify({ boton: "vista", pagina: "/guiadas" })).ok).toBe(true);
  });

  it("ignora barra final, query y hash", () => {
    expect(validarToque({ boton: "vista", pagina: "/reservas/?utm=x" }).pagina).toBe("/reservas");
    expect(validarToque({ boton: "vista", pagina: "/#precios" }).pagina).toBe("/");
  });

  it("rechaza botones y páginas fuera de la lista, y basura", () => {
    expect(validarToque({ boton: "inventado", pagina: "/" }).ok).toBe(false);
    expect(validarToque({ boton: "vista", pagina: "/admin" }).ok).toBe(false);
    expect(validarToque({ boton: "vista", pagina: "/toString" }).ok).toBe(false);
    expect(validarToque({ boton: "constructor", pagina: "/" }).ok).toBe(false);
    expect(validarToque("{no es json").ok).toBe(false);
    expect(validarToque(null).ok).toBe(false);
    expect(validarToque({ boton: ["vista"], pagina: "/" }).ok).toBe(false);
  });
});

describe("registrarToque", () => {
  it("suma 1 al contador del día en Bogotá, con upsert", async () => {
    const Toque = { updateOne: vi.fn(async () => {}) };
    // 2 de diciembre 03:00 UTC = 1 de diciembre 22:00 en Bogotá
    await registrarToque(Toque, { boton: "vista", pagina: "/", idioma: "es" }, new Date("2026-12-02T03:00:00Z"));
    expect(Toque.updateOne).toHaveBeenCalledWith(
      { dia: "2026-12-01", pagina: "/", idioma: "es", boton: "vista" },
      { $inc: { n: 1 } },
      { upsert: true }
    );
  });
});

describe("resumirToques", () => {
  it("separa vistas de toques y calcula toques por cada 100 vistas", () => {
    const r = resumirToques([
      { dia: "2026-12-01", pagina: "/", idioma: "es", boton: "vista", n: 200 },
      { dia: "2026-12-01", pagina: "/", idioma: "es", boton: "registrar_hero", n: 10 },
      { dia: "2026-12-02", pagina: "/", idioma: "es", boton: "whatsapp_hero", n: 5 },
      { dia: "2026-12-02", pagina: "/en", idioma: "en", boton: "vista", n: 40 },
      { dia: "2026-12-02", pagina: "/en", idioma: "en", boton: "whatsapp_hero", n: 2 },
      { dia: "2026-12-02", pagina: "/", idioma: "es", boton: "basura", n: 999 },
    ]);
    expect(r.totalToques).toBe(17);
    expect(Object.keys(r.porBoton)).toEqual(["registrar_hero", "whatsapp_hero"]);
    expect(r.porBoton.whatsapp_hero).toBe(7);
    expect(r.porPagina["/"]).toMatchObject({ vistas: 200, toques: 15, toquesPorCadaCienVistas: 7.5 });
    expect(r.porPagina["/en"].toquesPorCadaCienVistas).toBe(5);
    expect(r.porDia).toEqual({ "2026-12-01": { vistas: 200, toques: 10 }, "2026-12-02": { vistas: 40, toques: 7 } });
  });

  it("sin vistas la tasa es null, no infinito", () => {
    const r = resumirToques([{ dia: "2026-12-01", pagina: "/", idioma: "es", boton: "whatsapp_hero", n: 1 }]);
    expect(r.porPagina["/"].toquesPorCadaCienVistas).toBeNull();
  });
});

describe("los botones del código están en la lista", () => {
  const archivos = (dir) =>
    readdirSync(dir).flatMap((f) => {
      const p = join(dir, f);
      return statSync(p).isDirectory() ? archivos(p) : /\.(js|jsx)$/.test(f) ? [p] : [];
    });
  const raiz = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
  const usados = [join(raiz, "components"), join(raiz, "pages")]
    .flatMap(archivos)
    .flatMap((p) => [...readFileSync(p, "utf8").matchAll(/data-toque="([^"]+)"/g)].map((m) => m[1]));

  it("cada data-toque existe en BOTONES (si no, el endpoint lo descarta en silencio)", () => {
    expect(usados.length).toBeGreaterThan(10);
    expect(usados.filter((b) => !BOTONES.includes(b))).toEqual([]);
  });

  it("los botones clave del landing y de guiadas se miden", () => {
    for (const b of ["registrar_hero", "whatsapp_hero", "whatsapp_guiadas", "whatsapp_reservas"]) {
      expect(usados).toContain(b);
    }
  });

  it("las páginas públicas existen", () => {
    expect(Object.keys(PAGINAS)).toEqual(["/", "/en", "/reservas", "/guiadas", "/en/guided-climbing"]);
  });
});

it("diaBogota usa la zona horaria de Bogotá", () => {
  expect(diaBogota(new Date("2026-01-01T04:59:00Z"))).toBe("2025-12-31");
});
