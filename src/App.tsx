import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCatalog } from './components/ProductCatalog';
import { ServicesSection } from './components/ServicesSection';
import { LookbookGallery } from './components/LookbookGallery';
import { AboutSection } from './components/AboutSection';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { CustomerEnquiryModal } from './components/CustomerEnquiryModal';
import { AdminDashboardModal } from './components/AdminDashboardModal';
import { Footer } from './components/Footer';
import { SAMPLE_PRODUCTS, SAMPLE_SERVICES, INITIAL_BUSINESS_CONFIG } from './data/fashionData';
import { CustomerEnquiry, BusinessContactConfig, EnquiryStatus } from './types/fashion';
import { MessageSquare, Phone } from 'lucide-react';

export default function App() {
  // Modal states
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const [enquiryTargetItem, setEnquiryTargetItem] = useState<string>('');
  const [enquiryTargetType, setEnquiryTargetType] = useState<string>('Fabric Purchase');
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

  // Business contact details with localStorage persistence
  const [contactConfig, setContactConfig] = useState<BusinessContactConfig>(() => {
    try {
      const saved = localStorage.getItem('wilowin_contact_config');
      return saved ? JSON.parse(saved) : INITIAL_BUSINESS_CONFIG;
    } catch {
      return INITIAL_BUSINESS_CONFIG;
    }
  });

  // Customer enquiries database with localStorage persistence
  const [enquiries, setEnquiries] = useState<CustomerEnquiry[]>(() => {
    try {
      const saved = localStorage.getItem('wilowin_customer_enquiries');
      if (saved) return JSON.parse(saved);
    } catch {
      // Fallback
    }

    // Default sample enquiries for demonstration
    return [
      {
        id: 'enq-01',
        referenceCode: 'WIL-2026-1042',
        fullName: 'Folashade Balogun',
        phone: '+234 803 555 0192',
        email: 'f.balogun@gmail.com',
        preferredContactMethod: 'WhatsApp',
        enquiryType: 'Special Occasion Outfit',
        targetItem: 'Gilded French Cord Lace with Crystal Beads',
        quantity: 15,
        budgetRange: '₦800k – ₦1.2M',
        preferredDate: '2026-11-20',
        message: 'Hello, we are planning a 50th birthday celebration in Lagos and need 15 bundles of the gold cord lace for family Aso-Ebi. Please confirm wholesale availability and fabric dispatch timeframe.',
        createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
        status: 'new'
      },
      {
        id: 'enq-02',
        referenceCode: 'WIL-2026-1041',
        fullName: 'Chuka Okoye',
        phone: '+234 812 444 8899',
        preferredContactMethod: 'Phone Call',
        enquiryType: 'Custom Tailoring',
        targetItem: 'Artisanal Savile-Cut Mens Bespoke Kaftan',
        quantity: 2,
        budgetRange: '₦120,000',
        message: 'Looking for two custom tailored kaftans for an upcoming executive dinner. Need home measurement service or booking slot at your Victoria Island studio.',
        createdAt: new Date(Date.now() - 3600000 * 22).toISOString(),
        status: 'in_progress'
      }
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem('wilowin_customer_enquiries', JSON.stringify(enquiries));
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [enquiries]);

  useEffect(() => {
    try {
      localStorage.setItem('wilowin_contact_config', JSON.stringify(contactConfig));
    } catch {
      // Ignore
    }
  }, [contactConfig]);

  const handleOpenEnquiry = (targetItem?: string, enquiryType?: string) => {
    setEnquiryTargetItem(targetItem || '');
    setEnquiryTargetType(enquiryType || 'Fabric Purchase');
    setIsEnquiryModalOpen(true);
  };

  const handleSubmitEnquiry = (
    data: Omit<CustomerEnquiry, 'id' | 'createdAt' | 'status' | 'referenceCode'>
  ): CustomerEnquiry => {
    const randomCode = `WIL-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newEnquiry: CustomerEnquiry = {
      ...data,
      id: `enq-${Date.now()}`,
      referenceCode: randomCode,
      createdAt: new Date().toISOString(),
      status: 'new'
    };

    setEnquiries((prev) => [newEnquiry, ...prev]);
    return newEnquiry;
  };

  const handleUpdateStatus = (enquiryId: string, status: EnquiryStatus) => {
    setEnquiries((prev) =>
      prev.map((e) => (e.id === enquiryId ? { ...e, status } : e))
    );
  };

  const handleDeleteEnquiry = (enquiryId: string) => {
    setEnquiries((prev) => prev.filter((e) => e.id !== enquiryId));
  };

  const handleUpdateContactConfig = (newConfig: BusinessContactConfig) => {
    setContactConfig(newConfig);
  };

  const unreadEnquiriesCount = enquiries.filter((e) => e.status === 'new').length;

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#121212] flex flex-col font-sans selection:bg-[#D4AF37] selection:text-[#121212]">
      {/* Header */}
      <Header
        onOpenEnquiry={handleOpenEnquiry}
        onOpenAdmin={() => setIsAdminModalOpen(true)}
        unreadEnquiriesCount={unreadEnquiriesCount}
        contactConfig={contactConfig}
      />

      <main className="flex-1">
        {/* A. Hero Section */}
        <Hero onOpenEnquiry={() => handleOpenEnquiry()} />

        {/* B. Featured Products & Fabric Collections */}
        <ProductCatalog
          products={SAMPLE_PRODUCTS}
          onOpenEnquiry={handleOpenEnquiry}
        />

        {/* C. Our Professional Services */}
        <ServicesSection
          services={SAMPLE_SERVICES}
          onOpenEnquiry={handleOpenEnquiry}
        />

        {/* D. Fashion Lookbook & Inspiration Gallery */}
        <LookbookGallery onOpenEnquiry={handleOpenEnquiry} />

        {/* E. About Us (Story, Mission, Vision, Values, Testimonials) */}
        <AboutSection />

        {/* F. Frequently Asked Questions */}
        <FAQSection onOpenEnquiry={() => handleOpenEnquiry()} />

        {/* G. Contact & Atelier Showroom */}
        <ContactSection
          onOpenEnquiry={() => handleOpenEnquiry()}
          contactConfig={contactConfig}
        />
      </main>

      {/* Footer */}
      <Footer
        onOpenEnquiry={() => handleOpenEnquiry()}
        onOpenAdmin={() => setIsAdminModalOpen(true)}
        contactConfig={contactConfig}
      />

      {/* Floating WhatsApp Quick Action Button */}
      <aside aria-label="Quick WhatsApp assistance" className="fixed bottom-6 right-6 z-30">
        <a
          href={`https://wa.me/${contactConfig.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hello Wilowin Textiles! I would like to make an enquiry.')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-3 bg-[#25D366] hover:bg-[#1EBE5D] text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-105 group font-medium text-xs uppercase tracking-wider"
          title="Direct WhatsApp Chat"
        >
          <Phone className="w-4 h-4 fill-current" />
          <span className="hidden sm:inline">Chat on WhatsApp</span>
        </a>
      </aside>

      {/* Customer Enquiry Modal (Essential Feature) */}
      <CustomerEnquiryModal
        isOpen={isEnquiryModalOpen}
        onClose={() => setIsEnquiryModalOpen(false)}
        onSubmitEnquiry={handleSubmitEnquiry}
        initialTargetItem={enquiryTargetItem}
        initialEnquiryType={enquiryTargetType}
        contactConfig={contactConfig}
      />

      {/* Business Owner Administration Dashboard */}
      <AdminDashboardModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        enquiries={enquiries}
        onUpdateStatus={handleUpdateStatus}
        onDeleteEnquiry={handleDeleteEnquiry}
        contactConfig={contactConfig}
        onUpdateContactConfig={handleUpdateContactConfig}
      />
    </div>
  );
}
