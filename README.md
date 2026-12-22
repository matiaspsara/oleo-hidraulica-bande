# Landing de Oleohidráulica Bande

Sitio de una página hecho con [Astro](https://docs.astro.build). Vercel lo publica desde `main`.

| Comando | Qué hace |
|---|---|
| `npm install` | Instala las dependencias |
| `npm run dev` | Abre el sitio en `localhost:4321` |
| `npm run build` | Genera el sitio en `dist/` |

## Dónde se cambia cada cosa

| Qué | Dónde |
|---|---|
| Teléfono, dirección, mensajes de WhatsApp y enlaces de Google (cómo llegar, ficha y reseñas) | `src/config.ts` |
| Horarios de la tabla, del cartel "Abierto ahora" y de Google | `horarios` en `src/config.ts`. El texto de la portada y el del pie se cambian en `Portada.astro` y `Pie.astro` |
| Fotos y galería de trabajos | `src/data/fotos.ts` |
| Tarjetas de servicios | `src/data/servicios.ts` |
| Textos de cada sección | `src/components/` |
| Dominio | `site` en `astro.config.mjs` |

### Cambiar una foto

1. Guardar el archivo en `src/assets/fotos/`, en JPG y con 1400 px de ancho o más.
2. Cambiar el `import` y el texto `alt` en `src/data/fotos.ts`.

Usar solo fotos propias del taller. Si se ve una etiqueta, una patente o la marca de otro fabricante, recortarla antes: los recortes están en `src/assets/fotos/recortes/`.

Astro genera los tamaños y el formato WebP. Para sumar un trabajo a la galería, agregar una línea a `trabajos`.

### Botón de reseñas

Pegar en `GOOGLE_REVIEW_URL` (`src/config.ts`) el enlace que da el Perfil de Empresa en "Pedir reseñas". Mientras esté vacío, el botón no aparece. No usar el enlace de Maps.

### Datos por confirmar

En `porConfirmar` (`src/config.ts`) hay lugar para experiencia, equipo, taller, garantía y clientes. Cada uno se muestra recién cuando se completa.

## Dominio propio

1. En Vercel, abrir el proyecto y agregar el dominio en Settings > Domains.
2. Cargar en el proveedor del dominio los registros DNS que indica Vercel.
3. Cambiar `site` en `astro.config.mjs`. De ahí salen la URL canónica, el sitemap, `robots.txt`, los datos estructurados y la imagen para compartir.
4. Actualizar el sitio web en el Perfil de Empresa y sumar el dominio en Search Console.

## Medición

**Google Analytics 4:** crear una propiedad y un flujo web en [analytics.google.com](https://analytics.google.com), y pegar el ID (`G-...`) en `GA4_ID`. Sin ID no se carga ningún script. Las señales publicitarias quedan desactivadas.

| Evento | Cuándo se envía |
|---|---|
| `clic_whatsapp` | Clic en WhatsApp. `detalle` dice el servicio y `seccion`, desde dónde |
| `clic_llamar` | Clic en el teléfono |
| `clic_como_llegar` | Clic en "Cómo llegar" |
| `clic_ficha_google` | Clic en "Ver ficha en Google" |
| `ver_seccion` | Primera vez que la persona llega a cada sección |

**Search Console:** agregar el sitio en [search.google.com/search-console](https://search.google.com/search-console), verificarlo y enviar `sitemap-index.xml`.
