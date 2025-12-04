
import React, { useState, useCallback } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import type { DiagnosisResult, ModalType, SymptomCorrection } from './types';
import Navbar from './components/Navbar';
import Header from './components/Header';
import SymptomForm from './components/SymptomForm';
import Corrections from './components/Corrections';
import Warning from './components/Warning';
import Results from './components/Results';
import InfoModal from './components/InfoModal';

const App: React.FC = () => {
    const [symptoms, setSymptoms] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>('');
    const [diagnosis, setDiagnosis] = useState<DiagnosisResult | null>(null);
    const [activeModal, setActiveModal] = useState<ModalType | null>(null);

    const handleAnalyzeSymptoms = useCallback(async () => {
        if (!symptoms.trim()) {
            setError('Please enter your symptoms before analyzing.');
            setDiagnosis(null);
            return;
        }
        
        setIsLoading(true);
        setError('');
        setDiagnosis(null);

        try {
            // FIX: The API key must be obtained from process.env.API_KEY as per the guidelines.
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            
            const responseSchema = {
              type: Type.OBJECT,
              properties: {
                predictedDisease: { type: Type.STRING, description: "The most likely disease based on the symptoms." },
                confidence: { type: Type.NUMBER, description: "A confidence score (0-100) for the prediction." },
                description: { type: Type.STRING, description: "A detailed description of the predicted disease." },
                precautions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "A list of precautions to take for the disease." },
                medications: { type: Type.ARRAY, items: { type: Type.STRING }, description: "A list of common over-the-counter or prescription medications." },
                workouts: { type: Type.ARRAY, items: { type: Type.STRING }, description: "A list of recommended exercises or physical activities." },
                diets: { type: Type.ARRAY, items: { type: Type.STRING }, description: "A list of dietary recommendations." },
                symptomCorrections: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      original: { type: Type.STRING },
                      corrected: { type: Type.STRING },
                      score: { type: Type.NUMBER, description: "Confidence score of the correction (0-100)." }
                    },
                    required: ["original", "corrected", "score"]
                  },
                  description: "A list of any corrections made to the user's input symptoms."
                },
                unmatchedSymptoms: { type: Type.ARRAY, items: { type: Type.STRING }, description: "A list of any input symptoms that could not be recognized or matched." }
              },
              required: ["predictedDisease", "confidence", "description", "precautions", "medications", "workouts", "diets", "symptomCorrections", "unmatchedSymptoms"]
            };

            const response = await ai.models.generateContent({
                model: "gemini-2.5-flash",
                contents: `Please analyze the following symptoms: "${symptoms}". Correct any spelling mistakes or ambiguous terms. Identify any symptoms you don't recognize. Based on the corrected symptoms, provide a likely diagnosis, a description of the condition, common precautions, suggested medications, recommended workouts, and dietary advice.`,
                config: {
                    responseMimeType: "application/json",
                    responseSchema,
                },
            });
            
            const resultText = response.text.trim();
            const resultJson: DiagnosisResult = JSON.parse(resultText);
            setDiagnosis(resultJson);

        } catch (e) {
            console.error(e);
            setError('Failed to analyze symptoms. The AI model may be overloaded. Please try again later.');
        } finally {
            setIsLoading(false);
        }
    }, [symptoms]);
    
    const renderModalContent = () => {
        if (!activeModal || !diagnosis) return null;

        switch (activeModal) {
            case 'disease':
                return (
                    <>
                        <h3 className="text-2xl md:text-3xl text-blue-400">{diagnosis.predictedDisease}</h3>
                        <p className="text-green-400 font-bold mt-4">
                            <i className="fas fa-chart-line mr-2"></i>
                            Confidence: {diagnosis.confidence.toFixed(2)}%
                        </p>
                    </>
                );
            case 'description':
                return <p>{diagnosis.description}</p>;
            case 'precautions':
                return (
                    <ul className="list-none space-y-3">
                        {diagnosis.precautions.map((item, index) => (
                            <li key={index} className="p-3 bg-blue-500/10 border-l-4 border-blue-400 rounded-r-md"><i className="fas fa-check mr-3 text-blue-400"></i>{item}</li>
                        ))}
                    </ul>
                );
            case 'medications':
                 return (
                    <ul className="list-none space-y-3">
                        {diagnosis.medications.map((item, index) => (
                            <li key={index} className="p-3 bg-blue-500/10 border-l-4 border-blue-400 rounded-r-md"><i className="fas fa-capsules mr-3 text-blue-400"></i>{item}</li>
                        ))}
                    </ul>
                );
            case 'workouts':
                 return (
                    <ul className="list-none space-y-3">
                        {diagnosis.workouts.map((item, index) => (
                            <li key={index} className="p-3 bg-blue-500/10 border-l-4 border-blue-400 rounded-r-md"><i className="fas fa-running mr-3 text-blue-400"></i>{item}</li>
                        ))}
                    </ul>
                );
            case 'diets':
                 return (
                    <ul className="list-none space-y-3">
                        {diagnosis.diets.map((item, index) => (
                            <li key={index} className="p-3 bg-blue-500/10 border-l-4 border-blue-400 rounded-r-md"><i className="fas fa-apple-alt mr-3 text-blue-400"></i>{item}</li>
                        ))}
                    </ul>
                );
            default:
                return null;
        }
    };
    
    const getModalTitle = (): string => {
        if (!activeModal) return '';
        const titles: Record<ModalType, string> = {
            disease: 'Predicted Disease',
            description: 'Description',
            precautions: 'Precautions',
            medications: 'Medications',
            workouts: 'Recommended Workouts',
            diets: 'Dietary Recommendations',
        };
        return titles[activeModal];
    }

    const getModalIcon = (): string => {
        if (!activeModal) return '';
        const icons: Record<ModalType, string> = {
            disease: 'fas fa-disease',
            description: 'fas fa-info-circle',
            precautions: 'fas fa-shield-alt',
            medications: 'fas fa-pills',
            workouts: 'fas fa-dumbbell',
            diets: 'fas fa-utensils',
        };
        return icons[activeModal];
    }


    return (
        <div className="relative z-10">
            <Navbar />
            <main>
                <Header />
                <div className="container mx-auto px-4">
                    <SymptomForm
                        symptoms={symptoms}
                        onSymptomsChange={setSymptoms}
                        onAnalyze={handleAnalyzeSymptoms}
                        isLoading={isLoading}
                        error={error}
                    />
                    {diagnosis && diagnosis.symptomCorrections.length > 0 && <Corrections corrections={diagnosis.symptomCorrections} />}
                    {diagnosis && diagnosis.unmatchedSymptoms.length > 0 && <Warning unmatched={diagnosis.unmatchedSymptoms} />}
                    {diagnosis && <Results onButtonClick={setActiveModal} />}
                </div>
            </main>
            <InfoModal
                isOpen={!!activeModal}
                onClose={() => setActiveModal(null)}
                title={getModalTitle()}
                iconClass={getModalIcon()}
            >
                {renderModalContent()}
            </InfoModal>
        </div>
    );
};

export default App;