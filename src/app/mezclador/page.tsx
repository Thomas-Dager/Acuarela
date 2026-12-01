"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Sliders,
  Pipette,
  Grid3X3,
  BookOpen,
  FlaskConical,
  Compass,
  SwatchBook,
} from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ColorTargetMixer } from "@/components/mixer/ColorTargetMixer";
import { FreeMixLab } from "@/components/mixer/FreeMixLab";
import { ColorWheelStudio } from "@/components/mixer/ColorWheelStudio";
import { TonalExplorer } from "@/components/mixer/TonalExplorer";
import { PhotoEyedropper } from "@/components/mixer/PhotoEyedropper";
import { MixingChart } from "@/components/mixer/MixingChart";
import { RecipeBook } from "@/components/mixer/RecipeBook";
import { useStudioStore } from "@/store/useStudioStore";
import type { TonalFamilyId } from "@/lib/color/colorAnalysis";
import { cn } from "@/lib/utils";

type MixerTab =
  | "mixer"
  | "freelab"
  | "wheel"
  | "tonal"
  | "eyedropper"
  | "chart"
  | "recipes";

const TABS: Array<{ id: MixerTab; label: string; icon: typeof Sliders }> = [
  { id: "mixer", label: "Mezclar Color", icon: Sliders },
  { id: "freelab", label: "Pocillo Libre", icon: FlaskConical },
  { id: "wheel", label: "Rueda Cromática", icon: Compass },
  { id: "tonal", label: "Tonalidades", icon: SwatchBook },
  { id: "eyedropper", label: "Cuentagotas Foto", icon: Pipette },
  { id: "chart", label: "Carta de Mezclas", icon: Grid3X3 },
  { id: "recipes", label: "Mi Recetario", icon: BookOpen },
];

const VALID_FAMILIES = new Set<TonalFamilyId>([
  "verdes",
  "azules",
  "calidos",
  "rojos-rosas",
  "violetas",
  "tierras",
  "neutros",
]);

function MezcladorContent() {
  const searchParams = useSearchParams();
  const eyedropperImageUrl = useStudioStore((s) => s.eyedropperImageUrl);
  const recipesCount = useStudioStore((s) => s.recipes.length);

  const tabParam = searchParams.get("tab");
  const imageParam = searchParams.get("image");
  const familyParam = searchParams.get("family");

  const initialFamily =
    familyParam && VALID_FAMILIES.has(familyParam as TonalFamilyId)
      ? (familyParam as TonalFamilyId)
      : null;

  const [activeTab, setActiveTab] = useState<MixerTab>("mixer");

  useEffect(() => {
    if (
      tabParam === "mixer" ||
      tabParam === "freelab" ||
      tabParam === "wheel" ||
      tabParam === "tonal" ||
      tabParam === "eyedropper" ||
      tabParam === "chart" ||
      tabParam === "recipes"
    ) {
      setActiveTab(tabParam);
    } else if (eyedropperImageUrl) {
      setActiveTab("eyedropper");
    }
  }, [tabParam, eyedropperImageUrl]);

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Motor Kubelka-Munk"
        title="Mezclador & Color"
        description="Mezclá desde un color objetivo, probá en el pocillo libre, analizá tu rueda cromática y descubrí qué tonos quedan limpios o muteados."
      />

      {/* Sub-pestañas */}
      <div className="flex overflow-x-auto gap-1.5 border-b border-[#E5E5E5] pb-3">
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={cn(
                "inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer",
                active
                  ? "border-[#171717] bg-[#171717] text-[#FFFFFF]"
                  : "border-[#E5E5E5] bg-[#FFFFFF] text-[#525252] hover:bg-[#F7F7F7]"
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{t.label}</span>
              {t.id === "recipes" && recipesCount > 0 ? (
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[10px]",
                    active
                      ? "bg-[#FFFFFF]/20 text-[#FFFFFF]"
                      : "bg-[#F0F0F0] text-[#171717]"
                  )}
                >
                  {recipesCount}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      {activeTab === "mixer" ? <ColorTargetMixer /> : null}
      {activeTab === "freelab" ? <FreeMixLab /> : null}
      {activeTab === "wheel" ? <ColorWheelStudio /> : null}
      {activeTab === "tonal" ? (
        <TonalExplorer initialFamily={initialFamily} />
      ) : null}
      {activeTab === "eyedropper" ? (
        <PhotoEyedropper initialImageUrl={imageParam} />
      ) : null}
      {activeTab === "chart" ? <MixingChart /> : null}
      {activeTab === "recipes" ? <RecipeBook /> : null}
    </div>
  );
}

export default function MezcladorPage() {
  return (
    <Suspense
      fallback={
        <div className="h-64 rounded-2xl border border-[#E5E5E5] bg-[#F7F7F7] animate-pulse" />
      }
    >
      <MezcladorContent />
    </Suspense>
  );
}
