import type { PracticeReference } from "@/types/studio";

export const PRACTICE_REFERENCES: PracticeReference[] = [
  // ============================================================================
  // FRUTAS (3)
  // ============================================================================
  {
    slug: "limones-simples",
    level: 0,
    levelLabel: "Nivel 0 · Tu Primer Día",
    title: "Limones al sol",
    category: "Frutas",
    imagePath: "/references/limones-simples.svg",
    durationMinutes: 20,
    summary:
      "Tu mejor primera pintura completa: formas simples, amarillos luminosos, una hoja verde fresca y sombra azulada suave.",
    beginnerFocus:
      "Reservar el brillo blanco del limón y no contaminar el amarillo con la sombra.",
    keyColors: [
      {
        label: "Luz amarilla",
        hex: "#F5DC38",
        usage: "Capa 1 luminosa del cuerpo del limón",
      },
      {
        label: "Sombra cálida",
        hex: "#D69E18",
        usage: "Volumen inferior del limón",
      },
      {
        label: "Verde hoja",
        hex: "#4E8F38",
        usage: "Hoja fresca y tallo",
      },
      {
        label: "Sombra en mesa",
        hex: "#7A8CA8",
        usage: "Sombra proyectada fría sobre la mesa blanca",
      },
    ],
    layers: [
      {
        stepNumber: 1,
        phase: "Preparación",
        title: "Dibujo suave y reserva de brillo",
        waterLevel: "tea",
        paperState: "Seco",
        instruction:
          "Dibujá el óvalo del limón con lápiz muy suave (HB). Marcá un óvalo pequeño arriba a la izquierda que quedará blanco sin pintar.",
        focusColorHex: "#FFFFFF",
      },
      {
        stepNumber: 2,
        phase: "Capa 1",
        title: "Lavado amarillo luminoso",
        waterLevel: "tea",
        paperState: "Seco",
        instruction:
          "Pintá todo el limón rodeando la reserva blanca con amarillo diluido (consistencia Té). Dejá secar 100% antes de hacer la hoja.",
        focusColorHex: "#F5DC38",
      },
      {
        stepNumber: 3,
        phase: "Capa 2",
        title: "Volumen dorado y hoja verde",
        waterLevel: "milk",
        paperState: "Seco",
        instruction:
          "Aplicá amarillo más cálido (Ocre o Cadmio en Leche) en la curva inferior y suavizá el borde superior con pincel húmedo limpio. Pintá la hoja aparte.",
        focusColorHex: "#D69E18",
      },
      {
        stepNumber: 4,
        phase: "Capa 3",
        title: "Sombra proyectada y acento",
        waterLevel: "coffee",
        paperState: "Seco",
        instruction:
          "Cuando el limón esté seco, pintá la sombra gris-azulada en la base con consistencia Café/Leche y un toque oscuro justo debajo donde apoya.",
        focusColorHex: "#7A8CA8",
      },
    ],
  },
  {
    slug: "cereza-brillante",
    level: 1,
    levelLabel: "Nivel 1 · Agua y Lavados",
    title: "Cereza roja con brillo",
    category: "Frutas",
    imagePath: "/references/cereza-brillante.svg",
    durationMinutes: 18,
    summary:
      "Práctica ideal para dominar el rojo vibrante en degradado y las sombras profundas sin usar negro.",
    beginnerFocus:
      "Dejar un destello blanco nítido y profundizar el rojo con un toque mínimo de azul o verde.",
    keyColors: [
      {
        label: "Rojo vivo",
        hex: "#D92B2B",
        usage: "Cuerpo principal iluminado",
      },
      {
        label: "Carmesí sombra",
        hex: "#7A1224",
        usage: "Zona de sombra curva inferior",
      },
      {
        label: "Tallo verde",
        hex: "#587A32",
        usage: "Rama curva fina",
      },
    ],
    layers: [
      {
        stepNumber: 1,
        phase: "Preparación",
        title: "Círculo ligeramente achatado",
        waterLevel: "tea",
        paperState: "Seco",
        instruction:
          "Dibujá la cereza y reservá una ventanita curva blanca en la parte superior izquierda.",
        focusColorHex: "#FFFFFF",
      },
      {
        stepNumber: 2,
        phase: "Capa 1",
        title: "Base roja fluida",
        waterLevel: "coffee",
        paperState: "Seco",
        instruction:
          "Cubrí la cereza con rojo claro (consistencia Café) dejando intacto el rectángulo blanco de brillo.",
        focusColorHex: "#D92B2B",
      },
      {
        stepNumber: 3,
        phase: "Capa 2",
        title: "Sombra profunda húmedo sobre húmedo",
        waterLevel: "cream",
        paperState: "Brillo espejo",
        instruction:
          "Mientras la capa 1 brilla pareja, tocá el borde derecho inferior con Carmesí + una pizca de Azul Ultramar (Crema) para que se funda suave.",
        focusColorHex: "#7A1224",
      },
      {
        stepNumber: 4,
        phase: "Capa 3",
        title: "Tallo fino y sombra debajo",
        waterLevel: "milk",
        paperState: "Seco",
        instruction:
          "Con todo seco, trazá el tallo fino con la punta del pincel y agregá una sombra corta en la base.",
        focusColorHex: "#587A32",
      },
    ],
  },
  {
    slug: "pera-otonal",
    level: 2,
    levelLabel: "Nivel 2 · Teoría del Color",
    title: "Pera dorada y rojiza",
    category: "Frutas",
    imagePath: "/references/pera-otonal.svg",
    durationMinutes: 25,
    summary:
      "Fusioná amarillos, verdes suaves y un rubor rojizo sobre papel húmedo para lograr una transición natural sin cortes.",
    beginnerFocus:
      "Húmedo sobre húmedo controlado y temperatura cálida vs. sombra fría.",
    keyColors: [
      {
        label: "Verde pera claro",
        hex: "#C5D453",
        usage: "Base luminosa izquierda",
      },
      {
        label: "Rubor cálido",
        hex: "#D4653B",
        usage: "Mancha rosada-naranja en el costado",
      },
      {
        label: "Ocre dorado",
        hex: "#BA862B",
        usage: "Transición media",
      },
      {
        label: "Sombra violácea",
        hex: "#595570",
        usage: "Sombra proyectada y borde oscuro",
      },
    ],
    layers: [
      {
        stepNumber: 1,
        phase: "Capa 1",
        title: "Fusión húmeda amarillo-verde",
        waterLevel: "milk",
        paperState: "Brillo espejo",
        instruction:
          "Mojá el interior de la pera con agua limpia (dejando un hilito seco de luz), aplicá amarillo verdoso y dejá caer un toque de rojo suave en la panza derecha.",
        focusColorHex: "#C5D453",
      },
      {
        stepNumber: 2,
        phase: "Secado",
        title: "Pausa completa",
        waterLevel: "tea",
        paperState: "Seco",
        instruction:
          "Esperá a que no quede nada de frío al tacto antes de pintar pecas o tallo.",
        focusColorHex: "#BA862B",
      },
      {
        stepNumber: 3,
        phase: "Capa 2",
        title: "Sombra de volumen y tallo",
        waterLevel: "milk",
        paperState: "Seco",
        instruction:
          "Agregá sombra suave en el lado derecho, pintá el tallo marrón y la sombra proyectada violácea en la mesa.",
        focusColorHex: "#595570",
      },
    ],
  },

  // ============================================================================
  // FLORES Y HOJAS (3)
  // ============================================================================
  {
    slug: "hojas-eucalipto",
    level: 0,
    levelLabel: "Nivel 0 · Tu Primer Día",
    title: "Ramo de hojas de eucalipto",
    category: "Flores y hojas",
    imagePath: "/references/hojas-eucalipto.svg",
    durationMinutes: 18,
    summary:
      "Ejercicio relajante ideal para soltar la muñeca usando la presión del pincel redondo para formar hojas en una sola pincelada.",
    beginnerFocus:
      "Combinar tonos de verde frío (con azul) y verde cálido (con ocre) en hojas vecinas.",
    keyColors: [
      {
        label: "Verde eucalipto",
        hex: "#5C9178",
        usage: "Hojas azuladas frías",
      },
      {
        label: "Verde oliva claro",
        hex: "#8AA85A",
        usage: "Hojas jóvenes cálidas",
      },
      {
        label: "Tallo siena",
        hex: "#7A523B",
        usage: "Rama fina central",
      },
    ],
    layers: [
      {
        stepNumber: 1,
        phase: "Capa 1",
        title: "Tallo fino y hojas sueltas",
        waterLevel: "milk",
        paperState: "Seco",
        instruction:
          "Trazá un tallo curvo fino con la punta del pincel. Luego presioná el cuerpo del pincel y levantá hacia la punta para cada hoja.",
        focusColorHex: "#5C9178",
      },
      {
        stepNumber: 2,
        phase: "Capa 2",
        title: "Hojas superpuestas en veladura",
        waterLevel: "coffee",
        paperState: "Seco",
        instruction:
          "Cuando sequen las primeras, agregá 3 o 4 hojas más oscuras o azuladas que pasen por detrás para dar profundidad.",
        focusColorHex: "#8AA85A",
      },
    ],
  },
  {
    slug: "tulipan-rosa",
    level: 1,
    levelLabel: "Nivel 1 · Agua y Lavados",
    title: "Tulipán rosa en veladuras",
    category: "Flores y hojas",
    imagePath: "/references/tulipan-rosa.svg",
    durationMinutes: 22,
    summary:
      "Aprendé a separar pétalos cercanos dejando secar entre capa y capa o dejando una fina línea blanca entre ellos.",
    beginnerFocus:
      "Evitar que los pétalos se peguen en una sola mancha dejando secar el pétalo central primero.",
    keyColors: [
      {
        label: "Rosa lavado",
        hex: "#F299B8",
        usage: "Pétalos exteriores iluminados",
      },
      {
        label: "Magenta intenso",
        hex: "#B8255F",
        usage: "Base de pétalos y sombra interior",
      },
      {
        label: "Verde tallo",
        hex: "#4A7D36",
        usage: "Tallo firme y hoja envolvente",
      },
    ],
    layers: [
      {
        stepNumber: 1,
        phase: "Capa 1",
        title: "Pétalos laterales claros",
        waterLevel: "tea",
        paperState: "Seco",
        instruction:
          "Pintá los dos pétalos exteriores en rosa muy aguado (Té), degradando hacia la punta casi blanca. Dejá secar.",
        focusColorHex: "#F299B8",
      },
      {
        stepNumber: 2,
        phase: "Capa 2",
        title: "Pétalo central y tallo",
        waterLevel: "milk",
        paperState: "Seco",
        instruction:
          "Con los laterales secos, pintá el pétalo central con un rosa un poco más intenso para separarlo. Pintá tallo y hoja.",
        focusColorHex: "#B8255F",
      },
      {
        stepNumber: 3,
        phase: "Capa 3",
        title: "Profundidad en la base de la copa",
        waterLevel: "cream",
        paperState: "Seco",
        instruction:
          "Reforzá la base donde nacen los pétalos con consistencia Crema suavizando el borde hacia arriba.",
        focusColorHex: "#4A7D36",
      },
    ],
  },
  {
    slug: "lavanda-silvestre",
    level: 2,
    levelLabel: "Nivel 2 · Teoría del Color",
    title: "Espigas de lavanda",
    category: "Flores y hojas",
    imagePath: "/references/lavanda-silvestre.svg",
    durationMinutes: 24,
    summary:
      "Práctica expresiva de pinceladas sueltas con violetas cálidos y fríos que crean textura floral sin dibujar cada pétalo.",
    beginnerFocus:
      "Variar la temperatura del violeta (más rosa arriba, más azul abajo) para dar vida a la espiga.",
    keyColors: [
      {
        label: "Lavanda luminosa",
        hex: "#A687C9",
        usage: "Brotes iluminados superiores",
      },
      {
        label: "Violeta sombra",
        hex: "#58357D",
        usage: "Florecillas en sombra",
      },
      {
        label: "Verde salvia",
        hex: "#67855E",
        usage: "Tallos largos y hojas finas",
      },
    ],
    layers: [
      {
        stepNumber: 1,
        phase: "Capa 1",
        title: "Toques sueltos de flores",
        waterLevel: "milk",
        paperState: "Seco",
        instruction:
          "Hacé pequeños toquecitos inclinados con la punta del pincel alternando espacios blancos de aire entre las flores.",
        focusColorHex: "#A687C9",
      },
      {
        stepNumber: 2,
        phase: "Capa 2",
        title: "Acentos violeta profundo y tallos",
        waterLevel: "cream",
        paperState: "Seco",
        instruction:
          "Sumá toques de violeta más azulado en el lado derecho de cada espiga y conectalos con tallos verde salvia muy finos.",
        focusColorHex: "#58357D",
      },
    ],
  },

  // ============================================================================
  // OBJETOS SIMPLES (3)
  // ============================================================================
  {
    slug: "taza-ceramica",
    level: 1,
    levelLabel: "Nivel 1 · Agua y Lavados",
    title: "Taza de cerámica cálida",
    category: "Objetos simples",
    imagePath: "/references/taza-ceramica.svg",
    durationMinutes: 22,
    summary:
      "Dominá los cilindros y el volumen curvo con una taza terracota de líneas sencillas.",
    beginnerFocus:
      "Degradar un objeto curvo de luz a sombra y dibujar la elipse interior oscura.",
    keyColors: [
      {
        label: "Terracota luz",
        hex: "#E08B67",
        usage: "Lado iluminado de la taza",
      },
      {
        label: "Terracota sombra",
        hex: "#9E4226",
        usage: "Curva derecha en sombra",
      },
      {
        label: "Café interior",
        hex: "#4A2C21",
        usage: "Interior de la taza con bebida",
      },
      {
        label: "Sombra mesa",
        hex: "#6E7585",
        usage: "Sombra alargada proyectada",
      },
    ],
    layers: [
      {
        stepNumber: 1,
        phase: "Capa 1",
        title: "Cuerpo terracota con brillo vertical",
        waterLevel: "coffee",
        paperState: "Seco",
        instruction:
          "Pintá la taza dejando una franja vertical blanca a la izquierda como reflejo brillante de la cerámica.",
        focusColorHex: "#E08B67",
      },
      {
        stepNumber: 2,
        phase: "Capa 2",
        title: "Sombra curva e interior",
        waterLevel: "milk",
        paperState: "Seco",
        instruction:
          "Oscurecé el lado derecho de la taza degradando hacia el centro. Pintá el café interior en marrón oscuro.",
        focusColorHex: "#9E4226",
      },
      {
        stepNumber: 3,
        phase: "Capa 3",
        title: "Asa y sombra en la mesa",
        waterLevel: "milk",
        paperState: "Seco",
        instruction:
          "Agregá el asa con un trazo seguro y la sombra proyectada hacia la derecha debajo de la base.",
        focusColorHex: "#6E7585",
      },
    ],
  },
  {
    slug: "regadera-vintage",
    level: 2,
    levelLabel: "Nivel 2 · Teoría del Color",
    title: "Regadera azul metálica",
    category: "Objetos simples",
    imagePath: "/references/regadera-vintage.svg",
    durationMinutes: 28,
    summary:
      "Practicá reflejos metálicos usando contrastes marcados de azul cerúleo claro y gris pizarra.",
    beginnerFocus:
      "Combinar bordes duros en los reflejos con degradados suaves en el cuerpo.",
    keyColors: [
      {
        label: "Azul esmalte claro",
        hex: "#78B2D9",
        usage: "Base luminosa del metal",
      },
      {
        label: "Azul acero oscuro",
        hex: "#2C4D6E",
        usage: "Reflejos y sombras del cuerpo",
      },
      {
        label: "Bronce rociador",
        hex: "#B88542",
        usage: "Pico rociador cálido",
      },
    ],
    layers: [
      {
        stepNumber: 1,
        phase: "Capa 1",
        title: "Lavado base dejando franjas blancas",
        waterLevel: "coffee",
        paperState: "Seco",
        instruction:
          "Pintá el cuerpo con azul claro dejando dos reflejos verticales blancos nítidos. Pintá aparte el rociador dorado.",
        focusColorHex: "#78B2D9",
      },
      {
        stepNumber: 2,
        phase: "Capa 2",
        title: "Bandadas de sombra metálica",
        waterLevel: "milk",
        paperState: "Seco",
        instruction:
          "Colocá franjas oscuras de azul acero junto a los reflejos blancos (el alto contraste hace que parezca metal brillante).",
        focusColorHex: "#2C4D6E",
      },
      {
        stepNumber: 3,
        phase: "Capa 3",
        title: "Manija, pico y sombra",
        waterLevel: "cream",
        paperState: "Seco",
        instruction:
          "Definí la sombra debajo del asa y el pico, y anclá la regadera al suelo con su sombra.",
        focusColorHex: "#B88542",
      },
    ],
  },
  {
    slug: "farol-callejero",
    level: 3,
    levelLabel: "Nivel 3 · Volumen y Texturas",
    title: "Farol con luz cálida",
    category: "Objetos simples",
    imagePath: "/references/farol-callejero.svg",
    durationMinutes: 30,
    summary:
      "Contrastá una luz amarilla brillante en el cristal contra un marco oscuro de hierro en 3 valores claros.",
    beginnerFocus:
      "Proteger la luz amarilla cálida antes de rodearla con el cielo crepuscular y el hierro oscuro.",
    keyColors: [
      {
        label: "Luz cálida interior",
        hex: "#FCE172",
        usage: "Brillo de la lámpara y halo",
      },
      {
        label: "Crepúsculo azul",
        hex: "#46638A",
        usage: "Fondo suave alrededor del farol",
      },
      {
        label: "Hierro oscuro",
        hex: "#262B33",
        usage: "Estructura metálica en última capa",
      },
    ],
    layers: [
      {
        stepNumber: 1,
        phase: "Capa 1",
        title: "Halo de luz amarillo en húmedo",
        waterLevel: "tea",
        paperState: "Brillo espejo",
        instruction:
          "Mojá el cielo alrededor del farol, poné amarillo suave dentro del vidrio y fundilo hacia afuera con azul crepuscular (sin tocarlos fuerte).",
        focusColorHex: "#FCE172",
      },
      {
        stepNumber: 2,
        phase: "Secado",
        title: "Secado total",
        waterLevel: "tea",
        paperState: "Seco",
        instruction:
          "Esperá a que el cielo y la luz estén totalmente secos para que las barras de hierro no se corran.",
        focusColorHex: "#46638A",
      },
      {
        stepNumber: 3,
        phase: "Capa 3",
        title: "Silueta de hierro (Crema)",
        waterLevel: "cream",
        paperState: "Seco",
        instruction:
          "Mezclá Ultramar + Siena Tostada (o Gris de Payne) en consistencia Crema y dibujá el techo y marcos del farol sobre el fondo.",
        focusColorHex: "#262B33",
      },
    ],
  },

  // ============================================================================
  // PAISAJES Y CIELOS (3)
  // ============================================================================
  {
    slug: "cielo-nubes-suaves",
    level: 1,
    levelLabel: "Nivel 1 · Agua y Lavados",
    title: "Pradera bajo cielo con nubes",
    category: "Paisajes y cielos",
    imagePath: "/references/cielo-nubes-suaves.svg",
    durationMinutes: 20,
    summary:
      "Tu primer paisaje minimalista: un degradado de cielo dejando nubes blancas y una colina verde simple.",
    beginnerFocus:
      "Trabajar primero el cielo completo y esperar a que seque antes de pintar la colina.",
    keyColors: [
      {
        label: "Azul cielo",
        hex: "#6AAEE0",
        usage: "Lavado superior del cielo",
      },
      {
        label: "Pradera iluminada",
        hex: "#84B852",
        usage: "Colina verde al sol",
      },
      {
        label: "Sombra colina",
        hex: "#3E6B38",
        usage: "Base verde más profunda",
      },
    ],
    layers: [
      {
        stepNumber: 1,
        phase: "Capa 1",
        title: "Cielo dejando nubes blancas",
        waterLevel: "coffee",
        paperState: "Seco",
        instruction:
          "Pintá el cielo en franjas de arriba hacia abajo rodeando 2 o 3 formas esponjosas blancas que serán tus nubes. Secá por completo.",
        focusColorHex: "#6AAEE0",
      },
      {
        stepNumber: 2,
        phase: "Capa 2",
        title: "Colina verde en degradado",
        waterLevel: "milk",
        paperState: "Seco",
        instruction:
          "Cubrí la colina inferior con verde claro arriba y un verde más azulado en la parte baja.",
        focusColorHex: "#84B852",
      },
      {
        stepNumber: 3,
        phase: "Capa 3",
        title: "Sombra suave debajo de las nubes",
        waterLevel: "tea",
        paperState: "Seco",
        instruction:
          "Con azul súper aguado + una pizca de rojo/rosa, marcá apenas la base plana de cada nube para darles volumen.",
        focusColorHex: "#3E6B38",
      },
    ],
  },
  {
    slug: "lago-montana",
    level: 2,
    levelLabel: "Nivel 2 · Teoría del Color",
    title: "Montañas en capas y lago",
    category: "Paisajes y cielos",
    imagePath: "/references/lago-montana.svg",
    durationMinutes: 28,
    summary:
      "Aprendé perspectiva atmosférica: las montañas lejanas se ven más claras y azuladas; las cercanas más oscuras y definidas.",
    beginnerFocus:
      "Encadenar 3 capas de montaña de atrás hacia adelante dejando secar cada una.",
    keyColors: [
      {
        label: "Montaña lejana",
        hex: "#9AB4D4",
        usage: "Silueta azulada muy aguada (Té)",
      },
      {
        label: "Montaña media",
        hex: "#58789E",
        usage: "Segunda cadena en consistencia Café/Leche",
      },
      {
        label: "Pinos primer plano",
        hex: "#294537",
        usage: "Orilla cercana oscura (Crema)",
      },
      {
        label: "Atardecer suave",
        hex: "#F2C98A",
        usage: "Luz cálida en cielo y reflejo del lago",
      },
    ],
    layers: [
      {
        stepNumber: 1,
        phase: "Capa 1",
        title: "Cielo cálido y reflejo en el agua",
        waterLevel: "tea",
        paperState: "Brillo espejo",
        instruction:
          "Pintá el cielo y el agua al mismo tiempo con amarillo/durazno muy aguado arriba y abajo, dejando una banda clara en el centro.",
        focusColorHex: "#F2C98A",
      },
      {
        stepNumber: 2,
        phase: "Capa 2",
        title: "Montañas lejanas (Té → Leche)",
        waterLevel: "coffee",
        paperState: "Seco",
        instruction:
          "Pintá la montaña más lejana muy clara. Esperá 3 minutos a que seque y pintá la segunda montaña encima más oscura.",
        focusColorHex: "#9AB4D4",
      },
      {
        stepNumber: 3,
        phase: "Capa 3",
        title: "Orilla cercana y reflejos horizontales",
        waterLevel: "cream",
        paperState: "Seco",
        instruction:
          "Pintá la orilla oscura en primer plano y trazá algunas rayitas horizontales en el lago para sugerir el agua.",
        focusColorHex: "#294537",
      },
    ],
  },
  {
    slug: "atardecer-mar",
    level: 3,
    levelLabel: "Nivel 3 · Volumen y Texturas",
    title: "Atardecer brillante sobre el mar",
    category: "Paisajes y cielos",
    imagePath: "/references/atardecer-mar.svg",
    durationMinutes: 26,
    summary:
      "Combiná húmedo sobre húmedo en el cielo con pincel seco brillante para los destellos del sol sobre las olas.",
    beginnerFocus:
      "Evitar que el azul del cielo se mezcle con el naranja formando lodo usando un puente dorado luminoso.",
    keyColors: [
      {
        label: "Sol y horizonte",
        hex: "#FCD462",
        usage: "Centro luminoso del atardecer",
      },
      {
        label: "Naranja coral",
        hex: "#E87A48",
        usage: "Transición media entre sol y cielo",
      },
      {
        label: "Azul crepúsculo",
        hex: "#39527A",
        usage: "Parte alta del cielo y mar lejano",
      },
    ],
    layers: [
      {
        stepNumber: 1,
        phase: "Capa 1",
        title: "Cielo húmedo en 3 franjas",
        waterLevel: "milk",
        paperState: "Brillo espejo",
        instruction:
          "Pintá el horizonte amarillo, subí con rosa/naranja coral (nunca toques directo el azul al amarillo) y terminá arriba con azul.",
        focusColorHex: "#FCD462",
      },
      {
        stepNumber: 2,
        phase: "Capa 2",
        title: "Mar con pincel seco central",
        waterLevel: "milk",
        paperState: "Seco",
        instruction:
          "Con el cielo seco, trazá el mar azul desde los bordes hacia el centro dejando destellos blancos horizontales debajo del sol.",
        focusColorHex: "#39527A",
      },
      {
        stepNumber: 3,
        phase: "Capa 3",
        title: "Olas oscuras cercanas",
        waterLevel: "cream",
        paperState: "Seco",
        instruction:
          "Agregá 4 o 5 trazos horizontales oscuros en la parte baja del mar para dar sensación de distancia.",
        focusColorHex: "#E87A48",
      },
    ],
  },
];

export const REFERENCES_BY_SLUG = new Map(
  PRACTICE_REFERENCES.map((r) => [r.slug, r])
);
