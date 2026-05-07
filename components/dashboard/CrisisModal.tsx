'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldAlert, Zap, ShieldCheck } from 'lucide-react';
import { useDashboardStore } from '@/lib/store';
import Button from '../ui/Button';

const CrisisModal: React.FC = () => {
  const { 
    crisisModalOpen, 
    setCrisisModalOpen, 
    setCrisisModeActive, 
  } = useDashboardStore();

  const handleConfirm = () => {
    setCrisisModeActive(true);
    setCrisisModalOpen(false);
  };

  return (
    <AnimatePresence>
      {crisisModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCrisisModalOpen(false)}
            className="absolute inset-0 bg-navy/80 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-high/20"
          >
            {/* Header */}
            <div className="bg-high p-6 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 rounded-lg">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-display font-bold tracking-tight">CRISIS PROTOCOL ACTIVATION</h2>
                  <p className="text-xs text-white/70 font-bold uppercase tracking-widest">Priority Zero · High Severity</p>
                </div>
              </div>
              <button 
                onClick={() => setCrisisModalOpen(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-8">
              <div className="flex items-center gap-4 mb-8 p-4 bg-slate-50 rounded-xl border border-slate-100">
                <div className="flex-1">
                  <span className="text-[10px] font-bold text-text-muted uppercase block mb-1">AI Confidence</span>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-mono font-bold text-navy">94%</span>
                    <div className="px-2 py-0.5 bg-low/10 text-low text-[10px] font-bold rounded uppercase">Verified Signal</div>
                  </div>
                </div>
                <div className="w-px h-10 bg-slate-200" />
                <div className="flex-1">
                  <span className="text-[10px] font-bold text-text-muted uppercase block mb-1">Impact Forecast</span>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-mono font-bold text-high">+3</span>
                    <span className="text-[10px] font-bold text-high uppercase">Incidents / 60m</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <h3 className="text-xs font-bold text-text-head uppercase tracking-wider">Trigger Reasons:</h3>
                <ul className="space-y-3">
                  {[
                    "Coordinated bot activity detected in 3 global regions",
                    "Anomaly score spike > 85 on authentication endpoints",
                    "Cross-platform misinformation campaign matching known threat actor patterns",
                    "Evidence of data exfiltration attempt on Tier-1 systems"
                  ].map((reason, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-text-body">
                      <div className="mt-1 p-0.5 bg-high/10 rounded text-high">
                        <Zap className="w-3 h-3 fill-current" />
                      </div>
                      {reason}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3">
                <Button 
                  variant="danger" 
                  size="lg" 
                  className="w-full py-4 text-base shadow-xl shadow-high/20"
                  onClick={handleConfirm}
                >
                  <ShieldCheck className="w-5 h-5" />
                  CONFIRM CRISIS ACTIVATION
                </Button>
                <Button 
                  variant="ghost" 
                  size="md" 
                  className="w-full border-none text-text-muted hover:bg-slate-100"
                  onClick={() => setCrisisModalOpen(false)}
                >
                  Cancel Protocol Initiation
                </Button>
              </div>

              <p className="mt-6 text-center text-[10px] text-text-muted italic">
                Activation will trigger emergency response playbooks and notify national command centers.
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CrisisModal;
