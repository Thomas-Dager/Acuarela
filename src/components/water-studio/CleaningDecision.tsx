"use client";

import { useState } from "react";
import { CheckCircle2, Sparkles } from "lucide-react";
import { CLEANING_DECISIONS } from "@/data/water-palette-guides";
import { cn } from "@/lib/utils";

const QUICK_CHECKS = [
  {
    id: "muddy",
    label: "La mezcla en el pocillo se ve gris turbio y ya tiene 4+ colores",
    clean: true,
  },
  {
    id: "yellow-dirty",
    label: "Manché la pastilla amarilla o rosa con un color oscuro",
    clean: true,
  },
  {
    id: "white-left",
    label: "Mezclé Blanco Chino opaco y ahora quiero hacer veladuras transparentes",
    clean: true,
  },
  {
    id: "good-mix",
    label: "Me quedó un verde lindo o un gris de Ultramar + Siena seco en el pocillo",
    clean: false,
  },
] as const;

export function CleaningDecision() {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  const toggle = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const needsCleaning = checkedIds.some(
    (id) => QUICK_CHECKS.find((q) => q.id === id)?.clean
  );

  return (
    <section className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-5 space-y-5">
      <div>
        <h2 className="text-base font-semibold text-[#171717]">
          ¿Debo limpiar mi paleta ahora o conviene dejarla?
        </h2>
        <p className="text-xs text-[#525252] mt-1">
          A diferencia del óleo o acrílico, la acuarela seca nunca se pierde:
          muchas veces dejar mezclas en el pocillo te da mejores tonos.
        </p>
      </div>

      {/* Checklist rápido */}
      <div className="rounded-xl border border-[#E5E5E5] bg-[#F7F7F7] p-4 space-y-3">
        <p className="text-xs font-semibold text-[#171717]">
          Diagnóstico rápido de tu paleta hoy:
        </p>
        <div className="space-y-2">
          {QUICK_CHECKS.map((item) => {
            const checked = checkedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggle(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 rounded-lg border px-3 py-2.5 text-left text-xs transition-colors cursor-pointer",
                  checked
                    ? "border-[#171717] bg-[#FFFFFF] font-medium text-[#171717]"
                    : "border-[#E5E5E5] bg-[#FFFFFF] text-[#525252]"
                )}
              >
                <span
                  className={cn(
                    "h-4 w-4 rounded border flex items-center justify-center shrink-0",
                    checked
                      ? "border-[#171717] bg-[#171717] text-[#FFFFFF]"
                      : "border-[#A3A3A3]"
                  )}
                >
                  {checked ? "✓" : ""}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {checkedIds.length > 0 ? (
          <div className="rounded-lg border border-[#171717] bg-[#FFFFFF] px-3.5 py-2.5 text-xs text-[#171717]">
            {needsCleaning ? (
              <p>
                <strong>Recomendación: Limpiá solo esa zona o pastilla</strong>{" "}
                con una servilleta húmeda (sin poner toda la caja bajo el chorro
                de la canilla para no desperdiciar tus pastillas).
              </p>
            ) : (
              <p>
                <strong>Recomendación: ¡Dejala tal como está!</strong> Cuando
                vuelvas a pintar, rociá una gotita de agua y reutilizá esas
                mezclas secas.
              </p>
            )}
          </div>
        ) : null}
      </div>

      {/* Comparativa Conservar vs Limpiar */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-[#E5E5E5] p-4 space-y-3">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[#171717]" />
            <h3 className="text-sm font-semibold text-[#171717]">
              Conviene dejar secar (se reactiva)
            </h3>
          </div>
          <ul className="space-y-3">
            {CLEANING_DECISIONS.keep.map((item) => (
              <li key={item.title} className="space-y-0.5">
                <p className="text-xs font-medium text-[#171717]">
                  {item.title}
                </p>
                <p className="text-xs text-[#525252] leading-relaxed">
                  {item.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-[#E5E5E5] bg-[#F7F7F7] p-4 space-y-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#171717]" />
            <h3 className="text-sm font-semibold text-[#171717]">
              Conviene limpiar sí o sí
            </h3>
          </div>
          <ul className="space-y-3">
            {CLEANING_DECISIONS.cleanNow.map((item) => (
              <li key={item.title} className="space-y-0.5">
                <p className="text-xs font-medium text-[#171717]">
                  {item.title}
                </p>
                <p className="text-xs text-[#525252] leading-relaxed">
                  {item.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
