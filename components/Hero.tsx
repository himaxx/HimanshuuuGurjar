
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-gradient-to-r from-[#4A5568] to-[#2D3748] py-20 px-6 overflow-hidden">
      {/* Subtle Pattern Overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <pattern id="pattern" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M0 40L40 0M-10 10L10 -10M30 50L50 30" stroke="currentColor" strokeWidth="1" fill="none" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#pattern)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 uppercase drop-shadow-md">
          Adarsh Parivaar Yojna
        </h1>
        <div className="flex justify-center items-center space-x-2 text-sm md:text-base font-medium text-slate-300">
          <a href="#" className="hover:text-white transition-colors">HOME</a>
          <span className="text-slate-500">/</span>
          <a href="#" className="hover:text-white transition-colors">ACTIVITIES</a>
          <span className="text-slate-500">/</span>
          <span className="text-white">ADARSH PARIVAAR YOJNA</span>
        </div>
      </div>
    </div>
  );
};

export default Hero;
