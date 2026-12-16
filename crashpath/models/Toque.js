import mongoose, { Schema } from "mongoose";

/**
 * Contador anónimo de toques del sitio público: un documento por día, página,
 * idioma y botón, con cuántas veces se tocó. Ver lib/toques.js.
 *
 * No guarda quién tocó (ni IP, ni cookie): es un conteo, no un rastreo.
 */
const ToqueSchema = new Schema(
  {
    dia: { type: String, required: true }, // "YYYY-MM-DD" en Bogotá
    pagina: { type: String, required: true },
    idioma: { type: String, required: true },
    boton: { type: String, required: true },
    n: { type: Number, default: 0 },
  },
  { versionKey: false }
);

ToqueSchema.index({ dia: 1, pagina: 1, idioma: 1, boton: 1 }, { unique: true });

export default mongoose.models.Toque || mongoose.model("Toque", ToqueSchema);
