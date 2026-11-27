import { ProductGallery } from "@/components/product-gallery";
const images = [
  {
    src: "/images/fjd-kit-product.svg",
    cutout: true,
    alt: "Kit FJD AT2: volante, receptor GNSS y pantalla",
  },
  { src: "/images/fjd-pantalla.webp", alt: "Pantalla de control FJDynamics" },
  {
    src: "/images/fjd-upgrade.webp",
    alt: "Opciones de actualización AT2, AS2 y AH2 a AT2 MAX",
  },
  {
    src: "/images/fjd-guidance.webp",
    alt: "Modos de planificación de rutas y giros del autoguiado FJDynamics",
  },
];
export function FjdPhotoCarousel() {
  return <ProductGallery label="FJDynamics AT2" images={images} />;
}
