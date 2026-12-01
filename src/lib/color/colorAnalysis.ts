import type {
  ColorTemperature,
  MixIngredient,
  MixRecipeResult,
  UserPigment,
  WaterConsistency,
} from "@/types/studio";
import {
  deltaE2000,
  hexToLab,
  hexToRgb,
  rgbToHex,
  rgbToHsl,
  type HslColor,
  type LabColor,
  type RgbColor,
} from "./deltaE";
import {
  consistencyToWaterRatio,
  mixPigments,
  waterRatioToConsistency,
} from "./kubelkaMunk";
import { solveColorRecipes } from "./recipeSolver";

export type VibrancyTier = "vibrante" | "natural" | "muteado";

export type TonalFamilyId =
  | "verdes"
  | "azules"
  | "calidos"
  | "rojos-rosas"
  | "violetas"
  | "tierras"
  | "neutros";

export interface ColorMetrics {
  hex: string;
  rgb: RgbColor;
  hsl: HslColor;
  lab: LabColor;
  chroma: number;
  artistAngle: number;
  valueCategory: "claro" | "medio" | "oscuro";
  vibrancy: VibrancyTier;
  temperature: ColorTemperature;
}

/**
 * Convierte un ángulo HSL (0-360) a la Rueda Cromática Artística (RYB):
 * Rojo = 0°, Naranja = 60°, Amarillo = 120°, Verde = 180°, Azul = 240°, Violeta = 300°.
 */
export function hslHueToArtistWheelAngle(hue: number): number {
  const h = ((hue % 360) + 360) % 360;
  if (h <= 60) return h * 2; // 0..60 -> 0..120
  if (h <= 120) return 120 + (h - 60); // 60..120 -> 120..180
  if (h <= 240) return 180 + (h - 120) * 0.5; // 120..240 -> 180..240
  return 240 + (h - 240); // 240..360 -> 240..360
}

export function rgbToArtistWheelAngle(hex: string): number {
  const hsl = rgbToHsl(hexToRgb(hex));
  return Math.round(hslHueToArtistWheelAngle(hsl.h));
}

export function inferTemperatureFromHex(hex: string): ColorTemperature {
  const { h, s } = rgbToHsl(hexToRgb(hex));
  if (s < 10) return "neutral";
  // Cálidos: rojos, naranjas, amarillos, amarillos verdosos (0..82 y 315..360)
  if (h <= 82 || h >= 315) return "warm";
  // Fríos: verdes azulados, cianes, azules, violetas fríos (140..285)
  if (h >= 140 && h <= 285) return "cool";
  return "neutral";
}

export function getColorMetrics(hex: string): ColorMetrics {
  const rgb = hexToRgb(hex);
  const hsl = rgbToHsl(rgb);
  const lab = hexToLab(hex);
  const chroma = Math.hypot(lab.a, lab.b);
  const artistAngle = hslHueToArtistWheelAngle(hsl.h);

  const valueCategory: ColorMetrics["valueCategory"] =
    lab.L >= 68 ? "claro" : lab.L >= 38 ? "medio" : "oscuro";

  const vibrancy: VibrancyTier =
    chroma >= 36 ? "vibrante" : chroma >= 18 ? "natural" : "muteado";

  return {
    hex: hex.toUpperCase(),
    rgb,
    hsl,
    lab,
    chroma: Number(chroma.toFixed(1)),
    artistAngle: Math.round(artistAngle),
    valueCategory,
    vibrancy,
    temperature: inferTemperatureFromHex(hex),
  };
}

export interface PairMixStep {
  p1Pct: number;
  p2Pct: number;
  hex: string;
  chroma: number;
  artistAngle: number;
}

export interface PairMixAnalysis {
  p1: UserPigment;
  p2: UserPigment;
  steps: PairMixStep[];
  midpointHex: string;
  midpointChroma: number;
  chromaRetention: number;
  verdict: VibrancyTier;
  verdictTitle: string;
  explanation: string;
  recommendedUse: string;
}

const PAIR_ANALYSIS_STEPS: Array<[number, number]> = [
  [100, 0],
  [80, 20],
  [65, 35],
  [50, 50],
  [35, 65],
  [20, 80],
  [0, 100],
];

/**
 * Analiza la trayectoria completa de mezcla entre 2 pigmentos (Kubelka-Munk)
 * y determina si se mantienen limpios/vibrantes o si se mutean hacia neutros/sombras.
 */
