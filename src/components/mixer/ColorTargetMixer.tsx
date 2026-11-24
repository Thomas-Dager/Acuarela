"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BookmarkPlus, Check, Droplets, AlertCircle, Layers } from "lucide-react";
import { useStudioStore } from "@/store/useStudioStore";
import { solveColorRecipes } from "@/lib/color/recipeSolver";
import { generateDilutionStrip } from "@/lib/color/kubelkaMunk";
import { cn, getContrastTextColor, WATER_CONSISTENCY_META } from "@/lib/utils";
import type { MixRecipeResult } from "@/types/studio";

const QUICK_COLOR_PRESETS = [
  { label: "Cielo despejado", hex: "#7CB9E8", category: "Cielos" },
  { label: "Verde hoja", hex: "#4E8F38", category: "Botánica" },
  { label: "Verde olivo", hex: "#6F7D3B", category: "Paisaje" },
  { label: "Piel cálida", hex: "#E5B494", category: "Retrato" },
  { label: "Terracota", hex: "#C2593F", category: "Objetos" },
  { label: "Sombra fría", hex: "#394867", category: "Sombras" },
  { label: "Atardecer dorado", hex: "#F0A243", category: "Cielos" },
  { label: "Mar turquesa", hex: "#2A9D8F", category: "Paisaje" },
  { label: "Lavanda suave", hex: "#9E8FB2", category: "Flores" },
  { label: "Tronco seco", hex: "#6E523D", category: "Paisaje" },
] as const;

