import React, { useState } from 'react';

interface SymptomFormProps {
    symptoms: string;
    onSymptomsChange: (value: string) => void;
    onAnalyze: () => void;
    isLoading: boolean;
    error: string;
}

const SymptomForm: React.FC<SymptomFormProps> = ({ symptoms, onSymptomsChange, onAnalyze, isLoading, error }) => {
    const [isListening, setIsListening] = useState(false);
    const [transcription, setTranscription] = useState('');

    const handleSpeechRecognition = () => {
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            alert('Speech recognition is not supported in your browser. Please use Chrome or Edge.');
            return;
        }

        // FIX: Cast window to any to access browser-specific SpeechRecognition APIs.
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        const recognition = new SpeechRecognition();

        recognition.lang = 'en-US';
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onstart = () => {
            setIsListening(true);
            setTranscription('🎤 Listening...');
        };

        recognition.onresult = (event: any) => {
            const result = event.results[0][0].transcript;
            setTranscription(result);
            onSymptomsChange(result);
        };

        recognition.onerror = (event: any) => {
            console.error('Speech recognition error:', event.error);
            setTranscription(`❌ Error: ${event.error}`);
        };

        recognition.onend = () => {
            setIsListening(false);
        };

        recognition.start();
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onAnalyze();
    };

    return (
        <div className="bg-gradient-to-br from-[#131b3a] to-[rgba(19,27,58,0.8)] rounded-3xl p-8 md:p-12 shadow-2xl shadow-black/50 border border-blue-500/30 backdrop-blur-sm animate-fadeInUp max-w-4xl mx-auto">
            <form onSubmit={handleSubmit}>
                <div className="form-group mb-6">
                    <label htmlFor="symptoms" className="text-lg font-semibold text-blue-300 mb-3 flex items-center gap-3">
                        <i className="fas fa-notes-medical text-blue-400"></i>
                        Enter Your Symptoms:
                    </label>
                    <input
                        type="text"
                        className="w-full bg-white/5 border-2 border-blue-600 text-white rounded-2xl p-4 text-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition duration-300"
                        id="symptoms"
                        name="symptoms"
                        placeholder="e.g., headache, fever, fatigue, cough..."
                        autoComplete="off"
                        value={symptoms}
                        onChange={(e) => onSymptomsChange(e.target.value)}
                    />
                </div>
                
                <div className="text-center my-6">
                    <button
                        type="button"
                        onClick={handleSpeechRecognition}
                        disabled={isListening}
                        className={`px-8 py-3 font-semibold text-white rounded-full transition-all duration-300 flex items-center gap-3 mx-auto shadow-lg hover:-translate-y-1 ${isListening ? 'bg-gradient-to-r from-red-500 to-pink-500 cursor-not-allowed' : 'bg-gradient-to-r from-blue-500 to-blue-700 hover:shadow-blue-500/40'}`}
                    >
                        {isListening ? (
                            <>
                                <i className="fas fa-microphone-slash"></i>
                                Listening...
                            </>
                        ) : (
                            <>
                                <i className="fas fa-microphone"></i>
                                Start Voice Input
                            </>
                        )}
                    </button>
                </div>

                {transcription && (
                    <div className="bg-cyan-500/10 border-2 border-dashed border-cyan-400 rounded-2xl p-5 my-5 min-h-[60px] text-cyan-300 text-lg text-center flex items-center justify-center">
                        {transcription || '🎤 Voice input will appear here...'}
                    </div>
                )}


                {error && (
                    <div className="bg-red-500/20 border-2 border-red-500 rounded-2xl p-4 text-red-400 font-semibold mt-4 animate-shake flex items-center gap-3">
                        <i className="fas fa-exclamation-triangle"></i> {error}
                    </div>
                )}

                <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold text-xl p-5 rounded-2xl mt-6 uppercase tracking-wider transition-all duration-300 shadow-lg hover:shadow-red-500/40 hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={isLoading}
                >
                    {isLoading ? (
                         <span className="flex items-center justify-center gap-3">
                            <span className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin-custom"></span>
                            Analyzing...
                         </span>
                    ) : (
                        <span className="flex items-center justify-center gap-3">
                            <i className="fas fa-diagnoses"></i> Analyze Symptoms
                        </span>
                    )}
                </button>
            </form>
        </div>
    );
};

export default SymptomForm;