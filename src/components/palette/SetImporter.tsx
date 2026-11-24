"use client";

import { PackagePlus } from "lucide-react";
import { PRESET_SETS } from "@/data/preset-sets";
import { CATALOG_BY_ID } from "@/data/pigments-catalog";
import { useStudioStore } from "@/store/useStudioStore";

interface SetImporterProps {
  compact?: boolean;
  onImported?: () => void;
}

export function SetImporter({ compact = false, onImported }: SetImporterProps) {
  const loadPresetSet = useStudioStore((s) => s.loadPresetSet);
  const paletteLength = useStudioStore((s) => s.palette.length);

  const handleLoad = async (setId: string) => {
    const shouldReplace = paletteLength === 0;
    await loadPresetSet(setId, shouldReplace);
    onImported?.();
  };

  return (
    <div
      className={
        compact
          ? "grid gap-3 sm:grid-cols-2"
          : "grid gap-4 sm:grid-cols-2"
      }
    >
      {PRESET_SETS.map((preset) => {
        const previewColors = preset.pigmentIds
          .slice(0, 12)
          .map((id) => CATALOG_BY_ID.get(id)?.masstoneHex ?? "#E5E5E5");

        return (
          <div
            key={preset.id}
            className="rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] p-4 flex flex-col justify-between gap-4 hover:border-[#A3A3A3] transition-colors"
          >
            <div className="space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-flex items-center rounded-full border border-[#E5E5E5] bg-[#F7F7F7] px-2 py-0.5 text-[10px] font-medium text-[#525252]">
                    {preset.brand} · {preset.count} pastillas
                  </span>
                  <h3 className="mt-1.5 text-sm font-semibold text-[#171717]">
                    {preset.title}
                  </h3>
                </div>
              </div>

              <p className="text-xs text-[#525252] leading-relaxed">
                {preset.description}
              </p>

              {/* Tira de swatches del set */}
              <div className="flex flex-wrap gap-1 pt-1">
                {previewColors.map((hex, i) => (
                  <span
                    key={`${preset.id}-${i}`}
                    className="h-4 w-4 rounded-sm border border-[#E5E5E5]"
                    style={{ backgroundColor: hex }}
                  />
                ))}
                {preset.count > 12 ? (
                  <span className="text-[10px] text-[#737373] self-center ml-1">
                    +{preset.count - 12} más
                  </span>
                ) : null}
              </div>
            </div>

            <button
              type="button"
              onClick={() => void handleLoad(preset.id)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-[#171717] bg-[#171717] px-3 py-2.5 text-xs font-medium text-[#FFFFFF] hover:bg-[#2E2E2E] transition-colors cursor-pointer"
            >
              <PackagePlus className="h-4 w-4" />
              {paletteLength === 0
                ? "Cargar esta caja completa"
                : "Sumar faltantes de esta caja"}
            </button>
          </div>
        );
      })}
    </div>
  );
}
