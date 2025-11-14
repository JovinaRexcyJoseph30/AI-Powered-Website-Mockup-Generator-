import React from 'react';

const templates = [
  'https://picsum.photos/seed/showcase1/500/600',
  'https://picsum.photos/seed/showcase2/500/600',
  'https://picsum.photos/seed/showcase3/500/600',
  'https://picsum.photos/seed/showcase4/500/600',
  'https://picsum.photos/seed/showcase5/500/600',
];

const HeroSection: React.FC = () => {
  return (
    <section className="text-center py-24 md:py-32">
      <div className="relative">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[50rem] h-[30rem] bg-gradient-to-tr from-[#6B4DE6] to-[#1C1E4A] opacity-20 blur-[120px] rounded-full"></div>
      </div>
      <div className="relative z-10">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white font-poppins leading-tight">
          Create Stunning Mockups <br /> with AI-Powered Tools
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-gray-400">
          Generate designs, edit with powerful tools, and access thousands of templates. The future of creative mockups is here.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
          <button className="w-full sm:w-auto bg-gradient-to-r from-[#6B4DE6] to-[#896bff] text-white font-semibold py-3 px-8 rounded-lg transition-transform hover:scale-105 shadow-2xl shadow-[#6B4DE6]/30">
            Start Designing
          </button>
          <button className="w-full sm:w-auto bg-white/10 border border-white/20 text-white font-semibold py-3 px-8 rounded-lg transition-all hover:bg-white/20">
            Explore Templates
          </button>
        </div>
      </div>
      
      <div className="mt-24 w-full overflow-hidden">
        <div className="flex gap-6 animate-scroll">
          {[...templates, ...templates].map((src, index) => (
            <div key={index} className="flex-shrink-0 w-64 h-80">
              <img src={src} alt={`Template ${index + 1}`} className="w-full h-full object-cover rounded-2xl shadow-lg border-2 border-white/10" />
            </div>
          ))}
        </div>
        <style>{`
          @keyframes scroll {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
          .animate-scroll {
            animation: scroll 40s linear infinite;
          }
        `}</style>
      </div>
    </section>
  );
};

export default HeroSection;