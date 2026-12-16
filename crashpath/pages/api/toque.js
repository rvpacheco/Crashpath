// Endpoint público de medición: suma 1 al contador de un botón o de una vista.
// Lo llama lib/medir.js con sendBeacon. Ver lib/toques.js.
import dbConnect from "../../lib/mongodb";
import Toque from "../../models/Toque";
import { validarToque, registrarToque } from "../../lib/toques";

export const config = { api: { bodyParser: { sizeLimit: "1kb" } } };

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).end();
  }

  const t = validarToque(req.body);
  // Respuesta vacía también si no es válido: no le da pistas a quien prueba.
  if (!t.ok) return res.status(204).end();

  // Solo cuenta el sitio de producción. En local el .env apunta a la base de
  // producción y los deploys de vista previa los abrimos nosotros: contarlos
  // ensuciaría los números reales.
  if (process.env.VERCEL_ENV !== "production") {
    if (process.env.NODE_ENV !== "production") console.log("toque (no se guarda fuera de producción):", t);
    return res.status(204).end();
  }

  try {
    await dbConnect();
    await registrarToque(Toque, t);
  } catch (e) {
    // Medir nunca debe romper nada visible.
    console.error("toque:", e?.message || e);
  }
  return res.status(204).end();
}
