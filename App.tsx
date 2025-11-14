import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import EditorPage from './components/EditorPage';
import TemplateMarketplace from './components/TemplateMarketplace';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-[#0F0F14] text-gray-200 font-sans min-h-screen overflow-x-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#1C1E4A]/40 via-transparent to-transparent -z-0"></div>
      <div className="relative z-10">
        <Header />
        <main className="container mx-auto px-4 md:px-8">
          <HeroSection />
          <EditorPage />
          <TemplateMarketplace />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;