import { canonical } from "@/lib/metadata";
import type { Metadata } from "next";
import { BranchLocations } from "@/components/branch-locations";
import { ContactForm } from "@/components/contact-form";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { contacts } from "@/lib/catalog";
export const metadata: Metadata = { ...canonical("/contacto/"), title: "Contacto y cotizaciones" };
export default function Contacto() {
  return (
    <main id="contenido">
      <section className="category-hero dark">
        <div className="container">
          <p className="eyebrow light">ESTAMOS PARA ASESORARTE</p>
          <h1>
            Tu próximo proyecto
            <br />
            empieza aquí.
          </h1>
          <p>
            Cuéntanos qué necesitas. Prepara tu consulta y envíala directamente
            a nuestro equipo por WhatsApp.
          </p>
        </div>
      </section>
      <section className="section container contact-grid">
        <aside>
          <p className="eyebrow">ATENCIÓN DIRECTA</p>
          <h2>Hablemos.</h2>
          <p>
            También puedes contactar directamente a uno de nuestros asesores.
          </p>
          {contacts.map((c) => (
            <article key={c.wa} className="contact-person">
              <h3>{c.name}</h3>
              <a
                href={"https://wa.me/" + c.wa}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon /> {c.phone}
              </a>
            </article>
          ))}
          <p className="small">
            Disponibilidad y tiempos de respuesta sujetos a confirmación.
          </p>
        </aside>
        <ContactForm />
      </section>
      <BranchLocations />
    </main>
  );
}
