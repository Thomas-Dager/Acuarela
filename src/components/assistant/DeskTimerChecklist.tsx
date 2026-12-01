"use client";

import { useEffect, useState } from "react";
import { Play, Pause, RotateCcw, Timer, CheckCircle2 } from "lucide-react";
import { PRE_LAYER_CHECKLIST } from "@/data/practice-assistant-data";
import { cn } from "@/lib/utils";

const TIMER_PRESETS = [
  { label: "1 min (capa fina)", seconds: 60 },
  { label: "2 min (lavado medio)", seconds: 120 },
  { label: "4 min (papel muy húmedo)", seconds: 240 },
  { label: "6 min (algodón empapado)", seconds: 360 },
] as const;

export function DeskTimerChecklist() {
  const [totalSeconds, setTotalSeconds] = useState(120);
  const [secondsLeft, setSecondsLeft] = useState(120);
  const [running, setRunning] = useState(false);
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  const isFinished = secondsLeft === 0;

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="grid gap-5 lg:grid-cols-12 items-start">
      {/* Temporizador de secado */}
      <section className="lg:col-span-5 rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Timer className="h-4 w-4 text-[#171717]" />
          <h2 className="text-sm font-semibold text-[#171717]">
            Timer de Secado entre Capas
          </h2>
        </div>
        <p className="text-xs text-[#525252]">
          Evitá coliflores y levantamientos por apurarte antes de que la capa
          anterior termine de secar.
        </p>

        <div className="rounded-xl border border-[#E5E5E5] bg-[#F7F7F7] p-6 text-center space-y-2">
          <p className="font-mono text-4xl font-semibold tracking-tight text-[#171717]">
            {mins}:{secs}
          </p>
          <p className="text-xs text-[#525252]">
            {isFinished
              ? "¡Tiempo cumplido! Tocá con el dorso de la mano: si ya no se siente frío, podés pintar encima."
              : running
                ? "Dejá reposar el papel sin tocar la capa húmeda..."
                : "Elegí la humedad de tu capa y dale Play mientras ordenás tu pincel."}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {TIMER_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setRunning(false);
                setTotalSeconds(preset.seconds);
                setSecondsLeft(preset.seconds);
              }}
              className={cn(
                "rounded-lg border px-2.5 py-2 text-[11px] font-medium transition-colors cursor-pointer",
                totalSeconds === preset.seconds
                  ? "border-[#171717] bg-[#F0F0F0] text-[#171717]"
                  : "border-[#E5E5E5] bg-[#FFFFFF] text-[#525252]"
              )}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            disabled={isFinished}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#171717] px-4 py-2.5 text-xs font-medium text-[#FFFFFF] hover:bg-[#2E2E2E] disabled:opacity-40 cursor-pointer"
          >
            {running ? (
              <>
                <Pause className="h-4 w-4" /> Pausar
              </>
            ) : (
              <>
                <Play className="h-4 w-4" /> Iniciar
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setSecondsLeft(totalSeconds);
            }}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] px-4 py-2.5 text-xs font-medium text-[#171717] hover:bg-[#F7F7F7] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" /> Reiniciar
          </button>
        </div>
      </section>

      {/* Checklist Pre-Capa */}
      <section className="lg:col-span-7 rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-[#171717]">
              Checklist de 10 segundos antes de la siguiente capa
            </h2>
            <p className="text-xs text-[#525252] mt-0.5">
              Un repaso rápido en mesa previene el 90% de los accidentes en
              acuarela.
            </p>
          </div>
          {checkedIds.length > 0 ? (
            <button
              type="button"
              onClick={() => setCheckedIds([])}
              className="text-xs text-[#525252] underline cursor-pointer"
            >
              Resetear
            </button>
          ) : null}
        </div>

        <div className="space-y-2.5">
          {PRE_LAYER_CHECKLIST.map((item) => {
            const done = checkedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleCheck(item.id)}
                className={cn(
                  "w-full rounded-xl border p-3.5 text-left flex items-start gap-3 transition-colors cursor-pointer",
                  done
                    ? "border-[#171717] bg-[#F7F7F7]"
                    : "border-[#E5E5E5] bg-[#FFFFFF] hover:bg-[#F7F7F7]/60"
                )}
              >
                <CheckCircle2
                  className={cn(
                    "h-4 w-4 shrink-0 mt-0.5",
                    done ? "text-[#171717]" : "text-[#A3A3A3]"
                  )}
                />
                <div className="space-y-0.5">
                  <p className="text-xs font-semibold text-[#171717]">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#525252] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
