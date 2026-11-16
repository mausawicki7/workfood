# Workfood — Documento maestro de contexto (para pegarle a otra IA)

> Este archivo describe, con lujo de detalle, todo lo que hoy existe en el sitio `workfood.com.ar` en rediseño (proyecto en `D:\MausaDev\WORKFOOD`): qué es el negocio, cómo está armada la web, qué texto tiene cada sección literalmente, cómo está diseñada visualmente, y con qué stack técnico está construida. Está pensado para que alguien (o alguna IA) sin acceso al código entienda el sitio completo solo leyendo esto. Última actualización: 2026-07-21.

---

## 1. Qué es esta web y a qué se dedica el negocio

**Workfood** es una empresa de **viandas empresariales / catering corporativo B2B** en Buenos Aires, Argentina, con **más de 20 años de trayectoria**. Provee el servicio de almuerzo para comedores de empresa: en vez de que cada empleado traiga o compre su comida, la empresa contrata a Workfood para que entregue viandas (almuerzos) todos los días, ya sea:

- **Puerta a puerta**: se pide con 2 días de antelación para la semana siguiente y llega la totalidad de lo pedido, en envases individuales listos para calentar y servir.
- **Asistida**: una persona de Workfood va físicamente a la oficina, calienta y sirve personalmente a cada empleado (servicio de comedor completo dentro de la empresa).

**Es un sitio 100% B2B, no un ecommerce.** No hay carrito, catálogo de productos individual ni checkout online. El objetivo del sitio es generar **leads**: que quien decide el servicio de comedor en una empresa (RRHH, Office Manager, Gerencia Administrativa) pida una cotización por formulario, WhatsApp o mail. La conversión se mide en consultas/cotizaciones, no en ventas online.

**Marca hermana:** Workfood es del mismo dueño que **Homefood** (`homefood.com.ar`), que sí es un ecommerce B2C de viandas individuales a domicilio para consumidor final. Ambas marcas comparten el mismo sistema de diseño (colores, tipografía, iconografía, tono de voz) pero tienen objetivos de negocio distintos. El sitio de Workfood cruza a Homefood para quien busca comida para su casa, no para su empresa.

**Datos reales del negocio:**
- Dirección: Gral. Juan Lavalle 3781, B1603AUK Villa Martelli, Provincia de Buenos Aires (misma sede que Homefood).
- Teléfono / WhatsApp: +54 9 11 2836-8779.
- Mail: info@workfood.com.ar.
- Portal de clientes propio (para clientes que ya contrataron el servicio, sistema aparte, no forma parte de este rediseño): `clientes.workfood.com.ar`.
- Redes: Instagram (@workfood.arg_empresariales), Facebook (ViandasWork), LinkedIn (homefood-workfood).
- Certificación sanitaria: SENASA.
- Diferenciadores reales confirmados: 11 platos diarios distintos, 500g de comida casera por vianda, cadena de frío, envases aptos para microondas con pan y condimentos incluidos, opciones para celíacos/hipertensos/dietas estrictas, elaboración propia (cocinan ellos mismos, no tercerizan), viandas de prueba antes de contratar, facturación directa a la empresa.

---

## 2. Stack técnico

El sitio se reconstruyó **desde cero**, reemplazando el sitio anterior (WordPress + Divi + Divi Plus). Stack actual:

| Capa | Tecnología |
|---|---|
| Framework | **Astro 7** (`astro.build`) — sitio de HTML estático por defecto ("islands"), sin framework de JS pesado, muy liviano y rápido. |
| Estilos | **Tailwind CSS v4** (configuración CSS-first, vía `@theme` en el CSS, no `tailwind.config.js`) + `@tailwindcss/vite`. |
| Lenguaje | TypeScript (`.astro` + `.ts`), `@astrojs/check` para type-checking. |
| JavaScript en el cliente | Vanilla JS puro, sin librerías (ni React, ni GSAP, ni jQuery) — scripts embebidos en cada componente `.astro` que lo necesita (menú mobile, carrusel de testimonios, validación de formulario, sistema de scroll-reveal). |
| Hosting planeado | Vercel (todavía no desplegado en este momento del proyecto). |
| Envío de formularios | Todavía no conectado a un backend real — hoy el formulario valida en el cliente y muestra un mensaje de éxito local; está pensado para conectarse a un endpoint serverless de Astro que envíe por **Brevo** (mismo proveedor que usa Homefood). |
| CMS | No hay — todo el copy vive directamente en los archivos `.astro` y en archivos de datos TypeScript (`src/data/`). Con 3 páginas de contenido mayormente estático no hace falta headless CMS. |
| Analítica | Todavía no implementada en este rediseño (el sitio viejo tenía Google Tag Manager y Google Ads, pendiente de reconectar). |
| Node requerido | >= 22.12.0 |

