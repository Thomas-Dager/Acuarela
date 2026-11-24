"use client";

import { ERROR_CLINIC_ITEMS } from "@/data/water-palette-guides";

export function ErrorClinic() {
  return (
    <section className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-5 space-y-5">
      <div>
        <h2 className="text-base font-semibold text-[#171717]">
          Clínica de Errores del Principiante
        </h2>
        <p className="text-xs text-[#525252] mt-1">
          ¿Algo salió distinto a lo que esperabas en el papel? Buscá el síntoma
          exacto y cómo rescatarlo sin tirar la hoja.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {ERROR_CLINIC_ITEMS.map((item) => (
          <article
            key={item.id}
            className="rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] p-4 space-y-2.5 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-[#171717]">
                {item.title}
              </h3>
              <p className="text-xs text-[#525252] leading-relaxed">
                <strong className="text-[#171717]">Qué ves:</strong>{" "}
                {item.symptom}
              </p>
              <p className="text-xs text-[#525252] leading-relaxed">
                <strong className="text-[#171717]">Por qué pasó:</strong>{" "}
                {item.exactCause}
              </p>
              <p className="text-xs text-[#525252] leading-relaxed">
                <strong className="text-[#171717]">Solución rápida:</strong>{" "}
                {item.quickFix}
              </p>
            </div>

            <div className="rounded-lg border border-[#E5E5E5] bg-[#F7F7F7] px-3 py-2 text-[11px] font-medium text-[#171717]">
              {item.preventionRule}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
