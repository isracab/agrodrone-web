"use client"
import { SiteImage } from "@/components/site-image";

const WHATSAPP_QUOTE =
  "https://wa.me/5217352124994?text=Hola%2C%20me%20interesa%20cotizar%20el%20FJD%20AT2%20Sistema%20de%20Direcci%C3%B3n%20Autom%C3%A1tica"

export function FjdHero() {
  return (
    <section className="relative w-full overflow-hidden border-b border-gray-800">
      {/* Background animation (GIF) */}
      <SiteImage
        src="/videos/fjd-at2-hero.gif"
        alt="Demostración del sistema de autoguiado FJD AT2"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-950/40" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[70vh] flex flex-col justify-end pb-16 pt-32">
        <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase bg-emerald-500/10 border border-emerald-500/20 px-4 py-1.5 rounded-full w-fit">
          Sistema de Autoguiado FJDynamics
        </span>
        <h1 className="mt-5 text-4xl sm:text-6xl font-black tracking-tight text-balance max-w-3xl">
          <span className="text-white">FJD AT2</span>{" "}
          <span className="text-emerald-400">Sistema de Dirección Automática</span>
        </h1>
        <p className="mt-4 text-xl font-semibold text-gray-200">Navegue hacia la eficiencia del siguiente nivel</p>
        <p className="mt-3 text-gray-300 text-lg max-w-2xl text-pretty">
          Precisión de 2.5 cm entre pasadas combinando GNSS y RTK, compatible con una amplia gama de maquinaria e
          implementos agrícolas.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <a
            href="#especificaciones"
            className="bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold py-4 px-8 rounded-xl transition duration-300 transform hover:-translate-y-0.5 shadow-lg text-center"
          >
            Ver especificaciones
          </a>
          <a
            href={WHATSAPP_QUOTE}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-800/80 hover:bg-gray-700 text-white font-semibold py-4 px-8 rounded-xl transition duration-300 text-center border border-gray-700 backdrop-blur"
          >
            Cotizar
          </a>
        </div>
      </div>
    </section>
  )
}
