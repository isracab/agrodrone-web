"use client"
import { SiteImage } from "@/components/site-image";

import { useEffect, useState } from "react"
import { droneData, modelOrder, type ModelKey } from "@/lib/drone-data"

type ProductShowcaseProps = {
  currentModel: ModelKey
  onModelChange: (model: ModelKey) => void
  onQuote: () => void
}

export function ProductShowcase({ currentModel, onModelChange, onQuote }: ProductShowcaseProps) {
  const data = droneData[currentModel]
  const [imageIndex, setImageIndex] = useState(0)

  // Reset the carousel whenever the selected model changes.
  useEffect(() => {
    setImageIndex(0)
  }, [currentModel])

  const images = data.images
  const showPrev = () => setImageIndex((i) => (i - 1 + images.length) % images.length)
  const showNext = () => setImageIndex((i) => (i + 1) % images.length)

  return (
    <>
      {/* Hero copy */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-4 text-white text-balance">
          Revolucionando la <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
            Agricultura de Precisión
          </span>
        </h1>
        <p className="text-gray-400 text-lg text-pretty">
          Explora los titanes de DJI Agriculture. Rendimiento sin igual, tecnología autónoma avanzada y máxima
          capacidad para transformar el rendimiento de tus cultivos.
        </p>
      </div>

      {/* Model selector */}
      <div id="modelos" className="flex flex-wrap justify-center gap-4 mb-12 scroll-mt-28">
        {modelOrder.map((model) => {
          const isActive = model === currentModel
          return (
            <button
              key={model}
              onClick={() => onModelChange(model)}
              className={
                isActive
                  ? "px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform scale-105 bg-emerald-500 text-black shadow-lg glow-green"
                  : "px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 border border-gray-700 text-gray-300 hover:border-emerald-500"
              }
            >
              DJI AGRAS {model}
            </button>
          )
        })}
      </div>

      {/* Interactive product section */}
      <div id="t55" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-20 scroll-mt-28">
        {/* Left column: Drone image carousel */}
        <div className="lg:col-span-5 bg-gradient-to-b from-gray-900 to-gray-950 p-8 rounded-3xl border border-gray-800 relative overflow-hidden flex flex-col justify-between min-h-[500px]">
          <div className="absolute top-4 left-4 z-20 bg-gray-800/80 backdrop-blur px-3 py-1 rounded-full text-xs text-gray-300 border border-gray-700">
            Tecnología de última generación
          </div>

          <div className="my-auto py-6 flex flex-col items-center justify-center">
            <div className="relative w-full">
              <div className="absolute inset-0 bg-emerald-500/10 rounded-3xl blur-3xl" />
              <div className="relative rounded-2xl overflow-hidden border border-gray-800 bg-gray-950 aspect-square">
                {images.map((img, i) => (
                  <SiteImage
                    key={img.src}
                    src={img.src || "/placeholder.svg"}
                    alt={img.alt}
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                      i === imageIndex ? "opacity-100" : "opacity-0"
                    }`}
                  />
                ))}

                {/* Carousel controls */}
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Imagen anterior"
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-black/50 hover:bg-emerald-500 text-white hover:text-black backdrop-blur transition"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Imagen siguiente"
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-black/50 hover:bg-emerald-500 text-white hover:text-black backdrop-blur transition"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </button>

                {/* Dots */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex gap-2">
                  {images.map((img, i) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setImageIndex(i)}
                      aria-label={`Ver imagen ${i + 1}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        i === imageIndex ? "w-6 bg-emerald-400" : "w-2 bg-white/50 hover:bg-white/80"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 text-3xl font-black text-white tracking-widest">{data.badge}</div>
            <p className="text-gray-400 text-sm mt-2 text-center">{data.subInfo}</p>
          </div>

          <div className="border-t border-gray-800/80 pt-4 flex justify-between items-center text-xs text-gray-500">
            <span>Desarrollo de precisión</span>
            <span>{data.year}</span>
          </div>
        </div>

        {/* Center/Right column: details, specs and info */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main info card */}
          <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8 relative">
            <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase">{data.label}</span>
            <h2 className="text-2xl font-bold mt-2 mb-4 text-white flex items-center">
              <span className="w-2 h-6 bg-emerald-500 rounded-full mr-3" />
              Descripción General
            </h2>
            <p className="text-gray-300 leading-relaxed text-justify text-base">{data.description}</p>
            <p className="text-gray-500 text-sm mt-4 border-t border-gray-800 pt-4">{data.cardFooter}</p>
          </div>

          {/* Three key metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <MetricCard label="Pulverización" value={data.pulv}>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
              />
            </MetricCard>
            <MetricCard label="Dispersión" value={data.disp}>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z"
              />
            </MetricCard>
            <MetricCard label="Carga Útil" value={data.carga}>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"
              />
            </MetricCard>
          </div>

          {/* Kit and price container */}
          <div className="bg-gradient-to-r from-gray-900 to-gray-950 border border-emerald-500/30 p-8 rounded-3xl relative overflow-hidden shadow-2xl glow-green">
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl" />

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div>
                <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase">
                  KIT DE SOLUCIÓN COMPLETA
                </span>
                <h3 className="text-xl font-extrabold text-white">Inversión Tecnológica</h3>
              </div>
              <div className="text-right">
                <span className="text-xs text-gray-400 block">PRECIO DEL KIT</span>
                <span className="text-3xl sm:text-4xl font-black text-yellow-400 tracking-tight">
                  {data.price} <span className="text-sm text-gray-400 font-semibold">MXN</span>
                </span>
                {data.priceSecondary ? (
                  <span className="text-sm text-yellow-400/80 font-semibold block mt-1">{data.priceSecondary}</span>
                ) : null}
              </div>
            </div>

            {data.priceNote ? (
              <p className="text-xs text-emerald-300/90 -mt-2 mb-6 sm:text-right">{data.priceNote}</p>
            ) : null}

            <div className="border-t border-gray-800 pt-6">
              <p className="text-sm text-gray-400 mb-4 font-semibold uppercase tracking-wider">
                ¿Qué incluye este kit?
              </p>
              <ul className="space-y-3">
                {data.kit.map((item) => (
                  <li key={item} className="flex items-start text-sm text-gray-300">
                    <svg
                      className="w-5 h-5 text-emerald-400 mr-3 flex-shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button
                onClick={onQuote}
                className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold py-4 px-6 rounded-xl transition duration-300 transform hover:-translate-y-0.5 text-center shadow-lg"
              >
                Solicitar Cotización Inmediata
              </button>
              <a
                href="#simulador"
                className="sm:w-auto bg-gray-800 hover:bg-gray-700 text-white font-semibold py-4 px-6 rounded-xl transition duration-300 text-center border border-gray-700"
              >
                {currentModel === "T55" ? "Consultar Disponibilidad" : "Simular Campo"}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

function MetricCard({
  label,
  value,
  children,
}: {
  label: string
  value: string
  children: React.ReactNode
}) {
  return (
    <div className="bg-gray-900/60 border border-gray-800/80 p-6 rounded-2xl flex flex-col items-center justify-center text-center group hover:border-emerald-500 transition-all duration-300">
      <div className="w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-400 mb-3">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          {children}
        </svg>
      </div>
      <span className="text-sm text-gray-400">{label}</span>
      <span className="text-3xl font-extrabold text-white mt-1">{value}</span>
    </div>
  )
}
