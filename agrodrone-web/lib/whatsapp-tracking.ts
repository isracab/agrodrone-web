export function trackWhatsAppContact(asesor: string, origen: string) {
  const w = window as typeof window & {fbq?: (...args: unknown[]) => void; clarity?: (...args: unknown[]) => void};
  try { if (typeof w.fbq === "function") w.fbq("track", "Contact", {asesor, origen}); } catch {}
  try { w.clarity?.("event", "whatsapp_" + origen); } catch {}
}
