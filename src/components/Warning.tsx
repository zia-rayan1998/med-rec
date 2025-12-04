
import React from 'react';

interface WarningProps {
    unmatched: string[];
}

const Warning: React.FC<WarningProps> = ({ unmatched }) => {
    return (
        <div className="max-w-4xl mx-auto my-6 p-5 bg-orange-500/10 border-l-4 border-orange-400 rounded-r-lg animate-slideInLeft">
            <p className="text-orange-300">
                <i className="fas fa-exclamation-circle mr-3"></i>
                <strong>Could not recognize:</strong> {unmatched.join(', ')}
            </p>
        </div>
    );
};

export default Warning;
