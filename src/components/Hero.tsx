import React from 'react';
import { ArrowDown, MessageSquare, Sparkles, CheckCircle2, Scissors, Layers, ShieldCheck } from 'lucide-react';
import { heroFashion } from '../data/fashionData';

interface HeroProps {
  onOpenEnquiry: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenEnquiry }) => {
  return (
    <section className="relative pt-24 sm:pt-28 pb-16 lg:pb-24 bg-[#121212] text-white overflow-hidden">
      {/* Subtle background ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Heading Block */}
        <div className="max-w-3xl mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-[#D4AF37] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Wilowin Textiles & Clothing Enterprises</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal tracking-tight text-white leading-[1.12] [text-wrap:balance]">
            Style That Speaks. Quality That Lasts.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#CCCCCC] leading-relaxed max-w-2xl font-light">
            Discover exceptional fabrics, beautifully crafted clothing, and fashion solutions designed to express your unique style.
          </p>

          {/* 3 Call-To-Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#collections"
              className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#121212] bg-[#D4AF37] hover:bg-[#E5C158] rounded-lg transition-colors shadow-sm"
            >
              Explore Our Collection
            </a>
            <a
              href="#services"
              className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-[#3A3A3A] rounded-lg transition-colors"
            >
              Our Services
            </a>
            <button
              type="button"
              onClick={onOpenEnquiry}
              className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#D4AF37] bg-transparent hover:bg-[#D4AF37]/10 border border-[#D4AF37] rounded-lg transition-colors flex items-center gap-2"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Make an Enquiry</span>
            </button>
          </div>
        </div>

        {/* Marquee Visual Frame */}
        <div className="relative rounded-2xl overflow-hidden border border-[#2D2D2D] bg-[#1A1A1A] aspect-16/9 sm:aspect-21/9 lg:aspect-24/10 shadow-2xl">
          <img
            src={heroFashion}
            alt="Wilowin Luxury Fashion and Textiles Collection"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent pointer-events-none" />

          {/* Overlay Tagline & Caption */}
          <div className="absolute bottom-5 sm:bottom-7 left-5 sm:left-8 right-5 sm:right-8 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 text-white">
            <div>
              <div className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-semibold mb-1">
                Haute Couture & Heritage Textiles
              </div>
              <div className="text-xl sm:text-2xl font-serif font-medium">
                The Sovereign Collection by Wilowin
              </div>
            </div>

            <a
              href="#collections"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-[#E8E8E8] hover:text-white transition-colors"
            >
              <span>Browse Catalog</span>
              <ArrowDown className="w-3.5 h-3.5 text-[#D4AF37]" />
            </a>
          </div>
        </div>

        {/* Brand Trust Metrics & Value Props */}
        <div className="mt-12 pt-8 border-t border-[#262626] grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#1E1E1E] border border-[#333333] flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white">Premium Textiles</div>
              <div className="text-xs text-[#999999] mt-0.5">Colorfast Dutch wax, Swiss lace & silks</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#1E1E1E] border border-[#333333] flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5">
              <Scissors className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white">Master Tailoring</div>
              <div className="text-xs text-[#999999] mt-0.5">Custom fits & impeccable seam finishes</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#1E1E1E] border border-[#333333] flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white">Aso-Ebi & Bulk Orders</div>
              <div className="text-xs text-[#999999] mt-0.5">Synchronized event & group production</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#1E1E1E] border border-[#333333] flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white">Direct Consultation</div>
              <div className="text-xs text-[#999999] mt-0.5">WhatsApp & in-studio personalized service</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
