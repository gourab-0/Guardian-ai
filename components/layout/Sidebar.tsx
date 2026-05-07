'use client';

import React from 'react';
import { 
  LayoutDashboard, 
  Target, 
  AlertCircle, 
  LineChart, 
  BookOpen, 
  MessageSquare,
  FileText,
  Lock,
  History,
  Settings,
  ChevronRight,
  Shield,
} from 'lucide-react';
import { useDashboardStore } from '@/lib/store';
import { motion, AnimatePresence } from 'framer-motion';

const Sidebar: React.FC = () => {
  const { dashboardMode, activeTab, setActiveTab, sidebarOpen, toggleSidebar } = useDashboardStore();

  const standardNav = [
    { id: 'overview', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'threats', icon: Target, label: 'Threat Intel' },
    { id: 'incidents', icon: AlertCircle, label: 'Incident Log' },
    { id: 'forecast', icon: LineChart, label: 'Forecasting' },
    { id: 'playbooks', icon: BookOpen, label: 'Response Play' },
    { id: 'copilot', icon: MessageSquare, label: 'AI Copilot' },
  ];

  const govNav = [
    { id: 'cases', icon: FileText, label: 'Case Management' },
    { id: 'evidence', icon: Lock, label: 'Evidence Locker' },
    { id: 'audit', icon: History, label: 'Audit Trail' },
  ];

  return (
    <AnimatePresence>
      {sidebarOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleSidebar}
            className="fixed inset-0 bg-navy/20 backdrop-blur-sm z-[60]"
          />

          {/* Floating Sidebar Content */}
          <motion.aside 
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className={`fixed left-4 top-20 bottom-4 w-72 rounded-3xl shadow-2xl border flex flex-col z-[70] overflow-hidden backdrop-blur-xl ${
              dashboardMode === 'government' 
                ? 'bg-[#081526]/80 border-white/10' 
                : 'bg-white/70 border-white/30 shadow-navy/5'
            }`}
          >
            {/* Header */}
            <div className={`p-6 flex items-center gap-3 ${
              dashboardMode === 'government' ? 'bg-high/20 text-white' : 'bg-navy/10 text-navy'
            }`}>
              <div className={`${dashboardMode === 'government' ? 'bg-high' : 'bg-accent'} p-1.5 rounded-xl shadow-lg`}>
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-display font-bold leading-none mb-1">COMMAND</h2>
                <p className={`text-[10px] font-bold uppercase tracking-widest ${
                  dashboardMode === 'government' ? 'text-white/60' : 'text-slate-500'
                }`}>Guardian AI System</p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto py-6 px-4 space-y-8">
              {/* Main Navigation */}
              <div>
                <h4 className={`text-[10px] font-bold uppercase tracking-widest mb-4 px-2 ${
                  dashboardMode === 'government' ? 'text-white/40' : 'text-slate-400'
                }`}>Core Operations</h4>
                <nav className="space-y-1">
                  {standardNav.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id as any);
                        toggleSidebar();
                      }}
                      className={`w-full flex items-center justify-between px-3 py-3 rounded-xl transition-all group ${
                        activeTab === item.id 
                          ? (dashboardMode === 'government' ? 'bg-white/10 text-white shadow-lg' : 'bg-navy text-white shadow-xl shadow-navy/10') 
                          : (dashboardMode === 'government' ? 'text-slate-400 hover:bg-white/5 hover:text-white' : 'text-slate-600 hover:bg-white hover:text-navy')
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <item.icon className={`w-4 h-4 ${
                          activeTab === item.id 
                            ? (dashboardMode === 'government' ? 'text-white' : 'text-accent') 
                            : 'text-slate-400 group-hover:text-current'
                        }`} />
                        <span className="text-sm font-bold">{item.label}</span>
                      </div>
                      {activeTab === item.id && <ChevronRight className="w-3 h-3 text-current opacity-50" />}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Government Section */}
              {dashboardMode === 'government' && (
                <div>
                  <h4 className="text-[10px] font-bold text-high uppercase tracking-widest mb-4 px-2">National Intelligence</h4>
                  <nav className="space-y-1">
                    {govNav.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveTab(item.id as any);
                          toggleSidebar();
                        }}
                        className={`w-full flex items-center justify-between px-3 py-3 rounded-xl transition-all group ${
                          activeTab === item.id 
                            ? 'bg-high text-white shadow-lg shadow-high/20' 
                            : 'text-slate-400 hover:bg-high/10 hover:text-high'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <item.icon className={`w-4 h-4 ${activeTab === item.id ? 'text-white' : 'text-slate-400 group-hover:text-high'}`} />
                          <span className="text-sm font-bold">{item.label}</span>
                        </div>
                        {activeTab === item.id && <ChevronRight className="w-3 h-3 text-white" />}
                      </button>
                    ))}
                  </nav>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className={`p-4 border-t ${
              dashboardMode === 'government' ? 'border-white/5 bg-white/5' : 'border-slate-100 bg-slate-50/50'
            }`}>
              <div className="flex items-center justify-between mb-4 px-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-low animate-pulse" />
                  <span className={`text-[10px] font-bold uppercase ${
                    dashboardMode === 'government' ? 'text-white/40' : 'text-slate-400'
                  }`}>Network Stable</span>
                </div>
                <Settings className="w-4 h-4 text-slate-400 cursor-pointer hover:text-navy transition-colors" />
              </div>
              <div className={`p-3 rounded-2xl border ${
                dashboardMode === 'government' ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-[9px] font-bold uppercase tracking-tighter ${
                    dashboardMode === 'government' ? 'text-white/40' : 'text-slate-400'
                  }`}>AI Node Health</span>
                  <span className="text-[9px] font-mono text-low font-bold">99.8%</span>
                </div>
                <div className={`w-full h-1 rounded-full overflow-hidden ${
                  dashboardMode === 'government' ? 'bg-white/10' : 'bg-slate-100'
                }`}>
                  <div className="w-[99.8%] h-full bg-low transition-all duration-1000" />
                </div>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default Sidebar;
