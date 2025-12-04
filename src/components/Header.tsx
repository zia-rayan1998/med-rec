
import React from 'react';

const Header: React.FC = () => {
    return (
        <div className="container mx-auto px-4">
            <div className="text-center py-10 px-5 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-2xl my-8 max-w-4xl mx-auto border border-blue-500/30 animate-fadeInDown">
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text mb-2">
                    <i className="fas fa-brain"></i> AI Health Care Center
                </h1>
                <p className="text-lg md:text-xl text-blue-300">
                    <i className="fas fa-stethoscope"></i> Advanced Medical Diagnosis with Machine Learning
                </p>
            </div>
        </div>
    );
};

export default Header;
