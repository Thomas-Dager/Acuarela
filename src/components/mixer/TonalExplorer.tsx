"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  BookmarkPlus,
  Check,
  Sparkles,
  Trees,
  Sun,
  Mountain,
  Flower2,
} from "lucide-react";
import { useStudioStore } from "@/store/useStudioStore";
import {
  explorePaletteFamily,
  type TonalFamilyId,
  type TonalMixVariant,
} from "@/lib/color/colorAnalysis";
import { cn, getContrastTextColor, WATER_CONSISTENCY_META } from "@/lib/utils";

const FAMILY_OPTIONS: Array<{ id: TonalFamilyId; label: string }> = [
  { id: "verdes", label: "Verdes (Bosque)" },
  { id: "azules", label: "Azules (Cielos/Mar)" },
  { id: "calidos", label: "Amarillos / Naranjas" },
  { id: "rojos-rosas", label: "Rojos / Rosas" },
  { id: "violetas", label: "Violetas" },
  { id: "tierras", label: "Tierras / Troncos" },
  { id: "neutros", label: "Grises sin negro" },
];

const SCENE_SHORTCUTS: Array<{
  label: string;
  family: TonalFamilyId;
  icon: typeof Trees;
}> = [
  { label: "Bosque y follaje", family: "verdes", icon: Trees },
  { label: "Cielos y agua", family: "azules", icon: Mountain },
  { label: "Flores y pétalos", family: "rojos-rosas", icon: Flower2 },
  { label: "Luz y atardecer", family: "calidos", icon: Sun },
];

