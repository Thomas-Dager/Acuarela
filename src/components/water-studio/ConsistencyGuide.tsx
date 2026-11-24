"use client";

import { useState } from "react";
import { Droplets, CheckCircle2 } from "lucide-react";
import { WATER_CONSISTENCY_GUIDES } from "@/data/water-palette-guides";
import { cn, getContrastTextColor } from "@/lib/utils";

export function ConsistencyGuide() {
  const [selectedId, setSelectedId] = useState<string>("milk");
  const current =
    WATER_CONSISTENCY_GUIDES.find((g) => g.id === selectedId) ??
    WATER_CONSISTENCY_GUIDES[2];

  return (
    <section className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-5 space-y-5">
      <div>
        <h2 className="text-base font-semibold text-[#171717]">
          Las 5 Consistencias del Agua
        </h2>
        <p className="text-xs text-[#525252] mt-1">
          En acuarela no cambiás de brillo agregando blanco: cambiás de claridad
          agregando más o menos agua en el pocillo.
        </p>
      </div>

      {/* Selector visual horizontal */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {WATER_CONSISTENCY_GUIDES.map((guide) => {
          const active = guide.id === current.id;
          return (
            <button
              key={guide.id}
              type="button"
              onClick={() => setSelectedId(guide.id)}
              className={cn(
                "rounded-xl border p-3 text-left transition-all cursor-pointer flex flex-col justify-between gap-2",
                active
                  ? "border-[#171717] ring-1 ring-[#171717] bg-[#F7F7F7]"
                  : "border-[#E5E5E5] bg-[#FFFFFF] hover:bg-[#F7F7F7]"
              )}
            >
              <div
                className="h-8 w-full rounded-md border border-[#E5E5E5] flex items-center px-2 text-[10px] font-mono"
                style={{
                  backgroundColor: guide.swatchDilutedHex,
                  color: getContrastTextColor(guide.swatchDilutedHex),
                }}
              >
                {guide.waterPercent}% agua
              </div>
              <div>
                <p className="text-sm font-semibold text-[#171717]">
                  {guide.name}
                </p>
                <p className="text-[11px] text-[#737373]">
                  {guide.pigmentPercent}% pigmento
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Detalle de la consistencia elegida */}
      <div className="rounded-xl border border-[#E5E5E5] bg-[#F7F7F7] p-4 sm:p-5 grid gap-5 md:grid-cols-12">
        <div className="md:col-span-5 space-y-3">
          <div className="flex items-center gap-2">
            <Droplets className="h-4 w-4 text-[#171717]" />
            <h3 className="text-sm font-semibold text-[#171717]">
              Consistencia {current.name} · {current.ratioLabel}
            </h3>
          </div>

          {/* Barra visual Agua vs Pigmento */}
          <div className="space-y-1.5">
            <div className="h-4 w-full rounded-full overflow-hidden flex border border-[#E5E5E5] bg-[#FFFFFF]">
              <div
                className="bg-[#E5E5E5] transition-all"
                style={{ width: `${current.waterPercent}%` }}
                title={`Agua ${current.waterPercent}%`}
              />
              <div
                className="bg-[#1A328F] transition-all"
                style={{ width: `${current.pigmentPercent}%` }}
                title={`Pigmento ${current.pigmentPercent}%`}
              />
            </div>
            <div className="flex justify-between text-[11px] text-[#525252]">
              <span>Agua: {current.waterPercent}%</span>
              <span>Pigmento: {current.pigmentPercent}%</span>
            </div>
          </div>

          <div className="space-y-2 text-xs text-[#525252]">
            <p>
              <strong className="text-[#171717]">En el pincel:</strong>{" "}
              {current.brushFeel}
            </p>
            <p>
              <strong className="text-[#171717]">Prueba de la gota:</strong>{" "}
              {current.dropBehavior}
            </p>
          </div>
        </div>

        <div className="md:col-span-7 rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] p-4 space-y-2.5">
          <p className="text-xs font-semibold text-[#171717]">
            ¿Para qué etapa conviene usar {current.name}?
          </p>
          <ul className="space-y-2">
            {current.idealFor.map((use) => (
              <li
                key={use}
                className="flex items-start gap-2 text-xs text-[#525252]"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-[#171717] shrink-0 mt-0.5" />
                <span>{use}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
