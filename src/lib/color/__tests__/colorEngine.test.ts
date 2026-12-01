import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { CATALOG_BY_ID, PIGMENTS_CATALOG } from "@/data/pigments-catalog";
import { PRESET_SETS } from "@/data/preset-sets";
import { CAMPUS_LESSONS } from "@/data/campus-lessons";
import { PRACTICE_REFERENCES } from "@/data/practice-references";
import {
  classifyAccuracy,
  deltaE2000,
  hexToLab,
  hexToRgb,
  rgbToHsl,
} from "@/lib/color/deltaE";
import {
  generateDilutionStrip,
  mixPigments,
  waterRatioToConsistency,
} from "@/lib/color/kubelkaMunk";
import { buildMixingChart } from "@/lib/color/mixingChart";
import { solveColorRecipes } from "@/lib/color/recipeSolver";
import {
  analyzePairMixing,
  explorePaletteFamily,
  generateVolumeCompanion,
  rgbToArtistWheelAngle,
  simulateGlaze,
} from "@/lib/color/colorAnalysis";
import type { CatalogPigment, UserPigment } from "@/types/studio";

function toUserPigment(cat: CatalogPigment, idx = 0): UserPigment {
  return {
    id: cat.id,
    catalogPigmentId: cat.id,
    brand: cat.brand,
    line: cat.line,
    code: cat.code,
    name: cat.name,
    spanishName: cat.spanishName,
    family: cat.family,
    pigmentCodes: cat.pigmentCodes,
    masstoneHex: cat.masstoneHex,
    washHex: cat.washHex,
    opacity: cat.opacity,
    staining: cat.staining,
    granulation: cat.granulation,
    temperature: cat.temperature,
    tintingStrength: cat.tintingStrength,
    beginnerTip: cat.beginnerTip,
    isActiveForMixing: true,
    sortOrder: idx,
  };
}

