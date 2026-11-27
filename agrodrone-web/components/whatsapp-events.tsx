"use client";
import { useEffect } from "react";

export function WhatsAppEvents() {
  useEffect(() => {
    function annotate(a: HTMLAnchorElement) {
      if (!a.href.startsWith("https://wa.me/")) return;
      const phone = new URL(a.href).pathname.replace(/\D/g, "");
      a.dataset.asesor = ({ "5217352124994": "tello", "5212228993916": "diego", "5212211568036": "alvaro" } as Record<string, string>)[phone] || "general";
      const slide = a.closest(".hero-panel");
      a.dataset.origen = a.closest<HTMLElement>("[data-whatsapp-origen]")?.dataset.whatsappOrigen || (a.closest("header") ? "header" : a.closest("footer") ? "footer" : slide ? slide.classList.contains("slide-t55") ? "hero-t55" : slide.classList.contains("slide-mavic") ? "hero-mavic" : "hero-fjd" : location.pathname.includes("dji-agriculture") ? "producto-agriculture" : location.pathname.includes("dji-enterprise") ? "producto-enterprise" : location.pathname.includes("fjdynamics") ? "producto-fjd" : "contacto");
    }
    function refresh() { document.querySelectorAll<HTMLAnchorElement>('a[href^="https://wa.me/"]').forEach(annotate); }
    function click(event: MouseEvent) {
      const a = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="https://wa.me/"]') : null;
      if (!a) return;
      annotate(a);
      const fbq = (window as typeof window & { fbq?: (...args: unknown[]) => void }).fbq;
      if (typeof fbq === "function") { try { fbq("track", "Contact", { asesor: a.dataset.asesor, origen: a.dataset.origen }); } catch { /* Analytics must never interrupt navigation. */ } }
    }
    refresh();
    const observer = new MutationObserver(refresh);
    observer.observe(document.body, { childList: true, subtree: true });
    document.addEventListener("click", click, true);
    return () => { observer.disconnect(); document.removeEventListener("click", click, true); };
  }, []);
  return null;
}
