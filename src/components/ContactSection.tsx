import React from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  Instagram,
  Facebook,
  ExternalLink,
  Info,
  Sparkles
} from 'lucide-react';
import { BusinessContactConfig } from '../types/fashion';

interface ContactSectionProps {
  onOpenEnquiry: () => void;
  contactConfig: BusinessContactConfig;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenEnquiry, contactConfig }) => {
  const cleanWhatsApp = contactConfig.whatsappNumber.replace(/[^0-9]/g, '');

  return (
    <section id="contact" className="py-16 lg:py-24 bg-[#121212] text-white border-t border-[#222222]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs uppercase tracking-[0.2em] font-semibold text-[#D4AF37] mb-2">
            Get In Touch
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif text-white">
            Visit Our Atelier or Connect Today
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#AAAAAA] font-light leading-relaxed">
            Whether you want to inspect fabric rolls in person, book a bespoke fitting session, or discuss group event production, we are at your service.
          </p>
        </div>

        {/* Business Owner Placeholder Notice */}
        <div className="mb-8 p-3.5 bg-[#1E1E1E] border border-[#333333] rounded-xl flex items-start gap-2.5 text-xs text-[#AAAAAA] max-w-4xl">
          <Info className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
          <span>
            <strong className="text-white">Business Owner Note:</strong> The contact numbers, physical address, and operating hours below are editable placeholders. You can update them at any time in the <strong>Admin Dashboard</strong> (click the shield icon in the top header).
          </span>
        </div>

        {/* 2-Column Grid: Contact Cards + Interactive Map & Direct Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details (6 cols) */}
          <div className="lg:col-span-6 space-y-4">
            {/* Phone & WhatsApp Card */}
            <div className="p-5 rounded-2xl bg-[#1A1A1A] border border-[#2D2D2D] space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#25D366]/10 border border-[#25D366]/30 flex items-center justify-center text-[#25D366] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                    Phone & WhatsApp Inquiries
                  </div>
                  <div className="text-base sm:text-lg font-serif font-bold text-white mt-0.5">
                    {contactConfig.phone}
                  </div>
                  <div className="text-xs text-[#888888] mt-1 font-mono">
                    WhatsApp: {contactConfig.whatsappNumber}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[#262626] flex flex-wrap gap-2">
                <a
                  href={`tel:${contactConfig.phone.replace(/[^0-9+]/g, '')}`}
                  className="px-4 py-2 text-xs font-medium text-white bg-[#242424] hover:bg-[#2C2C2C] rounded-lg transition-colors flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Direct</span>
                </a>
                <a
                  href={`https://wa.me/${cleanWhatsApp}?text=${encodeURIComponent('Hello Wilowin Textiles! I would like to make an enquiry.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-xs font-medium text-white bg-[#25D366] hover:bg-[#1EBE5D] rounded-lg transition-colors flex items-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Chat on WhatsApp</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Email Card */}
            <div className="p-5 rounded-2xl bg-[#1A1A1A] border border-[#2D2D2D] flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                  Official Email Address
                </div>
                <div className="text-base sm:text-lg font-serif font-bold text-white mt-0.5 truncate">
                  {contactConfig.email}
                </div>
                <div className="text-xs text-[#888888] mt-1">
                  Average response time: within 2 hours
                </div>
              </div>
            </div>

            {/* Address & Hours Card */}
            <div className="p-5 rounded-2xl bg-[#1A1A1A] border border-[#2D2D2D] space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                    Showroom & Atelier Address
                  </div>
                  <div className="text-sm font-medium text-white mt-0.5">
                    {contactConfig.address}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-3 border-t border-[#262626]">
                <div className="w-10 h-10 rounded-xl bg-[#242424] flex items-center justify-center text-[#A0A0A0] shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                    Operating Hours
                  </div>
                  <div className="text-xs text-[#CCCCCC] mt-0.5 leading-relaxed font-mono">
                    {contactConfig.hours}
                  </div>
                </div>
              </div>
            </div>

            {/* Social Channels */}
            <div className="p-5 rounded-2xl bg-[#1A1A1A] border border-[#2D2D2D] flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                  Social Media Channels
                </div>
                <div className="text-xs text-[#888888] mt-0.5">
                  Follow for new collections & fabric arrivals
                </div>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={`https://instagram.com/${contactConfig.socialInstagram.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-[#242424] hover:bg-[#D4AF37] hover:text-[#121212] transition-colors"
                  title="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-[#242424] hover:bg-[#D4AF37] hover:text-[#121212] transition-colors"
                  title="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Map & Action Box (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            {/* Interactive Location Visual Map */}
            <div className="relative rounded-2xl overflow-hidden border border-[#2D2D2D] bg-[#16181F] min-h-[300px] p-6 flex flex-col justify-between shadow-xl">
              {/* Vector grid background */}
              <div
                className="absolute inset-0 opacity-15"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 1px 1px, #D4AF37 1px, transparent 0)',
                  backgroundSize: '20px 20px'
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-transparent to-black/60 pointer-events-none" />

              <div className="relative z-10 flex items-center justify-between text-white">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-widest text-[#D4AF37] font-mono">
                    Showroom Location
                  </div>
                  <h4 className="text-base font-serif font-bold text-white">
                    Wilowin Textiles & Clothing Enterprises
                  </h4>
                </div>
                <span className="text-[11px] font-mono text-[#A0A0A0] bg-black/60 px-2.5 py-1 rounded-md border border-white/10">
                  Open for Fittings
                </span>
              </div>

              {/* Pin Center */}
              <div className="relative z-10 my-auto text-center py-8">
                <div className="inline-flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-[#D4AF37] text-[#121212] flex items-center justify-center shadow-lg animate-pulse mb-2">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div className="bg-[#121212]/95 border border-[#3A3A3A] px-4 py-2 rounded-xl text-xs font-semibold text-white shadow-xl backdrop-blur-md">
                    {contactConfig.address.split(',')[0]}
                  </div>
                </div>
              </div>

              <div className="relative z-10 text-[11px] text-[#888888] font-mono">
                Coordinates configured for verified atelier appointments.
              </div>
            </div>

            {/* Prominent Send Us an Enquiry Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-[#1C1A14] to-[#161616] border border-[#D4AF37]/40 shadow-xl space-y-4">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#D4AF37]">
                  Have a Project or Order in Mind?
                </span>
                <h4 className="text-xl font-serif font-bold text-white mt-0.5">
                  Send Us an Official Customer Enquiry
                </h4>
                <p className="text-xs text-[#CCCCCC] font-light mt-1">
                  Fill our fast 2-minute form for instant registration and direct WhatsApp follow-up with our styling consultants.
                </p>
              </div>

              <button
                type="button"
                onClick={onOpenEnquiry}
                className="w-full py-3.5 text-xs font-semibold uppercase tracking-wider text-[#121212] bg-[#D4AF37] hover:bg-[#E5C158] rounded-xl transition-colors shadow-md flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Send Us an Enquiry</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
