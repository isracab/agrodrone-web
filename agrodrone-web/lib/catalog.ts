import companyContacts from "@/data/company-contacts.json";

export const enterprise = [
  {
    id: "matrice-4",
    slug: "matrice-4-series",
    name: "Serie Matrice 4",
    category: "DRONES COMPACTOS",
    headline: "Inteligencia aérea, en un equipo compacto.",
    description:
      "Dos herramientas para distintas misiones: Matrice 4E para levantamientos y cartografía, y Matrice 4T para inspección y observación térmica.",
    features: [
      "Matrice 4E y Matrice 4T",
      "Telémetro láser integrado",
      "Funciones de detección asistida",
    ],
    applications: "Topografía · Inspección · Seguridad",
  },
  {
    id: "dock-3",
    slug: "dock-3",
    name: "DJI Dock 3",
    category: "OPERACIÓN REMOTA",
    headline: "Tu operación, más allá del lugar de despegue.",
    description:
      "Una estación para desplegar los drones Matrice 4D y 4TD y gestionar misiones a distancia con DJI FlightHub 2.",
    features: [
      "Compatible con Matrice 4D y 4TD",
      "Despliegue fijo o montado en vehículo",
      "Gestión con DJI FlightHub 2",
    ],
    applications: "Monitoreo · Inspección de infraestructura",
  },
  {
    id: "zenmuse-l3",
    slug: "zenmuse-l3",
    name: "Zenmuse L3",
    category: "CAPTURA LIDAR",
    headline: "Del terreno a los datos.",
    description:
      "Una solución de captura LiDAR aérea para levantamientos y documentación geoespacial. Explora su integración con Matrice 400 para tu próximo proyecto.",
    features: [
      "Sensor LiDAR aéreo",
      "Captura para datos geoespaciales",
      "Integración con Matrice 400",
    ],
    applications: "Topografía · Cartografía · Modelado del terreno",
  },
  {
    id: "matrice-400",
    slug: "matrice-400",
    name: "Matrice 400",
    category: "PLATAFORMA INDUSTRIAL",
    headline: "Una plataforma. Múltiples posibilidades.",
    description:
      "Plataforma aérea empresarial para misiones exigentes, integración de sensores y trabajo de inspección y levantamiento.",
    features: [
      "Integración de cargas útiles",
      "Detección de obstáculos avanzada",
      "Plataforma para operaciones industriales",
    ],
    applications: "Energía · Infraestructura · Geoespacial",
  },
  {
    id: "matrice-5t",
    slug: "matrice-5t",
    name: "Matrice 5T",
    category: "PRÓXIMAMENTE EN AGRODRONE",
    headline: "El siguiente equipo para tu operación.",
    description:
      "Conoce la propuesta de DJI Matrice 5T. Consulta con nuestro equipo las novedades y su próxima disponibilidad en Agrodrone.",
    features: [
      "Nueva generación Enterprise",
      "Información oficial de DJI",
      "Disponibilidad por confirmar",
    ],
    applications: "Consulta aplicaciones con un asesor",
    upcoming: true,
  },
];
export const agras = [
  { id: "t100", name: "T100", image: "agras-t100-01.jpg" },
  { id: "t70p", name: "T70P", image: "agras-t70p-01.jpg" },
  { id: "t55", name: "T55", image: "agras-t55-01.jpg" },
  { id: "t25p", name: "T25P", image: "agras-t25p-01.jpg" },
];
export const contacts = companyContacts;