export function ColorTargetMixer() {
  const palette = useStudioStore((s) => s.palette);
  const saveRecipe = useStudioStore((s) => s.saveRecipe);

  const activePigments = useMemo(
    () => palette.filter((p) => p.isActiveForMixing),
    [palette]
  );

  const [targetHex, setTargetHex] = useState("#4E8F38");
  const [hexInput, setHexInput] = useState("#4E8F38");
  const [selectedLabel, setSelectedLabel] = useState("Verde hoja");
  const [savedIndex, setSavedIndex] = useState<number | null>(null);

  const recipes = useMemo(
    () => solveColorRecipes(targetHex, activePigments, 3),
    [targetHex, activePigments]
  );

  const pigmentsById = useMemo(
    () => new Map(activePigments.map((p) => [p.id, p])),
    [activePigments]
  );

  const handleHexChange = (value: string) => {
    setHexInput(value);
    const normalized = value.startsWith("#") ? value : `#${value}`;
    if (/^#[0-9A-Fa-f]{6}$/.test(normalized)) {
      setTargetHex(normalized.toUpperCase());
      setSelectedLabel("Color personalizado");
      setSavedIndex(null);
    }
  };

  const handleSaveRecipe = async (recipe: MixRecipeResult, idx: number) => {
    const preset = QUICK_COLOR_PRESETS.find(
      (p) => p.hex.toUpperCase() === targetHex.toUpperCase()
    );
    await saveRecipe({
      title: preset ? preset.label : selectedLabel || `Mezcla ${targetHex}`,
      category: preset?.category ?? "Mezclador",
      targetHex,
      predictedHex: recipe.predictedHex,
      waterLevel: recipe.waterLevel,
      ingredients: recipe.ingredients,
      notes: recipe.mixingTip,
    });
    setSavedIndex(idx);
  };

  if (activePigments.length === 0) {
    return (
      <div className="rounded-2xl border border-[#E5E5E5] bg-[#F7F7F7] p-8 text-center space-y-3">
        <AlertCircle className="h-6 w-6 text-[#525252] mx-auto" />
        <h2 className="text-base font-semibold text-[#171717]">
          No tenés pigmentos activos para mezclar
        </h2>
        <p className="text-sm text-[#525252] max-w-md mx-auto">
          {palette.length === 0
            ? "Cargá tu caja de acuarelas (Winsor & Newton o Aquafine) para calcular mezclas reales."
            : "Tenés colores cargados pero están todos pausados en el modo Paleta Limitada."}
        </p>
        <Link
          href="/paleta"
          className="inline-flex items-center justify-center rounded-lg bg-[#171717] px-4 py-2.5 text-xs font-medium text-[#FFFFFF]"
        >
          Ir a Mi Paleta
        </Link>
      </div>
    );
  }

  const isLimited = activePigments.length < palette.length;

  return (
    <div className="space-y-6">
      {/* Indicador de Paleta Limitada */}
      <div className="rounded-xl border border-[#E5E5E5] bg-[#F7F7F7] px-4 py-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs text-[#525252]">
          <Layers className="h-4 w-4 text-[#171717]" />
          <span>
            Calculando solo con{" "}
            <strong className="text-[#171717]">
              {activePigments.length} pigmentos activos
            </strong>
            {isLimited ? " (Modo Paleta Limitada)" : ""}.
          </span>
        </div>
        <Link
          href="/paleta"
          className="text-xs font-medium text-[#171717] underline hover:no-underline"
        >
          Ajustar colores activos
        </Link>
      </div>

      {/* Selector de Color Objetivo */}
      <div className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <input
              type="color"
              value={targetHex}
              onChange={(e) => {
                const hex = e.target.value.toUpperCase();
                setTargetHex(hex);
                setHexInput(hex);
                setSelectedLabel("Color elegido");
                setSavedIndex(null);
              }}
              aria-label="Selector de color objetivo"
              className="h-14 w-16 rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] p-1 cursor-pointer shrink-0"
            />
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[#737373]">
                Color que querés lograr
              </p>
              <div className="mt-1 flex items-center gap-2">
                <input
                  type="text"
                  value={hexInput}
                  onChange={(e) => handleHexChange(e.target.value)}
                  className="w-28 rounded-lg border border-[#E5E5E5] bg-[#F7F7F7] px-2.5 py-1.5 font-mono text-sm text-[#171717]"
                  aria-label="Código hexadecimal"
                />
                <span className="text-xs text-[#525252]">{selectedLabel}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Presets para principiantes */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#525252]">
            Accesos rápidos frecuentes en acuarela:
          </p>
          <div className="flex flex-wrap gap-2">
            {QUICK_COLOR_PRESETS.map((preset) => {
              const active =
                preset.hex.toUpperCase() === targetHex.toUpperCase();
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setTargetHex(preset.hex);
                    setHexInput(preset.hex);
                    setSelectedLabel(preset.label);
                    setSavedIndex(null);
                  }}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition-colors cursor-pointer",
                    active
                      ? "border-[#171717] bg-[#171717] text-[#FFFFFF] font-medium"
                      : "border-[#E5E5E5] bg-[#FFFFFF] text-[#171717] hover:bg-[#F7F7F7]"
                  )}
                >
                  <span
                    className="h-3 w-3 rounded-full border border-[#E5E5E5]"
                    style={{ backgroundColor: preset.hex }}
                  />
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Top 3 Recetas */}
      <div className="space-y-4">
        <h2 className="text-sm font-semibold text-[#171717]">
          Mejores recetas posibles con tu paleta ({recipes.length})
        </h2>

        <div className="grid gap-4">
          {recipes.map((recipe, idx) => {
            const waterMeta = WATER_CONSISTENCY_META[recipe.waterLevel];
            const mixEntries = recipe.ingredients
              .map((ing) => {
                const pig = pigmentsById.get(ing.pigmentId);
                return pig ? { pigment: pig, weight: ing.percentage } : null;
              })
              .filter(
                (v): v is NonNullable<typeof v> => v !== null
              );
            const dilutionStrip = generateDilutionStrip(mixEntries);

            return (
              <article
                key={`${recipe.predictedHex}-${idx}`}
                className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-5 space-y-4"
              >
                {/* Comparación Objetivo vs Mezcla */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-14 w-32 rounded-xl overflow-hidden border border-[#E5E5E5] shrink-0">
                      <div
                        className="flex-1 p-1.5 flex items-end"
                        style={{
                          backgroundColor: targetHex,
                          color: getContrastTextColor(targetHex),
                        }}
                      >
                        <span className="text-[10px] font-medium">
                          Objetivo
                        </span>
                      </div>
                      <div
                        className="flex-1 p-1.5 flex items-end border-l border-[#E5E5E5]/30"
                        style={{
                          backgroundColor: recipe.predictedHex,
                          color: getContrastTextColor(recipe.predictedHex),
                        }}
                      >
                        <span className="text-[10px] font-medium">
                          Mezcla
                        </span>
                      </div>
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-semibold text-[#171717]">
                          Opción {idx + 1}
                        </span>
                        <span className="inline-flex items-center rounded-full border border-[#E5E5E5] bg-[#F7F7F7] px-2.5 py-0.5 text-[11px] font-medium text-[#171717]">
                          {recipe.accuracyLabel} (ΔE {recipe.deltaE})
                        </span>
                      </div>
                      <div className="mt-1 flex items-center gap-1.5 text-xs text-[#525252]">
                        <Droplets className="h-3.5 w-3.5 text-[#171717]" />
                        <span>
                          Consistencia{" "}
                          <strong className="text-[#171717]">
                            {waterMeta.label}
                          </strong>{" "}
                          · {waterMeta.shortDesc}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => void handleSaveRecipe(recipe, idx)}
                    className={cn(
                      "inline-flex items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors shrink-0 cursor-pointer",
                      savedIndex === idx
                        ? "border border-[#E5E5E5] bg-[#F7F7F7] text-[#171717]"
                        : "bg-[#171717] text-[#FFFFFF] hover:bg-[#2E2E2E]"
                    )}
                  >
                    {savedIndex === idx ? (
                      <>
                        <Check className="h-3.5 w-3.5" /> Guardada
                      </>
                    ) : (
                      <>
                        <BookmarkPlus className="h-3.5 w-3.5" /> Guardar en
                        Recetario
                      </>
                    )}
                  </button>
                </div>

                {/* Ingredientes y barra de proporciones */}
                <div className="space-y-2">
                  <div className="h-3 w-full rounded-full overflow-hidden flex border border-[#E5E5E5]">
                    {recipe.ingredients.map((ing) => (
                      <div
                        key={ing.pigmentId}
                        style={{
                          width: `${ing.percentage}%`,
                          backgroundColor: ing.hex,
                        }}
                        title={`${ing.spanishName}: ${ing.percentage}%`}
                      />
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {recipe.ingredients.map((ing) => (
                      <div
                        key={ing.pigmentId}
                        className="inline-flex items-center gap-2 rounded-lg border border-[#E5E5E5] bg-[#F7F7F7] px-2.5 py-1.5 text-xs"
                      >
                        <span
                          className="h-3 w-3 rounded-sm border border-[#E5E5E5]"
                          style={{ backgroundColor: ing.hex }}
                        />
                        <span className="font-medium text-[#171717]">
                          {ing.spanishName}
                        </span>
                        <span className="font-mono text-[#525252]">
                          {ing.percentage}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tira de diluciones en agua */}
                <div className="space-y-1.5">
                  <p className="text-[11px] font-medium text-[#737373]">
                    Cómo varía esta misma mezcla según el agua en tu pincel:
                  </p>
                  <div className="grid grid-cols-5 gap-1.5">
                    {dilutionStrip.map((step) => (
                      <div
                        key={step.level}
                        className={cn(
                          "rounded-lg border p-2 text-center",
                          step.level === recipe.waterLevel
                            ? "border-[#171717] ring-1 ring-[#171717]"
                            : "border-[#E5E5E5]"
                        )}
                        style={{
                          backgroundColor: step.hex,
                          color: getContrastTextColor(step.hex),
                        }}
                      >
                        <span className="block text-[10px] font-semibold">
                          {step.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Consejo práctico */}
                <p className="rounded-lg border border-[#E5E5E5] bg-[#F7F7F7] px-3 py-2.5 text-xs text-[#525252] leading-relaxed">
                  {recipe.mixingTip}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
