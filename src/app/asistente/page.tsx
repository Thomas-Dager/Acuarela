"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Layers, Eye, SunMedium, Timer } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { DepthPlanner } from "@/components/assistant/DepthPlanner";
import { ValueChecker } from "@/components/assistant/ValueChecker";
import { ShadowCompanion } from "@/components/assistant/ShadowCompanion";
import { DeskTimerChecklist } from "@/components/assistant/DeskTimerChecklist";
import { cn } from "@/lib/utils";

type AssistantTab = "depth" | "values" | "shadows" | "timer";

const TABS: Array<{ id: AssistantTab; label: string; icon: typeof Layers }> = [
  { id: "depth", label: "Anti-Plano y Profundidad", icon: Layers },
  { id: "values", label: "Chequeo de Valores", icon: Eye },
  { id: "shadows", label: "Luz y Sombra Viva", icon: SunMedium },
  { id: "timer", label: "Timer y Checklist", icon: Timer },
];

function AsistenteContent() {
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");
  const [activeTab, setActiveTab] = useState<AssistantTab>("depth");

  useEffect(() => {
    if (
      tabParam === "depth" ||
      tabParam === "values" ||
      tabParam === "shadows" ||
      tabParam === "timer"
    ) {
      setActiveTab(tabParam);
    }
  }, [tabParam]);

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Segunda mano derecha"
        title="Asistente de Mesa"
        description="Herramientas en vivo mientras pintás para evitar cuadros planos, controlar luces y sombras sin negro, revisar tus valores en foto y respetar el secado."
      />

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
            </button>
          );
        })}
      </div>

      {activeTab === "depth" ? <DepthPlanner /> : null}
      {activeTab === "values" ? <ValueChecker /> : null}
      {activeTab === "shadows" ? <ShadowCompanion /> : null}
      {activeTab === "timer" ? <DeskTimerChecklist /> : null}
    </div>
  );
}

export default function AsistentePage() {
  return (
    <Suspense
      fallback={
        <div className="h-64 rounded-2xl border border-[#E5E5E5] bg-[#F7F7F7] animate-pulse" />
      }
    >
      <AsistenteContent />
    </Suspense>
  );
}
