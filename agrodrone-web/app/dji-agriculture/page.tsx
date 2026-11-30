import { SiteImage } from "@/components/site-image";
import { canonical } from "@/lib/metadata";
import { VideoCategoryHero } from "@/components/video-category-hero";
import videos from "@/data/category-videos.json";
import { publicPath } from "@/lib/site-path";
import type { Metadata } from "next";
import { agrasProducts, formatKitPrice } from "@/lib/agras-products";
import { QuoteLink } from "@/components/quote-link";
import { ProductGallery } from "@/components/product-gallery";
import { ComparisonTable } from "@/components/comparison-table";
export const metadata: Metadata = { ...canonical("/dji-agriculture/"),
  title: "DJI Agriculture | Drones Agras",
  description:
    "Compara Agras T100, T70P, T55 y T25P. Fotos, fichas técnicas, capacidades y precios públicos de kit. Cotiza con Agrodrone.",
};
export default function Agriculture() {
  return (
    <main id="contenido">
      <VideoCategoryHero brand="dji-agriculture" variant="agriculture" video={videos.agriculture.video} poster="/images/agras-t100-02.jpg" title="El futuro del campo. En tus manos." description="Conoce la familia Agras y encuentra una configuración para las necesidades de tu operación." href="#modelos" cta="Ver modelos" />
      <nav className="product-nav" aria-label="Modelos DJI Agras">
        <div className="container">
          {agrasProducts.map((p) => (
            <a key={p.id} href={"#" + p.id}>
              Agras {p.code}
            </a>
          ))}
        </div>
      </nav>
      <div className="section container"><ComparisonTable /></div>
      <section id="modelos" className="section container agras-catalog">
        <div className="section-heading">
          <div>
            <p className="eyebrow">FAMILIA AGRAS</p>
            <h2>Elige tu próximo equipo.</h2>
          </div>
          <p>
            Explora capacidades, conoce el kit y descarga un resumen técnico de
            cada modelo.
          </p>
        </div>
        {agrasProducts.map((p) => (
          <article className="agras-detail" key={p.id} id={p.id}>
            <div className="agras-detail-top">
              <div className="agras-gallery-column">
                <ProductGallery
                  label={"DJI Agras " + p.code}
                  images={p.images}
                />
                <div className="agras-downloads">
                  <a
                    className="button outline"
                    href={publicPath(p.datasheet)}
                    download={"Ficha-tecnica-DJI-Agras-" + p.code + ".pdf"}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="19"
                      height="19"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      aria-hidden="true"
                    >
                      <path
                        d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Descargar ficha técnica
                  </a>
                  <a
                    className="source-link"
                    href={p.source}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ver en DJI<span className="sr-only"> (otra pestaña)</span>
                  </a>
                  <p>
                    Ficha Agrodrone de 4 páginas con galería, especificaciones
                    oficiales DJI y contactos de asesoría.
                  </p>
                </div>
              </div>
              <div className="agras-main-copy">
                <div className="agras-product-brand"><SiteImage src="/images/agrodrone-mark.svg" alt="Agrodrone" width="100" height="54" loading="lazy" /><p className="eyebrow">DJI AGRICULTURE</p></div>
                <h2>Agras {p.code}</h2>
                <h3>{p.tagline}</h3>
                <p>{p.paragraphs[0]}</p>
                <div className="agras-price-box">
                  <span>
                    {p.price === null
                      ? "PRECIO Y CONFIGURACIÓN"
                      : "PRECIO PÚBLICO DEL KIT"}
                  </span>
                  <strong>{formatKitPrice(p.price)}</strong>
                  <p>
                    {p.price === null
                      ? "Solicita una cotización para confirmar el precio y los componentes del kit."
                      : "El kit incluye los componentes indicados abajo. Accesorios adicionales se cotizan por separado."}
                  </p>
                  <QuoteLink product={"DJI Agras " + p.code}>
                    Cotizar equipo
                  </QuoteLink><p className="small">Consulta promociones vigentes al cotizar.</p>
                </div>
              </div>
            </div>
            <details className="product-details"><summary>Especificaciones, funciones y contenido del kit</summary>
            <dl className="agras-spec-grid">
              {p.specs.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <div className="agras-feature-grid">{p.paragraphs.slice(1).map(t => <p key={t}>{t}</p>)}
              {p.features.map((f) => (
                <section key={f[0]}>
                  <h3>{f[0]}</h3>
                  <p>{f[1]}</p>
                </section>
              ))}
            </div>
            <div className="agras-kit">
              <div>
                <p className="eyebrow">CONFIGURACIÓN COMERCIAL</p>
                <h3>
                  {p.price === null
                    ? "Configura tu equipo"
                    : "¿Qué incluye el kit?"}
                </h3>
              </div>
              <ul>
                {p.kit.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <a className="source-link" href={p.specSource} target="_blank" rel="noopener noreferrer">Especificaciones oficiales DJI</a>
            </details>
          </article>
        ))}
      </section>
      <p className="container small section">Capacidades máximas sujetas a configuración y condiciones de operación. Los accesorios adicionales se cotizan por separado. Confirma disponibilidad, impuestos y condiciones comerciales con un asesor.</p>
    </main>
  );
}