describe("Catálogo, Sets y Contenido del Campus", () => {
  it("no contiene IDs duplicados en PIGMENTS_CATALOG", () => {
    const ids = PIGMENTS_CATALOG.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(PIGMENTS_CATALOG.length).toBeGreaterThanOrEqual(60);
  });

  it("todos los IDs referenciados en PRESET_SETS existen en el catálogo", () => {
    for (const set of PRESET_SETS) {
      expect(set.pigmentIds.length).toBe(set.count);
      for (const pid of set.pigmentIds) {
        expect(CATALOG_BY_ID.has(pid)).toBe(true);
      }
    }
  });

  it("todos los slugs de lecciones y referencias son únicos y existen todos los SVG", () => {
    const lessonSlugs = CAMPUS_LESSONS.map((l) => l.slug);
    expect(new Set(lessonSlugs).size).toBe(lessonSlugs.length);
    expect(CAMPUS_LESSONS.length).toBeGreaterThanOrEqual(12);

    const refSlugs = PRACTICE_REFERENCES.map((r) => r.slug);
    expect(new Set(refSlugs).size).toBe(refSlugs.length);
    expect(PRACTICE_REFERENCES.length).toBeGreaterThanOrEqual(12);

    for (const ref of PRACTICE_REFERENCES) {
      const filePath = path.join(
        process.cwd(),
        "public",
        ref.imagePath.replace(/^\//, "")
      );
      expect(fs.existsSync(filePath)).toBe(true);
    }
  });
});

describe("Motor Kubelka-Munk y CIELAB ΔE2000", () => {
  it("mezclar Azul + Amarillo produce un tono claramente verde (hue 75°–165°)", () => {
    const blue = toUserPigment(CATALOG_BY_ID.get("wn-cotman-ultramarine")!);
    const yellow = toUserPigment(CATALOG_BY_ID.get("wn-cotman-lemon-yellow")!);

    const mixedHex = mixPigments(
      [
        { pigment: blue, weight: 40 },
        { pigment: yellow, weight: 60 },
      ],
      0.28
    );

    const hsl = rgbToHsl(hexToRgb(mixedHex));
    expect(hsl.h).toBeGreaterThanOrEqual(75);
    expect(hsl.h).toBeLessThanOrEqual(165);
    expect(hsl.s).toBeGreaterThan(20);
  });

  it("mezclar complementarios (Ultramar + Tierra Siena Tostada) neutraliza hacia gris/marrón natural", () => {
    const ultramarine = toUserPigment(
      CATALOG_BY_ID.get("wn-cotman-ultramarine")!
    );
    const burntSienna = toUserPigment(
      CATALOG_BY_ID.get("wn-cotman-burnt-sienna")!
    );

    const neutralHex = mixPigments(
      [
        { pigment: ultramarine, weight: 55 },
        { pigment: burntSienna, weight: 45 },
      ],
      0.35
    );
    const hsl = rgbToHsl(hexToRgb(neutralHex));
    expect(hsl.s).toBeLessThan(35);
  });

  it("aumentar waterRatio incrementa la luminosidad L* acercándose al papel blanco", () => {
    const crimson = toUserPigment(
      CATALOG_BY_ID.get("wn-cotman-alizarin-crimson")!
    );
    const concentrated = mixPigments([{ pigment: crimson, weight: 1 }], 0.05);
    const medium = mixPigments([{ pigment: crimson, weight: 1 }], 0.45);
    const tea = mixPigments([{ pigment: crimson, weight: 1 }], 0.85);

    const l1 = hexToLab(concentrated).L;
    const l2 = hexToLab(medium).L;
    const l3 = hexToLab(tea).L;

    expect(l2).toBeGreaterThan(l1);
    expect(l3).toBeGreaterThan(l2);
    expect(l3).toBeGreaterThan(70);
  });

  it("genera tira de 5 diluciones ordenada de oscuro a claro y mapea consistencias", () => {
    const sap = toUserPigment(CATALOG_BY_ID.get("wn-cotman-sap-green")!);
    const strip = generateDilutionStrip([{ pigment: sap, weight: 1 }]);
    expect(strip).toHaveLength(5);
    expect(waterRatioToConsistency(0.82)).toBe("tea");
    expect(waterRatioToConsistency(0.62)).toBe("coffee");
    expect(waterRatioToConsistency(0.42)).toBe("milk");
    expect(waterRatioToConsistency(0.22)).toBe("cream");
    expect(waterRatioToConsistency(0.06)).toBe("butter");
  });

  it("deltaE2000 es 0 para colores idénticos y clasifica precisión correctamente", () => {
    const lab = hexToLab("#3C7A3E");
    expect(deltaE2000(lab, lab)).toBeCloseTo(0, 5);
    expect(classifyAccuracy(2.5)).toBe("Excelente");
    expect(classifyAccuracy(6.5)).toBe("Muy cercana");
    expect(classifyAccuracy(12.0)).toBe("Aproximada");
    expect(classifyAccuracy(22.0)).toBe("Limitada por paleta");
  });
});

describe("Solver de Recetas y Carta de Mezclas", () => {
  const cotman12 = PRESET_SETS.find((s) => s.id === "wn-cotman-12")!
    .pigmentIds.map((id, i) => toUserPigment(CATALOG_BY_ID.get(id)!, i));

  it("resuelve un verde hoja usando Cotman 12 con deltaE < 10 en menos de 150ms", () => {
    const t0 = performance.now();
    const recipes = solveColorRecipes("#4E8F38", cotman12, 3);
    const elapsed = performance.now() - t0;

    expect(recipes.length).toBeGreaterThan(0);
    expect(recipes[0].deltaE).toBeLessThan(10);
    expect(elapsed).toBeLessThan(150);
  });

  it("maneja edge cases: 0 pigmentos, 1 pigmento, blanco puro, negro puro y paleta limitada", () => {
    expect(solveColorRecipes("#336699", [], 3)).toEqual([]);

    const onePigment = [cotman12[4]];
    const singleRes = solveColorRecipes("#7A98EB", onePigment, 3);
    expect(singleRes).toHaveLength(1);
    expect(singleRes[0].ingredients[0].percentage).toBe(100);

    const whiteRes = solveColorRecipes("#FFFFFF", cotman12, 3);
    expect(whiteRes.length).toBeGreaterThan(0);

    const blackRes = solveColorRecipes("#000000", cotman12, 3);
    expect(blackRes.length).toBeGreaterThan(0);

    const triad = cotman12.slice(0, 3);
    const triadRes = solveColorRecipes("#9E4B28", triad, 3);
    expect(triadRes.length).toBeGreaterThan(0);
  });

  it("construye Carta de Mezclas NxN válida", () => {
    const subset = cotman12.slice(0, 4);
    const matrix = buildMixingChart(subset, "50/50", "milk");
    expect(matrix).toHaveLength(4);
    expect(matrix[0]).toHaveLength(4);
    expect(matrix[1][1].isDiagonal).toBe(true);
    expect(matrix[0][2].isDiagonal).toBe(false);
    expect(matrix[0][2].hex).toMatch(/^#[0-9A-F]{6}$/);
  });
});

describe("Rueda Cromática, Análisis de Mutación, Tonalidades y Volumen", () => {
  const cotman12 = PRESET_SETS.find((s) => s.id === "wn-cotman-12")!
    .pigmentIds.map((id, i) => toUserPigment(CATALOG_BY_ID.get(id)!, i));

  it("rgbToArtistWheelAngle ubica Rojo, Amarillo, Verde y Azul en la rueda RYB artística", () => {
    expect(rgbToArtistWheelAngle("#FF0000")).toBe(0);
    expect(rgbToArtistWheelAngle("#FFFF00")).toBe(120);
    expect(rgbToArtistWheelAngle("#00FF00")).toBe(180);
    expect(rgbToArtistWheelAngle("#0000FF")).toBe(240);
  });

  it("analyzePairMixing distingue mezclas que NO se mutean vs. complementarios que se mutean", () => {
    const lemon = toUserPigment(CATALOG_BY_ID.get("wn-cotman-lemon-yellow")!);
    const cerulean = toUserPigment(
      CATALOG_BY_ID.get("wn-cotman-cerulean-blue")!
    );
    const ultramarine = toUserPigment(
      CATALOG_BY_ID.get("wn-cotman-ultramarine")!
    );
    const burntSienna = toUserPigment(
      CATALOG_BY_ID.get("wn-cotman-burnt-sienna")!
    );

    const cleanPair = analyzePairMixing(lemon, cerulean, 0.35);
    expect(cleanPair.steps).toHaveLength(7);
    expect(cleanPair.verdict).toBe("vibrante");

    const mutedPair = analyzePairMixing(ultramarine, burntSienna, 0.35);
    expect(mutedPair.verdict).toBe("muteado");
  });

  it("explorePaletteFamily('verdes') genera verdes limpios, orgánicos y sombras con Cotman 12", () => {
    const t0 = performance.now();
    const res = explorePaletteFamily(cotman12, "verdes");
    const elapsed = performance.now() - t0;

    expect(elapsed).toBeLessThan(120);
    expect(res.vibrantes.length).toBeGreaterThan(0);
    expect(res.naturales.length).toBeGreaterThan(0);
    expect(res.sombras.length).toBeGreaterThan(0);

    const emptyRes = explorePaletteFamily([], "verdes");
    expect(emptyRes.vibrantes).toEqual([]);
  });

  it("simulateGlaze y generateVolumeCompanion funcionan y manejan paleta vacía", () => {
    const lemon = toUserPigment(CATALOG_BY_ID.get("wn-cotman-lemon-yellow")!);
    const ultramarine = toUserPigment(
      CATALOG_BY_ID.get("wn-cotman-ultramarine")!
    );
    const glaze = simulateGlaze(lemon, 0.65, ultramarine, 0.45);
    expect(glaze.glazeHex).toMatch(/^#[0-9A-F]{6}$/);
    expect(glaze.wetMixHex).toMatch(/^#[0-9A-F]{6}$/);

    const volume = generateVolumeCompanion("#54963A", cotman12);
    expect(volume).toHaveLength(4);
    expect(volume[0].recipe).not.toBeNull();

    const volumeEmpty = generateVolumeCompanion("#54963A", []);
    expect(volumeEmpty).toHaveLength(4);
    expect(volumeEmpty[0].recipe).toBeNull();
  });
});
