import { canonical } from "@/lib/metadata";
import { EnterpriseCatalog } from "@/components/enterprise-catalog";
import { VideoCategoryHero } from "@/components/video-category-hero";
import videos from "@/data/category-videos.json";
import type { Metadata } from "next";
export const metadata: Metadata = { ...canonical("/dji-enterprise/"),
  title: "DJI Enterprise",
  description: "Selecciona tu equipo DJI Enterprise y consulta sus funciones, especificaciones oficiales y ficha técnica Agrodrone. Asesoría del Ing. Tello Abarca.",
};
export default function Enterprise() {
  return <main id="contenido">
    <VideoCategoryHero brand="dji-enterprise" variant="enterprise" video={videos.enterprise.video} poster="/images/enterprise/matrice-5t-hq-1.jpg" title="Una misión. La solución precisa." description="Herramientas aéreas para observar, medir y tomar decisiones. Explora nuestra selección para trabajo profesional." href="#equipos-enterprise" cta="Conocer los equipos" />
    <EnterpriseCatalog />
  </main>;
}
