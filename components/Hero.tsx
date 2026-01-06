
import React from 'react';
import { CONTACT_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[500px] flex items-center bg-[#2E7D9A] text-white overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80"
          alt="Caring child with aging parent"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2E7D9A] via-[#2E7D9A]/80 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 py-16 md:py-24">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Care for Your Parents' Health – Even When You're Busy
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90 font-light">
            Because their health matters, always. Get a comprehensive preventive check-up at the comfort of your home.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdGqFL2OzM5bYEqtFsOQwnP5oySmmrne77JFEcYyl_Hr1c3hA/viewform?usp=header"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#FF9800] hover:bg-[#e68a00] text-white px-8 py-4 rounded-xl text-lg font-bold shadow-lg transition-all transform hover:scale-105 inline-block text-center"
            >
              Book Parents' Health Check
            </a>
            <div className="flex items-center gap-3 px-4 py-2 bg-white/10 backdrop-blur-md rounded-lg border border-white/20">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              <span className="text-sm font-medium">Free Home Collection Available Today</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
