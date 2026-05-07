import React from 'react';
import { SeverityLevel } from '@/lib/types';

interface BadgeProps {
  level: SeverityLevel | string;
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({ level, className = '' }) => {
  const getColors = () => {
    switch (level.toUpperCase()) {
      case 'LOW':
        return 'bg-low/10 text-low border-low/20';
      case 'MEDIUM':
        return 'bg-medium/10 text-medium border-medium/20';
      case 'HIGH':
        return 'bg-high/10 text-high border-high/20';
      case 'CRITICAL':
        return 'bg-critical/10 text-critical border-critical/20';
      default:
        return 'bg-slate-100 text-slate-600 border-slate-200';
    }
  };

  return (
    <span className={`px-2 py-0.5 rounded text-[10px] font-bold border uppercase tracking-wider ${getColors()} ${className}`}>
      {level}
    </span>
  );
};

export default Badge;
