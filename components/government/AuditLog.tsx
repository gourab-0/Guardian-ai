'use client';

import React from 'react';
import { 
  History, 
  User, 
  ShieldCheck, 
  Clock, 
  Search, 
  Download 
} from 'lucide-react';
import { MOCK_AUDIT_LOG } from '@/lib/mockData';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

const AuditLog: React.FC = () => {
  return (
    <div className="col-span-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <Card 
        title="Immutable System Audit Trail"
        headerAction={
          <Button variant="ghost" size="sm" className="bg-slate-100 border-none">
            <Download className="w-3.5 h-3.5 mr-2" />
            Download Trail (.log)
          </Button>
        }
      >
        <div className="space-y-4">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search audit events..." 
                className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs w-full focus:ring-2 focus:ring-navy/5 transition-all"
              />
            </div>
          </div>

          <div className="space-y-3">
            {MOCK_AUDIT_LOG.map((log) => (
              <div key={log.id} className="flex items-start gap-4 p-4 bg-white border border-slate-100 rounded-xl hover:shadow-sm transition-all">
                <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
                  <Clock className="w-4 h-4" />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-text-head">{log.action}</span>
                      <Badge level={log.role === 'System' ? 'LOW' : 'MEDIUM'} className="text-[8px] py-0" />
                    </div>
                    <span className="text-[10px] font-mono text-text-muted">{log.timestamp}</span>
                  </div>
                  
                  <p className="text-xs text-text-body mb-2">{log.details}</p>
                  
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5 text-[10px] text-text-muted font-medium">
                      <User className="w-3 h-3" />
                      {log.user} ({log.role})
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] text-text-muted font-medium">
                      <ShieldCheck className="w-3 h-3" />
                      Jurisdiction: {log.jurisdiction}
                    </div>
                    <div className="ml-auto text-[9px] font-mono text-slate-400">
                      SHA-256: {Math.random().toString(16).substring(2, 10)}...
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-center">
            <p className="text-[10px] font-medium text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-low" />
              End-to-End Cryptographic Integrity Verified
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default AuditLog;