export function analyzePairMixing(
  p1: UserPigment,
  p2: UserPigment,
  waterRatio = 0.35
): PairMixAnalysis {
  const steps: PairMixStep[] = PAIR_ANALYSIS_STEPS.map(([w1, w2]) => {
    const hex = mixPigments(
      [
        { pigment: p1, weight: w1 },
        { pigment: p2, weight: w2 },
      ],
      waterRatio
    );
    const metrics = getColorMetrics(hex);
    return {
      p1Pct: w1,
      p2Pct: w2,
      hex,
      chroma: metrics.chroma,
      artistAngle: metrics.artistAngle,
    };
  });

  const endChroma = Math.max(10, (steps[0].chroma + steps[6].chroma) / 2);
  const midStep = steps[3]; // 50/50
  const minMidChroma = Math.min(steps[2].chroma, steps[3].chroma, steps[4].chroma);
  const chromaRetention = Number((midStep.chroma / endChroma).toFixed(2));

  const angle1 = steps[0].artistAngle;
  const angle2 = steps[6].artistAngle;
  const rawDiff = Math.abs(angle1 - angle2);
  const wheelDistance = Math.min(rawDiff, 360 - rawDiff);

  let verdict: VibrancyTier = "natural";
  if (minMidChroma < 17 || chromaRetention < 0.42 || wheelDistance >= 145) {
    verdict = "muteado";
  } else if (midStep.chroma >= 32 && chromaRetention >= 0.62 && wheelDistance <= 115) {
    verdict = "vibrante";
  }

  let verdictTitle = "Mezcla orgánica y natural";
  let explanation =
    "Comparten suficiente cercanía cromática para crear tonos vivos pero creíbles en naturaleza (follaje, tierras suaves, pieles).";
  let recommendedUse =
    "Ideal para tonos medios, hojas maduras y transiciones sin perder frescura.";

  if (verdict === "vibrante") {
    verdictTitle = "No se mutean · Mezcla limpia";
    explanation =
      "Ambos pigmentos empujan hacia el mismo lado de la rueda cromática, conservando alta luminosidad y pureza sin volverse grises.";
    recommendedUse =
      "Usá esta pareja para primeros lavados luminosos, flores, brotes jóvenes o zonas donde da el sol.";
  } else if (verdict === "muteado") {
    verdictTitle = "Se mutean entre sí · Tono quebrado / Sombra";
    explanation =
      "Están en lados opuestos de la rueda cromática: sus longitudes de onda se cancelan mutuamente produciendo grises o marrones naturales.";
    recommendedUse =
      "Oro puro para sombras vivas sin negro, troncos, piedras y fondos lejanos que hacen brillar por contraste a tus colores limpios.";
  }

  return {
    p1,
    p2,
    steps,
    midpointHex: midStep.hex,
    midpointChroma: midStep.chroma,
    chromaRetention,
    verdict,
    verdictTitle,
    explanation,
    recommendedUse,
  };
}

export interface GlazeSimulationResult {
  wetMixHex: string;
  glazeHex: string;
  bottomHex: string;
  topHex: string;
  opacityWarning: string | null;
  explanation: string;
}

/**
 * Simula una veladura (capa 1 completamente seca + capa 2 transparente encima)
 * y la compara contra mezclar ambos pigmentos húmedos en el pocillo.
 */
