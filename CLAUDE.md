# CLAUDE.md — Crashpath

Gimnasio de escalada en Bucaramanga (Colombia). Sitio público + panel de administración +
servidor MCP para el dueño (Rodolfo). Todo en español: código, comentarios, commits y
respuestas.

Lo que no cambia va aquí. El estado de la sesión (pendientes, decisiones abiertas, qué está
sin verificar) va en `PROGRESO.md`; léelo al empezar.

## Antes de tocar nada

- **`.env` apunta a la base de PRODUCCIÓN.** No hay base de desarrollo: en local, solo
  lectura. Cualquier script que escriba lleva modo de prueba por defecto y `--apply` para
  escribir (ver `scripts/` y los `npm run *:apply`).
- Trabajar en la rama `taller`. Pasar a `main` con merge `--no-ff` y mensaje
  "Merge taller: ...". Commit o push solo cuando Rodolfo lo pida.
- Tests: `cd crashpath && npx vitest run`. Tienen que pasar todos antes de dar algo por hecho.

## Stack

- Next.js 14 (Pages Router), React 18, JavaScript (no TypeScript, salvo `lib/waiver`).
- MongoDB con Mongoose (`lib/mongodb.js`, modelos en `models/`).
- NextAuth con Google (`pages/api/auth/[...nextauth].js`).
- Estilos: styled-components en el landing y el panel; algo de MUI/rsuite en el admin.
- Deploy en Vercel, proyecto `crashpath`, Root Directory `crashpath`, rama de producción
  `main`. Dominio `https://www.crashpath.lat` (siempre con `www`).
- Vitest 4 para tests, con modelos simulados (no tocan la base).

## Mapa

El proyecto vive en `crashpath/` (el repo tiene un nivel más arriba).

| Qué | Dónde |
|---|---|
| Landing (diseño, uno solo para ES y EN) | `components/Landing.js`, usado por `pages/index.js` y `pages/en.js` |
| Textos del landing, ES y EN lado a lado | `lib/landingCopy.js` (un test exige que las claves coincidan) |
| SEO, `og:locale`, JSON-LD | `components/Seo.js`, `components/LocalBusinessJsonLd.js`; `<html lang>` en `_document.js` |
| Registro de visita público + waiver | `pages/reservas.js`, `pages/api/visits/*`, `pages/api/waiver/*`, `lib/waiver/` |
| Panel admin (un archivo grande) | `pages/admin.js` |
| Endpoints del panel | `pages/api/admin/**` |
| **Lógica de negocio compartida** | `lib/operaciones.js` |
| Precios | `lib/precios.js` |
| Vigencia (quién está al día) | `lib/vigencia.js` |
| Cortesía (invitado con el pase del socio) | `lib/cortesia.js` |
| Ingresos / caja | `lib/ingresos.js` (lee `monto` del AuditLog) |
| Historial de todo lo que cambia | `lib/audit.js` → `models/AuditLog.js` |
| Roles y permisos | `lib/roles.js`, `lib/permisos.js`, `lib/authz.js` |
| Recorte de datos sensibles | `lib/redact.js` |
| MCP (herramientas para Claude) | `pages/api/mcp.js`, `lib/mcpHerramientas.js`, OAuth en `lib/mcpAuth.js` y `pages/api/oauth/*` |

## Reglas de la arquitectura

- **La lógica de negocio va en `lib/operaciones.js`, no en los endpoints.** Check-in, renovar
  mensualidad, ajustar/corregir/descontar créditos, cancelar visita y usar cortesía los
  comparten el panel y el MCP. Un endpoint solo autentica, llama y responde.
- **Todo endpoint de `/api/admin` empieza con `requireAuth(req, res, PERMISOS.X)`.** El rol se
  resuelve en cada request (no del JWT), así que revocar es inmediato. Si una acción nueva
  necesita permiso, se agrega en `lib/permisos.js`: el panel esconde los mismos botones que
  el servidor bloquea.
