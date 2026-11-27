export type ModelKey = "T100" | "T70P" | "T55" | "T25P";

export type DroneModel = {
  name: string;
  description: string;
  year: string;
  pulv: string;
  disp: string;
  carga: string;
  price: string;
  priceNote?: string;
  priceSecondary?: string;
  badge: string;
  subInfo: string;
  label: string;
  subtitle: string;
  cardFooter: string;
  kit: string[];
  images: { src: string; alt: string }[];
  // Simulation factors
  pulvRatio: number; // Hrs per Ha
  dispRatio: number; // Hrs per Ha
  liquidPerHa: number; // Avg liters applied per Ha
  solidPerHa: number; // Avg kg applied per Ha
  tankCapacityPulv: number; // Liters
  tankCapacityDisp: number; // Liters / kg
};

export const droneData: Record<ModelKey, DroneModel> = {
  T100: {
    name: "AGRAS T100",
    label: "12 Años de Desarrollo DJI Agriculture",
    subtitle: "Capacidad monumental para operaciones agrícolas de gran escala.",
    cardFooter:
      "Pulverización • Dispersión • Elevación — Algoritmos avanzados de seguridad",
    description:
      "El dron Agrícola DJI Agras T100, una creación revolucionaria que lleva doce años en desarrollo, cuenta con una capacidad máxima de carga útil de 100 kg. Su eficiencia operativa se ha duplicado, apoyando múltiples escenarios de aplicación, incluyendo tareas de pulverización, dispersión y elevación de carga. Con sistemas de seguridad líderes en la industria y algoritmos avanzados, ofrece un rendimiento de seguridad imparable y una experiencia operativa inteligente.",
    year: "12 Años de Desarrollo",
    pulv: "100 L",
    disp: "150 L",
    carga: "100 kg",
    price: "$556,000.00",
    priceNote:
      "Tanque de granulado o centrífugas extra opcionales (costo adicional).",
    badge: "AGRAS T100",
    subInfo: "Capacidad monumental para operaciones de gran escala",
    kit: [
      "Dron DJI Agras T100 (Sistema de enfriamiento, Control remoto)",
      "Generador Multifuncional Inverter D14000iE",
      "3 Baterías Inteligentes DB2160",
    ],
    images: [
      { src: "/images/agras-t100-01.jpg", alt: "DJI Agras T100 vista frontal" },
      { src: "/images/agras-t100-02.jpg", alt: "DJI Agras T100 en operación" },
    ],
    pulvRatio: 0.15,
    dispRatio: 0.12,
    liquidPerHa: 10,
    solidPerHa: 15,
    tankCapacityPulv: 100,
    tankCapacityDisp: 150,
  },
  T70P: {
    name: "AGRAS T70P",
    label: "Diseño Mejorado — Sistema de Seguridad 3.0",
    subtitle: "Versatilidad ágil y eficiente para terrenos mixtos.",
    cardFooter:
      "Pulverización • Dispersión • Elevación — Sistema de Seguridad 3.0",
    description:
      "El dron agrícola DJI Agras T70P está recién mejorado para soportar pulverización, esparcimiento y elevación de carga en varios escenarios operativos, con una capacidad máxima de carga útil de 70 kg. Ofrece una eficiencia mejorada mientras presenta el Sistema de Seguridad 3.0 y algoritmos avanzados para una protección integral las 24 horas.",
    year: "Diseño Mejorado 3.0",
    pulv: "70 L",
    disp: "100 L",
    carga: "65 kg",
    price: "$438,000.00",
    priceNote: "Consulta promociones vigentes vía WhatsApp.",
    badge: "AGRAS T70P",
    subInfo: "Versatilidad ágil y eficiente para terrenos mixtos",
    kit: [
      "Dron DJI Agras T70P (Sistema de enfriamiento, Control remoto)",
      "Generador Multifuncional Inverter D14000iE",
      "3 Baterías Inteligentes DB2160",
    ],
    images: [
      { src: "/images/agras-t70p-01.jpg", alt: "DJI Agras T70P vista frontal" },
      { src: "/images/agras-t70p-02.jpg", alt: "DJI Agras T70P en operación" },
    ],
    pulvRatio: 0.22,
    dispRatio: 0.18,
    liquidPerHa: 10,
    solidPerHa: 15,
    tankCapacityPulv: 70,
    tankCapacityDisp: 100,
  },
  T55: {
    name: "AGRAS T55",
    label: "Nueva Generación DJI Agriculture",
    subtitle:
      "Precisión, seguridad y versatilidad para una nueva generación de agricultura inteligente.",
    cardFooter:
      "Pulverización • Esparcido • Elevación — Sistema de Seguridad Inteligente",
    description:
      "El DJI Agras T55 es un dron agrícola de nueva generación diseñado para ofrecer una operación más segura, precisa y eficiente en aplicaciones de pulverización, esparcido y elevación de carga. Mantiene una capacidad de pulverización de 50 litros e incorpora importantes avances tecnológicos, como un radar de ondas milimétricas de alta precisión, sistema de visión cuádruple y algoritmos inteligentes que mejoran la detección de obstáculos incluso bajo lluvia y niebla. Su diseño ligero y su configuración simplificada permiten trabajar con mayor productividad en huertos, parcelas pequeñas y medianas, así como en diversos escenarios agrícolas.",
    year: "Nueva Generación",
    pulv: "50 L",
    disp: "55 kg",
    carga: "40 kg",
    price: "$289,000.00",
    badge: "AGRAS T55",
    subInfo: "Ligero, ideal para huertos y parcelas medianas",
    kit: [
      "1 dron DJI Agras T55",
      "3 baterías inteligentes DB1050",
      "1 generador DJI 8000iE",
    ],
    images: [
      { src: "/images/agras-t55-01.jpg", alt: "DJI Agras T55 vista frontal" },
    ],
    pulvRatio: 0.28,
    dispRatio: 0.23,
    liquidPerHa: 10,
    solidPerHa: 15,
    tankCapacityPulv: 50,
    tankCapacityDisp: 55,
  },
  T25P: {
    name: "AGRAS T25P",
    label: "Diseño Compacto y Plegable",
    subtitle: "Funcionamiento automático e ideal para un solo operador.",
    cardFooter: "Pulverización • Dispersión — Sistema de Seguridad 3.0",
    description:
      "El dron DJI Agras T25P mantiene su diseño compacto y plegable, con pulverización de 20L, el sistema de esparcimiento 4.0 que lo equipa con alimentadores de tornillos de precisión alta, con capacidad de 25kg y el sistema de seguridad 3.0. Destaca en cartografía aérea y protección de plantas, ofreciendo operaciones flexibles y movilidad conveniente, lo que lo hace ideal para las operaciones de una persona sola.",
    year: "Diseño Compacto y Plegable",
    pulv: "20 L",
    disp: "25 kg",
    carga: "25 kg",
    price: "$283,000.00",
    priceNote: "Kit con 3 baterías DB800 y generador DJI D6000i.",
    badge: "AGRAS T25P",
    subInfo: "Funcionamiento automático e ideal para un solo operador",
    kit: [
      "Dron DJI Agras T25P (Sistema de enfriamiento, Control remoto inteligente)",
      "Generador DJI D6000i",
      "3 Baterías Inteligentes DB800",
    ],
    images: [
      { src: "/images/agras-t25p-01.jpg", alt: "DJI Agras T25P vista frontal" },
      { src: "/images/agras-t25p-02.jpg", alt: "DJI Agras T25P en operación" },
    ],
    pulvRatio: 0.35,
    dispRatio: 0.28,
    liquidPerHa: 10,
    solidPerHa: 15,
    tankCapacityPulv: 20,
    tankCapacityDisp: 25,
  },
};

export const modelOrder: ModelKey[] = ["T100", "T70P", "T55", "T25P"];
