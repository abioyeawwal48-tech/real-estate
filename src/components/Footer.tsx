import React, { useState } from 'react';
import { Sparkles, ArrowRight, Check, Heart, Shield } from 'lucide-react';
import { BusinessContactConfig } from '../types/fashion';

interface FooterProps {
  onOpenEnquiry: () => void;
  onOpenAdmin: () => void;
  contactConfig: BusinessContactConfig;
}

export const Footer: React.FC<FooterProps> = ({ onOpenEnquiry, onOpenAdmin, contactConfig }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) return;
    setSubscribed(true);
  };

  return (
    <footer className="bg-[#0D0D0D] text-[#CCCCCC] pt-16 pb-12 border-t border-[#1F1F1F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#222222]">
          {/* Brand Col (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#" className="flex flex-col group">
              <span className="text-2xl font-serif font-bold tracking-wider text-white group-hover:text-[#D4AF37] transition-colors">
                WILOWIN
              </span>
              <span className="text-[9px] tracking-[0.24em] uppercase font-sans font-medium text-[#C5A059] -mt-1">
                Textiles & Clothing Enterprises
              </span>
            </a>

            <p className="text-xs text-[#999999] leading-relaxed max-w-sm font-light">
              Style That Speaks. Quality That Lasts. We curate authentic African and luxury occasion textiles, ready-to-wear clothing, and custom bespoke tailoring for individuals, weddings, and organizations.
            </p>

            <div className="text-[11px] text-[#777777] font-mono">
              RC Registered Fashion & Garment Enterprise
            </div>
          </div>

          {/* Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <div className="text-xs uppercase tracking-wider font-semibold text-white">
              Collections
            </div>
            <ul className="space-y-2 text-xs text-[#999999]">
              <li><a href="#collections" className="hover:text-white transition-colors">Ankara & Wax Prints</a></li>
              <li><a href="#collections" className="hover:text-white transition-colors">Lace & Occasion Fabrics</a></li>
              <li><a href="#collections" className="hover:text-white transition-colors">Ready-to-Wear Chic</a></li>
              <li><a href="#collections" className="hover:text-white transition-colors">Traditional Outfits</a></li>
              <li><a href="#collections" className="hover:text-white transition-colors">Bespoke Menswear</a></li>
            </ul>
          </div>

          {/* Services (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <div className="text-xs uppercase tracking-wider font-semibold text-white">
              Our Services
            </div>
            <ul className="space-y-2 text-xs text-[#999999]">
              <li><a href="#services" className="hover:text-white transition-colors">Fabric Wholesale</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Custom Tailoring</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Aso-Ebi Production</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Bulk Uniform Orders</a></li>
              <li><a href="#lookbook" className="hover:text-white transition-colors">Fashion Lookbook</a></li>
            </ul>
          </div>

          {/* VIP Style Letter (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="text-xs uppercase tracking-wider font-semibold text-white">
              VIP Fabric & Style Dispatch
            </div>
            <p className="text-xs text-[#999999] font-light leading-relaxed">
              Subscribe to receive updates when fresh rolls of exclusive Ankara, lace, and ready-to-wear drops arrive.
            </p>

            {subscribed ? (
              <div className="p-3 bg-[#1A261E] border border-[#25D366]/30 text-[#A3E5B7] rounded-xl text-xs flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>You are registered for Wilowin style announcements!</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-3.5 py-2 text-xs bg-[#1A1A1A] border border-[#333333] rounded-lg text-white placeholder-[#666666] focus:outline-hidden focus:border-[#D4AF37]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-[#D4AF37] text-[#121212] rounded-lg hover:bg-[#E5C158] transition-colors whitespace-nowrap"
                >
                  Join
                </button>
              </form>
            )}

            <div className="pt-1">
              <button
                type="button"
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-1.5 text-[11px] text-[#777777] hover:text-[#D4AF37] transition-colors"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Business Owner Admin Portal</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Legal bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#777777]">
          <div>
            © {new Date().getFullYear()} Wilowin Textiles and Clothing Enterprises. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#about" className="hover:text-white transition-colors">Privacy Notice</a>
            <a href="#faq" className="hover:text-white transition-colors">Terms of Service</a>
            <button type="button" onClick={onOpenEnquiry} className="hover:text-white transition-colors">
              Make an Enquiry
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
