"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AlertCircle, BookmarkPlus, Check, Compass } from "lucide-react";
import { useStudioStore } from "@/store/useStudioStore";
import {
  analyzePairMixing,
  getColorMetrics,
} from "@/lib/color/colorAnalysis";
import { cn, getContrastTextColor } from "@/lib/utils";
import type { UserPigment } from "@/types/studio";

type HarmonyRule =
  | "none"
  | "analogous"
  | "complementary"
  | "split"
  | "triad";

const HARMONY_RULES: Array<{ id: HarmonyRule; label: string; desc: string }> = [
  { id: "none", label: "Libre", desc: "Compará cualquier par de tu caja." },
  {
    id: "analogous",
    label: "Análogos (±35°)",
    desc: "Vecinos en la rueda: casi nunca se mutean y dan transiciones luminosas.",
  },
  {
    id: "complementary",
    label: "Complementario (180°)",
    desc: "Opuestos exactos: se neutralizan para sombras vivas o contrastan al lado.",
  },
  {
    id: "split",
    label: "Comp. Dividido (±150°)",
    desc: "Contraste rico pero más suave y armónico que el opuesto directo.",
  },
  {
    id: "triad",
    label: "Tríada (120°)",
    desc: "Tres puntos equilibrados para pintar una obra entera con armonía.",
  },
];

// Colores de referencia de la rueda artística RYB cada 30°
const WHEEL_SEGMENTS = [
  { angle: 0, label: "Rojo", hex: "#E03A2E" },
  { angle: 30, label: "Rojo-Nar", hex: "#EA5F21" },
  { angle: 60, label: "Naranja", hex: "#F28D1A" },
  { angle: 90, label: "Am-Nar", hex: "#F5B818" },
  { angle: 120, label: "Amarillo", hex: "#F2DC1E" },
  { angle: 150, label: "Am-Verd", hex: "#9CC92E" },
  { angle: 180, label: "Verde", hex: "#359643" },
  { angle: 210, label: "Turquesa", hex: "#1B8F85" },
  { angle: 240, label: "Azul", hex: "#1F56B8" },
  { angle: 270, label: "Índigo", hex: "#3E3296" },
  { angle: 300, label: "Violeta", hex: "#73288C" },
  { angle: 330, label: "Magenta", hex: "#C21F69" },
] as const;

const CENTER = 160;
const MAX_R = 114;

function polarToXY(angleDeg: number, radius: number): { x: number; y: number } {
  // 0° arriba (Rojo), sentido horario
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: CENTER + radius * Math.cos(rad),
    y: CENTER + radius * Math.sin(rad),
  };
}

function pigmentCoords(p: UserPigment): {
  angle: number;
  radius: number;
  x: number;
  y: number;
  chroma: number;
} {
  const m = getColorMetrics(p.masstoneHex);
  // Radio proporcional a la saturación perceptual (chroma 0..90 -> r 16..MAX_R)
  const normChroma = Math.min(1, Math.max(0.08, m.chroma / 86));
  const radius = 14 + normChroma * (MAX_R - 18);
  const { x, y } = polarToXY(m.artistAngle, radius);
  return { angle: m.artistAngle, radius, x, y, chroma: m.chroma };
}

