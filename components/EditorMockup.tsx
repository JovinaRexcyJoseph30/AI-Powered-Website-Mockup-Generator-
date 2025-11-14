
import React from 'react';
import { ICONS } from '../constants';

// Define components inside the file but outside the main component to prevent re-renders.
const Panel: React.FC<{ title: string; children: React.ReactNode; icon: React.ReactNode }> = ({ title, children, icon }) => (
  <div className="bg-slate-800/60 rounded-lg p-3 space-y-3">
    <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
      {icon}
      <span>{title}</span>
    </div>
    <div className="space-y-3">{children}</div>
  </div>
);

const LayerItem: React.FC<{ name: string; icon: React.ReactNode; locked?: boolean }> = ({ name, icon, locked }) => (
  <div className="flex items-center justify-between text-xs p-2 rounded-md hover:bg-slate-700/50 cursor-pointer text-slate-300">
    <div className="flex items-center gap-2">
      {icon}
      <span>{name}</span>
    </div>
    {locked ? ICONS.lock : ICONS.eye}
  </div>
);

const ColorSwatch: React.FC<{ color: string }> = ({ color }) => (
  <div className={`w-6 h-6 rounded-md ${color} border-2 border-slate-600`}></div>
);

const EditorMockup: React.FC = () => {
  return (
    <section className="my-16">
      <div className="bg-slate-800/30 backdrop-blur-xl border border-slate-700 rounded-2xl shadow-2xl shadow-slate-900/50 p-2 md:p-4 overflow-hidden">
        {/* Editor Toolbar */}
        <div className="flex items-center justify-between bg-slate-900/50 p-2 rounded-lg mb-2 md:mb-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-slate-400">{ICONS.cursor}<span>Select</span></div>
            <div className="flex items-center gap-1 text-slate-400">{ICONS.text}<span>Text</span></div>
            <div className="flex items-center gap-1 text-slate-400">{ICONS.shapes}<span>Shape</span></div>
          </div>
          <div className="hidden md:flex items-center gap-2 text-slate-400">
            <button className="p-1.5 rounded-md hover:bg-slate-700">{ICONS.undo}</button>
            <button className="p-1.5 rounded-md hover:bg-slate-700">{ICONS.redo}</button>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 hidden lg:block">collaboration@intellidesign.ai</span>
            <img src="https://picsum.photos/id/1005/32/32" alt="Avatar 1" className="w-6 h-6 rounded-full border-2 border-pink-500"/>
            <img src="https://picsum.photos/id/1025/32/32" alt="Avatar 2" className="w-6 h-6 rounded-full border-2 border-green-500 -ml-3"/>
            <button className="bg-sky-500 text-white text-xs font-semibold py-1.5 px-3 rounded-md">Share</button>
          </div>
        </div>

        {/* Main Editor Area */}
        <div className="grid grid-cols-12 gap-2 md:gap-4">
          {/* Left Panel - Layers */}
          <div className="col-span-12 lg:col-span-2 space-y-2 md:space-y-4">
             <Panel title="Layers" icon={ICONS.layers}>
              <LayerItem name="Hero Section" icon={ICONS.layout} locked />
              <LayerItem name="CTA Button" icon={ICONS.button} />
              <LayerItem name="Main Image" icon={ICONS.image} />
              <LayerItem name="Background" icon={ICONS.background} locked />
            </Panel>
             <Panel title="Assets" icon={ICONS.assets}>
                <div className="grid grid-cols-4 gap-2">
                    <div className="aspect-square bg-slate-700 rounded-md"></div>
                    <div className="aspect-square bg-slate-700 rounded-md"></div>
                    <div className="aspect-square bg-slate-700 rounded-md"></div>
                    <div className="aspect-square bg-slate-700 rounded-md flex items-center justify-center text-slate-400">{ICONS.plus}</div>
                </div>
            </Panel>
          </div>

          {/* Canvas */}
          <div className="col-span-12 lg:col-span-7 bg-slate-700/30 rounded-lg aspect-[16/9] lg:aspect-auto flex items-center justify-center p-4">
             <div className="w-full max-w-md bg-white/10 p-8 rounded-lg shadow-lg text-center">
                <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-fuchsia-400">Welcome</h2>
                <p className="text-slate-300 mt-2">This is your canvas</p>
                <img src="https://picsum.photos/seed/design/400/200" className="rounded-lg mt-4" alt="canvas content"/>
             </div>
          </div>

          {/* Right Panel - Properties */}
          <div className="col-span-12 lg:col-span-3 space-y-2 md:space-y-4">
            <Panel title="Typography" icon={ICONS.typography}>
              <select className="bg-slate-700 text-slate-200 text-xs w-full p-2 rounded-md border border-slate-600">
                <option>Inter</option>
                <option>Roboto</option>
              </select>
              <div className="flex items-center gap-2">
                <input type="number" defaultValue="72" className="bg-slate-700 text-slate-200 text-xs w-full p-2 rounded-md border border-slate-600" />
                <input type="text" defaultValue="Extrabold" className="bg-slate-700 text-slate-200 text-xs w-full p-2 rounded-md border border-slate-600" />
              </div>
            </Panel>
             <Panel title="Color Palette" icon={ICONS.palette}>
               <div className="flex gap-2">
                 <ColorSwatch color="bg-sky-500" />
                 <ColorSwatch color="bg-fuchsia-500" />
                 <ColorSwatch color="bg-emerald-500" />
                 <ColorSwatch color="bg-amber-500" />
                 <div className="w-6 h-6 rounded-md bg-slate-700 flex items-center justify-center text-slate-400">{ICONS.plus}</div>
               </div>
            </Panel>
            <Panel title="Effects" icon={ICONS.effects}>
               <div className="text-xs text-slate-300 space-y-2">
                   <span>Shadow</span>
                   <input type="range" className="w-full" />
                   <span>Gradient</span>
                   <div className="h-6 w-full rounded-md bg-gradient-to-r from-sky-500 to-fuchsia-500"></div>
               </div>
            </Panel>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EditorMockup;
