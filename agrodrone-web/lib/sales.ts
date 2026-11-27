export const SALES_WHATSAPP = "5217352124994";
export function salesWhatsAppUrl(message: string) {
  return (
    "https://wa.me/" + SALES_WHATSAPP + "?text=" + encodeURIComponent(message)
  );
}
