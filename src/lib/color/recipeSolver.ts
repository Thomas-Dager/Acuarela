import type {
  MixIngredient,
  MixRecipeResult,
  UserPigment,
  WaterConsistency,
} from "@/types/studio";
import { classifyAccuracy, deltaE2000, hexToLab } from "./deltaE";
import { mixPigments, waterRatioToConsistency } from "./kubelkaMunk";
import { WATER_CONSISTENCY_META } from "@/lib/utils";

const WATER_LEVELS = [0.04, 0.14, 0.24, 0.36, 0.48, 0.6, 0.72, 0.84];

const PAIR_RATIOS: Array<[number, number]> = [
  [85, 15],
  [75, 25],
  [65, 35],
  [50, 50],
  [35, 65],
  [25, 75],
  [15, 85],
];

const TRIPLE_RATIOS: Array<[number, number, number]> = [
  [60, 25, 15],
  [50, 35, 15],
  [50, 30, 20],
  [40, 40, 20],
  [70, 20, 10],
];

function buildMixingTip(
  ingredients: MixIngredient[],
  pigmentsById: Map<string, UserPigment>,
  waterLevel: WaterConsistency
): string {
  const waterMeta = WATER_CONSISTENCY_META[waterLevel];
  if (ingredients.length === 1) {
    const p = pigmentsById.get(ingredients[0].pigmentId);
    const tipExtra = p?.beginnerTip ? ` ${p.beginnerTip}` : "";
    return `Usa solo ${ingredients[0].spanishName} sin mezclar con otro color. Prepara un charco a consistencia ${waterMeta.label} (${waterMeta.ratioText}).${tipExtra}`;
  }

  // Ordenar de menor poder tintóreo / mayor porcentaje para enseñar qué cargar primero
  const sorted = [...ingredients].sort((a, b) => {
    const ta = pigmentsById.get(a.pigmentId)?.tintingStrength ?? 0.7;
    const tb = pigmentsById.get(b.pigmentId)?.tintingStrength ?? 0.7;
    if (Math.abs(ta - tb) > 0.15) return ta - tb;
    return b.percentage - a.percentage;
  });

  const dominant = sorted[sorted.length - 1];
  const dominantStrength =
    pigmentsById.get(dominant.pigmentId)?.tintingStrength ?? 0.7;
  const base = sorted[0];

  const strongWarning =
    dominantStrength >= 0.86
      ? ` Agrega ${dominant.spanishName} de a gotitas pequeñas porque tiene muy alto poder tintóreo.`
      : "";

  return `Empieza poniendo el agua y ${base.spanishName} en el pocillo; luego suma ${sorted
    .slice(1)
    .map((s) => `${s.spanishName} (${s.percentage}%)`)
    .join(" y ")}.${strongWarning} Ajusta la mezcla final a consistencia ${waterMeta.label}.`;
}

interface CandidateEval {
  ingredients: MixIngredient[];
  predictedHex: string;
  waterRatio: number;
  deltaE: number;
  score: number;
  comboKey: string;
}

