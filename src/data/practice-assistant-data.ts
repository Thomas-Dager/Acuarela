import type { TonalFamilyId } from "@/lib/color/colorAnalysis";
import type { WaterConsistency } from "@/types/studio";

export interface SceneDepthLayer {
  planeName: string;
  title: string;
  waterLevel: WaterConsistency;
  edgeType: "Suave (húmedo sobre húmedo)" | "Nítido (sobre papel seco)" | "Reserva blanca intacta";
  temperatureNote: string;
  targetHex: string;
  instruction: string;
}

export interface SceneDepthPlan {
  id: string;
  title: string;
  subtitle: string;
  recommendedFamily: TonalFamilyId;
  whyItGetsFlat: string;
  antiFlatTips: string[];
  layers: SceneDepthLayer[];
}

export const SCENE_DEPTH_PLANS: SceneDepthPlan[] = [
  {
    id: "forest-landscape",
    title: "Paisaje de Bosque",
    subtitle: "Separar árboles lejanos en niebla de copas iluminadas y troncos en primer plano.",
    recommendedFamily: "verdes",
    whyItGetsFlat:
      "Pintar todos los árboles con el mismo Sap Green (Verde Vejiga) de principio a fin borra la distancia y vuelve el bosque una pared verde plana.",
    antiFlatTips: [
      "Enfriá y aclará los árboles del fondo (con azul y consistencia Té) para simular aire entre vos y el bosque.",
      "Usá verdes cálidos y limpios (Amarillo + Azul sin mutear) en las copas donde pega el sol.",
      "Oscurecé las sombras internas con un verde muteado (agregando un toque de Carmesí o Tierra Siena) y dejá algunos huecos blancos de luz entre ramas.",
    ],
    layers: [
      {
        planeName: "1. Luz y cielo",
        title: "Cielo suave + claros entre copas",
        waterLevel: "tea",
        edgeType: "Reserva blanca intacta",
        temperatureNote: "Claro y frío arriba / luminoso entre ramas",
        targetHex: "#9DCBE8",
        instruction:
          "Pintá primero el cielo muy aguado dejando respirar luz blanca en la línea de los árboles. Secá al 100%.",
      },
      {
        planeName: "2. Fondo lejano",
        title: "Árboles lejanos en niebla azulada",
        waterLevel: "coffee",
        edgeType: "Suave (húmedo sobre húmedo)",
        temperatureNote: "Frío y apagado (poca saturación)",
        targetHex: "#6F918A",
        instruction:
          "Humedecé suavemente y pintá siluetas sin detalle de los árboles del fondo con verde azulado suave. Sin bordes duros.",
      },
      {
        planeName: "3. Plano medio",
        title: "Copas al sol y follaje vivo",
        waterLevel: "milk",
        edgeType: "Nítido (sobre papel seco)",
        temperatureNote: "Cálido y vibrante (no muteado)",
        targetHex: "#5E9E35",
        instruction:
          "Con el fondo seco, pintá masas de hojas con verde cálido limpio dejando pequeños espacios claros para que el bosque respire.",
      },
      {
        planeName: "4. Primer plano y sombras",
        title: "Sombras profundas y troncos oscuros",
        waterLevel: "cream",
        edgeType: "Nítido (sobre papel seco)",
        temperatureNote: "Oscuro y quebrado (mayor contraste)",
        targetHex: "#243D2C",
        instruction:
          "Definí la base de los arbustos cercanos, troncos y sombras entre ramas usando tu verde más oscuro o marrón cálido/frío en Crema.",
      },
    ],
  },
  {
    id: "mountains-lake",
    title: "Montañas y Lago",
    subtitle: "Perspectiva atmosférica en capas sucesivas sin ensuciar el reflejo.",
    recommendedFamily: "azules",
    whyItGetsFlat:
      "Hacer todas las montañas con el mismo azul oscuro elimina la sensación de kilómetros de distancia.",
    antiFlatTips: [
      "Cada montaña más cercana sube un escalón de oscuridad: Té → Café → Leche → Crema.",
      "Dejá secar por completo entre montaña y montaña para que los bordes de cada cadena queden limpios.",
    ],
    layers: [
      {
        planeName: "1. Cielo y espejo de agua",
        title: "Gradiente cálido/frío",
        waterLevel: "tea",
        edgeType: "Suave (húmedo sobre húmedo)",
        temperatureNote: "Luminoso (Té muy transparente)",
        targetHex: "#F2C98A",
        instruction:
          "Cubrí cielo y lago con un lavado suave dejando una banda casi blanca en el horizonte.",
      },
      {
        planeName: "2. Cordillera lejana",
        title: "Silueta atmosférica pálida",
        waterLevel: "tea",
        edgeType: "Nítido (sobre papel seco)",
        temperatureNote: "Frío azulado muy claro",
        targetHex: "#9BB4D4",
        instruction:
          "Trazá la montaña más lejana sin detalles, con bordes suaves hacia la base.",
      },
      {
        planeName: "3. Cordillera media",
        title: "Volumen con cara en sombra",
        waterLevel: "milk",
        edgeType: "Nítido (sobre papel seco)",
        temperatureNote: "Azul grisáceo medio",
        targetHex: "#4F6E94",
        instruction:
          "Con la primera montaña seca, pintá la segunda más oscura sugiriendo una ladera en sombra.",
      },
      {
        planeName: "4. Orilla cercana",
        title: "Primer plano en alto contraste",
        waterLevel: "cream",
        edgeType: "Nítido (sobre papel seco)",
        temperatureNote: "Oscuro cálido-neutro",
        targetHex: "#2A3E36",
        instruction:
          "Pintá la orilla cercana en consistencia Crema y agregá 4 o 5 rayitas horizontales en el lago.",
      },
    ],
  },
  {
    id: "botanical-flowers",
    title: "Flores y Botánica",
    subtitle: "Pétalos luminosos que no se pegan en una sola mancha plana.",
    recommendedFamily: "rojos-rosas",
    whyItGetsFlat:
      "Pintar todos los pétalos de una sola vez con el mismo tono medio quita toda la delicadeza y hace que parezcan pegados.",
    antiFlatTips: [
      "Nunca pintes dos pétalos contiguos mientras uno esté húmedo; saltá al pétalo opuesto o dejá 1 mm de blanco entre ellos.",
      "Llevá el tono más intenso al centro donde nacen los pétalos y dejá los bordes hacia la luz en consistencia Té.",
    ],
    layers: [
      {
        planeName: "1. Luz en pétalos",
        title: "Veladura suave de base",
        waterLevel: "tea",
        edgeType: "Reserva blanca intacta",
        temperatureNote: "Luminoso y delicado",
        targetHex: "#F5B8CC",
        instruction:
          "Pintá los pétalos iluminados muy aguados degradando hacia el borde casi blanco.",
      },
      {
        planeName: "2. Pétalos en sombra suave",
        title: "Separar planos florales",
        waterLevel: "milk",
        edgeType: "Nítido (sobre papel seco)",
        temperatureNote: "Más frío / saturado",
        targetHex: "#C93E72",
        instruction:
          "Con la capa 1 seca, definí los pétalos posteriores o doblados con tono medio.",
      },
      {
        planeName: "3. Tallos y hojas",
        title: "Verdes fríos y cálidos alternados",
        waterLevel: "milk",
        edgeType: "Nítido (sobre papel seco)",
        temperatureNote: "Verde orgánico natural",
        targetHex: "#4F8545",
        instruction:
          "Variá el verde de las hojas cercanas a la flor (más cálido en puntas, más azulado detrás).",
      },
      {
        planeName: "4. Corazón y sombra profunda",
        title: "Acentos mínimos en Crema",
        waterLevel: "cream",
        edgeType: "Nítido (sobre papel seco)",
        temperatureNote: "Alto contraste puntual",
        targetHex: "#6E183C",
        instruction:
          "Tocá apenas la base interna de la copa y los estambres para generar foco visual.",
      },
    ],
  },
  {
    id: "still-life-fruits",
    title: "Frutas y Objetos (Volumen)",
    subtitle: "Convertir un círculo plano en una esfera tridimensional brillante.",
    recommendedFamily: "calidos",
    whyItGetsFlat:
      "Rellenar todo el objeto con color parejo sin reserva blanca ni sombra propia proyectada lo deja como un sticker 2D.",
    antiFlatTips: [
      "Reservá el brillo blanco intacto desde el segundo cero.",
      "La sombra propia del objeto debe ser más oscura Y más fría que la zona al sol, nunca solo 'más pintura del mismo color'.",
    ],
    layers: [
      {
        planeName: "1. Brillo y luz",
        title: "Reserva blanca + lavado Té",
        waterLevel: "tea",
        edgeType: "Reserva blanca intacta",
        temperatureNote: "Cálido luminoso",
        targetHex: "#F7E26B",
        instruction:
          "Rodeá la reserva blanca de brillo con un lavado muy claro en toda la fruta.",
      },
      {
        planeName: "2. Color local",
        title: "Volumen medio curvo",
        waterLevel: "milk",
        edgeType: "Suave (húmedo sobre húmedo)",
        temperatureNote: "Saturado y limpio",
        targetHex: "#E3A624",
        instruction:
          "Depositá el tono principal en el centro y costado curvo, suavizando hacia la zona brillante.",
      },
      {
        planeName: "3. Sombra propia",
        title: "Curva opuesta a la luz",
        waterLevel: "cream",
        edgeType: "Suave (húmedo sobre húmedo)",
        temperatureNote: "Quebrado con complementario",
        targetHex: "#9C682B",
        instruction:
          "Oscurecé el borde inferior opuesto a la luz agregando un toque sutil de azul/violeta.",
      },
      {
        planeName: "4. Sombra en mesa",
        title: "Anclaje frío nítido",
        waterLevel: "milk",
        edgeType: "Nítido (sobre papel seco)",
        temperatureNote: "Frío grisáceo (Ultramar + Siena)",
        targetHex: "#5C687D",
        instruction:
          "Con el objeto seco, pintá la sombra debajo donde apoya con un borde bien oscuro justo en el contacto.",
      },
    ],
  },
];

