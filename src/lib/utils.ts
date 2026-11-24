import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { WaterConsistency } from "@/types/studio";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getContrastTextColor(hex: string): "#171717" | "#FFFFFF" {
  const clean = hex.replace("#", "").trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return "#171717";
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;

  const toLinear = (c: number) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);

  const luminance =
    0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);

  return luminance > 0.36 ? "#171717" : "#FFFFFF";
}

export const WATER_CONSISTENCY_META: Record<
  WaterConsistency,
  { label: string; shortDesc: string; ratioText: string }
> = {
  tea: {
    label: "Té",
    shortDesc: "Muy aguado · Lavados claros y primera capa",
    ratioText: "90% agua / 10% pigmento",
  },
  coffee: {
    label: "Café",
    shortDesc: "Fluido · Tonos medios-claros y cielos",
    ratioText: "75% agua / 25% pigmento",
  },
  milk: {
    label: "Leche",
    shortDesc: "Equilibrado · Color vibrante para capas medias",
    ratioText: "55% agua / 45% pigmento",
  },
  cream: {
    label: "Crema",
    shortDesc: "Denso · Sombras intensas y detalles definidos",
    ratioText: "30% agua / 70% pigmento",
  },
  butter: {
    label: "Mantequilla",
    shortDesc: "Directo de pastilla · Acentos oscuros mínimos",
    ratioText: "10% agua / 90% pigmento",
  },
};
