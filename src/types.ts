
export interface SymptomCorrection {
    original: string;
    corrected: string;
    score: number;
}

export interface DiagnosisResult {
    predictedDisease: string;
    confidence: number;
    description: string;
    precautions: string[];
    medications: string[];
    workouts: string[];
    diets: string[];
    symptomCorrections: SymptomCorrection[];
    unmatchedSymptoms: string[];
}

export type ModalType = 'disease' | 'description' | 'precautions' | 'medications' | 'workouts' | 'diets';
