"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock } from "lucide-react";
import { CAMPUS_LESSONS } from "@/data/campus-lessons";
import { PRACTICE_REFERENCES } from "@/data/practice-references";
import { useStudioStore } from "@/store/useStudioStore";
import { cn } from "@/lib/utils";

type TypeFilter = "Todo" | "Tecnicas" | "Teoria del Color" | "Referencias";
type LevelFilter = "Todos" | 0 | 1 | 2 | 3;

export function LibraryGrid() {
  const progress = useStudioStore((s) => s.progress);
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("Todo");
  const [levelFilter, setLevelFilter] = useState<LevelFilter>("Todos");

  const isDone = (itemType: "lesson" | "reference", slug: string) =>
    progress.some(
      (p) => p.itemType === itemType && p.itemSlug === slug && p.completed
    );

  const filteredLessons = useMemo(() => {
    if (typeFilter === "Referencias") return [];
    return CAMPUS_LESSONS.filter((l) => {
      if (typeFilter !== "Todo" && l.category !== typeFilter) return false;
      if (levelFilter !== "Todos" && l.level !== levelFilter) return false;
      return true;
    });
  }, [typeFilter, levelFilter]);

  const filteredRefs = useMemo(() => {
    if (typeFilter === "Tecnicas" || typeFilter === "Teoria del Color") {
      return [];
    }
    return PRACTICE_REFERENCES.filter((r) => {
      if (levelFilter !== "Todos" && r.level !== levelFilter) return false;
      return true;
    });
  }, [typeFilter, levelFilter]);

  return (
    <div className="space-y-5">
      {/* Filtros */}
      <div className="rounded-xl border border-[#E5E5E5] bg-[#F7F7F7] p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {(["Todo", "Tecnicas", "Teoria del Color", "Referencias"] as const).map(
            (t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTypeFilter(t)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                  typeFilter === t
                    ? "border-[#171717] bg-[#171717] text-[#FFFFFF]"
                    : "border-[#E5E5E5] bg-[#FFFFFF] text-[#525252]"
                )}
              >
                {t === "Tecnicas"
                  ? "Técnicas"
                  : t === "Teoria del Color"
                    ? "Teoría del Color"
                    : t}
              </button>
            )
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: "Todos", label: "Todos niveles" },
              { id: 0, label: "Nivel 0" },
              { id: 1, label: "Nivel 1" },
              { id: 2, label: "Nivel 2" },
              { id: 3, label: "Nivel 3" },
            ] as const
          ).map((lv) => (
            <button
              key={String(lv.id)}
              type="button"
              onClick={() => setLevelFilter(lv.id)}
              className={cn(
                "rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                levelFilter === lv.id
                  ? "border-[#171717] bg-[#F0F0F0] text-[#171717]"
                  : "border-[#E5E5E5] bg-[#FFFFFF] text-[#737373]"
              )}
            >
              {lv.label}
            </button>
          ))}
        </div>
      </div>

      {/* Referencias */}
      {filteredRefs.length > 0 ? (
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-[#171717]">
            Referencias de práctica ({filteredRefs.length})
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredRefs.map((ref) => {
              const done = isDone("reference", ref.slug);
              return (
                <Link
                  key={ref.slug}
                  href={`/campus/referencias/${ref.slug}`}
                  className="rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] overflow-hidden hover:border-[#171717] transition-colors flex flex-col"
                >
                  <div className="h-36 bg-[#FAFAFA] border-b border-[#E5E5E5] relative">
                    <img
                      src={ref.imagePath}
                      alt={ref.title}
                      className="w-full h-full object-cover"
                    />
                    {done ? (
                      <span className="absolute top-2 right-2 inline-flex items-center gap-1 rounded-full bg-[#171717] px-2 py-0.5 text-[10px] font-medium text-[#FFFFFF]">
                        <CheckCircle2 className="h-3 w-3" /> Pintada
                      </span>
                    ) : null}
                  </div>
                  <div className="p-3.5 space-y-1.5">
                    <div className="flex items-center justify-between text-[10px] text-[#737373]">
                      <span className="uppercase tracking-wider font-medium">
                        {ref.category}
                      </span>
                      <span>Nivel {ref.level}</span>
                    </div>
                    <h3 className="text-sm font-semibold text-[#171717]">
                      {ref.title}
                    </h3>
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

      {/* Lecciones */}
      {filteredLessons.length > 0 ? (
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-[#171717]">
            Lecciones ({filteredLessons.length})
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {filteredLessons.map((lesson) => {
              const done = isDone("lesson", lesson.slug);
              return (
                <Link
                  key={lesson.slug}
                  href={`/campus/lecciones/${lesson.slug}`}
                  className="rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] p-4 hover:border-[#171717] transition-colors flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#737373]">
                      <span>
                        {lesson.levelLabel} ·{" "}
                        {lesson.category === "Tecnicas"
                          ? "Técnicas"
                          : "Teoría del Color"}
                      </span>
                      {done ? (
                        <CheckCircle2 className="h-4 w-4 text-[#171717]" />
                      ) : null}
                    </div>
                    <h3 className="text-sm font-semibold text-[#171717]">
                      {lesson.title}
                    </h3>
                    <p className="text-xs text-[#525252] leading-relaxed">
                      {lesson.summary}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-[#737373]">
                    <Clock className="h-3 w-3" /> {lesson.durationMinutes} min
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
