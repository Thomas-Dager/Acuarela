import type {
  MixIngredient,
  UserPigment,
  WaterConsistency,
} from "@/types/studio";
import { consistencyToWaterRatio, mixPigments } from "./kubelkaMunk";

export type ChartRatioMode = "50/50" | "75/25";

export interface MixingChartCell {
  rowPigment: UserPigment;
  colPigment: UserPigment;
  isDiagonal: boolean;
  hex: string;
  ingredients: MixIngredient[];
  waterLevel: WaterConsistency;
}

export function buildMixingChart(
  activePigments: UserPigment[],
  ratioMode: ChartRatioMode = "50/50",
  waterLevel: WaterConsistency = "milk"
): MixingChartCell[][] {
  const baseWaterRatio = consistencyToWaterRatio(waterLevel);

  return activePigments.map((rowPigment, rIdx) =>
    activePigments.map((colPigment, cIdx) => {
      if (rIdx === cIdx) {
        // Diagonal: pigmento puro (en Leche o Té según selección)
        const hex = mixPigments(
          [{ pigment: rowPigment, weight: 100 }],
          baseWaterRatio
        );
        return {
          rowPigment,
          colPigment,
          isDiagonal: true,
          hex,
          waterLevel,
          ingredients: [
            {
              pigmentId: rowPigment.id,
              name: rowPigment.name,
              spanishName: rowPigment.spanishName,
              hex: rowPigment.masstoneHex,
              percentage: 100,
            },
          ],
        };
      }

      const [rowPct, colPct] =
        ratioMode === "50/50"
          ? [50, 50]
          : rIdx < cIdx
            ? [75, 25]
            : [25, 75];

      const hex = mixPigments(
        [
          { pigment: rowPigment, weight: rowPct },
          { pigment: colPigment, weight: colPct },
        ],
        baseWaterRatio
      );

      return {
        rowPigment,
        colPigment,
        isDiagonal: false,
        hex,
        waterLevel,
        ingredients: [
          {
            pigmentId: rowPigment.id,
            name: rowPigment.name,
            spanishName: rowPigment.spanishName,
            hex: rowPigment.masstoneHex,
            percentage: rowPct,
          },
          {
            pigmentId: colPigment.id,
            name: colPigment.name,
            spanishName: colPigment.spanishName,
            hex: colPigment.masstoneHex,
            percentage: colPct,
          },
        ],
      };
    })
  );
}
