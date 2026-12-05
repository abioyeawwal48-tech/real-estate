import React, { useState } from 'react';
import { ChevronDown, HelpCircle, MessageSquare } from 'lucide-react';
import { FAQS } from '../data/fashionData';

interface FAQSectionProps {
  onOpenEnquiry: () => void;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ onOpenEnquiry }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="py-16 lg:py-24 bg-[#FBF9F5] text-[#17181C] border-t border-[#E8E4DA]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] font-semibold text-[#8B6B2B] mb-2">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#121212]">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm text-[#555555] font-light leading-relaxed">
            Everything you need to know about fabric purchases, bespoke measurements, production lead times, and global shipping.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-xl border border-[#DDD9CE] overflow-hidden transition-all duration-200 shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-serif text-base sm:text-lg font-bold text-[#121212] hover:text-[#8B6B2B] transition-colors"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#888888] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#8B6B2B]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-[#555555] font-light leading-relaxed border-t border-[#F2EFE9] pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions */}
        <div className="mt-12 text-center p-8 bg-[#121212] text-white rounded-2xl border border-[#2D2D2D] shadow-md flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-left">
            <h4 className="text-xl font-serif font-bold text-white">Have a specific question or custom design?</h4>
            <p className="text-xs text-[#CCCCCC] mt-1 font-light">
              Our fashion consultants are ready to answer all your inquiries.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenEnquiry}
            className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#121212] bg-[#D4AF37] hover:bg-[#E5C158] rounded-xl transition-colors whitespace-nowrap shrink-0 flex items-center gap-2"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Speak with a Consultant</span>
          </button>
        </div>
      </div>
    </section>
  );
};