No hay WordPress, PHP, base de datos, WooCommerce, ni ningún page builder — es código a mano, componentizado.

---

## 3. Sistema de diseño (design tokens)

Los tokens de diseño se definen en `src/styles/global.css` dentro de un bloque `@theme` de Tailwind v4, portados del mismo sistema de marca ya construido para Homefood (mismo dueño, mismo lenguaje visual, logo propio de Workfood).

### Paleta de color

| Token | Valor hex | Uso |
|---|---|---|
| `--color-base` | `#ffffff` | Fondo general del sitio |
| `--color-cream` | `#f7f5ee` | Fondo alterno de secciones (crema, para alternar con blanco) |
| `--color-ink` | `#1d1d1b` | Texto principal (negro suave) |
| `--color-muted` | `#57657c` | Texto secundario/gris azulado |
| `--color-primary` | `#1e6c4f` | Verde principal de marca |
| `--color-primary-dark` | `#134432` | Verde oscuro (headers, footer, textos destacados) |
| `--color-accent` | `#54ac40` | Verde lima/acento (CTAs, detalles, glow) |
| `--color-accent-soft` | `#e7f2df` | Verde muy claro (fondos de íconos) |
| `--color-rust` | `#c1502e` | Color terracota, uso puntual |

### Tipografía

- **Display (títulos)**: `Fraunces` (serif con personalidad, variable font, pesos 400-700 e itálica 500), fallback `Iowan Old Style`, `Georgia`, serif.
- **Body (texto)**: `Work Sans` (sans-serif, pesos 400-700).
- Ambas se cargan desde Google Fonts.
- Escala de tamaños con nombres semánticos (no numéricos): `text-small` (0.875rem), `text-medium` (1.0625rem), `text-large` (1.5rem), `text-x-large` (clamp fluido 2rem→3.25rem), `text-xx-large` (clamp fluido 2.75rem→4.75rem, usado en H1).

### Otros tokens

- **Radios de borde**: sm 10px, md 18px, lg 28px, full 999px (píldora).
- **Sombras**: 3 niveles (sm/md/lg), todas con tinte verdoso en vez de negro puro (`rgba(19,68,50,...)`), para que las sombras "combinen" con la marca.
- **Easing de animación**: `--ease-hf: cubic-bezier(0.22, 1, 0.36, 1)` — una curva suave tipo "ease-out" pronunciado, usada en casi todas las transiciones del sitio.
- **Anchos de contenedor**: `max-w-content` (760px, para bloques de texto de lectura) y `max-w-wide` (1280px, contenedor general del sitio, usado en header, footer y casi todas las secciones).

### Utilidades de diseño custom (además de Tailwind)

- **`.hf-full-bleed`**: saca una sección del contenedor centrado para que ocupe el ancho completo del viewport (borde a borde), independientemente del ancho de pantalla. Se usa en los heroes.
- **`.hf-glass`**: efecto de vidrio esmerilado (glassmorphism) — fondo blanco translúcido al 14% + `backdrop-filter: blur(16px) saturate(160%)` + borde blanco translúcido + sombra con brillo interior. Solo se usa sobre fondos oscuros/con color (si no, no se nota). Se usa en el hero de Inicio (card de "+20 años" y el botón cruzado a Homefood).
- **Sistema de scroll-reveal** (`.hf-reveal-init` / `.hf-reveal-visible`): fade + rise (aparece con opacidad 0→1 y se desliza 20px hacia arriba) cuando un elemento entra en el viewport al hacer scroll. Es progresivo: si el JS falla o el usuario tiene activado "reducir movimiento" en su sistema operativo, el contenido queda visible directamente, nunca oculto por CSS puro.

---

## 4. Comportamiento e interactividad (JavaScript)

