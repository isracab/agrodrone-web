"use client";
import { publicPath } from "@/lib/site-path";
import { useEffect, useState } from "react";
type Choice = "accepted" | "rejected";
const key = "agrodrone-analytics-choice";
declare global {
  interface Window {
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[][] };
  }
}
export function PrivacyControls() {
  const [show, setShow] = useState(false);
  const id = process.env.NEXT_PUBLIC_CLARITY_ID;
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    let choice: string | null = null;
    try {
      choice = localStorage.getItem(key);
    } catch {}
    setShow(!!id && !choice);
    if (choice === "accepted" && id && /^[a-z0-9]+$/i.test(id) && !document.getElementById("clarity-script")) {
      const c: NonNullable<Window["clarity"]> = (...args) => {
        (c.q ??= []).push(args);
      };
      window.clarity = c;
      c("consentv2", { analytics_Storage: "granted", ad_Storage: "denied" });
      const script = document.createElement("script");
      script.id = "clarity-script";
      script.async = true;
      script.src = "https://www.clarity.ms/tag/" + id;
      document.head.appendChild(script);
    }
  }, [id, revision]);
  function choose(choice: Choice) {
    if (choice === "rejected")
      window.clarity?.("consentv2", {
        analytics_Storage: "denied",
        ad_Storage: "denied",
      });
    try {
      localStorage.setItem(key, choice);
    } catch {}
    setShow(false);
    if (choice === "rejected" && window.clarity) window.location.reload();
    else setRevision(n => n + 1);
  }
  if (!id) return null;
  return (
    <>
      <button className="privacy-trigger" onClick={() => setShow(true)}>
        Preferencias de privacidad
      </button>
      {show && (
        <section
          className="cookie-banner"
          aria-label="Preferencias de analítica"
        >
          <div>
            <h2>Tu privacidad, tu decisión.</h2>
            <p>
              {id
                ? "Con tu permiso usamos Microsoft Clarity para entender cómo se utiliza el sitio."
                : "La analítica está desactivada. Puedes guardar tu preferencia para cuando se configure."}{" "}
              <a href={publicPath("/aviso-de-privacidad/")}>Más información</a>
            </p>
          </div>
          <div className="actions">
            <button
              className="button outline"
              onClick={() => choose("rejected")}
            >
              Rechazar analítica
            </button>
            <button className="button" onClick={() => choose("accepted")}>
              Aceptar analítica
            </button>
          </div>
        </section>
      )}
    </>
  );
}
