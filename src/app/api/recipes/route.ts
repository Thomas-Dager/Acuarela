import { NextResponse } from "next/server";
import { z } from "zod";
import {
  getProfileKey,
  getSupabaseServerClient,
  isSupabaseConfigured,
} from "@/lib/supabase";

const ingredientSchema = z.object({
  pigmentId: z.string(),
  name: z.string(),
  spanishName: z.string(),
  hex: z.string(),
  percentage: z.number(),
});

const createRecipeSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1).max(140),
  category: z.string().min(1).max(60).default("General"),
  targetHex: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  predictedHex: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  waterLevel: z.enum(["tea", "coffee", "milk", "cream", "butter"]),
  ingredients: z.array(ingredientSchema).min(1),
  notes: z.string().max(1000).default(""),
});

const patchRecipeSchema = z.object({
  id: z.string().min(1),
  notes: z.string().max(1000),
});

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = createRecipeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Receta inválida" }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({
      storageMode: "local-fallback",
      recipe: {
        ...parsed.data,
        id: parsed.data.id ?? crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      },
    });
  }

  const supabase = getSupabaseServerClient()!;
  const profileKey = getProfileKey();

  const { data, error } = await supabase
    .from("saved_recipes")
    .insert({
      profile_key: profileKey,
      title: parsed.data.title,
      category: parsed.data.category,
      target_hex: parsed.data.targetHex,
      predicted_hex: parsed.data.predictedHex,
      water_level: parsed.data.waterLevel,
      ingredients: parsed.data.ingredients,
      notes: parsed.data.notes,
    })
    .select("*")
    .single();

  if (error || !data) {
    return NextResponse.json(
      { error: "Error guardando receta" },
      { status: 500 }
    );
  }

  return NextResponse.json({
    storageMode: "supabase",
    recipe: {
      id: String(data.id),
      title: String(data.title),
      category: String(data.category),
      targetHex: String(data.target_hex),
      predictedHex: String(data.predicted_hex),
      waterLevel: data.water_level,
      ingredients: data.ingredients,
      notes: String(data.notes ?? ""),
      createdAt: String(data.created_at),
    },
  });
}

export async function PATCH(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = patchRecipeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Datos inválidos" }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ storageMode: "local-fallback", ok: true });
  }

  const supabase = getSupabaseServerClient()!;
  const profileKey = getProfileKey();

  await supabase
    .from("saved_recipes")
    .update({ notes: parsed.data.notes })
    .eq("profile_key", profileKey)
    .eq("id", parsed.data.id);

  return NextResponse.json({ storageMode: "supabase", ok: true });
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Falta id" }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ storageMode: "local-fallback", ok: true });
  }

  const supabase = getSupabaseServerClient()!;
  const profileKey = getProfileKey();

  await supabase
    .from("saved_recipes")
    .delete()
    .eq("profile_key", profileKey)
    .eq("id", id);

  return NextResponse.json({ storageMode: "supabase", ok: true });
}
