export type LanguageCode = 'ta' | 'en' | 'te' | 'kn' | 'ml' | 'hi';

export type AppView = 'home' | 'scan' | 'result' | 'guide' | 'experts' | 'history';

export type GrowthStage =
  | 'seedling'
  | 'vegetative'
  | 'flowering'
  | 'fruiting'
  | 'harvest';

export type MoistureCondition = 'dry' | 'normal' | 'humid' | 'recentRain';

export type SeverityLevel = 'healthy' | 'mild' | 'moderate' | 'severe' | 'unknown';

export type RecoveryStatus = 'improving' | 'recovered' | 'stable' | 'worsening' | 'uncertain';

export interface FarmerProfile {
  id: string;
  name: string;
  mobile: string;
  district?: string;
  createdAt: string;
}

export interface DiagnosisResult {
  id: string;
  analyzedAt: string;
  language: LanguageCode;
  isPlantImage: boolean;
  isUncertain: boolean;
  isHealthy: boolean;
  cropName: string;
  cropNameEn: string;
  diseaseName: string;
  diseaseNameEn: string;
  severity: SeverityLevel;
  confidence: number;
  overview: string;
  visualSymptoms: string[];
  immediateRemedies: string[];
  organicAndNaturalRemedies: string[];
  preventiveGuidance: string[];
  farmHygiene: string[];
  whenToContactExpert: string;
  spreadRiskNote: string;
  recheckDays: number;
  preliminaryNotice: string;
  modelLabel: string;
  plotLabel?: string;
  growthStage?: GrowthStage;
  moisture?: MoistureCondition;
}

export interface RecoveryComparison {
  status: RecoveryStatus;
  summary: string;
  changesObserved: string[];
  nextSteps: string[];
  recheckDays: number;
}

export interface HistoryRecord {
  id: string;
  farmerId?: string;
  imageDataUrl: string;
  diagnosis: DiagnosisResult;
  comparison?: RecoveryComparison | null;
  parentRecordId?: string | null;
  saved: boolean;
  notes?: string;
  createdAt: string;
}

export interface DiseaseReferenceItem {
  id: string;
  cropKey: 'pepper' | 'potato' | 'tomato';
  cropEn: string;
  cropTa: string;
  nameEn: string;
  nameTa: string;
  isHealthy: boolean;
  summaryEn: string;
  summaryTa: string;
  symptomsEn: string[];
  symptomsTa: string[];
  preventionEn: string[];
  preventionTa: string[];
  hygieneEn: string[];
  hygieneTa: string[];
  whenToCallExpertEn: string;
  whenToCallExpertTa: string;
}

export interface ExpertResource {
  id: string;
  nameEn: string;
  nameTa: string;
  organizationEn: string;
  organizationTa: string;
  category: 'helpline' | 'university' | 'portal' | 'fieldCenter';
  regionEn: string;
  regionTa: string;
  languagesEn: string;
  languagesTa: string;
  hoursEn: string;
  hoursTa: string;
  descriptionEn: string;
  descriptionTa: string;
  phone?: string;
  website?: string;
  verifiedSource: string;
}

export interface ScanContextInput {
  cropHint: string;
  plotLabel: string;
  growthStage: GrowthStage | '';
  moisture: MoistureCondition | '';
}

export interface AssistantMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  createdAt: string;
}

