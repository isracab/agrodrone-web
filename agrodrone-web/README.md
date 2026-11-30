# Agrodrone México

Sitio Next.js App Router + React + TypeScript + Tailwind, exportado como HTML estático para GitHub Pages y compatible con Cloudflare Pages. Basado en el ZIP de v0 entregado por el usuario.

## Desarrollo

Requiere Node 22+ y pnpm. Ejecuta `pnpm install --frozen-lockfile`, `pnpm dev`. Validación: `pnpm typecheck` y `pnpm build`. El resultado para publicar está en `out/`.

## Cloudflare Pages

Conecta este repositorio desde Workers & Pages → Pages → Import Git repository.

- Directorio raíz: `agrodrone-web` si subes la carpeta de trabajo completa; vacío si este proyecto es la raíz del repositorio.
- Compilación: `pnpm build`.
- Directorio de salida: `out`.
- Node: 22 o superior.
- Variables públicas: `NEXT_PUBLIC_SITE_URL` (URL HTTPS de producción) y, opcionalmente, `NEXT_PUBLIC_CLARITY_ID`.

También puedes subir directamente el contenido de `out/`. No subas `node_modules`, `.next`, `.env` ni el directorio de investigación. El dominio definitivo activa robots e indexación y genera el sitemap; sin esa variable la vista previa queda sin indexación.

## GitHub

Repositorio: https://github.com/isracab/agrodrone-web. Sitio: https://isracab.github.io/agrodrone-web/.

GitHub Actions compila y valida TypeScript. Los cambios a `main` publican automáticamente mediante el entorno `github-pages`; las propuestas de cambio solo validan. El workflow está en `.github/workflows/site.yml` y trabaja sobre `agrodrone-web/`. Configura Pages con GitHub Actions como origen.

Para el sitio de proyecto se compila con `NEXT_PUBLIC_BASE_PATH=/agrodrone-web` y `NEXT_PUBLIC_SITE_URL=https://isracab.github.io/agrodrone-web`. Next.js aplica el prefijo a sus enlaces; `lib/site-path.ts` y `SiteImage` lo aplican a imágenes y descargas. Para Cloudflare o dominio propio, dejar el prefijo vacío.

## Actualizar productos

- Enterprise, Agras y contactos: `lib/catalog.ts`.
- Simulador/comparación heredados del ZIP: `lib/drone-data.ts`. Verificar precios y supuestos antes de lanzamiento; el cálculo no es garantía de rendimiento.
- Imágenes: `public/images/`.
- Portada: `app/page.tsx`.
- Contenido de categorías: `app/dji-agriculture`, `app/dji-enterprise`, `app/fjdynamics`.

Enterprise usa anclas en una sola página. Se conserva la ruta `/productos/fjd-at2/` por compatibilidad. Formulario de contacto: genera un mensaje; el visitante debe revisarlo/enviarlo por WhatsApp. No hay backend ni confirmación ficticia de envío.

## Clarity y privacidad

## Promociones y contacto flotante

`/promociones/` muestra fichas de las ofertas de `data/promociones.ts`, filtradas por las fechas de vigencia en la zona America/Mexico_City. El menú incluye un botón ámbar para acceder; FJDynamics ya no incorpora el carrusel de promociones. Cada oferta abre un mensaje específico a Tello y conserva su origen para los eventos de contacto. El botón flotante global también apunta a Tello y se oculta mientras está visible el panel de consentimiento para evitar superposiciones.

El footer móvil distribuye navegación y contactos en filas completas; los contactos mantienen icono, nombre y teléfono en la misma fila. Las fotografías de T25P y T70P sustituidas utilizan imágenes oficiales ya registradas en `data/agras-datasheets.json`.

Sin ID no se realiza ninguna petición a Clarity. Tras configurar el ID y recompilar, solo se carga después de aceptar analítica. Se usa Consent V2 con publicidad denegada. El formulario está enmascarado, no se mandan identificadores personales y solo se registran eventos de producto. Configura también el enmascaramiento y requisitos de consentimiento en el panel Clarity. Revisa la integración en el proyecto real antes de activarla públicamente.

Antes de publicación pública: completar aviso integral con razón social, domicilio y canal para derechos de datos; confirmar teléfonos del ZIP, precios/disponibilidad y permisos de materiales de fabricante. El sitio no constituye certificación WCAG: incluye navegación por teclado, foco, semántica, movimiento reducido y contraste, con validación manual pendiente de completar.

## Fuentes de imágenes

Los logotipos de marca fueron suministrados por el usuario; las imágenes Agriculture/FJD provienen del ZIP. Las imágenes Enterprise se descargaron de los `og:image` de estas páginas oficiales el 27/11/2026:

