
import React from 'react';
import { ICONS } from '../constants';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 py-4 px-4 md:px-8">
      <div className="container mx-auto bg-slate-800/50 backdrop-blur-lg border border-slate-700/50 rounded-xl shadow-lg flex justify-between items-center p-3">
        <div className="flex items-center gap-3">
          {ICONS.logo}
          <span className="text-xl font-bold text-white">IntelliDesign AI</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
          <a href="#" className="hover:text-white transition-colors">Features</a>
          <a href="#" className="hover:text-white transition-colors">Templates</a>
          <a href="#" className="hover:text-white transition-colors">Pricing</a>
          <a href="#" className="hover:text-white transition-colors">Dashboard</a>
        </nav>
        <div className="flex items-center gap-4">
          <button className="hidden sm:block bg-slate-700 hover:bg-slate-600 text-white text-sm font-semibold py-2 px-4 rounded-lg transition-colors">
            Log In
          </button>
          <button className="bg-gradient-to-r from-sky-500 to-fuchsia-500 hover:opacity-90 text-white text-sm font-semibold py-2 px-4 rounded-lg transition-opacity">
            Sign Up
          </button>
          <img src="https://picsum.photos/id/237/40/40" alt="User Avatar" className="w-8 h-8 rounded-full border-2 border-slate-600 hidden md:block" />
        </div>
      </div>
    </header>
  );
};

export default Header;
