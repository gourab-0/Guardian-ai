'use client';

import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  ReferenceLine
} from 'recharts';
import { useDashboardStore } from '@/lib/store';
import { MOCK_FORECAST_DATA } from '@/lib/mockData';
import Card from '../ui/Card';
import { motion } from 'framer-motion';

const ForecastPanel: React.FC = () => {
  const { aiConfidence } = useDashboardStore();

  return (
    <div className="col-span-12">
      <Card title="TEMPORAL THREAT PROJECTION" headerAction={
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Model Confidence:</span>
            <motion.span 
              key={Math.round(aiConfidence)}
              initial={{ opacity: 0.5 }}
              animate={{ opacity: 1 }}
              className="text-xs font-mono font-bold text-accent"
            >
              {Math.round(aiConfidence)}%
            </motion.span>
          </div>
          <div className="px-2 py-1 bg-low/10 text-low text-[9px] font-bold rounded uppercase">Low Variance</div>
        </div>
      } aria-label="Threat Forecast Area Chart">
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={MOCK_FORECAST_DATA} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-accent)" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="var(--color-accent)" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorUpper" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-high)" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="var(--color-high)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
              <XAxis 
                dataKey="time" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fill: 'var(--color-text-muted)' }}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fill: 'var(--color-text-muted)' }} 
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--color-navy)', 
                  border: 'none', 
                  borderRadius: '8px',
                  color: '#FFF',
                  fontSize: '12px'
                }}
              />
              <ReferenceLine x="20:00" stroke="var(--color-text-muted)" strokeDasharray="3 3" label={{ value: 'CURRENT TIME', position: 'top', fill: 'var(--color-text-muted)', fontSize: 10, fontWeight: 'bold' }} />
              
              <Area 
                type="monotone" 
                dataKey="upper" 
                stroke="var(--color-high)" 
                strokeWidth={1}
                strokeDasharray="5 5"
                fillOpacity={1} 
                fill="url(#colorUpper)" 
                animationDuration={1500}
                isAnimationActive={true}
              />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="var(--color-accent)" 
                strokeWidth={3} 
                fillOpacity={1} 
                fill="url(#colorForecast)" 
                animationDuration={1500}
                isAnimationActive={true}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-white border border-slate-100 rounded-xl shadow-sm">
            <h4 className="text-[10px] font-bold text-text-muted uppercase mb-3">Next 2-4 Hours</h4>
            <p className="text-sm font-bold text-navy mb-1">Infiltration Probability: 68%</p>
            <p className="text-[10px] text-text-muted leading-relaxed">AI projections indicate a likely attempt at database reconnaissance via SQL injection vectors.</p>
          </div>
          <div className="p-4 bg-white border border-slate-100 rounded-xl shadow-sm">
            <h4 className="text-[10px] font-bold text-text-muted uppercase mb-3">Peak Activity Window</h4>
            <p className="text-sm font-bold text-high mb-1">02:00 AM - 04:00 AM</p>
            <p className="text-[10px] text-text-muted leading-relaxed">Historical patterns suggest coordinated botnet activity spikes during this period in APAC regions.</p>
          </div>
          <div className="p-4 bg-white border border-slate-100 rounded-xl shadow-sm">
            <h4 className="text-[10px] font-bold text-text-muted uppercase mb-3">System Mitigation</h4>
            <p className="text-sm font-bold text-low mb-1">Auto-Scaling Enabled</p>
            <p className="text-[10px] text-text-muted leading-relaxed">Infrastructure will automatically redistribute load to mitigate potential DDoS impacts.</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ForecastPanel;
