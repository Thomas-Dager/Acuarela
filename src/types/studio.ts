export type OpacityLevel = 'transparent' | 'semi-transparent' | 'semi-opaque' | 'opaque';
export type StainingLevel = 'non-staining' | 'low' | 'medium' | 'high';
export type ColorTemperature = 'warm' | 'cool' | 'neutral';
export type WaterConsistency = 'tea' | 'coffee' | 'milk' | 'cream' | 'butter';

export type ColorFamily =
  | 'amarillo'
  | 'naranja'
  | 'rojo'
  | 'rosa-violeta'
  | 'azul'
  | 'verde'
  | 'tierra'
  | 'neutro';

export interface CatalogPigment {
  id: string;
  brand: 'Winsor & Newton' | 'Daler-Rowney' | 'Van Gogh' | 'Personalizado';
  line: 'Cotman' | 'Professional' | 'Aquafine' | 'Estudio' | 'Manual';
  code?: string;
  name: string;
  spanishName: string;
  family: ColorFamily;
  pigmentCodes: string[];
  masstoneHex: string;
  washHex: string;
  opacity: OpacityLevel;
  staining: StainingLevel;
  granulation: boolean;
  temperature: ColorTemperature;
  tintingStrength: number;
  beginnerTip: string;
}

export interface UserPigment extends Omit<CatalogPigment, 'id' | 'brand' | 'line' | 'family'> {
  id: string;
  catalogPigmentId: string | null;
  brand: string;
  line: string;
  family?: ColorFamily;
  isActiveForMixing: boolean;
  sortOrder: number;
}

export interface PresetSet {
  id: string;
  title: string;
  brand: string;
  line: string;
  count: number;
  description: string;
  pigmentIds: string[];
}

export interface MixIngredient {
  pigmentId: string;
  name: string;
  spanishName: string;
  hex: string;
  percentage: number;
}

export interface MixRecipeResult {
  ingredients: MixIngredient[];
  predictedHex: string;
  waterLevel: WaterConsistency;
  waterRatio: number;
  deltaE: number;
  accuracyLabel: 'Excelente' | 'Muy cercana' | 'Aproximada' | 'Limitada por paleta';
  mixingTip: string;
}

export interface SavedRecipe {
  id: string;
  title: string;
  category: string;
  targetHex: string;
  predictedHex: string;
  waterLevel: WaterConsistency;
  ingredients: MixIngredient[];
  notes: string;
  createdAt: string;
}

export interface ProgressEntry {
  itemType: 'lesson' | 'reference';
  itemSlug: string;
  completed: boolean;
  notes: string;
  updatedAt: string;
}

export interface CampusLesson {
  slug: string;
  level: 0 | 1 | 2 | 3;
  levelLabel: string;
  order: number;
  title: string;
  subtitle: string;
  category: 'Tecnicas' | 'Teoria del Color';
  durationMinutes: number;
  waterConsistencyFocus: WaterConsistency;
  summary: string;
  materialsNeeded: string[];
  steps: Array<{
    title: string;
    detail: string;
  }>;
  practiceExercise: string;
  goldenTip: string;
  commonMistake: string;
}

export type ReferenceCategory = 'Paisajes y cielos' | 'Flores y hojas' | 'Objetos simples' | 'Frutas';

export interface ReferenceLayerStep {
  stepNumber: number;
  phase: string;
  title: string;
  waterLevel: WaterConsistency;
  paperState: string;
  instruction: string;
  focusColorHex: string;
}

export interface ReferenceColorTarget {
  label: string;
  hex: string;
  usage: string;
}

export interface PracticeReference {
  slug: string;
  level: 0 | 1 | 2 | 3;
  levelLabel: string;
  title: string;
  category: ReferenceCategory;
  imagePath: string;
  durationMinutes: number;
  summary: string;
  keyColors: ReferenceColorTarget[];
  layers: ReferenceLayerStep[];
  beginnerFocus: string;
}

export interface WaterConsistencyGuide {
  id: WaterConsistency;
  name: string;
  ratioLabel: string;
  waterRatio: number;
  pigmentPercent: number;
  waterPercent: number;
  brushFeel: string;
  dropBehavior: string;
  idealFor: string[];
  swatchExampleHex: string;
  swatchDilutedHex: string;
}

export interface PaperWetnessCell {
  paperState: 'Empapado' | 'Brillo espejo' | 'Humedo mate' | 'Seco';
  paperDescription: string;
  brushLoad: 'Pincel muy cargado (Te)' | 'Pincel medio (Leche)' | 'Pincel casi seco (Crema/Mantequilla)';
  effectTitle: string;
  effectDescription: string;
  risk: 'ok' | 'caution' | 'bloom';
}

export interface ErrorClinicItem {
  id: string;
  title: string;
  symptom: string;
  exactCause: string;
  quickFix: string;
  preventionRule: string;
}
