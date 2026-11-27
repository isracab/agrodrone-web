"use client"

import { useEffect, useState } from "react"
import { droneData, modelOrder, type ModelKey } from "@/lib/drone-data"

type QuotationModalProps = {
  open: boolean
  onClose: () => void
  initialModel: ModelKey
}

export function QuotationModal({ open, onClose, initialModel }: QuotationModalProps) {
  // Controls enter/leave CSS transitions, mirroring the original opacity/scale logic.
  const [visible, setVisible] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [selectedModel, setSelectedModel] = useState<ModelKey>(initialModel)

  useEffect(() => {
    if (open) {
      setMounted(true)
      setSubmitted(false)
      setSelectedModel(initialModel)
      // Allow the element to mount before triggering the transition.
      const id = window.setTimeout(() => setVisible(true), 10)
      return () => window.clearTimeout(id)
    }
    setVisible(false)
  }, [open, initialModel])

  function handleClose() {
    setVisible(false)
    window.setTimeout(() => {
      setMounted(false)
      setSubmitted(false)
      onClose()
    }, 300)
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  useEffect(() => {
    if (!open) return
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") handleClose()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  if (!mounted) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Solicitud de cotización"
      onClick={handleClose}
      className={`fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`bg-gray-900 border border-gray-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full mx-4 relative transform transition-transform duration-300 ${
          visible ? "scale-100" : "scale-95"
        }`}
      >
        <button
          onClick={handleClose}
          aria-label="Cerrar"
          className="absolute right-4 top-4 text-gray-400 hover:text-white transition"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {!submitted ? (
          <>
            <div className="mb-6">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Presupuesto Rápido</span>
              <h3 className="text-2xl font-extrabold text-white mt-1">Solicitud de Cotización</h3>
              <p className="text-gray-400 text-sm mt-1">
                Completa los datos y un asesor especializado te contactará en menos de 1 hora.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Modelo de Interés</label>
                <select
                  value={selectedModel}
                  onChange={(e) => setSelectedModel(e.target.value as ModelKey)}
                  className="w-full bg-gray-950 border border-gray-800 rounded-xl py-3 px-4 text-sm text-gray-300 focus:outline-none focus:border-emerald-500"
                >
                  {modelOrder.map((model) => (
                    <option key={model} value={model}>
                      DJI Agras {model} ({droneData[model].price} MXN)
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Nombre Completo</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-gray-950 border border-gray-800 rounded-xl py-3 px-4 text-sm text-gray-300 focus:outline-none focus:border-emerald-500"
                    placeholder="Ej. Juan Pérez"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Teléfono (WhatsApp)</label>
                  <input
                    type="tel"
                    required
                    className="w-full bg-gray-950 border border-gray-800 rounded-xl py-3 px-4 text-sm text-gray-300 focus:outline-none focus:border-emerald-500"
                    placeholder="10 dígitos"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Correo Electrónico</label>
                <input
                  type="email"
                  required
                  className="w-full bg-gray-950 border border-gray-800 rounded-xl py-3 px-4 text-sm text-gray-300 focus:outline-none focus:border-emerald-500"
                  placeholder="correo@empresa.com"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">
                  Ubicación del Cultivo (Estado/Municipio)
                </label>
                <input
                  type="text"
                  required
                  className="w-full bg-gray-950 border border-gray-800 rounded-xl py-3 px-4 text-sm text-gray-300 focus:outline-none focus:border-emerald-500"
                  placeholder="Ej. Sinaloa, Culiacán"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold py-4 px-6 rounded-xl transition duration-300 shadow-lg mt-2"
              >
                Enviar Solución y Cotizar
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-400 mx-auto">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h4 className="text-2xl font-extrabold text-white">¡Solicitud Recibida!</h4>
            <p className="text-gray-400 text-sm max-w-sm mx-auto">
              Tu número de cotización temporal es <strong className="text-emerald-400">#AD-2026</strong>. Uno de
              nuestros agrónomos certificados te contactará de inmediato.
            </p>
            <button
              onClick={handleClose}
              className="bg-gray-800 hover:bg-gray-700 text-white font-semibold py-2.5 px-6 rounded-lg transition duration-200"
            >
              Cerrar ventana
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
