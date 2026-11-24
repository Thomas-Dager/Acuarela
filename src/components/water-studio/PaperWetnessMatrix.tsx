"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, Info } from "lucide-react";
import { PAPER_WETNESS_CELLS } from "@/data/water-palette-guides";
import type { PaperWetnessCell } from "@/types/studio";
import { cn } from "@/lib/utils";

const PAPER_STATES: PaperWetnessCell["paperState"][] = [
  "Empapado",
  "Brillo espejo",
  "Humedo mate",
  "Seco",
];

const BRUSH_LOADS: PaperWetnessCell["brushLoad"][] = [
  "Pincel muy cargado (Te)",
  "Pincel medio (Leche)",
  "Pincel casi seco (Crema/Mantequilla)",
];

const RISK_META = {
  ok: {
    badge: "Controlado",
    classes: "bg-[#FFFFFF] border-[#E5E5E5] text-[#171717]",
    icon: CheckCircle2,
  },
  caution: {
    badge: "Precaución",
    classes: "bg-[#F7F7F7] border-[#D4D4D4] text-[#525252]",
    icon: Info,
  },
  bloom: {
    badge: "Coliflor",
    classes: "bg-[#F0F0F0] border-[#171717] text-[#171717]",
    icon: AlertTriangle,
  },
};

export function PaperWetnessMatrix() {
  const [selected, setSelected] = useState<PaperWetnessCell>(
    PAPER_WETNESS_CELLS[4] // Brillo espejo + Pincel medio
  );

  return (
    <section className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-5 space-y-5">
      <div>
        <h2 className="text-base font-semibold text-[#171717]">
          Matriz de Humedad del Papel × Agua en tu Pincel
        </h2>
        <p className="text-xs text-[#525252] mt-1">
          El agua siempre viaja de donde hay más hacia donde hay menos. Tocá
          cualquier combinación para ver qué ocurre en el papel.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse min-w-[560px]">
          <thead>
            <tr>
              <th className="border border-[#E5E5E5] bg-[#F7F7F7] p-2.5 text-left text-xs font-medium text-[#525252]">
                Estado del Papel ↓ / Pincel →
              </th>
              {BRUSH_LOADS.map((load) => (
                <th
                  key={load}
                  className="border border-[#E5E5E5] bg-[#F7F7F7] p-2.5 text-left text-xs font-semibold text-[#171717]"
                >
                  {load}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PAPER_STATES.map((state) => {
              const rowCells = PAPER_WETNESS_CELLS.filter(
                (c) => c.paperState === state
              );
              return (
                <tr key={state}>
                  <th className="border border-[#E5E5E5] bg-[#FFFFFF] p-2.5 text-left align-top">
                    <span className="block text-xs font-semibold text-[#171717]">
                      {state}
                    </span>
                    <span className="block text-[11px] font-normal text-[#737373] mt-0.5">
                      {rowCells[0]?.paperDescription}
                    </span>
                  </th>
                  {BRUSH_LOADS.map((load) => {
                    const cell = rowCells.find((c) => c.brushLoad === load)!;
                    const active =
                      selected.paperState === cell.paperState &&
                      selected.brushLoad === cell.brushLoad;
                    const meta = RISK_META[cell.risk];
                    const Icon = meta.icon;
                    return (
                      <td
                        key={`${state}-${load}`}
                        className="border border-[#E5E5E5] p-1.5 align-top"
                      >
                        <button
                          type="button"
                          onClick={() => setSelected(cell)}
                          className={cn(
                            "w-full rounded-lg border p-2.5 text-left transition-all cursor-pointer",
                            meta.classes,
                            active && "ring-2 ring-[#171717] border-[#171717]"
                          )}
                        >
                          <div className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider">
                            <Icon className="h-3 w-3 shrink-0" />
                            <span>{meta.badge}</span>
                          </div>
                          <p className="mt-1 text-xs font-medium leading-snug">
                            {cell.effectTitle}
                          </p>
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

      {/* Explicación detallada */}
      <div className="rounded-xl border border-[#E5E5E5] bg-[#F7F7F7] p-4 space-y-1.5">
        <p className="text-xs font-semibold text-[#171717]">
          {selected.paperState} + {selected.brushLoad} → {selected.effectTitle}
        </p>
        <p className="text-xs text-[#525252] leading-relaxed">
          {selected.effectDescription}
        </p>
      </div>
    </section>
  );
}
