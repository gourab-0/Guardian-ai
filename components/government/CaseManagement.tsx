'use client';

import React from 'react';
import { 
  FileText, 
  ExternalLink, 
  ShieldCheck, 
  Download, 
  Users,
  Search,
  Filter
} from 'lucide-react';
import { MOCK_CASES } from '@/lib/mockData';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

const CaseManagement: React.FC = () => {
  return (
    <div className="col-span-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <Card 
        title="Intelligence Case Management"
        headerAction={
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search Cases..." 
                className="pl-9 pr-4 py-1.5 bg-slate-100 border-none rounded-md text-xs focus:ring-2 focus:ring-high/20 w-48 transition-all"
              />
            </div>
            <Button variant="ghost" size="sm" className="bg-slate-100 border-none text-high">
              <Download className="w-3.5 h-3.5 mr-2" />
              Export All
            </Button>
          </div>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-bold text-text-muted uppercase tracking-wider border-b border-border-color">
                <th className="px-4 py-3">Case ID</th>
                <th className="px-4 py-3">Threat Type</th>
                <th className="px-4 py-3">Severity</th>
                <th className="px-4 py-3">Evidence</th>
                <th className="px-4 py-3">Assigned Officer</th>
                <th className="px-4 py-3">Jurisdiction</th>
                <th className="px-4 py-3">Legal Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_CASES.map((item) => (
                <tr key={item.id} className="hover:bg-red-50/30 transition-colors">
                  <td className="px-4 py-4 text-xs font-mono font-bold text-navy">
                    {item.caseId}
                  </td>
                  <td className="px-4 py-4 text-sm font-semibold text-text-head">
                    {item.threatType}
                  </td>
                  <td className="px-4 py-4">
                    <Badge level={item.severity} />
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-1.5 text-xs text-text-body">
                      <FileText className="w-3.5 h-3.5 text-slate-400" />
                      {item.evidenceCount} Files
                    </div>
                  </td>
                  <td className="px-4 py-4 text-xs font-medium text-text-body">
                    {item.assignedOfficer}
                  </td>
                  <td className="px-4 py-4 text-xs text-text-muted">
                    {item.jurisdiction}
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-1.5">
                      <ShieldCheck className={`w-3.5 h-3.5 ${item.legalStatus === 'Court Ready' ? 'text-low' : 'text-medium'}`} />
                      <span className="text-[10px] font-bold uppercase">{item.legalStatus}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-1.5 hover:bg-white rounded border border-transparent hover:border-slate-200 transition-all text-slate-400 hover:text-navy">
                        <ExternalLink className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 hover:bg-white rounded border border-transparent hover:border-slate-200 transition-all text-slate-400 hover:text-high">
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default CaseManagement;
