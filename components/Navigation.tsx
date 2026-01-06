
import React from 'react';
import { CONTACT_INFO } from '../constants';
import Logo from './Logo';

const Navigation: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm py-3 px-4 md:px-8 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:opacity-90 transition-opacity">
          <Logo className="h-10 md:h-12" />
        </button>
        <div className="hidden lg:block border-l border-gray-200 pl-4">
          <span className="text-[10px] md:text-xs text-gray-500 font-medium italic block">
            {CONTACT_INFO.tagline}
          </span>
          <span className="text-[10px] md:text-xs text-gray-400 font-medium italic block">
            {CONTACT_INFO.taglineEng}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <a
          href={`tel:${CONTACT_INFO.phone}`}
          className="hidden md:flex items-center gap-2 text-[#1D5DA3] font-semibold hover:text-[#15457a] transition-colors"
        >
          <span className="p-2 bg-blue-50 rounded-full">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
          </span>
          Call Support
        </a>
        <a
          href="https://docs.google.com/forms/d/e/1FAIpQLSdGqFL2OzM5bYEqtFsOQwnP5oySmmrne77JFEcYyl_Hr1c3hA/viewform?usp=header"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#FF9800] hover:bg-[#e68a00] text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-md transition-all active:scale-95 inline-block"
        >
          Book Now
        </a>
      </div>
    </header>
  );
};

export default Navigation;
