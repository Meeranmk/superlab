
import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import ProblemStatement from './components/ProblemStatement';
import ServiceDetails from './components/ServiceDetails';
import LeadForm from './components/LeadForm';
import Footer from './components/Footer';
import StickyCTA from './components/StickyCTA';
import { BENEFITS } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main>
        <Hero />

        <ProblemStatement />

        <ServiceDetails />

        {/* Benefits Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-[#2E7D9A] mb-4">Why Choose SUPER LAB?</h2>
              <p className="text-gray-600">Built for busy professionals, designed for caring families.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-12">
              {BENEFITS.map((benefit, index) => (
                <div key={index} className="flex flex-col items-center text-center group">
                  <div className="mb-6 p-6 bg-[#F5F5F5] rounded-3xl group-hover:bg-[#4CAF50]/10 transition-colors">
                    {benefit.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-800">{benefit.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Lead Generation & Conversion Section */}
        <LeadForm />

        {/* Final CTA Visual */}
        <section className="py-16 bg-[#2E7D9A] text-white text-center">
          <div className="container mx-auto px-6">
            <h2 className="text-2xl md:text-4xl font-bold mb-6">Prevention Today is Protection Tomorrow</h2>
            <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">
              You take care of your career. We help you take care of your parents' health.
            </p>
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdGqFL2OzM5bYEqtFsOQwnP5oySmmrne77JFEcYyl_Hr1c3hA/viewform?usp=header"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-5 bg-white text-[#2E7D9A] font-bold text-xl rounded-2xl hover:bg-gray-100 transition-colors shadow-xl inline-block"
            >
              Get Started Now
            </a>
          </div>
        </section>
      </main>

      <Footer />
      <StickyCTA />
    </div>
  );
};

export default App;
