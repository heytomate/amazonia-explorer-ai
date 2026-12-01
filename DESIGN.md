# DESIGN.md — Amazonía Explorer AI

**Versión:** 1.2 · DA Design — Amazonian Swiss Brutalism  
**Estado:** dirección visual aprobada; implementación en curso.  
**Ámbito:** todas las interfaces públicas, privadas, estados y componentes.

## 1. Contrato obligatorio para agentes

Leer este documento y `AGENTS.md` antes de crear o modificar cualquier interfaz. Es la fuente de verdad visual del proyecto, por encima de las plantillas y estilos predeterminados de bibliotecas. Preservar la accesibilidad, la semántica HTML y los contratos funcionales. Si una petición contradice estas reglas, señalar el conflicto y solicitar aprobación antes de cambiar el sistema de diseño.

**Swiss Bento × Neo-Brutalism**, con acentos neón selectivos. Swiss establece la jerarquía y retícula; Bento organiza contenidos relacionados; Neo-Brutalism aporta geometría y contraste. La fotografía editorial aporta identidad amazónica. No es una plantilla SaaS ni una agencia de reservas.

Principios: **Hierarchy Before Components**, **No Card by Default**, **Geometry Before Decoration**, **Content Before Effects**. La retícula y la prioridad del contenido preceden a la elección de componentes.

## 2. Reglas no negociables

- Radio de esquinas: **0 px** en botones, tarjetas, fotografías, inputs, selectores, chips, menús, popovers, diálogos, tooltips, skeletons y demás superficies. Las siluetas naturales de iconos o puntos de gráficos no constituyen radios de interfaz.
- Evitar todas las utilidades `rounded-*` que no sean `rounded-none`. No permitir radios derivados de bibliotecas. Sobrescribir los valores predeterminados de shadcn/ui si se incorpora.
- No envolver cada elemento en una tarjeta. Priorizar secciones abiertas, listas, divisores y jerarquía tipográfica. Un módulo delimitado requiere una razón funcional.
- No usar degradados, glassmorphism, sombras difusas, controles en forma de píldora, blobs ni dashboards con mosaicos repetitivos de métricas.
- Bordes sólidos de 1 px; 2 px para selección, foco o elementos destacados. Sombras duras de 4 px × 4 px sin blur, solo en CTA puntuales.
- Una acción primaria por sección. El lima eléctrico comunica interacción, IA o selección; no es el fondo dominante.
- Mantener contenido legible, navegación predecible y layouts responsive. No sacrificar accesibilidad por estilo.

## 3. Tokens cromáticos

**Decisión del propietario (28/11/2026):** el tema claro Paper es obligatorio por defecto e independiente del tema del sistema operativo. No activar modo oscuro mediante `prefers-color-scheme`. La columna oscura se conserva como referencia para una opción manual futura, no habilitada en esta fase. El fondo general es claro. Forest se usa en texto, líneas, acentos y bloques destacados (ver la decisión siguiente).

**Decisión del propietario (28/11/2026, v1.2):** diseños con más vida sin cambiar la geometría; las esquinas siguen en 0 px. Se aprueban: (1) bloques amplios en Forest para destacar un módulo, con texto Paper y acentos Lime o Sun, sin convertirlo en el fondo de toda la página; (2) colores de datos meteorológicos; (3) fotografía protagonista a todo el ancho, con el texto en un bloque sólido, nunca sobre degradados.

| Token | Claro | Oscuro | Uso |
|---|---|---|---|
| background | #F4F3EB | #121611 | Paper / Carbon |
| foreground | #121611 | #F4F3EB | Texto principal |
| surface | #FFFFFF | #1C251E | Superficie secundaria |
| primary | #183A2B | #D4F542 | Forest / Lime |
| primary-foreground | #F4F3EB | #121611 | Texto sobre primario |
| accent | #D4F542 | #D4F542 | CTA, IA, selección |
| accent-foreground | #121611 | #121611 | Texto sobre lima |
| muted | #79917B | #A4B5A5 | Moss / detalles |
| muted-foreground | #435849 | #A4B5A5 | Texto secundario legible |
| border | #121611 | #79917B | Líneas estructurales |
| danger | #9D2525 | #FF9B91 | Error |
| focus | #183A2B | #D4F542 | Foco visible |

