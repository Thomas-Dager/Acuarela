"use client";

import { create } from "zustand";
import type {
  CatalogPigment,
  ProgressEntry,
  SavedRecipe,
  UserPigment,
} from "@/types/studio";
import { CATALOG_BY_ID } from "@/data/pigments-catalog";
import { PRESET_SETS } from "@/data/preset-sets";

const LOCAL_STORAGE_KEY = "acuarela-studio-state-v1";

export type StorageMode = "supabase" | "local-fallback" | "loading";

interface PersistedLocalState {
  palette: UserPigment[];
  recipes: SavedRecipe[];
  progress: ProgressEntry[];
}

interface StudioState {
  palette: UserPigment[];
  recipes: SavedRecipe[];
  progress: ProgressEntry[];
  storageMode: StorageMode;
  hydrated: boolean;
  isSyncing: boolean;
  eyedropperImageUrl: string | null;

  hydrate: () => Promise<void>;
  setEyedropperImageUrl: (url: string | null) => void;

  addCatalogPigment: (pigment: CatalogPigment) => Promise<void>;
  addCustomPigment: (input: {
    spanishName: string;
    brand: string;
    masstoneHex: string;
    washHex: string;
    temperature: UserPigment["temperature"];
    opacity: UserPigment["opacity"];
    beginnerTip?: string;
  }) => Promise<void>;
  loadPresetSet: (setId: string, replaceExisting?: boolean) => Promise<void>;
  togglePigmentActive: (id: string) => Promise<void>;
  setAllPigmentsActive: (active: boolean) => Promise<void>;
  activatePrimaryTriad: () => Promise<void>;
  removePigment: (id: string) => Promise<void>;

  saveRecipe: (
    recipe: Omit<SavedRecipe, "id" | "createdAt">
  ) => Promise<SavedRecipe>;
  updateRecipeNotes: (id: string, notes: string) => Promise<void>;
  deleteRecipe: (id: string) => Promise<void>;

  upsertProgress: (entry: {
    itemType: "lesson" | "reference";
    itemSlug: string;
    completed: boolean;
    notes: string;
  }) => Promise<void>;
}

function createId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function readLocalState(): PersistedLocalState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PersistedLocalState;
    return {
      palette: Array.isArray(parsed.palette) ? parsed.palette : [],
      recipes: Array.isArray(parsed.recipes) ? parsed.recipes : [],
      progress: Array.isArray(parsed.progress) ? parsed.progress : [],
    };
  } catch {
    return null;
  }
}

function writeLocalState(state: PersistedLocalState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignorar error de cuota llena en localStorage
  }
}

function catalogToUserPigment(
  pigment: CatalogPigment,
  sortOrder: number
): UserPigment {
  return {
    id: createId(),
    catalogPigmentId: pigment.id,
    brand: pigment.brand,
    line: pigment.line,
    code: pigment.code,
    name: pigment.name,
    spanishName: pigment.spanishName,
    family: pigment.family,
    pigmentCodes: pigment.pigmentCodes,
    masstoneHex: pigment.masstoneHex,
    washHex: pigment.washHex,
    opacity: pigment.opacity,
    staining: pigment.staining,
    granulation: pigment.granulation,
    temperature: pigment.temperature,
    tintingStrength: pigment.tintingStrength,
    beginnerTip: pigment.beginnerTip,
    isActiveForMixing: true,
    sortOrder,
  };
}

function scoreTriadCandidate(p: UserPigment): {
  yellow: number;
  red: number;
  blue: number;
} {
  const name = `${p.name} ${p.spanishName}`.toLowerCase();
  const codes = p.pigmentCodes.join(" ").toUpperCase();
  return {
    yellow:
      (name.includes("yellow") || name.includes("amarillo") || codes.includes("PY")
        ? 10
        : 0) + (name.includes("ochre") ? -4 : 0),
    red:
      name.includes("rose") ||
      name.includes("crimson") ||
      name.includes("red") ||
      name.includes("rojo") ||
      name.includes("rosa") ||
      codes.includes("PV19") ||
      codes.includes("PR")
        ? 10
        : 0,
    blue:
      name.includes("ultramarine") ||
      name.includes("cobalt") ||
      name.includes("blue") ||
      name.includes("azul") ||
      codes.includes("PB")
        ? 10
        : 0,
  };
}

