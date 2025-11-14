
import React, { useState } from 'react';
import { ICONS } from '../constants';

const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {isOpen && (
      <div className="w-80 md:w-96 h-[500px] bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-2xl shadow-2xl flex flex-col mb-4 origin-bottom-right transition-all duration-300 animate-in fade-in slide-in-from-bottom-5">
        <header className="flex items-center justify-between p-4 border-b border-slate-700">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-500 to-fuchsia-500 flex items-center justify-center">
              {ICONS.sparkles}
            </div>
            <h3 className="font-bold text-white">AI Assistant</h3>
          </div>
           <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white p-1 rounded-full">{ICONS.close}</button>
        </header>
        <div className="flex-1 p-4 space-y-4 overflow-y-auto">
            {/* AI Response */}
            <div className="flex items-start gap-2.5">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-500 to-fuchsia-500 flex items-center justify-center shrink-0 mt-1">
                    {ICONS.sparkles}
                </div>
                <div className="flex flex-col gap-1 w-full max-w-[320px]">
                    <div className="leading-1.5 p-3 border-slate-700 bg-slate-700 rounded-e-xl rounded-es-xl">
                        <p className="text-sm font-normal text-slate-200">Hello! How can I help you design today?</p>
                    </div>
                </div>
            </div>

            {/* User Query */}
             <div className="flex items-start gap-2.5 justify-end">
                <div className="flex flex-col gap-1 w-full max-w-[320px]">
                    <div className="leading-1.5 p-3 border-slate-700 bg-sky-600 rounded-s-xl rounded-ee-xl">
                        <p className="text-sm font-normal text-white">Make the main headline bigger and more impactful.</p>
                    </div>
                </div>
                <img className="w-8 h-8 rounded-full shrink-0 mt-1" src="https://picsum.photos/id/237/32/32" alt="user image" />
            </div>

             {/* AI Response with suggestions */}
            <div className="flex items-start gap-2.5">
                 <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-500 to-fuchsia-500 flex items-center justify-center shrink-0 mt-1">
                    {ICONS.sparkles}
                </div>
                <div className="flex flex-col gap-2 w-full max-w-[320px]">
                    <div className="leading-1.5 p-3 border-slate-700 bg-slate-700 rounded-e-xl rounded-es-xl">
                        <p className="text-sm font-normal text-slate-200">Sure! I've increased the font size and applied a gradient. Here are a few options:</p>
                    </div>
                     <div className="flex gap-2">
                        <button className="text-xs bg-slate-600/50 hover:bg-slate-600 border border-slate-500 rounded-lg px-3 py-1.5">Option 1</button>
                        <button className="text-xs bg-slate-600/50 hover:bg-slate-600 border border-slate-500 rounded-lg px-3 py-1.5">Option 2</button>
                    </div>
                </div>
            </div>
        </div>
        <footer className="p-3 border-t border-slate-700">
            <div className="relative">
                <input type="text" placeholder="Ask AI to edit or generate..." className="w-full bg-slate-700 border border-slate-600 rounded-lg text-sm text-white placeholder-slate-400 p-2.5 pl-4 pr-10 focus:ring-sky-500 focus:border-sky-500"/>
                <button className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-white">
                    {ICONS.send}
                </button>
            </div>
        </footer>
      </div>
      )}
      <button onClick={() => setIsOpen(!isOpen)} className="w-16 h-16 bg-gradient-to-br from-sky-500 to-fuchsia-500 rounded-full flex items-center justify-center shadow-lg hover:opacity-90 transition-opacity">
        {ICONS.sparklesBig}
      </button>
    </div>
  );
};

export default AIAssistant;
