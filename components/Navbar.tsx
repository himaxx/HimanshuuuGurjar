
import React, { useState } from 'react';

interface NavbarProps {
  setView: (view: 'home' | 'humsafar') => void;
  currentView: string;
}

const Navbar: React.FC<NavbarProps> = ({ setView, currentView }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => setView('home')}>
            <img 
              src="https://lh3.googleusercontent.com/d/1Jl1ZPjFDiCI4_a-sLfDgDDQi9BktT61L" 
              alt="ABTMM Logo" 
              className="h-10 md:h-12 w-auto object-contain" 
            />
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center text-[11px] font-bold tracking-[0.15em] text-slate-500 uppercase">
            <button 
              onClick={() => setView('home')} 
              className={`hover:text-red-600 transition-colors ${currentView === 'home' ? 'text-red-600 border-b-2 border-red-600 pb-1' : ''}`}
            >
              Overview
            </button>
            <button 
              onClick={() => setView('humsafar')} 
              className={`hover:text-red-600 transition-colors ${currentView === 'humsafar' ? 'text-red-600 border-b-2 border-red-600 pb-1' : ''}`}
            >
              Humsafar
            </button>
            <a href="#" className="hover:text-red-600 transition-colors">Activities</a>
            <a href="#" className="hover:text-red-600 transition-colors">About Us</a>
            <a href="#" className="px-5 py-2.5 bg-red-600 text-white rounded-full hover:bg-red-700 transition-all shadow-lg shadow-red-200">
              Join Us
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md text-slate-400"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 py-6 px-6 space-y-4 shadow-xl text-center font-bold uppercase tracking-widest text-sm">
          <button onClick={() => { setView('home'); setIsMenuOpen(false); }} className="block w-full text-slate-600 hover:text-red-600">Home</button>
          <button onClick={() => { setView('humsafar'); setIsMenuOpen(false); }} className="block w-full text-red-600">Humsafar</button>
          <a href="#" className="block w-full text-slate-600 hover:text-red-600">Activities</a>
          <a href="#" className="block w-full text-slate-600 hover:text-red-600">About Us</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
