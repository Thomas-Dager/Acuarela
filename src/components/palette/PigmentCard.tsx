"use client";

import { Trash2, Check } from "lucide-react";
import type { UserPigment } from "@/types/studio";
import { cn, getContrastTextColor } from "@/lib/utils";

const OPACITY_TEXT: Record<
  UserPigment["opacity"],
  { label: string; tip: string }
> = {
  transparent: {
    label: "Transparente",
    tip: "Ideal para capas (veladuras): deja pasar la luz del papel.",
  },
  "semi-transparent": {
    label: "Semi-transparente",
    tip: "Buena luminosidad; permite 2 o 3 capas limpias.",
  },
  "semi-opaque": {
    label: "Semi-opaco",
    tip: "Cubre un poco más; conviene usarlo con bastante agua en primeras capas.",
  },
  opaque: {
    label: "Opaco",
    tip: "Tapa lo que está debajo; úsalo al final o para detalles puntuales.",
  },
};

const TEMP_TEXT: Record<UserPigment["temperature"], string> = {
  warm: "Cálido",
  cool: "Frío",
  neutral: "Neutro",
};

interface PigmentCardProps {
  pigment: UserPigment;
  onToggleActive: (id: string) => void;
  onRemove: (id: string) => void;
}

export function PigmentCard({
  pigment,
  onToggleActive,
  onRemove,
}: PigmentCardProps) {
  const massText = getContrastTextColor(pigment.masstoneHex);
  const washText = getContrastTextColor(pigment.washHex);
  const opacityMeta = OPACITY_TEXT[pigment.opacity];

  return (
    <article
      className={cn(
        "rounded-xl border bg-[#FFFFFF] overflow-hidden transition-all flex flex-col",
        pigment.isActiveForMixing
          ? "border-[#E5E5E5] shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
          : "border-[#E5E5E5] opacity-65 bg-[#F7F7F7]"
      )}
    >
      {/* Swatch dividido sobre fondo blanco neutro: Concentrado vs Lavado */}
      <div className="grid grid-cols-2 h-24 border-b border-[#E5E5E5]">
        <div
          className="p-2.5 flex flex-col justify-between"
          style={{ backgroundColor: pigment.masstoneHex, color: massText }}
        >
          <span className="text-[10px] font-medium uppercase tracking-wider opacity-85">
            Concentrado
          </span>
          <span className="font-mono text-[11px] opacity-90">
            {pigment.masstoneHex}
          </span>
        </div>
        <div
          className="p-2.5 flex flex-col justify-between border-l border-[#E5E5E5]/40"
          style={{ backgroundColor: pigment.washHex, color: washText }}
        >
          <span className="text-[10px] font-medium uppercase tracking-wider opacity-85">
            Aguado (Té)
          </span>
          <span className="font-mono text-[11px] opacity-90">
            {pigment.washHex}
          </span>
        </div>
      </div>

      {/* Información y Switch */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-[#171717] leading-snug">
                {pigment.spanishName}
              </h3>
              <p className="text-xs text-[#737373]">
                {pigment.brand} {pigment.line}
                {pigment.code ? ` · #${pigment.code}` : ""}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onToggleActive(pigment.id)}
              aria-pressed={pigment.isActiveForMixing}
              title={
                pigment.isActiveForMixing
                  ? "Desactivar temporalmente en el Mezclador"
                  : "Activar para mezclar"
              }
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium border transition-colors shrink-0 cursor-pointer",
                pigment.isActiveForMixing
                  ? "bg-[#171717] text-[#FFFFFF] border-[#171717]"
                  : "bg-[#FFFFFF] text-[#525252] border-[#E5E5E5] hover:bg-[#F0F0F0]"
              )}
            >
              {pigment.isActiveForMixing ? (
                <>
                  <Check className="h-3 w-3" /> Activo
                </>
              ) : (
                "Pausado"
              )}
            </button>
          </div>

          {/* Badges entendibles */}
          <div className="flex flex-wrap gap-1.5">
            {pigment.pigmentCodes.length > 0 ? (
              <span className="inline-flex items-center rounded-md border border-[#E5E5E5] bg-[#F7F7F7] px-2 py-0.5 font-mono text-[10px] text-[#525252]">
                {pigment.pigmentCodes.join(" + ")}
              </span>
            ) : null}
            <span className="inline-flex items-center rounded-md border border-[#E5E5E5] bg-[#F7F7F7] px-2 py-0.5 text-[10px] font-medium text-[#525252]">
              {TEMP_TEXT[pigment.temperature]}
            </span>
            <span
              title={opacityMeta.tip}
              className="inline-flex items-center rounded-md border border-[#E5E5E5] bg-[#F7F7F7] px-2 py-0.5 text-[10px] font-medium text-[#525252]"
            >
              {opacityMeta.label}
            </span>
            {pigment.granulation ? (
              <span
                title="Crea textura granulada natural al secar sobre el papel."
                className="inline-flex items-center rounded-md border border-[#E5E5E5] bg-[#F7F7F7] px-2 py-0.5 text-[10px] font-medium text-[#525252]"
              >
                Granulado
              </span>
            ) : null}
          </div>

          <p className="text-xs text-[#525252] leading-relaxed">
            {pigment.beginnerTip}
          </p>
        </div>

        <div className="pt-2 border-t border-[#E5E5E5] flex items-center justify-between text-[11px] text-[#737373]">
          <span>
            Poder tintóreo:{" "}
            {pigment.tintingStrength >= 0.85
              ? "Muy alto"
              : pigment.tintingStrength >= 0.68
                ? "Medio"
                : "Suave"}
          </span>
          <button
            type="button"
            onClick={() => onRemove(pigment.id)}
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[#737373] hover:text-[#171717] hover:bg-[#F7F7F7] transition-colors cursor-pointer"
            aria-label={`Quitar ${pigment.spanishName}`}
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Quitar</span>
          </button>
        </div>
      </div>
    </article>
  );
}
