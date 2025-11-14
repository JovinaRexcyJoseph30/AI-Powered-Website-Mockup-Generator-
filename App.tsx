
import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import EditorMockup from './components/EditorMockup';
import FeaturesSection from './components/FeaturesSection';
import AIAssistant from './components/AIAssistant';

const App: React.FC = () => {
  return (
    <div className="bg-slate-900 text-gray-200 font-sans min-h-screen overflow-x-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-grid-slate-700/[0.05] -z-1"></div>
      <div className="absolute top-0 left-[-20%] w-[60%] h-[60%] bg-gradient-to-r from-fuchsia-600/30 to-purple-600/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-0 right-[-20%] w-[60%] h-[60%] bg-gradient-to-l from-sky-500/30 to-blue-600/10 rounded-full blur-3xl -z-10 animate-pulse animation-delay-4000"></div>

      <Header />
      <main className="container mx-auto px-4 md:px-8">
        <HeroSection />
        <EditorMockup />
        <FeaturesSection />
      </main>
      <AIAssistant />
      <footer className="text-center py-8 text-slate-500 text-sm">
        <p>&copy; 2024 IntelliDesign AI. All rights reserved. This is a mockup application.</p>
      </footer>
    </div>
  );
};

export default App;
