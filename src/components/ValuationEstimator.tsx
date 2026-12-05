import React, { useState } from 'react';
import { Home, TrendingUp, CheckCircle, ShieldCheck, ArrowRight, Upload, Image as ImageIcon, X as XIcon } from 'lucide-react';

export const ValuationEstimator: React.FC = () => {
  const [address, setAddress] = useState('');
  const [market, setMarket] = useState('Big Sur');
  const [propertyType, setPropertyType] = useState('Coastal Estate');
  const [sqft, setSqft] = useState(7500);
  const [hasOceanView, setHasOceanView] = useState(true);
  const [hasArchitecturalPedigree, setHasArchitecturalPedigree] = useState(true);
  const [uploadedPhoto, setUploadedPhoto] = useState<string | null>(null);
  const [uploadedPhotoName, setUploadedPhotoName] = useState<string>('');
  const [sellerName, setSellerName] = useState('');
  const [sellerEmail, setSellerEmail] = useState('');
  const [sellerPhone, setSellerPhone] = useState('');
  const [appraisalRequested, setAppraisalRequested] = useState(false);

  // Dynamic Valuation calculation based on Wilowin luxury market comps
  const baseRatePerSqft: Record<string, number> = {
    'Big Sur': 2700,
    Malibu: 2450,
    'Beverly Hills': 2600,
    'New York (Tribeca)': 2950,
    Aspen: 2800,
    'Carmel Highlands': 2250,
    Zurich: 2500,
    Other: 2100
  };

  const currentBase = baseRatePerSqft[market] || 2200;
  let multiplier = 1.0;
  if (hasOceanView) multiplier += 0.22;
  if (hasArchitecturalPedigree) multiplier += 0.15;
  if (propertyType === 'Penthouse') multiplier += 0.12;

  const estimatedValueLow = Math.round(sqft * currentBase * multiplier * 0.94);
  const estimatedValueHigh = Math.round(sqft * currentBase * multiplier * 1.08);

  const handleSubmitAppraisal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sellerEmail) return;
    setAppraisalRequested(true);
  };

  return (
    <section id="valuation" className="py-16 lg:py-24 bg-[#FAF9F5] border-t border-[#ECE9E1]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Info Column (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="text-xs uppercase tracking-[0.2em] font-semibold text-[#826E4B]">
              Seller Advisory
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#17181C]">
              Confidential Property Valuation & Acquisition Assessment
            </h2>
            <p className="text-sm sm:text-base text-[#54565C] leading-relaxed font-light">
              Wilowin represents private sellers seeking discreet, off-market transaction mechanisms or high-profile public campaign placement.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#826E4B] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-[#17181C] uppercase tracking-wide">
                    Strict Discretion Guarantee
                  </div>
                  <div className="text-xs text-[#73757D] font-light mt-0.5">
                    Your address and pricing models remain strictly private under legal non-disclosure.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <TrendingUp className="w-5 h-5 text-[#826E4B] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-[#17181C] uppercase tracking-wide">
                    Proprietary Ultra-Prime Comps
                  </div>
                  <div className="text-xs text-[#73757D] font-light mt-0.5">
                    Modeled directly on over $2.4B in off-market transactions and global family office demand.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Valuation Tool (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E2DFD7] p-6 sm:p-8 shadow-xs">
            <h3 className="text-xl font-serif font-bold text-[#17181C] mb-4">
              Instant Market Valuation Index
            </h3>

            <div className="space-y-5">
              {/* Market / Location & Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="valuation-market" className="text-xs uppercase tracking-wider font-semibold text-[#73757D] block mb-1">
                    Prime Enclave / Market
                  </label>
                  <select
                    id="valuation-market"
                    value={market}
                    onChange={(e) => setMarket(e.target.value)}
                    className="w-full text-xs font-medium bg-[#FAF9F5] border border-[#E2DFD7] rounded-lg px-3 py-2 text-[#17181C] focus:outline-hidden"
                  >
                    <option value="Big Sur">Big Sur (Redwood Sanctuary)</option>
                    <option value="Malibu">Malibu (Coastal)</option>
                    <option value="Beverly Hills">Beverly Hills & Trousdale</option>
                    <option value="New York (Tribeca)">New York (Tribeca / Soho)</option>
                    <option value="Aspen">Aspen & Roaring Fork</option>
                    <option value="Carmel Highlands">Carmel & Monterey</option>
                    <option value="Zurich">Zurich / Swiss Alps</option>
                    <option value="Other">Other Global Prime</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="valuation-property-type" className="text-xs uppercase tracking-wider font-semibold text-[#73757D] block mb-1">
                    Residence Typology
                  </label>
                  <select
                    id="valuation-property-type"
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full text-xs font-medium bg-[#FAF9F5] border border-[#E2DFD7] rounded-lg px-3 py-2 text-[#17181C] focus:outline-hidden"
                  >
                    <option value="Coastal Estate">Modern Coastal Estate</option>
                    <option value="Hillside Compound">Hillside View Compound</option>
                    <option value="Penthouse">Sky Duplex Penthouse</option>
                    <option value="Alpine Chalet">Contemporary Alpine Chalet</option>
                    <option value="Historic Renovation">Historic Architectural Masterpiece</option>
                  </select>
                </div>
              </div>

              {/* Square Footage Slider */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="valuation-sqft-range" className="text-xs uppercase tracking-wider font-semibold text-[#73757D]">
                    Interior Area (Sq Ft)
                  </label>
                  <div className="text-sm font-serif font-bold text-[#17181C] font-mono tabular-nums">
                    {sqft.toLocaleString()} sq ft
                  </div>
                </div>
                <input
                  id="valuation-sqft-range"
                  type="range"
                  min="3000"
                  max="20000"
                  step="250"
                  value={sqft}
                  onChange={(e) => setSqft(Number(e.target.value))}
                  className="w-full accent-[#17181C] cursor-pointer"
                  aria-label="Interior square footage slider"
                />
              </div>

              {/* Toggles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <label className="flex items-center gap-2.5 p-3 rounded-lg border border-[#E5E2D9] bg-[#FAF9F5] cursor-pointer hover:border-[#17181C] transition-colors">
                  <input
                    type="checkbox"
                    checked={hasOceanView}
                    onChange={(e) => setHasOceanView(e.target.checked)}
                    className="rounded-sm accent-[#17181C] cursor-pointer"
                  />
                  <span className="text-xs font-medium text-[#17181C]">Unobstructed Water or Skyline View</span>
                </label>

                <label className="flex items-center gap-2.5 p-3 rounded-lg border border-[#E5E2D9] bg-[#FAF9F5] cursor-pointer hover:border-[#17181C] transition-colors">
                  <input
                    type="checkbox"
                    checked={hasArchitecturalPedigree}
                    onChange={(e) => setHasArchitecturalPedigree(e.target.checked)}
                    className="rounded-sm accent-[#17181C] cursor-pointer"
                  />
                  <span className="text-xs font-medium text-[#17181C]">Recognized Architectural Firm</span>
                </label>
              </div>

              {/* Output Valuation Range Display */}
              <div className="bg-[#FAF8F3] border border-[#E2DFD7] rounded-xl p-5 text-center">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#826E4B] mb-1">
                  Estimated Wilowin Market Range
                </div>
                <div className="text-3xl sm:text-4xl font-serif font-bold text-[#17181C] font-mono tabular-nums">
                  ${(estimatedValueLow / 1000000).toFixed(2)}M – ${(estimatedValueHigh / 1000000).toFixed(2)}M
                </div>
                <div className="text-xs text-[#73757D] font-mono mt-1">
                  Target Price / Sq Ft: ~${Math.round(currentBase * multiplier).toLocaleString()}
                </div>
              </div>

              {/* Seller Appraisal Contact Form */}
              {appraisalRequested ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 text-center">
                  <CheckCircle className="w-6 h-6 text-emerald-700 mx-auto mb-2" />
                  <div className="text-xs font-semibold uppercase tracking-wider text-emerald-900">
                    Appraisal Request Confirmed
                  </div>
                  <p className="text-xs text-emerald-800 mt-1">
                    A Wilowin Managing Director will review your property specifications and provide a confidential market study.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmitAppraisal} className="pt-2 space-y-3">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#17181C]">
                    Request In-Person Senior Broker Appraisal
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Property Address or Street"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="px-3 py-2 text-xs bg-[#FAF9F5] border border-[#E2DFD7] rounded-md text-[#17181C] focus:outline-hidden"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Private Email Address"
                      value={sellerEmail}
                      onChange={(e) => setSellerEmail(e.target.value)}
                      className="px-3 py-2 text-xs bg-[#FAF9F5] border border-[#E2DFD7] rounded-md text-[#17181C] focus:outline-hidden"
                    />
                  </div>

                  {/* Optional Residence Photo Upload */}
                  <div>
                    <label className="text-[11px] font-semibold uppercase tracking-wider text-[#73757D] block mb-1">
                      Architectural Photo (Optional)
                    </label>
                    {uploadedPhoto ? (
                      <div className="flex items-center gap-3 p-2 bg-[#FAF8F3] border border-[#D5D2C8] rounded-lg">
                        <img
                          src={uploadedPhoto}
                          alt="Uploaded property preview"
                          className="w-14 h-14 rounded object-cover border border-[#E2DFD7]"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-semibold text-[#17181C] truncate">
                            {uploadedPhotoName || 'Uploaded Residence Photo'}
                          </div>
                          <div className="text-[10px] text-emerald-700 font-medium">
                            Ready for broker review
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setUploadedPhoto(null);
                            setUploadedPhotoName('');
                          }}
                          className="p-1.5 text-[#8E9097] hover:text-red-700 rounded-md"
                          title="Remove photo"
                        >
                          <XIcon className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <label className="flex items-center justify-center gap-2 p-3 border border-dashed border-[#D5D2C8] rounded-lg bg-[#FAF9F5] hover:bg-white hover:border-[#17181C] cursor-pointer transition-colors text-xs text-[#61636C]">
                        <Upload className="w-4 h-4 text-[#826E4B]" />
                        <span>Upload Property Photo (PNG / JPG / WEBP)</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              setUploadedPhotoName(file.name);
                              const reader = new FileReader();
                              reader.onload = (event) => {
                                setUploadedPhoto(event.target?.result as string);
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                        />
                      </label>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#17181C] rounded-lg hover:bg-[#2C2E35] transition-colors"
                  >
                    Request Confidential Broker Evaluation
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
