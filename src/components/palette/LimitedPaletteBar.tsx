"use client";

import { Sparkles, CheckSquare, Square, Layers } from "lucide-react";
import { useStudioStore } from "@/store/useStudioStore";

export function LimitedPaletteBar() {
  const palette = useStudioStore((s) => s.palette);
  const setAllPigmentsActive = useStudioStore((s) => s.setAllPigmentsActive);
  const activatePrimaryTriad = useStudioStore((s) => s.activatePrimaryTriad);

  if (palette.length === 0) return null;

  const activeCount = palette.filter((p) => p.isActiveForMixing).length;
  const totalCount = palette.length;
  const isLimited = activeCount > 0 && activeCount < totalCount;

  return (
    <div className="rounded-xl border border-[#E5E5E5] bg-[#F7F7F7] p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <div className="h-9 w-9 rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] flex items-center justify-center shrink-0">
          <Layers className="h-4 w-4 text-[#171717]" />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-semibold text-[#171717]">
              Usando {activeCount} de {totalCount} pigmentos
            </p>
            {isLimited ? (
              <span className="inline-flex items-center rounded-full bg-[#171717] px-2.5 py-0.5 text-[11px] font-medium text-[#FFFFFF]">
                Modo Paleta Limitada activo
              </span>
            ) : null}
          </div>
          <p className="text-xs text-[#525252] mt-0.5">
            {activeCount === 0
              ? "Activá al menos 1 color para que el Mezclador y el Cuentagotas calculen recetas."
              : "Solo los colores marcados como activos se usan en el Mezclador, sin borrar nada de tu caja."}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => void setAllPigmentsActive(true)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] px-3 py-2 text-xs font-medium text-[#171717] hover:bg-[#F0F0F0] transition-colors cursor-pointer"
        >
          <CheckSquare className="h-3.5 w-3.5" />
          Activar todos
        </button>

        <button
          type="button"
          onClick={() => void activatePrimaryTriad()}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#171717] bg-[#171717] px-3 py-2 text-xs font-medium text-[#FFFFFF] hover:bg-[#2E2E2E] transition-colors cursor-pointer"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Tríada de 3 colores
        </button>

        <button
          type="button"
          onClick={() => void setAllPigmentsActive(false)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] px-3 py-2 text-xs font-medium text-[#525252] hover:bg-[#F0F0F0] transition-colors cursor-pointer"
        >
          <Square className="h-3.5 w-3.5" />
          Limpiar selección
        </button>
      </div>
    </div>
  );
}