export function simulateGlaze(
  bottom: UserPigment,
  bottomWater: number,
  top: UserPigment,
  topWater: number
): GlazeSimulationResult {
  const bottomHex = mixPigments([{ pigment: bottom, weight: 100 }], bottomWater);
  const topHex = mixPigments([{ pigment: top, weight: 100 }], topWater);

  // Mezcla húmeda directa equivalente
  const avgWater = (bottomWater + topWater) / 2;
  const topWeight = Math.max(0.15, 1 - topWater);
  const bottomWeight = Math.max(0.15, 1 - bottomWater);
  const wetMixHex = mixPigments(
    [
      { pigment: bottom, weight: bottomWeight },
      { pigment: top, weight: topWeight },
    ],
    avgWater
  );

  // En veladura óptica la luz atraviesa la capa superior dos veces y rebota en la inferior
  const bRgb = hexToRgb(bottomHex);
  const tRgb = hexToRgb(topHex);

  const opacityCover =
    top.opacity === "opaque"
      ? 0.72
      : top.opacity === "semi-opaque"
        ? 0.42
        : top.opacity === "semi-transparent"
          ? 0.22
          : 0.1;

  // Filtro multiplicativo (transparencia óptica) + cobertura física si el pigmento superior es opaco
  const glazeFilterR = (bRgb.r / 255) * (tRgb.r / 255);
  const glazeFilterG = (bRgb.g / 255) * (tRgb.g / 255);
  const glazeFilterB = (bRgb.b / 255) * (tRgb.b / 255);

  const mixChannel = (filterVal: number, topVal: number) =>
    Math.round(
      ((filterVal * (1 - opacityCover) + (topVal / 255) * opacityCover) *
        0.92 +
        (filterVal * 0.08)) *
        255
    );

  const glazeHex = rgbToHex({
    r: mixChannel(glazeFilterR, tRgb.r),
    g: mixChannel(glazeFilterG, tRgb.g),
    b: mixChannel(glazeFilterB, tRgb.b),
  });

  let opacityWarning: string | null = null;
  if (top.opacity === "opaque" || top.opacity === "semi-opaque") {
    opacityWarning = `${top.spanishName} es ${top.opacity === "opaque" ? "opaco" : "semi-opaco"}: aplicado espeso tapará la capa inferior en lugar de crear transparencia. Diluilo a consistencia Té o invertí el orden.`;
  }

  const explanation =
    top.opacity === "transparent"
      ? `Al aplicar ${top.spanishName} (transparente) sobre ${bottom.spanishName} seco, la luz atraviesa ambas películas sin enturbiarse y conserva textura vibrante.`
      : `La veladura oscurece y unifica el valor de la capa inferior. Probá cambiar el orden o usar un pigmento superior transparente para más luminosidad.`;

  return {
    wetMixHex,
    glazeHex,
    bottomHex,
    topHex,
    opacityWarning,
    explanation,
  };
}

export interface TonalMixVariant {
  id: string;
  hex: string;
  ingredients: MixIngredient[];
  waterLevel: WaterConsistency;
  waterRatio: number;
  chroma: number;
  lightness: number;
  temperature: ColorTemperature;
  vibrancy: VibrancyTier;
  label: string;
  usageTip: string;
}

export interface TonalExplorationResult {
  familyId: TonalFamilyId;
  familyTitle: string;
  familyDescription: string;
  antiFlatAdvice: string;
  vibrantes: TonalMixVariant[];
  naturales: TonalMixVariant[];
  sombras: TonalMixVariant[];
}

export const TONAL_FAMILY_META: Record<
  TonalFamilyId,
  {
    title: string;
    description: string;
    antiFlatAdvice: string;
    sceneTags: string[];
  }
> = {
  verdes: {
    title: "Verdes (Bosques y Botánica)",
    description:
      "Todos los verdes alcanzables combinando tus pigmentos activos, desde brotes jóvenes luminosos hasta sombras profundas de pino.",
    antiFlatAdvice:
      "Nunca pintes un bosque con un solo verde. Combiná un verde cálido y limpio en las copas al sol (no muteado), un verde orgánico medio en los planos intermedios y un verde frío o quebrado con rojo/siena para la profundidad.",
    sceneTags: ["Bosque", "Árboles", "Pradera", "Hojas"],
  },
  azules: {
    title: "Azules (Cielos, Agua y Distancia)",
    description:
      "Gama de azules limpios, celestes atmosféricos y azules profundos o agrisados para lejanías.",
    antiFlatAdvice:
      "En cielos y montañas, variá la intensidad de arriba hacia abajo (de Leche a Té) y enfriá o apagá los planos lejanos para crear distancia real.",
    sceneTags: ["Cielo", "Mar", "Montañas lejanas"],
  },
  calidos: {
    title: "Amarillos y Naranjas (Luz Solar)",
    description:
      "Tonos dorados, ocres luminosos y naranjas vibrantes para luces cálidas, atardeceres y reflejos.",
    antiFlatAdvice:
      "Reservá tus amarillos más limpios sin mezclar para la primera capa (Té). Si necesitás sombrear un amarillo, agregá un toque sutil de violeta o siena en lugar de negro.",
    sceneTags: ["Sol", "Atardecer", "Frutas", "Luz"],
  },
  "rojos-rosas": {
    title: "Rojos y Rosas (Flores y Acentos)",
    description:
      "Desde lavados rosados delicados hasta carmesíes profundos y terracotas cálidos.",
    antiFlatAdvice:
      "En pétalos y frutas rojas, separá el rojo cálido (al sol) del carmesí frío (en sombra) para dar volumen curvo inmediato.",
    sceneTags: ["Flores", "Pétalos", "Frutas rojas"],
  },
  violetas: {
    title: "Violetas y Lavandas (Sombras Luminosas)",
    description:
      "Morados limpios para flores y violetas suaves agrisados ideales para sombras en días soleados.",
    antiFlatAdvice:
      "Los violetas son el secreto de los acuarelistas para sombrear blancos, nieve y piel sin que el cuadro se vea sucio.",
    sceneTags: ["Lavanda", "Sombras de luz", "Crepúsculo"],
  },
  tierras: {
    title: "Tierras y Marrones (Troncos, Piedra y Piel)",
    description:
      "Ocre, sienas cálidas, cortezas neutras y sombras tostadas mezcladas desde tu propia paleta.",
    antiFlatAdvice:
      "En troncos y rocas, alterná tierra cálida (Tierra Siena) donde pega la luz con sombra fría (marrón + azul) en la cara opuesta para evitar que parezcan cartón plano.",
    sceneTags: ["Troncos", "Rocas", "Caminos", "Cerámica"],
  },
  neutros: {
    title: "Grises y Negros Naturales (Sin Negro Puro)",
    description:
      "Grises vivos azulados, cálidos y casi negros cromáticos formados al mutear complementarios de tu paleta.",
    antiFlatAdvice:
      "Mezclar tus propios grises (ej. Ultramar + Siena Tostada) hace que tus sombras vibren con los mismos pigmentos del resto del cuadro.",
    sceneTags: ["Sombras", "Nubes", "Piedra", "Hierro"],
  },
};

