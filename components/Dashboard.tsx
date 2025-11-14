import React, { useState } from 'react';
import { ICONS } from '../constants';

const LeftSidebar = () => (
    <div className="w-16 bg-white border-r border-gray-200 flex flex-col items-center py-4 space-y-6">
        <button className="p-2 rounded-lg bg-blue-100 text-blue-600">{ICONS.cursor}</button>
        <button className="p-2 rounded-lg text-gray-500 hover:bg-gray-100">{ICONS.text}</button>
        <button className="p-2 rounded-lg text-gray-500 hover:bg-gray-100">{ICONS.button}</button>
        <button className="p-2 rounded-lg text-gray-500 hover:bg-gray-100">{ICONS.image}</button>
        <button className="p-2 rounded-lg text-gray-500 hover:bg-gray-100">{ICONS.layout}</button>
    </div>
);

const RightSidebar = () => {
    const [activeTab, setActiveTab] = useState('properties');

    return (
        <div className="w-72 bg-white border-l border-gray-200 flex flex-col">
            <div className="flex border-b border-gray-200">
                <button 
                    onClick={() => setActiveTab('properties')}
                    className={`flex-1 p-3 text-sm font-semibold ${activeTab === 'properties' ? 'text-gray-800 border-b-2 border-blue-600' : 'text-gray-500'}`}>
                    Properties
                </button>
                <button 
                    onClick={() => setActiveTab('ai')}
                    className={`flex-1 p-3 text-sm font-semibold ${activeTab === 'ai' ? 'text-gray-800 border-b-2 border-blue-600' : 'text-gray-500'}`}>
                    AI Assistant
                </button>
            </div>
            <div className="flex-1 p-4 overflow-y-auto">
                {activeTab === 'properties' ? (
                    <div className="space-y-4 text-sm">
                        <div>
                            <label className="font-medium text-gray-700">Font</label>
                            <select className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">
                                <option>Inter</option>
                                <option>Poppins</option>
                            </select>
                        </div>
                        <div>
                            <label className="font-medium text-gray-700">Size</label>
                            <input type="text" defaultValue="16px" className="mt-1 w-full p-2 border border-gray-300 rounded-md"/>
                        </div>
                        <div>
                            <label className="font-medium text-gray-700">Color</label>
                            <div className="flex gap-2 mt-1">
                                <div className="w-7 h-7 rounded-md bg-blue-600 border-2 border-white ring-2 ring-blue-600"></div>
                                <div className="w-7 h-7 rounded-md bg-purple-600"></div>
                                <div className="w-7 h-7 rounded-md bg-gray-800"></div>
                            </div>
                        </div>
                         <div>
                            <label className="font-medium text-gray-700">Spacing</label>
                            <input type="range" className="w-full mt-1"/>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col h-full">
                        <div className="flex-1 space-y-4 text-sm">
                            <div className="p-3 bg-gray-100 rounded-lg">Hi! How can I help you?</div>
                            <div className="p-3 bg-blue-600 text-white rounded-lg ml-auto max-w-xs">Generate a new hero section layout.</div>
                             <div className="p-3 bg-gray-100 rounded-lg">Sure, here are a few options.</div>
                        </div>
                        <div className="relative mt-4">
                            <input type="text" placeholder="Ask AI..." className="w-full p-2 border border-gray-300 rounded-md pr-10"/>
                             <div className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500">{ICONS.send}</div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

const BottomToolbar = () => (
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white border border-gray-200 rounded-lg shadow-md flex items-center divide-x divide-gray-200">
        <button className="p-2 text-gray-600 hover:bg-gray-100">{ICONS.undo}</button>
        <button className="p-2 text-gray-600 hover:bg-gray-100">{ICONS.redo}</button>
        <div className="flex items-center p-2 text-sm text-gray-600">
            <button className="p-1">{ICONS.zoomOut}</button>
            <span>100%</span>
            <button className="p-1">{ICONS.zoomIn}</button>
        </div>
        <button className="p-2 text-gray-600 hover:bg-gray-100">{ICONS.grid}</button>
    </div>
);

const Dashboard: React.FC = () => {
    return (
        <section className="my-16 md:my-24">
            <div className="relative w-full h-[700px] bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden flex">
                <LeftSidebar />
                <main className="flex-1 bg-gray-100 relative">
                    {/* Canvas Area */}
                    <div className="w-[800px] h-[500px] bg-white shadow-lg absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-8">
                         <h1 className="text-3xl font-bold">Your Mockup Canvas</h1>
                         <p className="text-gray-500">Start building your design here.</p>
                    </div>
                    <BottomToolbar />
                </main>
                <RightSidebar />
            </div>
        </section>
    );
};

export default Dashboard;
