import { AdditionalProduct } from "@/components/additional-product";
import { VideoCategoryHero } from "@/components/video-category-hero";
import videos from "@/data/category-videos.json";
import type { Metadata } from "next";
import { enterpriseGalleryDescriptions } from "@/lib/enterprise-galleries";
import { enterprise } from "@/lib/catalog";
import { ProductGallery } from "@/components/product-gallery";
import { QuoteLink } from "@/components/quote-link";
export const metadata: Metadata = {
  title: "DJI Enterprise",
  description:
    "Explora Matrice 4, Dock 3, Zenmuse L3 y Matrice 400. Próximamente en Agrodrone: Matrice 5T.",
};
export default function Enterprise() {
  return (
    <main id="contenido">
      <VideoCategoryHero brand="dji-enterprise" variant="enterprise" video={videos.enterprise.video} poster="/images/enterprise/matrice-5t-hq-1.jpg" title="Una misión. La solución precisa." description="Herramientas aéreas para observar, medir y tomar decisiones. Explora nuestra selección para trabajo profesional." href="#equipos-enterprise" cta="Conocer los equipos" />

      <nav id="equipos-enterprise" className="product-nav" aria-label="Equipos DJI Enterprise">
        <div className="container">
          <a href="#mavic-3">Mavic 3 Enterprise</a>
          {enterprise.map((p) => (
            <a href={"#" + p.id} key={p.id}>
              {p.upcoming ? "Próximamente: " : ""}
              {p.name}
            </a>
          ))}
        </div>
      </nav>
      <section id="mavic-3" className="container"><div className="section-heading mavic-heading"><div><p className="eyebrow">DOS HERRAMIENTAS PARA TU MISIÓN</p><h2>Línea Mavic 3 Enterprise</h2></div><p>Compara Mavic 3E y Mavic 3T: fotos, capacidades y fichas técnicas descargables.</p></div><AdditionalProduct id="dji-mavic-3e" /><AdditionalProduct id="dji-mavic-3t" /></section>
      <div className="container">
        {enterprise.map((p) => (
          <section
            id={p.id}
            key={p.id}
            className={"product-feature " + (p.upcoming ? "upcoming" : "")}
          >
            <ProductGallery
              label={p.name}
              images={[1, 2, 3, 4, 5].map((n) => ({
                src: "/images/enterprise/" + p.slug + "-hq-" + n + ".jpg",
                alt: enterpriseGalleryDescriptions[p.slug][n - 1],
              }))}
            />
            <div>
              <p className="eyebrow">{p.category}</p>
              <h2>{p.name}</h2>
              <h3>{p.headline}</h3>
              <p>{p.description}</p>
              <ul className="feature-tags">
                {p.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <p className="applications">{p.applications}</p>
              <div className="actions">
                <QuoteLink product={p.name}>
                  {p.upcoming
                    ? "Consultar próxima disponibilidad"
                    : "Cotizar " + p.name}
                </QuoteLink>
                <a
                  className="source-link"
                  href={"https://enterprise.dji.com/es/" + p.slug}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ficha oficial DJI
                  <span className="sr-only"> (otra pestaña)</span>
                </a>
              </div>
            </div>
          </section>
        ))}
      </div>
      <section className="cta-block">
        <div className="container">
          <p className="eyebrow light">HABLEMOS DE TU PROYECTO</p>
          <h2>¿Qué necesitas resolver?</h2>
          <p>
            Encuentra una configuración para tu misión con ayuda de un asesor.
          </p>
          <QuoteLink product="una solución DJI Enterprise">
            Recibir asesoría
          </QuoteLink>
        </div>
      </section>
    </main>
  );
}
