'use client';

import React from 'react';
import { useDashboardStore } from '@/lib/store';

const ModeSwitch: React.FC = () => {
  const { dashboardMode, setDashboardMode } = useDashboardStore();

  return (
    <div className="bg-slate-800/50 p-1 rounded-full flex items-center border border-slate-700">
      <button
        onClick={() => setDashboardMode('standard')}
        className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all ${
          dashboardMode === 'standard' ? 'bg-accent text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
        }`}
      >
        STANDARD
      </button>
      <button
        onClick={() => setDashboardMode('government')}
        className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all ${
          dashboardMode === 'government' ? 'bg-high text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
        }`}
      >
        GOVERNMENT
      </button>
    </div>
  );
};

export default ModeSwitch;
