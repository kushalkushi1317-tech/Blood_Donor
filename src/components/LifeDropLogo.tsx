import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export const LifeDropLogo: React.FC<LogoProps> = ({ className = '', size = 'md', showText = true }) => {
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12'
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl'
  };

  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      {/* Professional Medical Blood Drop + Heart Icon */}
      <div className={`relative flex items-center justify-center rounded-xl bg-red-600 shadow-sm shadow-red-600/30 text-white ${iconSizes[size]} shrink-0 transition-transform hover:scale-105`}>
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-5/6 h-5/6"
        >
          {/* Blood Drop Silhouette */}
          <path
            d="M18 4C18 4 7 17.5 7 24C7 30.0751 11.9249 35 18 35C24.0751 35 29 30.0751 29 24C29 17.5 18 4 18 4Z"
            fill="currentColor"
          />
          {/* Heart Emblem inside the Drop */}
          <path
            d="M18 28.5L16.8 27.4C12.8 23.75 10 21.2 10 18C10 15.4 12 13.5 14.5 13.5C15.95 13.5 17.3 14.2 18 15.3C18.7 14.2 20.05 13.5 21.5 13.5C24 13.5 26 15.4 26 18C26 21.2 23.2 23.75 19.2 27.4L18 28.5Z"
            fill="white"
            fillOpacity="0.95"
          />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col leading-none">
          <span className={`font-extrabold tracking-tight text-neutral-900 dark:text-white ${textSizes[size]}`}>
            Life<span className="text-red-600">Drop</span>
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-300 mt-0.5">
            Blood Donor Finder
          </span>
        </div>
      )}
    </div>
  );
};
