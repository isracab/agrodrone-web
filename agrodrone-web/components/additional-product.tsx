import products from "@/data/additional-products.json";
import { ProductGallery } from "@/components/product-gallery";
import { QuoteLink } from "@/components/quote-link";
import { publicPath } from "@/lib/site-path";
export function AdditionalProduct({ id }: { id: string }) {
  const p = products.find(p => p.id === id);
  if (!p) return null;
  return <article id={id} className="additional-product product-feature">
    <div><ProductGallery label={p.title} images={p.images.map((i, index) => ({cutout: p.id === "fjd-at2-max" && index === 0, src:i.src, alt:i.caption + " - " + (p.brand === "fjdynamics" ? p.title : "Serie Mavic 3 Enterprise")}))} /><div className="agras-downloads"><a className="button outline" href={publicPath("/fichas/" + p.id + ".pdf")} download={p.id + "-ficha-tecnica.pdf"}>Descargar ficha técnica</a><p>{p.pdfDescription || "Ficha Agrodrone de 4 páginas con imágenes, funciones, especificaciones y contactos."}</p></div></div>
    <div><p className="eyebrow">{p.brand === "fjdynamics" ? "FJDYNAMICS · " + p.category : "DJI ENTERPRISE · LÍNEA MAVIC 3"}</p><h2>{p.title}</h2><p>{p.summary}</p><ul className="feature-tags">{p.metrics.map(m => <li key={m[1]}>{m[0]} · {m[1]}</li>)}</ul><details className="product-details"><summary>Funciones y especificaciones</summary>{p.sections.map(s => <div className="additional-feature" key={s.title}><h3>{s.title}</h3><p>{s.text}</p></div>)}    <dl className="additional-specs">{p.specs.map(([name,value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>{p.brand === "fjdynamics" && <ul className="product-notes">{p.notes.map(note => <li key={note}>{note}</li>)}</ul>}</details><div className="actions"><QuoteLink product={p.title}>Cotizar {p.title}</QuoteLink><a className="source-link" href={p.specSource.startsWith("/") ? publicPath(p.specSource) : p.specSource} target="_blank" rel="noopener noreferrer">Información oficial<span className="sr-only"> (otra pestaña)</span></a></div></div>

  </article>;
}
