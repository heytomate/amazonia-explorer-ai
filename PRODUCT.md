# PRODUCT.md — Amazonía Explorer AI

Versión 1.0 · 28/11/2026 · MVP para demostración del bootcamp.
La referencia visual obligatoria es [DESIGN.md](./DESIGN.md).

## Propósito
Ayudar a visitantes y residentes a descubrir la Amazonía peruana y preparar una aventura informada. Unificar catálogo editorial, pronóstico meteorológico y generación de itinerarios personalizados. Es una demo educativa de desarrollo full stack y CI/CD, no una agencia turística ni un sistema de reservas.

## Usuarios y flujo principal
- Visitante: explora destinos, consulta detalles y clima, genera un itinerario sin cuenta.
- Usuario autenticado: además guarda favoritos e itinerarios y consulta su perfil.
- Flujo: inicio → explorar → detalle → planificar → resultado → guardar (autenticación si corresponde).
- El idioma inicial es español de Perú; región inicial Loreto; temperaturas en °C, importes estimados en PEN.

## Alcance del MVP
| Módulo | Resultado verificable |
|---|---|
| Inicio | Presenta el producto, destinos destacados, acceso al clima y planificador. |
| Catálogo | Buscar y filtrar por categoría; abrir un destino por slug. |
| Detalle | Descripción, localidad, actividades y acceso documentado, clima y CTA al planificador. |
| Clima | Seleccionar localidad, consultar datos actuales modelados y pronóstico de Open-Meteo; mostrar fuente, unidades, actualización y errores. |
| IA | Generar itinerario estructurado por días a partir de destino, duración, viajeros, presupuesto e intereses; validar salida y ofrecer refinamiento. |
| Cuenta | Autenticación Supabase y persistencia privada de favoritos e itinerarios. |
| Calidad | Validación de entradas, estados de error/carga/vacío, pruebas de lógica y recorrido principal. |
| Entrega | GitHub, CI en PR, despliegue público Vercel y documentación de configuración. |

Fuera del MVP: reservas, pagos, mapas interactivos, PDF, multilingüe, administración de destinos desde interfaz y sincronización con operadores. No se requieren microservicios.

## Rutas y acceso
| Ruta | Acceso |
|---|---|
| / | Público |
| /explore | Público |
| /destinations/[slug] | Público |
| /weather | Público |
| /planner | Público |
| /login | Público |
| /dashboard | Autenticado |
| /dashboard/trips | Autenticado |
| /dashboard/favorites | Autenticado |
| /dashboard/profile | Autenticado |

No crear enlaces a rutas inexistentes en entregas parciales; usar navegación a secciones existentes o explicar que una función aún no está habilitada.

## Contenido editorial
Candidatos iniciales: Iquitos, Nauta, Quistococha, Pacaya Samiria, Fundo Pedrito e Isla de los Monos. Categorías: Naturaleza, Aventura, Cultura, Gastronomía. Cada destino tiene nombre, slug, localidad, categorías, descripción, coordenadas verificadas, actividades, acceso, fuentes, fecha de verificación y fotografía con licencia. No publicar datos específicos sin verificar. Los candidatos pueden aparecer identificados como pendientes de ficha. Sin ratings, precios ni testimonios inventados. Las ilustraciones se etiquetan como tales.

## Arquitectura propuesta
Next.js App Router y TypeScript, Tailwind CSS v4, componentes compartidos, Supabase Postgres/Auth, Open-Meteo, Gemini API del lado servidor, Vitest (por configurar), GitHub Actions y Vercel. Conservar versiones del repositorio y revisar documentación local de Next.js antes de programar. Evitar dependencias sin justificación. Mantener claves fuera del cliente y del repositorio; publicar .env.example sin secretos.

Modelo lógico (a implementar con migraciones revisadas):
- destinations: id, slug único, name, locality, category tags, description, coordinates, source metadata, published.
- favorites: user_id, destination_id, created_at; restricción única del par.
- itineraries: id, user_id, title, input JSON, validated itinerary JSON, timestamps.
- profiles: user_id, display_name (si necesario).
RLS: lectura de catálogo publicado; cada usuario solo accede a sus propios favoritos, itinerarios y perfil. No usar service role en navegador.

Contratos propuestos:
- GET /api/weather?destination=slug: resolver coordenadas desde catálogo validado; respuesta normalizada con fecha, unidad y fuente; timeout y manejo de errores.
- POST /api/planner: validar slug, días (1–7), viajeros (1–10), presupuesto e intereses; limitar tamaño de entrada y tasa de solicitudes; salida estructurada por días y actividades, notas, estimaciones opcionales y advertencias. Validar JSON, no ejecutar texto generado, no exponer secretos. Sin persistir automáticamente para visitantes. El modelo no confirma reservas, precios ni condiciones de seguridad.
- Guardado/autenticación mediante mecanismos server-side compatibles con RLS; comprobar sesión y ownership en cada operación.

## Plan de implementación
1. Fundamentos visuales: tokens, tipografía, navegación y landing responsive; contenido provisional identificado.
2. Catálogo: datos revisados, búsqueda, filtros y detalle.
3. Clima: integración real y estados de fallo.
4. IA: formulario, backend, validación, itinerario y refinamiento.
5. Persistencia y sesión: migraciones, políticas, favoritos, itinerarios.
6. Calidad y CI/CD: scripts de lint, typecheck, test, build; workflow en PR y ramas acordadas; checks requeridos antes de merge, preview y producción Vercel tras validación.
7. Demo y README: variables, ejecución local, arquitectura, limitaciones, URL de producción y fuentes.

## Criterios del hackathon
Frontend/UI/UX: responsive y DA Design. Full stack: flujo real cliente/servidor. Base de datos: persistencia y seguridad. APIs: Open-Meteo. IA: itinerario útil, además de uso responsable de herramientas durante desarrollo. Calidad: errores y pruebas. Despliegue: repositorio y URL. Presentación: problema, tecnologías y demostración. CI/CD es un aporte adicional del instructor, no un criterio oficial nuevo.

## Definición de terminado
Cada incremento tiene alcance explícito, pasa lint/build/tests disponibles, revisión visual móvil/escritorio y estados accesibles; datos simulados se identifican; no se declara completada una integración sin prueba real. Para el MVP final, el recorrido explorar → clima → IA → guardar funciona con servicios reales y se demuestra el pipeline. Si faltan credenciales o fuentes, indicar bloqueo y no simular éxito.