Todo vanilla JS, sin dependencias externas:

1. **Menú mobile** (`Header.astro`): hamburguesa que abre/cierra un panel con la navegación, bloquea el scroll del body mientras está abierto, se cierra con Escape o al cambiar a desktop.
2. **Scroll-reveal genérico** (`ScrollReveal.astro`, se carga una sola vez en el layout base, aplica a todo el sitio): usa `IntersectionObserver`. Cualquier elemento con el atributo `data-reveal` aparece con fade+rise al entrar en pantalla. Un contenedor con `data-reveal-group` hace que sus hijos directos entren en cascada (stagger de 90ms entre uno y otro). Respeta `prefers-reduced-motion`. Una vez que un elemento termina su animación de entrada, el script limpia las clases y estilos inline usados para el efecto (para no interferir con transiciones propias del elemento, como el hover de las cards).
3. **Carrusel de testimonios** (`TestimonialCarousel.astro`): autoplay cada 6 segundos, flechas prev/next, dots de navegación, swipe táctil en mobile, se pausa al hacer hover/focus, respeta reduced-motion.
4. **Formulario de cotización/contacto** (`QuoteForm.astro`): valida en el cliente (`reportValidity()`), y al enviar hoy solo oculta el formulario y muestra un mensaje de agradecimiento (todavía no manda el dato a ningún backend real — pendiente conectar a Brevo).

### Efectos visuales de hover

- **Cards con ícono** (value props, modalidades, etc.): al pasar el mouse se elevan levemente (`translate` hacia arriba) y aparece una sombra difusa verde tipo "glow" detrás — transición suave de 300ms.
- **Botones/CTAs**: escalan levemente (`scale` ~1.02-1.05) al hacer hover.
- **Links de navegación**: cambian de color a verde acento.

---

## 5. Arquitectura de páginas

> **Nota importante de historial**: originalmente el sitio tenía 4 páginas (Inicio, Nosotros, Viandas Empresariales, Contacto), calcada de la estructura del sitio viejo en WordPress. El 2026-07-21 se decidió **eliminar la página "Nosotros" y fusionar lo poco de su contenido que realmente pesaba en la decisión de compra dentro de Inicio y Viandas Empresariales** (el resto — historia institucional, timeline de hitos, valores genéricos de empresa — se descartó por no aportar a la conversión en un sitio B2B). Esta decisión la tomaron en conjunto un agente especializado en SEO y un agente especializado en el negocio de viandas empresariales, y **todavía no fue re-confirmada con el cliente real**, por lo que podría revertirse. Se dejó un redirect 301 de `/nosotros` a `/` por las dudas (la URL vieja ya estaba indexada en Google desde hace 20+ años).

Hoy el sitio tiene **3 páginas** + footer/header globales:

- **`/` — Inicio**: entrada principal, propuesta de valor, split de audiencia (empresa vs. hogar), prueba social, CTA de cotización.
- **`/viandas-empresariales` — Viandas Empresariales**: página de conversión principal — toda la info que un comprador B2B necesita antes de cotizar (modalidades de servicio, diferenciadores, testimonios, objeciones frecuentes) + formulario con selector de cantidad de empleados.
- **`/contacto` — Contacto**: datos de contacto, mapa, formulario simple.

Navegación (idéntica en header y footer, definida en un único lugar — `src/data/site.ts`): **Inicio · Viandas Empresariales · Contacto** + link externo a "Portal de clientes" (`clientes.workfood.com.ar`, no forma parte de este proyecto).

El header tiene además un botón fijo "Pedí tu presupuesto" (visible en desktop) que hoy lleva a `/viandas-empresariales`.

---

## 6. Header (global, en las 3 páginas)

- Barra fija arriba (`sticky top-0`), fondo blanco semitransparente con blur al hacer scroll (`backdrop-blur`), con un borde inferior sutil.
- **Logo de Workfood** a la izquierda (SVG, `/workfood-logo.svg`), clickeable a Inicio. Altura ~72px en mobile, ~88px en desktop.
- **Nav central** (solo desktop): Inicio · Viandas Empresariales · Contacto · Portal de clientes (este último en gris, va a un dominio externo). El link de la página activa se pinta en verde primario.
- **Botón "Pedí tu presupuesto"** a la derecha (solo desktop), píldora verde acento, va a `/viandas-empresariales`.
- **Menú hamburguesa** (solo mobile), abre un panel debajo del header con los mismos links en columna.

