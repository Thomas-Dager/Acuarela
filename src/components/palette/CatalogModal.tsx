"use client";

import { useMemo, useState } from "react";
import { Search, Sparkles, X, Plus, Check } from "lucide-react";
import { PIGMENTS_CATALOG } from "@/data/pigments-catalog";
import { useStudioStore } from "@/store/useStudioStore";
import type { ColorFamily, OpacityLevel, ColorTemperature } from "@/types/studio";
import { cn } from "@/lib/utils";

interface CatalogModalProps {
  open: boolean;
  onClose: () => void;
}

const BRAND_FILTERS = [
  "Todas",
  "Winsor & Newton Cotman",
  "Winsor & Newton Professional",
  "Daler-Rowney Aquafine",
] as const;

const FAMILY_FILTERS: Array<{ id: "todas" | ColorFamily; label: string }> = [
  { id: "todas", label: "Todos" },
  { id: "amarillo", label: "Amarillos" },
  { id: "naranja", label: "Naranjas" },
  { id: "rojo", label: "Rojos" },
  { id: "rosa-violeta", label: "Rosas / Violetas" },
  { id: "azul", label: "Azules" },
  { id: "verde", label: "Verdes" },
  { id: "tierra", label: "Tierras" },
  { id: "neutro", label: "Neutros" },
];

