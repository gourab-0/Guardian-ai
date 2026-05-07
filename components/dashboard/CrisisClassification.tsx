'use client';

import React from 'react';
import { MOCK_CRISIS } from '@/lib/mockData';
import { useDashboardStore } from '@/lib/store';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import { ShieldAlert, Zap } from 'lucide-react';

const CrisisClassification: React.FC = () => {
  const { aiConfidence } = useDashboardStore();

  return (
    <div className="col-span-12 lg:col-span-4">
      <Card title="Crisis Classification Engine">
        <div className="flex flex-col items-center text-center p-4">
          <div className="relative mb-6">
            <div className={`w-24 h-24 rounded-full border-8 flex items-center justify-center transition-all duration-500 ${
              MOCK_CRISIS.level === 'HIGH' ? 'border-high/20' : 
              MOCK_CRISIS.level === 'MEDIUM' ? 'border-medium/20' : 'border-low/20'
            }`}>
              <div className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg ${
                MOCK_CRISIS.level === 'HIGH' ? 'bg-high text-white' : 
                MOCK_CRISIS.level === 'MEDIUM' ? 'bg-medium text-white' : 'bg-low text-white'
              }`}>
                <ShieldAlert className="w-8 h-8" />
              </div>
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2">
              <Badge level={MOCK_CRISIS.level} className="text-xs px-3" />
            </div>
          </div>

          <div className="mb-6 w-full">
            <div className="flex justify-between items-end mb-1">
              <span className="text-[10px] font-bold text-text-muted uppercase">Confidence Score</span>
              <span className="text-sm font-mono font-bold text-navy">{Math.round(aiConfidence)}%</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-1000 ${
                  aiConfidence > 80 ? 'bg-accent' : 'bg-medium'
                }`} 
                style={{ width: `${aiConfidence}%` }} 
              />
            </div>
          </div>

          <p className="text-xs text-text-body font-medium leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100 mb-6 italic">
            "{MOCK_CRISIS.summary}"
          </p>

          <div className="w-full">
            <h4 className="text-[10px] font-bold text-text-muted uppercase mb-3 text-left">Affected Vectors</h4>
            <div className="flex flex-wrap gap-2">
              {MOCK_CRISIS.affectedPlatforms.map((platform, i) => (
                <div key={i} className="flex items-center gap-1.5 px-2 py-1 bg-white border border-slate-200 rounded text-[10px] font-bold text-text-body">
                  <Zap className="w-3 h-3 text-medium" />
                  {platform}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-100 w-full flex justify-between items-center text-[9px] font-bold text-slate-400">
            <span className="uppercase tracking-widest">Model: XGBoost / Transformer</span>
            <span className="flex items-center gap-1">
              <div className="w-1 h-1 rounded-full bg-low" />
              STABLE STREAM
            </span>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default CrisisClassification;
