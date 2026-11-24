"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Clock, Droplets, Save } from "lucide-react";
import type { CampusLesson } from "@/types/studio";
import { useStudioStore } from "@/store/useStudioStore";
import { cn, WATER_CONSISTENCY_META } from "@/lib/utils";

export function LessonDetailView({ lesson }: { lesson: CampusLesson }) {
  const progress = useStudioStore((s) => s.progress);
  const upsertProgress = useStudioStore((s) => s.upsertProgress);

  const savedEntry = progress.find(
    (p) => p.itemType === "lesson" && p.itemSlug === lesson.slug
  );

  const [completed, setCompleted] = useState(false);
  const [notes, setNotes] = useState("");
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    if (savedEntry) {
      setCompleted(savedEntry.completed);
      setNotes(savedEntry.notes);
    }
  }, [savedEntry]);

  const handleToggleCompleted = async () => {
    const next = !completed;
    setCompleted(next);
    await upsertProgress({
      itemType: "lesson",
      itemSlug: lesson.slug,
      completed: next,
      notes,
    });
  };

  const handleSaveNotes = async () => {
    await upsertProgress({
      itemType: "lesson",
      itemSlug: lesson.slug,
      completed,
      notes,
    });
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  const waterMeta = WATER_CONSISTENCY_META[lesson.waterConsistencyFocus];

  return (
    <div className="space-y-6">
      <Link
        href="/campus"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#525252] hover:text-[#171717]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Volver al Campus
      </Link>

      <header className="pb-6 border-b border-[#E5E5E5] flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <span className="inline-flex items-center rounded-full border border-[#E5E5E5] bg-[#F7F7F7] px-2.5 py-0.5 text-[11px] font-medium text-[#525252]">
            {lesson.levelLabel}
          </span>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#171717]">
            {lesson.title}
          </h1>
          <p className="text-sm text-[#525252] max-w-2xl">{lesson.subtitle}</p>
          <div className="flex flex-wrap gap-3 pt-1 text-xs text-[#525252]">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> {lesson.durationMinutes} min
            </span>
            <span className="inline-flex items-center gap-1">
              <Droplets className="h-3.5 w-3.5" /> Foco agua:{" "}
              <strong className="text-[#171717]">{waterMeta.label}</strong>
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void handleToggleCompleted()}
          className={cn(
            "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-medium transition-colors shrink-0 cursor-pointer",
            completed
              ? "border border-[#171717] bg-[#171717] text-[#FFFFFF]"
              : "border border-[#E5E5E5] bg-[#FFFFFF] text-[#171717] hover:bg-[#F7F7F7]"
          )}
        >
          <CheckCircle2 className="h-4 w-4" />
          {completed ? "Lección completada" : "Marcar como completada"}
        </button>
      </header>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-5">
          <section className="rounded-2xl border border-[#E5E5E5] bg-[#F7F7F7] p-5">
            <p className="text-sm text-[#171717] leading-relaxed">
              {lesson.summary}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-sm font-semibold text-[#171717]">
              Paso a paso
            </h2>
            <div className="space-y-3">
              {lesson.steps.map((step, i) => (
                <div
                  key={step.title}
                  className="rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] p-4 flex gap-3.5"
                >
                  <span className="h-6 w-6 rounded-full bg-[#171717] text-[#FFFFFF] text-xs font-semibold flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-sm font-semibold text-[#171717]">
                      {step.title}
                    </h3>
                    <p className="text-xs text-[#525252] leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-[#171717] bg-[#FFFFFF] p-5 space-y-2">
            <h2 className="text-sm font-semibold text-[#171717]">
              Ejercicio práctico de hoy
            </h2>
            <p className="text-xs text-[#525252] leading-relaxed">
              {lesson.practiceExercise}
            </p>
          </section>
        </div>

        <aside className="lg:col-span-4 space-y-4">
          <div className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-4 space-y-2.5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#737373]">
              Qué vas a necesitar
            </h2>
            <ul className="space-y-1.5">
              {lesson.materialsNeeded.map((mat) => (
                <li
                  key={mat}
                  className="text-xs text-[#171717] flex items-start gap-2"
                >
                  <span className="text-[#737373]">•</span>
                  <span>{mat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E5E5E5] bg-[#F7F7F7] p-4 space-y-1.5">
            <h2 className="text-xs font-semibold text-[#171717]">
              Consejo de oro
            </h2>
            <p className="text-xs text-[#525252] leading-relaxed">
              {lesson.goldenTip}
            </p>
          </div>

          <div className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-4 space-y-1.5">
            <h2 className="text-xs font-semibold text-[#171717]">
              Error común a evitar
            </h2>
            <p className="text-xs text-[#525252] leading-relaxed">
              {lesson.commonMistake}
            </p>
          </div>

          {/* Nota personal */}
          <div className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-4 space-y-3">
            <h2 className="text-xs font-semibold text-[#171717]">
              Tus notas de práctica
            </h2>
            <textarea
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ej: me salió mejor inclinando un poco el papel..."
              className="w-full rounded-lg border border-[#E5E5E5] bg-[#F7F7F7] p-2.5 text-xs text-[#171717] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#171717]"
            />
            <button
              type="button"
              onClick={() => void handleSaveNotes()}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-[#F7F7F7] px-3 py-2 text-xs font-medium text-[#171717] hover:bg-[#F0F0F0] cursor-pointer"
            >
              <Save className="h-3.5 w-3.5" />
              {savedToast ? "Nota guardada" : "Guardar nota"}
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
