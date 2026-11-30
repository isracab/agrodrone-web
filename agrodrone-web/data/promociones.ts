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

export const promociones: Promocion[] = [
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
      "Sistema de dirección automática AT2 MAX con RTK incluida de regalo.",
    imagen: "/images/promo-autoguiado.png",
    precio: "$129,900 MXN",
    vigenciaInicio: "2026-01-01",
    vigenciaFin: "2026-12-31",
    whatsappMensaje:
      "Hola, me interesa el combo exclusivo del FJD AT2 MAX ($129,900 MXN + RTK) que vi en su página",
    productoLink: "/fjdynamics/#fjd-at2-max",
    destacada: false,
  },
]

export const novedades = [
  {
    id: "novedad-t55",
    titulo: "Nuevo DJI Agras T55",
    descripcion: "Conoce el Agras T55 y consulta la configuración de tu kit con un asesor.",
    imagen: "/images/promo-t55.png",
    whatsappMensaje: "Hola, me interesa el DJI Agras T55 que vi en las novedades de Agrodrone. ¿Me pueden compartir una cotización?",
    productoLink: "/dji-agriculture/#t55",
  },
];

/** Formatea "2026-07-31" a "31 jul 2026". */
export function formatVigencia(fecha: string): string {
  const d = new Date(`${fecha}T00:00:00`)
  return d.toLocaleDateString("es-MX", { day: "numeric", month: "short", year: "numeric" })
}
