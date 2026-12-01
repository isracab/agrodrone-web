import { VideoCategoryHero } from "@/components/video-category-hero";
import videos from "@/data/category-videos.json";
export function FjdHero() {
  return <VideoCategoryHero brand="fjdynamics" variant="fjd" video={videos.fjd.video} poster="/images/fjd-official/at2-max-1.webp" title="Tu campo. Un rumbo preciso." description="Autoguiado AT2 MAX, nivelación 3D AL02 y pulverización de precisión ATS: tecnología para cada etapa del trabajo." href="#fjd-at2-max" cta="Conocer los productos" />;
}
