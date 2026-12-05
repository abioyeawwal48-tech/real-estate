import React from 'react';
import { Sparkles, Shield, Heart, Eye, Target, Scissors, CheckCircle, Info } from 'lucide-react';
import { SAMPLE_TESTIMONIALS } from '../data/fashionData';
import bespokeTailoring from '../assets/images/fashion_bespoke_tailoring_1792839012829.jpg';

export const AboutSection: React.FC = () => {
  const values = [
    {
      icon: Scissors,
      title: 'Craftsmanship & Precision',
      desc: 'Every seam, pleat, and hem is finished to international bespoke standards, ensuring longevity and flattering drape.'
    },
    {
      icon: Shield,
      title: 'Fabric Authenticity',
      desc: 'We curate 100% genuine textiles directly from verified mills—from authentic Dutch wax prints to imported Swiss laces.'
    },
    {
      icon: Heart,
      title: 'Customer-Centric Care',
      desc: 'We listen attentively to your style aspirations, guiding fabric choice and silhouette for every special occasion.'
    },
    {
      icon: Target,
      title: 'Punctual Delivery',
      desc: 'We value your event timelines. Our production schedule is tightly managed to guarantee timely delivery.'
    }
  ];

  return (
    <section id="about" className="py-16 lg:py-24 bg-[#121212] text-white border-t border-[#222222]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Story & Visual Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-7 space-y-6">
            <div className="text-xs uppercase tracking-[0.2em] font-semibold text-[#D4AF37]">
              About Wilowin Textiles
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white leading-[1.15]">
              Dedicated to the art of exceptional fabrics and bespoke tailoring.
            </h2>

            {/* Editable Owner Placeholder Note */}
            <div className="p-3 bg-[#1C1C1C] border border-[#333333] rounded-lg text-xs text-[#A8A8A8] flex items-start gap-2">
              <Info className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <span>
                <strong className="text-white">Note for Business Owner:</strong> The brand story, mission, and vision statements below are editable templates ready to be personalized with your official founding year, locations, and company biography.
              </span>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[#CCCCCC] font-light leading-relaxed">
              <p>
                <strong>Our Story:</strong> Wilowin Textiles and Clothing Enterprises was founded out of a profound passion for exquisite fabrics and sartorial excellence. Recognizing that clothing is the ultimate medium of self-expression, we set out to bridge the gap between authentic heritage textiles and modern, runway-ready tailoring.
              </p>
              <p>
                Whether sourcing vibrant Ankara wax prints for wedding parties or creating bespoke corporate attire for executives, Wilowin upholds the values of integrity, creativity, and flawless execution.
              </p>
            </div>

            {/* Mission & Vision Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
              <div className="p-4 rounded-xl bg-[#1A1A1A] border border-[#2A2A2A]">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4AF37] mb-1.5">
                  <Target className="w-4 h-4" />
                  <span>Our Mission</span>
                </div>
                <p className="text-xs text-[#A8A8A8] font-light leading-relaxed">
                  To provide our clients with premium quality fabrics, bespoke clothing, and personalized fashion solutions that deliver confidence, comfort, and timeless distinction.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#1A1A1A] border border-[#2A2A2A]">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4AF37] mb-1.5">
                  <Eye className="w-4 h-4" />
                  <span>Our Vision</span>
                </div>
                <p className="text-xs text-[#A8A8A8] font-light leading-relaxed">
                  To be the foremost destination for authentic textiles, bespoke fashion production, and celebration styling across local and international markets.
                </p>
              </div>
            </div>
          </div>

          {/* Visual Showcase */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-[#2D2D2D] bg-[#1A1A1A] shadow-2xl aspect-4/3">
              <img
                src={bespokeTailoring}
                alt="Wilowin master tailoring atelier"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold">
                  Atelier Standards
                </span>
                <div className="text-lg font-serif">
                  Master Pattern Drafting & Hand Seam Finishes
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="pt-12 border-t border-[#262626] mb-16">
          <div className="text-xs uppercase tracking-[0.2em] font-semibold text-[#D4AF37] mb-6 text-center">
            Our Core Values
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="p-5 rounded-xl bg-[#181818] border border-[#2A2A2A] hover:border-[#D4AF37]/50 transition-colors"
                >
                  <Icon className="w-5 h-5 text-[#D4AF37] mb-3" />
                  <h4 className="text-sm font-semibold text-white mb-1.5">{val.title}</h4>
                  <p className="text-xs text-[#999999] font-light leading-relaxed">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Customer Testimonials (Identified sample content) */}
        <div className="pt-12 border-t border-[#262626]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs uppercase tracking-[0.2em] font-semibold text-[#D4AF37] mb-1">
                Client Experiences
              </div>
              <h3 className="text-2xl font-serif text-white">
                Words from Our Valued Patrons
              </h3>
            </div>
            <span className="text-xs text-[#777777] font-mono">
              *Sample reviews for preview; can be replaced with verified feedback
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SAMPLE_TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="p-6 rounded-xl bg-[#1A1A1A] border border-[#2D2D2D] flex flex-col justify-between"
              >
                <p className="text-xs sm:text-sm text-[#CCCCCC] font-light italic leading-relaxed mb-4">
                  "{t.quote}"
                </p>
                <div className="pt-3 border-t border-[#282828]">
                  <div className="text-xs font-semibold text-white">{t.client}</div>
                  <div className="text-[11px] text-[#D4AF37]">{t.occasion}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
