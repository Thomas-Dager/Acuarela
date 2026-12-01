"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AlertCircle, BookmarkPlus, Check, Droplets } from "lucide-react";
import { useStudioStore } from "@/store/useStudioStore";
import { generateVolumeCompanion } from "@/lib/color/colorAnalysis";
import { cn, getContrastTextColor, WATER_CONSISTENCY_META } from "@/lib/utils";

const OBJECT_PRESETS = [
  { label: "Hoja verde al sol", hex: "#54963A" },
  { label: "Limón amarillo", hex: "#ECCB24" },
  { label: "Pétalo rosa", hex: "#DE648E" },
  { label: "Taza terracota", hex: "#C85F40" },
  { label: "Tronco marrón", hex: "#7A5438" },
  { label: "Edificio azulado", hex: "#5A84B0" },
] as const;

export function ShadowCompanion() {
  const palette = useStudioStore((s) => s.palette);
  const saveRecipe = useStudioStore((s) => s.saveRecipe);

  const activePigments = useMemo(
    () => palette.filter((p) => p.isActiveForMixing),
    [palette]
  );

  const [baseHex, setBaseHex] = useState("#54963A");
  const [savedStepIdx, setSavedStepIdx] = useState<number | null>(null);

  const steps = useMemo(
    () => generateVolumeCompanion(baseHex, activePigments),
    [baseHex, activePigments]
  );

  if (activePigments.length === 0) {
    return (
      <div className="rounded-2xl border border-[#E5E5E5] bg-[#F7F7F7] p-8 text-center space-y-3">
        <AlertCircle className="h-6 w-6 text-[#525252] mx-auto" />
        <h2 className="text-base font-semibold text-[#171717]">
          Activá tus pigmentos para calcular luces y sombras vivas
        </h2>
        <Link
          href="/paleta"
          className="inline-flex items-center justify-center rounded-lg bg-[#171717] px-4 py-2.5 text-xs font-medium text-[#FFFFFF]"
        >
          Ir a Mi Paleta
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <input
            type="color"
            value={baseHex}
            onChange={(e) => {
              setBaseHex(e.target.value.toUpperCase());
              setSavedStepIdx(null);
            }}
            aria-label="Color base del objeto"
            className="h-14 w-16 rounded-xl border border-[#E5E5E5] p-1 cursor-pointer shrink-0"
          />
          <div>
            <h2 className="text-sm font-semibold text-[#171717]">
              Generador de Volumen (Luz · Medio · Sombra Viva sin Negro)
            </h2>
            <p className="text-xs text-[#525252] mt-0.5">
              Elegí el color de tu objeto y te armamos las 4 mezclas para que
              tenga volumen real y no quede plano.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {OBJECT_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setBaseHex(preset.hex);
                setSavedStepIdx(null);
              }}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition-colors cursor-pointer",
                baseHex === preset.hex
                  ? "border-[#171717] bg-[#171717] text-[#FFFFFF]"
                  : "border-[#E5E5E5] bg-[#FFFFFF] text-[#171717] hover:bg-[#F7F7F7]"
              )}
            >
              <span
                className="h-3 w-3 rounded-full border border-[#E5E5E5]"
                style={{ backgroundColor: preset.hex }}
              />
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tira de 4 pasos de volumen */}
      <div className="grid gap-4 sm:grid-cols-2">
        {steps.map((step, idx) => {
          const waterMeta = WATER_CONSISTENCY_META[step.recommendedWater];
          const displayHex = step.recipe?.predictedHex ?? step.targetHex;
          return (
            <article
              key={step.stepTitle}
              className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] overflow-hidden flex flex-col justify-between"
            >
              <div
                className="h-24 p-4 flex flex-col justify-between border-b border-[#E5E5E5]"
                style={{
                  backgroundColor: displayHex,
                  color: getContrastTextColor(displayHex),
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold">{step.stepTitle}</span>
                  <span className="font-mono text-[11px]">{displayHex}</span>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] opacity-90">
                  <Droplets className="h-3 w-3" />
                  Agua sugerida: {waterMeta.label}
                </span>
              </div>

              <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <p className="text-xs text-[#525252] leading-relaxed">
                    {step.roleDescription}
                  </p>
                  {step.recipe ? (
                    <div className="flex flex-wrap gap-1.5">
                      {step.recipe.ingredients.map((ing) => (
                        <span
                          key={ing.pigmentId}
                          className="inline-flex items-center gap-1 rounded-md border border-[#E5E5E5] bg-[#F7F7F7] px-2 py-1 text-[11px]"
                        >
                          <span
                            className="h-2.5 w-2.5 rounded-xs border border-[#E5E5E5]"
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
                  ) : null}
                </div>

                {step.recipe ? (
                  <button
                    type="button"
                    onClick={async () => {
                      await saveRecipe({
                        title: `${step.stepTitle} (${baseHex})`,
                        category: "Sombras y Volumen",
                        targetHex: step.targetHex,
                        predictedHex: step.recipe!.predictedHex,
                        waterLevel: step.recommendedWater,
                        ingredients: step.recipe!.ingredients,
                        notes: step.roleDescription,
                      });
                      setSavedStepIdx(idx);
                    }}
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-[#F7F7F7] px-3 py-2 text-xs font-medium text-[#171717] hover:bg-[#F0F0F0] cursor-pointer"
                  >
                    {savedStepIdx === idx ? (
                      <>
                        <Check className="h-3.5 w-3.5" /> Guardada en Recetario
                      </>
                    ) : (
                      <>
                        <BookmarkPlus className="h-3.5 w-3.5" /> Guardar este
                        paso
                      </>
                    )}
                  </button>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
