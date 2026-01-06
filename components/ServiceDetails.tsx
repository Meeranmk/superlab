
import React from 'react';
import { CheckCircle } from 'lucide-react';
import { TESTS } from '../constants';

const ServiceDetails: React.FC = () => {
  return (
    <section className="py-20 bg-[#F5F5F5]" id="services">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2E7D9A] mb-6">Essential Health Screening Package</h2>
            <p className="text-gray-600 mb-8 text-lg">
              We've curated a simplified yet comprehensive list of tests that target the most common age-related health concerns in India.
            </p>
            
            <div className="space-y-4">
              {TESTS.map((test, index) => (
                <div key={index} className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                  <CheckCircle className="text-[#4CAF50] w-6 h-6 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-lg text-gray-800">{test.name}</h4>
                    <p className="text-gray-500 text-sm">{test.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lg:w-1/2 relative">
            <div className="bg-[#4CAF50] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                alt="Medical Professional" 
                className="w-full h-full object-cover mix-blend-multiply opacity-80"
              />
              <div className="absolute inset-0 flex flex-col justify-end p-8 text-white bg-gradient-to-t from-black/60 to-transparent">
                <p className="text-2xl font-bold mb-2">100% Home Sample Collection</p>
                <p className="text-white/80">Professional phlebotomists. Sterile equipment. Digital results.</p>
              </div>
            </div>
            
            {/* Trust badge */}
            <div className="absolute -top-6 -right-6 bg-[#FF9800] text-white p-6 rounded-2xl shadow-xl hidden md:block max-w-[200px] text-center rotate-6">
              <p className="text-xs uppercase tracking-widest font-bold mb-1">Established in</p>
              <p className="text-3xl font-black">CHENNAI</p>
              <p className="text-xs mt-1 italic font-medium">Ungalukka Ungal Arukil</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceDetails;