- https://enterprise.dji.com/es/matrice-4-series
- https://enterprise.dji.com/es/dock-3
- https://enterprise.dji.com/es/zenmuse-l3
- https://enterprise.dji.com/es/matrice-400
- https://enterprise.dji.com/es/matrice-5t

El usuario declara ser distribuidor autorizado. No se inventan reseñas, cifras de ventas ni clientes.

## Revisión visual: modo oscuro y galerías

- Paleta oscura global, logotipo de inicio reducido y marcas sobre las tarjetas Home.
- Logotipos `*-clean.svg`: contienen la imagen original con un filtro de luminancia a transparencia y vista recortada. Conservan el dibujo original; no dependen de servicios externos ni de un nuevo diseño generado.
- Home muestra “Lo más nuevo” con Matrice 5T y Agras T55. Enterprise mantiene su sección “Próximamente en Agrodrone”.
- Cada equipo Enterprise tiene una imagen de producto y cuatro fotografías/ilustraciones adicionales de su página oficial. Procedencia exacta en `public/images/enterprise/sources.json`. Versiones WebP optimizadas a 1200px.
- Galerías manuales con botones, miniaturas, teclado, anuncio del contador y deslizamiento táctil; sin reproducción automática.
- Página FJDynamics recuperada del ZIP: especificaciones, rendimiento, giros, ISOBUS, señales de corrección, planificación de rutas, temporadas, accesorios y galería.
- Verificado: compilación estática con TypeScript, referencias locales, cinco galerías y viewport móvil de 390px sin desbordamiento horizontal en Enterprise.

## Portada T55 y carruseles laterales

La portada anuncia DJI Agras T55 con la foto original del catálogo. El footer incluye los tres ingenieros del catálogo, el SVG de WhatsApp proporcionado por el usuario e iconos SVG de Instagram/Facebook. Las marcas se muestran en una fila de distribuidores autorizados, según indicación del usuario.

Las galerías ahora tienen solo flechas laterales visibles y un contador oculto para lectores de pantalla. Las fotografías llenan el recuadro con `cover`. Los recortes transparentes originales se representan mediante SVG con el encuadre ajustado al contenido y fondo de estudio neutro; no se alteró la geometría de los productos.

Fondo `public/images/neutral-studio.webp`: generado con la herramienta integrada ImageGen, optimizado a WebP. Prompt: “Photorealistic empty premium industrial photography studio background for displaying agricultural drones and precision equipment on a website. Wide landscape 3:2 composition. Neutral charcoal gray seamless concrete cyclorama, smooth matte floor in foreground and subtle natural transition to wall, soft broad overhead diffused daylight, realistic gentle ambient floor shadow in the central area, no objects, no products, no people, no text, no logo, no props, no strong pattern. Clean understated background, medium gray center fading to dark gray sides, entire scene evenly usable for overlaying transparent official product cutouts. Real photographic materials, not a gradient graphic.”

## Sucursales

`lib/branches.ts` centraliza las tres sucursales. Chihuahua usa la fotografía proporcionada por el usuario y la dirección González Ortega #1144, Morelos, Santa Rosalía de Camargo, Chihuahua. El botón Google Maps abre una búsqueda por esa dirección, sin inventar coordenadas ni un pin verificado. Las otras dos sucursales muestran explícitamente datos pendientes y no tienen enlaces de ubicación ficticios. Añadir nombre, foto, dirección y mapsUrl al recibir sus datos.

El selector de equipos tenía el icono de fondo repetido por un reinicio de propiedades al aplicar el tema oscuro. Se fijaron `background-repeat`, `background-position` y `background-size`; se verificó la selección en escritorio y a 390px de ancho. Footer con cuatro marcas en la misma fila y una sola regla tipográfica para las tres leyendas de distribuidor autorizado. En móvil la fila puede desplazarse horizontalmente dentro de su contenedor.

## Carrusel Home y originales Enterprise

Home tiene tres anuncios manuales con controles laterales, teclado y gesto horizontal: Agras T55, Mavic 3T (inspección térmica y visual) y autoguiado AT2 MAX. Sin rotación automática. Fuente Mavic: https://enterprise.dji.com/es/mavic-3-enterprise. El recorte AT2 MAX conserva el producto de la imagen de actualización suministrada en el ZIP.

Las 25 fotos visibles de Enterprise ahora son JPEG oficiales a su resolución nativa, entre 1904 y 5120 px de ancho. No se usaron miniaturas de 374 px ni ampliación artificial. Se sustituyeron detalles de baja resolución por vistas oficiales mayores. Procedencia en `public/images/enterprise/sources-hq.json`; los originales no se recomprimieron. Se comprobó en navegador una imagen de 5120px representada en un recuadro de 550px y el límite de 25MiB por archivo de Cloudflare Pages.

