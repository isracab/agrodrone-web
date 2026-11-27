"use client";
import { publicPath } from "@/lib/site-path";
import { useState } from "react";
import { salesWhatsAppUrl } from "@/lib/sales";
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
          `Hola, soy ${d.get("nombre")}. Me interesa ${d.get("equipo")}. Mi ubicación es ${d.get("ubicacion")}. Mi consulta: ${d.get("mensaje")}`,
        );
        setUrl(destination);
        window.open(destination, "_blank", "noopener,noreferrer");
      }}
    >
      <h2>Prepara tu consulta</h2>
      <p>
        Este formulario prepara un mensaje. Tú lo envías desde WhatsApp; no se
        guarda en este sitio.
      </p>
      <label htmlFor="nombre">Nombre</label>
      <input
        id="nombre"
        name="nombre"
        autoComplete="name"
        required
        maxLength={100}
      />
      <label htmlFor="equipo">Equipo de interés</label>
      <select id="equipo" name="equipo">
        <option>Necesito asesoría</option>
        {[
          "Agras T100",
          "Agras T70P",
          "Agras T55",
          "Agras T25P",
          "Serie Matrice 4",
          "DJI Dock 3",
          "Zenmuse L3",
          "Matrice 400",
          "Matrice 5T",
          "FJD AT2",
          "FJD AT2 MAX",
          "Mavic 3 Enterprise",
        ].map((p) => (
          <option key={p}>{p}</option>
        ))}
      </select>
      <label htmlFor="ubicacion">Estado / municipio</label>
      <input
        id="ubicacion"
        name="ubicacion"
        autoComplete="address-level2"
        required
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
        <WhatsAppIcon /> Preparar mensaje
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
