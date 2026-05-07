'use client';

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useDashboardStore } from '@/lib/store';
import { MOCK_THREATS } from '@/lib/mockData';
import Card from '../ui/Card';
import { motion } from 'framer-motion';

const ThreatDetection: React.FC = () => {
  const { aiConfidence } = useDashboardStore();

  return (
    <div className="col-span-12 lg:col-span-6">
      <Card title="THREAT VECTOR CATEGORIZATION" aria-label="Threat Classification Bar Chart">
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={MOCK_THREATS} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
              <XAxis 
                dataKey="category" 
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
                cursor={{ fill: 'var(--color-bg-card)' }}
                contentStyle={{ 
                  backgroundColor: 'var(--color-navy)', 
                  border: 'none', 
                  borderRadius: '8px',
                  color: '#FFF',
                  fontSize: '12px'
                }}
              />
              <Bar dataKey="count" radius={[4, 4, 0, 0]} barSize={40} isAnimationActive={true}>
                {MOCK_THREATS.map((entry: any, index: number) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.count > 30 ? 'var(--color-high)' : 'var(--color-accent)'} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <span className="text-[10px] font-bold text-text-muted uppercase block mb-1">AI Confidence</span>
            <div className="flex items-end gap-2">
              <motion.span 
                key={Math.round(aiConfidence)}
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 1 }}
                className="text-2xl font-display font-bold text-navy"
              >
                {Math.round(aiConfidence)}%
              </motion.span>
              <span className="text-[10px] text-low font-bold mb-1">STABLE</span>
            </div>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <span className="text-[10px] font-bold text-text-muted uppercase block mb-1">Primary Vector</span>
            <div className="flex items-end gap-2">
              <span className="text-sm font-bold text-navy uppercase">Social Engineering</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ThreatDetection;
