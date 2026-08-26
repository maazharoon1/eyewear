import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Mail, Phone, MapPin, Clock, Check, Send } from 'lucide-react';

export const ContactView: React.FC = () => {
  const { showToast } = useStore();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Optical Prescription Consultation',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    showToast('Your inquiry has been received by our optical concierge.');
  };

  return (
    <div className="bg-[#FDFBF7] text-[#0E0D0C] min-h-screen py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="text-[11px] font-sans tracking-ultra uppercase text-[#8E8474]">
            CLIENT CONCIERGE & APPOINTMENTS
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-medium tracking-tight">
            Connect With Us
          </h1>
          <p className="text-xs sm:text-sm text-[#5C5449] font-sans leading-relaxed">
            Whether you require optical prescription advice, custom sizing assistance, or wish to schedule a private fitting salon appointment.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Contact Info & Showrooms (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#F3EFE6] border border-[#E8E2D5] p-6 sm:p-8 space-y-6 rounded-xs">
              <h3 className="font-serif text-xl font-semibold text-[#0E0D0C]">
                Atelier Headquarters & Showrooms
              </h3>

              <div className="space-y-4 text-xs text-[#5C5449]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C5A880] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#0E0D0C] block">New York Flagship Salon</strong>
                    <span>452 Mercer Street, SoHo, NY 10013</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C5A880] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#0E0D0C] block">Milan Design Atelier</strong>
                    <span>Via della Spiga 24, 20121 Milano MI, Italy</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#C5A880] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#0E0D0C] block">Concierge Telephone</strong>
                    <span>+1 (800) 837-2661 (Mon-Fri 9am - 7pm EST)</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#C5A880] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#0E0D0C] block">Optical Inquiry Desk</strong>
                    <span>concierge@veranoeyewear.com</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 border border-[#E8E2D5] bg-[#FDFBF7] space-y-2">
              <span className="text-[11px] uppercase tracking-ultra font-semibold text-[#0E0D0C] block">
                Private Virtual Styling Consultations
              </span>
              <p className="text-xs text-[#5C5449] leading-relaxed">
                Connect 1-on-1 via live video with a certified licensed optician to evaluate your face geometry and select custom prescription lenses.
              </p>
            </div>
          </div>

          {/* Right: Contact Form (7 cols) */}
          <div className="lg:col-span-7 bg-[#F3EFE6] border border-[#E8E2D5] p-6 sm:p-10 rounded-xs">
            {isSubmitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#0E0D0C] text-[#C5A880] flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl text-[#0E0D0C]">Inquiry Received</h3>
                <p className="text-xs text-[#5C5449] max-w-sm mx-auto">
                  An optical concierge specialist will review your notes and respond within 12 business hours.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-2.5 bg-[#0E0D0C] text-[#FDFBF7] text-xs uppercase tracking-luxury font-semibold"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 text-xs">
                <h3 className="font-serif text-2xl font-semibold text-[#0E0D0C] mb-6">
                  Send A Message
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#0E0D0C] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Julian Hayes"
                      className="w-full bg-white border border-[#E8E2D5] p-3 text-xs focus:border-[#0E0D0C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#0E0D0C] mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. julian@example.com"
                      className="w-full bg-white border border-[#E8E2D5] p-3 text-xs focus:border-[#0E0D0C] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#0E0D0C] mb-1">
                    Subject of Inquiry *
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-white border border-[#E8E2D5] p-3 text-xs focus:border-[#0E0D0C] focus:outline-none"
                  >
                    <option>Optical Prescription Consultation</option>
                    <option>Frame Sizing & Fit Guidance</option>
                    <option>Private Showroom Appointment</option>
                    <option>Order Status & Courier Inquiry</option>
                    <option>Press & Editorial Inquiries</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#0E0D0C] mb-1">
                    Your Message / Prescription Query *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about the silhouette or prescription requirements you have in mind..."
                    className="w-full bg-white border border-[#E8E2D5] p-3 text-xs focus:border-[#0E0D0C] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#0E0D0C] text-[#FDFBF7] text-xs font-sans tracking-luxury uppercase font-semibold hover:bg-[#2A2825] transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <span>Submit Message</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
