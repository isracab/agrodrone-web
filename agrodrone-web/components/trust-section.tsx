const items = [
  {
    title: "Garantía Certificada",
    description:
      "Todos nuestros kits cuentan con garantía original DJI Agriculture y soporte de primer nivel.",
    path: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
  },
  {
    title: "Capacitación de Vuelo",
    description:
      "Te instruimos en campo y software para que optimices el uso de tu inversión de manera segura.",
    path: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10",
  },
  {
    title: "Refacciones & Taller",
    description:
      "Mantenemos un stock constante de refacciones y técnicos calificados para reducir el tiempo de inactividad.",
    path: "M13 10V3L4 14h7v7l9-11h-7z",
  },
]

export function TrustSection() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 text-center">
      {items.map((item) => (
        <div key={item.title} className="bg-gray-900/40 p-8 rounded-2xl border border-gray-800/80">
          <div className="w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-400 mx-auto mb-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.path} />
            </svg>
          </div>
          <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
          <p className="text-sm text-gray-400">{item.description}</p>
        </div>
      ))}
    </section>
  )
}
