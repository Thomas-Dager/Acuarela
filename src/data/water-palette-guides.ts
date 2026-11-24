import type {
  ErrorClinicItem,
  PaperWetnessCell,
  WaterConsistencyGuide,
} from "@/types/studio";

export const WATER_CONSISTENCY_GUIDES: WaterConsistencyGuide[] = [
  {
    id: "tea",
    name: "Té",
    ratioLabel: "90% agua · 10% pigmento",
    waterRatio: 0.82,
    pigmentPercent: 10,
    waterPercent: 90,
    brushFeel:
      "Líquido totalmente ligero, transparente y veloz; casi como agua teñida.",
    dropBehavior:
      "Si inclinás la paleta, la gota corre rápido y deja el fondo blanco casi intacto.",
    idealFor: [
      "Primeros lavados luminosos",
      "Cielos muy claros",
      "Humedecer zonas grandes con un toque de color",
      "Luces cálidas iniciales sobre frutas o piel",
    ],
    swatchExampleHex: "#1A328F",
    swatchDilutedHex: "#CBD8F7",
  },
  {
    id: "coffee",
    name: "Café",
    ratioLabel: "75% agua · 25% pigmento",
    waterRatio: 0.62,
    pigmentPercent: 25,
    waterPercent: 75,
    brushFeel:
      "Fluido como café de filtro; corre fácil sin resistencia pero ya tiñe con claridad.",
    dropBehavior:
      "Al inclinar la paleta forma un charquito brillante que avanza con suavidad.",
    idealFor: [
      "Degradados de cielo azul",
      "Fondos suaves y montañas lejanas",
      "Primera capa de hojas o pétalos",
      "Veladuras medias sobre capas secas",
    ],
    swatchExampleHex: "#1A328F",
    swatchDilutedHex: "#87A4EB",
  },
  {
    id: "milk",
    name: "Leche",
    ratioLabel: "55% agua · 45% pigmento",
    waterRatio: 0.42,
    pigmentPercent: 45,
    waterPercent: 55,
    brushFeel:
      "Cuerpo medio, sedoso y equilibrado; la consistencia todoterreno más usada.",
    dropBehavior:
      "Mantiene forma de gota en el pocillo y se mueve lento al inclinar la paleta.",
    idealFor: [
      "Color principal de objetos, frutas y flores",
      "Capas medias (valor medio)",
      "Sombras suaves proyectadas",
      "Pinceladas definidas que conservan transparencia",
    ],
    swatchExampleHex: "#1A328F",
    swatchDilutedHex: "#4D6ED1",
  },
  {
    id: "cream",
    name: "Crema",
    ratioLabel: "30% agua · 70% pigmento",
    waterRatio: 0.22,
    pigmentPercent: 70,
    waterPercent: 30,
    brushFeel:
      "Denso y aterciopelado; sentís el pigmento cubriendo las cerdas del pincel.",
    dropBehavior:
      "Casi no escurre al inclinar la paleta; se queda quieto donde lo mezclaste.",
    idealFor: [
      "Sombras oscuras y profundas",
      "Detalles nítidos en la última capa",
      "Ramas finas y tallos",
      "Aplicar sobre papel húmedo sin que se expanda demasiado",
    ],
    swatchExampleHex: "#1A328F",
    swatchDilutedHex: "#27419E",
  },
  {
    id: "butter",
    name: "Mantequilla",
    ratioLabel: "10% agua · 90% pigmento",
    waterRatio: 0.06,
    pigmentPercent: 90,
    waterPercent: 10,
    brushFeel:
      "Espeso, directo de la pastilla húmeda o del tubo; se frena si el papel está seco.",
    dropBehavior:
      "No forma gota; es una pasta brillante concentrada.",
    idealFor: [
      "Acentos oscuros finales muy pequeños",
      "Pincel seco (textura de roca, corteza o espuma de mar)",
      "Oscurecer pupilas o grietas mínimas",
    ],
    swatchExampleHex: "#1A328F",
    swatchDilutedHex: "#1A328F",
  },
];

