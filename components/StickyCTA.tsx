
import React from 'react';
import { MessageSquare } from 'lucide-react';

const StickyCTA: React.FC = () => {
  return (
    <div className="md:hidden fixed bottom-6 right-6 left-6 z-50 pointer-events-none">
      <a
        href="https://docs.google.com/forms/d/e/1FAIpQLSdGqFL2OzM5bYEqtFsOQwnP5oySmmrne77JFEcYyl_Hr1c3hA/viewform?usp=header"
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto w-full bg-[#FF9800] hover:bg-[#e68a00] text-white py-4 rounded-full font-bold shadow-2xl flex items-center justify-center gap-2 transform active:scale-95 transition-all"
      >
        <MessageSquare className="w-5 h-5" />
        Book Health Check
      </a>
    </div>
  );
};

export default StickyCTA;
