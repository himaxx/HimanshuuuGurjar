
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Initiatives from './components/Initiatives';
import HumsafarPage from './components/HumsafarPage';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'home' | 'humsafar'>('home');

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FCFCFD]">
      <Navbar setView={setCurrentView} currentView={currentView} />
      <main className="flex-grow">
        {currentView === 'home' ? (
          <>
            <Hero />
            <section className="max-w-5xl mx-auto px-6 py-16 text-center">
              <div className="mb-12 inline-block">
                 <img 
                   src="https://lh3.googleusercontent.com/d/1JnT6AhbCc6PFOmeD1jDJTqAarxC1ZIbo" 
                   alt="Adarsh Parivaar Yojna Illustration" 
                   className="w-full max-w-2xl h-auto mx-auto drop-shadow-2xl transition-transform hover:scale-[1.02] duration-500"
                   onError={(e) => {
                     (e.target as HTMLImageElement).src = "https://placehold.co/600x400?text=Adarsh+Parivaar+Yojna";
                   }}
                 />
              </div>
              <div className="max-w-3xl mx-auto space-y-6">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-800 tracking-tight">
                  Cultivating Values, Empowering Families
                </h2>
                <p className="text-lg md:text-xl leading-relaxed text-slate-600 italic font-medium">
                  Adarsh Parivaar Yojna envisions nurturing families rooted in love, trust, and ethical values. It seeks to create homes that reflect compassion, understanding, and the timeless ideals of Jain philosophy.
                </p>
              </div>
            </section>
            <Initiatives onSelectHumsafar={() => setCurrentView('humsafar')} />
          </>
        ) : (
          <HumsafarPage />
        )}
      </main>
      <Footer />
    </div>
  );
};

export default App;