---

## 7. Footer (global, en las 3 páginas)

Fondo verde oscuro (`primary-dark`), texto blanco. Grilla de 4 columnas (2 en tablet, 1 en mobile):

1. **Logo** (versión blanca, `/workfood-logo-white.svg`) + texto: *"+20 años llevando almuerzos ricos y equilibrados a comedores de empresa."*
2. **Contacto**: dirección completa, WhatsApp (con el número visible), teléfono (`tel:`), mail.
3. **Navegación**: mismos 3 links que el header (sin Portal de clientes acá).
4. **Más de Workfood**: Portal de clientes, *"¿Buscás viandas para tu hogar? Conocé Homefood"* (link a homefood.com.ar), Instagram, Facebook, LinkedIn.

Abajo, barra final centrada: *"© [año actual] Workfood. Todos los derechos reservados."* (el año se calcula automáticamente).

También hay un **botón flotante de WhatsApp** (círculo verde WhatsApp, esquina inferior derecha, fijo en toda la navegación) que lleva directo al chat.

---

## 8. Página `/` — Inicio (texto e diseño literal)

### Hero (full-bleed, ocupa toda la altura de pantalla visible menos el header)

- Fondo: degradado verde de marca (de `primary-dark` a `primary` y de vuelta a `primary-dark`, diagonal), con dos manchas radiales verde-lima translúcidas superpuestas (arriba-izquierda y abajo-derecha) para dar profundidad.
- Layout: 2 columnas en desktop (1 en mobile), contenido centrado verticalmente.
- **Columna izquierda**:
  - Eyebrow (etiqueta chica, verde acento, mayúsculas): **"Viandas empresariales"**
  - **H1**: **"Almuerzos caseros para el comedor de tu empresa"**
  - Párrafo: *"En Workfood llevamos sabor y nutrición al comedor de tu empresa, con almuerzos caseros listos para disfrutar. Si buscás algo para tu casa, conocé Homefood."*
  - 2 botones lado a lado:
    - **"Almuerzos" → "Viandas empresariales →"** (fondo blanco, texto verde oscuro) — va a `/viandas-empresariales`.
    - **"Viandas" → "Para tu hogar, conocé Homefood →"** (efecto vidrio esmerilado sobre el fondo verde) — va a homefood.com.ar en pestaña nueva.
- **Columna derecha**: card con efecto vidrio esmerilado, ícono de cubiertos, texto **"+20 AÑOS"** y *"resolviendo el almuerzo de empresas en Buenos Aires"* — funciona como placeholder de foto (todavía no hay fotografía real del producto/servicio).
- Todo el texto entra con animación de aparición en cascada (fade + rise) al cargar/hacer scroll.

### Sección "¿Por qué elegirnos?" (fondo crema)

Título centrado: **"¿Por qué elegirnos?"**. Grilla de 4 cards (2 columnas en tablet, 4 en desktop), cada una con ícono circular + título + descripción:

1. **Ícono brújula — "+20 años de trayectoria"** — *"Empezamos como un proyecto familiar y hoy resolvemos el almuerzo de empresas de Buenos Aires todos los días."*
2. **Ícono gorro de chef — "Elaboración propia"** — *"Cocinamos nosotros mismos, sin tercerizar, con el mismo cuidado desde el primer día."*
3. **Ícono reloj — "Puntualidad"** — *"Entregamos en el horario acordado, todos los días, sin sorpresas para tu equipo."*
4. **Ícono hoja — "Precio sin sacrificar calidad"** — *"Ingredientes frescos y menús variados, con una relación precio-calidad pensada para empresas."*

### Sección de testimonios (fondo blanco)

Título centrado: **"Lo que dicen las empresas que ya confían en nosotros"**. Carrusel de testimonios (ver §11 — mismos testimonios en Inicio y Viandas Empresariales).

### Sección de cotización final (fondo blanco)

