import React from 'react';

interface InfoIconProps {
  info: string;
  className?: string;
}

export const InfoIcon: React.FC<InfoIconProps> = ({ info, className = '' }) => {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center w-6 h-6 rounded-full bg-slate-100 text-slate-700 text-xs ${className}`}
      title={info}
      aria-label="Section information"
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
        <path fillRule="evenodd" d="M18 10A8 8 0 11 2 10a8 8 0 0116 0zm-9-1a1 1 0 112 0v4a1 1 0 11-2 0V9zm1-4a1.25 1.25 0 100 2.5A1.25 1.25 0 0010 5z" clipRule="evenodd" />
      </svg>
    </button>
  );
};