export const PAPER_WETNESS_CELLS: PaperWetnessCell[] = [
  {
    paperState: "Empapado",
    paperDescription:
      "Hay charcos visibles o agua suelta sobre el papel que se mueve al inclinarlo.",
    brushLoad: "Pincel muy cargado (Te)",
    effectTitle: "Coliflor garantizado (Bloom)",
    effectDescription:
      "El agua extra del pincel empuja el pigmento hacia los bordes creando aureolas duras e impredecibles.",
    risk: "bloom",
  },
  {
    paperState: "Empapado",
    paperDescription:
      "Hay charcos visibles o agua suelta sobre el papel que se mueve al inclinarlo.",
    brushLoad: "Pincel medio (Leche)",
    effectTitle: "Expansión rápida e incontrolable",
    effectDescription:
      "El pigmento se abre muy rápido en todas direcciones y pierde nitidez.",
    risk: "caution",
  },
  {
    paperState: "Empapado",
    paperDescription:
      "Hay charcos visibles o agua suelta sobre el papel que se mueve al inclinarlo.",
    brushLoad: "Pincel casi seco (Crema/Mantequilla)",
    effectTitle: "Difuminado suave con buen anclaje",
    effectDescription:
      "Como el pincel tiene poca agua, el papel absorbe el pigmento denso sin empujar bordes.",
    risk: "ok",
  },
  {
    paperState: "Brillo espejo",
    paperDescription:
      "El papel brilla parejo si lo mirás de costado contra la luz, sin charcos.",
    brushLoad: "Pincel muy cargado (Te)",
    effectTitle: "Riesgo de coliflor leve",
    effectDescription:
      "Si el papel empieza a secar y el pincel trae mucha más agua, empujará el color anterior.",
    risk: "bloom",
  },
  {
    paperState: "Brillo espejo",
    paperDescription:
      "El papel brilla parejo si lo mirás de costado contra la luz, sin charcos.",
    brushLoad: "Pincel medio (Leche)",
    effectTitle: "Húmedo sobre húmedo perfecto",
    effectDescription:
      "El punto dulce para nubes, fondos desenfocados y fusiones suaves de dos colores.",
    risk: "ok",
  },
  {
    paperState: "Brillo espejo",
    paperDescription:
      "El papel brilla parejo si lo mirás de costado contra la luz, sin charcos.",
    brushLoad: "Pincel casi seco (Crema/Mantequilla)",
    effectTitle: "Bordes suaves pero controlados",
    effectDescription:
      "Ideal para sugerir sombras suaves dentro de un objeto o pétalo aún húmedo.",
    risk: "ok",
  },
  {
    paperState: "Humedo mate",
    paperDescription:
      "Está fresco al tacto pero ya perdió el brillo espejo. ¡Momento delicado!",
    brushLoad: "Pincel muy cargado (Te)",
    effectTitle: "Coliflor fuerte seguro",
    effectDescription:
      "¡Peligro clásico! Al tocar un papel casi seco con agua abundante se forman manchas de bordes duros.",
    risk: "bloom",
  },
  {
    paperState: "Humedo mate",
    paperDescription:
      "Está fresco al tacto pero ya perdió el brillo espejo. ¡Momento delicado!",
    brushLoad: "Pincel medio (Leche)",
    effectTitle: "Posible mancha o levantamiento",
    effectDescription:
      "Mejor esperar 2 minutos a que seque del todo (o usar secador) antes de seguir pintando encima.",
    risk: "caution",
  },
  {
    paperState: "Humedo mate",
    paperDescription:
      "Está fresco al tacto pero ya perdió el brillo espejo. ¡Momento delicado!",
    brushLoad: "Pincel casi seco (Crema/Mantequilla)",
    effectTitle: "Detalles suaves sin aureolas",
    effectDescription:
      "Solo funciona bien si el pincel tiene menos agua que el papel (regla de oro).",
    risk: "ok",
  },
  {
    paperState: "Seco",
    paperDescription:
      "Papel totalmente seco a temperatura ambiente (no se siente frío en el dorso de la mano).",
    brushLoad: "Pincel muy cargado (Te)",
    effectTitle: "Lavado plano o veladura nítida",
    effectDescription:
      "Bordes definidos perfectos para cielos, arquitectura y capas transparentes limpias.",
    risk: "ok",
  },
  {
    paperState: "Seco",
    paperDescription:
      "Papel totalmente seco a temperatura ambiente (no se siente frío en el dorso de la mano).",
    brushLoad: "Pincel medio (Leche)",
    effectTitle: "Pincelada limpia y definida",
    effectDescription:
      "Control total de la forma: hojas, frutas, letras y contornos precisos.",
    risk: "ok",
  },
  {
    paperState: "Seco",
    paperDescription:
      "Papel totalmente seco a temperatura ambiente (no se siente frío en el dorso de la mano).",
    brushLoad: "Pincel casi seco (Crema/Mantequilla)",
    effectTitle: "Pincel seco texturado",
    effectDescription:
      "La pintura roza solo la cresta del grano del papel dejando puntitos blancos de brillo o textura.",
    risk: "ok",
  },
];

export const CLEANING_DECISIONS = {
  keep: [
    {
      title: "Mezclas limpias de 2 colores (verdes, violetas, pieles)",
      detail:
        "Cuando se secan en la paleta, un toque de agua limpia las reactiva en 5 segundos. Además te ayudan a repetir exactamente el mismo tono en la siguiente sesión.",
    },
    {
      title: "Grises o marrones armónicos de tu pintura actual",
      detail:
        "Los restos de cielo + tierra que quedaron en la zona central son oro puro para sombras unificadas: dan coherencia a toda la obra.",
    },
    {
      title: "Charcos en pastillas de colores oscuros o tierras",
      detail:
        "No desperdicies pintura lavando la paleta después de cada cuadro; las acuarelas secas no se arruinan.",
    },
  ],
  cleanNow: [
    {
      title: "Lodo gris sin vida (más de 4 colores mezclados)",
      detail:
        "Si un pocillo tiene mezcla turbia de muchos pigmentos y al probarla en papel se ve sucia u opaca, límpialo con una servilleta húmeda.",
    },
    {
      title: "Amarillo o rosa contaminado en la pastilla",
      detail:
        "Si metiste sin querer un pincel con azul o marrón dentro del Amarillo Limón, pasa un pincel húmedo limpio por encima de la pastilla y sécalo con papel absorbente.",
    },
    {
      title: "Vas a pintar un color puro luminoso (amarillo, turquesa, magenta)",
      detail:
        "Los colores vibrantes necesitan un pocillo 100% limpio para no apagarse con restos grises anteriores.",
    },
    {
      title: "Polvo, pelusas o mezcla con Blanco Chino opaco",
      detail:
        "El blanco opaco vuelve lechosas las futuras veladuras transparentes si queda olvidado en la zona de mezcla.",
    },
  ],
};

