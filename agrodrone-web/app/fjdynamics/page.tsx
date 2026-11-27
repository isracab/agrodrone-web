import { AdditionalProduct } from "@/components/additional-product";
import { SiteImage } from "@/components/site-image";
import type { Metadata } from "next";
import { FjdHero } from "@/components/fjd-hero";
import { FjdPhotoCarousel } from "@/components/fjd-photo-carousel";

export const metadata: Metadata = {
  title: "FJD AT2 MAX y AT2 - Sistemas de Autoguiado",
  description:
    "FJD AT2, sistema de autoguiado de FJDynamics con precisión de 2.5 cm combinando GNSS y RTK. Compatible con amplia gama de maquinaria e implementos agrícolas.",
};

const WHATSAPP_NUMBER = "5217352124994";
const WHATSAPP_QUOTE = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hola, me interesa cotizar el FJD AT2 Sistema de Dirección Automática",
)}`;

const quickSpecs = [
  { label: "Rango de velocidad", value: "0.1–26 km/h" },
  { label: "Terreno", value: "Compensación del terreno" },
  { label: "Giros", value: "Cambio de sentido automático" },
  { label: "Implementos", value: "ISOBUS" },
  { label: "Precisión", value: "RTK / PPP / SBAS" },
  { label: "Datos", value: "Transferencia GIS" },
  { label: "Maquinaria", value: "Amplia compatibilidad" },
];

const turnRows = [
  {
    feature: "Tipo de campo",
    smart: "Regular e irregular",
    basic: "Solo regular",
  },
  {
    feature: "Planificación de ruta",
    smart: "Automática inteligente",
    basic: "Básica",
  },
  {
    feature: "Método de giro en U",
    smart: "Giro suave optimizado",
    basic: "Forma Ω / cola de pez",
  },
  { feature: "Cierre de cabecera", smart: true, basic: false },
  { feature: "Advertencia de límite", smart: true, basic: true },
  { feature: "Evitación de superposición", smart: true, basic: false },
];

const seasonStages = [
  "Preparación de tierra",
  "Plantación / siembra",
  "Pulverización y fertilización",
  "Cosecha",
];

const accessories = [
  "FJD ISOBUS",
  "Cámara FJD Wi-Fi",
  "FJD Easy Control",
  "FJD Easy Switch",
  "Estación base FJD V1",
  "Sistema FJD Trion™ N10 CORS",
  "Estación base de navegación por satélite FJD",
];

function Check({ ok }: { ok: boolean }) {
  return ok ? (
    <svg
      className="w-5 h-5 text-emerald-400 mx-auto"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
        d="M5 13l4 4L19 7"
      />
    </svg>
  ) : (
    <svg
      className="w-5 h-5 text-gray-600 mx-auto"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
        d="M6 18L18 6M6 6l12 12"
      />
    </svg>
  );
}

export default function FjdAt2Page() {
  return (
    <>
      <main id="contenido" className="original-fjd bg-slate-950 text-white">
        {/* Hero with background video */}
        <FjdHero />
        <section className="container"><AdditionalProduct id="fjd-at2-max" /></section>
        <section className="container section-heading"><div><p className="eyebrow">OTRA OPCIÓN DE AUTOGUIADO</p><h2>Conoce también el FJD AT2.</h2></div><p>Las funciones que se describen a continuación corresponden al modelo AT2.</p></section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
          {/* Especificaciones */}
          <section id="especificaciones" className="scroll-mt-28">
            {/* Photo carousel */}
            <div className="mb-12">
              <FjdPhotoCarousel />
            </div>

            <h2 className="text-2xl sm:text-3xl font-black mb-8 flex items-center">
              <span className="w-2 h-7 bg-emerald-500 rounded-full mr-3" />
              Especificaciones clave
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {quickSpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="bg-gray-900/60 border border-gray-800/80 p-6 rounded-2xl text-center hover:border-emerald-500 transition-all duration-300"
                >
                  <span className="text-lg font-extrabold text-white block">
                    {spec.value}
                  </span>
                  <span className="text-xs text-gray-400 mt-1 block uppercase tracking-wide">
                    {spec.label}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Rendimiento preciso */}
          <section>
            <h2 className="text-2xl sm:text-3xl font-black mb-4 flex items-center">
              <span className="w-2 h-7 bg-emerald-500 rounded-full mr-3" />
              Rendimiento preciso en diversos escenarios
            </h2>
            <p className="text-gray-300 leading-relaxed max-w-3xl text-pretty">
              El FJD AT2 mantiene una precisión de 2.5 cm en terrenos
              inclinados, en tareas de baja velocidad como la plantación y en
              tareas de alta velocidad como la fumigación y la fertilización,
              garantizando resultados consistentes durante toda la jornada.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
              <div className="bg-gradient-to-r from-gray-900 to-gray-950 border border-emerald-500/30 p-8 rounded-3xl">
                <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase">
                  Velocidad
                </span>
                <h3 className="text-2xl font-black text-white mt-2">
                  Amplio rango: 0.1–26 km/h
                </h3>
                <p className="text-gray-400 mt-3 text-sm">
                  Adaptable a cualquier labor, desde el trabajo lento y
                  detallado hasta las operaciones de alta velocidad.
                </p>
              </div>
              <div className="bg-gradient-to-r from-gray-900 to-gray-950 border border-emerald-500/30 p-8 rounded-3xl">
                <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase">
                  Terreno
                </span>
                <h3 className="text-2xl font-black text-white mt-2">
                  Compensación del terreno
                </h3>
                <p className="text-gray-400 mt-3 text-sm">
                  Mantiene la precisión en terrenos inclinados o accidentados
                  corrigiendo la inclinación en tiempo real.
                </p>
              </div>
            </div>
          </section>

          {/* Giro en U */}
          <section>
            <h2 className="text-2xl sm:text-3xl font-black mb-4 flex items-center">
              <span className="w-2 h-7 bg-emerald-500 rounded-full mr-3" />
              Giro en U automático para una operación sin esfuerzo
            </h2>
            <p className="text-gray-300 leading-relaxed max-w-3xl mb-8 text-pretty">
              El sistema guía al tractor en giros suaves y precisos al final de
              cada hilera, reduciendo la fatiga del operador y evitando pisar el
              cultivo.
            </p>

            <div className="overflow-x-auto rounded-3xl border border-gray-800">
              <table className="w-full text-sm min-w-[560px]">
                <caption className="sr-only">
                  Comparación de giro en U inteligente y básico
                </caption>
                <thead>
                  <tr className="bg-gray-900">
                    <th className="text-left font-bold text-gray-400 uppercase tracking-wider text-xs p-5">
                      Función
                    </th>
                    <th className="font-bold text-emerald-400 uppercase tracking-wider text-xs p-5 text-center">
                      Giro en U inteligente
                    </th>
                    <th className="font-bold text-gray-400 uppercase tracking-wider text-xs p-5 text-center">
                      Giro en U básico (Ω / cola de pez)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {turnRows.map((row, i) => (
                    <tr
                      key={row.feature}
                      className={i % 2 === 0 ? "bg-gray-950" : "bg-gray-900/40"}
                    >
                      <td className="p-5 font-medium text-gray-200">
                        {row.feature}
                      </td>
                      <td className="p-5 text-center text-gray-300">
                        {typeof row.smart === "boolean" ? (
                          <>
                            <span className="sr-only">
                              {row.smart ? "Incluido" : "No incluido"}
                            </span>
                            <Check ok={row.smart} />
                          </>
                        ) : (
                          row.smart
                        )}
                      </td>
                      <td className="p-5 text-center text-gray-400">
                        {typeof row.basic === "boolean" ? (
                          <>
                            <span className="sr-only">
                              {row.basic ? "Incluido" : "No incluido"}
                            </span>
                            <Check ok={row.basic} />
                          </>
                        ) : (
                          row.basic
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* ISOBUS */}
          <section className="bg-gray-900 border border-gray-800 rounded-3xl p-8 sm:p-10">
            <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase">
              ISOBUS
            </span>
            <h2 className="text-2xl sm:text-3xl font-black mt-2 mb-4">
              Cómodo control de implementos con ISOBUS
            </h2>
            <p className="text-gray-300 leading-relaxed max-w-3xl text-pretty">
              Controle múltiples implementos desde un solo terminal gracias a la
              compatibilidad con ISOBUS, que integra el Terminal Virtual (VT) y
              el Controlador de Tareas (TC) para una gestión centralizada y
              sencilla.
            </p>
          </section>

          {/* Señales de corrección */}
          <section>
            <h2 className="text-2xl sm:text-3xl font-black mb-8 flex items-center">
              <span className="w-2 h-7 bg-emerald-500 rounded-full mr-3" />
              Se admiten múltiples señales de corrección
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-gray-900/60 border border-gray-800/80 p-8 rounded-3xl hover:border-emerald-500 transition-all">
                <h3 className="text-xl font-black text-white">Precisión RTK</h3>
                <p className="text-4xl font-black text-emerald-400 mt-2">
                  2.5 cm
                </p>
                <p className="text-gray-400 mt-3 text-sm">
                  Alta precisión para las labores más exigentes.
                </p>
              </div>
              <div className="bg-gray-900/60 border border-gray-800/80 p-8 rounded-3xl hover:border-emerald-500 transition-all">
                <h3 className="text-xl font-black text-white">
                  PPP &amp; SBAS gratis
                </h3>
                <p className="text-4xl font-black text-emerald-400 mt-2">
                  Sin internet
                </p>
                <p className="text-gray-400 mt-3 text-sm">
                  Precisión a nivel decimétrico sin costo de suscripción.
                </p>
              </div>
            </div>
          </section>

          {/* Planificación de rutas — imagen */}
          <section>
            <h2 className="text-2xl sm:text-3xl font-black mb-8 flex items-center">
              <span className="w-2 h-7 bg-emerald-500 rounded-full mr-3" />
              Planificación de rutas flexible
            </h2>
            <div className="rounded-3xl overflow-hidden border border-gray-800 bg-white">
              <SiteImage
                src="/images/fjd-guidance.webp"
                alt="Modos de planificación de rutas: líneas guía, tranvía, rastrillado diagonal, giro en U básico e inteligente, promontorio y FMS"
                className="w-full h-auto"
              />
            </div>
          </section>

          {/* Le acompaña toda la temporada — lista */}
          <section>
            <h2 className="text-2xl sm:text-3xl font-black mb-8 flex items-center">
              <span className="w-2 h-7 bg-emerald-500 rounded-full mr-3" />
              Le acompaña durante toda la temporada
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
              {seasonStages.map((stage) => (
                <li
                  key={stage}
                  className="flex items-center gap-3 py-3 border-b border-gray-800"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                  <span className="text-gray-200 font-medium">{stage}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Accesorios — lista */}
          <section>
            <h2 className="text-2xl sm:text-3xl font-black mb-8 flex items-center">
              <span className="w-2 h-7 bg-emerald-500 rounded-full mr-3" />
              Accesorios
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
              {accessories.map((name) => (
                <li
                  key={name}
                  className="flex items-center gap-3 py-3 border-b border-gray-800"
                >
                  <svg
                    className="w-5 h-5 text-emerald-400 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span className="text-gray-200 font-medium">{name}</span>
                </li>
              ))}
            </ul>
          </section>

        </div>

        {/* CTA final */}
        <section className="px-4 sm:px-6 lg:px-8 pb-20">
          <div className="max-w-7xl mx-auto relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-600 to-emerald-800 p-10 sm:p-16 text-center">
            <div className="absolute -right-10 -bottom-10 w-56 h-56 bg-emerald-400/20 rounded-full blur-3xl" />
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-black text-white text-balance">
                Lleve su maquinaria al siguiente nivel de precisión
              </h2>
              <p className="mt-4 text-emerald-50 max-w-2xl mx-auto text-pretty">
                Solicite una cotización del FJD AT2 y descubra cómo el
                autoguiado puede transformar la eficiencia de su campo.
              </p>
              <a
                href={WHATSAPP_QUOTE}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-8 bg-black hover:bg-gray-900 text-white font-extrabold py-4 px-10 rounded-xl transition duration-300 transform hover:-translate-y-0.5 shadow-lg"
              >
                Solicitar cotización
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
