
import React from 'react';
import type { ModalType } from '../types';

interface ResultsProps {
    onButtonClick: (modal: ModalType) => void;
}

const resultButtons: { type: ModalType; label: string; icon: string; style: string }[] = [
    { type: 'disease', label: 'Disease', icon: 'fas fa-disease', style: 'from-orange-500 to-orange-700' },
    { type: 'description', label: 'Description', icon: 'fas fa-info-circle', style: 'from-blue-500 to-blue-700' },
    { type: 'precautions', label: 'Precautions', icon: 'fas fa-shield-alt', style: 'from-purple-500 to-purple-700' },
    { type: 'medications', label: 'Medications', icon: 'fas fa-pills', style: 'from-pink-500 to-pink-700' },
    { type: 'workouts', label: 'Workouts', icon: 'fas fa-dumbbell', style: 'from-green-500 to-green-700' },
    { type: 'diets', label: 'Diets', icon: 'fas fa-utensils', style: 'from-yellow-400 to-yellow-600' },
];

const Results: React.FC<ResultsProps> = ({ onButtonClick }) => {
    return (
        <div className="my-16">
            <div className="text-center mb-10">
                <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">
                    <i className="fas fa-file-medical-alt mr-3"></i>AI Diagnosis Results
                </h1>
            </div>
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                    {resultButtons.map(({ type, label, icon, style }) => (
                        <button
                            key={type}
                            onClick={() => onButtonClick(type)}
                            className={`p-5 text-white text-lg font-bold rounded-2xl cursor-pointer transition-all duration-300 ease-in-out shadow-lg hover:shadow-2xl hover:-translate-y-2 hover:scale-105 bg-gradient-to-br ${style}`}
                        >
                            <i className={`${icon} mr-2`}></i> {label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Results;
