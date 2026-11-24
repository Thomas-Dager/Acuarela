"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BookmarkPlus, Check, AlertCircle } from "lucide-react";
import { useStudioStore } from "@/store/useStudioStore";
import {
  buildMixingChart,
  type ChartRatioMode,
  type MixingChartCell,
} from "@/lib/color/mixingChart";
import { generateDilutionStrip } from "@/lib/color/kubelkaMunk";
import { cn, getContrastTextColor, WATER_CONSISTENCY_META } from "@/lib/utils";
import type { WaterConsistency } from "@/types/studio";

export function MixingChart() {
  const palette = useStudioStore((s) => s.palette);
  const saveRecipe = useStudioStore((s) => s.saveRecipe);

  const activePigments = useMemo(
    () => palette.filter((p) => p.isActiveForMixing),
    [palette]
  );

  const [ratioMode, setRatioMode] = useState<ChartRatioMode>("50/50");
  const [waterLevel, setWaterLevel] = useState<WaterConsistency>("milk");
  const [selectedCell, setSelectedCell] = useState<MixingChartCell | null>(
    null
  );
  const [savedNow, setSavedNow] = useState(false);

  const matrix = useMemo(
    () => buildMixingChart(activePigments, ratioMode, waterLevel),
    [activePigments, ratioMode, waterLevel]
  );

  if (activePigments.length === 0) {
    return (
      <div className="rounded-2xl border border-[#E5E5E5] bg-[#F7F7F7] p-8 text-center space-y-3">
        <AlertCircle className="h-6 w-6 text-[#525252] mx-auto" />
        <h2 className="text-base font-semibold text-[#171717]">
          Activá colores para generar tu Carta de Mezclas
        </h2>
        <p className="text-sm text-[#525252] max-w-md mx-auto">
          La Carta de Mezclas cruza todos tus pigmentos activos entre sí para que
          descubras qué verdes, grises y marrones produce tu caja.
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

  const handleSaveSelected = async () => {
    if (!selectedCell) return;
    const title = selectedCell.isDiagonal
      ? `${selectedCell.rowPigment.spanishName} puro`
      : `${selectedCell.rowPigment.spanishName} + ${selectedCell.colPigment.spanishName}`;

    await saveRecipe({
      title,
      category: "Carta de Mezclas",
      targetHex: selectedCell.hex,
      predictedHex: selectedCell.hex,
      waterLevel: selectedCell.waterLevel,
      ingredients: selectedCell.ingredients,
      notes: `Cruce generado desde la Carta de Mezclas (${ratioMode}, consistencia ${WATER_CONSISTENCY_META[selectedCell.waterLevel].label}).`,
    });
    setSavedNow(true);
  };

  return (
    <div className="space-y-5">
      {/* Controles */}
      <div className="rounded-xl border border-[#E5E5E5] bg-[#F7F7F7] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <p className="text-sm font-semibold text-[#171717]">
            Matriz {activePigments.length} × {activePigments.length}
          </p>
          <p className="text-xs text-[#525252]">
            Tocá cualquier cruce para ver sus 5 diluciones de agua y guardarlo.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <div className="inline-flex rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] p-0.5">
            {(["50/50", "75/25"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setRatioMode(mode)}
                className={cn(
                  "px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer",
                  ratioMode === mode
                    ? "bg-[#171717] text-[#FFFFFF]"
                    : "text-[#525252]"
                )}
              >
                {mode}
              </button>
            ))}
          </div>

          <div className="inline-flex rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] p-0.5">
            {(
              [
                { id: "milk", label: "Leche" },
                { id: "tea", label: "Té" },
              ] as const
            ).map((wl) => (
              <button
                key={wl.id}
                type="button"
                onClick={() => setWaterLevel(wl.id)}
                className={cn(
                  "px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer",
                  waterLevel === wl.id
                    ? "bg-[#171717] text-[#FFFFFF]"
                    : "text-[#525252]"
                )}
              >
                {wl.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grilla */}
      <div className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] overflow-x-auto">
        <table className="border-collapse text-left min-w-max">
          <thead>
            <tr>
              <th className="sticky left-0 z-20 bg-[#FFFFFF] border-b border-r border-[#E5E5E5] p-2.5 text-[11px] font-medium text-[#737373] min-w-[130px]">
                Pigmento
              </th>
              {activePigments.map((col) => (
                <th
                  key={col.id}
                  className="border-b border-[#E5E5E5] p-2 text-center min-w-[68px] max-w-[84px]"
                >
                  <div className="flex flex-col items-center gap-1">
                    <span
                      className="h-3.5 w-8 rounded-sm border border-[#E5E5E5]"
                      style={{ backgroundColor: col.masstoneHex }}
                    />
                    <span className="text-[10px] font-medium text-[#171717] leading-tight line-clamp-2">
                      {col.spanishName}
                    </span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matrix.map((row, rIdx) => {
              const rowPigment = activePigments[rIdx];
              return (
                <tr key={rowPigment.id}>
                  <th className="sticky left-0 z-10 bg-[#FFFFFF] border-b border-r border-[#E5E5E5] p-2.5 text-xs font-medium text-[#171717] min-w-[130px]">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-3.5 w-3.5 rounded-sm border border-[#E5E5E5] shrink-0"
                        style={{ backgroundColor: rowPigment.masstoneHex }}
                      />
                      <span className="truncate max-w-[100px]">
                        {rowPigment.spanishName}
                      </span>
                    </div>
                  </th>
                  {row.map((cell, cIdx) => {
                    const isSelected =
                      selectedCell?.rowPigment.id === cell.rowPigment.id &&
                      selectedCell?.colPigment.id === cell.colPigment.id;
                    return (
                      <td
                        key={`${rIdx}-${cIdx}`}
                        className="border-b border-r border-[#E5E5E5]/60 p-1"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedCell(cell);
                            setSavedNow(false);
                          }}
                          title={`${cell.rowPigment.spanishName} + ${cell.colPigment.spanishName}`}
                          className={cn(
                            "w-full h-11 rounded-md border transition-transform hover:scale-[1.03] cursor-pointer flex items-center justify-center text-[9px] font-mono",
                            isSelected
                              ? "border-[#171717] ring-2 ring-[#171717]"
                              : "border-[#E5E5E5]/60"
                          )}
                          style={{
                            backgroundColor: cell.hex,
                            color: getContrastTextColor(cell.hex),
                          }}
                        >
                          {cell.isDiagonal ? "Puro" : ""}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Detalle de celda seleccionada */}
      {selectedCell ? (
        <div className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span
                className="h-12 w-12 rounded-xl border border-[#E5E5E5] shrink-0"
                style={{ backgroundColor: selectedCell.hex }}
              />
              <div>
                <h3 className="text-sm font-semibold text-[#171717]">
                  {selectedCell.isDiagonal
                    ? `${selectedCell.rowPigment.spanishName} (puro)`
                    : `${selectedCell.rowPigment.spanishName} + ${selectedCell.colPigment.spanishName}`}
                </h3>
                <p className="text-xs text-[#525252]">
                  {selectedCell.ingredients
                    .map((i) => `${i.spanishName} ${i.percentage}%`)
                    .join(" · ")}{" "}
                  · <span className="font-mono">{selectedCell.hex}</span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => void handleSaveSelected()}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#171717] px-4 py-2 text-xs font-medium text-[#FFFFFF] hover:bg-[#2E2E2E] cursor-pointer"
            >
              {savedNow ? (
                <>
                  <Check className="h-4 w-4" /> Guardada
                </>
              ) : (
                <>
                  <BookmarkPlus className="h-4 w-4" /> Guardar en Recetario
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-5 gap-1.5">
            {generateDilutionStrip(
              selectedCell.ingredients.map((i) => ({
                pigment:
                  i.pigmentId === selectedCell.rowPigment.id
                    ? selectedCell.rowPigment
                    : selectedCell.colPigment,
                weight: i.percentage,
              }))
            ).map((step) => (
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
    </div>
  );
}
