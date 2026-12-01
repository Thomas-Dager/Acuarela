"use client";

import { useEffect, useRef, useState } from "react";
import { Upload, Eye } from "lucide-react";
import { cn } from "@/lib/utils";

type ViewMode = "original" | "grayscale" | "three-values" | "squint";

const SAMPLE_PHOTOS = [
  { label: "Montañas y lago", url: "/references/lago-montana.svg" },
  { label: "Limones al sol", url: "/references/limones-simples.svg" },
  { label: "Farol nocturno", url: "/references/farol-callejero.svg" },
];

interface ValueStats {
  lightPct: number;
  midPct: number;
  darkPct: number;
}

export function ValueChecker() {
  const sourceCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const displayCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [imageSrc, setImageSrc] = useState<string>(SAMPLE_PHOTOS[0].url);
  const [viewMode, setViewMode] = useState<ViewMode>("three-values");
  const [stats, setStats] = useState<ValueStats>({
    lightPct: 35,
    midPct: 45,
    darkPct: 20,
  });
  const [imgVersion, setImgVersion] = useState(0);

  // Cargar imagen en canvas fuente (máx 900 px para fluidez en móvil)
  useEffect(() => {
    const srcCanvas = sourceCanvasRef.current;
    if (!srcCanvas || !imageSrc) return;
    const ctx = srcCanvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    let cancelled = false;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (cancelled) return;
      const maxDim = 900;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const w = Math.max(1, Math.round(img.width * scale));
      const h = Math.max(1, Math.round(img.height * scale));
      srcCanvas.width = w;
      srcCanvas.height = h;
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      setImgVersion((v) => v + 1);
    };
    img.src = imageSrc;
    return () => {
      cancelled = true;
    };
  }, [imageSrc]);

  // Renderizar modo elegido y calcular histograma Claro/Medio/Oscuro
  useEffect(() => {
    const srcCanvas = sourceCanvasRef.current;
    const outCanvas = displayCanvasRef.current;
    if (!srcCanvas || !outCanvas || srcCanvas.width === 0) return;

    const sctx = srcCanvas.getContext("2d", { willReadFrequently: true });
    const octx = outCanvas.getContext("2d");
    if (!sctx || !octx) return;

    const w = srcCanvas.width;
    const h = srcCanvas.height;
    outCanvas.width = w;
    outCanvas.height = h;

    const imgData = sctx.getImageData(0, 0, w, h);
    const data = imgData.data;

    let lightCount = 0;
    let midCount = 0;
    let darkCount = 0;
    const totalPixels = w * h;

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      // Luminancia perceptual 0..255
      const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;

      if (lum >= 175) lightCount++;
      else if (lum >= 92) midCount++;
      else darkCount++;

      if (viewMode === "grayscale") {
        const v = Math.round(lum);
        data[i] = v;
        data[i + 1] = v;
        data[i + 2] = v;
      } else if (viewMode === "three-values") {
        const poster = lum >= 175 ? 242 : lum >= 92 ? 136 : 34;
        data[i] = poster;
        data[i + 1] = poster;
        data[i + 2] = poster;
      }
    }

    setStats({
      lightPct: Math.round((lightCount / totalPixels) * 100),
      midPct: Math.round((midCount / totalPixels) * 100),
      darkPct: Math.round((darkCount / totalPixels) * 100),
    });

    if (viewMode === "squint") {
      octx.save();
      octx.filter = "blur(6px) grayscale(65%)";
      octx.drawImage(srcCanvas, 0, 0);
      octx.restore();
    } else {
      octx.putImageData(imgData, 0, 0);
    }
  }, [viewMode, imgVersion]);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageSrc(URL.createObjectURL(file));
  };

  let diagnosisTitle = "Buen equilibrio de 3 valores";
  let diagnosisText =
    "Tu imagen separa claramente luces, tonos medios y acentos oscuros. Eso da lectura tridimensional inmediata.";

  if (stats.darkPct < 8) {
    diagnosisTitle = "Alerta de pintura plana: faltan oscuros";
    diagnosisText =
      "Menos del 8% de tu imagen es oscuro real. Sumá una última capa en consistencia Crema en sombras proyectadas o huecos profundos para darle fuerza.";
  } else if (stats.lightPct < 12) {
    diagnosisTitle = "Cuidado: se perdieron las luces";
    diagnosisText =
      "Hay muy pocas áreas claras/blancas. En la próxima práctica reservá más papel blanco intacto o lavados consistencia Té en la Capa 1.";
  } else if (stats.midPct > 72) {
    diagnosisTitle = "Exceso de tonos medios";
    diagnosisText =
      "Casi todo tiene el mismo nivel de claridad. Aumentá el contraste dejando luces más limpias y oscuros más decididos.";
  }

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleUpload}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-lg bg-[#171717] px-4 py-2 text-xs font-medium text-[#FFFFFF] hover:bg-[#2E2E2E] cursor-pointer"
          >
            <Upload className="h-4 w-4" />
            Subir foto de mi pintura
          </button>
          <span className="text-xs text-[#737373]">o probar con:</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {SAMPLE_PHOTOS.map((sp) => (
            <button
              key={sp.url}
              type="button"
              onClick={() => setImageSrc(sp.url)}
              className={cn(
                "rounded-full border px-2.5 py-1 text-[11px] cursor-pointer",
                imageSrc === sp.url
                  ? "border-[#171717] bg-[#F0F0F0] font-semibold text-[#171717]"
                  : "border-[#E5E5E5] bg-[#FFFFFF] text-[#525252]"
              )}
            >
              {sp.label}
            </button>
          ))}
        </div>
      </div>

      {/* Modos de inspección */}
      <div className="flex flex-wrap gap-1.5">
        {(
          [
            { id: "three-values", label: "Mapa 3 Valores (Claro/Medio/Oscuro)" },
            { id: "grayscale", label: "Blanco y Negro" },
            { id: "squint", label: "Entrecerrar ojos (Squint)" },
            { id: "original", label: "Color Original" },
          ] as const
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setViewMode(m.id)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer",
              viewMode === m.id
                ? "border-[#171717] bg-[#171717] text-[#FFFFFF]"
                : "border-[#E5E5E5] bg-[#FFFFFF] text-[#525252] hover:bg-[#F7F7F7]"
            )}
          >
            <Eye className="h-3.5 w-3.5" />
            {m.label}
          </button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-12 items-start">
        <div className="lg:col-span-7 rounded-2xl border border-[#E5E5E5] bg-[#F7F7F7] overflow-hidden">
          <canvas ref={sourceCanvasRef} className="hidden" />
          <canvas
            ref={displayCanvasRef}
            className="w-full h-auto block max-h-[58vh] object-contain"
          />
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-5 space-y-4">
          <h3 className="text-sm font-semibold text-[#171717]">
            Distribución de Valores en tu imagen
          </h3>

          <div className="h-5 w-full rounded-full overflow-hidden flex border border-[#E5E5E5]">
            <div
              className="bg-[#F2F2F2]"
              style={{ width: `${stats.lightPct}%` }}
              title={`Claro: ${stats.lightPct}%`}
            />
            <div
              className="bg-[#8A8A8A]"
              style={{ width: `${stats.midPct}%` }}
              title={`Medio: ${stats.midPct}%`}
            />
            <div
              className="bg-[#222222]"
              style={{ width: `${stats.darkPct}%` }}
              title={`Oscuro: ${stats.darkPct}%`}
            />
          </div>

          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div className="rounded-lg border border-[#E5E5E5] bg-[#F7F7F7] p-2.5">
              <p className="text-[11px] text-[#737373]">Claros</p>
              <p className="text-sm font-semibold font-mono text-[#171717]">
                {stats.lightPct}%
              </p>
            </div>
            <div className="rounded-lg border border-[#E5E5E5] bg-[#F7F7F7] p-2.5">
              <p className="text-[11px] text-[#737373]">Medios</p>
              <p className="text-sm font-semibold font-mono text-[#171717]">
                {stats.midPct}%
              </p>
            </div>
            <div className="rounded-lg border border-[#E5E5E5] bg-[#F7F7F7] p-2.5">
              <p className="text-[11px] text-[#737373]">Oscuros</p>
              <p className="text-sm font-semibold font-mono text-[#171717]">
                {stats.darkPct}%
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[#171717] bg-[#F7F7F7] p-4 space-y-1">
            <p className="text-xs font-semibold text-[#171717]">
              {diagnosisTitle}
            </p>
            <p className="text-xs text-[#525252] leading-relaxed">
              {diagnosisText}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
