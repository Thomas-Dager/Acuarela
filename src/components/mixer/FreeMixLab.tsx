"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  BookmarkPlus,
  Check,
  Droplets,
  Layers,
  Plus,
  Trash2,
} from "lucide-react";
import { useStudioStore } from "@/store/useStudioStore";
import {
  generateDilutionStrip,
  mixPigments,
  waterRatioToConsistency,
} from "@/lib/color/kubelkaMunk";
import {
  analyzePairMixing,
  getColorMetrics,
  simulateGlaze,
} from "@/lib/color/colorAnalysis";
import { cn, getContrastTextColor, WATER_CONSISTENCY_META } from "@/lib/utils";
import type { MixIngredient } from "@/types/studio";

interface SlotItem {
  pigmentId: string;
  parts: number;
}

export function FreeMixLab() {
  const palette = useStudioStore((s) => s.palette);
  const saveRecipe = useStudioStore((s) => s.saveRecipe);

  const activePigments = useMemo(
    () => palette.filter((p) => p.isActiveForMixing),
    [palette]
  );

  const pigmentsById = useMemo(
    () => new Map(activePigments.map((p) => [p.id, p])),
    [activePigments]
  );

  const [slots, setSlots] = useState<SlotItem[]>([]);
  const [waterRatio, setWaterRatio] = useState<number>(0.42);
  const [mode, setMode] = useState<"wet" | "glaze">("wet");
  const [bottomWater, setBottomWater] = useState<number>(0.65);
  const [topWater, setTopWater] = useState<number>(0.45);
  const [savedNow, setSavedNow] = useState(false);

  // Inicializar con 2 pigmentos si hay disponibles
  useEffect(() => {
    if (activePigments.length === 0) {
      setSlots([]);
      return;
    }
    setSlots((prev) => {
      const valid = prev.filter((s) => pigmentsById.has(s.pigmentId));
      if (valid.length > 0) return valid;
      if (activePigments.length >= 2) {
        return [
          { pigmentId: activePigments[0].id, parts: 5 },
          { pigmentId: activePigments[1].id, parts: 5 },
        ];
      }
      return [{ pigmentId: activePigments[0].id, parts: 5 }];
    });
  }, [activePigments, pigmentsById]);

  const resolvedSlots = useMemo(
    () =>
      slots
        .map((s) => {
          const p = pigmentsById.get(s.pigmentId);
          return p ? { ...s, pigment: p } : null;
        })
        .filter((v): v is NonNullable<typeof v> => v !== null),
    [slots, pigmentsById]
  );

  const totalParts = useMemo(
    () => resolvedSlots.reduce((acc, s) => acc + s.parts, 0),
    [resolvedSlots]
  );

  const mixedHex = useMemo(() => {
    if (resolvedSlots.length === 0 || totalParts === 0) return "#FAFAFA";
    return mixPigments(
      resolvedSlots.map((s) => ({ pigment: s.pigment, weight: s.parts })),
      waterRatio
    );
  }, [resolvedSlots, totalParts, waterRatio]);

  const metrics = useMemo(() => getColorMetrics(mixedHex), [mixedHex]);
  const waterLevel = waterRatioToConsistency(waterRatio);
  const waterMeta = WATER_CONSISTENCY_META[waterLevel];

  const dilutionStrip = useMemo(() => {
    if (resolvedSlots.length === 0 || totalParts === 0) return [];
    return generateDilutionStrip(
      resolvedSlots.map((s) => ({ pigment: s.pigment, weight: s.parts }))
    );
  }, [resolvedSlots, totalParts]);

  // Diagnóstico de limpieza cuando hay 2 pigmentos activos en el pocillo
  const pairInsight = useMemo(() => {
    if (resolvedSlots.length !== 2) return null;
    return analyzePairMixing(
      resolvedSlots[0].pigment,
      resolvedSlots[1].pigment,
      waterRatio
    );
  }, [resolvedSlots, waterRatio]);

  // Simulador de veladura entre slot 0 (base seca) y slot 1 (capa superior)
  const glazeResult = useMemo(() => {
    if (resolvedSlots.length < 2) return null;
    return simulateGlaze(
      resolvedSlots[0].pigment,
      bottomWater,
      resolvedSlots[1].pigment,
      topWater
    );
  }, [resolvedSlots, bottomWater, topWater]);

  if (activePigments.length === 0) {
    return (
      <div className="rounded-2xl border border-[#E5E5E5] bg-[#F7F7F7] p-8 text-center space-y-3">
        <AlertCircle className="h-6 w-6 text-[#525252] mx-auto" />
        <h2 className="text-base font-semibold text-[#171717]">
          Activá colores en Mi Paleta para usar el Pocillo Libre
        </h2>
        <p className="text-sm text-[#525252] max-w-md mx-auto">
          Necesitás al menos 1 pigmento activo para probar mezclas y veladuras.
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

  const handleAddSlot = () => {
    if (slots.length >= 3) return;
    const used = new Set(slots.map((s) => s.pigmentId));
    const next = activePigments.find((p) => !used.has(p.id)) ?? activePigments[0];
    setSlots((prev) => [...prev, { pigmentId: next.id, parts: 3 }]);
    setSavedNow(false);
  };

  const handleSave = async () => {
    if (resolvedSlots.length === 0 || totalParts === 0) return;
    const ingredients: MixIngredient[] = resolvedSlots
      .filter((s) => s.parts > 0)
      .map((s) => ({
        pigmentId: s.pigment.id,
        name: s.pigment.name,
        spanishName: s.pigment.spanishName,
        hex: s.pigment.masstoneHex,
        percentage: Math.round((s.parts / totalParts) * 100),
      }));

    if (ingredients.length === 0) return;
    await saveRecipe({
      title: `Pocillo: ${ingredients.map((i) => i.spanishName).join(" + ")}`,
      category: "Pocillo Libre",
      targetHex: mixedHex,
      predictedHex: mixedHex,
      waterLevel,
      ingredients,
      notes:
        pairInsight?.explanation ||
        `Mezcla libre a consistencia ${waterMeta.label}.`,
    });
    setSavedNow(true);
  };

  return (
    <div className="space-y-5">
      {/* Selector Mezcla Húmeda vs Veladura */}
      <div className="rounded-xl border border-[#E5E5E5] bg-[#F7F7F7] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#171717]">
            Laboratorio de Pocillo Libre
          </p>
          <p className="text-xs text-[#525252]">
            Elegí de 1 a 3 pigmentos de tu caja, probá gotas de agua y verificá
            si se mantienen limpios o se mutean.
          </p>
        </div>
        <div className="inline-flex rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] p-0.5 self-start sm:self-center">
          <button
            type="button"
            onClick={() => setMode("wet")}
            className={cn(
              "px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer",
              mode === "wet"
                ? "bg-[#171717] text-[#FFFFFF]"
                : "text-[#525252]"
            )}
          >
            Mezcla en pocillo
          </button>
          <button
            type="button"
            onClick={() => setMode("glaze")}
            className={cn(
              "px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer",
              mode === "glaze"
                ? "bg-[#171717] text-[#FFFFFF]"
                : "text-[#525252]"
            )}
          >
            Veladura (Capa 1 + Capa 2)
          </button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-12 items-start">
        {/* Panel izquierdo: Controles de pigmentos y agua */}
        <div className="lg:col-span-6 rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#171717]">
              Pigmentos en el pocillo ({resolvedSlots.length}/3)
            </h2>
            {slots.length < 3 && activePigments.length > slots.length ? (
              <button
                type="button"
                onClick={handleAddSlot}
                className="inline-flex items-center gap-1 rounded-lg border border-[#E5E5E5] bg-[#F7F7F7] px-2.5 py-1.5 text-xs font-medium text-[#171717] hover:bg-[#F0F0F0] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                Sumar pigmento
              </button>
            ) : null}
          </div>

          <div className="space-y-3">
            {resolvedSlots.map((slot, idx) => {
              const pct =
                totalParts > 0
                  ? Math.round((slot.parts / totalParts) * 100)
                  : 0;
              return (
                <div
                  key={`${slot.pigmentId}-${idx}`}
                  className="rounded-xl border border-[#E5E5E5] bg-[#F7F7F7]/60 p-3.5 space-y-2.5"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="h-5 w-5 rounded border border-[#E5E5E5] shrink-0"
                      style={{ backgroundColor: slot.pigment.masstoneHex }}
                    />
                    <select
                      value={slot.pigmentId}
                      onChange={(e) => {
                        const nextId = e.target.value;
                        setSlots((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, pigmentId: nextId } : item
                          )
                        );
                        setSavedNow(false);
                      }}
                      className="flex-1 rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] px-2.5 py-1.5 text-xs font-medium text-[#171717]"
                    >
                      {activePigments.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.spanishName} ({p.brand} {p.line})
                        </option>
                      ))}
                    </select>
                    {resolvedSlots.length > 1 ? (
                      <button
                        type="button"
                        onClick={() => {
                          setSlots((prev) => prev.filter((_, i) => i !== idx));
                          setSavedNow(false);
                        }}
                        className="p-1.5 rounded-lg text-[#737373] hover:text-[#171717] cursor-pointer"
                        aria-label="Quitar pigmento del pocillo"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    ) : null}
                  </div>

                  {mode === "wet" ? (
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] text-[#525252] w-20 shrink-0">
                        {slot.parts} {slot.parts === 1 ? "gota" : "gotas"} ({pct}%)
                      </span>
                      <input
                        type="range"
                        min={1}
                        max={10}
                        value={slot.parts}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setSlots((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, parts: val } : item
                            )
                          );
                          setSavedNow(false);
                        }}
                        className="flex-1 accent-[#171717] cursor-pointer"
                      />
                    </div>
                  ) : idx === 0 ? (
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] text-[#525252] w-28 shrink-0">
                        Capa 1 (Base seca):{" "}
                        {WATER_CONSISTENCY_META[waterRatioToConsistency(bottomWater)].label}
                      </span>
                      <input
                        type="range"
                        min={0.1}
                        max={0.85}
                        step={0.05}
                        value={bottomWater}
                        onChange={(e) => setBottomWater(Number(e.target.value))}
                        className="flex-1 accent-[#171717] cursor-pointer"
                      />
                    </div>
                  ) : idx === 1 ? (
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] text-[#525252] w-28 shrink-0">
                        Capa 2 (Encima):{" "}
                        {WATER_CONSISTENCY_META[waterRatioToConsistency(topWater)].label}
                      </span>
                      <input
                        type="range"
                        min={0.1}
                        max={0.85}
                        step={0.05}
                        value={topWater}
                        onChange={(e) => setTopWater(Number(e.target.value))}
                        className="flex-1 accent-[#171717] cursor-pointer"
                      />
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          {mode === "wet" ? (
            <div className="rounded-xl border border-[#E5E5E5] bg-[#F7F7F7] p-4 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#171717]">
                  <Droplets className="h-3.5 w-3.5" />
                  Agua en el pocillo: {waterMeta.label}
                </span>
                <span className="text-[11px] text-[#525252]">
                  {waterMeta.ratioText}
                </span>
              </div>
              <input
                type="range"
                min={0.05}
                max={0.88}
                step={0.02}
                value={waterRatio}
                onChange={(e) => {
                  setWaterRatio(Number(e.target.value));
                  setSavedNow(false);
                }}
                className="w-full accent-[#171717] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-[#737373]">
                <span>Mantequilla (espeso)</span>
                <span>Leche</span>
                <span>Té (aguado)</span>
              </div>
            </div>
          ) : null}
        </div>

        {/* Panel derecho: Resultado en vivo */}
        <div className="lg:col-span-6 rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-5 space-y-4">
          {mode === "wet" ? (
            <>
              <div
                className="h-32 rounded-xl border border-[#E5E5E5] p-4 flex flex-col justify-between"
                style={{
                  backgroundColor: mixedHex,
                  color: getContrastTextColor(mixedHex),
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider opacity-90">
                    Resultado en papel blanco
                  </span>
                  <span className="font-mono text-xs opacity-90">{mixedHex}</span>
                </div>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="rounded-full bg-black/15 px-2.5 py-0.5 backdrop-blur-xs">
                    {metrics.vibrancy === "vibrante"
                      ? "Limpio / Vibrante"
                      : metrics.vibrancy === "natural"
                        ? "Natural / Orgánico"
                        : "Muteado / Sombra"}
                  </span>
                  <span className="rounded-full bg-black/15 px-2.5 py-0.5 backdrop-blur-xs">
                    {metrics.temperature === "warm"
                      ? "Cálido"
                      : metrics.temperature === "cool"
                        ? "Frío"
                        : "Neutro"}
                  </span>
                  <span className="rounded-full bg-black/15 px-2.5 py-0.5 backdrop-blur-xs">
                    Valor {metrics.valueCategory}
                  </span>
                </div>
              </div>

              {pairInsight ? (
                <div className="rounded-xl border border-[#E5E5E5] bg-[#F7F7F7] p-3.5 space-y-1">
                  <p className="text-xs font-semibold text-[#171717]">
                    {pairInsight.verdictTitle}
                  </p>
                  <p className="text-xs text-[#525252] leading-relaxed">
                    {pairInsight.explanation}
                  </p>
                  <p className="text-[11px] font-medium text-[#171717] pt-0.5">
                    Uso ideal: {pairInsight.recommendedUse}
                  </p>
                </div>
              ) : null}

              {/* Tira de diluciones */}
              {dilutionStrip.length > 0 ? (
                <div className="space-y-1.5">
                  <p className="text-[11px] font-medium text-[#737373]">
                    Cómo responde esta mezcla desde Mantequilla hasta Té:
                  </p>
                  <div className="grid grid-cols-5 gap-1.5">
                    {dilutionStrip.map((step) => (
                      <div
                        key={step.level}
                        className="rounded-lg border border-[#E5E5E5] p-2 text-center"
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
              ) : null}

              <button
                type="button"
                onClick={() => void handleSave()}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#171717] px-4 py-2.5 text-xs font-medium text-[#FFFFFF] hover:bg-[#2E2E2E] cursor-pointer"
              >
                {savedNow ? (
                  <>
                    <Check className="h-4 w-4" /> Guardada en Recetario
                  </>
                ) : (
                  <>
                    <BookmarkPlus className="h-4 w-4" /> Guardar mezcla en
                    Recetario
                  </>
                )}
              </button>
            </>
          ) : glazeResult ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#171717]">
                <Layers className="h-4 w-4" />
                <span>
                  Veladura: {resolvedSlots[1].pigment.spanishName} sobre{" "}
                  {resolvedSlots[0].pigment.spanishName} seco
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div
                  className="h-24 rounded-xl border border-[#E5E5E5] p-3 flex flex-col justify-between"
                  style={{
                    backgroundColor: glazeResult.glazeHex,
                    color: getContrastTextColor(glazeResult.glazeHex),
                  }}
                >
                  <span className="text-[11px] font-semibold">
                    En Veladura (capas secas)
                  </span>
                  <span className="font-mono text-[11px]">
                    {glazeResult.glazeHex}
                  </span>
                </div>
                <div
                  className="h-24 rounded-xl border border-[#E5E5E5] p-3 flex flex-col justify-between"
                  style={{
                    backgroundColor: glazeResult.wetMixHex,
                    color: getContrastTextColor(glazeResult.wetMixHex),
                  }}
                >
                  <span className="text-[11px] font-semibold">
                    Mezclados en pocillo
                  </span>
                  <span className="font-mono text-[11px]">
                    {glazeResult.wetMixHex}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-lg border border-[#E5E5E5] p-2.5 flex items-center gap-2">
                  <span
                    className="h-6 w-6 rounded border border-[#E5E5E5] shrink-0"
                    style={{ backgroundColor: glazeResult.bottomHex }}
                  />
                  <span className="truncate">
                    Capa 1: {resolvedSlots[0].pigment.spanishName}
                  </span>
                </div>
                <div className="rounded-lg border border-[#E5E5E5] p-2.5 flex items-center gap-2">
                  <span
                    className="h-6 w-6 rounded border border-[#E5E5E5] shrink-0"
                    style={{ backgroundColor: glazeResult.topHex }}
                  />
                  <span className="truncate">
                    Capa 2: {resolvedSlots[1].pigment.spanishName}
                  </span>
                </div>
              </div>

              {glazeResult.opacityWarning ? (
                <div className="rounded-xl border border-[#171717] bg-[#F7F7F7] p-3 text-xs text-[#171717] leading-relaxed">
                  <strong>Atención opacidad:</strong>{" "}
                  {glazeResult.opacityWarning}
                </div>
              ) : null}

              <p className="rounded-xl border border-[#E5E5E5] bg-[#F7F7F7] p-3 text-xs text-[#525252] leading-relaxed">
                {glazeResult.explanation}
              </p>
            </div>
          ) : (
            <div className="rounded-xl border border-[#E5E5E5] bg-[#F7F7F7] p-6 text-center text-xs text-[#525252]">
              Sumá un segundo pigmento en el panel izquierdo para comparar una
              veladura (Capa 2 sobre Capa 1 seca) frente a la mezcla húmeda.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
