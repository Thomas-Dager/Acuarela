import { NextResponse } from "next/server";
import { z } from "zod";
import {
  getProfileKey,
  getSupabaseServerClient,
  isSupabaseConfigured,
} from "@/lib/supabase";
import type { UserPigment } from "@/types/studio";

const pigmentSchema = z.object({
  id: z.string().optional(),
  catalogPigmentId: z.string().nullable(),
  brand: z.string().min(1).max(80),
  line: z.string().max(80).default(""),
  name: z.string().min(1).max(120),
  spanishName: z.string().min(1).max(120),
  pigmentCodes: z.array(z.string()).default([]),
  masstoneHex: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  washHex: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  opacity: z.enum(["transparent", "semi-transparent", "semi-opaque", "opaque"]),
  staining: z.enum(["non-staining", "low", "medium", "high"]),
  granulation: z.boolean(),
  temperature: z.enum(["warm", "cool", "neutral"]),
  tintingStrength: z.number().min(0.1).max(1),
  beginnerTip: z.string().max(400).default(""),
  isActiveForMixing: z.boolean().default(true),
  sortOrder: z.number().int().min(0).default(0),
});

const postSchema = z.object({
  action: z.enum(["add", "replace"]),
  pigments: z.array(pigmentSchema),
});

const patchSchema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("toggle"),
    id: z.string().min(1),
    isActiveForMixing: z.boolean(),
  }),
  z.object({
    action: z.literal("setAll"),
    isActiveForMixing: z.boolean(),
  }),
  z.object({
    action: z.literal("setSubset"),
    activeIds: z.array(z.string()),
  }),
]);

function mapRow(row: Record<string, unknown>): UserPigment {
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

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = postSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Datos inválidos de pigmentos" },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({
      storageMode: "local-fallback",
      palette: parsed.data.pigments,
    });
  }

  const supabase = getSupabaseServerClient()!;
  const profileKey = getProfileKey();

  if (parsed.data.action === "replace") {
    await supabase
      .from("user_palette_pigments")
      .delete()
      .eq("profile_key", profileKey);
  }

  if (parsed.data.pigments.length > 0) {
    const rows = parsed.data.pigments.map((p, idx) => ({
      profile_key: profileKey,
      catalog_pigment_id: p.catalogPigmentId,
      brand: p.brand,
      line: p.line,
      name: p.name,
      spanish_name: p.spanishName,
      pigment_codes: p.pigmentCodes,
      masstone_hex: p.masstoneHex,
      wash_hex: p.washHex,
      opacity: p.opacity,
      staining: p.staining,
      granulation: p.granulation,
      temperature: p.temperature,
      tinting_strength: p.tintingStrength,
      beginner_tip: p.beginnerTip,
      is_active_for_mixing: p.isActiveForMixing,
      sort_order: p.sortOrder ?? idx,
    }));

    const { error } = await supabase
      .from("user_palette_pigments")
      .insert(rows);

    if (error) {
      return NextResponse.json(
        { error: "No se pudo guardar la paleta" },
        { status: 500 }
      );
    }
  }

  const { data } = await supabase
    .from("user_palette_pigments")
    .select("*")
    .eq("profile_key", profileKey)
    .order("sort_order", { ascending: true });

  return NextResponse.json({
    storageMode: "supabase",
    palette: (data ?? []).map(mapRow),
  });
}

export async function PATCH(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Acción inválida" }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ storageMode: "local-fallback" });
  }

  const supabase = getSupabaseServerClient()!;
  const profileKey = getProfileKey();

  if (parsed.data.action === "toggle") {
    await supabase
      .from("user_palette_pigments")
      .update({ is_active_for_mixing: parsed.data.isActiveForMixing })
      .eq("profile_key", profileKey)
      .eq("id", parsed.data.id);
  } else if (parsed.data.action === "setAll") {
    await supabase
      .from("user_palette_pigments")
      .update({ is_active_for_mixing: parsed.data.isActiveForMixing })
      .eq("profile_key", profileKey);
  } else if (parsed.data.action === "setSubset") {
    await supabase
      .from("user_palette_pigments")
      .update({ is_active_for_mixing: false })
      .eq("profile_key", profileKey);

    if (parsed.data.activeIds.length > 0) {
      await supabase
        .from("user_palette_pigments")
        .update({ is_active_for_mixing: true })
        .eq("profile_key", profileKey)
        .in("id", parsed.data.activeIds);
    }
  }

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
    .from("user_palette_pigments")
    .delete()
    .eq("profile_key", profileKey)
    .eq("id", id);

  return NextResponse.json({ storageMode: "supabase", ok: true });
}
