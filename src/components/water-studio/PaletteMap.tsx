"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const ZONES = [
  {
    id: "warm-wells",
    title: "1. Pocillos de Cálidos y Claros (Amarillos / Rojos)",
    summary: "Mantenelos separados de los azules para no apagar la luz.",
    tips: [
      "Despertá las pastillas con 1 sola gotita de agua limpia 2 minutos antes de empezar.",
      "Nunca metas un pincel con azul o tierra directo en la pastilla amarilla.",
      "Ordená de amarillo limón → amarillo cálido → naranja → rojo → rosa.",
    ],
  },
  {
    id: "cool-wells",
    title: "2. Pocillos de Fríos y Tierras (Azules / Verdes / Marrones)",
    summary: "Los pigmentos más fuertes viven juntos en el otro extremo.",
    tips: [
      "Colocá los azules (Cerúleo, Ultramar, Ftalo) y luego Verdes y Tierras (Ocre, Siena Tostada, Sombra).",
      "Si usás tubos, poné bolitas tamaño lenteja en el borde del pocillo: rinden muchísimo al secar.",
    ],
  },
  {
    id: "clean-mix",
    title: "3. Zona de Mezclas Luminosas (Pocillo A)",
    summary: "Reservá un área limpia exclusivamente para amarillos, verdes claros y pieles.",
    tips: [
      "Usá este espacio amplio para diluir a consistencia Té o Café sin contaminarse con sombras.",
      "Limpiá esta zona solo cuando cambies de un color claro cálido a un azul muy puro.",
    ],
  },
  {
    id: "neutral-mix",
    title: "4. Zona de Sombras y Neutros (Pocillo B)",
    summary: "El lugar donde viven tus grises naturales y tierras.",
    tips: [
      "Acá podés mezclar Azul Ultramar + Tierra Siena Tostada y dejar que el charco se seque al terminar.",
      "En la próxima pintura, una gota de agua reactiva esos grises para dar armonía inmediata.",
    ],
  },
] as const;

export function PaletteMap() {
  const [selectedId, setSelectedId] = useState<string>("warm-wells");
  const active = ZONES.find((z) => z.id === selectedId) ?? ZONES[0];

  return (
    <section className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-5 space-y-5">
      <div>
        <h2 className="text-base font-semibold text-[#171717]">
          Mapa de tu Paleta Física y Mesa de Pintura
        </h2>
        <p className="text-xs text-[#525252] mt-1">
          Tocá cada zona de la paleta para saber cómo organizar tus pastillas y
          mantener tus mezclas limpias.
        </p>
      </div>

      {/* Diagrama esquemático de paleta abierta */}
      <div className="rounded-xl border border-[#E5E5E5] bg-[#F7F7F7] p-4 space-y-3">
        <div className="grid gap-3 md:grid-cols-2">
          <button
            type="button"
            onClick={() => setSelectedId("clean-mix")}
            className={cn(
              "rounded-xl border p-4 text-left transition-all cursor-pointer bg-[#FFFFFF]",
              selectedId === "clean-mix"
                ? "border-[#171717] ring-1 ring-[#171717]"
                : "border-[#E5E5E5] hover:border-[#A3A3A3]"
            )}
          >
            <span className="text-[11px] font-medium uppercase tracking-wider text-[#737373]">
              Tapa izquierda · Pocillo A
            </span>
            <p className="text-sm font-semibold text-[#171717] mt-1">
              Zona de Mezclas Luminosas
            </p>
            <div className="mt-2 flex gap-1.5">
              <span className="h-4 w-8 rounded-full bg-[#FFF799] border border-[#E5E5E5]" />
              <span className="h-4 w-8 rounded-full bg-[#F78A6E] border border-[#E5E5E5]" />
              <span className="h-4 w-8 rounded-full bg-[#9BC25B] border border-[#E5E5E5]" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedId("neutral-mix")}
            className={cn(
              "rounded-xl border p-4 text-left transition-all cursor-pointer bg-[#FFFFFF]",
              selectedId === "neutral-mix"
                ? "border-[#171717] ring-1 ring-[#171717]"
                : "border-[#E5E5E5] hover:border-[#A3A3A3]"
            )}
          >
            <span className="text-[11px] font-medium uppercase tracking-wider text-[#737373]">
              Tapa derecha · Pocillo B
            </span>
            <p className="text-sm font-semibold text-[#171717] mt-1">
              Zona de Sombras y Grises
            </p>
            <div className="mt-2 flex gap-1.5">
              <span className="h-4 w-8 rounded-full bg-[#7A899E] border border-[#E5E5E5]" />
              <span className="h-4 w-8 rounded-full bg-[#B59C79] border border-[#E5E5E5]" />
              <span className="h-4 w-8 rounded-full bg-[#595570] border border-[#E5E5E5]" />
            </div>
          </button>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <button
            type="button"
            onClick={() => setSelectedId("warm-wells")}
            className={cn(
              "rounded-xl border p-4 text-left transition-all cursor-pointer bg-[#FFFFFF]",
              selectedId === "warm-wells"
                ? "border-[#171717] ring-1 ring-[#171717]"
                : "border-[#E5E5E5] hover:border-[#A3A3A3]"
            )}
          >
            <span className="text-[11px] font-medium uppercase tracking-wider text-[#737373]">
              Fila de pastillas 1
            </span>
            <p className="text-sm font-semibold text-[#171717] mt-1">
              Cálidos y Luminosos
            </p>
            <div className="mt-2 flex gap-1">
              {["#F2DC1E", "#EE9B00", "#D9381E", "#B8145A", "#8C1227"].map(
                (hex) => (
                  <span
                    key={hex}
                    className="h-5 w-6 rounded border border-[#E5E5E5]"
                    style={{ backgroundColor: hex }}
                  />
                )
              )}
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedId("cool-wells")}
            className={cn(
              "rounded-xl border p-4 text-left transition-all cursor-pointer bg-[#FFFFFF]",
              selectedId === "cool-wells"
                ? "border-[#171717] ring-1 ring-[#171717]"
                : "border-[#E5E5E5] hover:border-[#A3A3A3]"
            )}
          >
            <span className="text-[11px] font-medium uppercase tracking-wider text-[#737373]">
              Fila de pastillas 2
            </span>
            <p className="text-sm font-semibold text-[#171717] mt-1">
              Fríos y Tierras
            </p>
            <div className="mt-2 flex gap-1">
              {["#1977B5", "#1A328F", "#3C5E14", "#B87E1E", "#8E341A"].map(
                (hex) => (
                  <span
                    key={hex}
                    className="h-5 w-6 rounded border border-[#E5E5E5]"
                    style={{ backgroundColor: hex }}
                  />
                )
              )}
            </div>
          </button>
        </div>
      </div>

      {/* Panel de explicación */}
      <div className="rounded-xl border border-[#E5E5E5] bg-[#F7F7F7] p-4 space-y-2">
        <h3 className="text-sm font-semibold text-[#171717]">{active.title}</h3>
        <p className="text-xs text-[#525252]">{active.summary}</p>
        <ul className="space-y-1.5 pt-1">
          {active.tips.map((t) => (
            <li key={t} className="text-xs text-[#171717] flex gap-2">
              <span className="text-[#737373]">•</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
