# Amazonía Explorer AI

Demo educativa de desarrollo full stack y CI/CD para descubrir Loreto, Perú, y preparar un viaje. No es una agencia ni un sistema de reservas.

Reglas del proyecto: [PRODUCT.md](./PRODUCT.md) (alcance) y [DESIGN.md](./DESIGN.md) (diseño).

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

## Ejecutar en local

Requiere Node 22.6 o superior.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Abre http://localhost:3000.

### Cuentas con Supabase local

Requiere Docker y la [CLI de Supabase](https://supabase.com/docs/guides/local-development) (probado con 3.4.0).

```bash
supabase start        # aplica las migraciones de supabase/migrations
supabase status       # muestra la URL y la clave publicable
```

Copia ambos valores a `.env.local` y reinicia el servidor. Este proyecto usa los puertos `553xx` para no chocar con otros. En local no se pide confirmar el correo.

> La CLI publica los puertos en todas las interfaces y usa credenciales de desarrollo conocidas. No lo dejes encendido en redes compartidas ni guardes datos reales. Apágalo con `supabase stop`.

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
supabase test db  # reglas de seguridad por filas (requiere Supabase local)
```

GitHub Actions ejecuta estas comprobaciones en cada pull request. Las pruebas de lógica usan el ejecutor de Node (`node:test`), no Vitest como proponía `PRODUCT.md`, para no añadir dependencias.

## Arquitectura

- `app/api/weather`: acepta solo destinos del catálogo, valida la respuesta de Open-Meteo y la guarda unos 10 minutos en memoria.
- `app/api/planner`: valida la solicitud, limita tamaño y frecuencia, llama a Gemini desde el servidor y valida el JSON antes de devolverlo. El texto generado se muestra como texto; no se ejecuta.
- `app/actions.ts`: cada operación privada comprueba la sesión en el servidor.
- `supabase/migrations`: tablas y políticas RLS. Cada cuenta accede solo a sus datos; el catálogo publicado es de solo lectura.
- `proxy.ts`: renueva la sesión y redirige las rutas privadas.
- `lib/destinations.ts` es la fuente del catálogo de la interfaz; la tabla `destinations` lo replica para relacionar favoritos. Al añadir un destino hay que crear también una migración.

## Publicar (pendiente)

1. **Supabase:** crear el proyecto, aplicar las migraciones (`supabase link` y `supabase db push`). En *Authentication → URL Configuration*, definir la URL pública y permitir `https://<dominio>/auth/confirm`. Revisar la confirmación por correo y su servicio de envío.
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
