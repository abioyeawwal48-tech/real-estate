import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, MapPin, CheckCircle2, ShieldCheck, Video, User } from 'lucide-react';
import { Property } from '../types/property';

interface ScheduleTourModalProps {
  isOpen: boolean;
  onClose: () => void;
  properties: Property[];
  preselectedProperty?: Property | null;
}

export const ScheduleTourModal: React.FC<ScheduleTourModalProps> = ({
  isOpen,
  onClose,
  properties,
  preselectedProperty
}) => {
  const [selectedPropId, setSelectedPropId] = useState<string>(preselectedProperty?.id || properties[0]?.id || '');
  const [tourType, setTourType] = useState<'in-person' | 'virtual'>('in-person');
  const [selectedDate, setSelectedDate] = useState<string>('2026-10-24');
  const [selectedTime, setSelectedTime] = useState<string>('15:30 (Sunset Preview)');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmedCode, setConfirmedCode] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedProperty) {
      setSelectedPropId(preselectedProperty.id);
    } else if (properties.length > 0 && !selectedPropId) {
      setSelectedPropId(properties[0].id);
    }
  }, [preselectedProperty, properties]);

  if (!isOpen) return null;

  const currentProperty = properties.find((p) => p.id === selectedPropId) || properties[0];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    const randomCode = `WLW-${Math.floor(10000 + Math.random() * 90000)}`;
    setConfirmedCode(randomCode);
  };

  const timeSlots = [
    '10:00 AM Morning Light',
    '13:00 PM Midday Tour',
    '15:30 (Sunset Preview)',
    '17:30 Twilight Illuminations'
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div
        className="relative bg-[#FAF9F5] w-full max-w-2xl rounded-2xl shadow-2xl border border-[#E2DFD7] overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E7E5DF] flex items-center justify-between bg-[#FAF9F5]">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#826E4B]">
              Wilowin Private Access
            </div>
            <h3 className="text-xl font-serif font-bold text-[#17181C]">
              Schedule Private Residence Tour
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg bg-[#EAE7DF] text-[#17181C] hover:bg-[#DCD8CF] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8">
          {confirmedCode ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto border border-emerald-200">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h4 className="text-2xl font-serif font-bold text-[#17181C]">
                Private Viewing Confirmed
              </h4>
              <p className="text-sm text-[#54565C] max-w-md mx-auto">
                Your private viewing appointment for{' '}
                <strong className="text-[#17181C]">{currentProperty?.title}</strong> has been assigned to our senior broker team.
              </p>

              <div className="bg-white border border-[#E2DFD7] rounded-xl p-4 max-w-sm mx-auto text-xs font-mono space-y-1.5 text-left">
                <div className="flex justify-between">
                  <span className="text-[#787A82]">Confirmation:</span>
                  <span className="font-bold text-[#17181C]">{confirmedCode}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#787A82]">Format:</span>
                  <span className="capitalize text-[#17181C]">{tourType} Viewing</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#787A82]">Time Slot:</span>
                  <span className="text-[#17181C]">{selectedTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#787A82]">Attendee:</span>
                  <span className="text-[#17181C]">{name}</span>
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setConfirmedCode(null);
                    onClose();
                  }}
                  className="px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#17181C] rounded-lg hover:bg-[#2C2E35] transition-colors"
                >
                  Return to Portfolio
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleBookingSubmit} className="space-y-5">
              {/* Select Property */}
              <div>
                <label htmlFor="tour-residence-select" className="text-xs uppercase tracking-wider font-semibold text-[#73757D] block mb-1">
                  Residence
                </label>
                <select
                  id="tour-residence-select"
                  value={selectedPropId}
                  onChange={(e) => setSelectedPropId(e.target.value)}
                  className="w-full text-xs font-medium bg-white border border-[#E2DFD7] rounded-lg px-3 py-2 text-[#17181C] focus:outline-hidden"
                >
                  {properties.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title} — {p.formattedPrice} ({p.city})
                    </option>
                  ))}
                </select>
              </div>

              {/* Format selection */}
              <div>
                <span className="text-xs uppercase tracking-wider font-semibold text-[#73757D] block mb-1">
                  Format
                </span>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setTourType('in-person')}
                    className={`py-2.5 px-3 rounded-lg border text-xs font-semibold flex items-center justify-center gap-2 transition-colors ${
                      tourType === 'in-person'
                        ? 'bg-[#17181C] text-white border-[#17181C]'
                        : 'bg-white text-[#54565C] border-[#E2DFD7] hover:bg-[#FAF9F5]'
                    }`}
                  >
                    <User className="w-3.5 h-3.5" />
                    In-Person Viewing
                  </button>
                  <button
                    type="button"
                    onClick={() => setTourType('virtual')}
                    className={`py-2.5 px-3 rounded-lg border text-xs font-semibold flex items-center justify-center gap-2 transition-colors ${
                      tourType === 'virtual'
                        ? 'bg-[#17181C] text-white border-[#17181C]'
                        : 'bg-white text-[#54565C] border-[#E2DFD7] hover:bg-[#FAF9F5]'
                    }`}
                  >
                    <Video className="w-3.5 h-3.5" />
                    Live 4K Virtual Walkthrough
                  </button>
                </div>
              </div>

              {/* Date & Time Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="tour-date" className="text-xs uppercase tracking-wider font-semibold text-[#73757D] block mb-1">
                    Preferred Date
                  </label>
                  <input
                    id="tour-date"
                    type="date"
                    required
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full text-xs bg-white border border-[#E2DFD7] rounded-lg px-3 py-2 text-[#17181C] focus:outline-hidden"
                  />
                </div>

                <div>
                  <label htmlFor="tour-time-slot" className="text-xs uppercase tracking-wider font-semibold text-[#73757D] block mb-1">
                    Light & Time Slot
                  </label>
                  <select
                    id="tour-time-slot"
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full text-xs bg-white border border-[#E2DFD7] rounded-lg px-3 py-2 text-[#17181C] focus:outline-hidden"
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-3 pt-2 border-t border-[#ECE9E1]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="tour-name" className="text-[11px] uppercase tracking-wider font-semibold text-[#73757D]">
                      Full Name
                    </label>
                    <input
                      id="tour-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Lord Sterling Vance"
                      className="w-full mt-1 px-3 py-2 text-xs bg-white border border-[#E2DFD7] rounded-md text-[#17181C] focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label htmlFor="tour-email" className="text-[11px] uppercase tracking-wider font-semibold text-[#73757D]">
                      Direct Email
                    </label>
                    <input
                      id="tour-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="s.vance@capital.com"
                      className="w-full mt-1 px-3 py-2 text-xs bg-white border border-[#E2DFD7] rounded-md text-[#17181C] focus:outline-hidden"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="tour-phone" className="text-[11px] uppercase tracking-wider font-semibold text-[#73757D]">
                    Phone (for Private Security Gate Clearance)
                  </label>
                  <input
                    id="tour-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (310) 849-0129"
                    className="w-full mt-1 px-3 py-2 text-xs bg-white border border-[#E2DFD7] rounded-md text-[#17181C] focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 text-xs font-semibold uppercase tracking-wider text-white bg-[#17181C] rounded-lg hover:bg-[#2C2E35] transition-colors"
                >
                  Confirm Appointment Request
                </button>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-[#73757D] justify-center">
                <ShieldCheck className="w-3.5 h-3.5 text-[#826E4B]" />
                <span>NDA & Confidentiality enforced for all viewings.</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
