"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Palette,
  Pipette,
  Droplets,
  GraduationCap,
  Cloud,
  HardDrive,
  Compass,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useStudioStore } from "@/store/useStudioStore";

const NAV_ITEMS = [
  { href: "/", label: "Inicio", shortLabel: "Inicio", icon: Home },
  { href: "/paleta", label: "Mi Paleta", shortLabel: "Paleta", icon: Palette },
  {
    href: "/mezclador",
    label: "Mezclador",
    shortLabel: "Mezclar",
    icon: Pipette,
  },
  {
    href: "/asistente",
    label: "Asistente",
    shortLabel: "Asistente",
    icon: Compass,
  },
  {
    href: "/agua-y-paleta",
    label: "Agua y Paleta",
    shortLabel: "Agua",
    icon: Droplets,
  },
  {
    href: "/campus",
    label: "Campus",
    shortLabel: "Campus",
    icon: GraduationCap,
  },
] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hydrate = useStudioStore((s) => s.hydrate);
  const palette = useStudioStore((s) => s.palette);
  const storageMode = useStudioStore((s) => s.storageMode);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  const activeCount = palette.filter((p) => p.isActiveForMixing).length;
  const totalCount = palette.length;
  const isLimited = totalCount > 0 && activeCount < totalCount;

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#171717] flex flex-col md:flex-row">
      {/* Sidebar Desktop (240px) */}
      <aside className="hidden md:flex md:w-60 md:flex-col md:fixed md:inset-y-0 border-r border-[#E5E5E5] bg-[#FFFFFF] z-30">
        <div className="px-5 py-5 border-b border-[#E5E5E5]">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5E5E5] bg-[#F7F7F7]">
              <span className="flex -space-x-1">
                <span className="h-2.5 w-2.5 rounded-full bg-[#1A328F]/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#F2DC1E]/85" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#B8145A]/80" />
              </span>
            </span>
            <div>
              <p className="text-sm font-semibold tracking-tight text-[#171717]">
                Acuarela Studio
              </p>
              <p className="text-[11px] text-[#737373]">
                Estudio personal
              </p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1" aria-label="Navegación principal">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isRouteActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  active
                    ? "bg-[#171717] text-[#FFFFFF]"
                    : "text-[#525252] hover:bg-[#F7F7F7] hover:text-[#171717]"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Estado de Paleta y Sincronización */}
        <div className="p-4 border-t border-[#E5E5E5] space-y-2.5 bg-[#F7F7F7]/60">
          <Link
            href="/paleta"
            className="block rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] p-3 hover:bg-[#F7F7F7] transition-colors"
          >
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-[#171717]">Paleta activa</span>
              <span className="font-mono text-[#525252]">
                {activeCount}/{totalCount}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-[#737373]">
              {totalCount === 0
                ? "Cargá tu caja para mezclar"
                : isLimited
                  ? "Modo Paleta Limitada activo"
                  : "Todos los colores disponibles"}
            </p>
          </Link>

          <div className="flex items-center gap-1.5 px-1 text-[11px] text-[#737373]">
            {storageMode === "supabase" ? (
              <>
                <Cloud className="h-3.5 w-3.5 text-[#171717]" />
                <span>Sincronizado en la nube</span>
              </>
            ) : (
              <>
                <HardDrive className="h-3.5 w-3.5" />
                <span>Guardado en este dispositivo</span>
              </>
            )}
          </div>
        </div>
      </aside>

      {/* Header Móvil */}
      <header className="md:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 border-b border-[#E5E5E5] bg-[#FFFFFF]/95 backdrop-blur-sm">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#E5E5E5] bg-[#F7F7F7]">
            <span className="flex -space-x-1">
              <span className="h-2 w-2 rounded-full bg-[#1A328F]/80" />
              <span className="h-2 w-2 rounded-full bg-[#F2DC1E]/85" />
              <span className="h-2 w-2 rounded-full bg-[#B8145A]/80" />
            </span>
          </span>
          <span className="text-sm font-semibold tracking-tight">
            Acuarela Studio
          </span>
        </Link>

        <Link
          href="/paleta"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E5E5] bg-[#F7F7F7] px-3 py-1.5 text-xs font-medium text-[#171717]"
        >
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              activeCount > 0 ? "bg-[#171717]" : "bg-[#A3A3A3]"
            )}
          />
          <span>
            {activeCount}/{totalCount} activos
          </span>
        </Link>
      </header>

      {/* Contenido Principal */}
      <main className="flex-1 md:pl-60 pb-24 md:pb-12">
        <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 md:px-8 md:py-8">
          {children}
        </div>
      </main>

      {/* Bottom Tab Bar Móvil */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-30 border-t border-[#E5E5E5] bg-[#FFFFFF]/95 backdrop-blur-sm"
        aria-label="Navegación móvil"
      >
        <div className="grid grid-cols-6">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isRouteActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center py-2 px-1 min-h-[56px] text-[11px] font-medium transition-colors",
                  active ? "text-[#171717]" : "text-[#737373]"
                )}
              >
                <span
                  className={cn(
                    "inline-flex items-center justify-center rounded-full px-3 py-1 mb-0.5 transition-colors",
                    active ? "bg-[#171717] text-[#FFFFFF]" : "bg-transparent"
                  )}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="truncate">{item.shortLabel}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
