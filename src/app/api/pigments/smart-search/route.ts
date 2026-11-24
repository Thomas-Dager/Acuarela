import { NextResponse } from "next/server";
import { z } from "zod";
import { localFuzzyPigmentSearch, runGeminiSmartSearch } from "@/lib/gemini";

const searchSchema = z.object({
  query: z.string().min(1).max(160),
  useAi: z.boolean().optional().default(true),
});

// Rate limiter ligero en memoria por IP (máx 20 peticiones por minuto)
const rateMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(key: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(key);
  if (!entry || now > entry.resetAt) {
    rateMap.set(key, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (entry.count >= 20) return false;
  entry.count += 1;
  return true;
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = searchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Consulta de búsqueda inválida" },
      { status: 400 }
    );
  }

  const forwarded = req.headers.get("x-forwarded-for") || "local";
  if (!checkRateLimit(forwarded)) {
    // Si excede el límite de IA, responde inmediatamente con búsqueda local
    return NextResponse.json(localFuzzyPigmentSearch(parsed.data.query));
  }

  if (!parsed.data.useAi) {
    return NextResponse.json(localFuzzyPigmentSearch(parsed.data.query));
  }

  const result = await runGeminiSmartSearch(parsed.data.query);
  return NextResponse.json(result);
}
