export interface AgroAnalysis {
  disease_name: string;
  health_status: 'Healthy' | 'Diseased' | 'Uncertain';
  confidence_score: number;
  description: string;
  symptoms: string[];
  recovery_steps: string[];
  recommended_fertilizers: string[];
  prevention_tips: string[];
}

export interface AnalysisState {
  isLoading: boolean;
  error: string | null;
  result: AgroAnalysis | null;
  imagePreview: string | null;
}
