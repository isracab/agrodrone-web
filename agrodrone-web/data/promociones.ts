export interface Promocion {
  id: string
  titulo: string
  descripcion: string
  imagen: string
  precio?: string // ej. "$45,000 MXN" o "20% OFF"
  descuento?: string // opcional, badge tipo "-15%"
  vigenciaInicio: string // "2026-07-01"
  vigenciaFin: string // "2026-07-31"
  whatsappMensaje: string // mensaje predefinido para el CTA
  productoLink: string // a qué página de producto enlaza
  destacada?: boolean // true = se muestra en el banner principal
}

// Número de WhatsApp para las cotizaciones de promociones.
export const PROMO_WHATSAPP = "5217352124994"

export const promociones: Promocion[] = [
  {
    id: "promo-t55-lanzamiento",
    titulo: "Lanzamiento DJI Agras T55",
    descripcion:
      "Sé de los primeros en obtener el nuevo DJI Agras T55 con condiciones especiales de lanzamiento.",
    imagen: "/images/promo-t55.png",
    precio: "Condiciones de lanzamiento",
    vigenciaInicio: "2026-01-01",
    vigenciaFin: "2026-12-31",
    whatsappMensaje:
      "Hola, me interesa la promoción de lanzamiento del DJI Agras T55 que vi en su página",
    productoLink: "/dji-agriculture/#t55",
    destacada: true,
  },
  {
    id: "promo-t70p-verano",
    titulo: "Promoción de Verano — DJI Agras T70P",
    descripcion:
      "Kit de boquillas Ó sistema de granulado GRATIS en la compra del kit T70P.",
    imagen: "/images/promo-t70p.png",
    precio: "Regalo incluido",
    vigenciaInicio: "2026-06-01",
    vigenciaFin: "2026-08-31",
    whatsappMensaje:
      "Hola, me interesa la promoción de verano del DJI Agras T70P que vi en su página",
    productoLink: "/dji-agriculture/#t70p",
    destacada: false,
  },
  {
    id: "promo-fjd-at2-max",
    titulo: "Combo Exclusivo FJD AT2 MAX",
    descripcion:
      "Sistema de dirección automática AT2 MAX con RTK incluida de regalo. Oferta por tiempo limitado.",
    imagen: "/images/promo-autoguiado.png",
    precio: "$129,900 MXN",
    vigenciaInicio: "2026-01-01",
    vigenciaFin: "2026-12-31",
    whatsappMensaje:
      "Hola, me interesa el combo exclusivo del FJD AT2 MAX ($129,900 MXN + RTK) que vi en su página",
    productoLink: "/productos/fjd-at2",
    destacada: false,
  },
]

/** Devuelve true si la promoción está vigente en la fecha dada (hoy por defecto). */
export function isVigente(promo: Promocion, now: Date = new Date()): boolean {
  const inicio = new Date(`${promo.vigenciaInicio}T00:00:00`)
  const fin = new Date(`${promo.vigenciaFin}T23:59:59`)
  return now >= inicio && now <= fin
}

/** Todas las promociones vigentes hoy. */
export function getPromocionesVigentes(now: Date = new Date()): Promocion[] {
  return promociones.filter((p) => isVigente(p, now))
}

/** Promoción destacada vigente (o null si no hay). */
export function getPromocionDestacada(now: Date = new Date()): Promocion | null {
  return getPromocionesVigentes(now).find((p) => p.destacada) ?? null
}

/** Construye la URL de WhatsApp con el mensaje predefinido. */
export function buildWhatsappUrl(mensaje: string, numero: string = PROMO_WHATSAPP): string {
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`
}

/** Formatea "2026-07-31" a "31 jul 2026". */
export function formatVigencia(fecha: string): string {
  const d = new Date(`${fecha}T00:00:00`)
  return d.toLocaleDateString("es-MX", { day: "numeric", month: "short", year: "numeric" })
}
