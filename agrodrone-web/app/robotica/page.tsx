import type { Metadata } from "next";
import { canonical } from "@/lib/metadata";
import products from "@/data/robotics-products.json";
import { CatalogProductCard } from "@/components/catalog-product";

export const metadata: Metadata = {
  ...canonical("/robotica/"),
  title: "Robótica",
  description: "Conoce Unitree Go2-W, Go2 EDU y AeroClean T50. Robótica móvil y limpieza aérea con asesoría del ingeniero Tello Abarca.",
};

export default function Robotics() {
  return <main id="contenido">
    <section className="container robotics-intro">
      <p className="eyebrow">MOVILIDAD · INVESTIGACIÓN · LIMPIEZA AÉREA</p>
      <h1>Robótica</h1>
      <p>Explora nuevas formas de recorrer, observar y trabajar. Encuentra la plataforma y la configuración que acompañan tu proyecto con asesoría del ingeniero Tello Abarca.</p>
    </section>
    <nav className="product-nav" aria-label="Productos de Robótica"><div className="container">{products.map(p => <a key={p.id} href={"#" + p.id}>{p.title}</a>)}</div></nav>
    <section className="container" aria-label="Catálogo de Robótica">{products.map(p => <CatalogProductCard key={p.id} product={p} />)}</section>
  </main>;
}
