"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Droplets, Layers, Sparkles } from "lucide-react";
import { SCENE_DEPTH_PLANS } from "@/data/practice-assistant-data";
import { solveColorRecipes } from "@/lib/color/recipeSolver";
import { useStudioStore } from "@/store/useStudioStore";
import { cn, getContrastTextColor, WATER_CONSISTENCY_META } from "@/lib/utils";

const ANTI_FLAT_PILLARS = [
  {
    title: "1. Contraste de Valores (Claro · Medio · Oscuro)",
    flatExample: "Todo pintado en consistencia Leche -> se ve plano.",
    depthExample: "Luces en Té/blanco + Medios en Leche + Oscuros en Crema.",
  },
  {
    title: "2. Variación de Temperatura (Cálido ↔ Frío)",
    flatExample: "Un bosque entero con el mismo verde de pastilla.",
    depthExample: "Fondo lejano frío/apagado + Sol cálido limpio + Sombra quebrada.",
  },
  {
    title: "3. Variedad de Bordes (Suave vs. Nítido)",
    flatExample: "Todo pintado sobre papel seco con bordes duros.",
    depthExample: "Bordes suaves en el fondo lejano y bordes nítidos al frente.",
  },
] as const;

export function DepthPlanner() {
  const palette = useStudioStore((s) => s.palette);
  const activePigments = useMemo(
    () => palette.filter((p) => p.isActiveForMixing),
    [palette]
  );

  const [selectedId, setSelectedId] = useState<string>(SCENE_DEPTH_PLANS[0].id);
  const scene =
    SCENE_DEPTH_PLANS.find((s) => s.id === selectedId) ?? SCENE_DEPTH_PLANS[0];

  const resolvedLayers = useMemo(() => {
    return scene.layers.map((layer) => ({
      layer,
      recipe: solveColorRecipes(layer.targetHex, activePigments, 1)[0] ?? null,
    }));
  }, [scene, activePigments]);

  return (
    <div className="space-y-6">
      {/* 3 Pilares para evitar la pintura plana */}
      <section className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-5 space-y-4">
        <div>
          <h2 className="text-base font-semibold text-[#171717]">
            Por qué una acuarela queda plana (y cómo darle vida al instante)
          </h2>
          <p className="text-xs text-[#525252] mt-0.5">
            Si aplicás estas 3 reglas antes de mojar el pincel, cualquier escena
            gana profundidad tridimensional.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {ANTI_FLAT_PILLARS.map((p) => (
            <div
              key={p.title}
              className="rounded-xl border border-[#E5E5E5] bg-[#F7F7F7] p-3.5 space-y-2"
            >
              <p className="text-xs font-semibold text-[#171717]">{p.title}</p>
              <p className="text-[11px] text-[#737373]">
                <span className="font-medium text-[#525252]">Plano:</span>{" "}
                {p.flatExample}
              </p>
              <p className="text-[11px] text-[#171717]">
                <span className="font-semibold">Con profundidad:</span>{" "}
                {p.depthExample}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Selector de escena */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-[#171717]">
            Elegí qué estás pintando hoy:
          </h2>
          <Link
            href={`/mezclador?tab=tonal&family=${scene.recommendedFamily}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#171717] underline hover:no-underline"
          >
            Ver todas las tonalidades de esta escena en tu paleta
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {SCENE_DEPTH_PLANS.map((plan) => {
            const active = plan.id === scene.id;
            return (
              <button
                key={plan.id}
                type="button"
                onClick={() => setSelectedId(plan.id)}
                className={cn(
                  "rounded-xl border p-3.5 text-left transition-all cursor-pointer",
                  active
                    ? "border-[#171717] bg-[#171717] text-[#FFFFFF]"
                    : "border-[#E5E5E5] bg-[#FFFFFF] text-[#171717] hover:bg-[#F7F7F7]"
                )}
              >
                <p className="text-xs font-semibold">{plan.title}</p>
                <p
                  className={cn(
                    "text-[11px] mt-1 line-clamp-2",
                    active ? "text-[#FFFFFF]/80" : "text-[#525252]"
                  )}
                >
                  {plan.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Plan de profundidad para la escena elegida */}
        <div className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-5 space-y-5">
          <div className="rounded-xl border border-[#E5E5E5] bg-[#F7F7F7] p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#171717]">
              <Sparkles className="h-4 w-4" />
              <span>Por qué suele quedar plano: {scene.title}</span>
            </div>
            <p className="text-xs text-[#525252] leading-relaxed">
              {scene.whyItGetsFlat}
            </p>
            <ul className="space-y-1 pt-1">
              {scene.antiFlatTips.map((tip) => (
                <li
                  key={tip}
                  className="text-xs text-[#171717] flex items-start gap-2"
                >
                  <span className="text-[#737373]">•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#171717] flex items-center gap-1.5">
                <Layers className="h-4 w-4" />
                Orden de capas adaptado a tu paleta ({activePigments.length}{" "}
                activos)
              </h3>
            </div>

            <div className="grid gap-3">
              {resolvedLayers.map(({ layer, recipe }) => {
                const waterMeta = WATER_CONSISTENCY_META[layer.waterLevel];
                return (
                  <div
                    key={layer.planeName}
                    className="rounded-xl border border-[#E5E5E5] p-4 flex flex-col sm:flex-row gap-4 justify-between"
                  >
                    <div className="flex items-start gap-3 flex-1">
                      <div
                        className="h-12 w-12 rounded-xl border border-[#E5E5E5] shrink-0 flex items-end p-1 font-mono text-[9px]"
                        style={{
                          backgroundColor:
                            recipe?.predictedHex ?? layer.targetHex,
                          color: getContrastTextColor(
                            recipe?.predictedHex ?? layer.targetHex
                          ),
                        }}
                      >
                        {waterMeta.label}
                      </div>
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-semibold text-[#171717]">
                            {layer.planeName} · {layer.title}
                          </span>
                          <span className="rounded-full border border-[#E5E5E5] bg-[#F7F7F7] px-2 py-0.5 text-[10px] text-[#525252]">
                            {layer.edgeType}
                          </span>
                        </div>
                        <p className="text-xs text-[#525252] leading-relaxed">
                          {layer.instruction}
                        </p>
                        <p className="text-[11px] text-[#737373]">
                          Temperatura / Rol: {layer.temperatureNote}
                        </p>
                      </div>
                    </div>

                    <div className="sm:w-64 shrink-0 rounded-lg border border-[#E5E5E5] bg-[#F7F7F7] p-3 space-y-1.5">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-semibold text-[#171717] inline-flex items-center gap-1">
                          <Droplets className="h-3 w-3" />
                          Agua: {waterMeta.label}
                        </span>
                      </div>
                      {recipe ? (
                        <div className="flex flex-wrap gap-1">
                          {recipe.ingredients.map((ing) => (
                            <span
                              key={ing.pigmentId}
                              className="inline-flex items-center gap-1 rounded border border-[#E5E5E5] bg-[#FFFFFF] px-1.5 py-0.5 text-[10px]"
                            >
                              <span
                                className="h-2 w-2 rounded-xs"
                                style={{ backgroundColor: ing.hex }}
                              />
                              <span className="font-medium text-[#171717]">
                                {ing.spanishName}
                              </span>
                              <span className="font-mono text-[#525252]">
                                {ing.percentage}%
                              </span>
                            </span>
                          ))}
                        </div>
                      ) : (
                        <Link
                          href="/paleta"
                          className="text-[11px] text-[#525252] underline"
                        >
                          Activá pigmentos para ver la receta
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
