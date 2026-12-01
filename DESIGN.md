# DESIGN.md — Amazonía Explorer AI

**Versión:** 2.0 · DA Design — Cielo Amazónico  
**Estado:** rediseño pedido por el propietario el 28/11/2026 con una referencia visual (landing de viajes en azul). Reemplaza la dirección 1.x (Swiss Bento × Neo-Brutalism, esquinas rectas, Paper/Forest/Lime).  
**Ámbito:** todas las interfaces públicas, privadas, estados y componentes.

## 1. Contrato obligatorio para agentes

Leer este documento y `AGENTS.md` antes de crear o modificar cualquier interfaz. Es la fuente de verdad visual del proyecto, por encima de las plantillas y estilos predeterminados de bibliotecas. Preservar la accesibilidad, la semántica HTML y los contratos funcionales. Si una petición contradice estas reglas, señalar el conflicto y solicitar aprobación antes de cambiar el sistema de diseño.

**Cielo Amazónico:** portada fotográfica luminosa, azul como color de marca, paneles de vidrio y tarjetas redondeadas. La fotografía real aporta identidad amazónica. Sigue sin ser una agencia de reservas.

Principios: **jerarquía antes que componentes**, **contenido antes que efectos**. De la referencia se adopta el estilo, no su contenido: no se añaden vuelos, hoteles, precios, garantías ni cifras de usuarios.

## 2. Reglas de superficie

- Radios definidos solo en `app/globals.css`: `--radius-control` 10 px (botones, inputs), `--radius-card` 18 px (tarjetas), `--radius-pill` (filtros y etiquetas). No fijar radios sueltos en componentes.
- Tarjetas blancas (`.card`) con borde claro y sombra suave para fichas, formularios y módulos. No anidar tarjetas dentro de tarjetas sin una razón funcional.
- Degradados solo en: sombreado de la portada (`.hero-shade`), bloques azul profundo (`.sky-deep`) y botón primario (`.cta`).
- Vidrio (`.glass`) solo para paneles superpuestos a una foto. Su opacidad es de 88 % o más; con `prefers-reduced-transparency` es opaco.
- Una acción primaria por sección: `.cta`. Secundaria: `.btn`. Selección: `.chip` con `aria-pressed`.
- Mantener contenido legible, navegación predecible y layouts responsive. No sacrificar accesibilidad por estilo.

## 3. Tokens cromáticos

Tema claro único, independiente del sistema operativo. Los valores viven en `app/globals.css`.

| Token | Valor | Uso |
|---|---|---|
| background | #EEF4FD | Fondo general |
| surface | #FFFFFF | Tarjetas y campos |
| foreground | #0B1F44 | Texto principal |
| muted-foreground | #46597A | Texto secundario |
| primary | #0A4FC4 | Enlaces, títulos de acento |
| accent | #0A5FE0 | CTA y selección, con texto blanco |
| navy | #05285F | Cabecera, pie y fondo de portada |
| border | #D3E0F3 | Divisores decorativos |
| control-border | #6F84A8 | Borde de campos y botones secundarios |
| muted | #6D87B0 | Gráficos y detalles |
| danger | #A3212D | Error |
| focus | #0A4FC4 | Foco visible; blanco sobre azul profundo |

Datos meteorológicos (siempre con texto o icono): `sun` #FFC531 (sobre claro es decorativo), `rain` #14709E, `rain-bright` #A5E4FF sobre azul profundo, `heat` #B8431C.

Verificar contraste en cada estado. Texto blanco sobre foto: medir el contraste contra el fondo ya sombreado (mínimo 4.5:1). Los estados usan icono o texto además del color.

## 4. Retícula y ritmo

| Viewport | Columnas | Margen lateral mínimo | Gutter |
|---|---:|---:|---:|
| Móvil <768 px | 4 | 16 px | 16 px |
| Tablet 768–1023 px | 8 | 24 px | 20 px |
| Escritorio >=1024 px | 12 | 32 px | 24 px |

Ancho máximo del contenido: 1280 px. Escala de espacio en px: 4, 8, 12, 16, 24, 32, 48, 64, 96. Las secciones principales usan 48–96 px de separación vertical; móvil 32–48 px. Alinear bordes, títulos, imágenes y controles a la retícula. Las composiciones asimétricas (5/7, 8/4, 7/5) se usan cuando el contenido lo justifica. En móvil el orden de lectura y las acciones preceden a la composición decorativa.

## 5. Tipografía

