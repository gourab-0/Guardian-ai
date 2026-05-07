'use client';

import React from 'react';
import { Shield, Zap, AlertTriangle, ShieldCheck, Menu, X, Crown, Building2, User as UserIcon } from 'lucide-react';
import { useDashboardStore } from '@/lib/store';
import Button from '../ui/Button';

const Navbar: React.FC = () => {
  const { 
    dashboardMode, 
    activeTab, 
    setActiveTab, 
    crisisModeActive, 
    setCrisisModalOpen,
    currentRole,
    sidebarOpen,
    toggleSidebar,
    aiConfidence,
    selectedPlan
  } = useDashboardStore();

  const getPlanIcon = () => {
    switch(selectedPlan) {
      case 'Enterprise': return <Building2 className="w-3.5 h-3.5" />;
      case 'Government': return <Globe className="w-3.5 h-3.5" />;
      default: return <UserIcon className="w-3.5 h-3.5" />;
    }
  };

  const getPlanColor = () => {
    switch(selectedPlan) {
      case 'Enterprise': return 'text-accent border-accent/20 bg-accent/10';
      case 'Government': return 'text-white border-high/50 bg-high/80';
      default: return 'text-low border-low/20 bg-low/10';
    }
  };

  return (
    <div className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <nav className={`h-14 flex items-center justify-between px-4 gap-4 rounded-2xl border transition-all duration-500 pointer-events-auto shadow-2xl backdrop-blur-xl ${
        dashboardMode === 'government' 
          ? 'bg-slate-900/90 border-high/30 shadow-high/5' 
          : 'bg-white/80 border-white/40 shadow-navy/10'
      } max-w-[1200px] w-full`}>
        
        {/* Left: Logo & Sidebar Toggle */}
        <div 
          className="flex items-center gap-3 cursor-pointer group" 
          onClick={toggleSidebar}
        >
          <div className={`p-1.5 rounded-lg transition-all duration-300 ${
            sidebarOpen ? 'bg-high shadow-lg shadow-high/20' : 'bg-accent shadow-lg shadow-accent/20'
          }`}>
            {sidebarOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
          </div>
          <div className="flex items-center gap-1">
            <span className={`text-lg font-display font-bold tracking-tight transition-colors ${
              dashboardMode === 'government' ? 'text-white' : 'text-navy'
            }`}>GUARDIAN</span>
            <span className={`text-lg font-display font-bold tracking-tight transition-colors ${
              sidebarOpen ? 'text-high' : 'text-accent'
            }`}>AI</span>
          </div>
        </div>

        {/* Center: Navigation Tabs (Compact) */}
        <div className={`hidden md:flex items-center gap-1 rounded-xl p-1 border ${
          dashboardMode === 'government' ? 'bg-white/5 border-white/10' : 'bg-navy/5 border-navy/10'
        }`}>
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'threats', label: 'Threats' },
            { id: 'incidents', label: 'Log' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === tab.id 
                  ? (dashboardMode === 'government' ? 'bg-high text-white shadow-lg' : 'bg-navy text-white shadow-sm') 
                  : (dashboardMode === 'government' ? 'text-slate-400 hover:text-slate-200' : 'text-slate-500 hover:text-navy')
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
          {/* Plan Display */}
          <div className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl border font-bold text-[10px] uppercase tracking-wider ${getPlanColor()}`}>
            {getPlanIcon()}
            {selectedPlan || 'Trial'} Plan
          </div>

          <div className="hidden lg:flex flex-col items-end">
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-low animate-live-dot" />
              <span className={`text-[9px] font-bold uppercase tracking-tighter ${
                dashboardMode === 'government' ? 'text-low' : 'text-navy'
              }`}>Live System</span>
            </div>
            <span className="text-[9px] font-mono text-slate-400">Conf: {Math.round(aiConfidence)}%</span>
          </div>

          {dashboardMode === 'government' && (
            <div className="hidden xl:flex items-center gap-2 bg-high/10 px-2 py-1 rounded-lg border border-high/20">
              <ShieldCheck className="w-3.5 h-3.5 text-high" />
              <span className="text-[9px] font-bold text-high uppercase tracking-tighter">{currentRole.slice(0, 5)}...</span>
            </div>
          )}

          <Button 
            variant={crisisModeActive ? 'danger' : 'ghost'} 
            size="sm"
            onClick={() => setCrisisModalOpen(true)}
            className={`h-9 !px-3 border-white/10 ${
              crisisModeActive 
                ? 'animate-pulse text-white' 
                : (dashboardMode === 'government' ? 'text-slate-300 hover:bg-white/10' : 'text-navy hover:bg-navy/5')
            }`}
          >
            <AlertTriangle className="w-4 h-4" />
          </Button>
        </div>
      </nav>
    </div>
  );
};

const Globe = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2 2 2 0 012 2v.657M13.5 20.25V18.12a1 1 0 01.3-.7l2.25-2.25a1 1 0 00.31-.72v-2.25a1 1 0 011-1H21" />
    <circle cx="12" cy="12" r="9" strokeWidth={2} />
  </svg>
);

export default Navbar;