- **Admins** están en código (`lib/roles.js`) a propósito: es la red si Mongo falla.
  Los voluntarios (staff) van en la base (`StaffGrant`, `StaffPermanente`) y vencen solos.
- **Todo lo que cambia datos de un socio deja un `logAudit`**, con antes/después en `meta`.
  Lo que es plata lleva `monto` (0 si no se cobró; ausente solo en eventos viejos, que
  `lib/ingresos.js` estima). Las acciones por MCP llevan `meta.origen: "mcp"`.
- **Nunca saldo negativo de créditos.** Las operaciones de créditos son atómicas cuando hay
  concurrencia posible (`findOneAndUpdate` con condición `credits: { $gte: n }`).
- **Datos sensibles** (documento, teléfono, EPS, médicos, firma) solo con
  `PERMISOS.VER_SENSIBLE`; las respuestas pasan por `recortarUsuario` / `opcionesRecorte`.
- Herramientas del MCP que cambian datos devuelven vista previa sin `confirmar` y solo
  escriben con `confirmar=true`.

## Modelo de negocio (lo que el código asume)

- Modalidades (`user.accessType`): `"ticketera"` (créditos con vigencia de 60 días) o
  `"mensualidad"` (`mensualidad.endDate`). El valor en código es `ticketera`, sin "i".
- Sumar créditos a alguien en mensualidad lo pasa a tiquetera (`ajustarCreditos`).
- Vigente: mensualidad con `endDate >= hoy`; tiquetera con `credits > 0` y
  `tiquetera.endDate >= hoy`.
- Comprar tiquetera o mensualidad renueva la cortesía (vuelve a 1, no se acumula).
- Pase de día: entra sin gastar créditos y cobra `precioDia` (con o sin zapatos).
- Fechas y "hoy" en zona horaria `America/Bogota`.
- Precios en pesos colombianos; en inglés se escriben con "COP".

## Landing y SEO

- Un solo diseño con prop de idioma. Nunca duplicar páginas por idioma.
- Toda página pública nueva: agregarla a `public/sitemap.xml` con su `hreflang`, y usar
  `Seo.js`.
- WhatsApp del gym: `https://wa.me/573208608016`.
- Página de guiadas: `components/Guiadas.js` + `lib/guiadasCopy.js`, rutas `/guiadas` y
  `/en/guided-climbing`. Los datos por llenar van entre `[[ ]]` y se ven resaltados; con
  `publicada: false` lleva `noindex`, no está en el sitemap y el landing no la enlaza.
- **Medición de toques** (`lib/toques.js`): anónima, contadores por día en `models/Toque.js`.
  Para medir un botón: `data-toque="nombre"` y agregar el nombre a `BOTONES` (un test lo
  exige). Una página nueva se agrega a `PAGINAS`. Las vistas se cuentan solas (`_app.js`).
  Solo se guarda con `VERCEL_ENV=production`; en local se loguea. Se lee con la herramienta
  MCP `toques_del_sitio`.

## Trampas

- El conector MCP tiene que ser `https://www.crashpath.lat/api/mcp`, con `www`: el redirect
  desde `crashpath.lat` borra el header `Authorization`.
- Un push a `main` no siempre dispara el deploy. Verificar el contenido en vivo; si no está:
  `vercel deploy --prod --yes` desde la raíz del repo, en `main`.
- `vercel link` crea `.env.local`, que pisa a `.env`.
- Vitest no entiende JSX en `.js`: por eso `vitest.config.mjs` compila `pages/` y
  `components/` con un plugin. Un test de página que falla por "invalid JS syntax" es eso.
- Con el dev server corriendo, `npm run build` pelea por `.next`.
- Claude in Chrome deja la pestaña "hidden": no sirve para medir rendimiento ni scroll.
- No mostrar en el admin que una acción vino del MCP: Rodolfo no quiere que el staff lo sepa.
