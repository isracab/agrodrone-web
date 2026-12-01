import { publicPath } from "@/lib/site-path";
import { ProductGallery } from "@/components/product-gallery";
import { QuoteLink } from "@/components/quote-link";

export type CatalogProduct = {
  id: string;
  title: string;
  category: string;
  summary: string;
  metrics: string[][];
  sections: { title: string; text: string }[];
  specs: string[][];
  source: string;
  images: { src: string; alt: string }[];
  notes: string[];
  catalogName?: string;
  pdf?: string;
  pdfModel?: string;
};

export function CatalogProductCard({ product: p }: { product: CatalogProduct }) {
  return (
    <article id={p.id} className="additional-product product-feature">
      <div><ProductGallery label={p.title} images={p.images.map(image => ({ ...image, contain: !p.source.includes("dji.com") }))} />
        {p.pdf && <div className="agras-downloads"><a className="button outline" href={publicPath(p.pdf)} download>Descargar ficha Agrodrone</a><p>Ficha técnica del {p.pdfModel || p.title}. {p.catalogName ? "Los componentes del paquete comercial se confirman con Tello." : "Información basada en especificaciones oficiales DJI."}</p></div>}
      </div>
      <div>
        <p className="eyebrow">{p.category}</p>
        <h2>{p.title}</h2>
        <p>{p.summary}</p>
        <ul className="feature-tags">
          {p.metrics.map(([value, label]) => <li key={label}>{value} · {label}</li>)}
        </ul>
        <details className="product-details">
          <summary>Funciones y especificaciones</summary>
          {p.sections.map(section => (
            <div className="additional-feature" key={section.title}>
              <h3>{section.title}</h3><p>{section.text}</p>
            </div>
          ))}
          <dl className="additional-specs">
            {p.specs.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
          {p.notes.length > 0 && <ul className="product-notes">{p.notes.map(note => <li key={note}>{note}</li>)}</ul>}
        </details>
        <div className="actions">
          <QuoteLink product={p.catalogName || p.title} message={"Hola, Ing. Tello Abarca. Me interesa " + (p.catalogName || p.title) + ". ¿Me puede asesorar sobre la configuración y compartir una cotización?"}>Cotizar con Ing. Tello</QuoteLink>
          <a className="source-link" href={p.source} target="_blank" rel="noopener noreferrer">
            {p.source.includes("dji.com") ? "Información oficial DJI" : p.source.includes("unitree.com") ? "Información oficial Unitree" : "Información de Foxtech"}
            <span className="sr-only"> (otra pestaña)</span>
          </a>
        </div>
      </div>
    </article>
  );
}