IBM Plex Sans 400/500/600/700 para UI, contenido y titulares. IBM Plex Mono 400/500/600 para coordenadas, fechas, índices, etiquetas y métricas. Cargar mediante `next/font` si es compatible con la versión instalada; incluir fallbacks sans-serif y monospace.

| Rol | Tamaño | Peso / interlineado |
|---|---|---|
| Hero | clamp(2.75rem, 7vw, 5rem) | 700 / 1.02 |
| H1 | 40–64 px | 700 / 1.1 |
| H2 | 28–40 px | 600–700 / 1.15 |
| H3 | 20–24 px | 600 / 1.25 |
| Body | 16 px | 400 / 1.6 |
| Small | 14 px | 400–500 / 1.5 |
| Metadata | 12 px | Mono 400–500 / 1.4 |

Usar mayúsculas en etiquetas breves, no en párrafos largos. Titulares de portada y de sección pública centrados; contenido, formularios y datos alineados a la izquierda. Números tabulares para datos meteorológicos. Un H1 por pantalla; niveles semánticos consistentes. Los tamaños móviles deben adaptarse sin recorte.

## 6. Marca y fotografía

Wordmark `amazonia.` con descriptor `Explorer AI · Loreto, Perú` y un isotipo propio de línea (hoja). No usar marcas registradas sin autorización. Fotografías documentales de selva, ríos, fauna, cultura y experiencias locales; sin fotomontajes ni texto incrustado. Usar imágenes optimizadas con dimensiones reservadas, alt descriptivo y atribución/licencia registrada. Las imágenes generadas no deben hacerse pasar por fotografías verificadas de un lugar real.

La portada de inicio usa una foto a todo el ancho con el titular sobre el sombreado azul y un panel de vidrio. Cada foto muestra autor, licencia, enlace de origen e indica si fue adaptada; los datos viven en `lib/photos.ts`. Las miniaturas solo se usan para fotos cuyo crédito aparece en la misma página.

## 7. Componentes

| Elemento | Regla |
|---|---|
| Botón primario | `.cta`: azul con texto blanco (blanco con texto azul sobre azul profundo). |
| Secundario | `.btn`: blanco, texto azul, borde 1 px. |
| Enlace | Texto y subrayado/indicador visible cuando sea necesario; flecha solo si comunica navegación. |
| Input / select | Radio de control, etiqueta persistente, borde 1 px, foco visible, error textual. |
| Filtro | `.chip` en píldora; seleccionado en azul con estado semántico. |
| Módulo editorial | Fotografía + título + metadata + acción; sin envoltorio adicional innecesario. |
| Tabla | Divisores, encabezados claros, sin filas convertidas en tarjetas por defecto. |
| Pestañas | Patrón ARIA `tablist` con flechas del teclado. |
| Diálogo | Radio de tarjeta, título y acción explícitos; gestión de foco y cierre con Escape. |
| Tooltip / menú | Radio de control, alto contraste, navegación por teclado. |
| Gráfico | Líneas limpias, ejes, unidades, leyenda si procede, resumen textual. |

Iconos Lucide outline de 20/24 px, con etiqueta accesible. Objetivo táctil mínimo recomendado 44×44 px. Estados a implementar: default, hover, focus-visible, active, disabled, loading, empty, error y success cuando corresponda. Transiciones 120–200 ms; respetar `prefers-reduced-motion`. No acciones disponibles exclusivamente al pasar el cursor.

## 8. Especificación por pantalla

### `/` — Inicio público
Cabecera azul: marca, Inicio (oculto en móvil), Explorar, Clima, Planificar con IA, Ingresar; la sección activa se subraya. Portada centrada: etiqueta, «Explora lo indomable.», dos acciones y panel de vidrio con pestañas Destinos / Clima / Planificador (cada una envía a una función real) y destinos destacados. Después: franja de cualidades verificables, destinos 8/4 + tres tarjetas, categorías, clima + planificador, cómo funciona y pie.

### `/explore` — Catálogo
H1, contador de resultados, búsqueda y filtros en píldora (Todos, Naturaleza, Aventura, Cultura, Gastronomía). Escritorio: tres columnas de fichas o filtros/resultados 3/9; móvil: una columna y filtros accesibles. Cada entrada presenta foto, categoría, título, localidad, descripción corta y enlace. Favoritos si está habilitado. Estados de carga, error y sin resultados.

