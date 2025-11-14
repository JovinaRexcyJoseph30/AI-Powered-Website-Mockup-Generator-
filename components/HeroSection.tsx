
import React from 'react';

const HeroSection: React.FC = () => {
  return (
    <section className="text-center py-20 md:py-32">
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-400">
        Design at the Speed of Thought
      </h1>
      <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-slate-400">
        IntelliDesign is a revolutionary AI-powered platform that transforms your ideas into stunning visuals. Effortlessly create, edit, and collaborate in a futuristic workspace.
      </p>
      <div className="mt-10 flex justify-center items-center gap-4">
        <button className="bg-gradient-to-r from-sky-500 to-fuchsia-500 hover:opacity-90 text-white font-semibold py-3 px-8 rounded-lg transition-opacity shadow-lg shadow-sky-500/20">
          Start Designing for Free
        </button>
        <button className="bg-slate-800/80 hover:bg-slate-700/80 backdrop-blur-sm border border-slate-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors">
          Watch Demo
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
