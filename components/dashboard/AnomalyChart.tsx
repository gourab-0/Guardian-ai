'use client';

import React from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  ReferenceLine,
  Dot
} from 'recharts';
import { useDashboardStore } from '@/lib/store';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import { motion } from 'framer-motion';

const CustomDot = (props: any) => {
  const { cx, cy, payload } = props;
  if (payload.isAnomaly) {
    return (
      <motion.circle 
        initial={{ r: 0 }}
        animate={{ r: 6 }}
        cx={cx} cy={cy} fill="var(--color-high)" stroke="#FFF" strokeWidth={2} 
        aria-label="Anomaly detected"
      />
    );
  }
  return <Dot {...props} />;
};

const AnomalyChart: React.FC = () => {
  const anomalyData = useDashboardStore((state) => state.anomalyData);
  const anomalyCount = anomalyData.filter(d => d.isAnomaly).length;

  return (
    <div className="col-span-12 lg:col-span-6">
      <Card 
        title="NEURAL ANOMALY DETECTION (NAD)" 
        headerAction={
          <div className="flex items-center gap-2">
            <Badge level={anomalyCount > 0 ? "HIGH" : "LOW"} className="animate-pulse" />
            <span className="text-[10px] font-mono text-text-muted">Model 3 · Isolation Forest</span>
          </div>
        }
        aria-label="Anomaly Intelligence Stream"
      >
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={anomalyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
              <XAxis 
                dataKey="time" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fill: 'var(--color-text-muted)' }}
                interval="preserveStartEnd"
              />
              <YAxis 
                domain={[0, 100]} 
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
                itemStyle={{ color: '#FFF' }}
              />
              <ReferenceLine y={35} stroke="var(--color-text-muted)" strokeDasharray="3 3" label={{ value: 'Baseline', position: 'right', fill: 'var(--color-text-muted)', fontSize: 10 }} />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="var(--color-accent)" 
                strokeWidth={3} 
                dot={<CustomDot />} 
                activeDot={{ r: 8 }}
                animationDuration={500}
                isAnimationActive={true}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex items-center justify-between text-[10px] text-text-muted">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-accent" />
              <span>Standard Activity</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-high" />
              <span>Anomaly Detected</span>
            </div>
          </div>
          <p>Real-time stream processing active</p>
        </div>
      </Card>
    </div>
  );
};

export default AnomalyChart;
