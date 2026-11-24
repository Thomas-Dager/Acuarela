import { NextResponse } from "next/server";
import { z } from "zod";
import {
  getProfileKey,
  getSupabaseServerClient,
  isSupabaseConfigured,
} from "@/lib/supabase";

const progressSchema = z.object({
  itemType: z.enum(["lesson", "reference"]),
  itemSlug: z.string().min(1).max(140),
  completed: z.boolean(),
  notes: z.string().max(2000).default(""),
});

export async function PUT(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = progressSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Progreso inválido" }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({
      storageMode: "local-fallback",
      entry: {
        ...parsed.data,
        updatedAt: new Date().toISOString(),
      },
    });
  }

  const supabase = getSupabaseServerClient()!;
  const profileKey = getProfileKey();

  const { error } = await supabase.from("learning_progress").upsert(
    {
      profile_key: profileKey,
      item_type: parsed.data.itemType,
      item_slug: parsed.data.itemSlug,
      completed: parsed.data.completed,
      notes: parsed.data.notes,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "profile_key,item_type,item_slug" }
  );

  if (error) {
    return NextResponse.json(
      { error: "Error guardando progreso" },
      { status: 500 }
    );
  }

  return NextResponse.json({
    storageMode: "supabase",
    entry: {
      ...parsed.data,
      updatedAt: new Date().toISOString(),
    },
  });
}
