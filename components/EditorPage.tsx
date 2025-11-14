import React, { useState } from 'react';
import { ICONS } from '../constants';

const LeftToolbar = () => (
    <div className="w-16 bg-[#16161D] border-r border-white/10 flex flex-col items-center py-4 space-y-2">
        {[ICONS.textTool, ICONS.shapes, ICONS.frames, ICONS.icons, ICONS.illustrations, ICONS.uploads, ICONS.templates].map((icon, index) => (
            <button key={index} className={`p-3 rounded-lg ${index === 0 ? 'bg-[#6B4DE6] text-white' : 'text-gray-400 hover:bg-white/10 hover:text-white'}`}>
                {icon}
            </button>
        ))}
    </div>
);

const RightPanel = () => {
    const [activeTab, setActiveTab] = useState('Properties');
    return (
        <div className="w-72 bg-[#16161D] border-l border-white/10 flex flex-col">
            <div className="flex border-b border-white/10">
                {['Properties', 'Layers', 'AI'].map(tab => (
                    <button 
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`flex-1 p-3 text-sm font-semibold transition-colors ${activeTab === tab ? 'text-white border-b-2 border-[#6B4DE6]' : 'text-gray-400 hover:text-white'}`}>
                        {tab}
                    </button>
                ))}
            </div>
            <div className="flex-1 p-4 overflow-y-auto text-sm space-y-5">
                {activeTab === 'Properties' && (
                    <>
                        <div>
                            <label className="font-medium text-gray-300">Color</label>
                            <div className="flex gap-2 mt-2">
                                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 border-2 border-white/20 ring-2 ring-[#6B4DE6]"></div>
                                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pink-500 to-orange-400"></div>
                                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-cyan-500"></div>
                            </div>
                        </div>
                        <div>
                            <label className="font-medium text-gray-300">Effects</label>
                            <div className="grid grid-cols-2 gap-2 mt-2">
                                <button className="p-2 bg-white/5 border border-white/10 rounded-lg text-gray-300 hover:bg-white/10">Shadow</button>
                                <button className="p-2 bg-white/5 border border-white/10 rounded-lg text-gray-300 hover:bg-white/10">Glow</button>
                                <button className="p-2 bg-white/5 border border-white/10 rounded-lg text-gray-300 hover:bg-white/10">Outline</button>
                            </div>
                        </div>
                    </>
                )}
                {activeTab === 'AI' && (
                     <div className="flex flex-col h-full">
                        <div className="flex-1 space-y-2">
                            <div className="p-3 mb-4 bg-white/5 rounded-lg text-gray-300 text-center">Describe the mockup you want...</div>
                            <h4 className="font-semibold text-gray-400 text-xs uppercase tracking-wider pb-2">Quick Actions</h4>
                            <button className="w-full flex items-center gap-3 p-2 bg-gradient-to-r from-[#6B4DE6]/80 to-[#896bff]/80 text-white rounded-lg hover:opacity-90 transition-opacity">
                                {ICONS.illustrations} Generate Background
                            </button>
                            <button className="w-full flex items-center gap-3 p-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors">
                                {ICONS.logo} Create Logo
                            </button>
                             <button className="w-full flex items-center gap-3 p-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors">
                                {ICONS.ai} Recolor Design
                            </button>
                            <button className="w-full flex items-center gap-3 p-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors">
                                {ICONS.textTool} Suggest Fonts
                            </button>
                            <button className="w-full flex items-center gap-3 p-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors">
                                {ICONS.icons} Replace Icons
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

const TopBar = () => (
    <div className="h-14 bg-[#16161D] border-b border-white/10 flex items-center justify-between px-4 text-sm text-gray-300">
        <div className="flex items-center gap-4">
            <span className="font-semibold">File</span>
            <span className="font-semibold">Edit</span>
            <span className="font-semibold">View</span>
        </div>
        <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-white/10 rounded-lg">{ICONS.undo}</button>
            <button className="p-2 hover:bg-white/10 rounded-lg">{ICONS.redo}</button>
            <div className="w-px h-6 bg-white/10"></div>
            <span>100%</span>
        </div>
        <button className="flex items-center gap-2 bg-gradient-to-r from-[#6B4DE6] to-[#896bff] text-white font-semibold py-2 px-4 rounded-lg transition-transform hover:scale-105 shadow-lg shadow-[#6B4DE6]/20">
            {ICONS.aiMagic}
            <span>Auto-design this</span>
        </button>
    </div>
);


const EditorPage: React.FC = () => {
    return (
        <section className="my-24 md:my-32">
             <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-bold text-white font-poppins">
                    Powerful Mockup Editor
                </h2>
                <p className="mt-4 max-w-2xl mx-auto text-gray-400">
                    Your creative workspace. Drag, drop, and design with precision tools.
                </p>
            </div>
            <div className="relative w-full h-[750px] bg-[#0F0F14] border border-white/10 rounded-2xl shadow-2xl shadow-black/40 overflow-hidden flex flex-col">
                <TopBar />
                <div className="flex flex-1 overflow-hidden">
                    <LeftToolbar />
                    <main className="flex-1 bg-grid relative flex items-center justify-center p-8">
                        {/* Grid background */}
                        <div className="absolute inset-0 z-0 bg-[radial-gradient(#ffffff1a_1px,transparent_1px)] [background-size:32px_32px]"></div>
                        {/* Canvas Area */}
                        <div className="relative z-10 w-[800px] h-[500px] bg-white shadow-2xl rounded-lg p-8">
                            <h1 className="text-3xl font-bold text-gray-900 font-poppins">Your Canvas</h1>
                            <p className="text-gray-600">Start designing your masterpiece.</p>
                        </div>
                    </main>
                    <RightPanel />
                </div>
            </div>
        </section>
    );
};

export default EditorPage;