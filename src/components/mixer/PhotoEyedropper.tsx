"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Upload, BookmarkPlus, Check, Pipette, AlertCircle } from "lucide-react";
import { useStudioStore } from "@/store/useStudioStore";
import { solveColorRecipes } from "@/lib/color/recipeSolver";
import { rgbToHex } from "@/lib/color/deltaE";
import { cn, getContrastTextColor, WATER_CONSISTENCY_META } from "@/lib/utils";

const SAMPLE_IMAGES = [
  { label: "Limones al sol", url: "/references/limones-simples.svg" },
  { label: "Lago de montaña", url: "/references/lago-montana.svg" },
  { label: "Ramo botánico", url: "/references/hojas-eucalipto.svg" },
  { label: "Taza de cerámica", url: "/references/taza-ceramica.svg" },
];

interface SampledPoint {
  hex: string;
  label: string;
}

export function PhotoEyedropper({ initialImageUrl }: { initialImageUrl?: string | null }) {
  const palette = useStudioStore((s) => s.palette);
  const eyedropperImageUrl = useStudioStore((s) => s.eyedropperImageUrl);
  const setEyedropperImageUrl = useStudioStore((s) => s.setEyedropperImageUrl);
  const saveRecipe = useStudioStore((s) => s.saveRecipe);

  const activePigments = useMemo(
    () => palette.filter((p) => p.isActiveForMixing),
    [palette]
  );

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const loupeCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [imageSrc, setImageSrc] = useState<string>(
    initialImageUrl || eyedropperImageUrl || SAMPLE_IMAGES[0].url
  );
  const [pickedHex, setPickedHex] = useState<string>("#4E8F38");
  const [loupeState, setLoupeState] = useState<{
    visible: boolean;
    clientX: number;
    clientY: number;
    canvasX: number;
    canvasY: number;
    isTouch: boolean;
  } | null>(null);
  const [sampledPalette, setSampledPalette] = useState<SampledPoint[]>([]);
  const [savedNow, setSavedNow] = useState(false);

  useEffect(() => {
    if (initialImageUrl) {
      setImageSrc(initialImageUrl);
    } else if (eyedropperImageUrl) {
      setImageSrc(eyedropperImageUrl);
      setEyedropperImageUrl(null);
    }
  }, [initialImageUrl, eyedropperImageUrl, setEyedropperImageUrl]);

  // Cargar y redimensionar imagen en el canvas (máx 1200px para móvil)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !imageSrc) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    let cancelled = false;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (cancelled) return;
      const maxDim = 1200;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const w = Math.max(1, Math.round(img.width * scale));
      const h = Math.max(1, Math.round(img.height * scale));
      canvas.width = w;
      canvas.height = h;
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);

      // Muestrear centro inicial
      const center = ctx.getImageData(
        Math.floor(w / 2),
        Math.floor(h / 2),
        1,
        1
      ).data;
      setPickedHex(rgbToHex({ r: center[0], g: center[1], b: center[2] }));
    };
    img.src = imageSrc;

    return () => {
      cancelled = true;
    };
  }, [imageSrc]);

  const sampleAtPointer = (
    clientX: number,
    clientY: number,
    isTouch: boolean,
    commitSample = false
  ) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const relX = Math.max(0, Math.min(rect.width - 1, clientX - rect.left));
    const relY = Math.max(0, Math.min(rect.height - 1, clientY - rect.top));
    const cx = Math.floor((relX / rect.width) * canvas.width);
    const cy = Math.floor((relY / rect.height) * canvas.height);

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const px = ctx.getImageData(cx, cy, 1, 1).data;
    const hex = rgbToHex({ r: px[0], g: px[1], b: px[2] });
    setPickedHex(hex);
    setSavedNow(false);

    setLoupeState({
      visible: true,
      clientX: relX,
      clientY: relY,
      canvasX: cx,
      canvasY: cy,
      isTouch,
    });

    // Dibujar zoom en lupa
    const loupe = loupeCanvasRef.current;
    if (loupe) {
      const lctx = loupe.getContext("2d");
      if (lctx) {
        lctx.imageSmoothingEnabled = false;
        lctx.clearRect(0, 0, loupe.width, loupe.height);
        const radius = 14;
        lctx.drawImage(
          canvas,
          Math.max(0, cx - radius),
          Math.max(0, cy - radius),
          radius * 2,
          radius * 2,
          0,
          0,
          loupe.width,
          loupe.height
        );
      }
    }

    if (commitSample) {
      setSampledPalette((prev) => {
        if (prev.some((p) => p.hex === hex)) return prev;
        return [{ hex, label: `Muestra ${prev.length + 1}` }, ...prev].slice(
          0,
          8
        );
      });
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setImageSrc(objectUrl);
    setSampledPalette([]);
  };

  const recipes = useMemo(
    () => solveColorRecipes(pickedHex, activePigments, 1),
    [pickedHex, activePigments]
  );
  const topRecipe = recipes[0];

  const handleSave = async () => {
    if (!topRecipe) return;
    await saveRecipe({
      title: `Foto (${pickedHex})`,
      category: "Cuentagotas",
      targetHex: pickedHex,
      predictedHex: topRecipe.predictedHex,
      waterLevel: topRecipe.waterLevel,
      ingredients: topRecipe.ingredients,
      notes: topRecipe.mixingTip,
    });
    setSavedNow(true);
  };

  return (
    <div className="space-y-5">
      {/* Controles de carga de imagen */}
      <div className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-lg bg-[#171717] px-4 py-2 text-xs font-medium text-[#FFFFFF] hover:bg-[#2E2E2E] cursor-pointer"
          >
            <Upload className="h-4 w-4" />
            Subir foto propia
          </button>
          <span className="text-xs text-[#737373]">o probá con una muestra:</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {SAMPLE_IMAGES.map((sample) => (
            <button
              key={sample.url}
              type="button"
              onClick={() => {
                setImageSrc(sample.url);
                setSampledPalette([]);
              }}
              className={cn(
                "rounded-full border px-2.5 py-1 text-[11px] transition-colors cursor-pointer",
                imageSrc === sample.url
                  ? "border-[#171717] bg-[#F0F0F0] font-semibold text-[#171717]"
                  : "border-[#E5E5E5] bg-[#FFFFFF] text-[#525252] hover:bg-[#F7F7F7]"
              )}
            >
              {sample.label}
            </button>
          ))}
        </div>
      </div>

      {/* Área Canvas + Panel de Receta */}
      <div className="grid gap-5 lg:grid-cols-12 items-start">
        <div className="lg:col-span-7 space-y-3">
          <div className="relative rounded-2xl border border-[#E5E5E5] bg-[#F7F7F7] overflow-hidden select-none touch-none">
            <canvas
              ref={canvasRef}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                sampleAtPointer(
                  e.clientX,
                  e.clientY,
                  e.pointerType === "touch",
                  false
                );
              }}
              onPointerMove={(e) => {
                if (e.buttons === 0 && e.pointerType !== "touch") return;
                sampleAtPointer(
                  e.clientX,
                  e.clientY,
                  e.pointerType === "touch",
                  false
                );
              }}
              onPointerUp={(e) => {
                sampleAtPointer(
                  e.clientX,
                  e.clientY,
                  e.pointerType === "touch",
                  true
                );
                setLoupeState(null);
              }}
              onPointerCancel={() => setLoupeState(null)}
              className="w-full h-auto block cursor-crosshair max-h-[60vh] object-contain"
            />

            {/* Lupa circular flotante (desplazada arriba en móvil para que el dedo no tape) */}
            {loupeState?.visible ? (
              <div
                className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full rounded-full border-2 border-[#171717] shadow-lg overflow-hidden bg-[#FFFFFF]"
                style={{
                  left: loupeState.clientX,
                  top: Math.max(88, loupeState.clientY - (loupeState.isTouch ? 52 : 18)),
                  width: 84,
                  height: 84,
                }}
              >
                <canvas
                  ref={loupeCanvasRef}
                  width={84}
                  height={84}
                  className="w-full h-full block"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="h-2.5 w-2.5 rounded-full border border-[#FFFFFF] ring-1 ring-[#171717]" />
                </div>
              </div>
            ) : null}
          </div>
          <p className="text-xs text-[#737373] flex items-center gap-1.5">
            <Pipette className="h-3.5 w-3.5" />
            Tocá o arrastrá sobre cualquier parte de la imagen para extraer el
            color y guardar puntos clave.
          </p>

          {/* Mini paleta extraída de esta foto */}
          {sampledPalette.length > 0 ? (
            <div className="rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] p-3 space-y-2">
              <p className="text-xs font-medium text-[#525252]">
                Mini paleta extraída de esta foto:
              </p>
              <div className="flex flex-wrap gap-2">
                {sampledPalette.map((pt) => (
                  <button
                    key={pt.hex}
                    type="button"
                    onClick={() => setPickedHex(pt.hex)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-mono cursor-pointer",
                      pickedHex === pt.hex
                        ? "border-[#171717] bg-[#F7F7F7] font-semibold"
                        : "border-[#E5E5E5] bg-[#FFFFFF]"
                    )}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-sm border border-[#E5E5E5]"
                      style={{ backgroundColor: pt.hex }}
                    />
                    {pt.hex}
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        {/* Panel derecho: receta en vivo */}
        <div className="lg:col-span-5 rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-5 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className="h-12 w-12 rounded-xl border border-[#E5E5E5] shrink-0 flex items-center justify-center font-mono text-[10px]"
                style={{
                  backgroundColor: pickedHex,
                  color: getContrastTextColor(pickedHex),
                }}
              >
                {pickedHex}
              </div>
              <div>
                <p className="text-xs text-[#737373]">Color muestreado</p>
                <p className="text-sm font-semibold text-[#171717] font-mono">
                  {pickedHex}
                </p>
              </div>
            </div>
          </div>

          {!topRecipe ? (
            <div className="rounded-xl border border-[#E5E5E5] bg-[#F7F7F7] p-4 space-y-2 text-center">
              <AlertCircle className="h-5 w-5 text-[#525252] mx-auto" />
              <p className="text-xs text-[#525252]">
                Activá pigmentos en Mi Paleta para calcular la receta exacta de
                este punto.
              </p>
              <Link
                href="/paleta"
                className="inline-block text-xs font-medium text-[#171717] underline"
              >
                Configurar Mi Paleta
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center gap-3 rounded-xl border border-[#E5E5E5] bg-[#F7F7F7] p-3">
                <span
                  className="h-10 w-10 rounded-lg border border-[#E5E5E5] shrink-0"
                  style={{ backgroundColor: topRecipe.predictedHex }}
                />
                <div className="text-xs">
                  <p className="font-semibold text-[#171717]">
                    {topRecipe.accuracyLabel} (ΔE {topRecipe.deltaE})
                  </p>
                  <p className="text-[#525252]">
                    Consistencia{" "}
                    <strong>
                      {WATER_CONSISTENCY_META[topRecipe.waterLevel].label}
                    </strong>{" "}
                    ({WATER_CONSISTENCY_META[topRecipe.waterLevel].ratioText})
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-medium text-[#525252]">
                  Mezcla recomendada:
                </p>
                {topRecipe.ingredients.map((ing) => (
                  <div
                    key={ing.pigmentId}
                    className="flex items-center justify-between rounded-lg border border-[#E5E5E5] px-3 py-2 text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="h-3.5 w-3.5 rounded-sm border border-[#E5E5E5]"
                        style={{ backgroundColor: ing.hex }}
                      />
                      <span className="font-medium text-[#171717]">
                        {ing.spanishName}
                      </span>
                    </div>
                    <span className="font-mono font-semibold text-[#171717]">
                      {ing.percentage}%
                    </span>
                  </div>
                ))}
              </div>

              <p className="text-xs text-[#525252] leading-relaxed rounded-lg bg-[#F7F7F7] p-3 border border-[#E5E5E5]">
                {topRecipe.mixingTip}
              </p>

              <button
                type="button"
                onClick={() => void handleSave()}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#171717] px-4 py-2.5 text-xs font-medium text-[#FFFFFF] hover:bg-[#2E2E2E] cursor-pointer"
              >
                {savedNow ? (
                  <>
                    <Check className="h-4 w-4" /> Guardada en Recetario
                  </>
                ) : (
                  <>
                    <BookmarkPlus className="h-4 w-4" /> Guardar en Recetario
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
