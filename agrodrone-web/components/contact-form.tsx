"use client";
import enterpriseProducts from "@/data/enterprise-products.json";
import roboticsProducts from "@/data/robotics-products.json";
import { publicPath } from "@/lib/site-path";
import { useState } from "react";
import { salesWhatsAppUrl } from "@/lib/sales";
import { trackWhatsAppContact } from "@/lib/whatsapp-tracking";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
export function ContactForm() {
  const [url, setUrl] = useState("");
  return (
    <form
      className="quote-form"
      data-clarity-mask="true"
      onChange={() => setUrl("")}
      onSubmit={(e) => {
        e.preventDefault();
        const d = new FormData(e.currentTarget);
        const destination = salesWhatsAppUrl(
          `Hola${d.get("nombre") ? ", soy " + d.get("nombre") : ""}. Me interesa ${d.get("equipo")}.${d.get("ubicacion") ? " Mi ubicación es " + d.get("ubicacion") + "." : ""} Mi consulta: ${d.get("mensaje")}`,
        );
        setUrl(destination);
        trackWhatsAppContact("tello", "formulario-contacto");
        window.open(destination, "_blank", "noopener,noreferrer");
      }}
    >
      <h2>Prepara tu consulta</h2>
      <p>
        Este formulario prepara un mensaje. Tú lo envías desde WhatsApp; no se
        guarda en este sitio.
      </p>
      <label htmlFor="nombre">Nombre (opcional)</label>
      <input
        id="nombre"
        name="nombre"
        autoComplete="name"
        maxLength={100}
      />
      <label htmlFor="equipo">Equipo de interés</label>
      <select id="equipo" name="equipo">
        <option>Necesito asesoría</option>
        {[
          "Agras T100", "Agras T70P", "Agras T55", "Agras T25P",
          ...enterpriseProducts.map(p => p.title), "DJI Mavic 3T",
          "FJD AT2", "FJD AT2 MAX", "FJD AL02", "FJD ATS",
          ...roboticsProducts.map(p => p.title),
        ].map((p) => (
          <option key={p}>{p}</option>
        ))}
      </select>
      <label htmlFor="ubicacion">Estado / municipio (opcional)</label>
      <input
        id="ubicacion"
        name="ubicacion"
        autoComplete="address-level2"
        maxLength={150}
      />
      <label htmlFor="mensaje">¿Qué necesitas resolver?</label>
      <textarea
        id="mensaje"
        name="mensaje"
        rows={4}
        required
        maxLength={1500}
      />
      <p className="small">
        Al continuar a WhatsApp, compartirás el mensaje con el asesor que lo
        reciba.{" "}
        <a href={publicPath("/aviso-de-privacidad/")}>
          Consulta la información de privacidad.
        </a>
      </p>
      <button className="button" type="submit">
        <WhatsAppIcon /> Continuar en WhatsApp
      </button>
      <div aria-live="polite">
        {url && (
          <div className="form-result">
            <p>
              Revisa y envía tu mensaje en WhatsApp. Si no se abrió, usa este
              botón.
            </p>
            <a
              className="button"
              href={url}
              data-whatsapp-origen="formulario-contacto"
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon /> Abrir WhatsApp y revisar
            </a>
          </div>
        )}
      </div>
    </form>
  );
}