Contenido editorial inicial: Loreto, con Iquitos, Nauta, Pacaya Samiria, Quistococha, Fundo Pedrito e Isla de los Monos, sujeto a verificar antes de publicar.

### `/destinations/[slug]` — Detalle
Breadcrumb, título y localidad; fotografía 8/12 + datos prácticos 4/12. Luego descripción, actividades, acceso verificado, resumen meteorológico y destinos relacionados. CTA «Incluir en mi itinerario». Mostrar datos desconocidos como tales. No sugerir que se realizan reservas o pagos.

### `/weather` — Clima
Selector de localidad, fotografía del lugar cuando exista, temperatura grande en Mono, icono a color y condición en un bloque azul profundo. Composición escritorio 8/4. Resumen por momentos del día, barras de probabilidad de lluvia y de rango de temperatura, amanecer, atardecer e índice UV. Gráfico horario, tabla diaria, humedad, precipitación, viento, fuente y actualización. Unidades y etiquetas explícitas. Móvil: apilado y tabla adaptable. Diferenciar pronóstico de observación. Si falla la API, mostrar error/reintentar, no números inventados. Consejos de viaje sin prometer condiciones seguras.

### `/planner` — Planificador IA
Formulario: destino, duración, viajeros, presupuesto, intereses. Etiquetas claras, validación y CTA «Generar itinerario». Resultados 5/7: conversación/refinamiento a la izquierda, itinerario estructurado por días a la derecha. Actividades, localidad, tiempos cuando correspondan, costes estimados identificados y acción de guardar para usuarios autenticados. Móvil: resultado primero tras generar; refinamiento accesible. Estados generando, parcial, vacío, error y reintento. Identificar contenido generado por IA, distinguir información verificada y evitar inventar disponibilidad o precios. No simular éxito.

### `/login` — Autenticación
Composición 5/7 formulario y fotografía; móvil formulario primero. Campos etiquetados, validación, feedback y control de visibilidad de contraseña si procede. Cuenta necesaria para guardar favoritos e itinerarios, no para navegar contenido público.

### `/dashboard` y `/dashboard/{trips,favorites,profile}` — Espacio personal
Navegación lateral o menú móvil en tarjeta; título simple. Itinerarios y favoritos en filas editoriales o módulos funcionales. Sin KPI decorativos. Estado vacío enlaza a Explorar o Planificar. Perfil con formulario sencillo y confirmación de guardado.

## 9. Accesibilidad y calidad

Objetivo WCAG 2.2 AA: 4.5:1 texto normal, 3:1 texto grande y componentes relevantes; verificar contraste efectivo. Foco visible de 2 px con separación, semántica HTML, landmarks, encabezados lógicos, etiquetas de formularios y mensajes de error asociados. Gestionar foco de diálogos y anunciar cambios asíncronos. Proveer alternativa textual de gráficos. Skeletons preservan dimensiones y no hacen parpadear contenido. Sin scroll horizontal de página a 320 px. Preferir controles nativos o accesibles.

## 10. Contenido y arquitectura visual

Español de Perú, Celsius, moneda PEN/S/ para estimaciones y fechas locales. Sin lorem ipsum en pantallas publicadas. No inventar ratings, precios, horarios, testimonios ni condiciones actuales. Registrar fuentes y licencias. La primera versión es de descubrimiento y planificación, no de reservas/pagos. Reutilizar tokens y componentes, respetar estructura existente y no añadir bibliotecas de diseño sin necesidad. Esta especificación no autoriza implementar todas las funcionalidades de una vez.

## 11. Checklist de aceptación para agentes y PR

- [ ] Leí DESIGN.md y AGENTS.md antes de modificar UI.
- [ ] Radios, degradados y vidrio salen de las clases de `globals.css`.
- [ ] La retícula, jerarquía, tipografía y paleta azul son consistentes.
- [ ] Los módulos cumplen una función; evité tarjetas por defecto.
- [ ] Revisé 1440, 768, 390 y 320 px.
- [ ] Revisé teclado, foco, contraste, alt, etiquetas y reduced motion.
- [ ] Revisé estados de carga, vacío, error, éxito y deshabilitado pertinentes.
- [ ] Datos verificados, estimaciones y contenido IA son distinguibles.
- [ ] Ejecuté lint/build/tests pertinentes y revisé capturas antes de declarar UI completa.
- [ ] Documenté desviaciones y solicité aprobación antes de alterar el sistema visual.

**Regla final:** el estilo nunca justifica inventar contenido ni perder legibilidad.
