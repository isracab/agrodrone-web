import { publicPath } from "@/lib/site-path";
import { SiteImage } from "@/components/site-image";
import type { Metadata } from "next";
import { agrasProducts, formatKitPrice } from "@/lib/agras-products";
import { QuoteLink } from "@/components/quote-link";
import { ProductGallery } from "@/components/product-gallery";
import { ProductivitySimulator } from "@/components/productivity-simulator";
import { ComparisonTable } from "@/components/comparison-table";
export const metadata: Metadata = {
  title: "DJI Agriculture | Drones Agras",
  description:
    "Compara Agras T100, T70P, T55 y T25P. Fotos, fichas técnicas, capacidades y precios públicos de kit. Cotiza con Agrodrone.",
};
export default function Agriculture() {
  return (
    <main id="contenido">
      <section className="category-hero photo-category">
        <SiteImage
          src="/images/agras-t100-02.jpg"
          alt="Dron agrícola DJI Agras T100"
          fetchPriority="high"
        />
        <div className="container">
          <p className="eyebrow light">DJI AGRICULTURE</p>
          <h1>
            El futuro del campo.
            <br />
            En tus manos.
          </h1>
          <p>
            Conoce la familia Agras y encuentra una configuración para las
            necesidades de tu operación.
          </p>
          <a className="button" href="#modelos">
            Ver modelos
          </a>
        </div>
      </section>
      <nav className="product-nav" aria-label="Modelos DJI Agras">
        <div className="container">
          {agrasProducts.map((p) => (
            <a key={p.id} href={"#" + p.id}>
              Agras {p.code}
            </a>
          ))}
        </div>
      </nav>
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
                <p className="eyebrow">DJI AGRICULTURE</p>
                <h2>Agras {p.code}</h2>
                <h3>{p.tagline}</h3>
                {p.paragraphs.map((t) => (
                  <p key={t}>{t}</p>
                ))}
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
                  </QuoteLink>
                  <QuoteLink
                    className="promotion-note"
                    product={"promociones vigentes para DJI Agras " + p.code}
                  >
                    Consulta promociones vigentes vía WhatsApp
                  </QuoteLink>
                </div>
              </div>
            </div>
            <dl className="agras-spec-grid">
              {p.specs.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <div className="agras-feature-grid">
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
            <p className="agras-conditions">
              Capacidades máximas sujetas a configuración y condiciones de
              operación. Confirma accesorios, disponibilidad y condiciones
              comerciales con un asesor. Consulta las especificaciones y sus
              notas en{" "}
              <a href={p.specSource} target="_blank" rel="noopener noreferrer">
                DJI
              </a>
              .
            </p>
          </article>
        ))}
      </section>
      <div className="simulation-wrap">
        <div className="container">
          <ProductivitySimulator />
          <ComparisonTable />
        </div>
      </div>
    </main>
  );
}
