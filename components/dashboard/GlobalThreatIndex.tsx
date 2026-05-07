'use client';

import React from 'react';
import { AreaChart, Area, ResponsiveContainer, YAxis } from 'recharts';
import { ShieldAlert, TrendingUp, AlertTriangle } from 'lucide-react';
import { useDashboardStore } from '@/lib/store';
import Card from '../ui/Card';
import { motion } from 'framer-motion';

const GlobalThreatIndex: React.FC = () => {
  const { threatIndex, anomalyData } = useDashboardStore();

  return (
    <div className="col-span-12 lg:col-span-12">
      <Card 
        className="bg-navy border-slate-700 shadow-xl overflow-hidden relative"
        aria-label="Global Threat Index Overview"
      >
        {/* Background Accent */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -mr-20 -mt-20" />
        
        <div className="flex flex-col lg:flex-row items-center gap-8 relative z-10">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-accent/10 rounded-lg">
                <ShieldAlert className="w-6 h-6 text-accent" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-display font-bold text-white tracking-tight">SYSTEMIC RISK COEFFICIENT (SRC)</h2>
            </div>
            
            <div className="flex items-baseline gap-4 mb-2">
              <motion.span 
                key={Math.round(threatIndex)}
                initial={{ opacity: 0.5, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-6xl font-display font-bold text-white tracking-tighter"
              >
                {Math.round(threatIndex)}
              </motion.span>
              <div className="flex items-center gap-1 text-high bg-high/10 px-2 py-1 rounded-full border border-high/20">
                <TrendingUp className="w-4 h-4" />
                <span className="text-xs font-bold font-mono">+12.4%</span>
              </div>
            </div>
            
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              Real-time analysis of cross-platform signals, coordinated bot activity, and systemic anomalies. Current level suggests <span className="text-high font-bold underline decoration-high/30 underline-offset-4">ELEVATED VIGILANCE</span>.
            </p>
          </div>

          <div className="w-full lg:w-1/2 h-32 lg:h-40" aria-label="Threat Index Timeline Chart">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={anomalyData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-accent)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--color-accent)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <YAxis hide domain={['dataMin - 10', 'dataMax + 10']} />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="var(--color-accent)" 
                  strokeWidth={3} 
                  fillOpacity={1} 
                  fill="url(#colorValue)" 
                  animationDuration={1000}
                  isAnimationActive={true}
                />
              </AreaChart>
            </ResponsiveContainer>
            <div className="flex justify-between mt-2 px-2">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Historical Baseline</span>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <span className="text-[10px] font-bold text-accent uppercase">Live Feed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default GlobalThreatIndex;