Colores de datos meteorológicos (acompañados siempre de texto o icono):

| Token | Valor | Uso |
|---|---|---|
| sun | #F2B705 | Sol y rayos. Sobre Forest admite texto; sobre claro solo es decorativo |
| rain | #1F6F9F | Lluvia: iconos y barras sobre claro |
| rain-bright | #8FD3F4 | Lluvia sobre Forest |
| heat | #B8431C | Temperatura: líneas y barras sobre claro |

Dentro de un bloque Forest el foco visible es Lime.

Paleta de marca: Forest `#183A2B`, Electric Lime `#D4F542`, Paper `#F4F3EB`, Carbon `#121611`, Moss `#79917B`.

Definir variables CSS semánticas en la hoja global existente y mapearlas a Tailwind v4. No dispersar hexadecimales por componentes. Valores orientativos para implementar, no código existente:

```css
:root {
  --radius: 0px;
  --background: #f4f3eb;
  --foreground: #121611;
  --surface: #ffffff;
  --primary: #183a2b;
  --primary-foreground: #f4f3eb;
  --accent: #d4f542;
  --accent-foreground: #121611;
  --muted: #79917b;
  --muted-foreground: #435849;
  --border: #121611;
  --danger: #9d2525;
  --focus: #183a2b;
  --shadow-hard: 4px 4px 0 var(--border);
}
.dark {
  --background: #121611;
  --foreground: #f4f3eb;
  --surface: #1c251e;
  --primary: #d4f542;
  --primary-foreground: #121611;
  --muted: #a4b5a5;
  --muted-foreground: #a4b5a5;
  --border: #79917b;
  --danger: #ff9b91;
  --focus: #d4f542;
}
@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-surface: var(--surface);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-border: var(--border);
  --color-danger: var(--danger);
  --color-focus: var(--focus);
  --radius-xs: 0px;
  --radius-sm: 0px;
  --radius-md: 0px;
  --radius-lg: 0px;
  --radius-xl: 0px;
  --radius-2xl: 0px;
  --radius-3xl: 0px;
  --radius-4xl: 0px;
}
```

Usar Carbon sobre Lime, nunca blanco. Moss no se usa como texto pequeño sobre Paper. Verificar contraste en cada estado. Los estados usan icono o texto además del color. Si se habilita un tema oscuro manual en el futuro, conservar la jerarquía y no invertir fotografías.

## 4. Retícula y ritmo

| Viewport | Columnas | Margen lateral mínimo | Gutter |
|---|---:|---:|---:|
| Móvil <768 px | 4 | 16 px | 16 px |
| Tablet 768–1023 px | 8 | 24 px | 20 px |
| Escritorio >=1024 px | 12 | 32 px | 24 px |

Ancho máximo del contenido: 1440 px. Escala de espacio en px: 4, 8, 12, 16, 24, 32, 48, 64, 96. Las secciones principales usan 48–96 px de separación vertical; móvil 32–48 px. Alinear bordes, títulos, imágenes y controles a la retícula. Bento es asimétrico cuando el contenido lo justifica (5/7, 8/4, 7/5), no un conjunto obligatorio de cajas. En móvil el orden de lectura y las acciones preceden a la composición decorativa.

## 5. Tipografía

IBM Plex Sans 400/500/600/700 para UI, contenido y titulares. IBM Plex Mono 400/500/600 para coordenadas, fechas, índices, etiquetas y métricas. Cargar mediante `next/font` si es compatible con la versión instalada; incluir fallbacks sans-serif y monospace.

| Rol | Tamaño | Peso / interlineado |
|---|---|---|
| Hero | clamp(2.75rem, 7vw, 6rem) | 700 / .95–1.05 |
| H1 | 40–64 px | 700 / 1.1 |
| H2 | 28–40 px | 600–700 / 1.15 |
| H3 | 20–24 px | 600 / 1.25 |
| Body | 16 px | 400 / 1.6 |
| Small | 14 px | 400–500 / 1.5 |
| Metadata | 12 px | Mono 400–500 / 1.4 |

