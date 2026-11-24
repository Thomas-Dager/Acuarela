"use client";

import Link from "next/link";
import { CheckCircle2, Circle, Clock, ArrowRight } from "lucide-react";
import { CAMPUS_LESSONS } from "@/data/campus-lessons";
import { PRACTICE_REFERENCES } from "@/data/practice-references";
import { useStudioStore } from "@/store/useStudioStore";
import { cn } from "@/lib/utils";

const LEVELS = [
  {
    level: 0 as const,
    title: "Nivel 0 · Tu Primer Día",
    description:
      "Preparar la mesa, despertar tus pastillas y conocer cómo se ven tus colores al secar.",
  },
  {
    level: 1 as const,
    title: "Nivel 1 · Agua y Lavados",
    description:
      "Dominar lavados planos, degradados de cielo, húmedo sobre húmedo y control de bordes.",
  },
  {
    level: 2 as const,
    title: "Nivel 2 · Teoría del Color",
    description:
      "Cálidos y fríos, sombras luminosas sin negro, veladuras transparentes y Paleta Limitada.",
  },
  {
    level: 3 as const,
    title: "Nivel 3 · Volumen y Texturas",
    description:
      "Reservar el blanco del papel, pintar en 3 valores, levantamiento y pincel seco.",
  },
];

export function LearningPath() {
  const progress = useStudioStore((s) => s.progress);

  const isDone = (itemType: "lesson" | "reference", slug: string) =>
    progress.some(
      (p) => p.itemType === itemType && p.itemSlug === slug && p.completed
    );

  return (
    <div className="space-y-6">
      {LEVELS.map((lvl) => {
        const lessons = CAMPUS_LESSONS.filter((l) => l.level === lvl.level);
        const refs = PRACTICE_REFERENCES.filter((r) => r.level === lvl.level);
        const completedInLevel =
          lessons.filter((l) => isDone("lesson", l.slug)).length +
          refs.filter((r) => isDone("reference", r.slug)).length;
        const totalInLevel = lessons.length + refs.length;

        return (
          <section
            key={lvl.level}
            className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-5 space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#E5E5E5]">
              <div>
                <h2 className="text-base font-semibold text-[#171717]">
                  {lvl.title}
                </h2>
                <p className="text-xs text-[#525252] mt-0.5">
                  {lvl.description}
                </p>
              </div>
              <span className="inline-flex items-center rounded-full border border-[#E5E5E5] bg-[#F7F7F7] px-3 py-1 text-xs font-mono text-[#171717] self-start sm:self-center">
                {completedInLevel}/{totalInLevel} completado
              </span>
            </div>

            {/* Lecciones del nivel */}
            <div className="space-y-2">
              <p className="text-[11px] font-medium uppercase tracking-wider text-[#737373]">
                Lecciones prácticas
              </p>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {lessons.map((lesson) => {
                  const done = isDone("lesson", lesson.slug);
                  return (
                    <Link
                      key={lesson.slug}
                      href={`/campus/lecciones/${lesson.slug}`}
                      className={cn(
                        "rounded-xl border p-3.5 flex items-start justify-between gap-3 transition-colors",
                        done
                          ? "border-[#E5E5E5] bg-[#F7F7F7]"
                          : "border-[#E5E5E5] bg-[#FFFFFF] hover:bg-[#F7F7F7]"
                      )}
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        {done ? (
                          <CheckCircle2 className="h-4 w-4 text-[#171717] shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="h-4 w-4 text-[#A3A3A3] shrink-0 mt-0.5" />
                        )}
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#171717] leading-snug">
                            {lesson.title}
                          </p>
                          <p className="text-xs text-[#525252] mt-0.5 line-clamp-2">
                            {lesson.subtitle}
                          </p>
                          <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] text-[#737373]">
                            <Clock className="h-3 w-3" /> {lesson.durationMinutes}{" "}
                            min
                          </span>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-[#737373] shrink-0 mt-0.5" />
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Referencias guiadas del nivel */}
            {refs.length > 0 ? (
              <div className="space-y-2 pt-2">
                <p className="text-[11px] font-medium uppercase tracking-wider text-[#737373]">
                  Referencias para pintar paso a paso
                </p>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {refs.map((ref) => {
                    const done = isDone("reference", ref.slug);
                    return (
                      <Link
                        key={ref.slug}
                        href={`/campus/referencias/${ref.slug}`}
                        className="group rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] overflow-hidden hover:border-[#171717] transition-colors flex flex-col"
                      >
                        <div className="h-32 bg-[#FAFAFA] border-b border-[#E5E5E5] relative overflow-hidden">
                          <img
                            src={ref.imagePath}
                            alt={ref.title}
                            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform"
                          />
                          {done ? (
                            <span className="absolute top-2 right-2 inline-flex items-center gap-1 rounded-full bg-[#171717] px-2 py-0.5 text-[10px] font-medium text-[#FFFFFF]">
                              <CheckCircle2 className="h-3 w-3" /> Pintada
                            </span>
                          ) : null}
                        </div>
                        <div className="p-3 space-y-1">
                          <span className="text-[10px] font-medium uppercase tracking-wider text-[#737373]">
                            {ref.category}
                          </span>
                          <p className="text-sm font-semibold text-[#171717]">
                            {ref.title}
                          </p>
                          <p className="text-xs text-[#525252] line-clamp-2">
                            {ref.summary}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </section>
        );
      })}
    </div>
  );
}