export function TonalExplorer({
  initialFamily,
}: {
  initialFamily?: TonalFamilyId | null;
}) {
  const palette = useStudioStore((s) => s.palette);
  const saveRecipe = useStudioStore((s) => s.saveRecipe);

  const activePigments = useMemo(
    () => palette.filter((p) => p.isActiveForMixing),
    [palette]
  );

  const [family, setFamily] = useState<TonalFamilyId>(
    initialFamily ?? "verdes"
  );
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (initialFamily) setFamily(initialFamily);
  }, [initialFamily]);

  const result = useMemo(
    () => explorePaletteFamily(activePigments, family),
    [activePigments, family]
  );

  const handleSaveVariant = async (variant: TonalMixVariant) => {
    await saveRecipe({
      title: `${result.familyTitle.split(" ")[0]} · ${variant.label}`,
      category: result.familyTitle.split(" ")[0],
      targetHex: variant.hex,
      predictedHex: variant.hex,
      waterLevel: variant.waterLevel,
      ingredients: variant.ingredients,
      notes: variant.usageTip,
    });
    setSavedIds((prev) => new Set(prev).add(variant.id));
  };

  if (activePigments.length === 0) {
    return (
      <div className="rounded-2xl border border-[#E5E5E5] bg-[#F7F7F7] p-8 text-center space-y-3">
        <AlertCircle className="h-6 w-6 text-[#525252] mx-auto" />
        <h2 className="text-base font-semibold text-[#171717]">
          Activá tus pigmentos para explorar tonalidades
        </h2>
        <p className="text-sm text-[#525252] max-w-md mx-auto">
          Calculamos todos los verdes, azules, tierras o grises que podés lograr
          con tu caja, separando los limpios de los muteados.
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

  const renderSection = (
    title: string,
    subtitle: string,
    items: TonalMixVariant[],
    badgeLabel: string
  ) => (
    <section className="space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-[#171717]">{title}</h3>
          <p className="text-xs text-[#525252]">{subtitle}</p>
        </div>
        <span className="rounded-full border border-[#E5E5E5] bg-[#F7F7F7] px-2.5 py-0.5 text-[11px] font-mono text-[#525252]">
          {items.length} tonos
        </span>
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl border border-[#E5E5E5] bg-[#F7F7F7] p-4 text-xs text-[#525252]">
          Con los pigmentos activos actuales no salen combinaciones en esta
          categoría. Probá activar algún pigmento adicional en Mi Paleta.
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const isSaved = savedIds.has(item.id);
            return (
              <article
                key={item.id}
                className="rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] overflow-hidden flex flex-col justify-between"
              >
                <div
                  className="h-20 p-3 flex flex-col justify-between border-b border-[#E5E5E5]"
                  style={{
                    backgroundColor: item.hex,
                    color: getContrastTextColor(item.hex),
                  }}
                >
                  <div className="flex items-center justify-between text-[10px] font-medium">
                    <span className="rounded-full bg-black/15 px-2 py-0.5 backdrop-blur-xs">
                      {badgeLabel}
                    </span>
                    <span className="font-mono opacity-90">{item.hex}</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px]">
                    <span>
                      {item.temperature === "warm"
                        ? "Tono cálido"
                        : item.temperature === "cool"
                          ? "Tono frío"
                          : "Neutro"}
                    </span>
                    <span>
                      Agua: {WATER_CONSISTENCY_META[item.waterLevel].label}
                    </span>
                  </div>
                </div>

                <div className="p-3.5 space-y-2.5 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap gap-1">
                      {item.ingredients.map((ing) => (
                        <span
                          key={ing.pigmentId}
                          className="inline-flex items-center gap-1 rounded border border-[#E5E5E5] bg-[#F7F7F7] px-1.5 py-0.5 text-[11px]"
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
                    <p className="text-[11px] text-[#525252] leading-relaxed">
                      {item.usageTip}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => void handleSaveVariant(item)}
                    className={cn(
                      "w-full inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                      isSaved
                        ? "border-[#E5E5E5] bg-[#F7F7F7] text-[#171717]"
                        : "border-[#E5E5E5] bg-[#FFFFFF] text-[#171717] hover:bg-[#F7F7F7]"
                    )}
                  >
                    {isSaved ? (
                      <>
                        <Check className="h-3.5 w-3.5" /> Guardada
                      </>
                    ) : (
                      <>
                        <BookmarkPlus className="h-3.5 w-3.5" /> Guardar receta
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );

  return (
    <div className="space-y-6">
      {/* Atajos por escena + Selector de familia */}
      <div className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-[#171717]">
            ¿Qué escena o gama querés explorar con tu caja?
          </p>
          <div className="flex flex-wrap gap-1.5">
            {SCENE_SHORTCUTS.map((sc) => {
              const Icon = sc.icon;
              return (
                <button
                  key={sc.label}
                  type="button"
                  onClick={() => setFamily(sc.family)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                    family === sc.family
                      ? "border-[#171717] bg-[#F0F0F0] text-[#171717]"
                      : "border-[#E5E5E5] bg-[#FFFFFF] text-[#525252] hover:bg-[#F7F7F7]"
                  )}
                >
                  <Icon className="h-3 w-3" />
                  {sc.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1 border-t border-[#E5E5E5]">
          {FAMILY_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setFamily(opt.id)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                family === opt.id
                  ? "border-[#171717] bg-[#171717] text-[#FFFFFF]"
                  : "border-[#E5E5E5] bg-[#FFFFFF] text-[#525252] hover:bg-[#F7F7F7]"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Consejo Anti-Pintura Plana para esta familia */}
      <div className="rounded-xl border border-[#171717] bg-[#F7F7F7] p-4 flex items-start gap-3">
        <Sparkles className="h-4 w-4 text-[#171717] shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[#171717]">
            {result.familyTitle} — Cómo evitar que quede plano
          </p>
          <p className="text-xs text-[#525252] leading-relaxed">
            {result.antiFlatAdvice}
          </p>
        </div>
      </div>

      {renderSection(
        "1. Tonos Limpios y Vibrantes (No se mutean entre sí)",
        "Mezclas de alta pureza para zonas iluminadas, primeros lavados y acentos de vida.",
        result.vibrantes,
        "Limpio"
      )}

      {renderSection(
        "2. Tonos Naturales y Orgánicos",
        "Equilibrados y creíbles: ideales para masas principales sin verse artificiales.",
        result.naturales,
        "Orgánico"
      )}

      {renderSection(
        "3. Tonos Muteados, Profundos y Sombras",
        "Colores quebrados y oscuros naturales para dar volumen, contraste y profundidad.",
        result.sombras,
        "Sombra / Profundo"
      )}
    </div>
  );
}
