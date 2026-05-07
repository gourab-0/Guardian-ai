import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  headerAction?: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ children, className = '', title, headerAction }) => {
  return (
    <div className={`bg-white border border-border-color rounded-lg overflow-hidden shadow-sm ${className}`}>
      {(title || headerAction) && (
        <div className="px-4 py-3 border-b border-border-color flex justify-between items-center bg-slate-50/50">
          {title && <h3 className="text-sm font-bold text-text-head uppercase tracking-tight">{title}</h3>}
          {headerAction}
        </div>
      )}
      <div className="p-4">
        {children}
      </div>
    </div>
  );
};

export default Card;
