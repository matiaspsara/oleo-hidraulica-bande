# Pendientes para lanzar la página

Esta lista es para vos, dueño del taller. Algunas cosas hay que confirmarlas antes de publicar y otras harían la página más fuerte. Lo que no está confirmado lo dejamos afuera de la página a propósito: preferimos no poner nada antes que poner algo que no sea cierto.

## 1. Datos para confirmar

- [ ] **Código postal** del taller (Av. Libertador 2241, Moreno). Ahora no figura.
- [ ] **Ubicación exacta en el mapa.** El botón "Cómo llegar" busca la dirección en Google Maps. Probalo en el celular y fijate que el pin caiga en la puerta del taller. Si no cae, pasanos el link de Google Maps del taller.
- [ ] **WhatsApp.** Tocá "Consultar por WhatsApp" desde otro celular y confirmá que abre el chat del 11-6800-0989 con el mensaje ya escrito.
- [ ] **Feriados.** La página no sabe de feriados: muestra el horario normal y "Los feriados pueden cambiar: consultá por WhatsApp". Si en los feriados siempre cierran, o siempre abren medio día, podemos ponerlo.

## 2. Datos que harían más fuerte la página

Si alguno de estos es cierto y querés que figure, avisanos. Sin tu confirmación no se pone.

- [ ] Años trabajando en el rubro.
- [ ] Marcas de mangueras, terminales o sellos que tienen.
- [ ] Medidas de mangueras y presiones con las que trabajan (por ejemplo, de qué diámetro a qué diámetro).
- [ ] Si hacen trabajos en el lugar: van a buscar el equipo o reparan en la obra o en el campo.
- [ ] Zonas o localidades donde trabajan (por ejemplo, si atienden clientes de otros partidos de zona oeste).
- [ ] Formas de pago (efectivo, transferencia, tarjeta, Mercado Pago).
- [ ] Si hacen factura A o B.
- [ ] Garantía de los trabajos.

Más adelante, si hay contenido real para llenarlas, podría convenir una página aparte para **mangueras** (medidas, presiones, tipos de terminales, mangueras de A/C y dirección, fotos de la prensa) y otra para **cilindros** (tipos de reparación, cambio de sellos, rectificado de vástago, fabricación a medida, fotos de trabajos). Sin ese contenido, páginas extra no ayudan y es mejor una sola página fuerte.

## 3. Fotos

Ya usamos cuatro fotos del taller: el cilindro en la morsa (`cilindros`), la prensa de banco (`criques`), el interior con estanterías (`taller-1`) y el pistón en el torno (`taller-2`).

- [ ] **Confirmar que la foto de la prensa es del taller.** Tiene piso de cerámica y un cartel de ofertas al fondo (lo difuminamos), distinto del resto de las fotos. Si es de otro lugar, la sacamos.

Faltan estas. Apaisadas (celular acostado), con buena luz, sin patentes de clientes ni caras que no quieran salir. Mejor varias de cada una para elegir. Mandalas como JPG (si es iPhone, compartiéndolas por WhatsApp ya se convierten).

| Archivo | Qué sacar |
|---|---|
| `mangueras` | Mangueras hidráulicas con los terminales prensados, recién armadas. Ninguna de las fotos actuales muestra esto. |
| `hero` | Mangueras armadas o un cilindro de cerca, con fondo oscuro. Es la foto más importante: va arriba de todo. |
| `hidrogruas` | Una hidrogrúa, volcador o batea que hayan reparado (sin la patente). |
| Extra | El frente del taller, con el número a la vista (ayuda a que la gente lo encuentre). |
| Extra | La prensa de armar mangueras. |
| Opcional | Un crique carro o una zorra sin marcas grandes a la vista (la de las fotos actuales tiene el logo del fabricante en grande). |

## 4. Pasos para el lanzamiento

1. [ ] Reemplazar las siete fotos de muestra por las del taller (ver "Cambiar las fotos" en `README.md`) y marcar cada una con `demo: false` en `src/data/fotos.ts`.
2. [ ] Poner `DEMO = false` en `src/config.ts`. Con eso se saca el `noindex` y Google puede indexar la página.
3. [ ] Comprar o conectar el dominio y publicar la carpeta `dist` en el hosting.
4. [ ] Poner el dominio en `SITE_URL` (`src/config.ts`; hoy está la URL provisoria de Vercel) y volver a compilar.
5. [ ] Validar los datos estructurados en <https://search.google.com/test/rich-results> y <https://validator.schema.org> con la dirección real.
6. [ ] Dar de alta el sitio en Google Search Console y enviar el sitemap (`https://tu-dominio/sitemap-index.xml`).

## 5. Perfil de Empresa en Google (Google Maps)

Es lo que más clientes trae en búsquedas como "mangueras hidráulicas Moreno".

1. [ ] Buscar el taller en Google Maps. Si ya aparece, reclamarlo ("¿Sos el propietario?"). Si no aparece, crearlo en <https://business.google.com>.
2. [ ] Que el nombre, la dirección, el teléfono y el horario sean **exactamente** los de la página: "Oleo Hidráulica Bande", "Av. Libertador 2241, Moreno", "11-6800-0989", lunes a viernes de 8:30 a 12:00 y de 14:00 a 17:00, sábados de 8:30 a 12:00.
3. [ ] Elegir la categoría más parecida (por ejemplo "Proveedor de equipos hidráulicos" o "Servicio de reparación de equipos hidráulicos") y sumar categorías secundarias si corresponden.
4. [ ] Cargar los servicios (los ocho de la página) y fotos reales: frente, interior, trabajos.
5. [ ] Poner el link de la página web en el perfil.
6. [ ] Pedirles a clientes reales que dejen una reseña. Nada de reseñas pagas o inventadas: Google las borra y puede penalizar el perfil.
