import { NextResponse } from "next/server";
import {
  getProfileKey,
  getSupabaseServerClient,
  isSupabaseConfigured,
} from "@/lib/supabase";
import type {
  ProgressEntry,
  SavedRecipe,
  UserPigment,
} from "@/types/studio";

function mapPigmentRow(row: Record<string, unknown>): UserPigment {
  return {
    id: String(row.id),
    catalogPigmentId: row.catalog_pigment_id
      ? String(row.catalog_pigment_id)
      : null,
    brand: String(row.brand ?? ""),
    line: String(row.line ?? ""),
    name: String(row.name ?? ""),
    spanishName: String(row.spanish_name ?? ""),
    pigmentCodes: Array.isArray(row.pigment_codes)
      ? row.pigment_codes.map(String)
      : [],
    masstoneHex: String(row.masstone_hex ?? "#171717"),
    washHex: String(row.wash_hex ?? "#737373"),
    opacity: (row.opacity as UserPigment["opacity"]) ?? "transparent",
    staining: (row.staining as UserPigment["staining"]) ?? "low",
    granulation: Boolean(row.granulation),
    temperature: (row.temperature as UserPigment["temperature"]) ?? "neutral",
    tintingStrength: Number(row.tinting_strength ?? 0.7),
    beginnerTip: String(row.beginner_tip ?? ""),
    isActiveForMixing: Boolean(row.is_active_for_mixing),
    sortOrder: Number(row.sort_order ?? 0),
  };
}

function mapRecipeRow(row: Record<string, unknown>): SavedRecipe {
  return {
    id: String(row.id),
    title: String(row.title ?? ""),
    category: String(row.category ?? "General"),
    targetHex: String(row.target_hex ?? "#000000"),
    predictedHex: String(row.predicted_hex ?? "#000000"),
    waterLevel: (row.water_level as SavedRecipe["waterLevel"]) ?? "milk",
    ingredients: Array.isArray(row.ingredients)
      ? (row.ingredients as SavedRecipe["ingredients"])
      : [],
    notes: String(row.notes ?? ""),
    createdAt: String(row.created_at ?? new Date().toISOString()),
  };
}

function mapProgressRow(row: Record<string, unknown>): ProgressEntry {
  return {
    itemType:
      row.item_type === "reference" ? "reference" : "lesson",
    itemSlug: String(row.item_slug ?? ""),
    completed: Boolean(row.completed),
    notes: String(row.notes ?? ""),
    updatedAt: String(row.updated_at ?? new Date().toISOString()),
  };
}

export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({
      palette: [],
      recipes: [],
      progress: [],
      storageMode: "local-fallback",
    });
  }

  const supabase = getSupabaseServerClient()!;
  const profileKey = getProfileKey();

  const [paletteRes, recipesRes, progressRes] = await Promise.all([
    supabase
      .from("user_palette_pigments")
      .select("*")
      .eq("profile_key", profileKey)
      .order("sort_order", { ascending: true }),
    supabase
      .from("saved_recipes")
      .select("*")
      .eq("profile_key", profileKey)
      .order("created_at", { ascending: false }),
    supabase
      .from("learning_progress")
      .select("*")
      .eq("profile_key", profileKey),
  ]);

  if (paletteRes.error || recipesRes.error || progressRes.error) {
    return NextResponse.json(
      {
        error: "Error leyendo Supabase",
        palette: [],
        recipes: [],
        progress: [],
        storageMode: "local-fallback",
      },
      { status: 500 }
    );
  }

  return NextResponse.json({
    palette: (paletteRes.data ?? []).map(mapPigmentRow),
    recipes: (recipesRes.data ?? []).map(mapRecipeRow),
    progress: (progressRes.data ?? []).map(mapProgressRow),
    storageMode: "supabase",
  });
}
