'use client';

import React from 'react';
import { useDashboardStore } from '@/lib/store';
import { ShieldCheck, User, LogOut, ChevronRight } from 'lucide-react';
import Button from '../ui/Button';

const RoleAccessBar: React.FC = () => {
  const { currentRole, dashboardMode } = useDashboardStore();

  if (dashboardMode !== 'government') return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-full max-w-4xl px-4 animate-in slide-in-from-bottom-8 duration-700">
      <div className="bg-slate-900/95 backdrop-blur-2xl border border-white/20 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-2 px-6 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-high/20 rounded-lg border border-high/40">
              <ShieldCheck className="w-4 h-4 text-high" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase block leading-none mb-1">Clearance Level</span>
              <span className="text-xs font-bold text-white uppercase tracking-wider">{currentRole}</span>
            </div>
          </div>

          <div className="h-8 w-px bg-white/10 hidden md:block" />

          <div className="hidden md:flex items-center gap-2">
            <div className="p-1.5 bg-white/5 rounded-lg border border-white/10">
              <User className="w-4 h-4 text-slate-400" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase block leading-none mb-1">Active Agency</span>
              <span className="text-xs font-bold text-white uppercase tracking-wider">CERT-IN HQ</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" className="h-10 px-4 bg-white/5 border-white/20 text-slate-200 hover:bg-white/10 hover:text-white text-[11px] font-bold rounded-xl transition-all">
            Audit Log
            <ChevronRight className="w-3.5 h-3.5" />
          </Button>
          <Button variant="danger" size="sm" className="h-10 px-5 rounded-xl text-[11px] font-bold shadow-lg shadow-high/20 transition-all active:scale-95">
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RoleAccessBar;
