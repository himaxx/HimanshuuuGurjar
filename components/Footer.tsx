
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1A202C] text-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-12">
          <img 
            src="https://lh3.googleusercontent.com/d/1Jl1ZPjFDiCI4_a-sLfDgDDQi9BktT61L" 
            alt="ABTMM Logo" 
            className="h-16 w-auto mb-6 filter brightness-0 invert" 
            onError={(e) => {
              (e.target as HTMLImageElement).src = "https://placehold.co/200x80/ffffff/000000?text=ABTMM";
            }}
          />
          <p className="text-xl font-bold tracking-tight text-red-500 uppercase">Stronger Women... Stronger World</p>
          <h2 className="text-3xl font-bold mt-8 mb-12 border-b-2 border-red-600 pb-2 uppercase tracking-wider">Contact</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto mb-16">
          {/* President Contact */}
          <div className="flex flex-col items-center md:items-start space-y-4 p-6 rounded-lg bg-slate-800/30 border border-slate-700">
            <h3 className="text-lg font-bold flex items-center">
              <span className="text-red-500 mr-2">📍</span>
              Smt. Suman Nahata (National President)
            </h3>
            <div className="flex flex-col space-y-2 text-slate-300">
              <a href="tel:9818854120" className="flex items-center hover:text-white transition-colors">
                <span className="text-red-500 mr-2 font-bold">📞</span> 9818854120
              </a>
              <a href="mailto:president@abtmm.org" className="flex items-center hover:text-white transition-colors">
                <span className="text-red-500 mr-2 font-bold">✉️</span> president@abtmm.org
              </a>
            </div>
          </div>

          {/* Secretary Contact */}
          <div className="flex flex-col items-center md:items-start space-y-4 p-6 rounded-lg bg-slate-800/30 border border-slate-700">
            <h3 className="text-lg font-bold flex items-center">
              <span className="text-red-500 mr-2">📍</span>
              Smt. Rachana Hiran (General Secretary)
            </h3>
            <div className="flex flex-col space-y-2 text-slate-300">
              <a href="tel:9821385587" className="flex items-center hover:text-white transition-colors">
                <span className="text-red-500 mr-2 font-bold">📞</span> 9821385587
              </a>
              <a href="mailto:secretary@abtmm.org" className="flex items-center hover:text-white transition-colors">
                <span className="text-red-500 mr-2 font-bold">✉️</span> secretary@abtmm.org
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-12 text-center">
          <h3 className="text-2xl font-bold uppercase mb-8 tracking-widest">Stay Connected</h3>
          <div className="flex flex-wrap justify-center gap-6">
            <SocialLink href="#" label="YouTube" icon="📺" />
            <SocialLink href="#" label="Facebook" icon="👥" />
            <SocialLink href="#" label="Instagram" icon="📸" />
            <SocialLink href="#" label="X" icon="🐦" />
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500 gap-4">
          <div className="flex items-center space-x-2">
             <span>Powered By:</span>
             <span className="text-white font-bold tracking-tighter text-xl italic uppercase">Santronix</span>
          </div>
          <div className="flex flex-wrap justify-center gap-4 uppercase font-bold text-xs tracking-widest">
            <a href="#" className="hover:text-red-500">Home</a>
            <a href="#" className="hover:text-red-500">About Us</a>
            <a href="#" className="hover:text-red-500">Privacy/ Refund Policy</a>
            <a href="#" className="hover:text-red-500">Activities</a>
            <a href="#" className="hover:text-red-500">Courses</a>
            <a href="#" className="hover:text-red-500">Gallery</a>
            <a href="#" className="hover:text-red-500">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const SocialLink: React.FC<{ href: string; label: string; icon: string }> = ({ href, label, icon }) => (
  <a href={href} className="group flex flex-col items-center space-y-2 p-4 rounded-xl hover:bg-slate-800 transition-colors">
    <div className="w-12 h-12 flex items-center justify-center bg-slate-700 rounded-lg group-hover:bg-red-600 transition-colors text-2xl shadow-lg">
      {icon}
    </div>
    <span className="text-xs uppercase font-bold text-slate-400 group-hover:text-white transition-colors tracking-widest">
      {label}
    </span>
  </a>
);

export default Footer;
