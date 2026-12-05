import React, { useState } from 'react';
import { WILOWIN_DEVELOPMENTS } from '../data/properties';
import { Building2, Calendar, MapPin, ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface DevelopmentsSectionProps {
  onOpenSchedule: () => void;
}

export const DevelopmentsSection: React.FC<DevelopmentsSectionProps> = ({ onOpenSchedule }) => {
  const [requestedDev, setRequestedDev] = useState<string | null>(null);

  const handleRequestDossier = (devName: string) => {
    setRequestedDev(devName);
    setTimeout(() => {
      setRequestedDev(null);
    }, 4000);
  };

  return (
    <section id="developments" className="py-16 lg:py-24 bg-[#FAF9F5] border-t border-[#ECE9E1]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs uppercase tracking-[0.2em] font-semibold text-[#826E4B] mb-2">
            Signature Commissions
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#17181C]">
            Exclusive Wilowin Developments
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#61636C]">
            Limited collections conceived in direct collaboration with world-renowned architectural practices, crafted for generational heritage.
          </p>
        </div>

        {/* Development Cards Grid */}
        <div className="space-y-10">
          {WILOWIN_DEVELOPMENTS.map((dev, index) => (
            <div
              key={dev.id}
              className="bg-white rounded-2xl border border-[#E2DFD7] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-xs hover:border-[#17181C] transition-colors"
            >
              {/* Visual Side (7 cols) */}
              <div className="lg:col-span-7 relative aspect-16/10 lg:aspect-auto bg-[#EFECE6] min-h-[340px]">
                <img
                  src={dev.image}
                  alt={dev.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 text-xs font-semibold uppercase tracking-wider text-white bg-black/60 px-3 py-1 rounded-sm backdrop-blur-xs">
                  {dev.status}
                </div>
              </div>

              {/* Editorial Spec Side (5 cols) */}
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="text-xs text-[#73757D] flex items-center gap-1.5 mb-2 font-mono">
                    <MapPin className="w-3.5 h-3.5 text-[#826E4B]" />
                    <span>{dev.location}</span>
                  </div>

                  <h3 className="text-2xl font-serif font-bold text-[#17181C] mb-2">
                    {dev.name}
                  </h3>

                  <div className="text-xs font-medium text-[#826E4B] uppercase tracking-wider mb-3">
                    Architect: {dev.architect}
                  </div>

                  <p className="text-xs sm:text-sm text-[#54565C] leading-relaxed font-light mb-6">
                    {dev.description}
                  </p>

                  {/* Clean Spec Points */}
                  <div className="grid grid-cols-2 gap-3 text-xs font-mono tabular-nums border-y border-[#ECE9E1] py-4 mb-6">
                    <div>
                      <div className="text-[10px] text-[#8E9097] uppercase font-sans font-semibold">Residences</div>
                      <div className="font-semibold text-[#17181C]">{dev.units}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-[#8E9097] uppercase font-sans font-semibold">Delivery</div>
                      <div className="font-semibold text-[#17181C]">{dev.completion}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-[#8E9097] uppercase font-sans font-semibold">Pricing</div>
                      <div className="font-semibold text-[#17181C]">From {dev.priceFrom}</div>
                    </div>
                  </div>

                  {/* Features list */}
                  <div className="space-y-1.5 mb-6">
                    {dev.features.map((feat, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-[#54565C]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#826E4B]" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  {requestedDev === dev.name ? (
                    <div className="flex-1 py-2.5 px-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-xs font-medium flex items-center justify-center gap-2">
                      <CheckCircle2 className="w-4 h-4" />
                      Dossier Transmitted
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleRequestDossier(dev.name)}
                      className="flex-1 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#17181C] rounded-lg hover:bg-[#2C2E35] transition-colors text-center"
                    >
                      Request Private Dossier
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={onOpenSchedule}
                    className="py-2.5 px-4 text-xs font-semibold uppercase tracking-wider text-[#17181C] bg-[#FAF9F5] border border-[#17181C] rounded-lg hover:bg-[#17181C] hover:text-white transition-colors"
                  >
                    Inquire
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
