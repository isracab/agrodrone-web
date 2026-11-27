"use client"

import { useMemo, useState } from "react"
import { droneData, type ModelKey } from "@/lib/drone-data"

type AppType = "pulv" | "disp"

function computeResult(model: ModelKey, hectares: number, mode: AppType) {
  const data = droneData[model]
  const rate = mode === "pulv" ? data.pulvRatio : data.dispRatio
  const tank = mode === "pulv" ? data.tankCapacityPulv : data.tankCapacityDisp
  const reqPerHa = mode === "pulv" ? data.liquidPerHa : data.solidPerHa

  const totalVol = hectares * reqPerHa
  const hours = (hectares * rate).toFixed(1)
  const flights = Math.ceil(totalVol / tank)

  return {
    time: `~ ${hours} Hrs`,
    volume: `${totalVol.toLocaleString()} ${mode === "pulv" ? "L" : "Kg"}`,
    flights: `${flights} Despegues`,
  }
}

export function ProductivitySimulator() {
  const [hectares, setHectares] = useState(50)
  const [appType, setAppType] = useState<AppType>("pulv")

  const results = useMemo(
    () => ({
      T100: computeResult("T100", hectares, appType),
      T70P: computeResult("T70P", hectares, appType),
      T25P: computeResult("T25P", hectares, appType),
    }),
    [hectares, appType],
  )

  return (
    <section
      id="simulador"
      className="bg-gray-900 border border-gray-800 rounded-3xl p-8 sm:p-12 mb-20 relative overflow-hidden scroll-mt-24"
    >
      <div className="absolute -left-10 -top-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl" />

      <div className="max-w-3xl mx-auto text-center mb-10 relative">
        <span className="text-xs font-extrabold tracking-widest text-emerald-400 uppercase bg-emerald-500/10 px-4 py-1.5 rounded-full">
          Simulador en Vivo
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold mt-4 mb-2 text-white">
          Calculadora de Productividad Agrícola
        </h2>
        <p className="text-gray-400">
          Selecciona el tamaño de tu terreno para comparar estimaciones operativas del T100, T25P y el
          T70P.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative">
        {/* Control inputs */}
        <div className="lg:col-span-4 space-y-6 bg-gray-950 p-6 rounded-2xl border border-gray-800">
          <div>
            <label htmlFor="hectares-input" className="text-sm font-semibold text-gray-300 mb-2 flex justify-between">
              <span>Área del Terreno:</span>
              <span className="text-emerald-400 font-bold">{hectares} Hectáreas</span>
            </label>
            <input
              type="range"
              id="hectares-input"
              min={10}
              max={500}
              value={hectares}
              step={5}
              onChange={(e) => setHectares(Number.parseInt(e.target.value, 10))}
              className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>10 ha</span>
              <span>250 ha</span>
              <span>500 ha</span>
            </div>
          </div>

          <div>
            <label htmlFor="application-type" className="block text-sm font-semibold text-gray-300 mb-2">
              Tipo de Aplicación
            </label>
            <select
              id="application-type"
              value={appType}
              onChange={(e) => setAppType(e.target.value as AppType)}
              className="w-full bg-gray-900 border border-gray-800 rounded-lg py-2.5 px-3 text-sm text-gray-300 focus:outline-none focus:border-emerald-500"
            >
              <option value="pulv">Pulverización Líquida</option>
              <option value="disp">Dispersión Sólida</option>
            </select>
          </div>

          <div className="p-4 bg-emerald-500/5 rounded-xl border border-emerald-500/10 text-xs text-gray-400 leading-relaxed">
            <strong className="text-emerald-400 block mb-1">Nota de Simulación:</strong>
            Los cálculos están basados en rendimientos promedio en campos uniformes usando despegues secuenciales con
            los sistemas inteligentes DJI.
          </div>
        </div>

        {/* Comparative results */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <ResultCard model="T100" result={results.T100} highlighted />
          <ResultCard model="T70P" result={results.T70P} />
          <ResultCard model="T25P" result={results.T25P} />
        </div>
      </div>
    </section>
  )
}

function ResultCard({
  model,
  result,
  highlighted = false,
}: {
  model: ModelKey
  result: { time: string; volume: string; flights: string }
  highlighted?: boolean
}) {
  return (
    <div
      className={
        highlighted
          ? "bg-gray-950/60 p-6 rounded-2xl border border-emerald-500/20 relative overflow-hidden"
          : "bg-gray-950/60 p-6 rounded-2xl border border-gray-800 relative overflow-hidden"
      }
    >
      <div
        className={
          highlighted
            ? "absolute right-4 top-4 text-emerald-500/20 font-black text-5xl"
            : "absolute right-4 top-4 text-gray-700/20 font-black text-5xl"
        }
      >
        {model}
      </div>
      <h3 className="text-lg font-bold text-white mb-4">Rendimiento {model}</h3>
      <div className="space-y-4">
        <div className="flex justify-between items-center border-b border-gray-900 pb-2">
          <span className="text-sm text-gray-400">Tiempo</span>
          <span className="text-base font-bold text-white">{result.time}</span>
        </div>
        <div className="flex justify-between items-center border-b border-gray-900 pb-2">
          <span className="text-sm text-gray-400">Volumen</span>
          <span className="text-base font-bold text-white">{result.volume}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-400">Vuelos</span>
          <span className="text-base font-bold text-emerald-400">{result.flights}</span>
        </div>
      </div>
    </div>
  )
}
