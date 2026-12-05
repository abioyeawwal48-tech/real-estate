import React, { useState } from 'react';
import { Maximize2, X, Sparkles, ArrowRight } from 'lucide-react';
import { SAMPLE_LOOKBOOK } from '../data/fashionData';

interface LookbookGalleryProps {
  onOpenEnquiry: (targetItem?: string, enquiryType?: string) => void;
}

export const LookbookGallery: React.FC<LookbookGalleryProps> = ({ onOpenEnquiry }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedPhoto, setSelectedPhoto] = useState<typeof SAMPLE_LOOKBOOK[0] | null>(null);

  const categories = ['All', 'Haute Couture', 'Textile Gallery', 'Craftsmanship', 'Traditional Luxury', 'Ready-to-Wear'];

  const filteredItems = SAMPLE_LOOKBOOK.filter((item) => {
    if (activeCategory === 'All') return true;
    return item.category === activeCategory;
  });

  return (
    <section id="lookbook" className="py-16 lg:py-24 bg-[#FAF7F2] text-[#17181C] border-t border-[#E8E4DA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <div className="text-xs uppercase tracking-[0.2em] font-semibold text-[#8B6B2B] mb-2">
            Visual Inspiration & Lookbook
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#121212]">
            The Wilowin Fashion Gallery
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#555555] font-light leading-relaxed">
            Witness the confluence of ancient African textile artistry and contemporary high-fashion tailoring. Every cut is an expression of individuality.
          </p>
        </div>

        {/* Filter categories */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-[#121212] text-white shadow-xs'
                  : 'bg-[#EDE8DE] text-[#555555] hover:bg-[#E2DDD2] hover:text-[#121212]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry / Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedPhoto(item)}
              className="group relative bg-[#EDE8DE] rounded-2xl overflow-hidden cursor-pointer border border-[#DDD7CB] aspect-4/5 shadow-xs hover:shadow-xl transition-all duration-300"
            >
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

              <div className="absolute top-4 right-4 p-2 rounded-full bg-black/40 text-white backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </div>

              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold block mb-1">
                  {item.category}
                </span>
                <h4 className="text-lg font-serif font-bold text-white mb-1">
                  {item.title}
                </h4>
                <p className="text-xs text-[#CCCCCC] font-light line-clamp-2">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Zoom Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#1A1A1A] rounded-2xl border border-[#333333] overflow-hidden text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-16/10 bg-black">
              <img
                src={selectedPhoto.image}
                alt={selectedPhoto.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold">
                  {selectedPhoto.category}
                </span>
                <h3 className="text-xl font-serif font-bold text-white mt-0.5">
                  {selectedPhoto.title}
                </h3>
                <p className="text-xs text-[#A0A0A0] mt-1 max-w-xl">
                  {selectedPhoto.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  const title = selectedPhoto.title;
                  setSelectedPhoto(null);
                  onOpenEnquiry(title, 'Custom Tailoring');
                }}
                className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#121212] bg-[#D4AF37] hover:bg-[#E5C158] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Recreate or Enquire on this Look
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
