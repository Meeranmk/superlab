
import React, { useState } from 'react';
import { MessageSquare, PhoneCall, ShieldCheck } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const LeadForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    date: ''
  });

  const handleWhatsApp = () => {
    const message = `Hello Super Lab! I am interested in booking the Parents’ Preventive Health Check for my parents. Please share the details regarding the free home sample collection.%0a%0aName: ${formData.name || '[Please fill]'}%0aLocation: ${formData.location || '[Please fill]'}%0aPreferred Date: ${formData.date || '[Please fill]'}`;
    window.open(`https://wa.me/${CONTACT_INFO.whatsapp}?text=${message}`, '_blank');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleWhatsApp();
  };

  return (
    <section className="py-20 bg-white" id="booking-section">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto bg-[#F9FAFB] rounded-3xl overflow-hidden shadow-xl border border-gray-100 flex flex-col md:flex-row">
          
          <div className="md:w-1/2 p-10 lg:p-14 bg-[#2E7D9A] text-white">
            <h2 className="text-3xl font-bold mb-6">Book Your Parents' Check-up Now</h2>
            <p className="text-blue-100 mb-8 text-lg">
              Start the journey towards preventive care. It takes less than 60 seconds to initiate a booking.
            </p>
            
            <ul className="space-y-6">
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold">Privacy Guaranteed</h4>
                  <p className="text-sm text-blue-100">We only contact you if you request info.</p>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold">Instant Support</h4>
                  <p className="text-sm text-blue-100">Quick responses via WhatsApp/Call.</p>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold">Free Assistance</h4>
                  <p className="text-sm text-blue-100">Our doctors explain the report basics for free.</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="md:w-1/2 p-10 lg:p-14">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Your Name</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#2E7D9A] focus:border-transparent outline-none transition-all"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Phone Number</label>
                <input 
                  type="tel" 
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#2E7D9A] focus:border-transparent outline-none transition-all"
                  placeholder="e.g. +91 98765 43210"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Location</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#2E7D9A] focus:border-transparent outline-none transition-all"
                    placeholder="Choolaimedu, etc."
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Preferred Date</label>
                  <input 
                    type="date" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#2E7D9A] focus:border-transparent outline-none transition-all"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                  />
                </div>
              </div>
              
              <button 
                type="submit"
                className="w-full bg-[#4CAF50] hover:bg-[#43a047] text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-md mt-6"
              >
                <MessageSquare className="w-5 h-5" />
                Book via WhatsApp
              </button>
              
              <p className="text-center text-xs text-gray-400 mt-4 italic">
                We respect your privacy. No spam. Only health.
              </p>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default LeadForm;
