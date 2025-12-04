
import React, { ReactNode } from 'react';

interface InfoModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    iconClass: string;
    children: ReactNode;
}

const InfoModal: React.FC<InfoModalProps> = ({ isOpen, onClose, title, iconClass, children }) => {
    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4 transition-opacity duration-300"
            onClick={onClose}
        >
            <div 
                className="bg-[#131b3a] border-2 border-blue-600 rounded-2xl overflow-hidden shadow-2xl shadow-blue-500/20 w-full max-w-lg md:max-w-2xl transform transition-transform duration-300 scale-95 animate-fadeInUp"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="bg-gradient-to-r from-[#0a0e27] to-[#131b3a] p-5 border-b-2 border-blue-600 flex justify-between items-center">
                    <h5 className="text-xl font-bold text-blue-400">
                        <i className={`${iconClass} mr-3`}></i>{title}
                    </h5>
                    <button onClick={onClose} className="text-gray-300 hover:text-white transition-colors text-2xl">&times;</button>
                </div>
                <div className="p-8 text-lg leading-relaxed max-h-[70vh] overflow-y-auto">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default InfoModal;
