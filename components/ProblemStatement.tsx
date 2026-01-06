
import React from 'react';
import { Heart, Activity, AlertCircle } from 'lucide-react';

const ProblemStatement: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#2E7D9A] mb-4">Why Early Detection Matters?</h2>
          <p className="text-gray-600 text-lg">
            Busy careers often leave little time for regular medical visits. But silent conditions don't wait.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-8 rounded-2xl bg-red-50 border border-red-100 flex flex-col items-center text-center">
            <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mb-6">
              <AlertCircle className="text-red-600 w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-red-900">Silent Conditions</h3>
            <p className="text-gray-600">Many health issues like Hypertension or High Cholesterol show NO symptoms until they become serious.</p>
          </div>

          <div className="p-8 rounded-2xl bg-orange-50 border border-orange-100 flex flex-col items-center text-center">
            <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center mb-6">
              <Activity className="text-orange-600 w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-orange-900">Aging Risks</h3>
            <p className="text-gray-600">As our parents age beyond 55, the risk of diabetes and kidney imbalance increases significantly.</p>
          </div>

          <div className="p-8 rounded-2xl bg-blue-50 border border-blue-100 flex flex-col items-center text-center">
            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-6">
              <Heart className="text-[#2E7D9A] w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-[#2E7D9A]">Peace of Mind</h3>
            <p className="text-gray-600">Regular check-ups give you the comfort of knowing your parents are well, even when you aren't there.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemStatement;