export function CatalogModal({ open, onClose }: CatalogModalProps) {
  const palette = useStudioStore((s) => s.palette);
  const addCatalogPigment = useStudioStore((s) => s.addCatalogPigment);
  const addCustomPigment = useStudioStore((s) => s.addCustomPigment);

  const [tab, setTab] = useState<"catalog" | "custom">("catalog");
  const [query, setQuery] = useState("");
  const [brandFilter, setBrandFilter] =
    useState<(typeof BRAND_FILTERS)[number]>("Todas");
  const [familyFilter, setFamilyFilter] = useState<"todas" | ColorFamily>(
    "todas"
  );

  // Búsqueda inteligente con Gemini
  const [aiIds, setAiIds] = useState<string[] | null>(null);
  const [aiReason, setAiReason] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  // Formulario color personalizado
  const [customName, setCustomName] = useState("");
  const [customBrand, setCustomBrand] = useState("Mi caja");
  const [customMassHex, setCustomMassHex] = useState("#2E6F40");
  const [customWashHex, setCustomWashHex] = useState("#8FCB9B");
  const [customTemp, setCustomTemp] = useState<ColorTemperature>("neutral");
  const [customOpacity, setCustomOpacity] =
    useState<OpacityLevel>("transparent");

  const existingCatalogIds = useMemo(
    () => new Set(palette.map((p) => p.catalogPigmentId).filter(Boolean)),
    [palette]
  );

  const filteredPigments = useMemo(() => {
    if (aiIds !== null) {
      const idSet = new Set(aiIds);
      return PIGMENTS_CATALOG.filter((p) => idSet.has(p.id));
    }

    const q = query.trim().toLowerCase();
    return PIGMENTS_CATALOG.filter((p) => {
      if (brandFilter !== "Todas") {
        const fullBrand = `${p.brand} ${p.line}`;
        if (fullBrand !== brandFilter) return false;
      }
      if (familyFilter !== "todas" && p.family !== familyFilter) {
        return false;
      }
      if (!q) return true;
      const hay = `${p.spanishName} ${p.name} ${p.brand} ${p.line} ${p.code ?? ""} ${p.pigmentCodes.join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }, [aiIds, query, brandFilter, familyFilter]);

  if (!open) return null;

  const handleSmartSearch = async () => {
    const trimmed = query.trim();
    if (!trimmed) {
      setAiIds(null);
      setAiReason(null);
      return;
    }
    setAiLoading(true);
    try {
      const res = await fetch("/api/pigments/smart-search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: trimmed, useAi: true }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          pigmentIds: string[];
          usedAi: boolean;
          reason?: string;
        };
        setAiIds(data.pigmentIds);
        setAiReason(
          data.reason ||
            (data.usedAi
              ? "Resultados sugeridos por IA para tu búsqueda."
              : "Coincidencias locales encontradas.")
        );
      }
    } finally {
      setAiLoading(false);
    }
  };

  const handleCreateCustom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;
    await addCustomPigment({
      spanishName: customName.trim(),
      brand: customBrand.trim(),
      masstoneHex: customMassHex,
      washHex: customWashHex,
      temperature: customTemp,
      opacity: customOpacity,
    });
    setCustomName("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#171717]/40 backdrop-blur-[1px] flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Catálogo de acuarelas"
    >
      <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-t-2xl sm:rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header Modal */}
        <div className="px-5 py-4 border-b border-[#E5E5E5] flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-[#171717]">
              Agregar pigmentos a Mi Paleta
            </h2>
            <p className="text-xs text-[#737373]">
              Catálogo real Winsor & Newton, Daler-Rowney Aquafine o color manual
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-[#E5E5E5] text-[#525252] hover:bg-[#F7F7F7] cursor-pointer"
            aria-label="Cerrar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Switch Catálogo vs Manual */}
        <div className="px-5 pt-3 border-b border-[#E5E5E5] flex gap-2 bg-[#F7F7F7]/50">
          <button
            type="button"
            onClick={() => setTab("catalog")}
            className={cn(
              "px-3 py-2 text-xs font-medium border-b-2 transition-colors cursor-pointer",
              tab === "catalog"
                ? "border-[#171717] text-[#171717]"
                : "border-transparent text-[#737373] hover:text-[#171717]"
            )}
          >
            Catálogo Oficial ({PIGMENTS_CATALOG.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("custom")}
            className={cn(
              "px-3 py-2 text-xs font-medium border-b-2 transition-colors cursor-pointer",
              tab === "custom"
                ? "border-[#171717] text-[#171717]"
                : "border-transparent text-[#737373] hover:text-[#171717]"
            )}
          >
            Agregar color manual
          </button>
        </div>

        {tab === "catalog" ? (
          <>
            {/* Controles de búsqueda */}
            <div className="p-4 border-b border-[#E5E5E5] space-y-3 bg-[#FFFFFF]">
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <Search className="h-4 w-4 text-[#737373] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      if (aiIds !== null) {
                        setAiIds(null);
                        setAiReason(null);
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        void handleSmartSearch();
                      }
                    }}
                    placeholder="Ej: azul para cielos aquafine, PB29, tierra siena..."
                    className="w-full rounded-lg border border-[#E5E5E5] bg-[#F7F7F7] pl-9 pr-3 py-2 text-sm text-[#171717] placeholder:text-[#737373] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#171717]"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => void handleSmartSearch()}
                  disabled={aiLoading || !query.trim()}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#171717] bg-[#171717] px-3.5 py-2 text-xs font-medium text-[#FFFFFF] hover:bg-[#2E2E2E] disabled:opacity-40 transition-colors cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {aiLoading ? "Buscando..." : "Buscar con IA"}
                </button>
              </div>

              {aiReason ? (
                <div className="flex items-center justify-between gap-2 rounded-lg border border-[#E5E5E5] bg-[#F7F7F7] px-3 py-2 text-xs text-[#525252]">
                  <span>{aiReason}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setAiIds(null);
                      setAiReason(null);
                    }}
                    className="text-[#171717] underline shrink-0 cursor-pointer"
                  >
                    Ver todos
                  </button>
                </div>
              ) : null}

              <div className="flex flex-wrap gap-1.5">
                {BRAND_FILTERS.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => {
                      setBrandFilter(b);
                      setAiIds(null);
                      setAiReason(null);
                    }}
                    className={cn(
                      "rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                      brandFilter === b
                        ? "border-[#171717] bg-[#171717] text-[#FFFFFF]"
                        : "border-[#E5E5E5] bg-[#FFFFFF] text-[#525252] hover:bg-[#F7F7F7]"
                    )}
                  >
                    {b}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {FAMILY_FILTERS.map((fam) => (
                  <button
                    key={fam.id}
                    type="button"
                    onClick={() => {
                      setFamilyFilter(fam.id);
                      setAiIds(null);
                      setAiReason(null);
                    }}
                    className={cn(
                      "rounded-md border px-2 py-1 text-[11px] transition-colors cursor-pointer",
                      familyFilter === fam.id
                        ? "border-[#171717] bg-[#F0F0F0] font-semibold text-[#171717]"
                        : "border-[#E5E5E5] bg-[#FFFFFF] text-[#737373] hover:text-[#171717]"
                    )}
                  >
                    {fam.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Lista de resultados */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              {filteredPigments.length === 0 ? (
                <div className="py-10 text-center space-y-2">
                  <p className="text-sm text-[#525252]">
                    No encontramos coincidencias exactas para &ldquo;{query}&rdquo;.
                  </p>
                  <button
                    type="button"
                    onClick={() => void handleSmartSearch()}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-[#F7F7F7] px-3 py-2 text-xs font-medium text-[#171717] cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Probar búsqueda semántica con IA
                  </button>
                </div>
              ) : (
                filteredPigments.map((p) => {
                  const alreadyAdded = existingCatalogIds.has(p.id);
                  return (
                    <div
                      key={p.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#E5E5E5] p-3 hover:bg-[#F7F7F7]/60 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="flex h-10 w-14 rounded-md overflow-hidden border border-[#E5E5E5] shrink-0">
                          <span
                            className="flex-1"
                            style={{ backgroundColor: p.masstoneHex }}
                          />
                          <span
                            className="flex-1"
                            style={{ backgroundColor: p.washHex }}
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#171717] truncate">
                            {p.spanishName}{" "}
                            <span className="text-xs font-normal text-[#737373]">
                              ({p.name})
                            </span>
                          </p>
                          <p className="text-xs text-[#525252] truncate">
                            {p.brand} {p.line}
                            {p.code ? ` · #${p.code}` : ""} ·{" "}
                            <span className="font-mono">
                              {p.pigmentCodes.join("+")}
                            </span>
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        disabled={alreadyAdded}
                        onClick={() => void addCatalogPigment(p)}
                        className={cn(
                          "inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-medium shrink-0 transition-colors",
                          alreadyAdded
                            ? "border border-[#E5E5E5] bg-[#F7F7F7] text-[#737373]"
                            : "border border-[#171717] bg-[#171717] text-[#FFFFFF] hover:bg-[#2E2E2E] cursor-pointer"
                        )}
                      >
                        {alreadyAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5" /> En tu caja
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" /> Agregar
                          </>
                        )}
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </>
        ) : (
          <form onSubmit={handleCreateCustom} className="p-5 space-y-4 overflow-y-auto">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#171717]">
                  Nombre del color *
                </span>
                <input
                  type="text"
                  required
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="Ej: Verde Esmeralda"
                  className="w-full rounded-lg border border-[#E5E5E5] px-3 py-2 text-sm"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#171717]">
                  Marca o caja
                </span>
                <input
                  type="text"
                  value={customBrand}
                  onChange={(e) => setCustomBrand(e.target.value)}
                  placeholder="Ej: Van Gogh / Genérica"
                  className="w-full rounded-lg border border-[#E5E5E5] px-3 py-2 text-sm"
                />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#171717]">
                  Color concentrado (pastilla)
                </span>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={customMassHex}
                    onChange={(e) => setCustomMassHex(e.target.value)}
                    className="h-10 w-14 rounded border border-[#E5E5E5] cursor-pointer"
                  />
                  <input
                    type="text"
                    value={customMassHex}
                    onChange={(e) => setCustomMassHex(e.target.value)}
                    className="flex-1 rounded-lg border border-[#E5E5E5] px-3 py-2 font-mono text-sm"
                  />
                </div>
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#171717]">
                  Color aguado (diluido en papel)
                </span>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={customWashHex}
                    onChange={(e) => setCustomWashHex(e.target.value)}
                    className="h-10 w-14 rounded border border-[#E5E5E5] cursor-pointer"
                  />
                  <input
                    type="text"
                    value={customWashHex}
                    onChange={(e) => setCustomWashHex(e.target.value)}
                    className="flex-1 rounded-lg border border-[#E5E5E5] px-3 py-2 font-mono text-sm"
                  />
                </div>
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#171717]">
                  Temperatura
                </span>
                <select
                  value={customTemp}
                  onChange={(e) =>
                    setCustomTemp(e.target.value as ColorTemperature)
                  }
                  className="w-full rounded-lg border border-[#E5E5E5] px-3 py-2 text-sm bg-[#FFFFFF]"
                >
                  <option value="warm">Cálido</option>
                  <option value="cool">Frío</option>
                  <option value="neutral">Neutro</option>
                </select>
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#171717]">
                  Opacidad
                </span>
                <select
                  value={customOpacity}
                  onChange={(e) =>
                    setCustomOpacity(e.target.value as OpacityLevel)
                  }
                  className="w-full rounded-lg border border-[#E5E5E5] px-3 py-2 text-sm bg-[#FFFFFF]"
                >
                  <option value="transparent">Transparente</option>
                  <option value="semi-transparent">Semi-transparente</option>
                  <option value="semi-opaque">Semi-opaco</option>
                  <option value="opaque">Opaco</option>
                </select>
              </label>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-[#E5E5E5] px-4 py-2 text-xs font-medium text-[#525252] cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#171717] px-4 py-2 text-xs font-medium text-[#FFFFFF] cursor-pointer"
              >
                Guardar en Mi Paleta
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
