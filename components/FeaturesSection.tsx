
import React from 'react';
import { ICONS } from '../constants';

const features = [
  {
    icon: ICONS.aiDesign,
    title: 'AI Design Assistance',
    description: 'Let our AI generate layouts, suggest color palettes, and create design variations in seconds.',
  },
  {
    icon: ICONS.collaboration,
    title: 'Real-time Collaboration',
    description: 'Work with your team on the same canvas simultaneously, with shared libraries and live comments.',
  },
  {
    icon: ICONS.versionControl,
    title: 'Advanced Version Control',
    description: 'Never lose your progress. Track changes, revert to previous versions, and manage design branches.',
  },
  {
    icon: ICONS.templates,
    title: 'Vast Template Library',
    description: 'Kickstart your projects with thousands of professionally designed and fully customizable templates.',
  },
  {
    icon: ICONS.export,
    title: 'One-Click Export',
    description: 'Export your designs in various formats and resolutions, perfectly optimized for web, mobile, and print.',
  },
    {
    icon: ICONS.animation,
    title: 'Animation & Prototyping',
    description: 'Bring your designs to life with intuitive animation tools and create interactive prototypes.',
  },
];

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="bg-slate-800/40 backdrop-blur-lg border border-slate-700 rounded-xl p-6 transform hover:-translate-y-1 transition-transform duration-300">
    <div className="w-12 h-12 bg-slate-700/50 rounded-lg flex items-center justify-center text-sky-400 mb-4">
      {icon}
    </div>
    <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
    <p className="text-slate-400 text-sm">{description}</p>
  </div>
);

const FeaturesSection: React.FC = () => {
  return (
    <section className="py-20 md:py-32">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-400">
          A Workflow That Just Works
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-slate-400">
          Everything you need to go from idea to polished design, faster than ever before.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {features.map((feature, index) => (
          <FeatureCard key={index} {...feature} />
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
