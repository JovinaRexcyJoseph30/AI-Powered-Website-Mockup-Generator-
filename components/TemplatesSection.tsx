import React from 'react';
import { ICONS } from '../constants';

const templates = [
  {
    image: 'https://picsum.photos/seed/template1/500/375',
    title: 'SaaS Landing Page',
  },
  {
    image: 'https://picsum.photos/seed/template2/500/375',
    title: 'E-commerce Store',
  },
  {
    image: 'https://picsum.photos/seed/template3/500/375',
    title: 'Portfolio Website',
  },
  {
    image: 'https://picsum.photos/seed/template4/500/375',
    title: 'Blog Layout',
  },
  {
    image: 'https://picsum.photos/seed/template5/500/375',
    title: 'Agency Homepage',
  },
  {
    image: 'https://picsum.photos/seed/template6/500/375',
    title: 'Dashboard UI',
  },
];

const TemplateCard: React.FC<{ image: string; title: string; }> = ({ image, title }) => (
  <div className="group">
    <div className="aspect-[4/3] bg-gray-100 rounded-xl overflow-hidden border border-gray-200 transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1">
      <img src={image} alt={title} className="w-full h-full object-cover" />
    </div>
    <h3 className="text-md font-semibold text-gray-800 mt-3">{title}</h3>
  </div>
);

const TemplatesSection: React.FC = () => {
  return (
    <section className="py-20 md:py-28">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Start with a Professional Template
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-gray-600">
          Choose from a wide variety of professionally designed templates to kickstart your next project.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {templates.map((template, index) => (
          <TemplateCard key={index} {...template} />
        ))}
      </div>
    </section>
  );
};

export default TemplatesSection;
