import { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface ButtonProps {
  children: ReactNode;
  to?: string;
  href?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
}

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  className = '',
  onClick,
  type = 'button',
}: ButtonProps) {
  const baseStyles = 'inline-block px-6 py-3 rounded-lg font-medium transition-all duration-200 text-center min-h-[44px] flex items-center justify-center';

  const variants = {
    primary: 'bg-brand-orange text-white hover:bg-orange-700 shadow-lg hover:shadow-xl',
    secondary: 'bg-slate-700 text-white hover:bg-slate-800 shadow-lg hover:shadow-xl',
    outline: 'border-2 border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white',
  };

  // If className includes background/text color overrides with !important, skip variant
  // Otherwise apply variant styles first, then className can override
  const hasCustomColors = /!\s*(bg-|text-)/.test(className) || className.match(/bg-white|bg-slate-\d+|bg-brand-orange|bg-orange-\d+/);
  const variantStyles = hasCustomColors && className.includes('bg-') ? '' : variants[variant];
  // Always put className last so it can override variant styles
  const classes = `${baseStyles} ${variantStyles} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