Sucursales: Morelos es la primera, Chihuahua la segunda. La tercera se retiró del carrusel y las tarjetas. Morelos: Boulevard las Palmas S/N, Colonia Centro, C.P. 62820, Yecapixtla, Morelos. Foto entregada por el usuario. Ambos enlaces Maps son búsquedas por dirección, sin coordenadas inventadas.

Footer compacto: tres logotipos de marcas, sin Agrodrone ni leyendas de distribuidor autorizado y sin desplazamiento horizontal. Explora y Hablemos quedan en columnas, también en móvil. Cada contacto conserva su enlace individual de WhatsApp.

## Catálogo Agras, precios y contacto

`data/agras-products.json` centraliza precios públicos, kits, especificaciones, textos, galerías y enlaces de las fichas Agras. Precios de kit confirmados con los boletines entregados: T100 $556,000; T70P $438,000; T55 $289,000; T25P $199,000 MXN (actualizado por indicación comercial el 30 de noviembre de 2026). Los boletines originales contienen información comercial interna y no se incluyen entre los archivos públicos.

La galería web de cada modelo tiene cuatro imágenes. La ficha PDF ampliada tiene cuatro páginas y comienza con una cuadrícula de cinco fotografías oficiales del modelo. Incluye sistemas de aplicación, especificaciones de aeronave y aplicación, energía, kit público y fuentes DJI enlazadas. Su pie en cada página contiene los tres contactos de WhatsApp y los mismos tres logotipos del footer web.

`data/agras-datasheets.json` contiene la información ampliada y la procedencia exacta de las veinte fotos de las fichas. Las imágenes están en `public/images/agriculture/datasheets/`. `data/company-contacts.json` es la fuente compartida de contactos para la web y los PDF. Los logotipos PDF usan los mismos SVG del footer de la web y el icono WhatsApp mantiene el trazado del SVG aportado.

Los PDF se generan con `scripts/generate-agras-datasheets.py` (Python con ReportLab, Pillow y NumPy), se guardan en `output/pdf/` y se copian a `public/fichas/` para conservar las URL de descarga. El generador comprueba los límites de composición. Tras regenerarlos, renderizar y revisar todas las páginas, comprobar enlaces y compilar el sitio para actualizar `out/`.

`lib/sales.ts` centraliza el destino comercial de todos los botones genéricos de cotización y preparación de mensajes: Ing. Tello Abarca. El formulario abre un borrador en WhatsApp para que el visitante lo revise y envíe. Los contactos personales siguen enlazando a cada ingeniero. Los botones utilizan el SVG de WhatsApp proporcionado por el usuario.

El menú móvil y de tableta usa un botón circular animado, incluye Contacto, cierra con Escape y respeta movimiento reducido. En Contacto, Atención directa precede al formulario. Las tres diapositivas Home llevan su pequeño logotipo de marca.

Validación: compilación estática y TypeScript, galerías de los cuatro modelos, descarga real de PDF, navegación con teclado, vista móvil de 390px y tableta de 850px sin desbordamiento, y 36 enlaces de cotización/promociones dirigidos a Tello Abarca. Las cuatro fichas PDF se renderizaron y revisaron visualmente.

## Videos y fichas Mavic / AT2 MAX

Los banners de Agriculture, Enterprise y FJDynamics enlazan los MP4 del fabricante registrados en `data/category-videos.json` (T100, Matrice 5T y el video AT2 MAX proporcionado). Mantienen imagen de respaldo, reproducción silenciada, control de pausa y respeto a movimiento reducido. Los videos se sirven desde el origen oficial y no se incluyen en el repositorio.

`data/additional-products.json` centraliza las fichas de Mavic 3T y AT2 MAX. `scripts/generate-additional-datasheets.py` genera sus PDF de cuatro páginas usando el diseño y contactos compartidos con Agras; importa el generador Agras sin regenerar sus archivos. Las fuentes exactas de las fotos están en `public/images/enterprise/mavic-3-sources.json` y `public/images/fjd-official/sources.json`.

La página FJDynamics presenta AT2 MAX primero y mantiene el contenido previo de AT2 en una sección identificada por modelo. La URL oficial correcta termina en `fjd-at2-max-auto-steer-system` (sin la letra final adicional del enlace original).

## Dominio propio

Producción: https://agrodrone.com.mx/. Dominio registrado y DNS administrado en Cloudflare; alojamiento y despliegues en GitHub Pages. La compilación usa `NEXT_PUBLIC_BASE_PATH` vacío y `NEXT_PUBLIC_SITE_URL=https://agrodrone.com.mx`. El dominio se asocia en la configuración Pages del repositorio; GitHub Actions no necesita archivo CNAME. `www` se configura como alias y redirige al dominio principal.
