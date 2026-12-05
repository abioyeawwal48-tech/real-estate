import React, { useState, useEffect } from 'react';
import {
  X,
  Send,
  Phone,
  Mail,
  MessageSquare,
  Upload,
  Calendar,
  DollarSign,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  Image as ImageIcon
} from 'lucide-react';
import { CustomerEnquiry, EnquiryType, ContactMethod, BusinessContactConfig } from '../types/fashion';

interface CustomerEnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitEnquiry: (enquiry: Omit<CustomerEnquiry, 'id' | 'createdAt' | 'status' | 'referenceCode'>) => CustomerEnquiry;
  initialTargetItem?: string;
  initialEnquiryType?: string;
  contactConfig: BusinessContactConfig;
}

export const CustomerEnquiryModal: React.FC<CustomerEnquiryModalProps> = ({
  isOpen,
  onClose,
  onSubmitEnquiry,
  initialTargetItem = '',
  initialEnquiryType = 'Fabric Purchase',
  contactConfig
}) => {
  // Form fields
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [contactMethod, setContactMethod] = useState<ContactMethod>('WhatsApp');
  const [enquiryType, setEnquiryType] = useState<EnquiryType>(
    (initialEnquiryType as EnquiryType) || 'Fabric Purchase'
  );
  const [targetItem, setTargetItem] = useState(initialTargetItem);
  const [quantity, setQuantity] = useState<number>(1);
  const [budgetRange, setBudgetRange] = useState('');
  const [neededDate, setNeededDate] = useState('');
  const [message, setMessage] = useState('');
  const [referenceImage, setReferenceImage] = useState<string | null>(null);
  const [referenceImageName, setReferenceImageName] = useState('');

  // Honeypot anti-spam field (hidden from real users)
  const [honeypot, setHoneypot] = useState('');

  // Form states
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedEnquiry, setSubmittedEnquiry] = useState<CustomerEnquiry | null>(null);

  useEffect(() => {
    if (initialTargetItem) setTargetItem(initialTargetItem);
    if (initialEnquiryType) setEnquiryType(initialEnquiryType as EnquiryType);
  }, [initialTargetItem, initialEnquiryType]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!fullName.trim()) {
      newErrors.fullName = 'Please enter your full name.';
    }

    if (!phone.trim()) {
      newErrors.phone = 'Please enter a valid phone number for contact.';
    } else if (phone.trim().length < 7) {
      newErrors.phone = 'Phone number is too short.';
    }

    if (email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.trim())) {
        newErrors.email = 'Please provide a valid email address.';
      }
    }

    if (!message.trim()) {
      newErrors.message = 'Please provide details or specifications for your enquiry.';
    }

    // Anti-spam check
    if (honeypot) {
      newErrors.honeypot = 'Automated submission detected.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const created = onSubmitEnquiry({
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        preferredContactMethod: contactMethod,
        enquiryType,
        targetItem: targetItem.trim() || 'General Fashion/Textile Request',
        quantity: quantity > 0 ? quantity : undefined,
        budgetRange: budgetRange.trim() || undefined,
        preferredDate: neededDate || undefined,
        message: message.trim(),
        referenceImageUrl: referenceImage || undefined
      });

      setSubmittedEnquiry(created);
    } catch (err) {
      setErrors({ form: 'An error occurred while transmitting your enquiry. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFullName('');
    setPhone('');
    setEmail('');
    setContactMethod('WhatsApp');
    setEnquiryType('Fabric Purchase');
    setTargetItem('');
    setQuantity(1);
    setBudgetRange('');
    setNeededDate('');
    setMessage('');
    setReferenceImage(null);
    setReferenceImageName('');
    setErrors({});
    setSubmittedEnquiry(null);
  };

  const generateWhatsAppMessageUrl = (enquiry: CustomerEnquiry) => {
    const rawText = `*New Customer Enquiry - Wilowin Textiles*
*Ref:* ${enquiry.referenceCode}
*Name:* ${enquiry.fullName}
*Phone:* ${enquiry.phone}
${enquiry.email ? `*Email:* ${enquiry.email}\n` : ''}*Preferred Contact:* ${enquiry.preferredContactMethod}
*Type:* ${enquiry.enquiryType}
*Item / Service:* ${enquiry.targetItem}
${enquiry.quantity ? `*Qty:* ${enquiry.quantity}\n` : ''}${enquiry.budgetRange ? `*Budget:* ${enquiry.budgetRange}\n` : ''}${enquiry.preferredDate ? `*Needed By:* ${enquiry.preferredDate}\n` : ''}*Requirements:* ${enquiry.message}`;

    const cleanNum = contactConfig.whatsappNumber.replace(/[^0-9]/g, '');
    return `https://wa.me/${cleanNum}?text=${encodeURIComponent(rawText)}`;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div
        className="relative bg-[#FAF9F5] w-full max-w-2xl rounded-2xl shadow-2xl border border-[#DDD9CE] overflow-hidden my-auto max-h-[94vh] flex flex-col text-[#121212]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-[#E5E2D9] bg-white flex items-center justify-between shrink-0">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#8B6B2B] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Wilowin Textiles & Clothing Enterprises</span>
            </span>
            <h3 className="text-xl font-serif font-bold text-[#121212]">
              Customer Service & Order Enquiry
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#666666] hover:text-[#121212] hover:bg-[#EFECE6] transition-colors"
            aria-label="Close form modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-6 sm:p-8">
          {submittedEnquiry ? (
            /* Submission Success State */
            <div className="text-center py-6 space-y-5">
              <div className="w-16 h-16 rounded-full bg-[#F4F9F2] text-emerald-700 border border-emerald-200 flex items-center justify-center mx-auto shadow-xs">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <h4 className="text-2xl font-serif font-bold text-[#121212]">
                  Enquiry Successfully Received
                </h4>
                <p className="text-xs sm:text-sm text-[#555555] max-w-md mx-auto mt-1 font-light">
                  Thank you, <strong className="text-[#121212]">{submittedEnquiry.fullName}</strong>. Your enquiry has been registered in our client database.
                </p>
              </div>

              {/* Reference Box */}
              <div className="bg-white border border-[#DDD9CE] rounded-xl p-5 max-w-md mx-auto text-left text-xs space-y-2 shadow-xs">
                <div className="flex justify-between items-center pb-2 border-b border-[#ECE9E1]">
                  <span className="text-[#777777] uppercase tracking-wider text-[10px] font-semibold">Reference ID:</span>
                  <span className="font-mono font-bold text-sm text-[#8B6B2B]">{submittedEnquiry.referenceCode}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#777777]">Subject:</span>
                  <span className="font-medium text-[#121212] truncate max-w-[200px]">{submittedEnquiry.targetItem}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#777777]">Contact Preference:</span>
                  <span className="font-medium text-[#121212]">{submittedEnquiry.preferredContactMethod} ({submittedEnquiry.phone})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#777777]">Timestamp:</span>
                  <span className="font-mono text-[#555555]">{new Date(submittedEnquiry.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              </div>

              {/* Instant WhatsApp Transmission CTA */}
              <div className="pt-2 max-w-md mx-auto space-y-3">
                <a
                  href={generateWhatsAppMessageUrl(submittedEnquiry)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 text-xs font-semibold uppercase tracking-wider text-white bg-[#25D366] hover:bg-[#1EBE5D] rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send Directly via WhatsApp Now</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => {
                    handleReset();
                    onClose();
                  }}
                  className="w-full py-3 px-4 text-xs font-semibold uppercase tracking-wider text-[#121212] bg-white border border-[#DDD9CE] hover:bg-[#F2EFE9] rounded-xl transition-colors"
                >
                  Close & Continue Browsing
                </button>
              </div>

              <div className="text-[11px] text-[#777777] max-w-sm mx-auto">
                A Wilowin fashion consultant will respond within 2 to 4 business hours via your preferred contact channel.
              </div>
            </div>
          ) : (
            /* The Active Enquiry Form */
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Error Banner */}
              {errors.form && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs">
                  {errors.form}
                </div>
              )}

              {/* Honeypot field (hidden from screen, bots will fill it) */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website_url">Website URL</label>
                <input
                  id="website_url"
                  type="text"
                  tabIndex={-1}
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {/* 1. Full Name & 2. Phone Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="enquiry-fullname" className="text-xs uppercase tracking-wider font-semibold text-[#444444] block mb-1">
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="enquiry-fullname"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                    }}
                    placeholder="e.g. Amara Adeyemi"
                    className={`w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border rounded-lg text-[#121212] focus:outline-hidden ${
                      errors.fullName ? 'border-red-500 bg-red-50/30' : 'border-[#DDD9CE] focus:border-[#121212]'
                    }`}
                  />
                  {errors.fullName && (
                    <span className="text-[11px] text-red-600 mt-1 block">{errors.fullName}</span>
                  )}
                </div>

                <div>
                  <label htmlFor="enquiry-phone" className="text-xs uppercase tracking-wider font-semibold text-[#444444] block mb-1">
                    Phone Number (WhatsApp) <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                    }}
                    placeholder="+234 800 000 0000"
                    className={`w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border rounded-lg text-[#121212] focus:outline-hidden ${
                      errors.phone ? 'border-red-500 bg-red-50/30' : 'border-[#DDD9CE] focus:border-[#121212]'
                    }`}
                  />
                  {errors.phone && (
                    <span className="text-[11px] text-red-600 mt-1 block">{errors.phone}</span>
                  )}
                </div>
              </div>

              {/* 3. Email (optional) & 4. Preferred Contact Method */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="enquiry-email" className="text-xs uppercase tracking-wider font-semibold text-[#444444] block mb-1">
                    Email Address (Optional)
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                    }}
                    placeholder="amara@example.com"
                    className={`w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border rounded-lg text-[#121212] focus:outline-hidden ${
                      errors.email ? 'border-red-500 bg-red-50/30' : 'border-[#DDD9CE] focus:border-[#121212]'
                    }`}
                  />
                  {errors.email && (
                    <span className="text-[11px] text-red-600 mt-1 block">{errors.email}</span>
                  )}
                </div>

                <div>
                  <span className="text-xs uppercase tracking-wider font-semibold text-[#444444] block mb-1">
                    Preferred Contact Method
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {(['WhatsApp', 'Phone Call', 'Email'] as ContactMethod[]).map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setContactMethod(method)}
                        className={`py-2 px-2 text-[11px] font-semibold rounded-lg border transition-colors truncate ${
                          contactMethod === method
                            ? 'bg-[#121212] text-white border-[#121212]'
                            : 'bg-white text-[#555555] border-[#DDD9CE] hover:bg-[#F2EFE9]'
                        }`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* 5. Enquiry Type & 6. Product/Service of Interest */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="enquiry-type" className="text-xs uppercase tracking-wider font-semibold text-[#444444] block mb-1">
                    Enquiry Type
                  </label>
                  <select
                    id="enquiry-type"
                    value={enquiryType}
                    onChange={(e) => setEnquiryType(e.target.value as EnquiryType)}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-[#DDD9CE] rounded-lg text-[#121212] focus:outline-hidden focus:border-[#121212]"
                  >
                    <option value="Fabric Purchase">Fabric Purchase (Retail/Wholesale)</option>
                    <option value="Ready-to-Wear Clothing">Ready-to-Wear Clothing</option>
                    <option value="Custom Tailoring">Custom Tailoring & Sewing</option>
                    <option value="Special Occasion Outfit">Special Occasion / Bridal / Aso-Ebi</option>
                    <option value="Bulk Order">Bulk Order (Corporate / Events)</option>
                    <option value="Partnership">Partnership / Retailer</option>
                    <option value="Other">Other Fashion Service</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="enquiry-target-item" className="text-xs uppercase tracking-wider font-semibold text-[#444444] block mb-1">
                    Product / Service of Interest
                  </label>
                  <input
                    id="enquiry-target-item"
                    type="text"
                    value={targetItem}
                    onChange={(e) => setTargetItem(e.target.value)}
                    placeholder="e.g. Royale Dutch Wax / Bespoke Agbada"
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-[#DDD9CE] rounded-lg text-[#121212] focus:outline-hidden focus:border-[#121212]"
                  />
                </div>
              </div>

              {/* 7. Quantity & 8. Budget Range & 9. Date */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label htmlFor="enquiry-quantity" className="text-xs uppercase tracking-wider font-semibold text-[#444444] block mb-1">
                    Quantity / Yards / Outfits
                  </label>
                  <input
                    id="enquiry-quantity"
                    type="number"
                    min="1"
                    max="1000"
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-[#DDD9CE] rounded-lg text-[#121212] focus:outline-hidden"
                  />
                </div>

                <div>
                  <label htmlFor="enquiry-budget" className="text-xs uppercase tracking-wider font-semibold text-[#444444] block mb-1">
                    Budget Range (Optional)
                  </label>
                  <input
                    id="enquiry-budget"
                    type="text"
                    value={budgetRange}
                    onChange={(e) => setBudgetRange(e.target.value)}
                    placeholder="e.g. ₦30k – ₦80k"
                    className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-[#DDD9CE] rounded-lg text-[#121212] focus:outline-hidden"
                  />
                </div>

                <div>
                  <label htmlFor="enquiry-date" className="text-xs uppercase tracking-wider font-semibold text-[#444444] block mb-1">
                    Needed By Date (Optional)
                  </label>
                  <input
                    id="enquiry-date"
                    type="date"
                    value={neededDate}
                    onChange={(e) => setNeededDate(e.target.value)}
                    className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-[#DDD9CE] rounded-lg text-[#121212] focus:outline-hidden"
                  />
                </div>
              </div>

              {/* 10. Message / Requirements */}
              <div>
                <label htmlFor="enquiry-message" className="text-xs uppercase tracking-wider font-semibold text-[#444444] block mb-1">
                  Message or Additional Requirements <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="enquiry-message"
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
                  }}
                  placeholder="Specify measurements, color preferences, style descriptions, event dates, or delivery details..."
                  className={`w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border rounded-lg text-[#121212] focus:outline-hidden ${
                    errors.message ? 'border-red-500 bg-red-50/30' : 'border-[#DDD9CE] focus:border-[#121212]'
                  }`}
                />
                {errors.message && (
                  <span className="text-[11px] text-red-600 mt-1 block">{errors.message}</span>
                )}
              </div>

              {/* 11. Reference Image Upload */}
              <div>
                <span className="text-xs uppercase tracking-wider font-semibold text-[#444444] block mb-1">
                  Reference Outfit / Fabric Image (Optional)
                </span>

                {referenceImage ? (
                  <div className="flex items-center gap-3 p-3 bg-white border border-[#DDD9CE] rounded-xl">
                    <img
                      src={referenceImage}
                      alt="Uploaded reference"
                      className="w-14 h-14 rounded-lg object-cover border border-[#E5E2D9]"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold text-[#121212] truncate">
                        {referenceImageName || 'Style Reference Image'}
                      </div>
                      <div className="text-[10px] text-emerald-700 font-medium">
                        Photo attached to enquiry
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setReferenceImage(null);
                        setReferenceImageName('');
                      }}
                      className="p-1.5 text-[#888888] hover:text-red-700 rounded-lg hover:bg-[#F2EFE9]"
                      title="Remove image"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <label className="flex items-center justify-center gap-2 p-3.5 border border-dashed border-[#C5BFB2] rounded-xl bg-white hover:bg-[#FAF8F3] hover:border-[#121212] cursor-pointer transition-colors text-xs text-[#555555]">
                    <Upload className="w-4 h-4 text-[#8B6B2B]" />
                    <span>Upload style reference, fabric photo, or sketch (PNG/JPG)</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          setReferenceImageName(file.name);
                          const reader = new FileReader();
                          reader.onload = (event) => {
                            setReferenceImage(event.target?.result as string);
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                  </label>
                )}
              </div>

              {/* Privacy Notice */}
              <div className="p-3 bg-[#EFECE6] border border-[#DDD9CE] rounded-lg flex items-start gap-2.5 text-[11px] text-[#555555]">
                <ShieldCheck className="w-4 h-4 text-[#8B6B2B] shrink-0 mt-0.5" />
                <p>
                  <strong>Privacy Notice:</strong> Your contact information and measurements are used solely by Wilowin Textiles to process your fashion enquiry and will never be shared with third parties.
                </p>
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 text-xs font-semibold uppercase tracking-wider text-[#121212] bg-[#D4AF37] hover:bg-[#E5C158] disabled:bg-[#DDD9CE] rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span>Registering Enquiry...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Official Customer Enquiry</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
