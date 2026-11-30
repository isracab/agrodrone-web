"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { promociones, formatVigencia } from "@/data/promociones";
import { SiteImage } from "@/components/site-image";
import { QuoteLink } from "@/components/quote-link";
export function PromotionsList() {
  const [today, setToday] = useState(new Intl.DateTimeFormat("en-CA", { timeZone: "America/Mexico_City", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()));
  useEffect(() => {
    const refresh = () => setToday(new Intl.DateTimeFormat("en-CA", { timeZone: "America/Mexico_City", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()));
    refresh(); const timer = setInterval(refresh, 60000); return () => clearInterval(timer);
  }, []);
  const active = today ? promociones.filter(p => today >= p.vigenciaInicio && today <= p.vigenciaFin) : [];
  return <section className="section container promotions-list" aria-label="Promociones disponibles" aria-busy={!today}>
    {!today && <p role="status">Consultando promociones vigentes…</p>}
    {today && !active.length && <p>No hay promociones publicadas en este momento. Consulta las opciones disponibles con un asesor.</p>}
    {active.map(p => <article key={p.id} id={p.id} className="promotion-card" data-whatsapp-origen={"promocion-" + p.id}>
      <div className="promotion-art"><SiteImage src={p.imagen} alt={p.titulo} width="1200" height="1200" loading="lazy" /></div>
      <div className="promotion-copy"><p className="eyebrow">PROMOCIÓN VIGENTE</p><h2>{p.titulo}</h2><p>{p.descripcion}</p>{p.precio && <p className="promotion-price">{p.precio}</p>}<p>Vigencia hasta el {formatVigencia(p.vigenciaFin)}.</p><p className="promotion-terms">Confirma disponibilidad, configuración y condiciones aplicables con nuestro equipo.</p><div className="actions"><QuoteLink product={"la promoción " + p.titulo} message={p.whatsappMensaje}>Consultar esta promoción</QuoteLink><Link className="button outline" href={p.productoLink}>Conocer el equipo</Link></div></div>
    </article>)}
  </section>;
}
