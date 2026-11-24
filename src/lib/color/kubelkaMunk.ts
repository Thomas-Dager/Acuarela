import type { UserPigment, WaterConsistency } from "@/types/studio";
import { hexToRgb, rgbToHex, type RgbColor } from "./deltaE";

/**
 * Motor físico sustractivo Kubelka-Munk para acuarela transparente sobre papel blanco (#FAFAFA).
 * Combina K/S por canal óptico sin desenfoque cruzado (preservando la saturación pura de cada
 * pigmento) más la ventana espectral azul-amarillo propia de los pigmentos reales para que
 * Azul + Amarillo produzca verdes naturales vibrantes y complementarios neutralicen a grises.
 */
const PAPER_RGB = [0.985, 0.985, 0.985] as const;

function clampReflectance(v: number): number {
  return Math.max(0.03, Math.min(0.985, v));
}

function reflectanceToKS(R: number): number {
  const r = clampReflectance(R);
  return ((1 - r) * (1 - r)) / (2 * r);
}

function ksToReflectance(ks: number): number {
  const safeKs = Math.max(0, ks);
  return clampReflectance(1 + safeKs - Math.sqrt(safeKs * ks + 2 * safeKs));
}

export function waterRatioToConsistency(waterRatio: number): WaterConsistency {
  if (waterRatio >= 0.72) return "tea";
  if (waterRatio >= 0.52) return "coffee";
  if (waterRatio >= 0.32) return "milk";
  if (waterRatio >= 0.15) return "cream";
  return "butter";
}

export function consistencyToWaterRatio(level: WaterConsistency): number {
  switch (level) {
    case "tea":
      return 0.82;
    case "coffee":
      return 0.62;
    case "milk":
      return 0.42;
    case "cream":
      return 0.22;
    case "butter":
      return 0.06;
  }
}

export interface MixEntry {
  pigment: Pick<UserPigment, "masstoneHex" | "washHex" | "tintingStrength">;
  weight: number;
}

/**
 * Mezcla sustractiva Kubelka-Munk con dilución en agua sobre papel blanco neutro.
 * - `waterRatio`: 0.0 (concentrado puro) a 0.92 (lavado muy aguado Té).
 */
export function mixPigments(entries: MixEntry[], waterRatio: number): string {
  const valid = entries.filter((e) => e.weight > 0);
  if (valid.length === 0) return "#FAFAFA";

  const clampedWater = Math.max(0, Math.min(0.92, waterRatio));
  const washBlend = Math.min(1, clampedWater / 0.65);

  let totalWeightedStrength = 0;
  let ksR = 0;
  let ksG = 0;
  let ksB = 0;

  // Acumuladores para la ventana espectral azul-amarillo en mezclas reales
  let bluePresence = 0;
  let yellowPresence = 0;

  for (const entry of valid) {
    const massRgb = hexToRgb(entry.pigment.masstoneHex);
    const washRgb = hexToRgb(entry.pigment.washHex);

    const effectiveRgb: RgbColor = {
      r: massRgb.r + (washRgb.r - massRgb.r) * washBlend * 0.45,
      g: massRgb.g + (washRgb.g - massRgb.g) * washBlend * 0.45,
      b: massRgb.b + (washRgb.b - massRgb.b) * washBlend * 0.45,
    };

    const rNorm = clampReflectance(effectiveRgb.r / 255);
    const gNorm = clampReflectance(effectiveRgb.g / 255);
    const bNorm = clampReflectance(effectiveRgb.b / 255);

    const effectiveWeight =
      entry.weight * (0.55 + 0.65 * entry.pigment.tintingStrength);
    totalWeightedStrength += effectiveWeight;

    ksR += reflectanceToKS(rNorm) * effectiveWeight;
    ksG += reflectanceToKS(gNorm) * effectiveWeight;
    ksB += reflectanceToKS(bNorm) * effectiveWeight;

    // Presencia de azul puro (B dominante sobre R) y amarillo limpio (R y G altos, B bajo)
    const isBlue = Math.max(0, bNorm - rNorm);
    const isYellow = Math.max(0, Math.min(rNorm, gNorm) - bNorm);
    bluePresence += isBlue * effectiveWeight;
    yellowPresence += isYellow * effectiveWeight;
  }

  const norm = Math.max(0.0001, totalWeightedStrength);
  let avgKsR = ksR / norm;
  let avgKsG = ksG / norm;
  const avgKsB = ksB / norm;

  // Ventana espectral verde al combinar azul + amarillo (no afecta a un solo pigmento ni a tierras)
  if (valid.length > 1) {
    const synergy = 4 * (bluePresence / norm) * (yellowPresence / norm);
    if (synergy > 0.01) {
      avgKsG *= 1 - Math.min(0.74, synergy * 1.9);
      avgKsR *= 1 + Math.min(0.25, synergy * 0.4);
    }
  }

  const pigmentConcentration = 1 - clampedWater;
  const paperKsR = reflectanceToKS(PAPER_RGB[0]);
  const paperKsG = reflectanceToKS(PAPER_RGB[1]);
  const paperKsB = reflectanceToKS(PAPER_RGB[2]);

  const diluteChannel = (pigmentKs: number, paperKs: number) => {
    const pureR = ksToReflectance(pigmentKs);
    const dilutedKs =
      pigmentKs * Math.pow(pigmentConcentration, 1.35) +
      paperKs * (1 - pigmentConcentration);
    const dilutedR = ksToReflectance(dilutedKs);
    return (
      pureR * pigmentConcentration * 0.3 +
      dilutedR * (1 - pigmentConcentration * 0.3)
    );
  };

  return rgbToHex({
    r: Math.round(diluteChannel(avgKsR, paperKsR) * 255),
    g: Math.round(diluteChannel(avgKsG, paperKsG) * 255),
    b: Math.round(diluteChannel(avgKsB, paperKsB) * 255),
  });
}

export interface DilutionStep {
  level: WaterConsistency;
  label: string;
  waterRatio: number;
  hex: string;
}

const STRIP_LEVELS: Array<{
  level: WaterConsistency;
  label: string;
  waterRatio: number;
}> = [
  { level: "butter", label: "Mantequilla", waterRatio: 0.06 },
  { level: "cream", label: "Crema", waterRatio: 0.22 },
  { level: "milk", label: "Leche", waterRatio: 0.42 },
  { level: "coffee", label: "Café", waterRatio: 0.62 },
  { level: "tea", label: "Té", waterRatio: 0.82 },
];

export function generateDilutionStrip(entries: MixEntry[]): DilutionStep[] {
  return STRIP_LEVELS.map((step) => ({
    level: step.level,
    label: step.label,
    waterRatio: step.waterRatio,
    hex: mixPigments(entries, step.waterRatio),
  }));
}
