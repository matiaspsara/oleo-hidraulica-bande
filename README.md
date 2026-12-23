# Oleo Hidráulica Bande: landing page

Sitio de una sola página hecho con [Astro](https://astro.build) (salida estática, TypeScript, CSS puro). Sin frameworks de interfaz y con un único script chico (estado "abierto ahora", barra móvil y eventos). La página funciona completa con JavaScript desactivado.

## Correr y compilar

Requiere Node 22.23 o superior (probado con Node 24).

```bash
npm install
npm run dev            # servidor local en http://localhost:4321
npm run build          # genera dist/
npm run preview        # sirve dist/ para revisarlo
npm run test:horarios  # prueba la lógica de abierto/cerrado
```

El build avisa en la terminal:

- **MODO DEMO activo**: mientras `DEMO` sea `true`, todas las páginas llevan `noindex` y se listan las fotos que siguen siendo de muestra.
- **SITE_URL provisoria**: mientras la URL sea la de Vercel (`https://oleo-hidraulica-bande.vercel.app`) o example.com, hasta cargar el dominio propio.

## Publicar

`dist/` es un sitio estático: sirve en cualquier hosting estático (Netlify, Cloudflare Pages, Vercel, GitHub Pages, un hosting común por FTP).

- Comando de build: `npm run build`
- Carpeta a publicar: `dist`
- Variables opcionales: `SITE_URL=https://dominio-real` y `DEMO=false` (también se pueden fijar en `src/config.ts`).

El 404 está en `dist/404.html`. La mayoría de los hostings lo toman solos.

## Dónde cambiar cada cosa

| Qué | Archivo |
|---|---|
| Nombre, teléfono, email, dirección | `src/data/negocio.ts` → `NEGOCIO` |
| Horarios (lógica de abierto/cerrado y JSON-LD) | `src/data/negocio.ts` → `HORARIO` |
| Horarios como se muestran en la página | `src/data/negocio.ts` → `HORARIO_VISIBLE` y `HORARIO_RESUMEN` |
| Servicios: títulos, textos, mensajes de WhatsApp, orden | `src/data/negocio.ts` → `SERVICIOS` |
| Preguntas frecuentes | `src/data/negocio.ts` → `PREGUNTAS` |
| Modo demo, dominio, tratamiento de color de fotos | `src/config.ts` → `DEMO`, `SITE_URL`, `TRATAR_FOTOS` |
| Datos de cada foto (alt, recorte, fuente) | `src/data/fotos.ts` |
| Link de "Cómo llegar", ficha de Google Maps y coordenadas | `src/data/negocio.ts` → `NEGOCIO.mapa` |
| Colores y tipografía | `src/styles/global.css` (variables en `:root`) |

Los links de WhatsApp, teléfono, mapa y email, el pie de página y los datos estructurados (JSON-LD) salen de esos archivos: si cambia el teléfono, se cambia en un solo lugar.

Si cambian los horarios, actualizá `HORARIO`, `HORARIO_VISIBLE`, `HORARIO_RESUMEN` y la respuesta de los sábados en `PREGUNTAS`, y corré `npm run test:horarios` (los casos esperados están en `scripts/test-horarios.ts`).

## Analítica

Los links de contacto llevan `data-event="accion:seccion[:servicio]"`, por ejemplo `whatsapp:servicios:mangueras-hidraulicas`. El script los reenvía a Google Analytics (`gtag`), Plausible o Google Tag Manager (`dataLayer`) si alguno está instalado. Si no hay ninguno, no hace nada. El sitio no instala analítica ni cookies.

## Cambiar las fotos

Hoy hay cuatro fotos reales del taller (`cilindros`, `criques`, `taller-1`, `taller-2`) y tres de muestra de Pexels (`hero`, `mangueras`, `hidrogruas`). Se reemplazan sin tocar código.

| Archivo | Dónde va | Qué tiene que mostrar |
|---|---|---|
| `hero` | Arriba de todo | Mangueras o un cilindro de cerca, con fondo oscuro |
| `mangueras` | Servicio de mangueras | Mangueras hidráulicas con terminales prensados |
| `cilindros` | Servicio de cilindros | Un cilindro hidráulico en el banco o en una máquina |
| `hidrogruas` | Servicio de hidrogrúas y volcadores | Una hidrogrúa o un volcador |
| `criques` | Servicio de criques y prensas | Un crique, una zorra o una prensa |
| `taller-1` | El taller | El interior del taller, sin carteles |
| `taller-2` | El taller | Herramientas, piezas o manos trabajando el metal |

Pasos:

1. Sacá la foto con el celular, apaisada y con buena luz.
2. Guardala en `src/assets/fotos/` con el nombre del espacio y la extensión que tenga: `mangueras.jpg`, `hero.jpeg`, `taller-1.png` o `.webp`. **Borrá la foto vieja de ese espacio**: si hay dos archivos con el mismo nombre, el build se frena y avisa.
3. No hace falta achicarla ni girarla: el build recorta, achica y convierte solo, y respeta la rotación del celular.
4. Las fotos de iPhone en **HEIC no sirven**. Exportalas como JPG primero (en el iPhone: Ajustes > Cámara > Formatos > "Más compatible", o compartila por WhatsApp o mail, que la convierte).
5. En `src/data/fotos.ts`, en ese espacio: cambiá `alt` por lo que se ve en la foto, poné `demo: false` y actualizá `fuente` y `licencia` (por ejemplo "Foto del taller" y "Propia"). Si el recorte corta algo importante, cambiá `foco` (`'top'`, `'bottom'`, `'left'`, `'right'`, etc.).
6. Corré `npm run build` y revisá cómo quedó.
7. Con las siete reemplazadas, poné `DEMO = false` en `src/config.ts` (o `DEMO=false npm run build`). Si queda alguna foto de muestra, el build falla y dice cuál.
8. Con fotos reales podés apagar el filtro de color común: `TRATAR_FOTOS = false` en `src/config.ts`.

La foto del frente del taller es opcional: guardala como `src/assets/fotos/frente.jpg` y aparece en "Horarios y ubicación". Si no está, no se muestra nada y el build no falla.

Para sumar una tercera o cuarta foto del taller: agregá `'taller-3'` a `SLOTS` y sus datos a `FOTOS` en `src/data/fotos.ts`, y poné el archivo `taller-3.jpg`. La grilla se acomoda sola.

## Estructura

```
src/
  config.ts              DEMO, SITE_URL, TRATAR_FOTOS
  data/negocio.ts        datos del negocio (única fuente de verdad)
  data/fotos.ts          datos de las fotos
  assets/fotos/          las siete fotos (por nombre de archivo)
  assets/marca/          emblema recortado del logo
  components/            Header, Hero, Servicios, ComoPedir, Taller, Horarios, Faq, Footer, BarraMovil, Foto, Icono
  layouts/Base.astro     <head>, SEO, Open Graph, JSON-LD
  lib/                   links, horario, fotos, JSON-LD, validación de fotos
  scripts/main.ts        el único JavaScript del navegador
  pages/                 index, 404, robots.txt
public/                  favicons, manifest, fuentes, imagen para compartir
brand/                   archivos originales (logo, folleto, ilustraciones SVG de muestra)
scripts/test-horarios.ts prueba de abierto/cerrado
```
