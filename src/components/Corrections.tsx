
import React from 'react';
import type { SymptomCorrection } from '../types';

interface CorrectionsProps {
    corrections: SymptomCorrection[];
}

const Corrections: React.FC<CorrectionsProps> = ({ corrections }) => {
    return (
        <div className="max-w-4xl mx-auto my-6 p-6 bg-yellow-500/10 border-l-4 border-yellow-400 rounded-r-lg animate-slideInLeft">
            <h4 className="text-xl font-semibold text-yellow-300 mb-3 flex items-center gap-3">
                <i className="fas fa-check-circle"></i>
                Symptom Auto-Corrections:
            </h4>
            <ul className="list-none space-y-2">
                {corrections.map((correction, index) => (
                    <li key={index} className="p-3 bg-white/5 rounded-md">
                        <i className="fas fa-arrow-right text-yellow-400 mr-3"></i>
                        "<strong className="text-gray-300">{correction.original}</strong>" 
                        → corrected to 
                        "<strong className="text-white">{correction.corrected}</strong>"
                        <span className="text-green-400 ml-2">({correction.score.toFixed(0)}% match)</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Corrections;
