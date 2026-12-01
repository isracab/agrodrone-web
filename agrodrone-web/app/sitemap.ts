import type { MetadataRoute } from "next";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const url = process.env.NEXT_PUBLIC_SITE_URL;
  return url
    ? [
        "/",
        "/dji-agriculture/",
        "/dji-enterprise/",
        "/fjdynamics/",
        "/robotica/",
        "/contacto/",
        "/promociones/",
        "/aviso-de-privacidad/",
      ].map((path) => ({ url: url + path }))
    : [];
}
