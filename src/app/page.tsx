"use client";

import Link from "next/link";
import {
  Palette,
  Sliders,
  Pipette,
  GraduationCap,
  ArrowRight,
  BookOpen,
  Compass,
  SwatchBook,
  FlaskConical,
  Layers,
} from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { useStudioStore } from "@/store/useStudioStore";
import { CAMPUS_LESSONS } from "@/data/campus-lessons";
import { PRACTICE_REFERENCES } from "@/data/practice-references";
import { getContrastTextColor, WATER_CONSISTENCY_META } from "@/lib/utils";

export default function HomePage() {
  const palette = useStudioStore((s) => s.palette);
  const recipes = useStudioStore((s) => s.recipes);
  const progress = useStudioStore((s) => s.progress);
  const hydrated = useStudioStore((s) => s.hydrated);

  const activeCount = palette.filter((p) => p.isActiveForMixing).length;
  const isLimited = palette.length > 0 && activeCount < palette.length;

  const completedSlugs = new Set(
    progress.filter((p) => p.completed).map((p) => `${p.itemType}:${p.itemSlug}`)
  );

  const nextLesson =
    CAMPUS_LESSONS.find((l) => !completedSlugs.has(`lesson:${l.slug}`)) ??
    CAMPUS_LESSONS[0];
  const nextRef =
    PRACTICE_REFERENCES.find(
      (r) => !completedSlugs.has(`reference:${r.slug}`)
    ) ?? PRACTICE_REFERENCES[0];

  const totalCampus = CAMPUS_LESSONS.length + PRACTICE_REFERENCES.length;
  const completedCount = progress.filter((p) => p.completed).length;

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Tu mesa de hoy"
        title="Acuarela Studio"
        description="Elegí tus pastillas reales, mezclá sin adivinar y aprendé a controlar el agua paso a paso."
      />

      {/* Estado de tu caja y Campus */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-5 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#525252]">
                <Palette className="h-4 w-4 text-[#171717]" />
                Estado de Mi Paleta
              </span>
              <span className="font-mono text-xs text-[#737373]">
                {hydrated ? `${activeCount}/${palette.length}` : "..."}
              </span>
            </div>

            {palette.length === 0 ? (
              <>
                <h2 className="text-base font-semibold text-[#171717]">
                  Cargá tu caja de acuarelas
                </h2>
                <p className="text-xs text-[#525252] leading-relaxed">
                  Tenés sets listos de Winsor & Newton Cotman y Daler-Rowney
                  Aquafine para importar en 1 clic.
                </p>
              </>
            ) : (
              <>
                <h2 className="text-base font-semibold text-[#171717]">
                  {palette.length} pigmentos cargados
                </h2>
                <p className="text-xs text-[#525252]">
                  Modo Paleta Limitada:{" "}
                  <strong className="text-[#171717]">
                    {isLimited
                      ? `activado (${activeCount} en uso)`
                      : "desactivado (todos activos)"}
                  </strong>
                </p>
                <div className="flex flex-wrap gap-1 pt-1">
                  {palette.slice(0, 14).map((p) => (
                    <span
                      key={p.id}
                      title={p.spanishName}
                      className="h-5 w-5 rounded border border-[#E5E5E5]"
                      style={{
                        backgroundColor: p.masstoneHex,
                        opacity: p.isActiveForMixing ? 1 : 0.28,
                      }}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          <Link
            href="/paleta"
            className="inline-flex items-center justify-between rounded-lg border border-[#E5E5E5] bg-[#F7F7F7] px-3.5 py-2.5 text-xs font-medium text-[#171717] hover:bg-[#F0F0F0] transition-colors"
          >
            <span>
              {palette.length === 0
                ? "Cargar mi primer set"
                : "Gestionar pastillas y paleta limitada"}
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Progreso del Campus */}
        <div className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-5 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#525252]">
                <GraduationCap className="h-4 w-4 text-[#171717]" />
                Tu avance en el Campus
              </span>
              <span className="font-mono text-xs text-[#737373]">
                {completedCount}/{totalCampus}
              </span>
            </div>

            <h2 className="text-base font-semibold text-[#171717]">
              Siguiente paso: {nextLesson.title}
            </h2>
            <p className="text-xs text-[#525252] leading-relaxed">
              {nextLesson.levelLabel} · {nextLesson.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href={`/campus/lecciones/${nextLesson.slug}`}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#171717] px-3.5 py-2.5 text-xs font-medium text-[#FFFFFF] hover:bg-[#2E2E2E]"
            >
              Retomar lección
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href={`/campus/referencias/${nextRef.slug}`}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-[#F7F7F7] px-3.5 py-2.5 text-xs font-medium text-[#171717] hover:bg-[#F0F0F0]"
            >
              Pintar: {nextRef.title}
            </Link>
          </div>
        </div>
      </div>

      {/* Accesos directos rápidos */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-[#171717]">
          Tu segunda mano derecha para pintar ahora
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            href="/mezclador?tab=wheel"
            className="rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] p-4 hover:border-[#171717] transition-colors space-y-1.5"
          >
            <Compass className="h-4 w-4 text-[#171717]" />
            <p className="text-sm font-semibold text-[#171717]">
              Rueda Cromática de tu paleta
            </p>
            <p className="text-xs text-[#525252]">
              Mirá qué pigmentos mezclan limpio y cuáles se mutean para sombras.
            </p>
          </Link>

          <Link
            href="/mezclador?tab=tonal&family=verdes"
            className="rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] p-4 hover:border-[#171717] transition-colors space-y-1.5"
          >
            <SwatchBook className="h-4 w-4 text-[#171717]" />
            <p className="text-sm font-semibold text-[#171717]">
              Verdes de Bosque y Tonalidades
            </p>
            <p className="text-xs text-[#525252]">
              Explorá todos los tonos alcanzables separados en limpios, orgánicos y sombras.
            </p>
          </Link>

          <Link
            href="/asistente"
            className="rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] p-4 hover:border-[#171717] transition-colors space-y-1.5"
          >
            <Layers className="h-4 w-4 text-[#171717]" />
            <p className="text-sm font-semibold text-[#171717]">
              Asistente Anti-Plano & Valores
            </p>
            <p className="text-xs text-[#525252]">
              Planos de profundidad, chequeo en blanco y negro, sombras vivas y timer.
            </p>
          </Link>

          <Link
            href="/mezclador?tab=freelab"
            className="rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] p-4 hover:border-[#171717] transition-colors space-y-1.5"
          >
            <FlaskConical className="h-4 w-4 text-[#171717]" />
            <p className="text-sm font-semibold text-[#171717]">
              Pocillo Libre & Veladuras
            </p>
            <p className="text-xs text-[#525252]">
              Combiná gotas de 1 a 3 pigmentos o compará mezcla húmeda vs. veladura.
            </p>
          </Link>

          <Link
            href="/mezclador"
            className="rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] p-4 hover:border-[#171717] transition-colors space-y-1.5"
          >
            <Sliders className="h-4 w-4 text-[#171717]" />
            <p className="text-sm font-semibold text-[#171717]">
              Mezclar un color objetivo
            </p>
            <p className="text-xs text-[#525252]">
              Encontrá las proporciones exactas con tus colores activos.
            </p>
          </Link>

          <Link
            href="/mezclador?tab=eyedropper"
            className="rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] p-4 hover:border-[#171717] transition-colors space-y-1.5"
          >
            <Pipette className="h-4 w-4 text-[#171717]" />
            <p className="text-sm font-semibold text-[#171717]">
              Cuentagotas de foto
            </p>
            <p className="text-xs text-[#525252]">
              Subí cualquier imagen y tocá un punto para saber cómo mezclarlo.
            </p>
          </Link>
        </div>
      </section>

      {/* Últimas 3 recetas guardadas */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-[#171717]">
            Últimas recetas guardadas
          </h2>
          <Link
            href="/mezclador?tab=recipes"
            className="text-xs font-medium text-[#525252] hover:text-[#171717] underline"
          >
            Ver recetario completo
          </Link>
        </div>

        {recipes.length === 0 ? (
          <div className="rounded-xl border border-[#E5E5E5] bg-[#F7F7F7] p-5 flex items-center gap-3 text-xs text-[#525252]">
            <BookOpen className="h-4 w-4 text-[#171717] shrink-0" />
            <span>
              Todavía no guardaste recetas. Probá buscar un color en el
              Mezclador y guardá tus fórmulas favoritas acá.
            </span>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-3">
            {recipes.slice(0, 3).map((rec) => (
              <div
                key={rec.id}
                className="rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] p-3.5 space-y-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-9 w-9 rounded-lg border border-[#E5E5E5] shrink-0 flex items-center justify-center font-mono text-[9px]"
                    style={{
                      backgroundColor: rec.predictedHex,
                      color: getContrastTextColor(rec.predictedHex),
                    }}
                  >
                    {WATER_CONSISTENCY_META[rec.waterLevel].label}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#171717] truncate">
                      {rec.title}
                    </p>
                    <p className="text-[11px] text-[#737373] truncate">
                      {rec.ingredients
                        .map((i) => `${i.spanishName} ${i.percentage}%`)
                        .join(" · ")}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
