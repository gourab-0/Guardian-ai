'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { useDashboardStore } from '@/lib/store';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import GlobalThreatIndex from '@/components/dashboard/GlobalThreatIndex';
import KPIStrip from '@/components/dashboard/KPIStrip';
import AIDecisionTimeline from '@/components/dashboard/AIDecisionTimeline';
import IncidentLog from '@/components/dashboard/IncidentLog';
import ResponsePlaybook from '@/components/dashboard/ResponsePlaybook';
import AIInvestigationCopilot from '@/components/dashboard/AIInvestigationCopilot';
import CrisisModal from '@/components/dashboard/CrisisModal';
import CrisisClassification from '@/components/dashboard/CrisisClassification';
import CaseManagement from '@/components/government/CaseManagement';
import EvidencePanel from '@/components/government/EvidencePanel';
import AuditLog from '@/components/government/AuditLog';
import RoleAccessBar from '@/components/government/RoleAccessBar';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, ShieldAlert } from 'lucide-react';
import Badge from '@/components/ui/Badge';

// Lazy-loaded heavy components
const ThreatMap = dynamic(() => import('@/components/dashboard/ThreatMap'), { 
  ssr: false,
  loading: () => <div className="col-span-12 lg:col-span-8 h-[400px] bg-slate-100 animate-pulse rounded-2xl" />
});

const AnomalyChart = dynamic(() => import('@/components/dashboard/AnomalyChart'), { 
  ssr: false,
  loading: () => <div className="col-span-12 lg:col-span-6 h-[300px] bg-slate-100 animate-pulse rounded-2xl" />
});

const ThreatDetection = dynamic(() => import('@/components/dashboard/ThreatDetection'), { 
  ssr: false,
  loading: () => <div className="col-span-12 lg:col-span-6 h-[300px] bg-slate-100 animate-pulse rounded-2xl" />
});

const ForecastPanel = dynamic(() => import('@/components/dashboard/ForecastPanel'), { 
  ssr: false,
  loading: () => <div className="col-span-12 h-[500px] bg-slate-100 animate-pulse rounded-2xl" />
});

export default function Dashboard() {
  const activeTab = useDashboardStore((state) => state.activeTab);
  const dashboardMode = useDashboardStore((state) => state.dashboardMode);
  const crisisModeActive = useDashboardStore((state) => state.crisisModeActive);

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <>
            <GlobalThreatIndex />
            <KPIStrip />
            <ThreatMap />
            <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
              <CrisisClassification />
              <div className="p-4 bg-navy text-white rounded-xl shadow-lg border border-slate-700">
                <div className="flex items-center gap-2 mb-2">
                  <ShieldAlert className="w-4 h-4 text-accent" />
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Focus</span>
                </div>
                <h3 className="text-sm font-bold mb-1">Region: South Asia (India)</h3>
                <p className="text-[10px] text-slate-400 leading-relaxed">
                  Multiple signals detected matching known "Red October" botnet patterns. Anomaly intelligence suggests escalation within 45 mins.
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <div className="px-2 py-0.5 bg-high/20 border border-high/40 rounded text-[8px] font-bold text-high">CRITICAL VECTOR</div>
                  <div className="px-2 py-0.5 bg-accent/20 border border-accent/40 rounded text-[8px] font-bold text-accent">AUTH_BYPASS</div>
                </div>
              </div>
              <div className="flex-1 bg-white border border-border-color rounded-xl p-4 shadow-sm">
                <h4 className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-4">Quick Stats</h4>
                <div className="space-y-4">
                  {[
                    { label: 'Models Active', val: '12/12', color: 'text-low' },
                    { label: 'Signals/sec', val: '8.4k', color: 'text-navy' },
                    { label: 'Data Latency', val: '14ms', color: 'text-low' },
                    { label: 'Node Integrity', val: '99.9%', color: 'text-low' },
                  ].map((s, i) => (
                    <div key={i} className="flex justify-between items-center">
                      <span className="text-xs text-text-muted">{s.label}</span>
                      <span className={`text-xs font-mono font-bold ${s.color}`}>{s.val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <AnomalyChart />
            <ThreatDetection />
            <AIDecisionTimeline />
            <IncidentLog />
          </>
        );
      case 'threats':
        return (
          <>
            <ThreatMap />
            <ThreatDetection />
            <IncidentLog />
          </>
        );
      case 'incidents':
        return <IncidentLog />;
      case 'forecast':
        return <ForecastPanel />;
      case 'playbooks':
        return (
          <>
            <ResponsePlaybook />
            <AIInvestigationCopilot />
          </>
        );
      case 'copilot':
        return <AIInvestigationCopilot />;
      case 'cases':
        return <CaseManagement />;
      case 'evidence':
        return <EvidencePanel />;
      case 'audit':
        return <AuditLog />;
      default:
        return <GlobalThreatIndex />;
    }
  };

  return (
    <main className="min-h-screen bg-bg-section">
      <Navbar />
      <Sidebar />

      {/* Main Content Area */}
      <div className="pt-24 pb-12 px-6 min-h-screen transition-all duration-500">
        <AnimatePresence>
          {crisisModeActive && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-high text-white px-6 py-2 flex items-center justify-between fixed top-20 left-1/2 -translate-x-1/2 z-30 shadow-xl rounded-full max-w-2xl w-full border border-white/20 backdrop-blur-md"
            >
              <div className="flex items-center gap-3">
                <AlertCircle className="w-4 h-4 animate-bounce" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Crisis Command Active</span>
              </div>
              <div className="flex items-center gap-4 text-[9px] font-bold">
                <span>INCIDENTS: 14</span>
                <div className="w-px h-3 bg-white/30" />
                <span>AGENCY SYNC: ON</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="max-w-[1400px] mx-auto mt-4">
          {/* Header with Title */}
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-display font-bold text-text-head tracking-tight flex items-center gap-3">
                {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
                {dashboardMode === 'government' && <Badge level="CRITICAL" className="bg-high text-white border-none shadow-lg shadow-high/20" />}
              </h1>
              <p className="text-[10px] text-text-body mt-1 font-bold uppercase tracking-widest opacity-80">
                System Interface / <span className="text-accent">{activeTab}</span>
              </p>
            </div>
            
            <div className="flex items-center gap-3 bg-white p-1.5 rounded-2xl border border-border-color shadow-sm">
              <div className="flex items-center gap-2 px-3 py-1 bg-slate-50 rounded-xl border border-slate-100">
                <div className="w-1.5 h-1.5 rounded-full bg-low animate-pulse" />
                <span className="text-[10px] font-bold text-text-body uppercase">Nominal</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-[10px] font-bold text-text-muted uppercase">Latency</span>
                <span className="text-[10px] font-mono font-bold text-navy">12ms</span>
              </div>
            </div>
          </div>

          {/* Dynamic Grid Layout */}
          <div className="grid grid-cols-12 gap-6 pb-20">
            {renderTabContent()}
          </div>
        </div>
      </div>

      {dashboardMode === 'government' && <RoleAccessBar />}

      {/* Modals */}
      <CrisisModal />
    </main>
  );
}