export const PRE_LAYER_CHECKLIST = [
  {
    id: "dry-hand",
    title: "¿El papel está realmente seco (no frío al dorso de la mano)?",
    detail: "Si seguís sintiendo frescura al tocar suavemente con el dorso, esperá 2 minutos o usá secador para evitar coliflores.",
  },
  {
    id: "enough-puddle",
    title: "¿Preparaste mezcla suficiente en el pocillo?",
    detail: "Quedarse sin color a mitad de un cielo o montaña obliga a parar y deja cortes duros.",
  },
  {
    id: "water-check",
    title: "¿El pincel tiene menos agua que el papel (si el papel está húmedo)?",
    detail: "Regla anti-coliflor: papel brillo espejo pide pincel consistencia Leche o Crema, nunca Té chorreando.",
  },
  {
    id: "clean-water-jar",
    title: "¿Tu frasco #2 de agua limpia sigue transparente?",
    detail: "Si se puso gris, cambialo antes de tocar amarillos, pieles o rosas luminosos.",
  },
  {
    id: "value-contrast",
    title: "¿Estás preservando los blancos y planeando dónde irá el oscuro final?",
    detail: "La profundidad nace de tener luces claras (Té/blanco), tonos medios (Leche) y acentos oscuros (Crema).",
  },
] as const;
