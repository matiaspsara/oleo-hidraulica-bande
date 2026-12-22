# Landing de Oleohidráulica Bande

Sitio de una página hecho con [Astro](https://docs.astro.build). Se publica en Vercel desde `main`.

- `src/pages/index.astro`: toda la página (textos, estilos y datos para Google).
- `public/`: imágenes, tipografías e íconos.
- `src/assets/fotos/`: fotos reales del taller en tamaño original. La página todavía no las usa.
- `brand/`: folleto, tarjeta y stickers.

## Comandos

| Comando | Qué hace |
|---|---|
| `npm install` | Instala las dependencias |
| `npm run dev` | Abre el sitio en `localhost:4321` |
| `npm run build` | Genera el sitio en `dist/` |

## Fotos provisorias y con qué reemplazarlas

Son de bancos gratuitos (Unsplash y Pexels). Ninguna muestra el taller ni trabajos de Lucho.
Para cambiar una, guardar la real con el mismo nombre y proporción, y corregir su texto `alt` en `src/pages/index.astro`.

| Archivo en `public/img/` | Foto a pedirle a Lucho | Original |
|---|---|---|
| hero.webp y hero-800.webp (4:3) | Una manguera recién prensada, o Lucho en la prensa | https://unsplash.com/photos/a-close-up-view-of-a-yellow-machine-E3mqhLHvfP8 (Tatiana Zhukova) |
| volcador.webp (4:3) | Una hidrogrúa o un volcador que hayan reparado | https://unsplash.com/photos/worker-in-red-supervises-dump-truck-unloading-sand-peVKQQ2w-lg (Luan Fonseca) |
| crique.webp (4:3) | Un crique o una zorra en el banco de trabajo | https://www.pexels.com/photo/14637831/ |
| hidraulicos.webp (4:3) | Conexiones del mostrador | https://www.pexels.com/photo/34874951/ |
| neumaticos.webp (4:3) | Accesorios neumáticos del mostrador | https://unsplash.com/photos/pneumatic-system-with-connected-transparent-tubing-MIkyLTLnKSs (KJ Brix) |
| sellos.webp (4:3) | Sellos del mostrador | https://www.pexels.com/photo/41104600/ |


## Al configurar el dominio propio

Cambiar la dirección en `astro.config.mjs` y en `public/robots.txt`, y dar de alta el sitio en Google Search Console.
