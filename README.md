# Amazonía Explorer AI

Demo educativa de desarrollo full stack y CI/CD para descubrir Loreto, Perú, y preparar un viaje. No es una agencia ni un sistema de reservas.

Reglas del proyecto: [PRODUCT.md](./PRODUCT.md) (alcance) y [DESIGN.md](./DESIGN.md) (diseño).

> **Estado (01/12/2026): proyecto cerrado, sin desarrollo previsto.** El MVP está completo en código y funciona en local. No se publicó en producción, no se probó con una clave real de Gemini ni con un proyecto de Supabase en la nube.

**Para levantarlo:** [inicio rápido](#1-inicio-rápido-sin-configurar-nada) · [con cuentas](#2-con-cuentas-y-guardado-supabase-local) · [con IA](#3-con-el-planificador-de-ia) · [problemas frecuentes](#problemas-frecuentes)

## Funciones

| Ruta | Qué hace | Necesita |
|---|---|---|
| `/` | Portada, buscador y destinos destacados | — |
| `/explore`, `/destinations/[slug]` | Catálogo con búsqueda, filtros y fichas con fuente | — |
| `/weather` | Condiciones estimadas, 24 horas y 7 días | Internet (Open-Meteo) |
| `/planner` | Itinerario por días generado con IA y ajustable | `GEMINI_API_KEY` |
| `/login`, `/dashboard/*` | Cuenta, favoritos, itinerarios y perfil | Supabase |

Sin Gemini o Supabase, la parte pública funciona y la interfaz avisa de lo que no está habilitado.

## Tecnologías

Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, Supabase (Postgres y Auth), Gemini API, Open-Meteo y GitHub Actions.

## Cómo levantarlo

### Requisitos

| Herramienta | Para qué | Probado con |
|---|---|---|
| [Git](https://git-scm.com/) | Descargar el código | — |
| [Node.js](https://nodejs.org/) 22.6 o superior (incluye npm) | Ejecutar la app | 26 en local, 22 en CI |
| [Docker](https://docs.docker.com/get-started/get-docker/), encendido | Solo para cuentas (Supabase local) | 29 |

La CLI de Supabase no necesita instalación: se usa con `npx supabase@3.4.0`. Los ejemplos usan una terminal de Linux o macOS; en Windows, usa PowerShell y cambia `cp` por `copy` (no se probó en Windows).

### 1. Inicio rápido, sin configurar nada

```bash
git clone https://github.com/heytomate/amazonia-explorer-ai.git
cd amazonia-explorer-ai
npm ci
npm run dev
```

Abre **http://localhost:3000**. La primera carga de cada página tarda unos segundos en modo desarrollo. Para detenerlo, pulsa `Ctrl + C`.

Así funcionan la portada, el catálogo, las fichas y el clima (necesita internet). Cuentas y planificador aparecen como no habilitados.

### 2. Con cuentas y guardado (Supabase local)

Con Docker encendido, dentro de la carpeta del proyecto:

```bash
npx supabase@3.4.0 start
npx supabase@3.4.0 status -o env
cp .env.example .env.local
```

La primera vez descarga varias imágenes de Docker y puede tardar varios minutos. `start` crea las tablas, las reglas de seguridad y el catálogo a partir de `supabase/migrations`.

Abre `.env.local` y copia dos valores de la salida de `status`, sin comillas:

| En `.env.local` | Valor de `status -o env` |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | `API_URL` (normalmente `http://127.0.0.1:55321`) |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | `PUBLISHABLE_KEY` |

No copies la clave secreta ni `SERVICE_ROLE_KEY`. Luego reinicia la app (`Ctrl + C` y `npm run dev`).

Para probar, entra en *Ingresar → Crear cuenta* con un correo ficticio, como `alumno@example.test`, y una contraseña de 8 caracteres o más. En local no se pide confirmar el correo. Puedes ver las tablas en Supabase Studio: http://127.0.0.1:55323.

Al terminar:

```bash
npx supabase@3.4.0 stop    # apaga la base; los datos se conservan
```

> La CLI publica los puertos en todas las interfaces y usa credenciales de desarrollo conocidas. No lo dejes encendido en redes compartidas ni guardes datos reales.

### 3. Con el planificador de IA

1. Crea una clave en [Google AI Studio](https://aistudio.google.com/apikey).
2. Escríbela en `.env.local` como `GEMINI_API_KEY=...`. No la subas a GitHub ni la compartas.
3. Reinicia la app y abre http://localhost:3000/planner.

El planificador funciona sin cuenta. Guardar el itinerario requiere además el paso 2. **Esta integración nunca se probó con una clave real.** Si falla, revisa el modelo (`GEMINI_MODEL`), la cuota de tu cuenta y el mensaje en la terminal.

### Versión compilada (recomendada para presentar)

Carga más rápido que el modo desarrollo:

```bash
npm run build
npm start
```

Si cambias `.env.local`, vuelve a ejecutar `npm run build`.

### Problemas frecuentes

| Síntoma | Qué hacer |
|---|---|
| El puerto 3000 está ocupado | `npm run dev -- -p 3001` o `npm start -- -p 3001` |
| `supabase start` no conecta | Comprueba que Docker esté encendido (`docker ps`) |
| «Cuentas aún no habilitadas» | Revisa las dos variables de `.env.local` y reinicia; en versión compilada, vuelve a compilar |
| El clima muestra un error | Open-Meteo falla a veces; pulsa *Reintentar* y revisa tu conexión |
| El botón del planificador está desactivado | Falta `GEMINI_API_KEY` |
| Faltan tablas en una base local antigua | `npx supabase@3.4.0 db reset` la reconstruye y **borra sus datos** |
| Muchos intentos de ingreso fallan seguidos | Supabase local limita registros e ingresos a 30 cada 5 minutos |

## Variables de entorno

| Variable | Uso | Obligatoria para |
|---|---|---|
| `GEMINI_API_KEY` | Solo servidor | Planificador |
| `GEMINI_MODEL` | Opcional; por defecto `gemini-3.8-flash` | — |
| `NEXT_PUBLIC_SUPABASE_URL` | URL del proyecto | Cuentas |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Clave publicable | Cuentas |
| `NEXT_PUBLIC_SITE_URL` | Opcional; enlace de confirmación por correo | — |

Las variables `NEXT_PUBLIC_*` se fijan al compilar: si cambian, hay que volver a compilar. Nunca uses la clave secreta ni `service_role`.

## Verificación

```bash
npm run lint
npm run typecheck
npm test          # lógica: catálogo, clima, planificador, redirecciones y límites
npm run build
npx supabase@3.4.0 test db  # reglas de seguridad por filas (requiere Supabase local)
```

GitHub Actions ejecuta estas comprobaciones en cada pull request. Las pruebas de lógica usan el ejecutor de Node (`node:test`), no Vitest como proponía `PRODUCT.md`, para no añadir dependencias.

## Arquitectura

- `app/api/weather`: acepta solo destinos del catálogo, valida la respuesta de Open-Meteo y la guarda unos 10 minutos en memoria.
- `app/api/planner`: valida la solicitud, limita tamaño y frecuencia, llama a Gemini desde el servidor y valida el JSON antes de devolverlo. El texto generado se muestra como texto; no se ejecuta.
- `app/actions.ts`: cada operación privada comprueba la sesión en el servidor.
- `supabase/migrations`: tablas y políticas RLS. Cada cuenta accede solo a sus datos; el catálogo publicado es de solo lectura.
- `proxy.ts`: renueva la sesión y redirige las rutas privadas.
- `lib/destinations.ts` es la fuente del catálogo de la interfaz; la tabla `destinations` lo replica para relacionar favoritos. Al añadir un destino hay que crear también una migración.

## Publicar (no se hizo)

Pasos orientativos si alguien retoma el proyecto:

1. **Supabase:** crear el proyecto, aplicar las migraciones (`npx supabase@3.4.0 link` y `npx supabase@3.4.0 db push`). En *Authentication → URL Configuration*, definir la URL pública y permitir `https://<dominio>/auth/confirm`. Revisar la confirmación por correo y su servicio de envío.
2. **Gemini:** crear la clave en [Google AI Studio](https://aistudio.google.com/apikey).
3. **Vercel:** importar el repositorio, definir las variables y desplegar.
4. Probar en producción: explorar → clima → generar → ingresar → guardar.
5. En GitHub, marcar como obligatorios los checks `checks` y `database`.

## Limitaciones

- La integración con Gemini **no se ha probado con una clave real**; las pruebas usan respuestas simuladas.
- Las cuentas se probaron con Supabase local, **no con un proyecto en la nube**. No hay recuperación de contraseña.
- No hay URL de producción todavía.
- El límite de solicitudes del planificador y la caché del clima viven en memoria: en serverless no son globales. Para un servicio público haría falta un límite compartido y control de gasto.
- La API gratuita de Open-Meteo es solo para uso no comercial.
- Las coordenadas vienen de GeoNames y OpenStreetMap, sin verificación en campo. Pacaya Samiria e Isla de los Monos no tienen clima.
- Fundo Pedrito e Isla de los Monos no tienen fotografía. Conviene confirmar el lugar de la foto de Quistococha.
- Las fichas no confirman apertura, precios ni disponibilidad.
- Falta probar con lector de pantalla y auditar contraste y movimiento reducido.
- La generación no se muestra por partes: aparece cuando la respuesta está completa.

## Fuentes y licencias

- **Fichas:** cada destino enlaza su referencia (PROMPERÚ, SERNANP, MINCETUR y el centro de rescate).
- **Clima:** [Open-Meteo](https://open-meteo.com/), datos bajo CC BY 4.0.
- **Coordenadas:** [GeoNames](https://www.geonames.org/) y © colaboradores de [OpenStreetMap](https://www.openstreetmap.org/copyright).
- **Fotografías:** Wikimedia Commons; autor, licencia y enlace en [`lib/photos.ts`](./lib/photos.ts) y junto a cada imagen.

## Guion de la demo

1. **Problema:** la información para preparar un viaje a Loreto está dispersa.
2. **Recorrido:** explorar → detalle → clima → planificar → ingresar → guardar.
3. **Responsabilidad:** fuentes visibles, estimaciones de IA identificadas y errores sin datos inventados.
4. **Ingeniería:** validación en servidor, RLS, pruebas y CI.
