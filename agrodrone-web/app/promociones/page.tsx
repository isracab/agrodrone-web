import { canonical } from "@/lib/metadata";
import type { Metadata } from "next";
import { PromotionsList } from "@/components/promotions-list";
export const metadata: Metadata = { ...canonical("/promociones/"), title: "Promociones vigentes", description: "Explora las promociones de Agrodrone y consulta configuración, disponibilidad y condiciones con un asesor." };
export default function Promotions() {
  return <main id="contenido"><section className="category-hero dark"><div className="container"><p className="eyebrow">OPORTUNIDADES AGRODRONE</p><h1>Promociones vigentes.</h1><p>Encuentra una opción para tu operación y habla con nosotros sobre la promoción que te interesa.</p></div></section><PromotionsList /></main>;
}
