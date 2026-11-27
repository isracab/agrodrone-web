"use client"
import { SiteImage } from "@/components/site-image";

type LaunchHeroProps = {
  onViewT55: () => void
}

const WHATSAPP_URL =
  "https://wa.me/5217352124994?text=Hola%2C%20me%20interesa%20comprar%20el%20DJI%20Agras%20T55"

export function LaunchHero({ onViewT55 }: LaunchHeroProps) {
  return (
    <section className="relative w-full overflow-hidden border-b border-gray-800">
      {/* Full-width background image */}
      <SiteImage
        src="/images/portada-t55.jpg"
        alt="Lanzamiento DJI Agras T55"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Lighter overlay: keep bottom-left readable while revealing the drone */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19] via-[#0b0f19]/30 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0b0f19]/70 via-transparent to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[85vh] flex flex-col justify-end pb-20 pt-40">
        <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase bg-emerald-500/10 border border-emerald-500/20 px-4 py-1.5 rounded-full w-fit">
          Nueva Generación DJI Agriculture
        </span>
        <h1 className="mt-5 text-4xl sm:text-6xl font-black tracking-tight text-white text-balance max-w-3xl">
          Llegó el <span className="text-emerald-400">DJI Agras T55</span>
        </h1>
        <p className="mt-4 text-gray-300 text-lg max-w-2xl text-pretty">
          Precisión, seguridad y versatilidad para una nueva generación de agricultura inteligente.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <button
            type="button"
            onClick={onViewT55}
            className="bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold py-4 px-8 rounded-xl transition duration-300 transform hover:-translate-y-0.5 shadow-lg text-center"
          >
            Ver T55
          </button>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-800/80 hover:bg-gray-700 text-white font-semibold py-4 px-8 rounded-xl transition duration-300 text-center border border-gray-700 backdrop-blur"
          >
            Comprar
          </a>
        </div>
      </div>
    </section>
  )
}
