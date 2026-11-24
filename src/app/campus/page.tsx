"use client";

import { useState } from "react";
import { Map as MapIcon, Library } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { LearningPath } from "@/components/campus/LearningPath";
import { LibraryGrid } from "@/components/campus/LibraryGrid";
import { CAMPUS_LESSONS } from "@/data/campus-lessons";
import { PRACTICE_REFERENCES } from "@/data/practice-references";
import { useStudioStore } from "@/store/useStudioStore";
import { cn } from "@/lib/utils";

export default function CampusPage() {
  const [mode, setMode] = useState<"path" | "library">("path");
  const progress = useStudioStore((s) => s.progress);

  const totalItems = CAMPUS_LESSONS.length + PRACTICE_REFERENCES.length;
  const completedCount = progress.filter((p) => p.completed).length;
  const pct =
    totalItems > 0 ? Math.round((completedCount / totalItems) * 100) : 0;

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Campus Híbrido"
        title="Aprende Acuarela Paso a Paso"
        description="Seguí la ruta guiada desde tu primer día hasta dominar el volumen, o explorá libremente lecciones y referencias adaptadas a tu propia caja."
        actions={
          <div className="rounded-xl border border-[#E5E5E5] bg-[#F7F7F7] px-4 py-2 text-right">
            <p className="text-[11px] text-[#737373]">Tu progreso</p>
            <p className="text-sm font-semibold font-mono text-[#171717]">
              {completedCount}/{totalItems} ({pct}%)
            </p>
          </div>
        }
      />

      {/* Switch Ruta Guiada vs Biblioteca Libre */}
      <div className="inline-flex rounded-xl border border-[#E5E5E5] bg-[#F7F7F7] p-1">
        <button
          type="button"
          onClick={() => setMode("path")}
          className={cn(
            "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium transition-colors cursor-pointer",
            mode === "path"
              ? "bg-[#171717] text-[#FFFFFF]"
              : "text-[#525252] hover:text-[#171717]"
          )}
        >
          <MapIcon className="h-3.5 w-3.5" />
          Ruta Guiada (Nivel 0 → 3)
        </button>

        <button
          type="button"
          onClick={() => setMode("library")}
          className={cn(
            "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium transition-colors cursor-pointer",
            mode === "library"
              ? "bg-[#171717] text-[#FFFFFF]"
              : "text-[#525252] hover:text-[#171717]"
          )}
        >
          <Library className="h-3.5 w-3.5" />
          Biblioteca Libre
        </button>
      </div>

      {mode === "path" ? <LearningPath /> : <LibraryGrid />}
    </div>
  );
}