Card grande fondo crema con 2 columnas: a la izquierda título **"Contanos qué necesita tu empresa"** + descripción *"Sea cual sea el tamaño de tu equipo, te armamos una propuesta de almuerzos a medida. Respondemos por WhatsApp, mail o el formulario."* + botones de WhatsApp y mail directo; a la derecha, el formulario (ver §12). **Sin selector de cantidad de empleados** en esta versión del formulario (esa opción solo aparece en Viandas Empresariales).

---

## 9. Página `/viandas-empresariales` — Viandas Empresariales (texto y diseño literal)

Esta es **la página de conversión principal del sitio** — la que más peso SEO y de venta tiene.

### Hero (mismo tratamiento full-bleed que Inicio, pero sin columna de imagen, solo texto centrado a la izquierda)

- Eyebrow: **"Almuerzos empresariales"**
- H1: **"Viandas empresariales"**
- Subtítulo: *"Más de 20 años acompañando empresas de Buenos Aires con nuestro servicio de almuerzo corporativo, en modalidad puerta a puerta o asistida."*

### Intro + razones (fondo blanco)

Párrafo introductorio: *"Trabajamos con ingredientes frescos y una amplia variedad de menús, con un servicio de almuerzo corporativo puntual pensado para el ritmo de una oficina. Además, tenemos opciones para necesidades alimenticias distintas: celíacos, hipertensos y dietas estrictas."*

Grilla de 4 cards (mismo estilo que "¿Por qué elegirnos?" de Inicio):

1. **Ícono copo de nieve — "Frescura y calidad"** — *"Se preparan el mismo día y se transportan con cámara de frío. Contamos con certificación SENASA."*
2. **Ícono calendario — "Variedad y gestión práctica"** — *"11 platos diarios, envases aptos para microondas con pan y condimentos incluidos, y sistema de gestión de pedidos online."*
3. **Ícono reloj — "Puntualidad y flexibilidad"** — *"Entrega en el horario acordado, todos los días, para que el almuerzo nunca sea un problema."*
4. **Ícono canasta — "500g por vianda"** — *"Cada vianda trae 500g de comida casera, pensada para una porción completa."*

### Sección "Dos formas de recibir tu almuerzo" (fondo crema)

Título: **"Dos formas de recibir tu almuerzo"**, bajada: *"Elegís la modalidad que mejor se adapte a tu empresa."*

Comparación en 2 cards lado a lado:

- **Ícono paquete — "Puerta a puerta"** — *"Se pide con 2 días de antelación para la semana siguiente y llega la totalidad de lo pedido, en envases individuales listos para calentar y servir donde tu empresa lo necesite."*
- **Ícono gorro de chef — "Asistida"** — *"Una persona de Workfood calienta y sirve personalmente a cada empleado, para un servicio de comedor completo dentro de la oficina."*

### Sección de testimonios (fondo blanco)

Título: **"Empresas que ya resolvieron su comedor con nosotros"**. Mismo carrusel que Inicio.

### Sección "Antes de que lo preguntes" (fondo crema)

Título centrado: **"Antes de que lo preguntes"**. 3 cards:

1. **Ícono paquete — "Facturación"** — *"Facturamos directamente a tu empresa, como corresponde a un servicio corporativo."*
2. **Ícono regalo — "Viandas de prueba"** — *"Antes de contratar, podés probar nuestras viandas para conocer el producto real."*
3. **Card sin ícono — "¿Tenés una situación puntual?"** — *"Un evento, una visita, un cambio de última hora: contanos por WhatsApp y te respondemos antes de cotizar."* + link "Escribinos por WhatsApp →".

### Sección de cotización final (fondo blanco)

Título: **"Pedí tu presupuesto"**, descripción: *"Contanos cuántos empleados tiene tu empresa y te armamos una propuesta a medida."* Mismo formulario que Inicio pero **con el selector de cantidad de empleados habilitado** (ver §12).

---

## 10. Página `/contacto` — Contacto (texto y diseño literal)

### Hero

- Eyebrow: **"Viandas empresariales"**
- H1: **"Pedí tu presupuesto"**
- Subtítulo: *"Calidad, puntualidad & precios competitivos."*

### Cuerpo (2 columnas: datos de contacto | formulario)