Usar mayúsculas en etiquetas breves o titulares intencionales, no en párrafos largos. Alineación izquierda por defecto. Números tabulares para datos meteorológicos. Un H1 por pantalla; niveles semánticos consistentes. Los tamaños móviles deben adaptarse sin recorte.

## 6. Marca y fotografía

Wordmark propuesto: `amazonia.` con descriptor `EXPLORER AI`. No usar símbolos de marca registrada sin autorización. Fotografías documentales de selva, ríos, fauna, cultura y experiencias locales. Recortes rectangulares intencionales; no fotomontajes sobrecargados ni texto incrustado. Usar imágenes optimizadas con dimensiones reservadas, alt descriptivo y atribución/licencia registrada. Las imágenes generadas no deben hacerse pasar por fotografías verificadas de un lugar real.

Las portadas pueden ocupar todo el ancho. El texto y los controles van en un bloque sólido (Paper o Forest) contiguo o superpuesto a la foto. Cada foto muestra autor, licencia, enlace de origen e indica si fue adaptada; los datos viven en `lib/photos.ts`.

## 7. Componentes

| Elemento | Regla |
|---|---|
| Botón primario | Lima + Carbon, borde sólido, icono opcional. Hover cambia contraste; active elimina sombra si existe. |
| Secundario | Transparente o Surface, borde 1 px; sin sombra por defecto. |
| Enlace | Texto y subrayado/indicador visible cuando sea necesario; flecha solo si comunica navegación. |
| Input / select | Rectangular, etiqueta persistente, borde 1 px, foco visible, error textual. |
| Filtro | Rectangular; seleccionado en Lima con estado semántico. |
| Módulo editorial | Fotografía + título + metadata + acción; sin envoltorio adicional innecesario. |
| Tabla | Divisores, encabezados claros, sin filas convertidas en tarjetas por defecto. |
| Diálogo | Rectangular, título y acción explícitos; gestión de foco y cierre con Escape. |
| Tooltip / menú | Rectangular, alto contraste, navegación por teclado. |
| Gráfico | Líneas limpias, ejes, unidades, leyenda si procede, resumen textual. |

Iconos Lucide outline de 20/24 px, con etiqueta accesible. Objetivo táctil mínimo recomendado 44×44 px. Estados a implementar: default, hover, focus-visible, active, disabled, loading, empty, error y success cuando corresponda. Transiciones 120–200 ms; respetar `prefers-reduced-motion`. No acciones disponibles exclusivamente al pasar el cursor.

## 8. Especificación por pantalla

### `/` — Inicio público
Navbar: marca, Explorar, Clima, Planificar con IA, Ingresar. Portada con fotografía de río/selva a todo el ancho y un bloque sólido con el titular «Explora lo indomable.» y un buscador de destinos con CTA Lima. El buscador filtra el catálogo. Después: destinos destacados 7/5, clima + planificador 4/8, categorías como enlaces, cómo funciona y footer con fuentes. No carrusel genérico. Móvil: titular, CTA, foto y módulos apilados.

### `/explore` — Catálogo
H1, contador de resultados, búsqueda y filtros rectangulares (Todos, Naturaleza, Aventura, Cultura, Gastronomía). Escritorio: tres columnas de fichas o filtros/resultados 3/9; móvil: una columna y filtros accesibles. Cada entrada presenta foto, categoría, título, localidad, descripción corta y enlace. Favoritos si está habilitado. Estados de carga, error y sin resultados.

Contenido editorial inicial: Loreto, con Iquitos, Nauta, Pacaya Samiria, Quistococha, Fundo Pedrito e Isla de los Monos, sujeto a verificar antes de publicar.

### `/destinations/[slug]` — Detalle
Breadcrumb, título y localidad; fotografía 8/12 + datos prácticos 4/12. Luego descripción, actividades, acceso verificado, resumen meteorológico y destinos relacionados. CTA «Incluir en mi itinerario». Mostrar datos desconocidos como tales. No sugerir que se realizan reservas o pagos.

