"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, PackagePlus, ArrowRight, Palette } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { LimitedPaletteBar } from "@/components/palette/LimitedPaletteBar";
import { PigmentCard } from "@/components/palette/PigmentCard";
import { SetImporter } from "@/components/palette/SetImporter";
import { CatalogModal } from "@/components/palette/CatalogModal";
import { useStudioStore } from "@/store/useStudioStore";

export default function PaletaPage() {
  const palette = useStudioStore((s) => s.palette);
  const hydrated = useStudioStore((s) => s.hydrated);
  const togglePigmentActive = useStudioStore((s) => s.togglePigmentActive);
  const removePigment = useStudioStore((s) => s.removePigment);

  const [catalogOpen, setCatalogOpen] = useState(false);
  const [showSetsDrawer, setShowSetsDrawer] = useState(false);

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Inventario real"
        title="Mi Paleta"
        description="Cargá los colores reales de tu caja Winsor & Newton o Daler-Rowney Aquafine. Activá o pausá colores en 1 toque para practicar con Paleta Limitada."
        actions={
          <>
            <button
              type="button"
              onClick={() => setShowSetsDrawer((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium text-[#171717] hover:bg-[#F7F7F7] transition-colors cursor-pointer"
            >
              <PackagePlus className="h-4 w-4" />
              Cargar set completo
            </button>
            <button
              type="button"
              onClick={() => setCatalogOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#171717] px-3.5 py-2 text-xs font-medium text-[#FFFFFF] hover:bg-[#2E2E2E] transition-colors cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Agregar pigmento
            </button>
          </>
        }
      />

      {showSetsDrawer && palette.length > 0 ? (
        <section className="rounded-xl border border-[#E5E5E5] bg-[#F7F7F7] p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#171717]">
              Sumar colores de un set conocido
            </h2>
            <button
              type="button"
              onClick={() => setShowSetsDrawer(false)}
              className="text-xs text-[#525252] underline cursor-pointer"
            >
              Ocultar
            </button>
          </div>
          <SetImporter compact onImported={() => setShowSetsDrawer(false)} />
        </section>
      ) : null}

      {!hydrated ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-56 rounded-xl border border-[#E5E5E5] bg-[#F7F7F7] animate-pulse"
            />
          ))}
        </div>
      ) : palette.length === 0 ? (
        <section className="space-y-6">
          <div className="rounded-2xl border border-[#E5E5E5] bg-[#F7F7F7] p-6 sm:p-8 text-center space-y-3">
            <div className="mx-auto h-11 w-11 rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] flex items-center justify-center">
              <Palette className="h-5 w-5 text-[#171717]" />
            </div>
            <h2 className="text-lg font-semibold text-[#171717]">
              Todavía no cargaste tu caja de acuarelas
            </h2>
            <p className="text-sm text-[#525252] max-w-xl mx-auto">
              Elegí tu caja en 1 clic abajo para empezar al instante, o buscá
              pastillas individuales de Winsor & Newton, Daler-Rowney Aquafine o
              manuales.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setCatalogOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#171717] hover:bg-[#F0F0F0] cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                Elegir colores uno por uno
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[#171717]">
              Sets listos para principiantes (1 clic)
            </h3>
            <SetImporter />
          </div>
        </section>
      ) : (
        <div className="space-y-6">
          <LimitedPaletteBar />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {palette.map((pigment) => (
              <PigmentCard
                key={pigment.id}
                pigment={pigment}
                onToggleActive={(id) => void togglePigmentActive(id)}
                onRemove={(id) => void removePigment(id)}
              />
            ))}
          </div>

          <div className="rounded-xl border border-[#E5E5E5] bg-[#F7F7F7] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <p className="text-xs text-[#525252]">
              ¿Todo listo con tus colores activos? Probá buscar cualquier color
              en el Mezclador o generar tu Carta de Mezclas.
            </p>
            <Link
              href="/mezclador"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#171717] px-4 py-2 text-xs font-medium text-[#FFFFFF] hover:bg-[#2E2E2E] shrink-0"
            >
              Ir al Mezclador
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}

      <CatalogModal open={catalogOpen} onClose={() => setCatalogOpen(false)} />
    </div>
  );
}
