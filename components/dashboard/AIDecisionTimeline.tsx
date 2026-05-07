'use client';

import React, { useState } from 'react';
import { 
  Activity, 
  Brain, 
  ShieldCheck, 
  Cpu, 
  ChevronRight, 
  ChevronDown,
  Clock,
  Sparkles
} from 'lucide-react';
import { MOCK_TIMELINE } from '@/lib/mockData';
import { TimelineStep } from '@/lib/types';
import Card from '../ui/Card';

const AIDecisionTimeline: React.FC = () => {
  const [steps, setSteps] = useState<TimelineStep[]>(MOCK_TIMELINE);

  const toggleExpand = (index: number) => {
    setSteps(steps.map((s, i) => i === index ? { ...s, expanded: !s.expanded } : s));
  };

  return (
    <div className="col-span-12 lg:col-span-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <Card title="Autonomous Decision Lifecycle" headerAction={
        <div className="flex items-center gap-2 px-2 py-1 bg-accent/10 border border-accent/20 rounded text-[9px] font-bold text-accent uppercase">
          <Sparkles className="w-3 h-3" />
          Explainable AI (XAI)
        </div>
      }>
        <div className="relative pl-6 space-y-0">
          {/* Vertical Line */}
          <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-slate-100" />

          {steps.map((item, i) => (
            <div key={i} className="relative pb-6 last:pb-0">
              {/* Dot */}
              <div className={`absolute left-[-23px] top-1.5 w-4 h-4 rounded-full border-4 border-white z-10 transition-colors ${
                i === 0 ? 'bg-accent' : 'bg-slate-300'
              }`} />

              <div 
                className={`group cursor-pointer p-4 rounded-xl transition-all border ${
                  item.expanded ? 'bg-slate-50 border-slate-200 shadow-sm' : 'border-transparent hover:bg-slate-50 hover:border-slate-100'
                }`}
                onClick={() => toggleExpand(i)}
              >
                <div className="flex items-start justify-between mb-1">
                  <div className="flex items-center gap-3">
                    <div className={`p-1.5 rounded-lg ${
                      i === 0 ? 'bg-accent/10 text-accent' : 'bg-slate-100 text-slate-400'
                    }`}>
                      {i === 0 ? <Brain className="w-4 h-4" /> : <Cpu className="w-4 h-4" />}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-text-head leading-none mb-1">{item.step}</h4>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-text-muted">{item.timestamp}</span>
                        <div className="w-1 h-1 rounded-full bg-slate-300" />
                        <span className="text-[10px] font-bold text-accent uppercase">{item.model}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex flex-col items-end">
                      <span className="text-[9px] font-bold text-text-muted uppercase mb-0.5">Confidence</span>
                      <span className="text-xs font-mono font-bold text-navy">{item.confidence}%</span>
                    </div>
                    {item.expanded ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-navy transition-colors" />}
                  </div>
                </div>

                {item.expanded && (
                  <div className="mt-4 pt-4 border-t border-slate-200 animate-in fade-in slide-in-from-top-2 duration-300">
                    <div className="bg-white p-3 rounded-lg border border-slate-100">
                      <div className="flex items-center gap-2 mb-2 text-[10px] font-bold text-text-muted uppercase">
                        <Clock className="w-3 h-3" />
                        Execution Logic & Rationale
                      </div>
                      <p className="text-xs text-text-body leading-relaxed">
                        {item.details}
                      </p>
                      
                      <div className="mt-4 flex items-center justify-between">
                        <div className="flex gap-2">
                          <div className="px-2 py-1 bg-low/10 text-low text-[9px] font-bold rounded uppercase">Verified Signal</div>
                          <div className="px-2 py-1 bg-slate-100 text-text-muted text-[9px] font-bold rounded uppercase tracking-tighter">Latency: 4.2ms</div>
                        </div>
                        <button className="text-[10px] font-bold text-accent hover:underline flex items-center gap-1">
                          View Weights
                          <ExternalLink className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

const ExternalLink = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
);

export default AIDecisionTimeline;