function matchesTonalFamily(metrics: ColorMetrics, familyId: TonalFamilyId): boolean {
  const { hsl, lab, chroma } = metrics;
  switch (familyId) {
    case "verdes":
      return (
        hsl.h >= 66 &&
        hsl.h <= 174 &&
        hsl.s >= 9 &&
        lab.a < -1.5 &&
        lab.L > 12 &&
        lab.L < 92
      );
    case "azules":
      return (
        hsl.h >= 175 &&
        hsl.h <= 252 &&
        hsl.s >= 12 &&
        lab.L > 12 &&
        lab.L < 90
      );
    case "calidos":
      return (
        ((hsl.h >= 18 && hsl.h < 66) || (hsl.h >= 348 && hsl.s > 25)) &&
        hsl.h < 66 &&
        hsl.s >= 22 &&
        lab.L >= 40
      );
    case "rojos-rosas":
      return (
        (hsl.h >= 318 || hsl.h <= 17) &&
        hsl.s >= 16 &&
        lab.L > 15 &&
        lab.L < 88
      );
    case "violetas":
      return (
        hsl.h >= 253 &&
        hsl.h <= 317 &&
        hsl.s >= 12 &&
        lab.L > 14 &&
        lab.L < 86
      );
    case "tierras":
      return (
        hsl.h >= 10 &&
        hsl.h <= 56 &&
        chroma >= 10 &&
        chroma <= 46 &&
        lab.L >= 16 &&
        lab.L <= 76
      );
    case "neutros":
      return chroma < 17 && lab.L >= 12 && lab.L <= 84;
  }
}

const EXPLORER_RATIOS: Array<[number, number]> = [
  [75, 25],
  [50, 50],
  [25, 75],
];

const EXPLORER_WATERS: Array<{ ratio: number; level: WaterConsistency }> = [
  { ratio: 0.42, level: "milk" },
  { ratio: 0.2, level: "cream" },
];

/**
 * Explora todas las tonalidades posibles dentro de una familia cromática usando
 * únicamente los pigmentos activos del usuario, separando tonos limpios (no muteados),
 * tonos orgánicos/naturales y sombras/tonos quebrados.
 */
