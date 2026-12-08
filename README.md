# Rumboa Seguros · Landing de seguro de auto (A/B)

Prueba técnica de Diseñador Web para Seguros Bolívar (marca ficticia Rumboa). Astro 7 + Tailwind CSS 4, sin frameworks de UI ni dependencias en el cliente.

| Versión | Ruta | Rol en el experimento |
| --- | --- | --- |
| A | `/` | Control: la landing del Figma, estática |
| B | `/b/` | Reto: precio y tiempo arriba, beneficios primero, formulario en 2 pasos y motion |

```bash
pnpm install
pnpm dev        # http://localhost:4321  (A en /, B en /b/)
pnpm build      # astro check + build estático en dist/
```

## Documentos de la prueba

Material que entregó Seguros Bolívar, en [`docs/prueba/`](docs/prueba):

| Documento | Contenido |
| --- | --- |
| [Enunciado (resumen)](docs/prueba/enunciado.md) | Partes 1 y 2, pesos y entregable |
| [LEEME](docs/prueba/LEEME.md) | Contenido del paquete e incidencias reportadas |
| [Brief variante B](docs/prueba/brief_variante_B.md) | Hipótesis y cambios de la variante B |
| [Objetivo del experimento](docs/prueba/objetivo_experimento.md) | Meta de negocio y público, base de la medición |
| [Textos de la landing](docs/prueba/textos_landing.md) | Copys por sección, incluidas las respuestas de las FAQ |
| [Landing publicada](docs/landing-publicada/) | Versión que entregaron con las 3 incidencias reportadas (datos ficticios) |

## A quién le habla la landing

El [objetivo del experimento](docs/prueba/objetivo_experimento.md) define el público y la meta, y de ahí salen casi todas las decisiones de B:

- **Personas de 25 a 50 años con carro propio**, que lo usan a diario o para viajar en familia.
- **Llegan desde pauta en redes, buscadores y correos a clientes actuales.** Vienen con poco tiempo y una pregunta concreta: cuánto cuesta y cuánto me demoro.
- **La mayoría entra desde el celular.** Cada píxel vertical cuenta, el pulgar es el puntero y no existe el hover.
- **Meta del negocio:** más cotizaciones iniciadas desde la landing y más uso de la app Rumboa para pedir asistencia.

## Versión A: el control

A implementa el Figma tal cual, en 1440, 768 y 375 px, sin motion. Su trabajo es ser una línea base limpia: si B gana, la diferencia tiene que venir de los cambios de B y no de que A estuviera mal construida.

