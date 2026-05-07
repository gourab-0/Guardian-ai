'use client';

import React from 'react';
import { 
  ShieldAlert, 
  Zap, 
  CheckCircle2, 
  XCircle, 
  Loader2,
  Lock,
  ArrowRight
} from 'lucide-react';
import { useDashboardStore } from '@/lib/store';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { PlaybookAction } from '@/lib/types';

const ResponsePlaybook: React.FC = () => {
  const { playbookActions, setPlaybookActions, crisisModeActive } = useDashboardStore();

  const handleAction = (id: string, status: 'Approved' | 'Rejected') => {
    const updated: PlaybookAction[] = playbookActions.map(act => 
      act.id === id ? { ...act, status: (status === 'Approved' ? 'Executing' : 'Rejected') as any } : act
    );
    setPlaybookActions(updated);

    if (status === 'Approved') {
      setTimeout(() => {
        setPlaybookActions(
          useDashboardStore.getState().playbookActions.map(act => 
            act.id === id ? { ...act, status: 'Approved' as const } : act
          )
        );
      }, 2000);
    }
  };

  return (
    <div className="col-span-12 lg:col-span-8 animate-in fade-in slide-in-from-left-4 duration-700">
      <Card 
        title="AI-Recommended Response Playbooks"
        headerAction={
          <div className="flex items-center gap-2">
            <Badge level={crisisModeActive ? "CRITICAL" : "LOW"} />
            <span className="text-[10px] font-mono text-text-muted uppercase tracking-widest">v2.4 Engine Active</span>
          </div>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {playbookActions.map((action) => (
            <div key={action.id} className="p-5 bg-slate-50 border border-slate-100 rounded-2xl hover:border-accent/20 transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-2 rounded-lg bg-white border border-slate-200 text-slate-400 group-hover:text-accent transition-colors`}>
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-[9px] font-bold text-text-muted uppercase mb-1">Impact</span>
                  <Badge level={action.impact === 'High' ? 'HIGH' : action.impact === 'Medium' ? 'MEDIUM' : 'LOW'} className="text-[8px] py-0" />
                </div>
              </div>

              <h3 className="text-sm font-bold text-text-head mb-1 flex items-center gap-2">
                {action.action}
                {action.mode === 'Auto' && <Zap className="w-3 h-3 text-accent fill-current" />}
              </h3>
              <p className="text-xs text-text-body mb-6 leading-relaxed">
                {action.description}
              </p>

              <div className="flex items-center justify-between mb-6">
                <div className="flex flex-col">
                  <span className="text-[9px] font-bold text-text-muted uppercase mb-1">Confidence</span>
                  <span className="text-sm font-mono font-bold text-navy">{action.confidence}%</span>
                </div>
                <div className="w-px h-8 bg-slate-200" />
                <div className="flex flex-col items-end">
                  <span className="text-[9px] font-bold text-text-muted uppercase mb-1">Execution Mode</span>
                  <span className={`text-[10px] font-bold uppercase ${action.mode === 'Auto' ? 'text-accent' : 'text-medium'}`}>
                    {action.mode}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {action.status === 'Pending' ? (
                  <>
                    <Button 
                      variant="primary" 
                      size="sm" 
                      className="flex-1 text-[10px] py-2"
                      onClick={() => handleAction(action.id, 'Approved')}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Approve
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="flex-1 text-[10px] py-2 bg-white border-slate-200 text-text-muted hover:text-high hover:border-high/20"
                      onClick={() => handleAction(action.id, 'Rejected')}
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      Reject
                    </Button>
                  </>
                ) : action.status === 'Executing' ? (
                  <div className="w-full flex items-center justify-center py-2 bg-accent/5 rounded-lg text-accent text-[10px] font-bold gap-2">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    EXECUTING PROTOCOL...
                  </div>
                ) : action.status === 'Approved' ? (
                  <div className="w-full flex items-center justify-center py-2 bg-low/10 rounded-lg text-low text-[10px] font-bold gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    ACTION COMPLETED
                  </div>
                ) : (
                  <div className="w-full flex items-center justify-center py-2 bg-high/10 rounded-lg text-high text-[10px] font-bold gap-2">
                    <XCircle className="w-3.5 h-3.5" />
                    ACTION REJECTED
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between p-4 bg-navy rounded-xl border border-slate-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/10 rounded-lg">
              <Lock className="w-4 h-4 text-accent" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-tight">Manual Override Mode</h4>
              <p className="text-[10px] text-slate-400">Authority level: Supervisor (L3)</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="bg-white/10 border-none text-white text-[10px]">
            Configure Protocols
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default ResponsePlaybook;
