
import React from 'react';

const Navbar: React.FC = () => {
    return (
        <nav className="bg-[rgba(6,9,24,0.95)] backdrop-blur-md border-b-2 border-blue-600 shadow-lg shadow-blue-600/20 sticky top-0 z-50">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-20">
                    <div className="flex items-center space-x-4">
                        <div className="w-12 h-12">
                            <img className="w-full h-full border-3 border-blue-600 rounded-full animate-pulse-custom" src="https://picsum.photos/id/12/50/50" alt="SmartMeds Logo" />
                        </div>
                        <a className="text-2xl font-bold text-blue-500 hover:text-blue-400 transition-colors" href="#">
                            <i className="fas fa-heartbeat mr-2"></i>
                            SmartMeds
                        </a>
                    </div>
                    
                    <div className="hidden md:flex items-center space-x-8">
                        {['Home', 'About', 'Contact', 'Developer', 'Blog'].map((item, index) => (
                             <a key={item} href="#" className={`relative text-lg text-gray-200 hover:text-blue-400 transition-transform duration-300 transform hover:-translate-y-0.5 ${index === 0 ? 'active' : ''}`}>
                                {item}
                                {index === 0 && <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4/5 h-0.5 bg-blue-500"></span>}
                             </a>
                        ))}
                    </div>

                    <div className="hidden md:block relative">
                        <input className="bg-white/10 border border-blue-600 text-white placeholder-gray-400 rounded-full py-2 pl-5 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-400" type="search" placeholder="Search..." />
                        <button className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-500 hover:text-blue-400">
                             <i className="fas fa-search"></i>
                        </button>
                    </div>
                    
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