**Columna izquierda:**
- Dirección (ícono pin): *"Gral. Juan Lavalle 3781, B1603AUK Villa Martelli, Provincia de Buenos Aires"*
- Teléfono/WhatsApp (ícono teléfono): +54 9 11 2836-8779 (linkea al chat de WhatsApp)
- Mail (ícono sobre): info@workfood.com.ar
- **Mapa embebido de Google Maps** (iframe, 360px de alto, con la dirección de arriba).

**Columna derecha:** formulario con título **"Escribinos tu consulta"**, descripción *"Completá el formulario y te respondemos a la brevedad."* — **sin selector de cantidad de empleados**.

---

## 11. Testimonios (contenido real, reutilizado tal cual en Inicio y Viandas Empresariales)

Carrusel con 4 testimonios reales de clientes:

1. **Estudio Kohon**: *"Recomiendo totalmente las viandas de Workfood! Una calidad de 10 y comidas variadas. Incluso hay opciones para personas celíacas, hipertensas o con dietas estrictas."* — 35 viandas diarias con postre.
2. **Starlight**: *"Buenas tardes nos parecen muy buenas y ricas las viandas, saludos."* — (sin detalle de consumo).
3. **Chocolates Industriales — Susana Blanc**: *"De parte de Chocolates Industriales estamos más que conformes con el servicio y con las viandas enviadas."* — 30 viandas diarias hace más de 3 años.
4. **EVA S.A. — Cascotera Vélez Sarsfield S.A. UT**: *"El servicio de comedor es bueno, ofrecen variedad de opciones... Son diligentes en la entrega... siempre están dispuestos a colaborar."* — 85 viandas por día de lunes a lunes, con personal propio para servir.

---

## 12. Formulario de cotización/contacto (componente reutilizado en las 3 páginas, con variantes de copy)

Campos:
- **Nombre y apellido** (texto, obligatorio)
- **Email** (obligatorio)
- **Teléfono** (obligatorio)
- **Cantidad de empleados** (select, obligatorio, **solo aparece en la página Viandas Empresariales**) — opciones: 12 a 19 / 20 a 49 / 50 a 100 / +100.
- **Consulta** (textarea, obligatorio)
- Botón **"Enviar consulta"** (píldora verde acento).

Al lado/arriba del formulario siempre hay 2 accesos directos: botón de **WhatsApp** (verde WhatsApp) y link de **mail directo**.

Estado actual: valida en el navegador y muestra un mensaje de agradecimiento local (*"¡Gracias! Recibimos tu consulta y te vamos a contactar a la brevedad."*) — **todavía no envía el dato a ningún lado** (pendiente de conectar a un backend + Brevo).

---

## 13. Pendientes / decisiones abiertas (para tener en cuenta)

- **Logo definitivo**: hoy se usa el wordmark actual de Workfood (`workfood-logo.svg` / versión blanca para el footer) como placeholder — no está confirmado si se rediseña.
- **Fotografía real**: no hay ninguna foto real del producto, del equipo ni del servicio todavía — los espacios de "imagen" (como la card de +20 años en el hero de Inicio) usan un placeholder con ícono + texto sobre efecto vidrio, a la espera de fotos reales o generadas con IA.
- **Envío de formularios**: falta conectar a Brevo (o el proveedor que se decida) — hoy es 100% cliente, no llega ningún mail real.
- **Analítica**: falta decidir y reconectar Google Tag Manager / Google Ads (el sitio viejo tenía dos contenedores GTM en paralelo, hay que confirmar cuál sigue en uso).
- **Cambio de arquitectura (eliminación de "Nosotros")**: implementado pero **no confirmado con el cliente real todavía** — ver nota en §5.
- **Hosting**: pensado para Vercel, todavía no desplegado en este momento del proyecto (se está trabajando en local con `astro dev`).

---

## 14. Resumen ultra-corto (por si hace falta el contexto mínimo)

Workfood es una empresa argentina de +20 años que provee viandas para comedores de empresa (B2B, no venta online a consumidor final). El sitio nuevo es una landing de 3 páginas (Inicio, Viandas Empresariales, Contacto) construida en Astro + Tailwind CSS v4, sin backend real todavía, cuyo único objetivo es generar cotizaciones vía formulario, WhatsApp o mail. Comparte sistema de diseño (verde + tipografía Fraunces/Work Sans) con su marca hermana Homefood (B2C, ecommerce de viandas a domicilio), a la que cruza desde varios puntos del sitio.
