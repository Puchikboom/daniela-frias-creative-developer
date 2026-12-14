# QA final — Portafolio comercial + integración Tally (2026-12-14)

**Rama:** `feature/services-commercial`
**Entorno de revisión:** servidor local Astro en `http://127.0.0.1:4321` (activo)
**Formularios live:** ES `OQAZVk` · EN `GerV7O`
**Plan:** Tally Free (USD 0) · **MCP oficial** `https://api.tally.so/mcp` (OAuth)

---

## 1. Resumen de resultados

| # | Comprobación | Resultado |
|---|---|---|
| 1 | Notificaciones por correo configuradas (ambos formularios) | ✅ PASS |
| 2 | Recepción efectiva en Gmail | ⏳ PENDIENTE (requiere tu sesión de Gmail) |
| 3 | Revisión visual en escritorio y móvil | ✅ PASS |
| 4 | Captura de parámetros UTM desde las landing pages | ✅ PASS |
| 5 | Sin credenciales ni tokens en archivos versionados | ✅ PASS |
| 6 | QA del portafolio comercial (rutas, embed, CTAs) | ✅ PASS |
| 7 | Checkpoint de implementación | ✅ PASS (commit en la rama) |

---

## 2. Notificaciones por correo — ✅ PASS

`list_blocks` (ledger) de ambos formularios:

```
## Form settings
- hasSelfEmailNotifications: true
```

- Destinatario configurado vía `update_settings` → `selfEmail.to = briefcase.df@gmail.com`
  (sin `upgradeTrigger`, es decir, dentro del plan Free).
- **Limitación de la herramienta:** el MCP no expone una lectura del campo
  destinatario; solo `hasSelfEmailNotifications`. La verificación efectiva del
  buzón es el punto 2 (Gmail).

## 3. Recepción efectiva en Gmail — ⏳ PENDIENTE de tu intervención

El navegador de automatización **no tiene sesión de Google** (Gmail redirige a la
página de marketing con «Sign in»), por lo que no puedo leer el buzón.

**Cómo verificar (1 minuto):**
1. Abre `briefcase.df@gmail.com`.
2. Busca dos correos de Tally con fecha **2026-12-14** (asunto del tipo
   *New submission…* / *Nueva respuesta…*), uno por cada envío de prueba:
   - ES — `Dqg9GLl` · «Prueba QA ES» · servicio *Desarrollo web*.
   - EN — `aO7XLNb` · «QA Test EN» · servicio *Web Development*.
3. Si no aparecen, revisa **Spam / Promociones** (Tally envía desde su dominio).

> Si prefieres, puedo intentarlo de nuevo si inicias sesión de Google en el
> navegador de automatización.

## 4. Revisión visual (escritorio + móvil) — ✅ PASS

Capturas en `docs/qa/tally/`:

| Archivo | Vista |
|---|---|
| `es-desktop.png` / `es-mobile.png` | Formulario ES aislado (1440×900 / 390×844) |
| `en-desktop.png` / `en-mobile.png` | Formulario EN aislado |
| `es-embed-desktop.png` / `es-embed-mobile.png` | Embed dentro de `/es/servicios/` |
| `en-embed-desktop.png` / `en-embed-mobile.png` | Embed dentro de `/en/services/` |

Comprobado: paleta del portafolio (paper `#efece5`, ink `#201a21`, acento
`#ab4d6f`, botón ink/cream), tipografía **DM Sans**, campos y placeholders en el
idioma correcto, marcadores de obligatorio, y disposición correcta en móvil.
El embed se integra sin costura (fondo transparente, título oculto).

### Defecto encontrado y corregido
En la primera revisión, la frase introductoria aparecía **duplicada** (una vez
desde la sección Astro y otra desde un bloque de texto de Tally). Se eliminó el
bloque de texto redundante en ambos formularios y se republicaron
(`blocksCount` 27 → 26). Verificado en las capturas nuevas.

## 5. Captura de parámetros UTM desde las landing pages — ✅ PASS

Las 12 landings de campaña (6 ES + 6 EN) enlazan a la sección de presupuesto con
`?ref=<campaña>#quote`, p. ej. `href="/es/servicios/?ref=wordpress-repair#quote"`.

Al cargar la página con parámetros, el script oficial de Tally reescribe el `src`
del iframe añadiendo `originPage` + los UTM/`ref`. Evidencia real capturada:

```
ES: https://tally.so/embed/OQAZVk?...&originPage=%2Fes%2Fservicios%2F
    &ref=wordpress-repair&utm_source=newsletter&utm_medium=email&utm_campaign=lanzamiento-2027
EN: https://tally.so/embed/GerV7O?...&originPage=%2Fen%2Fservices%2F
    &ref=wordpress-repair&utm_source=newsletter&utm_medium=email&utm_campaign=launch-2027
```

Y los campos ocultos se rellenan solos: los envíos de prueba llegaron con
`ref=test`, `utm_source=qa`, `utm_medium=automated` (ver §7).

## 6. Sin credenciales ni tokens versionados — ✅ PASS

- `git grep` sobre los 186 archivos versionados, patrones: `tly-`, `Bearer `,
  `api_key`, `client_secret`, `access_token`, `refresh_token`, `oc_sk_`,
  `password`/`secret`:
  - Único hallazgo: `labs/forma-studio/tests/wordpress-integration.sh` →
    `--admin_password='test-only-password-do-not-reuse'` con `admin@example.test`.
    Es un **placeholder de laboratorio** para un WordPress local de pruebas, no
    una credencial real. Sin acción.
- `labs/pulse-studio/.env.demo` → solo `VITE_DEMO_MODE=true`.
- `opencode.json` versionado **no contiene secretos** (solo la URL del MCP).
- Las credenciales OAuth de Tally se guardan **fuera del repo** (almacén de
  OpenCode); `auth.json` **no** está versionado.
- `.gitignore` cubre `node_modules/`, `dist/`, `.astro/`, `.env`, `.env.*`,
  `.DS_Store`.
- Historial (`git log -S "tly-"`, `-S "oc_sk_"`): sin coincidencias.

## 7. QA del portafolio comercial — ✅ PASS

| Comprobación | Resultado |
|---|---|
| 14 rutas comerciales (servicios + 6 campañas × 2 idiomas) → HTTP 200 | ✅ |
| `/es/servicios/` y `/en/services/` montan el embed (`data-tally-src=`) | ✅ (1) |
| El formulario de respaldo `#quote-form` no se renderiza | ✅ (0) |
| Envío ES recibido y completo (`Dqg9GLl`) | ✅ |
| Envío EN recibido y completo (`aO7XLNb`) | ✅ |
| Campos ocultos de procedencia en los envíos | ✅ |
| `src/data/tally.js` con IDs reales + URLs | ✅ |
| Build de Astro sin errores (57 páginas) | ✅ |

## 8. Pendiente / fuera de alcance de esta sesión

- **Google Sheets:** lo conectarás tú desde Tally (formulario → Integrations →
  Google Sheets → hoja `Clientes 2027`). El MCP no lo soporta.
- **Gmail:** verificación del buzón (§3).
- **Pro (no usado):** quitar branding, CSS personalizado, customización avanzada,
  traducción automática.

## 9. Checkpoint

Commit en `feature/services-commercial` con los cambios de QA (informe +
capturas) además del commit previo `90b3dbe` de la integración. El servidor local
`astro dev` queda activo en `http://127.0.0.1:4321` para tu revisión.
