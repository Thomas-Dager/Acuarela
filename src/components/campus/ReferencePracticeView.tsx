"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Pipette,
  Droplets,
  AlertCircle,
  Save,
} from "lucide-react";
import type { PracticeReference } from "@/types/studio";
import { useStudioStore } from "@/store/useStudioStore";
import { solveColorRecipes } from "@/lib/color/recipeSolver";
import { cn, getContrastTextColor, WATER_CONSISTENCY_META } from "@/lib/utils";

export function ReferencePracticeView({
  reference,
}: {
  reference: PracticeReference;
}) {
  const router = useRouter();
  const palette = useStudioStore((s) => s.palette);
  const progress = useStudioStore((s) => s.progress);
  const upsertProgress = useStudioStore((s) => s.upsertProgress);
  const setEyedropperImageUrl = useStudioStore((s) => s.setEyedropperImageUrl);

  const activePigments = useMemo(
    () => palette.filter((p) => p.isActiveForMixing),
    [palette]
  );

  const savedEntry = progress.find(
    (p) => p.itemType === "reference" && p.itemSlug === reference.slug
  );

  const [completed, setCompleted] = useState(false);
  const [notes, setNotes] = useState("");
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    if (savedEntry) {
      setCompleted(savedEntry.completed);
      setNotes(savedEntry.notes);
    }
  }, [savedEntry]);

  // Calcular en vivo la receta de cada color clave usando los pigmentos activos del usuario
  const adaptedColorRecipes = useMemo(() => {
    return reference.keyColors.map((target) => {
      const top = solveColorRecipes(target.hex, activePigments, 1)[0] ?? null;
      return { target, recipe: top };
    });
  }, [reference.keyColors, activePigments]);

  const handleOpenEyedropper = () => {
    setEyedropperImageUrl(reference.imagePath);
    router.push(
      `/mezclador?tab=eyedropper&image=${encodeURIComponent(reference.imagePath)}`
    );
  };

  const handleToggleCompleted = async () => {
    const next = !completed;
    setCompleted(next);
    await upsertProgress({
      itemType: "reference",
      itemSlug: reference.slug,
      completed: next,
      notes,
    });
  };

  const handleSaveNotes = async () => {
    await upsertProgress({
      itemType: "reference",
      itemSlug: reference.slug,
      completed,
      notes,
    });
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  return (
    <div className="space-y-6">
      <Link
        href="/campus"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#525252] hover:text-[#171717]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Volver al Campus
      </Link>

      <header className="pb-6 border-b border-[#E5E5E5] flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <span className="inline-flex items-center rounded-full border border-[#E5E5E5] bg-[#F7F7F7] px-2.5 py-0.5 text-[11px] font-medium text-[#525252]">
            {reference.levelLabel} · {reference.category}
          </span>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#171717]">
            {reference.title}
          </h1>
          <p className="text-sm text-[#525252] max-w-2xl">
            {reference.summary}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          <button
            type="button"
            onClick={handleOpenEyedropper}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-2.5 text-xs font-medium text-[#171717] hover:bg-[#F7F7F7] cursor-pointer"
          >
            <Pipette className="h-4 w-4" />
            Abrir en Cuentagotas
          </button>

          <button
            type="button"
            onClick={() => void handleToggleCompleted()}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-xs font-medium transition-colors cursor-pointer",
              completed
                ? "border border-[#171717] bg-[#171717] text-[#FFFFFF]"
                : "border border-[#E5E5E5] bg-[#F7F7F7] text-[#171717] hover:bg-[#F0F0F0]"
            )}
          >
            <CheckCircle2 className="h-4 w-4" />
            {completed ? "Práctica completada" : "Marcar como completada"}
          </button>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Imagen de referencia + Foco */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-[#E5E5E5] bg-[#FAFAFA] overflow-hidden">
            <img
              src={reference.imagePath}
              alt={reference.title}
              className="w-full h-auto block"
            />
          </div>

          <div className="rounded-xl border border-[#E5E5E5] bg-[#F7F7F7] p-4 space-y-1.5">
            <p className="text-xs font-semibold text-[#171717]">
              Foco clave de esta práctica
            </p>
            <p className="text-xs text-[#525252] leading-relaxed">
              {reference.beginnerFocus}
            </p>
          </div>

          {/* Notas personales */}
          <div className="rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] p-4 space-y-3">
            <h2 className="text-xs font-semibold text-[#171717]">
              Nota personal de tu pintura
            </h2>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ej: me faltó esperar que secara la capa 1 antes de sombrear..."
              className="w-full rounded-lg border border-[#E5E5E5] bg-[#F7F7F7] p-2.5 text-xs text-[#171717] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#171717]"
            />
            <button
              type="button"
              onClick={() => void handleSaveNotes()}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-[#F7F7F7] px-3 py-2 text-xs font-medium text-[#171717] hover:bg-[#F0F0F0] cursor-pointer"
            >
              <Save className="h-3.5 w-3.5" />
              {savedToast ? "Nota guardada" : "Guardar nota"}
            </button>
          </div>
        </div>

        {/* Paleta Adaptada + Capas */}
        <div className="lg:col-span-7 space-y-6">
          {/* Paleta adaptada a los pigmentos activos del usuario */}
          <section className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-5 space-y-4">
            <div>
              <h2 className="text-base font-semibold text-[#171717]">
                Paleta adaptada a tus pigmentos activos
              </h2>
              <p className="text-xs text-[#525252] mt-0.5">
                Calculado en tiempo real usando únicamente los{" "}
                <strong>{activePigments.length} colores</strong> que tenés
                activos en Mi Paleta.
              </p>
            </div>

            {activePigments.length === 0 ? (
              <div className="rounded-xl border border-[#E5E5E5] bg-[#F7F7F7] p-4 text-center space-y-2">
                <AlertCircle className="h-5 w-5 text-[#525252] mx-auto" />
                <p className="text-xs text-[#525252]">
                  Cargá o activá tus pigmentos en Mi Paleta para ver exactamente
                  cómo mezclar los colores de esta referencia.
                </p>
                <Link
                  href="/paleta"
                  className="inline-block text-xs font-semibold text-[#171717] underline"
                >
                  Ir a Mi Paleta
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {adaptedColorRecipes.map(({ target, recipe }) => (
                  <div
                    key={target.label}
                    className="rounded-xl border border-[#E5E5E5] bg-[#F7F7F7]/60 p-3.5 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-20 rounded-lg overflow-hidden border border-[#E5E5E5] shrink-0">
                          <span
                            className="flex-1 flex items-end p-1 text-[9px] font-medium"
                            style={{
                              backgroundColor: target.hex,
                              color: getContrastTextColor(target.hex),
                            }}
                          >
                            Ref
                          </span>
                          <span
                            className="flex-1 flex items-end p-1 text-[9px] font-medium border-l border-[#E5E5E5]/30"
                            style={{
                              backgroundColor:
                                recipe?.predictedHex ?? target.hex,
                              color: getContrastTextColor(
                                recipe?.predictedHex ?? target.hex
                              ),
                            }}
                          >
                            Tuyo
                          </span>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-[#171717]">
                            {target.label}
                          </p>
                          <p className="text-[11px] text-[#525252]">
                            {target.usage}
                          </p>
                        </div>
                      </div>

                      {recipe ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#E5E5E5] bg-[#FFFFFF] px-2.5 py-0.5 text-[11px] font-medium text-[#171717] shrink-0">
                          <Droplets className="h-3 w-3" />
                          {WATER_CONSISTENCY_META[recipe.waterLevel].label}
                        </span>
                      ) : null}
                    </div>

                    {recipe ? (
                      <div className="flex flex-wrap gap-1.5">
                        {recipe.ingredients.map((ing) => (
                          <span
                            key={ing.pigmentId}
                            className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E5E5] bg-[#FFFFFF] px-2 py-1 text-[11px]"
                          >
                            <span
                              className="h-2.5 w-2.5 rounded-sm border border-[#E5E5E5]"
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
                        {recipe.accuracyLabel === "Limitada por paleta" ? (
                          <span className="text-[11px] text-[#525252] self-center ml-1">
                            (Aproximación más cercana con tus colores activos)
                          </span>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Desglose paso a paso por capas */}
          <section className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-5 space-y-4">
            <h2 className="text-base font-semibold text-[#171717]">
              Desglose por capas (de claro a oscuro)
            </h2>
            <div className="space-y-3">
              {reference.layers.map((layer) => {
                const waterMeta = WATER_CONSISTENCY_META[layer.waterLevel];
                return (
                  <div
                    key={layer.stepNumber}
                    className="rounded-xl border border-[#E5E5E5] p-4 flex gap-3.5"
                  >
                    <span className="h-7 w-7 rounded-full bg-[#171717] text-[#FFFFFF] text-xs font-semibold flex items-center justify-center shrink-0">
                      {layer.stepNumber}
                    </span>
                    <div className="space-y-1.5 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-[#171717]">
                          {layer.phase}: {layer.title}
                        </p>
                        <div className="flex gap-1.5">
                          <span className="inline-flex items-center rounded-full border border-[#E5E5E5] bg-[#F7F7F7] px-2 py-0.5 text-[10px] font-medium text-[#171717]">
                            Agua: {waterMeta.label}
                          </span>
                          <span className="inline-flex items-center rounded-full border border-[#E5E5E5] bg-[#FFFFFF] px-2 py-0.5 text-[10px] text-[#525252]">
                            Papel: {layer.paperState}
                          </span>
                        </div>
                      </div>
                      <p className="text-xs text-[#525252] leading-relaxed">
                        {layer.instruction}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
