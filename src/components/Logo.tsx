import React from 'react';

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = '', iconOnly = false }) => {
  return (
    <div className={`flex items-center gap-4 select-none ${className}`}>
      {/* SVG Emblem: Abstract Sunburst / Lotus Petal (Sage & Cream accents) */}
      <svg
        width="64"
        height="64"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-16 h-16 text-[#588157] transition-transform duration-700 hover:rotate-45"
      >
        {/* Thin concentric rings representing balance and alignment */}
        <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="1.5" className="opacity-30" />
        <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" className="opacity-45" />
        
        {/* Lotus/Sun Leaf Rays */}
        <path d="M50 18C50 18 43 38 50 50C57 38 50 18 50 18Z" fill="currentColor" className="opacity-90" />
        <path d="M50 82C50 82 57 62 50 50C43 62 50 82 50 82Z" fill="currentColor" className="opacity-90" />
        <path d="M82 50C82 50 62 43 50 50C62 57 82 50 82 50Z" fill="currentColor" className="opacity-90" />
        <path d="M18 50C18 50 38 57 50 50C38 43 18 50 18 50Z" fill="currentColor" className="opacity-90" />
        
        {/* Delicate diagonal diamond markers */}
        <path d="M28 28L50 50L28 28Z" stroke="currentColor" strokeWidth="1.5" className="opacity-40" />
        <path d="M72 28L50 50L72 28Z" stroke="currentColor" strokeWidth="1.5" className="opacity-40" />
        <path d="M28 72L50 50L28 72Z" stroke="currentColor" strokeWidth="1.5" className="opacity-40" />
        <path d="M72 72L50 50L72 72Z" stroke="currentColor" strokeWidth="1.5" className="opacity-40" />
        
        {/* Central Core */}
        <circle cx="50" cy="50" r="6" fill="#344E41" />
      </svg>

      {/* Typography */}
      {!iconOnly && (
        <div className="flex flex-col leading-none font-sans">
          <span className="font-serif text-4xl font-bold tracking-tight text-[#344E41] flex items-baseline">
            Lumina<span className="text-[#588157] font-sans font-extrabold">.</span>
          </span>
          <span className="text-[10px] uppercase tracking-[0.28em] font-semibold text-[#588157] mt-0.5">
            Aesthetics & Wellness
          </span>
        </div>
      )}
    </div>
  );
};
