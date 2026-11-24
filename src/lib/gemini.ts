import { GoogleGenAI, Type } from "@google/genai";
import { PIGMENTS_CATALOG } from "@/data/pigments-catalog";
import { PRESET_SETS } from "@/data/preset-sets";

export interface SmartSearchResult {
  pigmentIds: string[];
  setIds: string[];
  usedAi: boolean;
  reason?: string;
}

const TOKEN_NORMALIZE: Record<string, string[]> = {
  cielo: ["ceruleo", "cobalto", "ultramar", "azul", "cerulean", "cobalt"],
  mar: ["turquesa", "ftalo", "ultramar", "prusia", "azul", "indigo"],
  hoja: ["verde", "sap", "vejiga", "viridian", "leaf", "amarillo"],
  pasto: ["verde", "vejiga", "sap", "leaf", "amarillo", "ocre"],
  piel: ["ocre", "siena", "rosa", "carmesi", "burnt", "yellow ochre"],
  sombra: ["ultramar", "siena", "payne", "indigo", "dioxazina", "tostada"],
  madera: ["sombra", "umber", "siena", "tostada", "burnt"],
  flor: ["rosa", "magenta", "carmesi", "purpura", "rose", "violeta"],
  roca: ["sombra", "natural", "ultramar", "payne", "umber"],
};

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function localFuzzyPigmentSearch(query: string): SmartSearchResult {
  const clean = normalizeText(query.trim());
  if (!clean) {
    return {
      pigmentIds: PIGMENTS_CATALOG.map((p) => p.id),
      setIds: PRESET_SETS.map((s) => s.id),
      usedAi: false,
    };
  }

  const rawTokens = clean.split(/\s+/).filter(Boolean);
  const expandedTokens = new Set<string>(rawTokens);
  for (const t of rawTokens) {
    const synonyms = TOKEN_NORMALIZE[t];
    if (synonyms) synonyms.forEach((s) => expandedTokens.add(s));
  }

  const scoredSets = PRESET_SETS.map((set) => {
    const hay = normalizeText(
      `${set.title} ${set.brand} ${set.line} ${set.description} ${set.count}`
    );
    let score = 0;
    for (const t of rawTokens) {
      if (hay.includes(t)) score += 3;
    }
    return { id: set.id, score };
  })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((s) => s.id);

  const scoredPigments = PIGMENTS_CATALOG.map((p) => {
    const hay = normalizeText(
      `${p.spanishName} ${p.name} ${p.brand} ${p.line} ${p.family} ${p.pigmentCodes.join(" ")} ${p.beginnerTip} ${p.temperature}`
    );
    let score = 0;
    for (const t of rawTokens) {
      if (hay.includes(t)) score += 4;
    }
    for (const t of expandedTokens) {
      if (hay.includes(t)) score += 1.5;
    }
    return { id: p.id, score };
  })
    .filter((p) => p.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 18)
    .map((p) => p.id);

  return {
    pigmentIds: scoredPigments,
    setIds: scoredSets,
    usedAi: false,
  };
}

export async function runGeminiSmartSearch(
  query: string
): Promise<SmartSearchResult> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return localFuzzyPigmentSearch(query);
  }

  try {
    const ai = new GoogleGenAI({ apiKey });

    const compactCatalog = PIGMENTS_CATALOG.map((p) => ({
      id: p.id,
      b: `${p.brand} ${p.line}`,
      n: `${p.spanishName} (${p.name})`,
      c: p.pigmentCodes.join(","),
      f: p.family,
      t: p.temperature,
    }));

    const compactSets = PRESET_SETS.map((s) => ({
      id: s.id,
      title: s.title,
    }));

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Eres un asistente experto en catálogos de acuarelas (Winsor & Newton, Daler-Rowney Aquafine).
El usuario busca: "${query}"

Sets disponibles:
${JSON.stringify(compactSets)}

Pigmentos disponibles:
${JSON.stringify(compactCatalog)}

Devuelve los IDs exactos más relevantes para su búsqueda (máximo 12 pigmentIds y máximo 2 setIds) junto con una razón breve en español para principiantes.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            pigmentIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            setIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            reason: { type: Type.STRING },
          },
          required: ["pigmentIds", "setIds", "reason"],
        },
      },
    });

    const text = response.text;
    if (!text) return localFuzzyPigmentSearch(query);

    const parsed = JSON.parse(text) as {
      pigmentIds?: string[];
      setIds?: string[];
      reason?: string;
    };

    const validPigments = new Set(PIGMENTS_CATALOG.map((p) => p.id));
    const validSets = new Set(PRESET_SETS.map((s) => s.id));

    const pigmentIds = (parsed.pigmentIds ?? []).filter((id) =>
      validPigments.has(id)
    );
    const setIds = (parsed.setIds ?? []).filter((id) => validSets.has(id));

    if (pigmentIds.length === 0 && setIds.length === 0) {
      return localFuzzyPigmentSearch(query);
    }

    return {
      pigmentIds,
      setIds,
      usedAi: true,
      reason: parsed.reason,
    };
  } catch {
    return localFuzzyPigmentSearch(query);
  }
}
