import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'success';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  className = '', 
  ...props 
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return 'bg-navy text-white hover:bg-navy-hover border-transparent';
      case 'secondary':
        return 'bg-accent text-white hover:bg-accent/90 border-transparent';
      case 'ghost':
        return 'bg-transparent text-text-body hover:bg-slate-100 border-border-color';
      case 'danger':
        return 'bg-high text-white hover:bg-high/90 border-transparent';
      case 'success':
        return 'bg-low text-white hover:bg-low/90 border-transparent';
      default:
        return '';
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return 'px-3 py-1.5 text-xs';
      case 'md':
        return 'px-4 py-2 text-sm';
      case 'lg':
        return 'px-6 py-3 text-base';
      default:
        return '';
    }
  };

  return (
    <button 
      className={`flex items-center justify-center gap-2 whitespace-nowrap font-bold rounded-md border transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none ${getVariantStyles()} ${getSizeStyles()} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
