"use client";

import { useMemo, useState } from "react";
import { Trash2, BookOpen, Search } from "lucide-react";
import { useStudioStore } from "@/store/useStudioStore";
import { cn, getContrastTextColor, WATER_CONSISTENCY_META } from "@/lib/utils";

export function RecipeBook() {
  const recipes = useStudioStore((s) => s.recipes);
  const updateRecipeNotes = useStudioStore((s) => s.updateRecipeNotes);
  const deleteRecipe = useStudioStore((s) => s.deleteRecipe);

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todas");

  const categories = useMemo(() => {
    const cats = new Set(recipes.map((r) => r.category));
    return ["Todas", ...Array.from(cats)];
  }, [recipes]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return recipes.filter((r) => {
      if (category !== "Todas" && r.category !== category) return false;
      if (!q) return true;
      return `${r.title} ${r.category} ${r.notes} ${r.ingredients
        .map((i) => i.spanishName)
        .join(" ")}`
        .toLowerCase()
        .includes(q);
    });
  }, [recipes, category, query]);

  if (recipes.length === 0) {
    return (
      <div className="rounded-2xl border border-[#E5E5E5] bg-[#F7F7F7] p-8 text-center space-y-2">
        <BookOpen className="h-6 w-6 text-[#525252] mx-auto" />
        <h2 className="text-base font-semibold text-[#171717]">
          Tu Recetario está vacío
        </h2>
        <p className="text-sm text-[#525252] max-w-md mx-auto">
          Guardá mezclas desde el Mezclador, el Cuentagotas o la Carta de
          Mezclas para tener tus fórmulas favoritas siempre a mano.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="h-4 w-4 text-[#737373] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar receta o pigmento..."
            className="w-full rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] pl-9 pr-3 py-2 text-xs text-[#171717]"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs transition-colors cursor-pointer",
                category === c
                  ? "border-[#171717] bg-[#171717] text-[#FFFFFF]"
                  : "border-[#E5E5E5] bg-[#FFFFFF] text-[#525252]"
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {filtered.map((recipe) => {
          const waterMeta = WATER_CONSISTENCY_META[recipe.waterLevel];
          return (
            <article
              key={recipe.id}
              className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-4 space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className="h-12 w-12 rounded-xl border border-[#E5E5E5] shrink-0 flex items-end p-1 font-mono text-[9px]"
                    style={{
                      backgroundColor: recipe.predictedHex,
                      color: getContrastTextColor(recipe.predictedHex),
                    }}
                  >
                    {recipe.predictedHex}
                  </div>
                  <div>
                    <span className="inline-block rounded-full border border-[#E5E5E5] bg-[#F7F7F7] px-2 py-0.5 text-[10px] font-medium text-[#525252]">
                      {recipe.category} · Agua: {waterMeta.label}
                    </span>
                    <h3 className="mt-1 text-sm font-semibold text-[#171717]">
                      {recipe.title}
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => void deleteRecipe(recipe.id)}
                  className="p-1.5 rounded-lg text-[#737373] hover:text-[#171717] hover:bg-[#F7F7F7] cursor-pointer"
                  aria-label={`Eliminar ${recipe.title}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {recipe.ingredients.map((ing) => (
                  <span
                    key={ing.pigmentId}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E5E5] bg-[#F7F7F7] px-2 py-1 text-[11px]"
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-sm border border-[#E5E5E5]"
                      style={{ backgroundColor: ing.hex }}
                    />
                    {ing.spanishName} ({ing.percentage}%)
                  </span>
                ))}
              </div>

              <textarea
                value={recipe.notes}
                onChange={(e) =>
                  void updateRecipeNotes(recipe.id, e.target.value)
                }
                rows={2}
                placeholder="Notas personales sobre esta mezcla..."
                className="w-full rounded-lg border border-[#E5E5E5] bg-[#F7F7F7] px-3 py-2 text-xs text-[#525252] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#171717]"
              />
            </article>
          );
        })}
      </div>
    </div>
  );
}
