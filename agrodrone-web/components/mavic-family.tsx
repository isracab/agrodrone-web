import products from "@/data/additional-products.json";
import { ProductGallery } from "@/components/product-gallery";
import { QuoteLink } from "@/components/quote-link";
import { publicPath } from "@/lib/site-path";
export function MavicFamily() {
 const models = products.filter(p => p.brand === "dji-enterprise");
 return <section id="mavic-3" className="container section mavic-family">
 <div className="section-heading"><div><p className="eyebrow">INSPECCIÓN TÉRMICA Y VISUAL</p><h2>DJI Mavic 3T</h2></div><p>Cámara térmica y captura visible para documentar e inspeccionar tu operación.</p></div>
 <div className="family-layout"><ProductGallery label="Serie Mavic 3 Enterprise" images={models[0].images.map(i=>({src:i.src,alt:i.caption}))} />
 <div className="variant-grid">{models.map(p=><article key={p.id} id={p.id}><p>{p.summary}</p><ul className="feature-tags">{p.metrics.map(m=><li key={m[1]}>{m[0]} · {m[1]}</li>)}</ul><div className="actions"><QuoteLink product={p.title}>Cotizar {p.title}</QuoteLink><a className="source-link" href={publicPath("/fichas/"+p.id+".pdf")} download>Descargar ficha técnica</a></div><details className="product-details"><summary>Funciones y especificaciones de {p.title}</summary>{p.sections.map(s=><section key={s.title}><h4>{s.title}</h4><p>{s.text}</p></section>)}<dl className="additional-specs">{p.specs.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl><a className="source-link" href={p.specSource} target="_blank" rel="noopener noreferrer">Especificaciones oficiales DJI</a></details></article>)}</div></div>
 </section>;
}