export function ColorWheelStudio() {
  const palette = useStudioStore((s) => s.palette);
  const saveRecipe = useStudioStore((s) => s.saveRecipe);

  const activePigments = useMemo(
    () => palette.filter((p) => p.isActiveForMixing),
    [palette]
  );

  const [primaryId, setPrimaryId] = useState<string>("");
  const [secondaryId, setSecondaryId] = useState<string>("");
  const [harmony, setHarmony] = useState<HarmonyRule>("analogous");
  const [savedNow, setSavedNow] = useState(false);

  const points = useMemo(
    () =>
      activePigments.map((pigment) => ({
        pigment,
        ...pigmentCoords(pigment),
      })),
    [activePigments]
  );

  useEffect(() => {
    if (activePigments.length === 0) return;
    if (!activePigments.some((p) => p.id === primaryId)) {
      setPrimaryId(activePigments[0].id);
    }
    if (
      activePigments.length > 1 &&
      (!activePigments.some((p) => p.id === secondaryId) ||
        secondaryId === primaryId)
    ) {
      const other =
        activePigments.find((p) => p.id !== activePigments[0].id) ??
        activePigments[0];
      setSecondaryId(other.id);
    }
  }, [activePigments, primaryId, secondaryId]);

  const primaryPoint = points.find((pt) => pt.pigment.id === primaryId) ?? points[0];
  const secondaryPoint =
    points.find((pt) => pt.pigment.id === secondaryId && pt.pigment.id !== primaryPoint?.pigment.id) ??
    points[1] ??
    null;

  // Polígono de alcance (gamut) aproximado ordenando puntos por ángulo
  const gamutPolygonPoints = useMemo(() => {
    if (points.length < 3) return "";
    const sorted = [...points].sort((a, b) => a.angle - b.angle);
    return sorted.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(" ");
  }, [points]);

  // Análisis de mezcla Kubelka-Munk entre A y B
  const pairAnalysis = useMemo(() => {
    if (!primaryPoint || !secondaryPoint) return null;
    return analyzePairMixing(primaryPoint.pigment, secondaryPoint.pigment, 0.35);
  }, [primaryPoint, secondaryPoint]);

  // Puntos de la cuerda real de mezcla en la rueda
  const mixCurvePoints = useMemo(() => {
    if (!pairAnalysis) return "";
    return pairAnalysis.steps
      .map((step) => {
        const normChroma = Math.min(1, Math.max(0.05, step.chroma / 86));
        const r = 12 + normChroma * (MAX_R - 18);
        const { x, y } = polarToXY(step.artistAngle, r);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");
  }, [pairAnalysis]);

  // Guías de armonía según el pigmento A
  const harmonyGuides = useMemo(() => {
    if (!primaryPoint || harmony === "none") return [];
    const base = primaryPoint.angle;
    const angles: number[] = [];
    if (harmony === "analogous") angles.push(base - 35, base + 35);
    else if (harmony === "complementary") angles.push(base + 180);
    else if (harmony === "split") angles.push(base + 150, base + 210);
    else if (harmony === "triad") angles.push(base + 120, base + 240);
    return angles.map((a) => polarToXY(a, MAX_R + 6));
  }, [primaryPoint, harmony]);

  if (activePigments.length === 0) {
    return (
      <div className="rounded-2xl border border-[#E5E5E5] bg-[#F7F7F7] p-8 text-center space-y-3">
        <AlertCircle className="h-6 w-6 text-[#525252] mx-auto" />
        <h2 className="text-base font-semibold text-[#171717]">
          Activá tus pigmentos para ver la Rueda Cromática
        </h2>
        <p className="text-sm text-[#525252] max-w-md mx-auto">
          Ubicamos tus pastillas reales sobre la rueda artística para mostrarte
          qué mezclas quedan limpias y cuáles se mutean hacia sombras.
        </p>
        <Link
          href="/paleta"
          className="inline-flex items-center justify-center rounded-lg bg-[#171717] px-4 py-2.5 text-xs font-medium text-[#FFFFFF]"
        >
          Ir a Mi Paleta
        </Link>
      </div>
    );
  }

  const handleSaveMidpoint = async () => {
    if (!pairAnalysis) return;
    await saveRecipe({
      title: `${pairAnalysis.p1.spanishName} + ${pairAnalysis.p2.spanishName} (50/50)`,
      category: "Rueda Cromática",
      targetHex: pairAnalysis.midpointHex,
      predictedHex: pairAnalysis.midpointHex,
      waterLevel: "milk",
      ingredients: [
        {
          pigmentId: pairAnalysis.p1.id,
          name: pairAnalysis.p1.name,
          spanishName: pairAnalysis.p1.spanishName,
          hex: pairAnalysis.p1.masstoneHex,
          percentage: 50,
        },
        {
          pigmentId: pairAnalysis.p2.id,
          name: pairAnalysis.p2.name,
          spanishName: pairAnalysis.p2.spanishName,
          hex: pairAnalysis.p2.masstoneHex,
          percentage: 50,
        },
      ],
      notes: `${pairAnalysis.verdictTitle}. ${pairAnalysis.recommendedUse}`,
    });
    setSavedNow(true);
  };

  return (
    <div className="space-y-5">
      {/* Reglas de armonía */}
      <div className="rounded-xl border border-[#E5E5E5] bg-[#F7F7F7] p-4 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#171717]">
            <Compass className="h-4 w-4" />
            Guía de Armonía desde tu Color A
          </span>
          <span className="text-[11px] text-[#737373]">
            Borde = color limpio · Centro = neutro / muteado
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {HARMONY_RULES.map((rule) => (
            <button
              key={rule.id}
              type="button"
              onClick={() => setHarmony(rule.id)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                harmony === rule.id
                  ? "border-[#171717] bg-[#171717] text-[#FFFFFF]"
                  : "border-[#E5E5E5] bg-[#FFFFFF] text-[#525252]"
              )}
            >
              {rule.label}
            </button>
          ))}
        </div>
        <p className="text-xs text-[#525252]">
          {HARMONY_RULES.find((r) => r.id === harmony)?.desc}
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-12 items-start">
        {/* Rueda SVG interactiva */}
        <div className="lg:col-span-6 rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-4 flex flex-col items-center">
          <svg
            viewBox="0 0 320 320"
            className="w-full max-w-[340px] h-auto select-none"
            aria-label="Rueda cromática artística de tu paleta"
          >
            {/* Anillos de saturación */}
            <circle
              cx={CENTER}
              cy={CENTER}
              r={MAX_R}
              fill="#FAFAFA"
              stroke="#E5E5E5"
              strokeWidth={1}
            />
            <circle
              cx={CENTER}
              cy={CENTER}
              r={MAX_R * 0.65}
              fill="none"
              stroke="#E5E5E5"
              strokeDasharray="3 3"
              strokeWidth={1}
            />
            <circle
              cx={CENTER}
              cy={CENTER}
              r={MAX_R * 0.3}
              fill="#F0F0F0"
              fillOpacity={0.6}
              stroke="#E5E5E5"
              strokeDasharray="2 2"
              strokeWidth={1}
            />

            {/* Anillo exterior de 12 referencias cromáticas */}
            {WHEEL_SEGMENTS.map((seg) => {
              const pDot = polarToXY(seg.angle, MAX_R + 14);
              const pText = polarToXY(seg.angle, MAX_R + 30);
              return (
                <g key={seg.label}>
                  <circle
                    cx={pDot.x}
                    cy={pDot.y}
                    r={6}
                    fill={seg.hex}
                    stroke="#E5E5E5"
                    strokeWidth={1}
                  />
                  <text
                    x={pText.x}
                    y={pText.y}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize={8}
                    fill="#737373"
                  >
                    {seg.label}
                  </text>
                </g>
              );
            })}

            {/* Polígono de alcance de tu paleta */}
            {gamutPolygonPoints ? (
              <polygon
                points={gamutPolygonPoints}
                fill="#171717"
                fillOpacity={0.04}
                stroke="#A3A3A3"
                strokeWidth={1}
                strokeDasharray="3 3"
              />
            ) : null}

            {/* Líneas de guía armónica */}
            {primaryPoint &&
              harmonyGuides.map((target, idx) => (
                <line
                  key={`guide-${idx}`}
                  x1={primaryPoint.x}
                  y1={primaryPoint.y}
                  x2={target.x}
                  y2={target.y}
                  stroke="#525252"
                  strokeWidth={1.2}
                  strokeDasharray="4 3"
                />
              ))}

            {/* Cuerda real Kubelka-Munk entre A y B */}
            {mixCurvePoints ? (
              <polyline
                points={mixCurvePoints}
                fill="none"
                stroke="#171717"
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : null}

            {/* Puntos de pigmentos activos */}
            {points.map((pt) => {
              const isA = pt.pigment.id === primaryPoint?.pigment.id;
              const isB = pt.pigment.id === secondaryPoint?.pigment.id;
              return (
                <g
                  key={pt.pigment.id}
                  onClick={() => {
                    if (isA) return;
                    if (!primaryPoint) setPrimaryId(pt.pigment.id);
                    else setSecondaryId(pt.pigment.id);
                    setSavedNow(false);
                  }}
                  className="cursor-pointer"
                >
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isA || isB ? 10 : 7.5}
                    fill={pt.pigment.masstoneHex}
                    stroke={isA || isB ? "#171717" : "#FFFFFF"}
                    strokeWidth={isA || isB ? 2.5 : 1.5}
                  />
                  {isA || isB ? (
                    <text
                      x={pt.x}
                      y={pt.y + 0.5}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize={8.5}
                      fontWeight={700}
                      fill={getContrastTextColor(pt.pigment.masstoneHex)}
                    >
                      {isA ? "A" : "B"}
                    </text>
                  ) : null}
                </g>
              );
            })}
          </svg>

          <p className="text-[11px] text-[#737373] text-center mt-1">
            Si la línea negra entre <strong>A</strong> y <strong>B</strong>{" "}
            pasa cerca del centro gris, esos colores se mutean entre sí. Si
            bordea por fuera, mezclan limpio.
          </p>
        </div>

        {/* Panel derecho: Selectores A/B + Diagnóstico de Mezcla */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-4 grid gap-3 sm:grid-cols-2">
            <label className="block space-y-1">
              <span className="text-[11px] font-semibold text-[#171717]">
                Pigmento A (principal)
              </span>
              <select
                value={primaryPoint?.pigment.id ?? ""}
                onChange={(e) => {
                  setPrimaryId(e.target.value);
                  setSavedNow(false);
                }}
                className="w-full rounded-lg border border-[#E5E5E5] bg-[#F7F7F7] px-2.5 py-2 text-xs text-[#171717]"
              >
                {activePigments.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.spanishName}
                  </option>
                ))}
              </select>
            </label>

            {activePigments.length > 1 ? (
              <label className="block space-y-1">
                <span className="text-[11px] font-semibold text-[#171717]">
                  Pigmento B (para comparar)
                </span>
                <select
                  value={secondaryPoint?.pigment.id ?? ""}
                  onChange={(e) => {
                    setSecondaryId(e.target.value);
                    setSavedNow(false);
                  }}
                  className="w-full rounded-lg border border-[#E5E5E5] bg-[#F7F7F7] px-2.5 py-2 text-xs text-[#171717]"
                >
                  {activePigments
                    .filter((p) => p.id !== primaryPoint?.pigment.id)
                    .map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.spanishName}
                      </option>
                    ))}
                </select>
              </label>
            ) : null}
          </div>

          {pairAnalysis ? (
            <div className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span
                    className={cn(
                      "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
                      pairAnalysis.verdict === "vibrante"
                        ? "border-[#171717] bg-[#171717] text-[#FFFFFF]"
                        : pairAnalysis.verdict === "natural"
                          ? "border-[#E5E5E5] bg-[#F7F7F7] text-[#171717]"
                          : "border-[#D4D4D4] bg-[#F0F0F0] text-[#525252]"
                    )}
                  >
                    {pairAnalysis.verdictTitle}
                  </span>
                  <h3 className="mt-2 text-sm font-semibold text-[#171717]">
                    {pairAnalysis.p1.spanishName} ↔{" "}
                    {pairAnalysis.p2.spanishName}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => void handleSaveMidpoint()}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#E5E5E5] bg-[#F7F7F7] px-3 py-1.5 text-xs font-medium text-[#171717] hover:bg-[#F0F0F0] shrink-0 cursor-pointer"
                >
                  {savedNow ? (
                    <>
                      <Check className="h-3.5 w-3.5" /> Guardada
                    </>
                  ) : (
                    <>
                      <BookmarkPlus className="h-3.5 w-3.5" /> Guardar 50/50
                    </>
                  )}
                </button>
              </div>

              {/* Tira de 7 pasos reales */}
              <div className="space-y-1.5">
                <div className="grid grid-cols-7 gap-1">
                  {pairAnalysis.steps.map((step, i) => (
                    <div
                      key={i}
                      className="h-14 rounded-lg border border-[#E5E5E5] p-1 flex flex-col justify-end text-center"
                      style={{
                        backgroundColor: step.hex,
                        color: getContrastTextColor(step.hex),
                      }}
                    >
                      <span className="text-[9px] font-mono font-semibold">
                        {step.p1Pct}/{step.p2Pct}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between text-[10px] text-[#737373]">
                  <span>100% {pairAnalysis.p1.spanishName}</span>
                  <span>50 / 50</span>
                  <span>100% {pairAnalysis.p2.spanishName}</span>
                </div>
              </div>

              <p className="text-xs text-[#525252] leading-relaxed">
                {pairAnalysis.explanation}
              </p>

              <div className="rounded-xl border border-[#E5E5E5] bg-[#F7F7F7] p-3 text-xs text-[#171717]">
                <strong>Cómo aprovecharlo al pintar:</strong>{" "}
                {pairAnalysis.recommendedUse}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-[#E5E5E5] bg-[#F7F7F7] p-5 text-xs text-[#525252]">
              Activá al menos 2 pigmentos en Mi Paleta para analizar pares en la
              rueda cromática.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
