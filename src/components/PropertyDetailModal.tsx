import React, { useState, useEffect } from 'react';
import {
  X,
  MapPin,
  Bed,
  Bath,
  Maximize2,
  Calendar,
  Share2,
  Bookmark,
  Check,
  Building,
  ShieldCheck,
  Calculator,
  ChevronLeft,
  ChevronRight,
  Phone,
  Mail,
  Compass,
  Layers,
  Eye,
  FileText
} from 'lucide-react';
import { Property } from '../types/property';

interface PropertyDetailModalProps {
  property: Property | null;
  onClose: () => void;
  onScheduleTour: (property: Property) => void;
  onOpenCalculator: (property: Property) => void;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
}

export const PropertyDetailModal: React.FC<PropertyDetailModalProps> = ({
  property,
  onClose,
  onScheduleTour,
  onOpenCalculator,
  isSaved,
  onToggleSave
}) => {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'overview' | 'floorplans' | 'virtualtour'>('overview');
  const [selectedLevelIndex, setSelectedLevelIndex] = useState(0);
  const [selectedTourRoomId, setSelectedTourRoomId] = useState<string>('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  useEffect(() => {
    setSelectedPhotoIndex(0);
    setActiveTab('overview');
    setSelectedLevelIndex(0);
    setInquirySubmitted(false);
    if (property?.virtualTourRooms && property.virtualTourRooms.length > 0) {
      setSelectedTourRoomId(property.virtualTourRooms[0].id);
    }
  }, [property]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!property) return null;

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryEmail) return;
    setInquirySubmitted(true);
  };

  const estimatedMonthlyMortgage = Math.round(
    ((property.price * 0.8 * (0.065 / 12)) / (1 - Math.pow(1 + 0.065 / 12, -360))) +
    (property.annualTax / 12) +
    property.hoaMonthly
  );

  const currentTourRoom =
    property.virtualTourRooms?.find((r) => r.id === selectedTourRoomId) ||
    property.virtualTourRooms?.[0];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 lg:p-10 animate-in fade-in duration-200">
      <div
        className="relative bg-[#FAF9F5] w-full max-w-5xl rounded-2xl shadow-2xl border border-[#E2DFD7] overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Sticky Header Bar */}
        <div className="sticky top-0 z-30 bg-[#FAF9F5]/95 backdrop-blur-md px-6 py-4 border-b border-[#E7E5DF] flex items-center justify-between gap-4">
          <div className="min-w-0">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#826E4B] block">
              Wilowin Verified Exclusive · {property.propertyType}
            </span>
            <h2 className="text-lg sm:text-xl font-serif font-bold text-[#17181C] truncate">
              {property.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleShare}
              className="p-2 rounded-lg border border-[#E2DFD7] hover:bg-white text-[#54565C] transition-colors"
              title="Share Residence"
            >
              {copiedLink ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => onToggleSave(property.id)}
              className={`p-2 rounded-lg border transition-colors ${
                isSaved ? 'bg-[#17181C] text-white border-[#17181C]' : 'border-[#E2DFD7] text-[#54565C] hover:bg-white'
              }`}
              title={isSaved ? 'Remove from saved' : 'Save residence'}
            >
              <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg bg-[#EAE7DF] text-[#17181C] hover:bg-[#DCD8CF] transition-colors ml-1"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-8">
          {/* Main Visual Gallery */}
          <div className="space-y-3">
            <div className="relative aspect-16/9 bg-[#EFECE6] rounded-xl overflow-hidden border border-[#E2DFD7]">
              <img
                src={property.gallery[selectedPhotoIndex] || property.featuredImage}
                alt={property.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />

              {property.gallery.length > 1 && (
                <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex items-center justify-between pointer-events-none">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedPhotoIndex(
                        (prev) => (prev - 1 + property.gallery.length) % property.gallery.length
                      )
                    }
                    className="p-2 rounded-full bg-black/70 text-white hover:bg-black transition-colors pointer-events-auto"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedPhotoIndex((prev) => (prev + 1) % property.gallery.length)
                    }
                    className="p-2 rounded-full bg-black/70 text-white hover:bg-black transition-colors pointer-events-auto"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}

              <div className="absolute bottom-3 left-4 text-xs font-mono bg-black/65 text-white px-2.5 py-1 rounded-sm backdrop-blur-xs">
                {selectedPhotoIndex + 1} / {property.gallery.length}
              </div>
            </div>

            {/* Thumbnail Strip */}
            <div className="grid grid-cols-4 gap-2.5">
              {property.gallery.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedPhotoIndex(idx)}
                  className={`aspect-16/10 rounded-lg overflow-hidden border-2 transition-all ${
                    idx === selectedPhotoIndex ? 'border-[#17181C] shadow-sm' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Pricing & Key Specifications Bar */}
          <div className="bg-white rounded-xl border border-[#E2DFD7] p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="text-3xl sm:text-4xl font-serif font-bold text-[#17181C] font-mono tabular-nums">
                {property.formattedPrice}
              </div>
              <div className="mt-1 flex items-center gap-1.5 text-xs text-[#61636C]">
                <MapPin className="w-3.5 h-3.5 text-[#826E4B]" />
                <span>{property.address}</span>
              </div>
            </div>

            {/* Specification Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono tabular-nums">
              <div className="border-l sm:border-l-0 lg:border-l border-[#ECE9E1] pl-3">
                <div className="text-[#8E9097] text-[10px] uppercase font-sans font-semibold">Bedrooms</div>
                <div className="text-base font-semibold text-[#17181C]">{property.bedrooms} Suites</div>
              </div>
              <div className="border-l border-[#ECE9E1] pl-3">
                <div className="text-[#8E9097] text-[10px] uppercase font-sans font-semibold">Bathrooms</div>
                <div className="text-base font-semibold text-[#17181C]">{property.bathrooms} Baths</div>
              </div>
              <div className="border-l border-[#ECE9E1] pl-3">
                <div className="text-[#8E9097] text-[10px] uppercase font-sans font-semibold">Interior Area</div>
                <div className="text-base font-semibold text-[#17181C]">{property.sqft.toLocaleString()} sq ft</div>
              </div>
              <div className="border-l border-[#ECE9E1] pl-3">
                <div className="text-[#8E9097] text-[10px] uppercase font-sans font-semibold">Lot & Grounds</div>
                <div className="text-base font-semibold text-[#17181C]">{property.lotSize}</div>
              </div>
            </div>
          </div>

          {/* Interactive Modal Tabs: Overview vs Floor Plans vs Virtual Tour */}
          <div className="flex items-center gap-2 border-b border-[#E2DFD7] pb-3">
            <button
              type="button"
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors flex items-center gap-1.5 ${
                activeTab === 'overview'
                  ? 'bg-[#17181C] text-white'
                  : 'bg-[#EDEAE3] text-[#54565C] hover:bg-[#E3DFD6]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              Overview & Architecture
            </button>

            {property.floorPlans && property.floorPlans.length > 0 && (
              <button
                type="button"
                onClick={() => setActiveTab('floorplans')}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors flex items-center gap-1.5 ${
                  activeTab === 'floorplans'
                    ? 'bg-[#17181C] text-white'
                    : 'bg-[#EDEAE3] text-[#54565C] hover:bg-[#E3DFD6]'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                Floor Plans ({property.floorPlans.length} Levels)
              </button>
            )}

            {property.virtualTourRooms && property.virtualTourRooms.length > 0 && (
              <button
                type="button"
                onClick={() => setActiveTab('virtualtour')}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors flex items-center gap-1.5 ${
                  activeTab === 'virtualtour'
                    ? 'bg-[#17181C] text-white'
                    : 'bg-[#EDEAE3] text-[#54565C] hover:bg-[#E3DFD6]'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                Virtual Walkthrough
              </button>
            )}
          </div>

          {/* 2-Column Split: Content Area + Broker/Inquiry Card */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {/* TAB 1: OVERVIEW */}
              {activeTab === 'overview' && (
                <>
                  {/* Architectural Description */}
                  <div>
                    <h3 className="text-xl font-serif font-semibold text-[#17181C] mb-2">
                      Architectural Narrative
                    </h3>
                    <div className="text-xs uppercase tracking-wider text-[#826E4B] font-semibold mb-3">
                      Design by {property.architect} · Completed {property.yearBuilt}
                    </div>
                    <p className="text-sm text-[#484A52] leading-relaxed font-light whitespace-pre-line">
                      {property.description}
                    </p>
                  </div>

                  {/* Key Architectural Highlights */}
                  <div className="pt-4 border-t border-[#ECE9E1]">
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-[#17181C] mb-3">
                      Key Residence Highlights
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#54565C]">
                      {property.keyHighlights.map((hl, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#826E4B] mt-1.5 shrink-0" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Estate Amenities */}
                  <div className="pt-4 border-t border-[#ECE9E1]">
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-[#17181C] mb-3">
                      Amenities & Infrastructure
                    </h4>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {property.amenities.map((amenity, i) => (
                        <div
                          key={i}
                          className="bg-white border border-[#E5E2D9] rounded-lg p-2.5 text-center text-xs font-medium text-[#17181C]"
                        >
                          {amenity}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Monthly Carrying Cost & Financing Link */}
                  <div className="pt-4 border-t border-[#ECE9E1] bg-[#FAF8F3] border border-[#E2DFD7] rounded-xl p-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-[#826E4B] flex items-center gap-1.5">
                          <Calculator className="w-3.5 h-3.5" />
                          Estimated Monthly Financing
                        </div>
                        <div className="text-2xl font-serif font-bold text-[#17181C] font-mono tabular-nums mt-0.5">
                          ~${estimatedMonthlyMortgage.toLocaleString()} / mo
                        </div>
                        <div className="text-[11px] text-[#73757D] mt-0.5">
                          Based on 20% down, 30-year fixed @ 6.5%, taxes & HOA included.
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenCalculator(property);
                        }}
                        className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#17181C] bg-white border border-[#17181C] rounded-lg hover:bg-[#17181C] hover:text-white transition-colors shrink-0"
                      >
                        Adjust in Calculator
                      </button>
                    </div>
                  </div>
                </>
              )}

              {/* TAB 2: FLOOR PLANS */}
              {activeTab === 'floorplans' && property.floorPlans && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-serif font-semibold text-[#17181C] mb-1">
                      Architectural Floor Schematics
                    </h3>
                    <p className="text-xs text-[#61636C]">
                      Engineered floor distribution and spatial flow conceived by {property.architect}.
                    </p>
                  </div>

                  {/* Level Switcher */}
                  <div className="flex items-center gap-2">
                    {property.floorPlans.map((fp, idx) => (
                      <button
                        key={fp.level}
                        type="button"
                        onClick={() => setSelectedLevelIndex(idx)}
                        className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg border transition-colors ${
                          selectedLevelIndex === idx
                            ? 'bg-[#17181C] text-white border-[#17181C]'
                            : 'bg-white text-[#54565C] border-[#E2DFD7] hover:bg-[#FAF9F5]'
                        }`}
                      >
                        {fp.level} ({fp.area})
                      </button>
                    ))}
                  </div>

                  {/* Floor Plan Card */}
                  {property.floorPlans[selectedLevelIndex] && (
                    <div className="bg-white rounded-xl border border-[#E2DFD7] p-6 space-y-4">
                      <div className="flex items-center justify-between pb-3 border-b border-[#ECE9E1]">
                        <div>
                          <div className="text-base font-serif font-bold text-[#17181C]">
                            {property.floorPlans[selectedLevelIndex].level}
                          </div>
                          <div className="text-xs text-[#826E4B] font-mono font-semibold">
                            Usable Area: {property.floorPlans[selectedLevelIndex].area}
                          </div>
                        </div>
                        <span className="text-xs text-[#73757D] font-mono">
                          Scale: 1:100 Metric
                        </span>
                      </div>

                      <p className="text-xs text-[#54565C] leading-relaxed">
                        {property.floorPlans[selectedLevelIndex].description}
                      </p>

                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-[#17181C] mb-2">
                          Key Rooms on this Level
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {property.floorPlans[selectedLevelIndex].rooms.map((room, rIdx) => (
                            <div
                              key={rIdx}
                              className="p-2.5 rounded-lg bg-[#FAF9F5] border border-[#E5E2D9] text-xs font-medium text-[#17181C] flex items-center gap-2"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[#17181C]" />
                              <span>{room}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: VIRTUAL TOUR */}
              {activeTab === 'virtualtour' && property.virtualTourRooms && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-serif font-semibold text-[#17181C] mb-1">
                      Interactive Virtual Viewpoint
                    </h3>
                    <p className="text-xs text-[#61636C]">
                      Select an architectural zone to inspect daylight orientation and spatial finishes.
                    </p>
                  </div>

                  {/* Room Switcher */}
                  <div className="flex flex-wrap gap-2">
                    {property.virtualTourRooms.map((room) => (
                      <button
                        key={room.id}
                        type="button"
                        onClick={() => setSelectedTourRoomId(room.id)}
                        className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-lg border transition-colors ${
                          selectedTourRoomId === room.id
                            ? 'bg-[#17181C] text-white border-[#17181C]'
                            : 'bg-white text-[#54565C] border-[#E2DFD7] hover:bg-[#FAF9F5]'
                        }`}
                      >
                        {room.name}
                      </button>
                    ))}
                  </div>

                  {/* Selected Room Frame */}
                  {currentTourRoom && (
                    <div className="bg-white rounded-xl border border-[#E2DFD7] overflow-hidden space-y-4">
                      <div className="relative aspect-16/9 bg-[#EFECE6]">
                        <img
                          src={currentTourRoom.image}
                          alt={currentTourRoom.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded-sm text-xs font-mono uppercase tracking-wider backdrop-blur-xs">
                          {currentTourRoom.name}
                        </div>
                      </div>
                      <div className="p-5">
                        <div className="text-xs font-semibold uppercase tracking-wider text-[#826E4B] mb-1">
                          Spatial Viewpoint Note
                        </div>
                        <p className="text-xs text-[#54565C] leading-relaxed">
                          {currentTourRoom.description}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right Column: Assigned Broker & Inquiry Card */}
            <div className="space-y-4">
              {/* Assigned Managing Director / Senior Broker Card */}
              <div className="bg-white rounded-xl border border-[#E2DFD7] p-5 shadow-xs">
                <div className="text-xs uppercase tracking-wider font-semibold text-[#826E4B] mb-1">
                  Assigned Listing Broker
                </div>
                <div className="text-base font-serif font-bold text-[#17181C]">
                  {property.broker.name}
                </div>
                <div className="text-xs text-[#73757D] mb-3">
                  {property.broker.title}
                </div>

                <div className="space-y-2 text-xs font-mono pt-3 border-t border-[#ECE9E1]">
                  <a
                    href={`tel:${property.broker.phone}`}
                    className="flex items-center gap-2 text-[#17181C] hover:text-[#826E4B] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#826E4B]" />
                    <span>{property.broker.phone}</span>
                  </a>
                  <a
                    href={`mailto:${property.broker.email}`}
                    className="flex items-center gap-2 text-[#17181C] hover:text-[#826E4B] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#826E4B]" />
                    <span className="truncate">{property.broker.email}</span>
                  </a>
                </div>
              </div>

              {/* Private Inquire Form */}
              <div className="bg-white rounded-xl border border-[#E2DFD7] p-6 shadow-xs">
                <div className="text-xs uppercase tracking-wider font-semibold text-[#826E4B] mb-1">
                  Wilowin Private Advisory
                </div>
                <h4 className="text-lg font-serif font-bold text-[#17181C] mb-3">
                  Inquire on this Residence
                </h4>

                {inquirySubmitted ? (
                  <div className="bg-[#FAF9F5] border border-[#D5D2C8] rounded-lg p-4 text-center my-4">
                    <ShieldCheck className="w-6 h-6 text-emerald-600 mx-auto mb-2" />
                    <div className="text-xs font-semibold text-[#17181C]">Inquiry Dispatched</div>
                    <p className="text-[11px] text-[#61636C] mt-1">
                      {property.broker.name} will contact you privately within 2 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-3">
                    <div>
                      <label htmlFor="modal-inquiry-name" className="text-[11px] uppercase tracking-wider font-semibold text-[#73757D]">
                        Full Name
                      </label>
                      <input
                        id="modal-inquiry-name"
                        type="text"
                        required
                        value={inquiryName}
                        onChange={(e) => setInquiryName(e.target.value)}
                        placeholder="Marcus Vance"
                        className="w-full mt-1 px-3 py-2 text-xs bg-[#FAF9F5] border border-[#E2DFD7] rounded-md text-[#17181C] focus:outline-hidden focus:border-[#17181C]"
                      />
                    </div>

                    <div>
                      <label htmlFor="modal-inquiry-email" className="text-[11px] uppercase tracking-wider font-semibold text-[#73757D]">
                        Email Address
                      </label>
                      <input
                        id="modal-inquiry-email"
                        type="email"
                        required
                        value={inquiryEmail}
                        onChange={(e) => setInquiryEmail(e.target.value)}
                        placeholder="m.vance@foundation.org"
                        className="w-full mt-1 px-3 py-2 text-xs bg-[#FAF9F5] border border-[#E2DFD7] rounded-md text-[#17181C] focus:outline-hidden focus:border-[#17181C]"
                      />
                    </div>

                    <div>
                      <label htmlFor="modal-inquiry-phone" className="text-[11px] uppercase tracking-wider font-semibold text-[#73757D]">
                        Phone (Optional)
                      </label>
                      <input
                        id="modal-inquiry-phone"
                        type="tel"
                        value={inquiryPhone}
                        onChange={(e) => setInquiryPhone(e.target.value)}
                        placeholder="+1 (310) 555-0192"
                        className="w-full mt-1 px-3 py-2 text-xs bg-[#FAF9F5] border border-[#E2DFD7] rounded-md text-[#17181C] focus:outline-hidden focus:border-[#17181C]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#17181C] rounded-lg hover:bg-[#2C2E35] transition-colors"
                    >
                      Request Private Dossier
                    </button>
                  </form>
                )}

                <div className="mt-4 pt-4 border-t border-[#ECE9E1]">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onScheduleTour(property);
                    }}
                    className="w-full py-2.5 text-xs font-semibold uppercase tracking-wider text-[#17181C] bg-[#FAF9F5] border border-[#17181C] rounded-lg hover:bg-[#17181C] hover:text-white transition-colors"
                  >
                    Schedule Private Viewing
                  </button>
                </div>
              </div>

              {/* Discreet Broker Guarantee */}
              <div className="bg-[#FAF9F5] border border-[#ECE9E1] rounded-xl p-4 flex items-start gap-3 text-xs text-[#61636C]">
                <ShieldCheck className="w-4 h-4 text-[#826E4B] shrink-0 mt-0.5" />
                <p className="font-light text-[11px]">
                  All Wilowin acquisitions are subject to non-disclosure agreements to preserve client discretion.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
