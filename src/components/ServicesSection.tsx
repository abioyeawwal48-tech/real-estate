import React from 'react';
import { ArrowRight, Check, Clock, Users, Scissors, MessageSquare } from 'lucide-react';
import { Service } from '../types/fashion';

interface ServicesSectionProps {
  services: Service[];
  onOpenEnquiry: (targetItem?: string, enquiryType?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ services, onOpenEnquiry }) => {
  return (
    <section id="services" className="py-16 lg:py-24 bg-[#121212] text-white border-t border-[#222222]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs uppercase tracking-[0.2em] font-semibold text-[#D4AF37] mb-2">
            Tailoring & Textile Solutions
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif text-white">
            Our Professional Services
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#B0B0B0] font-light leading-relaxed">
            From single bespoke bridal pieces to large-scale uniform manufacturing and authentic fabric wholesale, Wilowin provides comprehensive fashion production.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-[#1A1A1A] rounded-2xl border border-[#2D2D2D] overflow-hidden flex flex-col justify-between hover:border-[#D4AF37]/70 transition-all duration-300 shadow-lg group"
            >
              <div>
                {/* Visual Image */}
                <div className="relative aspect-16/9 bg-[#242424] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-serif font-bold text-white">
                      {service.title}
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <p className="text-xs sm:text-sm text-[#CCCCCC] leading-relaxed font-light">
                    {service.longDesc}
                  </p>

                  {/* Features list */}
                  <div className="space-y-1.5 pt-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-[#E0E0E0]">
                        <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Metadata */}
                  <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#2A2A2A] text-xs">
                    <div>
                      <div className="text-[10px] uppercase font-semibold text-[#888888] flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#D4AF37]" />
                        <span>Turnaround</span>
                      </div>
                      <div className="text-white font-medium mt-0.5">{service.turnaroundTime}</div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase font-semibold text-[#888888] flex items-center gap-1">
                        <Users className="w-3 h-3 text-[#D4AF37]" />
                        <span>Best For</span>
                      </div>
                      <div className="text-white font-medium mt-0.5 truncate">{service.idealFor}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="p-6 pt-0">
                <button
                  type="button"
                  onClick={() =>
                    onOpenEnquiry(
                      service.title,
                      service.title.includes('Fabric')
                        ? 'Fabric Purchase'
                        : service.title.includes('Bulk')
                        ? 'Bulk Order'
                        : 'Custom Tailoring'
                    )
                  }
                  className="w-full py-3 text-xs font-semibold uppercase tracking-wider text-[#121212] bg-[#D4AF37] hover:bg-[#E5C158] rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Request a Quote / Enquire Now</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
