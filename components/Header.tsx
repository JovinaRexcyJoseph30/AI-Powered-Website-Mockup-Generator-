import React from 'react';
import { ICONS } from '../constants';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 py-4">
      <div className="container mx-auto px-4 md:px-8">
        <div className="bg-[#16161D]/70 backdrop-blur-lg border border-white/10 rounded-xl shadow-lg flex justify-between items-center p-3">
          <div className="flex items-center gap-3">
            {ICONS.logo}
            <span className="text-xl font-bold text-white font-poppins">MockupCraft</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-300">
            <a href="#" className="flex items-center gap-2 hover:text-white transition-colors">{ICONS.templates} Templates</a>
            <a href="#" className="flex items-center gap-2 hover:text-white transition-colors">{ICONS.editor} Editor</a>
            <a href="#" className="flex items-center gap-2 hover:text-white transition-colors">{ICONS.ai} AI</a>
            <a href="#" className="flex items-center gap-2 hover:text-white transition-colors">{ICONS.pricing} Pricing</a>
          </nav>
          <div className="flex items-center gap-3">
            <button className="hidden sm:block hover:bg-white/10 text-white text-sm font-semibold py-2 px-4 rounded-lg transition-colors">
              Log In
            </button>
            <button className="bg-gradient-to-r from-[#6B4DE6] to-[#896bff] hover:opacity-90 text-white text-sm font-semibold py-2 px-4 rounded-lg transition-opacity shadow-lg shadow-[#6B4DE6]/20">
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;