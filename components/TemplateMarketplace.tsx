import React from 'react';

const marketplaceTemplates = [
  { image: 'https://picsum.photos/seed/market1/500/375', title: 'Branding Kit Mockup' },
  { image: 'https://picsum.photos/seed/market2/500/375', title: 'Social Media Post Pack' },
  { image: 'https://picsum.photos/seed/market3/500/375', title: 'Poster Design' },
  { image: 'https://picsum.photos/seed/market4/500/375', title: 'Website UI Mockup' },
  { image: 'https://picsum.photos/seed/market5/500/375', title: 'T-Shirt Design' },
  { image: 'https://picsum.photos/seed/market6/500/375', title: 'App Screen Presentation' },
];

const TemplateCard: React.FC<{ image: string; title: string; }> = ({ image, title }) => (
  <div className="group relative overflow-hidden rounded-xl">
    <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
    <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-4 transition-opacity opacity-0 group-hover:opacity-100">
      <h3 className="text-lg font-bold text-white font-poppins">{title}</h3>
      <button className="mt-2 w-full bg-[#6B4DE6] text-white text-sm font-semibold py-2 rounded-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
        Open in Editor
      </button>
    </div>
  </div>
);

const TemplateMarketplace: React.FC = () => {
  return (
    <section className="py-24 md:py-32">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-white font-poppins">
          Template Marketplace
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-gray-400">
          Kickstart your creative process with thousands of professionally designed templates.
        </p>
      </div>
       <div className="flex justify-center gap-4 mb-12">
        {['All', 'Branding', 'Posters', 'Social Media', 'Websites'].map(cat => (
          <button key={cat} className={`px-5 py-2 text-sm font-semibold rounded-lg transition-colors ${cat === 'All' ? 'bg-[#6B4DE6] text-white' : 'bg-white/10 text-gray-300 hover:bg-white/20'}`}>
            {cat}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {marketplaceTemplates.map((template, index) => (
          <TemplateCard key={index} {...template} />
        ))}
      </div>
    </section>
  );
};

export default TemplateMarketplace;