export const ERROR_CLINIC_ITEMS: ErrorClinicItem[] = [
  {
    id: "blooms",
    title: "Coliflores o aureolas de agua",
    symptom:
      "Aparecen manchas con un borde oscuro marcado en forma de coliflor mientras el lavado se seca.",
    exactCause:
      "Agregaste agua o pintura muy líquida sobre un papel que ya estaba en estado 'Húmedo mate' (semi-seco). El agua nueva empuja el pigmento hacia afuera.",
    quickFix:
      "Si aún está húmedo, seca el exceso con la punta de una servilleta sin frotar o pasa suavemente un pincel limpio casi seco por el borde. Si ya secó, intégralo con una capa más oscura encima.",
    preventionRule:
      "Regla de oro: nunca toques un papel semi-seco. O pintas mientras tiene brillo espejo, o esperás a que esté 100% seco.",
  },
  {
    id: "muddy-colors",
    title: "Colores embarrados o apagados",
    symptom:
      "La mezcla se ve grisácea, pesada y sin luz sobre el papel.",
    exactCause:
      "Mezclaste 4 o más pigmentos juntos, usaste un color opaco en primeras capas o trabajaste demasiado tiempo sobre papel húmedo removiendo las capas de abajo.",
    quickFix:
      "No sigas frotando el papel. Dejá secar y aplicá una última capa limpia usando máximo 2 pigmentos transparentes.",
    preventionRule:
      "Máximo 2 o 3 pigmentos por mezcla y máximo 3 pinceladas en la misma zona antes de dejar secar.",
  },
  {
    id: "lifted-layer",
    title: "Se levantó la pintura de abajo",
    symptom:
      "Al pasar la segunda capa, el color de la primera capa se deshizo y dejó un hueco pálido.",
    exactCause:
      "La primera capa no estaba completamente seca, o frotaste con un pincel duro sobre un pigmento poco tintóreo (como Ultramar o Cobalto).",
    quickFix:
      "Secá por completo con secador, y reponé el color faltante depositándolo con suavidad sin arrastrar.",
    preventionRule:
      "Tocá el papel con el dorso de la mano: si se siente frío, sigue húmedo. En la segunda capa, deslizá el pincel con la punta suave sin presionar.",
  },
  {
    id: "buckling-paper",
    title: "Papel ondulado o haciendo bolitas",
    symptom:
      "El papel se curva formando charcos en los valles o suelta pelusa al pasar el pincel.",
    exactCause:
      "El papel tiene menos de 300g/m², es de celulosa fina que no resiste varias capas, o no lo pegaste con cinta de enmascarar alrededor.",
    quickFix:
      "Pegá los cuatro bordes con cinta de pintor sobre una tabla rígida para limitar la deformación y evitá repasar la misma zona.",
    preventionRule:
      "Usá papel especial para acuarela de 300 g/m² (140 lb) prensado en frío y fijalo con cinta antes de mojarlo.",
  },
  {
    id: "hard-edges",
    title: "Bordes duros donde querías un degradado",
    symptom:
      "El cielo o una sombra quedaron con un corte brusco en vez de fundirse suavemente.",
    exactCause:
      "Pintaste sobre papel seco en lugar de humedecerlo antes, o tardaste demasiado entre pincelada y pincelada.",
    quickFix:
      "Con el papel todavía algo fresco (o recién seco si el pigmento no tiñe mucho), pasá un pincel limpio apenas húmedo por el borde para suavizarlo.",
    preventionRule:
      "Prepará la mezcla en cantidad suficiente en el pocillo ANTES de tocar el papel para pintar sin pausas.",
  },
  {
    id: "pale-dry",
    title: "Al secar quedó demasiado pálido",
    symptom:
      "Cuando estaba húmedo el color se veía vibrante, pero al secar perdió fuerza.",
    exactCause:
      "En acuarela existe el 'efecto secado': los colores se aclaran entre un 15% y un 25% al evaporarse el agua.",
    quickFix:
      "Esperá a que seque 100% y sumá una segunda veladura encima (consistencia Leche o Crema) para recuperar la intensidad.",
    preventionRule:
      "Mezclá siempre un poquito más intenso de lo que querés ver terminado y tené a mano un papelito de prueba.",
  },
];
