import { PageHeader } from "@/components/layout/PageHeader";
import { ConsistencyGuide } from "@/components/water-studio/ConsistencyGuide";
import { PaperWetnessMatrix } from "@/components/water-studio/PaperWetnessMatrix";
import { PaletteMap } from "@/components/water-studio/PaletteMap";
import { CleaningDecision } from "@/components/water-studio/CleaningDecision";
import { ErrorClinic } from "@/components/water-studio/ErrorClinic";

export default function AguaYPaletaPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        badge="Control del medio"
        title="Taller de Agua y Paleta Física"
        description="El secreto de la acuarela no está en apretar el pincel sino en equilibrar el agua en el pocillo y la humedad del papel."
      />

      <ConsistencyGuide />
      <PaperWetnessMatrix />
      <PaletteMap />
      <CleaningDecision />
      <ErrorClinic />
    </div>
  );
}