export function explorePaletteFamily(
  activePigments: UserPigment[],
  familyId: TonalFamilyId
): TonalExplorationResult {
  const meta = TONAL_FAMILY_META[familyId];
  if (activePigments.length === 0) {
    return {
      familyId,
      familyTitle: meta.title,
      familyDescription: meta.description,
      antiFlatAdvice: meta.antiFlatAdvice,
      vibrantes: [],
      naturales: [],
      sombras: [],
    };
  }

  const rawCandidates: Array<TonalMixVariant & { lab: LabColor; pairScore: number }> = [];

  // 1) Pigmentos puros en consistencia Leche y Crema
  for (const p of activePigments) {
    for (const w of EXPLORER_WATERS) {
      const hex = mixPigments([{ pigment: p, weight: 100 }], w.ratio);
      const metrics = getColorMetrics(hex);
      if (!matchesTonalFamily(metrics, familyId)) continue;

      rawCandidates.push({
        id: `${p.id}-${w.level}`,
        hex,
        ingredients: [
          {
            pigmentId: p.id,
            name: p.name,
            spanishName: p.spanishName,
            hex: p.masstoneHex,
            percentage: 100,
          },
        ],
        waterLevel: w.level,
        waterRatio: w.ratio,
        chroma: metrics.chroma,
        lightness: Math.round(metrics.lab.L),
        temperature: metrics.temperature,
        vibrancy: metrics.vibrancy,
        label: `${p.spanishName} puro`,
        usageTip:
          metrics.valueCategory === "oscuro"
            ? "Color puro intenso ideal para acentos y profundidad directa."
            : "Tono directo de pastilla con máxima transparencia y limpieza.",
        lab: metrics.lab,
        pairScore: 0,
      });
    }
  }

  // 2) Pares de 2 pigmentos (capamos a los primeros 20 activos para mantener <20ms)
  const pool = activePigments.slice(0, 20);
  for (let i = 0; i < pool.length; i++) {
    for (let j = i + 1; j < pool.length; j++) {
      const p1 = pool[i];
      const p2 = pool[j];

      for (const [r1, r2] of EXPLORER_RATIOS) {
        for (const w of EXPLORER_WATERS) {
          const hex = mixPigments(
            [
              { pigment: p1, weight: r1 },
              { pigment: p2, weight: r2 },
            ],
            w.ratio
          );
          const metrics = getColorMetrics(hex);
          if (!matchesTonalFamily(metrics, familyId)) continue;

          const ingredients: MixIngredient[] = [
            {
              pigmentId: p1.id,
              name: p1.name,
              spanishName: p1.spanishName,
              hex: p1.masstoneHex,
              percentage: r1,
            },
            {
              pigmentId: p2.id,
              name: p2.name,
              spanishName: p2.spanishName,
              hex: p2.masstoneHex,
              percentage: r2,
            },
          ].sort((a, b) => b.percentage - a.percentage);

          const isClean = metrics.vibrancy === "vibrante";
          const isMutedOrDark =
            metrics.vibrancy === "muteado" || metrics.lab.L < 36;

          const usageTip = isClean
            ? "No se mutean entre sí: tono fresco y luminoso para zonas iluminadas."
            : isMutedOrDark
              ? "Tono profundo o quebrado ideal para sombras, volumen y segundo plano."
              : "Tono orgánico muy equilibrado para masas principales sin verse artificial.";

          rawCandidates.push({
            id: `${p1.id}-${p2.id}-${r1}-${w.level}`,
            hex,
            ingredients,
            waterLevel: w.level,
            waterRatio: w.ratio,
            chroma: metrics.chroma,
            lightness: Math.round(metrics.lab.L),
            temperature: metrics.temperature,
            vibrancy: metrics.vibrancy,
            label: `${ingredients[0].spanishName} + ${ingredients[1].spanishName}`,
            usageTip,
            lab: metrics.lab,
            pairScore: 1,
          });
        }
      }
    }
  }

  // Ordenar por limpieza/croma descendente y deduplicar perceptual
  const dedup = (
    items: typeof rawCandidates,
    limit: number
  ): TonalMixVariant[] => {
    const chosen: Array<(typeof rawCandidates)[number]> = [];
    for (const item of items) {
      const tooClose = chosen.some(
        (c) => deltaE2000(c.lab, item.lab) < 5.5
      );
      if (tooClose) continue;
      chosen.push(item);
      if (chosen.length >= limit) break;
    }
    return chosen.map((item) => ({
      id: item.id,
      hex: item.hex,
      ingredients: item.ingredients,
      waterLevel: item.waterLevel,
      waterRatio: item.waterRatio,
      chroma: item.chroma,
      lightness: item.lightness,
      temperature: item.temperature,
      vibrancy: item.vibrancy,
      label: item.label,
      usageTip: item.usageTip,
    }));
  };

  // Clasificar en 3 carriles: Limpios (vibrantes), Naturales, Sombras/Muteados
  const vibrantPool = rawCandidates
    .filter((c) => c.chroma >= 30 && c.lightness >= 36)
    .sort((a, b) => b.chroma - a.chroma || a.pairScore - b.pairScore);

  const naturalPool = rawCandidates
    .filter((c) => c.chroma >= 17 && c.chroma < 38 && c.lightness >= 30)
    .sort((a, b) => b.lightness - a.lightness);

  const shadowPool = rawCandidates
    .filter((c) => c.lightness < 42 || c.chroma < 20)
    .sort((a, b) => a.lightness - b.lightness || a.chroma - b.chroma);

  return {
    familyId,
    familyTitle: meta.title,
    familyDescription: meta.description,
    antiFlatAdvice: meta.antiFlatAdvice,
    vibrantes: dedup(vibrantPool, 9),
    naturales: dedup(naturalPool, 9),
    sombras: dedup(shadowPool, 9),
  };
}

