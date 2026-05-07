'use client';

import React from 'react';
import { 
  FileText, 
  Image as ImageIcon, 
  Database, 
  Activity, 
  ShieldCheck, 
  Lock,
  LockKeyhole
} from 'lucide-react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';

const EvidencePanel: React.FC = () => {
  const evidenceTypes = [
    { type: 'Text Documents', count: 47, icon: FileText, status: 'Court Ready' },
    { type: 'Multimedia Assets', count: 23, icon: ImageIcon, status: 'Pending' },
    { type: 'Metadata Logs', count: 31, icon: Database, status: 'Court Ready' },
    { type: 'Network Activity', count: 18, icon: Activity, status: 'Under Review' },
  ];

  return (
    <div className="col-span-12 lg:col-span-12 animate-in fade-in slide-in-from-right-4 duration-700">
      <Card title="Intelligence Evidence Locker">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {evidenceTypes.map((item, i) => (
            <div key={i} className="p-4 bg-slate-50 border border-slate-200 rounded-xl hover:bg-white hover:border-high/30 transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 rounded-lg bg-white border border-slate-200 text-slate-400 group-hover:text-high group-hover:border-high/20 transition-colors">
                  <item.icon className="w-5 h-5" />
                </div>
                <Badge level={item.status === 'Court Ready' ? 'LOW' : 'MEDIUM'} className="text-[9px]" />
              </div>
              <h4 className="text-sm font-bold text-text-head mb-1">{item.type}</h4>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-mono font-bold text-navy">{item.count}</span>
                <div className="flex items-center gap-1 text-[10px] font-bold text-low">
                  <ShieldCheck className="w-3 h-3" />
                  SECURE
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 p-6 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-center">
          <div className="p-4 bg-slate-100 rounded-full mb-4">
            <LockKeyhole className="w-8 h-8 text-slate-300" />
          </div>
          <h3 className="text-lg font-display font-bold text-text-head mb-2">Digital Chain of Custody</h3>
          <p className="text-xs text-text-muted max-w-md mb-6">
            All intelligence assets are cryptographically signed and hashed. The chain of custody is logged in the National Security Ledger (NSL).
          </p>
          <div className="flex gap-3">
            <button className="px-6 py-2 bg-navy text-white rounded-lg text-sm font-bold hover:bg-navy-hover transition-all">
              Initiate Legal Export
            </button>
            <button className="px-6 py-2 bg-white border border-border-color text-text-body rounded-lg text-sm font-bold hover:bg-slate-50 transition-all">
              Verify Evidence Integrity
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default EvidencePanel;
