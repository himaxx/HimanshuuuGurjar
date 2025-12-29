
import React from 'react';

interface InitiativeProps {
  title: string;
  subtitle: string;
  description: string;
  color: string;
  accentColor: string;
  icon: React.ReactNode;
  imageUrl: string;
  onSelect?: () => void;
}

const InitiativeCard: React.FC<InitiativeProps> = ({ title, subtitle, description, color, accentColor, icon, imageUrl, onSelect }) => {
  return (
    <div 
      onClick={onSelect}
      className={`group flex flex-col bg-white rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] ${onSelect ? 'cursor-pointer' : ''}`}
    >
      <div className={`h-2 w-full ${color}`}></div>
      <div className="relative aspect-[16/10] overflow-hidden">
        <img 
          src={imageUrl} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute bottom-4 right-4 w-14 h-14 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-500">
           <div style={{ color: accentColor }}>{icon}</div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
      </div>

      <div className="p-8 flex-grow flex flex-col">
        <div className="mb-4">
          <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] mb-2 ${color} text-white`}>
            Initiative
          </span>
          <h3 className="text-3xl font-serif font-bold text-slate-900 leading-tight">{title}</h3>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">{subtitle}</p>
        </div>
        <p className="text-slate-600 leading-relaxed text-sm md:text-base flex-grow">{description}</p>
        <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between">
           <button className="text-xs font-bold uppercase tracking-widest flex items-center transition-all duration-300 group-hover:gap-2" style={{ color: accentColor }}>
             {title === 'Humsafar' ? 'Deep Dive' : 'Explore Pillar'}
             <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
             </svg>
           </button>
        </div>
      </div>
    </div>
  );
};

const Initiatives: React.FC<{ onSelectHumsafar: () => void }> = ({ onSelectHumsafar }) => {
  const items: InitiativeProps[] = [
    {
      title: "Ankuram",
      subtitle: "Divine Beginnings Before Birth",
      imageUrl: "https://lh3.googleusercontent.com/d/1Ua21OoG9Zi2_z7OYjaa_g7hlg-fMU4D7",
      description: "Nurturing the soul before it enters the world. Through Garbh Sanskar, we empower expectant mothers to cultivate a sanctuary of peace, virtue, and wisdom within the womb.",
      color: "bg-[#D53F8C]",
      accentColor: "#D53F8C",
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
    },
    {
      title: "Parvarish",
      subtitle: "Architects of Tomorrow",
      imageUrl: "https://lh3.googleusercontent.com/d/11gZUE0WVbsA5UsRczB0sgzgQJ5vEuFjW",
      description: "Parenting is a sacred craft. We provide the tools to blend ancient values with modern psychology, helping parents raise resilient, compassionate children.",
      color: "bg-[#3182CE]",
      accentColor: "#3182CE",
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" /></svg>
    },
    {
      title: "Humsafar",
      subtitle: "The Sacred Bond of Unity",
      imageUrl: "https://lh3.googleusercontent.com/d/1la0paIcDOB9i4_2qnmIZmcR0FefmGavd",
      description: "A Laboratory for a Balanced Married Life. Our workshops foster emotional intelligence, spiritual alignment, and unwavering trust between partners.",
      color: "bg-[#B83280]",
      accentColor: "#B83280",
      onSelect: onSelectHumsafar,
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
    },
    {
      title: "Samvaad",
      subtitle: "The Art of Compassionate Voice",
      imageUrl: "https://lh3.googleusercontent.com/d/1LRyLVoytoXtLyEISWTkj_mULBPuYODtR",
      description: "Communication is the bridge to the heart. We teach the profound art of non-violent expression and empathetic listening within the family.",
      color: "bg-[#E53E3E]",
      accentColor: "#E53E3E",
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
    },
    {
      title: "Baghban",
      subtitle: "Honoring Our Roots",
      imageUrl: "https://lh3.googleusercontent.com/d/17UquVT0T-JdZsB2_Kjnw1OpFjmAOYZ2m",
      description: "Our elders are the garden's wisdom. This program revitalizes intergenerational respect, fostering a culture where the youth find strength in service.",
      color: "bg-[#DD6B20]",
      accentColor: "#DD6B20",
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" /></svg>
    }
  ];

  return (
    <div className="bg-[#FCFCFD] py-28 px-6 border-t border-slate-100">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 max-w-2xl mx-auto">
          <span className="text-red-600 font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">Our Foundational Pillars</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6 leading-tight">Five Paths to a Harmonious Life</h2>
          <div className="w-16 h-1.5 bg-red-600 mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-12">
          {items.map((item, index) => (
            <InitiativeCard key={index} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Initiatives;
