
import React, { useState } from 'react';

const HumsafarPage: React.FC = () => {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  const coreProblems = [
    { title: "मन की बात", icon: "😶", tag: "संवादहीनता" },
    { title: "मोबाइल की लत", icon: "📱", tag: "डिजिटल दूरी" },
    { title: "गुस्सा", icon: "😡", tag: "सहनशीलता" },
    { title: "अपेक्षाएं", icon: "⚖️", tag: "दबाव" },
    { title: "भरोसा", icon: "🔍", tag: "असुरक्षा" },
    { title: "आर्थिक तनाव", icon: "💸", tag: "विवाद" },
    { title: "बाहरी हस्तक्षेप", icon: "🏠", tag: "परिवार" },
    { title: "Couple Time", icon: "⏳", tag: "अभाव" },
    { title: "प्यार की कमी", icon: "💌", tag: "अभिव्यक्ति" },
    { title: "Ego टकराव", icon: "🏔️", tag: "अहंकार" },
  ];

  const workshopSteps = [
    {
      num: "Phase 01",
      title: "Motivational Zoom",
      desc: "विशेषज्ञों द्वारा मासिक लाइव सत्र जो आपके दृष्टिकोण को बदल देंगे।",
      icon: "🎥",
      accent: "bg-red-50 text-red-600",
      details: ["90 मिनट मासिक सत्र", "विशेषज्ञ समाधान", "लाइव प्रश्नोत्तरी"]
    },
    {
      num: "Phase 02",
      title: "Personal Guidance",
      desc: "गोपनीय काउंसलिंग सत्र जहाँ व्यक्तिगत समस्याओं का गहरा समाधान मिलता है।",
      icon: "🛡️",
      accent: "bg-blue-50 text-blue-600",
      details: ["पूर्ण गोपनीयता", "व्यक्तिगत परामर्श", "प्रमाणित कोच"]
    },
    {
      num: "Phase 03",
      title: "Practical Activities",
      desc: "36 ऐसी व्यवहारिक गतिविधियाँ जो आपके रोजमर्रा के जीवन को संवारेंगी।",
      icon: "🧩",
      accent: "bg-purple-50 text-purple-600",
      details: ["दैनिक सुधार कार्य", "व्यवहारिक अभ्यास", "रिश्ते में मजबूती"]
    },
    {
      num: "Phase 04",
      title: "Growth Scorecard",
      desc: "प्रगति को मापने का एक व्यवस्थित तरीका जो आपको सफलता की दिशा दिखाएगा।",
      icon: "📈",
      accent: "bg-green-50 text-green-600",
      details: ["प्रगति ट्रैकिंग", "मासिक विश्लेषण", "निरंतर सुधार"]
    }
  ];

  return (
    <div className="bg-[#FCFCFD] selection:bg-red-100">
      {/* Hero Section - Pure Image Focus */}
      <section className="relative h-[70vh] md:h-[85vh] overflow-hidden group">
        <div className="absolute inset-0 z-0 transition-transform duration-[2000ms] ease-out group-hover:scale-110">
          <img 
            src="https://lh3.googleusercontent.com/d/18GDhYkpeOaFB7KvU_jCmkgUwma_FWrdt" 
            className="w-full h-full object-cover brightness-[0.8] group-hover:brightness-100 transition-all duration-700"
            alt="Hamsafer Workshop Hero"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1516589174184-c685266e430c?auto=format&fit=crop&q=80&w=2000";
            }}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30 pointer-events-none"></div>
        
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
          <div className="w-8 h-12 rounded-full border-2 border-white/50 flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Identity & CTA Section */}
      <section className="relative z-20 -mt-16 md:-mt-24 px-6 pb-20">
        <div className="max-w-5xl mx-auto bg-white rounded-[3rem] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.12)] p-10 md:p-16 text-center border border-slate-100">
          <div className="inline-flex items-center space-x-3 px-5 py-2 rounded-full bg-red-600 text-white text-[10px] font-bold uppercase tracking-[0.3em] mb-8 shadow-xl">
            <span>18 महीने की राष्ट्रीय पहल</span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-serif font-bold text-slate-900 mb-4 tracking-tighter">
            Hamsafer
          </h1>
          <h2 className="text-xl md:text-3xl font-serif text-red-600 mb-8 italic font-medium">
            दांपत्य जीवन समृद्धि एवं पारिवारिक सामंजस्य
          </h2>
          
          <p className="text-slate-500 max-w-2xl mx-auto mb-10 text-lg leading-relaxed">
            एक ऐसा प्रयास… जिसमें रिश्ते बदलते हैं, परिवार खिलते हैं, और जीवन समृद्ध होता है।
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button className="px-14 py-6 bg-red-600 text-white font-bold rounded-full hover:bg-red-700 hover:scale-105 transition-all shadow-2xl shadow-red-200 uppercase tracking-widest text-xs">
              अभी रजिस्टर करें
            </button>
            <button className="px-14 py-6 border-2 border-slate-200 text-slate-600 font-bold rounded-full hover:border-slate-400 transition-all uppercase tracking-widest text-xs">
              अधिक जानकारी
            </button>
          </div>
          
          <div className="mt-12 pt-10 border-t border-slate-50">
             <p className="text-slate-400 font-serif italic text-lg leading-relaxed max-w-xl mx-auto">
               “हर घर खुशहाल हो। हर परिवार आदर्श बने। हर रिश्ता प्रेम और सम्मान से भरा हो।”
             </p>
             <p className="text-red-500 font-bold text-[10px] uppercase tracking-widest mt-4">— सुमनजी नाहटा</p>
          </div>
        </div>
      </section>

      {/* Problem Visualization - Automatic Carousel */}
      <section className="py-24 overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
          <span className="text-red-600 font-bold text-xs uppercase tracking-[0.4em] mb-4 block">The Challenge</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900">चुनौतियां जिनका हम समाधान करते हैं</h2>
        </div>

        <div className="relative flex items-center">
          <div className="absolute left-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-r from-white via-white/80 to-transparent pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-l from-white via-white/80 to-transparent pointer-events-none"></div>

          <div className="flex whitespace-nowrap animate-marquee group">
            <div className="flex space-x-6 px-3">
              {coreProblems.map((prob, i) => (
                <ProblemCard key={i} {...prob} />
              ))}
            </div>
            <div className="flex space-x-6 px-3" aria-hidden="true">
              {coreProblems.map((prob, i) => (
                <ProblemCard key={i + 'dup'} {...prob} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* THE SOLUTION - MASTER PLAN - REIMAGINED LIGHT & CLEAN */}
      <section className="py-32 px-6 bg-slate-50/50 border-y border-slate-100 overflow-hidden relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-24 max-w-3xl mx-auto">
            <span className="text-red-600 font-bold text-[10px] uppercase tracking-[0.5em] mb-4 block">Workshop Roadmap</span>
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-slate-900 mb-8 leading-tight">
              दांपत्य विकास का <span className="text-red-600">मास्टर प्लान</span>
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed">
              एक व्यवस्थित 18-महीने की यात्रा जो आपके दांपत्य को नई ऊंचाइयों पर ले जाएगी। सरलता और प्रभाव का अनूठा संगम।
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            <div className="hidden lg:block absolute top-[45%] left-0 w-full h-[1px] bg-slate-200 z-0"></div>

            {workshopSteps.map((step, idx) => (
              <div 
                key={idx}
                onMouseEnter={() => setHoveredStep(idx + 1)}
                onMouseLeave={() => setHoveredStep(null)}
                className={`relative bg-white p-8 rounded-[2rem] border transition-all duration-500 group shadow-[0_4px_20px_rgba(0,0,0,0.02)] ${
                  hoveredStep === idx + 1 
                    ? 'border-red-200 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.06)] -translate-y-2' 
                    : 'border-slate-100'
                }`}
              >
                <div className={`absolute -top-4 left-8 px-4 py-1 rounded-full text-[10px] font-black tracking-widest uppercase transition-all duration-500 ${
                  hoveredStep === idx + 1 ? 'bg-red-600 text-white shadow-lg' : 'bg-slate-100 text-slate-400'
                }`}>
                  {step.num}
                </div>

                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-10 transition-transform duration-500 ${step.accent} ${
                  hoveredStep === idx + 1 ? 'scale-110 rotate-3' : ''
                }`}>
                  {step.icon}
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-red-600 transition-colors">
                  {step.title}
                </h3>
                
                <p className="text-slate-500 text-sm leading-relaxed mb-8 flex-grow">
                  {step.desc}
                </p>

                <div className="space-y-3 mt-auto pt-6 border-t border-slate-50">
                  {step.details.map((detail, dIdx) => (
                    <div key={dIdx} className="flex items-center text-xs font-medium text-slate-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-500 mr-3 shrink-0"></div>
                      {detail}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-20 text-center">
            <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.2em] italic">
              — रिश्तों को संवारने का एक वैज्ञानिक और आध्यात्मिक मार्ग —
            </p>
          </div>
        </div>
      </section>

      {/* NEW VIDEO SECTION - PREMIUM DISPLAY */}
      <section className="py-32 px-6 bg-white overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col items-center text-center mb-16">
            <span className="text-red-600 font-bold text-[10px] uppercase tracking-[0.5em] mb-4 block">Experience the Vision</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">Humsafar: <span className="text-red-600 italic">एक झलक</span></h2>
            <div className="w-12 h-1 bg-slate-100 rounded-full mb-8"></div>
            <p className="text-slate-500 max-w-2xl leading-relaxed">
              इस संक्षिप्त वीडियो के माध्यम से समझें कि किस प्रकार हमसफर कार्यशाला आपके जीवन में सकारात्मक परिवर्तन लाने के लिए प्रतिबद्ध है।
            </p>
          </div>

          <div className="relative group max-w-5xl mx-auto">
            {/* Elegant Video Frame */}
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden bg-slate-900 shadow-[0_30px_100px_-20px_rgba(0,0,0,0.2)] aspect-video border-8 border-white">
              <iframe 
                src="https://drive.google.com/file/d/1Yy3DQmyFqTxJUVJBUIJ2dCujlk3u2aPb/preview" 
                className="w-full h-full" 
                allow="autoplay"
                title="Humsafar Video Introduction"
              ></iframe>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-red-50 rounded-full blur-3xl opacity-50 -z-10 group-hover:scale-125 transition-transform duration-1000"></div>
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-blue-50 rounded-full blur-3xl opacity-50 -z-10 group-hover:scale-110 transition-transform duration-1000"></div>
            
            {/* Content Accent */}
            <div className="mt-12 flex justify-center">
              <div className="inline-flex items-center space-x-6 px-8 py-4 bg-slate-50 rounded-full border border-slate-100 shadow-sm">
                 <div className="flex -space-x-3">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200"></div>
                    ))}
                 </div>
                 <p className="text-xs font-bold text-slate-600 uppercase tracking-widest">
                   Join 500+ Couples Today
                 </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-red-600 to-red-800 rounded-[3rem] p-12 md:p-24 text-center text-white shadow-2xl shadow-red-200 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8">आज ही कार्यशाला से जुड़ें</h2>
            <p className="text-xl mb-12 opacity-90 max-w-2xl mx-auto">आदर्श परिवार की ओर एक सटीक कदम। अपने दांपत्य जीवन में समृद्धि और खुशहाली लाएं।</p>
            <button className="px-16 py-6 bg-white text-red-600 font-bold rounded-full hover:scale-105 transition-all shadow-2xl uppercase tracking-widest text-sm">
              अभी रजिस्टर करें
            </button>
          </div>
        </div>
      </section>
      
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

const ProblemCard = ({ title, icon, tag }: { title: string; icon: string; tag: string }) => (
  <div className="flex-shrink-0 w-56 p-6 rounded-3xl bg-white border border-slate-100 hover:border-red-100 hover:shadow-[0_15px_30px_-5px_rgba(0,0,0,0.05)] transition-all duration-500 group">
    <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-500">{icon}</div>
    <h3 className="text-base font-bold text-slate-800 mb-1">{title}</h3>
    <span className="text-[9px] font-bold text-red-500/70 uppercase tracking-widest bg-red-50/50 px-2.5 py-1 rounded-full group-hover:bg-red-500 group-hover:text-white transition-all">
      {tag}
    </span>
  </div>
);

export default HumsafarPage;