export const useStudioStore = create<StudioState>((set, get) => ({
  palette: [],
  recipes: [],
  progress: [],
  storageMode: "loading",
  hydrated: false,
  isSyncing: false,
  eyedropperImageUrl: null,

  setEyedropperImageUrl: (url) => set({ eyedropperImageUrl: url }),

  hydrate: async () => {
    if (get().hydrated) return;
    try {
      const res = await fetch("/api/state", { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to fetch studio state");
      const data = (await res.json()) as {
        palette: UserPigment[];
        recipes: SavedRecipe[];
        progress: ProgressEntry[];
        storageMode: "supabase" | "local-fallback";
      };

      if (data.storageMode === "local-fallback") {
        const local = readLocalState();
        if (local) {
          set({
            palette: local.palette,
            recipes: local.recipes,
            progress: local.progress,
            storageMode: "local-fallback",
            hydrated: true,
          });
          return;
        }
      }

      set({
        palette: data.palette ?? [],
        recipes: data.recipes ?? [],
        progress: data.progress ?? [],
        storageMode: data.storageMode,
        hydrated: true,
      });

      writeLocalState({
        palette: data.palette ?? [],
        recipes: data.recipes ?? [],
        progress: data.progress ?? [],
      });
    } catch {
      const local = readLocalState();
      set({
        palette: local?.palette ?? [],
        recipes: local?.recipes ?? [],
        progress: local?.progress ?? [],
        storageMode: "local-fallback",
        hydrated: true,
      });
    }
  },

  addCatalogPigment: async (pigment) => {
    const current = get().palette;
    if (current.some((p) => p.catalogPigmentId === pigment.id)) return;

    const newItem = catalogToUserPigment(pigment, current.length);
    const nextPalette = [...current, newItem];

    set({ palette: nextPalette });
    writeLocalState({
      palette: nextPalette,
      recipes: get().recipes,
      progress: get().progress,
    });

    try {
      const res = await fetch("/api/palette", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "add", pigments: [newItem] }),
      });
      if (res.ok) {
        const json = (await res.json()) as {
          palette?: UserPigment[];
          storageMode?: StorageMode;
        };
        if (json.storageMode === "supabase" && Array.isArray(json.palette)) {
          set({ palette: json.palette, storageMode: "supabase" });
        }
      }
    } catch {
      // Mantiene estado local optimista
    }
  },

  addCustomPigment: async (input) => {
    const current = get().palette;
    const newItem: UserPigment = {
      id: createId(),
      catalogPigmentId: null,
      brand: input.brand.trim() || "Personalizado",
      line: "Manual",
      name: input.spanishName.trim(),
      spanishName: input.spanishName.trim(),
      pigmentCodes: [],
      masstoneHex: input.masstoneHex.toUpperCase(),
      washHex: input.washHex.toUpperCase(),
      opacity: input.opacity,
      staining: "low",
      granulation: false,
      temperature: input.temperature,
      tintingStrength: 0.72,
      beginnerTip:
        input.beginnerTip?.trim() ||
        "Color agregado manualmente desde tu caja física.",
      isActiveForMixing: true,
      sortOrder: current.length,
    };

    const nextPalette = [...current, newItem];
    set({ palette: nextPalette });
    writeLocalState({
      palette: nextPalette,
      recipes: get().recipes,
      progress: get().progress,
    });

    try {
      const res = await fetch("/api/palette", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "add", pigments: [newItem] }),
      });
      if (res.ok) {
        const json = (await res.json()) as {
          palette?: UserPigment[];
          storageMode?: StorageMode;
        };
        if (json.storageMode === "supabase" && Array.isArray(json.palette)) {
          set({ palette: json.palette, storageMode: "supabase" });
        }
      }
    } catch {
      // Optimista
    }
  },

  loadPresetSet: async (setId, replaceExisting = true) => {
    const preset = PRESET_SETS.find((s) => s.id === setId);
    if (!preset) return;

    const current = replaceExisting ? [] : get().palette;
    const existingCatalogIds = new Set(
      current.map((p) => p.catalogPigmentId).filter(Boolean)
    );

    const added: UserPigment[] = [];
    preset.pigmentIds.forEach((cid) => {
      if (existingCatalogIds.has(cid)) return;
      const cat = CATALOG_BY_ID.get(cid);
      if (cat) {
        added.push(catalogToUserPigment(cat, current.length + added.length));
      }
    });

    const nextPalette = [...current, ...added];
    set({ palette: nextPalette });
    writeLocalState({
      palette: nextPalette,
      recipes: get().recipes,
      progress: get().progress,
    });

    try {
      const res = await fetch("/api/palette", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: replaceExisting ? "replace" : "add",
          pigments: replaceExisting ? nextPalette : added,
        }),
      });
      if (res.ok) {
        const json = (await res.json()) as {
          palette?: UserPigment[];
          storageMode?: StorageMode;
        };
        if (json.storageMode === "supabase" && Array.isArray(json.palette)) {
          set({ palette: json.palette, storageMode: "supabase" });
        }
      }
    } catch {
      // Optimista
    }
  },

  togglePigmentActive: async (id) => {
    const current = get().palette;
    const target = current.find((p) => p.id === id);
    if (!target) return;

    const nextActive = !target.isActiveForMixing;
    const nextPalette = current.map((p) =>
      p.id === id ? { ...p, isActiveForMixing: nextActive } : p
    );

    set({ palette: nextPalette });
    writeLocalState({
      palette: nextPalette,
      recipes: get().recipes,
      progress: get().progress,
    });

    try {
      await fetch("/api/palette", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "toggle",
          id,
          isActiveForMixing: nextActive,
        }),
      });
    } catch {
      // Optimista
    }
  },

  setAllPigmentsActive: async (active) => {
    const nextPalette = get().palette.map((p) => ({
      ...p,
      isActiveForMixing: active,
    }));

    set({ palette: nextPalette });
    writeLocalState({
      palette: nextPalette,
      recipes: get().recipes,
      progress: get().progress,
    });

    try {
      await fetch("/api/palette", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "setAll", isActiveForMixing: active }),
      });
    } catch {
      // Optimista
    }
  },

  activatePrimaryTriad: async () => {
    const palette = get().palette;
    if (palette.length === 0) return;

    let bestYellow: string | null = null;
    let bestRed: string | null = null;
    let bestBlue: string | null = null;
    let maxY = 0;
    let maxR = 0;
    let maxB = 0;

    for (const p of palette) {
      const s = scoreTriadCandidate(p);
      if (s.yellow > maxY) {
        maxY = s.yellow;
        bestYellow = p.id;
      }
      if (s.red > maxR) {
        maxR = s.red;
        bestRed = p.id;
      }
      if (s.blue > maxB) {
        maxB = s.blue;
        bestBlue = p.id;
      }
    }

    const chosenIds = new Set(
      [bestYellow, bestRed, bestBlue].filter((v): v is string => Boolean(v))
    );
    if (chosenIds.size < 3) {
      for (const p of palette) {
        if (chosenIds.size >= 3) break;
        chosenIds.add(p.id);
      }
    }

    const nextPalette = palette.map((p) => ({
      ...p,
      isActiveForMixing: chosenIds.has(p.id),
    }));

    set({ palette: nextPalette });
    writeLocalState({
      palette: nextPalette,
      recipes: get().recipes,
      progress: get().progress,
    });

    try {
      await fetch("/api/palette", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "setSubset",
          activeIds: Array.from(chosenIds),
        }),
      });
    } catch {
      // Optimista
    }
  },

  removePigment: async (id) => {
    const nextPalette = get()
      .palette.filter((p) => p.id !== id)
      .map((p, idx) => ({ ...p, sortOrder: idx }));

    set({ palette: nextPalette });
    writeLocalState({
      palette: nextPalette,
      recipes: get().recipes,
      progress: get().progress,
    });

    try {
      await fetch(`/api/palette?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
    } catch {
      // Optimista
    }
  },

  saveRecipe: async (recipe) => {
    const newRecipe: SavedRecipe = {
      ...recipe,
      id: createId(),
      createdAt: new Date().toISOString(),
    };

    const nextRecipes = [newRecipe, ...get().recipes];
    set({ recipes: nextRecipes });
    writeLocalState({
      palette: get().palette,
      recipes: nextRecipes,
      progress: get().progress,
    });

    try {
      const res = await fetch("/api/recipes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newRecipe),
      });
      if (res.ok) {
        const json = (await res.json()) as {
          recipe?: SavedRecipe;
          storageMode?: StorageMode;
        };
        if (json.storageMode === "supabase" && json.recipe) {
          const synced = get().recipes.map((r) =>
            r.id === newRecipe.id ? json.recipe! : r
          );
          set({ recipes: synced, storageMode: "supabase" });
          return json.recipe;
        }
      }
    } catch {
      // Optimista
    }
    return newRecipe;
  },

  updateRecipeNotes: async (id, notes) => {
    const nextRecipes = get().recipes.map((r) =>
      r.id === id ? { ...r, notes } : r
    );
    set({ recipes: nextRecipes });
    writeLocalState({
      palette: get().palette,
      recipes: nextRecipes,
      progress: get().progress,
    });

    try {
      await fetch("/api/recipes", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, notes }),
      });
    } catch {
      // Optimista
    }
  },

  deleteRecipe: async (id) => {
    const nextRecipes = get().recipes.filter((r) => r.id !== id);
    set({ recipes: nextRecipes });
    writeLocalState({
      palette: get().palette,
      recipes: nextRecipes,
      progress: get().progress,
    });

    try {
      await fetch(`/api/recipes?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
    } catch {
      // Optimista
    }
  },

  upsertProgress: async (entry) => {
    const updated: ProgressEntry = {
      ...entry,
      updatedAt: new Date().toISOString(),
    };

    const existingIdx = get().progress.findIndex(
      (p) => p.itemType === entry.itemType && p.itemSlug === entry.itemSlug
    );
    const nextProgress =
      existingIdx >= 0
        ? get().progress.map((p, i) => (i === existingIdx ? updated : p))
        : [...get().progress, updated];

    set({ progress: nextProgress });
    writeLocalState({
      palette: get().palette,
      recipes: get().recipes,
      progress: nextProgress,
    });

    try {
      await fetch("/api/progress", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry),
      });
    } catch {
      // Optimista
    }
  },
}));
