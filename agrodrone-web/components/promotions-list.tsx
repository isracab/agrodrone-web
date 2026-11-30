"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { promociones, novedades, formatVigencia, type Promocion } from "@/data/promociones";
import { SiteImage } from "@/components/site-image";
import { QuoteLink } from "@/components/quote-link";
import { publicPath } from "@/lib/site-path";

function mexicoDate() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Mexico_City", year: "numeric", month: "2-digit", day: "2-digit",
  }).format(new Date());
}

type Card = Pick<Promocion, "id" | "titulo" | "descripcion" | "imagen" | "whatsappMensaje" | "productoLink"> & {
  precio?: string;
  vigenciaFin?: string;
};

function PosterCard({ item, promotion }: { item: Card; promotion: boolean }) {
  return (
    <article id={item.id} className="promotion-card" data-whatsapp-origen={item.id}>
      <figure className="promotion-poster">
        <a className="promotion-art" href={publicPath(item.imagen)} target="_blank" rel="noopener noreferrer" aria-label={"Ampliar cartel de " + item.titulo + " (otra pestaña)"}>
          <SiteImage src={item.imagen} alt={item.titulo} width="1672" height="941" sizes="(max-width: 800px) 100vw, 50vw" loading="lazy" />
        </a>
        <figcaption>Amplía el cartel para ver todos los detalles.</figcaption>
      </figure>
      <div className="promotion-copy">
        <p className="eyebrow">{promotion ? "PROMOCIÓN VIGENTE" : "NOVEDAD EN AGRODRONE"}</p>
        <h2>{item.titulo}</h2>
        <p>{item.descripcion}</p>
        {item.precio && <p className="promotion-price">{item.precio}</p>}
        {promotion && item.vigenciaFin && <p>Vigencia hasta el {formatVigencia(item.vigenciaFin)}.</p>}
        <div className="actions">
          <QuoteLink product={item.titulo} message={item.whatsappMensaje}>
            {promotion ? "Consultar promoción" : "Consultar T55"}
          </QuoteLink>
          <Link className="source-link" href={item.productoLink}>Conocer el equipo</Link>
        </div>
      </div>
    </article>
  );
}

export function PromotionsList() {
  const [today, setToday] = useState(mexicoDate);
  useEffect(() => {
    const refresh = () => setToday(mexicoDate());
    refresh();
    const timer = setInterval(refresh, 60000);
    return () => clearInterval(timer);
  }, []);
  const active = promociones.filter(p => today >= p.vigenciaInicio && today <= p.vigenciaFin);
  return (
    <section className="section container promotions-list" aria-label="Promociones y novedades disponibles">
      {novedades.map(item => <PosterCard key={item.id} item={item} promotion={false} />)}
      {!active.length && <p>No hay promociones vigentes publicadas. Consulta las opciones disponibles con un asesor.</p>}
      {active.map(item => <PosterCard key={item.id} item={item} promotion />)}
      <p className="promotion-terms">Confirma disponibilidad, componentes del kit y condiciones comerciales con nuestro equipo. Los accesorios mostrados pueden variar según la configuración.</p>
    </section>
  );
}
