import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { salesWhatsAppUrl } from "@/lib/sales";
export function FloatingWhatsApp() {
  return <a className="floating-whatsapp" data-asesor="tello" data-origen="whatsapp-flotante" data-whatsapp-origen="whatsapp-flotante" href={salesWhatsAppUrl("Hola, quisiera asesoría sobre los equipos de Agrodrone.")} target="_blank" rel="noopener noreferrer" aria-label="Hablar con Ing. Tello Abarca por WhatsApp (otra pestaña)"><WhatsAppIcon /></a>;
}
