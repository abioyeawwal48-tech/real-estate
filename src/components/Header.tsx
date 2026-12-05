import React, { useState, useEffect } from 'react';
import { Menu, X, MessageSquare, Shield, Phone, Sparkles } from 'lucide-react';
import { BusinessContactConfig } from '../types/fashion';

interface HeaderProps {
  onOpenEnquiry: (targetItem?: string, enquiryType?: string) => void;
  onOpenAdmin: () => void;
  unreadEnquiriesCount: number;
  contactConfig: BusinessContactConfig;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenEnquiry,
  onOpenAdmin,
  unreadEnquiriesCount,
  contactConfig
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Collections', href: '#collections' },
    { label: 'Our Services', href: '#services' },
    { label: 'Lookbook', href: '#lookbook' },
    { label: 'About Us', href: '#about' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' }
  ];

  const handleWhatsAppDirect = () => {
    const text = encodeURIComponent('Hello Wilowin Textiles! I would like to make an enquiry about your fabrics and tailoring services.');
    window.open(`https://wa.me/${contactConfig.whatsappNumber.replace(/[^0-9]/g, '')}?text=${text}`, '_blank');
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#121212]/95 backdrop-blur-md shadow-md border-b border-[#2A2A2A] py-3.5'
            : 'bg-[#121212] border-b border-[#222222] py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-6">
            {/* Zone 1: Distinctive Logo Treatment */}
            <a href="#" className="flex flex-col group shrink-0">
              <span className="text-2xl sm:text-3xl font-serif font-bold tracking-wider text-white group-hover:text-[#D4AF37] transition-colors">
                WILOWIN
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-[0.24em] uppercase font-sans font-medium text-[#C5A059] -mt-1">
                Textiles & Clothing Enterprises
              </span>
            </a>

            {/* Zone 2: Navigation Links */}
            <nav className="hidden lg:flex items-center gap-7 text-[13px] font-medium tracking-wide uppercase text-[#D1D1D1]">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="hover:text-white transition-colors whitespace-nowrap shrink-0 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#D4AF37] hover:after:w-full after:transition-all after:duration-200"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Zone 3: Actions Cluster */}
            <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
              {/* WhatsApp Quick Chat */}
              <button
                type="button"
                onClick={handleWhatsAppDirect}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#25D366] bg-[#1E2E24] hover:bg-[#254530] border border-[#25D366]/30 rounded-lg transition-colors"
                title="Chat with Wilowin on WhatsApp"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </button>

              {/* Business Owner Admin Button */}
              <button
                type="button"
                onClick={onOpenAdmin}
                className="relative p-2 rounded-lg border border-[#333333] text-[#A0A0A0] hover:text-white hover:border-[#D4AF37] hover:bg-[#1A1A1A] transition-colors"
                title="Business Owner Admin Dashboard"
                aria-label="Open Business Admin Dashboard"
              >
                <Shield className="w-4 h-4 text-[#D4AF37]" />
                {unreadEnquiriesCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#D4AF37] text-[#121212] text-[10px] font-bold flex items-center justify-center font-mono">
                    {unreadEnquiriesCount}
                  </span>
                )}
              </button>

              {/* Primary CTA */}
              <button
                type="button"
                onClick={() => onOpenEnquiry()}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#121212] bg-[#D4AF37] hover:bg-[#E5C158] rounded-lg shadow-xs transition-colors whitespace-nowrap shrink-0"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Make an Enquiry</span>
              </button>

              {/* Mobile Menu Toggle */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg text-white hover:bg-[#222222] transition-colors"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-[#121212] pt-24 px-6 lg:hidden flex flex-col justify-between pb-8">
          <nav className="flex flex-col gap-5 text-lg font-serif text-white">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="border-b border-[#242424] pb-3 flex items-center justify-between"
              >
                <span>{link.label}</span>
                <span className="text-xs font-sans text-[#C5A059] tracking-wider uppercase">View</span>
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-3 pt-6 border-t border-[#242424]">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEnquiry();
              }}
              className="w-full py-3.5 text-xs font-semibold uppercase tracking-wider text-[#121212] bg-[#D4AF37] rounded-lg text-center"
            >
              Make Customer Enquiry
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                handleWhatsAppDirect();
              }}
              className="w-full py-3 text-xs font-semibold uppercase tracking-wider text-[#25D366] bg-[#1E2E24] border border-[#25D366]/40 rounded-lg text-center flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Chat on WhatsApp ({contactConfig.whatsappNumber})
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="w-full py-2.5 text-xs font-medium uppercase tracking-wider text-[#A0A0A0] hover:text-white border border-[#333333] rounded-lg text-center flex items-center justify-center gap-1.5"
            >
              <Shield className="w-3.5 h-3.5 text-[#D4AF37]" />
              Owner Admin Dashboard ({unreadEnquiriesCount} New)
            </button>
          </div>
        </div>
      )}
    </>
  );
};
