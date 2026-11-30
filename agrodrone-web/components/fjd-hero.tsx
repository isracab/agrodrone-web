import { VideoCategoryHero } from "@/components/video-category-hero";
import videos from "@/data/category-videos.json";
export function FjdHero() {
  return <VideoCategoryHero brand="fjdynamics" variant="fjd" video={videos.fjd.video} poster="/images/fjd-official/at2-max-1.webp" title="Tu campo. Un rumbo preciso." description="Conoce el AT2 MAX: autoguiado, pantalla de 12.1 pulgadas y herramientas para organizar cada pasada." href="#fjd-at2-max" cta="Conocer el AT2 MAX" />;
}
