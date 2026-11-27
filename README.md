# Agrodrone México

Sitio de Agrodrone: DJI Agriculture, DJI Enterprise y autoguiado FJDynamics.

- Sitio: https://isracab.github.io/agrodrone-web/
- Código de la aplicación: [`agrodrone-web/`](agrodrone-web/)
- Guía de edición y contenido: [`agrodrone-web/README.md`](agrodrone-web/README.md)

## Publicación

Los cambios a `main` se compilan y publican automáticamente en GitHub Pages mediante `.github/workflows/site.yml`. Las propuestas de cambio validan la compilación sin publicar.

El flujo usa Node 22, pnpm 11.25.0 y la exportación estática de Next.js. Las imágenes y PDF respetan el prefijo `/agrodrone-web`. Para Cloudflare Pages o un dominio propio, dejar `NEXT_PUBLIC_BASE_PATH` vacío y definir `NEXT_PUBLIC_SITE_URL` con la URL definitiva.

No se versionan credenciales, variables privadas, boletines internos, investigación ni archivos temporales. Los precios publicados corresponden exclusivamente a los kits públicos autorizados.
