import { agrasProducts, formatKitPrice } from "@/lib/agras-products";
const specs = [
  ["Pulverización", "100 L", "70 L", "50 L", "20 L"],
  [
    "Esparcido (volumen / carga)",
    "150 L / 100 kg",
    "100 L / 70 kg",
    "80 L / 55 kg",
    "30 L / 25 kg",
  ],
  [
    "Elevación (sistema adicional)",
    "Hasta 100 kg",
    "Hasta 65 kg",
    "Hasta 40 kg",
    "No aplica",
  ],
  ["Caudal estándar máximo", "30 L/min", "30 L/min", "40 L/min", "16 L/min"],
  [
    "Percepción del entorno",
    "LiDAR, visión y radar",
    "Visión triple y radar",
    "Visión cuádruple y radar",
    "Visión triple y radar",
  ],
];
export function ComparisonTable() {
  return (
    <section className="agras-comparison">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-extrabold text-white">
          Compara la familia Agras.
        </h2>
        <p className="text-gray-300 mt-3">
          Capacidades y precios de kit para elegir con más claridad.
        </p>
      </div>
      <div
        className="comparison-scroll"
        tabIndex={0}
        role="region"
        aria-label="Tabla comparativa Agras, desplazable horizontalmente"
      >
        <table>
          <caption className="sr-only">
            Especificaciones y precios públicos de los cuatro modelos DJI Agras
          </caption>
          <thead>
            <tr>
              <th scope="col">Característica</th>
              {agrasProducts.map((p) => (
                <th key={p.id} scope="col">
                  Agras {p.code}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {specs.map(([label, ...values]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                {values.map((v, i) => (
                  <td key={i}>{v}</td>
                ))}
              </tr>
            ))}
            <tr className="comparison-prices">
              <th scope="row">Precio público del kit</th>
              {agrasProducts.map((p) => (
                <td key={p.id}>{formatKitPrice(p.price)}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <p className="small mt-5">
        Los sistemas de esparcido y elevación requieren la configuración
        correspondiente. Capacidades máximas sujetas a las condiciones y notas
        de DJI. Confirma accesorios y disponibilidad con un asesor.
      </p>
    </section>
  );
}
