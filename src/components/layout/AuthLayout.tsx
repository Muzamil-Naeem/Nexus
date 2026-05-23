import React from 'react';

interface AuthLayoutProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  maxWidth?: 'sm' | 'md';
  icon?: React.ReactNode;
}

const BrandLogo = () => (
  <div className="flex justify-center">
    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-600 shadow-md">
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-white"
        aria-hidden
      >
        <path
          d="M20 7H4C2.89543 7 2 7.89543 2 9V19C2 20.1046 2.89543 21 4 21H20C21.1046 21 22 20.1046 22 19V9C22 7.89543 21.1046 7 20 7Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 21V5C16 3.89543 15.1046 3 14 3H10C8.89543 3 8 3.89543 8 5V21"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  </div>
);

export const AuthLayout: React.FC<AuthLayoutProps> = ({
  title,
  subtitle,
  children,
  maxWidth = 'sm',
  icon,
}) => {
  const widthClass = maxWidth === 'md' ? 'sm:max-w-md' : 'sm:max-w-sm';

  return (
    <div className="auth-shell">
      <div className={`sm:mx-auto sm:w-full ${widthClass}`}>
        {icon ? <div className="flex justify-center">{icon}</div> : <BrandLogo />}
        <h2 className="mt-6 text-center text-display-sm text-slate-900">{title}</h2>
        {subtitle && (
          <p className="mt-2 text-center text-body-md text-slate-600">{subtitle}</p>
        )}
      </div>

      <div className={`mt-8 sm:mx-auto sm:w-full ${widthClass}`}>
        <div className="auth-card">{children}</div>
      </div>
    </div>
  );
};
