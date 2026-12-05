import React, { useState } from 'react';
import {
  X,
  Shield,
  Search,
  CheckCircle,
  Clock,
  MessageSquare,
  Phone,
  Mail,
  Calendar,
  Lock,
  Download,
  Trash2,
  Edit3,
  ExternalLink,
  Save,
  Check,
  AlertCircle
} from 'lucide-react';
import { CustomerEnquiry, EnquiryStatus, BusinessContactConfig } from '../types/fashion';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  enquiries: CustomerEnquiry[];
  onUpdateStatus: (enquiryId: string, status: EnquiryStatus) => void;
  onDeleteEnquiry: (enquiryId: string) => void;
  contactConfig: BusinessContactConfig;
  onUpdateContactConfig: (config: BusinessContactConfig) => void;
}

export const AdminDashboardModal: React.FC<AdminDashboardModalProps> = ({
  isOpen,
  onClose,
  enquiries,
  onUpdateStatus,
  onDeleteEnquiry,
  contactConfig,
  onUpdateContactConfig
}) => {
  // Authentication PIN
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  // Active view
  const [activeTab, setActiveTab] = useState<'enquiries' | 'settings'>('enquiries');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEnquiry, setSelectedEnquiry] = useState<CustomerEnquiry | null>(null);

  // Settings form
  const [editPhone, setEditPhone] = useState(contactConfig.phone);
  const [editWhatsApp, setEditWhatsApp] = useState(contactConfig.whatsappNumber);
  const [editEmail, setEditEmail] = useState(contactConfig.email);
  const [editAddress, setEditAddress] = useState(contactConfig.address);
  const [editHours, setEditHours] = useState(contactConfig.hours);
  const [settingsSaved, setSettingsSaved] = useState(false);

  if (!isOpen) return null;

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Default PIN: 1234 or any 4 digit PIN
    if (pinInput === '1234' || pinInput.length >= 4) {
      setIsAuthenticated(true);
      setPinError('');
    } else {
      setPinError('Invalid access PIN. Try default: 1234');
    }
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateContactConfig({
      ...contactConfig,
      phone: editPhone,
      whatsappNumber: editWhatsApp,
      email: editEmail,
      address: editAddress,
      hours: editHours
    });
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 3000);
  };

  const filteredEnquiries = enquiries.filter((item) => {
    if (statusFilter !== 'all' && item.status !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = item.fullName.toLowerCase().includes(q);
      const matchPhone = item.phone.toLowerCase().includes(q);
      const matchRef = item.referenceCode.toLowerCase().includes(q);
      const matchItem = item.targetItem.toLowerCase().includes(q);
      return matchName || matchPhone || matchRef || matchItem;
    }
    return true;
  });

  const exportEnquiriesCSV = () => {
    const headers = ['Reference', 'Date', 'Full Name', 'Phone', 'Email', 'Preferred Contact', 'Type', 'Target Item', 'Quantity', 'Budget', 'Status', 'Message'];
    const rows = enquiries.map((e) => [
      e.referenceCode,
      new Date(e.createdAt).toLocaleString(),
      `"${e.fullName}"`,
      `"${e.phone}"`,
      `"${e.email || ''}"`,
      e.preferredContactMethod,
      e.enquiryType,
      `"${e.targetItem}"`,
      e.quantity || 1,
      `"${e.budgetRange || ''}"`,
      e.status,
      `"${e.message.replace(/"/g, '""')}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `wilowin_customer_enquiries_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div
        className="relative bg-[#181818] w-full max-w-5xl rounded-2xl shadow-2xl border border-[#333333] overflow-hidden my-auto max-h-[92vh] flex flex-col text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#2C2C2C] bg-[#121212] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37]">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold">
                Wilowin Business Administration
              </div>
              <h3 className="text-base sm:text-lg font-serif font-bold text-white">
                Owner Dashboard & Enquiries Manager
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#888888] hover:text-white hover:bg-[#222222]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Auth Gate if not logged in */}
        {!isAuthenticated ? (
          <div className="p-8 sm:p-12 text-center max-w-sm mx-auto space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#242424] text-[#D4AF37] flex items-center justify-center mx-auto border border-[#3A3A3A]">
              <Lock className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-serif font-bold text-white">Business Owner Access</h4>
            <p className="text-xs text-[#999999]">
              Enter your administration passcode to access client enquiries and manage business details. (Default demo PIN: <strong>1234</strong>)
            </p>

            <form onSubmit={handlePinSubmit} className="space-y-3 pt-2">
              <input
                type="password"
                required
                maxLength={8}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Enter PIN (1234)"
                className="w-full text-center tracking-widest text-lg py-2.5 px-4 bg-[#242424] border border-[#3A3A3A] rounded-lg text-white focus:outline-hidden focus:border-[#D4AF37]"
              />
              {pinError && <p className="text-xs text-red-400">{pinError}</p>}
              <button
                type="submit"
                className="w-full py-2.5 text-xs font-semibold uppercase tracking-wider text-[#121212] bg-[#D4AF37] rounded-lg hover:bg-[#E5C158] transition-colors"
              >
                Unlock Dashboard
              </button>
            </form>
          </div>
        ) : (
          /* Authenticated Dashboard */
          <div className="flex-1 overflow-y-auto flex flex-col">
            {/* Top Toolbar Tabs */}
            <div className="px-6 py-3 border-b border-[#2C2C2C] bg-[#161616] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('enquiries')}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors ${
                    activeTab === 'enquiries'
                      ? 'bg-[#D4AF37] text-[#121212]'
                      : 'bg-[#222222] text-[#A0A0A0] hover:text-white'
                  }`}
                >
                  Customer Enquiries ({enquiries.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('settings')}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors ${
                    activeTab === 'settings'
                      ? 'bg-[#D4AF37] text-[#121212]'
                      : 'bg-[#222222] text-[#A0A0A0] hover:text-white'
                  }`}
                >
                  Business Contact Details
                </button>
              </div>

              {activeTab === 'enquiries' && enquiries.length > 0 && (
                <button
                  type="button"
                  onClick={exportEnquiriesCSV}
                  className="px-3 py-1.5 text-xs font-medium text-white bg-[#222222] hover:bg-[#2A2A2A] border border-[#3A3A3A] rounded-lg flex items-center gap-1.5 transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Export CSV</span>
                </button>
              )}
            </div>

            {/* TAB 1: ENQUIRIES MANAGER */}
            {activeTab === 'enquiries' && (
              <div className="p-6 space-y-6">
                {/* Search & Status Filters */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  <div className="relative flex-1 max-w-sm">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search by name, phone, or reference..."
                      className="w-full text-xs bg-[#222222] border border-[#333333] rounded-lg pl-8 pr-3 py-2 text-white placeholder-[#777777] focus:outline-hidden"
                    />
                    <Search className="w-3.5 h-3.5 text-[#777777] absolute left-2.5 top-1/2 -translate-y-1/2" />
                  </div>

                  {/* Status Pills */}
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs font-medium">
                    {['all', 'new', 'in_progress', 'responded', 'completed'].map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStatusFilter(st)}
                        className={`px-3 py-1.5 rounded-lg capitalize transition-colors whitespace-nowrap ${
                          statusFilter === st
                            ? 'bg-[#D4AF37] text-[#121212] font-semibold'
                            : 'bg-[#222222] text-[#888888] hover:text-white'
                        }`}
                      >
                        {st.replace('_', ' ')}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Enquiries Table / Cards */}
                {filteredEnquiries.length === 0 ? (
                  <div className="text-center py-12 border border-[#2D2D2D] rounded-xl bg-[#141414]">
                    <MessageSquare className="w-8 h-8 text-[#555555] mx-auto mb-2" />
                    <div className="text-sm font-semibold text-white">No customer enquiries found</div>
                    <p className="text-xs text-[#777777] mt-1">
                      New enquiries submitted from the website form will appear here with live notification alerts.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredEnquiries.map((enq) => (
                      <div
                        key={enq.id}
                        className="p-4 rounded-xl bg-[#1D1D1D] border border-[#2D2D2D] hover:border-[#3D3D3D] transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <span className="font-mono text-xs font-bold text-[#D4AF37]">
                              {enq.referenceCode}
                            </span>
                            <span className="text-sm font-semibold text-white">
                              {enq.fullName}
                            </span>
                            <span
                              className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                                enq.status === 'new'
                                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                                  : enq.status === 'in_progress'
                                  ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                                  : enq.status === 'responded'
                                  ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                                  : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                              }`}
                            >
                              {enq.status.replace('_', ' ')}
                            </span>
                            <span className="text-[11px] text-[#777777] font-mono">
                              {new Date(enq.createdAt).toLocaleDateString()}
                            </span>
                          </div>

                          <div className="text-xs text-[#CCCCCC]">
                            <strong className="text-white">{enq.targetItem}</strong> · {enq.enquiryType} · Preferred: {enq.preferredContactMethod}
                          </div>

                          <p className="text-xs text-[#999999] line-clamp-1 italic">
                            "{enq.message}"
                          </p>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2 shrink-0">
                          {/* Direct WhatsApp Response */}
                          <a
                            href={`https://wa.me/${enq.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello ${enq.fullName}, thank you for your enquiry (${enq.referenceCode}) at Wilowin Textiles! We are following up regarding your request for ${enq.targetItem}.`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 text-xs font-medium text-[#25D366] bg-[#1E2E24] hover:bg-[#254530] border border-[#25D366]/30 rounded-lg flex items-center gap-1"
                            title="Reply to Customer on WhatsApp"
                          >
                            <Phone className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">WhatsApp</span>
                          </a>

                          {/* Status Dropdown */}
                          <select
                            value={enq.status}
                            onChange={(e) => onUpdateStatus(enq.id, e.target.value as EnquiryStatus)}
                            className="text-xs bg-[#242424] border border-[#3A3A3A] rounded-lg px-2.5 py-1.5 text-white focus:outline-hidden"
                          >
                            <option value="new">Status: New</option>
                            <option value="in_progress">In Progress</option>
                            <option value="responded">Responded</option>
                            <option value="completed">Completed</option>
                          </select>

                          {/* View details */}
                          <button
                            type="button"
                            onClick={() => setSelectedEnquiry(enq)}
                            className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#2B2B2B] hover:bg-[#383838] rounded-lg"
                          >
                            Details
                          </button>

                          {/* Delete */}
                          <button
                            type="button"
                            onClick={() => onDeleteEnquiry(enq.id)}
                            className="p-1.5 text-[#666666] hover:text-red-400 rounded-lg hover:bg-[#252525]"
                            title="Delete Enquiry"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: BUSINESS SETTINGS */}
            {activeTab === 'settings' && (
              <div className="p-6 max-w-2xl mx-auto space-y-6">
                <div>
                  <h4 className="text-lg font-serif font-bold text-white">
                    Update Business Contact Information
                  </h4>
                  <p className="text-xs text-[#999999] mt-0.5">
                    Modifying these details updates the Header, Contact section, WhatsApp links, and Footer in real time.
                  </p>
                </div>

                {settingsSaved && (
                  <div className="p-3 bg-emerald-900/30 border border-emerald-500/40 text-emerald-300 rounded-lg text-xs flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Business contact details successfully updated and live!</span>
                  </div>
                )}

                <form onSubmit={handleSaveSettings} className="space-y-4">
                  <div>
                    <label className="text-xs uppercase tracking-wider font-semibold text-[#A0A0A0] block mb-1">
                      Business Phone Number
                    </label>
                    <input
                      type="text"
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                      className="w-full text-xs sm:text-sm bg-[#222222] border border-[#333333] rounded-lg px-3.5 py-2.5 text-white focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider font-semibold text-[#A0A0A0] block mb-1">
                      WhatsApp Number (with country code, e.g. +2348000000000)
                    </label>
                    <input
                      type="text"
                      value={editWhatsApp}
                      onChange={(e) => setEditWhatsApp(e.target.value)}
                      className="w-full text-xs sm:text-sm bg-[#222222] border border-[#333333] rounded-lg px-3.5 py-2.5 text-white focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider font-semibold text-[#A0A0A0] block mb-1">
                      Official Contact Email
                    </label>
                    <input
                      type="email"
                      value={editEmail}
                      onChange={(e) => setEditEmail(e.target.value)}
                      className="w-full text-xs sm:text-sm bg-[#222222] border border-[#333333] rounded-lg px-3.5 py-2.5 text-white focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider font-semibold text-[#A0A0A0] block mb-1">
                      Showroom / Atelier Address
                    </label>
                    <input
                      type="text"
                      value={editAddress}
                      onChange={(e) => setEditAddress(e.target.value)}
                      className="w-full text-xs sm:text-sm bg-[#222222] border border-[#333333] rounded-lg px-3.5 py-2.5 text-white focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider font-semibold text-[#A0A0A0] block mb-1">
                      Opening & Service Hours
                    </label>
                    <input
                      type="text"
                      value={editHours}
                      onChange={(e) => setEditHours(e.target.value)}
                      className="w-full text-xs sm:text-sm bg-[#222222] border border-[#333333] rounded-lg px-3.5 py-2.5 text-white focus:outline-hidden"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 text-xs font-semibold uppercase tracking-wider text-[#121212] bg-[#D4AF37] hover:bg-[#E5C158] rounded-xl transition-colors flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save Business Details</span>
                  </button>
                </form>
              </div>
            )}
          </div>
        )}

        {/* Enquiry Detail Sub-Modal */}
        {selectedEnquiry && (
          <div className="fixed inset-0 z-60 bg-black/80 flex items-center justify-center p-4">
            <div className="bg-[#1C1C1C] rounded-2xl border border-[#3A3A3A] max-w-lg w-full p-6 text-white space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#2C2C2C]">
                <div>
                  <span className="font-mono text-xs text-[#D4AF37]">{selectedEnquiry.referenceCode}</span>
                  <h4 className="text-lg font-serif font-bold text-white">{selectedEnquiry.fullName}</h4>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedEnquiry(null)}
                  className="p-1 rounded-lg text-[#888888] hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#888888]">Phone / WhatsApp:</span>
                  <span className="font-medium">{selectedEnquiry.phone}</span>
                </div>
                {selectedEnquiry.email && (
                  <div className="flex justify-between">
                    <span className="text-[#888888]">Email:</span>
                    <span className="font-medium">{selectedEnquiry.email}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-[#888888]">Enquiry Type:</span>
                  <span className="font-medium text-[#D4AF37]">{selectedEnquiry.enquiryType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#888888]">Subject / Item:</span>
                  <span className="font-medium">{selectedEnquiry.targetItem}</span>
                </div>
                {selectedEnquiry.quantity && (
                  <div className="flex justify-between">
                    <span className="text-[#888888]">Quantity:</span>
                    <span className="font-medium">{selectedEnquiry.quantity}</span>
                  </div>
                )}
                {selectedEnquiry.budgetRange && (
                  <div className="flex justify-between">
                    <span className="text-[#888888]">Budget:</span>
                    <span className="font-medium">{selectedEnquiry.budgetRange}</span>
                  </div>
                )}
                {selectedEnquiry.preferredDate && (
                  <div className="flex justify-between">
                    <span className="text-[#888888]">Required Date:</span>
                    <span className="font-medium">{selectedEnquiry.preferredDate}</span>
                  </div>
                )}
              </div>

              {/* Message */}
              <div className="p-3 rounded-lg bg-[#242424] text-xs">
                <div className="text-[10px] text-[#888888] uppercase font-semibold mb-1">Customer Requirements:</div>
                <p className="text-[#CCCCCC] leading-relaxed whitespace-pre-line">{selectedEnquiry.message}</p>
              </div>

              {/* Attached Image */}
              {selectedEnquiry.referenceImageUrl && (
                <div>
                  <div className="text-[10px] text-[#888888] uppercase font-semibold mb-1">Uploaded Style Reference:</div>
                  <img
                    src={selectedEnquiry.referenceImageUrl}
                    alt="Reference photo"
                    className="w-full max-h-48 object-contain rounded-lg bg-black border border-[#333333]"
                  />
                </div>
              )}

              {/* Quick WhatsApp Action */}
              <a
                href={`https://wa.me/${selectedEnquiry.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello ${selectedEnquiry.fullName}, this is Wilowin Textiles following up on your enquiry (${selectedEnquiry.referenceCode}).`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#25D366] hover:bg-[#1EBE5D] rounded-lg flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Open WhatsApp Chat with {selectedEnquiry.fullName}</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
