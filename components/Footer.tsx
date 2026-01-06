
import React from 'react';
import { CONTACT_INFO } from '../constants';
import { MapPin, Phone, Mail } from 'lucide-react';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-gray-800 pb-12 mb-12">
          <div className="col-span-1 lg:col-span-1">
            <Logo className="h-10 mb-6" />
            <p className="text-gray-400 leading-relaxed mb-4">
              {CONTACT_INFO.tagline} • {CONTACT_INFO.taglineEng}
            </p>
            <p className="text-gray-400 text-sm">
              Your neighborhood diagnostic partner in Chennai, committed to the highest standards of accuracy and care.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-bold">Contact Us</h4>
            <div className="flex items-start gap-3 text-gray-400">
              <MapPin className="w-5 h-5 text-[#FF9800] mt-1 shrink-0" />
              <span>{CONTACT_INFO.address}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-400">
              <Phone className="w-5 h-5 text-[#FF9800] shrink-0" />
              <span>{CONTACT_INFO.phone}</span>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-bold">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-white transition-colors">Home</button></li>
              <li><button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors">Services</button></li>
              <li><button onClick={() => document.getElementById('booking-section')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors">Book a Test</button></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-bold">Lab Hours</h4>
            <p className="text-gray-400">Mon - Sat: 7:00 AM - 8:00 PM</p>
            <p className="text-gray-400">Sun: 7:00 AM - 1:00 PM</p>
            <div className="pt-4">
              <span className="inline-block bg-[#4CAF50]/20 text-[#4CAF50] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Open Now</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 gap-4">
          <p>© 2026 SUPER LAB. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