export function solveColorRecipes(
  targetHex: string,
  activePigments: UserPigment[],
  maxResults = 3
): MixRecipeResult[] {
  if (activePigments.length === 0) return [];

  const targetLab = hexToLab(targetHex);
  const pigmentsById = new Map(activePigments.map((p) => [p.id, p]));
  const candidates: CandidateEval[] = [];

  // 1) Evaluar 1 pigmento puro en varios niveles de agua
  const singleBestScores = new Map<string, number>();

  for (const p of activePigments) {
    let bestForPigment = Infinity;
    for (const w of WATER_LEVELS) {
      const predictedHex = mixPigments([{ pigment: p, weight: 1 }], w);
      const de = deltaE2000(targetLab, hexToLab(predictedHex));
      if (de < bestForPigment) bestForPigment = de;

      candidates.push({
        ingredients: [
          {
            pigmentId: p.id,
            name: p.name,
            spanishName: p.spanishName,
            hex: p.masstoneHex,
            percentage: 100,
          },
        ],
        predictedHex,
        waterRatio: w,
        deltaE: de,
        score: de, // Sin penalización para pigmento puro
        comboKey: p.id,
      });
    }
    singleBestScores.set(p.id, bestForPigment);
  }

  // 2) Evaluar pares de 2 pigmentos
  for (let i = 0; i < activePigments.length; i++) {
    for (let j = i + 1; j < activePigments.length; j++) {
      const p1 = activePigments[i];
      const p2 = activePigments[j];

      for (const [r1, r2] of PAIR_RATIOS) {
        for (const w of WATER_LEVELS) {
          const predictedHex = mixPigments(
            [
              { pigment: p1, weight: r1 },
              { pigment: p2, weight: r2 },
            ],
            w
          );
          const de = deltaE2000(targetLab, hexToLab(predictedHex));
          const sortedIng = [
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

          candidates.push({
            ingredients: sortedIng,
            predictedHex,
            waterRatio: w,
            deltaE: de,
            score: de + 0.5, // Leve preferencia por 1 pigmento si empata
            comboKey: [p1.id, p2.id].sort().join("+"),
          });
        }
      }
    }
  }

  // 3) Evaluar ternas de 3 pigmentos con los top 8 pigmentos más cercanos para mantener <15ms
  if (activePigments.length >= 3) {
    const topPool = [...activePigments]
      .sort(
        (a, b) =>
          (singleBestScores.get(a.id) ?? 999) -
          (singleBestScores.get(b.id) ?? 999)
      )
      .slice(0, Math.min(7, activePigments.length));

    const tripleWaterLevels = [0.06, 0.22, 0.42, 0.62, 0.8];

    for (let i = 0; i < topPool.length; i++) {
      for (let j = i + 1; j < topPool.length; j++) {
        for (let k = j + 1; k < topPool.length; k++) {
          const p1 = topPool[i];
          const p2 = topPool[j];
          const p3 = topPool[k];

          for (const [r1, r2, r3] of TRIPLE_RATIOS) {
            for (const w of tripleWaterLevels) {
              const predictedHex = mixPigments(
                [
                  { pigment: p1, weight: r1 },
                  { pigment: p2, weight: r2 },
                  { pigment: p3, weight: r3 },
                ],
                w
              );
              const de = deltaE2000(targetLab, hexToLab(predictedHex));
              const sortedIng = [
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
                {
                  pigmentId: p3.id,
                  name: p3.name,
                  spanishName: p3.spanishName,
                  hex: p3.masstoneHex,
                  percentage: r3,
                },
              ].sort((a, b) => b.percentage - a.percentage);

              candidates.push({
                ingredients: sortedIng,
                predictedHex,
                waterRatio: w,
                deltaE: de,
                score: de + 1.4, // Evita embarrar si 1 o 2 pigmentos ya llegan bien
                comboKey: [p1.id, p2.id, p3.id].sort().join("+"),
              });
            }
          }
        }
      }
    }
  }

  candidates.sort((a, b) => a.score - b.score);

  const selected: MixRecipeResult[] = [];
  const seenCombos = new Set<string>();

  for (const c of candidates) {
    if (seenCombos.has(c.comboKey)) continue;
    seenCombos.add(c.comboKey);

    const waterLevel = waterRatioToConsistency(c.waterRatio);
    selected.push({
      ingredients: c.ingredients,
      predictedHex: c.predictedHex,
      waterLevel,
      waterRatio: c.waterRatio,
      deltaE: Number(c.deltaE.toFixed(1)),
      accuracyLabel: classifyAccuracy(c.deltaE),
      mixingTip: buildMixingTip(c.ingredients, pigmentsById, waterLevel),
    });

    if (selected.length >= maxResults) break;
  }

  return selected;
}