- Formulario de 4 campos en un solo paso (nombre, celular, correo y placa) dentro de un drawer.
- Mismos componentes, tokens, medición y accesibilidad que B.
- Corrige desde la base las tres incidencias reportadas en la landing publicada: nada se sale en mobile, el acordeón abre con teclado y la carga es liviana (ver [Rendimiento y accesibilidad](#rendimiento-y-accesibilidad)).

## Versión B: qué cambia y por qué

**Hipótesis del [brief](docs/prueba/brief_variante_B.md):** si el primer pantallazo responde cuánto cuesta y cuánto toma cotizar, y los beneficios aparecen antes que los servicios adicionales, más personas harán clic en cotizar.

B parte de esa hipótesis y la lleva hasta el formulario. Cada cambio busca una de tres cosas: responder la duda antes de que la persona la tenga, quitar fricción en el celular o dejar claro qué se puede tocar.

### Primer pantallazo (hero)

| Cambio | Por qué |
| --- | --- |
| Título «Tu auto protegido **desde $49.900 al mes**», con la primera línea en regular y el precio en negrita | Responde de entrada la primera duda (cuánto cuesta). Se destaca con el grosor y no con el color, para no romper el contraste. |
| Texto «Cotiza en 2 minutos…» y botón **«Cotiza en 2 minutos»** con un reloj de arena | Responde la segunda duda (cuánto me demoro). Al pasar el mouse el reloj se voltea y se llena: refuerza la promesa de rapidez. |
| **Todo el hero es clicable** y abre la cotización | Es la zona con más atención de la página. Para teclado y lectores sigue habiendo un solo botón (patrón «stretched link»). |
| Al pasar el mouse, una franja coral cubre el hero desde la foto hacia el texto, y un trazo subraya el precio | Confirma que todo el bloque responde al clic y vuelve a llevar la mirada al precio. |
| Foto a ras y hero más bajo (376 px en desktop frente a 486 px en A) | Acerca los beneficios al primer pantallazo, que es lo segundo que pide el brief. |
| Mientras el drawer está abierto, el hero conserva su estado activo | El modal bloquea la página y el navegador pierde el hover; así el hero no «se apaga» al hacer clic. |

### Cuerpo de la página

| Cambio | Por qué |
| --- | --- |
| **Beneficios antes que asistencias** | Lo pide el brief: primero lo que resuelve el seguro y después los extras del plan Rumboa Plus. |
| Las cards de beneficios entran como una pila que se reparte, después de que termina la entrada del hero | Ordena la lectura: primero el precio, luego los beneficios. Después quedan quietas. |
| Fondos alternados: asistencias y canales en azul claro, banner en navy | Con el nuevo orden quedaban dos secciones del mismo color seguidas. Alternar marca dónde empieza cada bloque sin oscurecer la página. |
| Banner con el botón **«Ver planes y precios»** | Lo pide el brief. Le da una salida a quien todavía no quiere dejar sus datos. |
| **Cards de canales de atención clicables completas** | En celular, la card entera es un objetivo más fácil de tocar que un botón. Apoya la meta de llevar gente a la app y al chat. |
| Motion solo en lo clicable | Botones, flechas, hero y cards de canales reaccionan al hover. Lo que no se puede tocar (beneficios, asistencias) solo tiene entrada y luego queda quieto, para no provocar clics que no llevan a nada (dead clicks). |

### Formulario de cotización

| Cambio | Por qué |
| --- | --- |
| **Paso 1 con 2 campos** (nombre y celular) y botón «Continuar» | Es el mínimo para que un asesor llame. El lead se guarda en este paso: si la persona abandona, no se pierde. |
| **Paso 2 obligatorio** con placa y correo | La cotización los necesita. Llegan cuando la persona ya se comprometió con el paso 1. |
| Resumen en una fila con **«Editar»** en el paso 2 | Muchas personas llegan desde correo con datos ya conocidos. Les deja confirmar o corregir sin volver a escribir todo. |
| Indicador de pasos en una línea («Paso 1 de 2 · Empecemos con tu nombre y celular») | Dice cuánto falta sin ocupar alto: en un celular de 375 × 667 cada paso cabe sin scroll. |
| Nombre y celular recordados en el navegador (localStorage) | Quien vuelve o recarga no reescribe. Solo se guarda con la autorización marcada, nunca correo ni placa, y caduca a los 30 días. |
| Confirmación personalizada («¡Gracias, Ana!») y botón **«Conoce otros seguros Rumboa»** | No dice «cotización enviada», porque todavía no sale. El botón final lleva a seguir explorando en vez de solo cerrar. |
| Drawer que entra como una cortina de tres capas y sale por donde llegó | Da sensación de paso y de cierre, sin saltos. |

### Una plantilla, sin componentes duplicados

B no tiene componentes propios. Todo se activa con parámetros en [`src/content/landing-b.ts`](src/content/landing-b.ts):

| Parámetro | Dónde | Qué hace |
| --- | --- | --- |
| `motion` | toda la variante | Activa entradas, hovers y el drawer en cortina. Con `false` (A) la página no carga el motor de motion. |
| `order` | toda la variante | Orden de las secciones del cuerpo. |
| `surfaces` | secciones | Fondo de cada sección: `default` (blanco), `subtle` (azul claro) o `brand` (navy). Textos y foco se ajustan solos. |
| `hero.emphasis` · `hero.underline` | hero | Parte del título en negrita y parte que se subraya al hover. |
| `hero.clickable` · `hero.fullBleed` · `hero.hoverFill` | hero | Hero clicable, foto a ras y tipo de relleno al hover (`bar` o `fade`). |
| `cta.icon` | botones | Ícono animado del botón (`hourglass` o `stopwatch`). |
| `channels.clickableCards` | canales | Usa `Card clickable` + `Button stretched`: la card entera responde al clic. |
| `form.fields` · `form.followUp` | formulario | Campos del paso 1 y paso 2 opcional del flujo. |
| `form.successHeading` · `form.successCta` | formulario | Título y botón de la confirmación. |

## Medición

Propuesta de medición (no se implementan tags). [`src/lib/analytics.ts`](src/lib/analytics.ts) deja cada evento en `window.dataLayer` con la variante (`A` o `B`) y las UTM de la visita, listo para que Google Tag Manager lo envíe a GA4 o a Salesforce. En local, cada evento también se ve en la consola del navegador.

| Evento | Cuándo |
| --- | --- |
| `cta_click` | Clic en cualquier botón de cotizar, en el banner, en «Conocer la app» o en el botón final del formulario |
| `form_open` · `form_start` | Se abre el drawer · se toca el primer campo |
| `form_error` | Un campo no pasa la validación |
| `form_submit` | Se envía un paso del formulario |
| `lead_success` | **Conversión principal:** lead guardado en el paso 1 |
| `lead_updated` · `form_edit_data` | La persona corrige sus datos (no cuenta como lead nuevo) |
| `lead_enriched` | Se completa el paso 2 de B |
| `channel_click` | Clic en WhatsApp, portal o línea de ayuda |
| `faq_open` · `carousel_nav` | Pregunta abierta · flechas del carrusel |

**Cómo decidir si gana B.** El KPI principal es la tasa de leads (`lead_success` sobre visitas únicas) de cada variante, segmentada por dispositivo y por fuente (redes, buscadores y correo). Como métricas secundarias: clic en cotizar sobre visitas, abandono entre `form_open` y `lead_success`, y en B la tasa de paso 2 (`lead_enriched` / `lead_success`). Antes de lanzar se fija el tamaño de muestra para la diferencia mínima que interesa detectar, con un reparto 50/50 por UTM o por la herramienta de experimentos.

Una advertencia honesta: B cambia varias cosas a la vez (hero, orden, formulario y motion). Si gana, sabremos que el paquete funciona, pero no cuál de los cambios lo explica. La siguiente prueba debería aislarlos, empezando por el formulario de 2 pasos.

## Tokens

Tres capas. Los componentes solo usan la semántica.

1. **Primitivos** (`primitives.css`): valores crudos (`--prim-navy-950`, `--prim-coral-400`…).
2. **Semánticos** (`semantic.css`, dentro de `@theme`): los nombres del Figma, normalizados. Tailwind genera las utilidades (`bg-action-primary`, `text-h3`). Se vacían los colores y tamaños por defecto de Tailwind para que solo existan los del sistema.
3. **Modos** (`modes.css`): los tamaños de título y el aire de sección cambian por breakpoint, igual que un modo de variables en Figma. `data-surface` cambia el anillo de foco sobre fondos oscuros.

| Figma | CSS | Utilidad |
| --- | --- | --- |
| brand/primary | `--color-brand-primary` | `text-brand-primary` |
| surface/default · brand · icon | `--color-surface-*` | `bg-surface-brand` |
| text/primary · body · secondary · inverse | `--color-text-*` | `text-text-body` |
| action/primary · on-primary · secondary | `--color-action-*` | `bg-action-primary` |
| border/default · interactive | `--color-border-*` | `border-border-default` |
| icon/default | `--color-icon-default` | `text-icon-default` |
| state/disabled-surface · disabled-foreground | `--color-state-*` | `bg-state-disabled-surface` |
| Superficies/Contenedor sm · md | `--radius-container-sm · md` | `rounded-container-md` |
| Redondo/Circular | `--radius-full` | `rounded-full` |
| Títulos (H1) Hero 56/64 800 | `--text-hero` | `text-hero` |
| Títulos (H2) Título de página 40/48 800 | `--text-h2` | `text-h2` |
| Títulos (H3) Título de sección 32/40 700 | `--text-h3` | `text-h3` |
| Títulos (H4) Subsección 24/32 700 | `--text-h4` | `text-h4` |
| Títulos (H5) Bloque 20/28 700 | `--text-h5` | `text-h5` |
| Párrafo md · sm | `--text-body-md · sm` | `text-body-sm` |
| Label sm | `--text-label-sm` | `text-label-sm` |
| Acciones lg · md · sm | `--text-action-*` | `text-action-lg` |
| Padding/Gap xs 4 · sm 8 · md 16 · lg 24 · xl 40 · 2xl 48 · 3xl 64 | escala `--spacing` de 4 px | `p-1 · p-2 · p-4 · p-6 · p-10 · p-12 · p-16` |

**Tokens propuestos que no existen en el Figma:** hover y pressed del botón coral; colores de error y éxito del formulario; `--radius-container-lg` (24 px, cards de beneficios); `--color-surface-subtle` (azul claro de sección); anillo de foco; y los de motion (`--ease-*`, `--motion-duration-*`, con 500 ms como duración mínima).

## Rendimiento y accesibilidad

- **Imágenes:** los originales del repo también están en WebP (máximo 1600 px de ancho): pasaron de 4,9 MB a 0,86 MB; los dos PNG del Figma pesaban 2,5 MB y 1,9 MB. En el build, `astro:assets` genera WebP en varios anchos (`srcset`) con calidad 70, dimensiones fijas (sin saltos de layout) y carga diferida en todo menos la foto del hero, que es el LCP, carga con prioridad y nunca se anima.
- **Tipografía Bolívar** alojada en el propio sitio, en woff2 con solo los caracteres del español (~9 KB por peso), 3 pesos, `font-display: swap` y preload. Los archivos son de la marca y **no se publican en este repositorio**: en el despliegue llegan como variables de build privadas de Coolify (ver [`public/fonts/README.md`](public/fonts/README.md)). Sin ellos, la página usa la fuente del sistema.
- **Iconos** en SVG en línea, sin fuente de iconos.
- **JavaScript** solo para carrusel, formulario, medición y, en B, motion.
- **Teclado:** el acordeón usa `<details>/<summary>` y el drawer usa `<dialog>` nativo (foco atrapado, Escape y retorno del foco). Hay enlace «Saltar al contenido» y foco visible también sobre fondos oscuros.
- **Motion:** con `prefers-reduced-motion` o sin JavaScript todo queda quieto y visible.
- **Contraste:** AA en todos los pares de color.

### SEO y redes

- **Etiquetas:** `title`, `description`, `canonical`, `robots`, `lang="es-CO"`, `theme-color`, favicon (SVG y PNG) y `apple-touch-icon`.
- **Open Graph y X/Twitter:** título, descripción, URL, `es_CO` e imagen de 1200 × 630 por versión (`public/og/og-a.jpg` y `og-b.jpg`, con el texto de cada hero), para que el enlace se vea bien al compartirlo por WhatsApp o redes.
- **Datos estructurados (JSON-LD):** `InsuranceAgency`, `WebPage` con su miga de pan y `FAQPage` con las preguntas frecuentes.
- **A y B llevan `noindex, follow`.** Es un sitio de prueba técnica con una marca ficticia y no debe aparecer en buscadores. Cada versión tiene su propio `canonical`.
- **`robots.txt` permite el rastreo a propósito:** así los buscadores pueden leer el `noindex`. Si se bloqueara ahí, podrían listar la URL sin ver la etiqueta. No hay sitemap, porque nada se indexa.
- **En producción** se quitaría el `noindex` de A, y B llevaría `noindex` con `canonical` hacia A durante el experimento, para que las dos versiones no compitan en Google.
- **URL del sitio:** todas las URLs absolutas salen de la variable de entorno `SITE_URL` (en Coolify, la URL pública). Sin ella se usa `http://localhost:4321`.

### Lighthouse mobile

Lighthouse 13.7 en modo mobile (pantalla de 412 × 823 y red 4G lenta simulada) sobre las URLs publicadas, el 8 de diciembre de 2026. Los reportes completos están en [`docs/lighthouse/`](docs/lighthouse).

| Métrica | A · [rumboa.mahebo.com](https://rumboa.mahebo.com) | B · [rumboa.mahebo.com/b/](https://rumboa.mahebo.com/b/) |
| --- | --- | --- |
| Rendimiento | **100** | **100** |
| Accesibilidad | **100** | **100** |
| Buenas prácticas | **100** | **100** |
| SEO | 69 * | 69 * |
| First Contentful Paint | 0,9 s | 1,0 s |
| Largest Contentful Paint | 1,2 s | 1,3 s |
| Total Blocking Time | 0 ms | 10 ms |
| Cumulative Layout Shift | 0 | 0 |
| Speed Index | 2,0 s | 1,8 s |
| Peso total de la página | 309 KB | 312 KB |

\* SEO baja solo por la auditoría «la página no se puede indexar», que es intencional: las dos versiones llevan `noindex` porque es un sitio de prueba (ver [SEO y redes](#seo-y-redes)). Todas las demás auditorías de SEO pasan.

- **El motion de B no penaliza el rendimiento.** La foto del hero (el LCP) nunca se anima, las palabras de los títulos vienen partidas desde el HTML para no mover el layout (CLS 0) y el script de motion no bloquea el hilo principal.
- **Incidencia 3 de la landing publicada (más de 4 s de carga):** las dos versiones muestran el contenido principal en 1,2–1,3 s con red móvil simulada y pesan unos 310 KB en total, con imágenes WebP, fuentes de ~9 KB, compresión gzip y caché de un año para los archivos estáticos.

| A | B |
| --- | --- |
| ![Lighthouse mobile de A](docs/lighthouse/lighthouse-mobile-publico-a.png) | ![Lighthouse mobile de B](docs/lighthouse/lighthouse-mobile-publico-b.png) |

Para repetir la medición: `npx lighthouse https://rumboa.mahebo.com/ --form-factor=mobile --view` (y lo mismo con `/b/`), o desde Chrome en una ventana de incógnito: DevTools → Lighthouse → Mobile. No conviene medir el servidor de desarrollo (`pnpm dev`): no minifica ni optimiza imágenes y da números mucho peores.

## Despliegue

- **Código:** [github.com/Maurohebo/Rumboa](https://github.com/Maurohebo/Rumboa), rama `main`.
- **Sitio:** [rumboa.mahebo.com](https://rumboa.mahebo.com) (A) y [rumboa.mahebo.com/b/](https://rumboa.mahebo.com/b/) (B), en Coolify.
- **Build:** `Dockerfile` en dos etapas: compila con Node 22 y pnpm, y sirve el resultado estático con nginx (`nginx.conf`: gzip, caché larga en `/_astro/` y `/fonts/`, HTML sin caché).
- **Variables de build en Coolify:** `SITE_URL` (URL pública) y `FONT_BOLIVAR_400_B64`, `FONT_BOLIVAR_700_B64`, `FONT_BOLIVAR_800_B64` (la tipografía en base64; `scripts/fonts.mjs` la escribe en `public/fonts` antes de compilar).

### Decisiones a revisar antes de producción

- **Autorización de datos marcada por defecto.** Se dejó así para la prueba. La Ley 1581 de protección de datos en Colombia pide autorización expresa, así que en producción debería ir desmarcada.
- **«Conoce otros seguros Rumboa»** apunta a `#seguros`, un destino de ejemplo. El plazo «24 horas hábiles» de la confirmación también es un supuesto.
- **Precarga de datos desde correo:** hoy se recuerdan los datos que la persona ya escribió. En producción, Marketing Cloud podría precargarlos con la clave del contacto, sin poner datos personales en la URL.
