
import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark';
}

const Logo: React.FC<LogoProps> = ({ className = "h-10", variant = 'dark' }) => {
  // Brand Colors from the provided image
  const brandBlue = "#1D5DA3";
  const brandOrange = "#FF7F00";

  // Handle light variant for dark backgrounds (footer)
  const mainColor = variant === 'light' ? '#FFFFFF' : brandBlue;

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <img
        src="/logo.png"
        alt="Super Lab Logo"
        className="h-full w-auto"
        style={{ filter: variant === 'light' ? 'brightness(0) invert(1)' : 'none' }}
      />

      <div className="flex font-logo text-3xl md:text-4xl tracking-tight select-none leading-none items-baseline">
        <span style={{ color: variant === 'light' ? 'white' : brandBlue }}>Super</span>
        <span style={{ color: brandOrange }} className="ml-1">Lab</span>
      </div>
    </div>
  );
};

export default Logo;
