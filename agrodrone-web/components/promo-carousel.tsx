"use client"
import { SiteImage } from "@/components/site-image";

import { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import {
  getPromocionesVigentes,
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

interface PromoCarouselProps {
  /** Si se indica, la promo relacionada a este link se muestra primero. */
  featuredLink?: string
}

export function PromoCarousel({ featuredLink }: PromoCarouselProps) {
  const [promos, setPromos] = useState<Promocion[]>([])
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchStartX = useRef<number | null>(null)

  useEffect(() => {
    let list = getPromocionesVigentes()
    if (featuredLink) {
      list = [...list].sort((a, b) => {
        const aMatch = a.productoLink === featuredLink ? -1 : 0
        const bMatch = b.productoLink === featuredLink ? -1 : 0
        return aMatch - bMatch
      })
    }
    setPromos(list)
  }, [featuredLink])

  const go = useCallback(
    (dir: "prev" | "next") => {
      setIndex((prev) => {
        const total = promos.length
        if (total === 0) return 0
        return dir === "next" ? (prev + 1) % total : (prev - 1 + total) % total
      })
    },
    [promos.length],
  )

  // Autoplay
  useEffect(() => {
    if (paused || promos.length <= 1) return
    const t = setInterval(() => go("next"), 6000)
    return () => clearInterval(t)
  }, [paused, promos.length, go])

  function onTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX
  }
  function onTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return
    const delta = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(delta) > 50) go(delta < 0 ? "next" : "prev")
    touchStartX.current = null
  }

  if (promos.length === 0) return null

  const current = promos[index]

  return (
    <section
      className="w-full px-4 sm:px-6 lg:px-8"
      aria-roledescription="carrusel"
      aria-label="Promociones vigentes"
    >
      <div
        className="max-w-7xl mx-auto relative rounded-3xl overflow-hidden border border-gray-800 bg-slate-900 group"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* Slides track */}
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {promos.map((promo) => (
            <Link
              key={promo.id}
              href={promo.productoLink}
              className="relative block w-full flex-shrink-0"
              aria-label={promo.titulo}
            >
              <SiteImage
                src={promo.imagen || "/placeholder.svg"}
                alt={promo.titulo}
                className="w-full h-auto aspect-[16/9] object-cover"
              />
            </Link>
          ))}
        </div>

        {/* Prev / Next arrows */}
        {promos.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go("prev")}
              aria-label="Promoción anterior"
              className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-slate-950/60 border border-white/20 text-white backdrop-blur hover:bg-emerald-500 hover:text-black transition"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => go("next")}
              aria-label="Siguiente promoción"
              className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-slate-950/60 border border-white/20 text-white backdrop-blur hover:bg-emerald-500 hover:text-black transition"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}

        {/* WhatsApp quote button (per current slide) */}
        <a
          href={buildWhatsappUrl(current.whatsappMensaje)}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-4 right-4 sm:bottom-5 sm:right-16 z-20 inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-black text-sm font-extrabold py-2.5 px-4 sm:px-5 rounded-xl transition shadow-lg"
        >
          <WhatsappIcon className="w-4 h-4" />
          Cotizar
        </a>

        {/* Vigencia badge */}
        <span className="absolute top-4 left-4 z-20 text-[11px] font-semibold text-white bg-slate-950/60 border border-white/20 px-3 py-1 rounded-full backdrop-blur">
          Válido hasta {formatVigencia(current.vigenciaFin)}
        </span>

        {/* Dots */}
        {promos.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {promos.map((promo, i) => (
              <button
                key={promo.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Ir a la promoción ${i + 1}`}
                aria-current={i === index}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-6 bg-emerald-400" : "w-2 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