export interface VolumeStepCompanion {
  stepTitle: string;
  roleDescription: string;
  targetHex: string;
  recommendedWater: WaterConsistency;
  recipe: MixRecipeResult | null;
}

function shiftHslToHex(
  h: number,
  s: number,
  l: number
): string {
  const hue = ((h % 360) + 360) % 360;
  const sat = Math.max(0, Math.min(100, s)) / 100;
  const lig = Math.max(4, Math.min(96, l)) / 100;

  const c = (1 - Math.abs(2 * lig - 1)) * sat;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = lig - c / 2;

  let r1 = 0;
  let g1 = 0;
  let b1 = 0;

  if (hue < 60) [r1, g1, b1] = [c, x, 0];
  else if (hue < 120) [r1, g1, b1] = [x, c, 0];
  else if (hue < 180) [r1, g1, b1] = [0, c, x];
  else if (hue < 240) [r1, g1, b1] = [0, x, c];
  else if (hue < 300) [r1, g1, b1] = [x, 0, c];
  else [r1, g1, b1] = [c, 0, x];

  return rgbToHex({
    r: (r1 + m) * 255,
    g: (g1 + m) * 255,
    b: (b1 + m) * 255,
  });
}

/**
 * Genera una escala de volumen anti-pintura plana (Luz -> Tono Medio -> Sombra Propia -> Sombra Proyectada)
 * rotando temperatura hacia el complemento en las sombras para no usar negro puro.
 */
export function generateVolumeCompanion(
  baseHex: string,
  activePigments: UserPigment[]
): VolumeStepCompanion[] {
  const { h, s, l } = rgbToHsl(hexToRgb(baseHex));

  // Luz: más clara y ligeramente desplazada hacia amarillo cálido (hacia 55°)
  const lightHue = h > 55 && h < 235 ? h - 10 : h + 10;
  const lightHex = shiftHslToHex(lightHue, Math.max(12, s * 0.72), Math.min(88, l + 24));

  // Tono medio: color elegido
  const midHex = baseHex.toUpperCase();

  // Sombra propia: más oscura y más fría/azulada (hacia 230°) o complementaria suave
  const coolShift = h >= 50 && h <= 220 ? 18 : -18;
  const formShadowHex = shiftHslToHex(
    h + coolShift,
    Math.max(10, s * 0.65),
    Math.max(18, l - 22)
  );

  // Sombra proyectada: valor muy oscuro y baja saturación azulada/violácea
  const castShadowHex = shiftHslToHex(
    228,
    Math.min(30, Math.max(10, s * 0.35)),
    Math.max(14, Math.min(28, l - 34))
  );

  const targets: Array<{
    stepTitle: string;
    roleDescription: string;
    targetHex: string;
    recommendedWater: WaterConsistency;
  }> = [
    {
      stepTitle: "1. Luz inicial",
      roleDescription:
        "Primera capa aguada en todo el objeto (dejando un punto blanco intacto).",
      targetHex: lightHex,
      recommendedWater: "tea",
    },
    {
      stepTitle: "2. Tono medio local",
      roleDescription:
        "Color verdadero del objeto en su cara intermedia, dejando respirar la luz.",
      targetHex: midHex,
      recommendedWater: "milk",
    },
    {
      stepTitle: "3. Sombra propia viva",
      roleDescription:
        "Cara opuesta a la luz: más oscura y ligeramente fría/complementaria (sin negro).",
      targetHex: formShadowHex,
      recommendedWater: "cream",
    },
    {
      stepTitle: "4. Sombra proyectada",
      roleDescription:
        "Donde el objeto apoya en la superficie: el acento más oscuro que ancla el volumen.",
      targetHex: castShadowHex,
      recommendedWater: "cream",
    },
  ];

  return targets.map((t) => ({
    ...t,
    recipe: solveColorRecipes(t.targetHex, activePigments, 1)[0] ?? null,
  }));
}

export { consistencyToWaterRatio, waterRatioToConsistency };