### `/weather` — Clima
Selector de localidad, fotografía del lugar cuando exista, temperatura grande en Mono, icono a color y condición en un bloque Forest. Composición escritorio 8/4. Resumen por momentos del día, barras de probabilidad de lluvia y de rango de temperatura, amanecer, atardecer e índice UV. Gráfico horario, tabla diaria, humedad, precipitación, viento, fuente y actualización. Unidades y etiquetas explícitas. Móvil: apilado y tabla adaptable. Diferenciar pronóstico de observación. Si falla la API, mostrar error/reintentar, no números inventados. Consejos de viaje sin prometer condiciones seguras.

### `/planner` — Planificador IA
Formulario: destino, duración, viajeros, presupuesto, intereses. Etiquetas claras, validación y CTA «Generar itinerario». Resultados 5/7: conversación/refinamiento a la izquierda, itinerario estructurado por días a la derecha. Actividades, localidad, tiempos cuando correspondan, costes estimados identificados y acción de guardar para usuarios autenticados. Móvil: resultado primero tras generar; refinamiento accesible. Estados generando, parcial, vacío, error y reintento. Identificar contenido generado por IA, distinguir información verificada y evitar inventar disponibilidad o precios. No simular éxito.

### `/login` — Autenticación
Composición 5/7 formulario y fotografía; móvil formulario primero. Campos etiquetados, validación, feedback y control de visibilidad de contraseña si procede. Cuenta necesaria para guardar favoritos e itinerarios, no para navegar contenido público.

### `/dashboard` y `/dashboard/{trips,favorites,profile}` — Espacio personal
Navegación lateral rectangular o menú móvil; título simple. Itinerarios y favoritos en filas editoriales o módulos funcionales. Sin KPI decorativos. Estado vacío enlaza a Explorar o Planificar. Perfil con formulario sencillo y confirmación de guardado. Misma jerarquía en modo oscuro.

## 9. Accesibilidad y calidad

Objetivo WCAG 2.2 AA: 4.5:1 texto normal, 3:1 texto grande y componentes relevantes; verificar contraste efectivo. Foco visible de 2 px con separación, semántica HTML, landmarks, encabezados lógicos, etiquetas de formularios y mensajes de error asociados. Gestionar foco de diálogos y anunciar cambios asíncronos. Proveer alternativa textual de gráficos. Skeletons preservan dimensiones y no hacen parpadear contenido. Sin scroll horizontal de página a 320 px. Preferir controles nativos o accesibles.

## 10. Contenido y arquitectura visual

Español de Perú, Celsius, moneda PEN/S/ para estimaciones y fechas locales. Sin lorem ipsum en pantallas publicadas. No inventar ratings, precios, horarios, testimonios ni condiciones actuales. Registrar fuentes y licencias. La primera versión es de descubrimiento y planificación, no de reservas/pagos. Reutilizar tokens y componentes, respetar estructura existente y no añadir bibliotecas de diseño sin necesidad. Esta especificación no autoriza implementar todas las funcionalidades de una vez.

## 11. Checklist de aceptación para agentes y PR

- [ ] Leí DESIGN.md y AGENTS.md antes de modificar UI.
- [ ] No hay radios decorativos ni estilos predeterminados incompatibles.
- [ ] La retícula, jerarquía, tipografía y uso moderado de Lima son consistentes.
- [ ] Los módulos cumplen una función; evité tarjetas por defecto.
- [ ] Revisé 1440, 768, 390 y 320 px en tema claro; si se habilita tema manual oscuro, también en ese tema.
- [ ] Revisé teclado, foco, contraste, alt, etiquetas y reduced motion.
- [ ] Revisé estados de carga, vacío, error, éxito y deshabilitado pertinentes.
- [ ] Datos verificados, estimaciones y contenido IA son distinguibles.
- [ ] Ejecuté lint/build/tests pertinentes y revisé capturas antes de declarar UI completa.
- [ ] Documenté desviaciones y solicité aprobación antes de alterar el sistema visual.

**Regla final:** si una interfaz funciona pero parece una plantilla genérica redondeada, no cumple DA Design.
