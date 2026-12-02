/**
 * Crea a Cesar Orjuela con datos de relleno y le hace el check-in de hoy con
 * pase de día SIN zapatos ($20.000), igual que lo haría el mostrador:
 * usuario `daypass`, sin modalidad, waiver pendiente, visita con esPaseDia,
 * y los dos registros de auditoría (USER_CREATE y CHECKIN) para que el cobro
 * aparezca en el dashboard de ingresos.
 *
 * Los datos reales (email, celular, documento…) se le ponen después desde el
 * panel o con editar_usuario; el email @crashpath.local es el mismo placeholder
 * que usa el alta de walk-ins.
 *
 * Uso (desde crashpath/, con MONGODB_URI en .env.local):
 *
 *   npm run crear-cesar          # ver qué haría, sin escribir nada
 *   npm run crear-cesar:apply    # aplicar
 *
 * Correrlo dos veces es seguro: si ya existe y ya entró hoy, no hace nada.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mongoose from "mongoose";
import User from "../models/User.js";
import AuditLog from "../models/AuditLog.js";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const APPLY = process.argv.includes("--apply");

const NOMBRE = "Cesar Orjuela";
const EMAIL = "cesar.orjuela@crashpath.local"; // placeholder: cambiar por el real
const MONTO = 20000; // pase de día sin zapatos (lib/precios.js: PRECIOS.DIA)
const ACTOR = { email: "script@crashpath.local", name: "Script (Echo)", rol: "admin" };

function cargarEnvLocal() {
  const file = path.join(ROOT, ".env.local");
  if (!fs.existsSync(file)) return;
  for (const linea of fs.readFileSync(file, "utf8").split("\n")) {
    const m = linea.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/i);
    if (!m) continue;
    const valor = m[2].replace(/^["']|["']$/g, "");
    if (!process.env[m[1]]) process.env[m[1]] = valor;
  }
}

const diaBogota = (d) => new Date(d).toLocaleDateString("en-CA", { timeZone: "America/Bogota" });

async function main() {
  cargarEnvLocal();
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("✗ Falta MONGODB_URI (`vercel env pull .env.local`).");
    process.exit(1);
  }
  await mongoose.connect(uri);

  try {
    const now = new Date();
    const hoy = diaBogota(now);

    let user = await User.findOne({ email: EMAIL });
    if (!user) {
      // Por si ya lo crearon a mano con otro correo: no duplicar.
      const parecidos = await User.find({ name: new RegExp("^cesar\\s+orjuela$", "i") }).select("name email");
      if (parecidos.length) {
        throw new Error(
          `Ya hay un socio con ese nombre (${parecidos.map((u) => `${u.name} <${u.email}>`).join(", ")}). No se crea otro.`
        );
      }
    }

    const yaEntroHoy = user?.visits?.some(
      (v) => v.status !== "cancelled" && diaBogota(v.date) === hoy
    );
    if (yaEntroHoy) {
      console.log(`Nada que hacer: ${user.name} ya tiene check-in hoy (${hoy}).`);
      return;
    }

    console.log(user ? `Existe: ${user.name} <${user.email}>` : `Se crea: ${NOMBRE} <${EMAIL}> · daypass · waiver pendiente`);
    console.log(`Check-in de hoy (${hoy}): pase de día SIN zapatos · $${MONTO.toLocaleString("es-CO")}`);

    if (!APPLY) {
      console.log("\n(en seco: no se escribió nada. Para aplicar: npm run crear-cesar:apply)");
      return;
    }

    if (!user) {
      user = await User.create({
        name: NOMBRE,
        email: EMAIL,
        accessType: null,
        userType: "daypass",
        waiverStatus: "pending",
      });
      await AuditLog.create({
        ts: now,
        action: "USER_CREATE",
        actorEmail: ACTOR.email,
        actorName: ACTOR.name,
        actorRol: ACTOR.rol,
        userId: user._id,
        userEmail: user.email,
        userName: user.name,
        summary: `Usuario creado: ${user.name} (pase de día)`,
        meta: { accessType: null, esMinor: false, monto: 0, origen: "script" },
      });
    }

    const visita = {
      date: now,
      status: "checked_in",
      createdBy: "admin",
      checkedInAt: now,
      esPaseDia: true,
      conZapatos: false,
      monto: MONTO,
      events: [
        {
          ts: now,
          action: "CHECKIN",
          actor: "admin",
          actorEmail: ACTOR.email,
          actorName: ACTOR.name,
          meta: { pase: "dia", zapatos: false, monto: MONTO },
        },
      ],
    };

    const actualizado = await User.findByIdAndUpdate(user._id, { $push: { visits: visita } }, { new: true }).lean();
    const ultima = actualizado.visits[actualizado.visits.length - 1];

    await AuditLog.create({
      ts: now,
      action: "CHECKIN",
      actorEmail: ACTOR.email,
      actorName: ACTOR.name,
      actorRol: ACTOR.rol,
      userId: user._id,
      userEmail: user.email,
      userName: user.name,
      summary: `Pase de día sin zapatos · $${MONTO.toLocaleString("es-CO")}`,
      meta: { visitId: String(ultima._id), pase: "dia", zapatos: false, monto: MONTO, origen: "script" },
    });

    console.log(`\n✓ Hecho. ${user.name} (${user._id}) con check-in de hoy, pase de día sin zapatos.`);
  } finally {
    await mongoose.disconnect();
  }
}

main().catch((e) => {
  console.error("✗", e.message);
  process.exit(1);
});
