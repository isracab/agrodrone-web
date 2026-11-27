"use client"
import { SiteImage } from "@/components/site-image";

import { useEffect, useState } from "react"
import Link from "next/link"
import {
  getPromocionDestacada,
  buildWhatsappUrl,
  formatVigencia,
  type Promocion,
} from "@/data/promociones"

function WhatsappIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413" />
    </svg>
  )
}

export function PromoBanner() {
  // Compute on the client to avoid hydration mismatch from the current date.
  const [promo, setPromo] = useState<Promocion | null>(null)

  useEffect(() => {
    setPromo(getPromocionDestacada())
  }, [])

  if (!promo) return null

  return (
    <section className="px-4 sm:px-6 lg:px-8 pt-6">
      <div className="max-w-7xl mx-auto relative overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-r from-slate-950 via-slate-900 to-emerald-950">
        <div className="absolute -right-16 -top-16 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 grid md:grid-cols-2 gap-0 items-stretch">
          {/* Image */}
          <div className="relative min-h-[220px] md:min-h-[300px]">
            <SiteImage
              src={promo.imagen || "/placeholder.svg"}
              alt={promo.titulo}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-slate-950 via-slate-950/30 to-transparent" />
            {promo.descuento && (
              <span className="absolute top-4 left-4 bg-emerald-500 text-black font-black text-sm px-3 py-1.5 rounded-full">
                {promo.descuento}
              </span>
            )}
          </div>

          {/* Content */}
          <div className="p-8 sm:p-10 flex flex-col justify-center">
            <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase w-fit bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
              Promoción destacada
            </span>
            <h2 className="mt-4 text-2xl sm:text-3xl font-black text-white text-balance">{promo.titulo}</h2>
            <p className="mt-3 text-gray-300 text-pretty">{promo.descripcion}</p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              {promo.precio && (
                <span className="text-lg font-black text-emerald-400">{promo.precio}</span>
              )}
              <span className="text-xs font-semibold text-gray-400 bg-gray-800/70 border border-gray-700 px-3 py-1 rounded-full">
                Válido hasta {formatVigencia(promo.vigenciaFin)}
              </span>
            </div>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <Link
                href={promo.productoLink}
                className="bg-gray-800/80 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-xl transition duration-300 text-center border border-gray-700"
              >
                Ver detalles
              </Link>
              <a
                href={buildWhatsappUrl(promo.whatsappMensaje)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold py-3 px-6 rounded-xl transition duration-300 transform hover:-translate-y-0.5 shadow-lg"
              >
                <WhatsappIcon className="w-5 h-5" />
                Cotizar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
