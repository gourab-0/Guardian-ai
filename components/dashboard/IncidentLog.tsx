'use client';

import React, { useState, memo } from 'react';
import { 
  Search, 
  Filter, 
  ChevronDown, 
  ChevronUp, 
  ExternalLink,
  ShieldAlert,
  Clock,
  MapPin
} from 'lucide-react';
import { useDashboardStore } from '@/lib/store';
import { MOCK_INCIDENTS } from '@/lib/mockData';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

const IncidentLog: React.FC = () => {
  const { dashboardMode, setSelectedIncidentId } = useDashboardStore();
  const [filter, setFilter] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredIncidents = MOCK_INCIDENTS.filter(inc => 
    inc.title.toLowerCase().includes(filter.toLowerCase()) ||
    inc.region.toLowerCase().includes(filter.toLowerCase()) ||
    inc.threatType.toLowerCase().includes(filter.toLowerCase())
  );

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
    setSelectedIncidentId(id);
  };

  return (
    <div className="col-span-12">
      <Card 
        title="Live Incident Intelligence Log" 
        headerAction={
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search incidents..." 
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="pl-9 pr-4 py-1.5 bg-slate-100 border-none rounded-md text-xs focus:ring-2 focus:ring-accent/20 w-48 transition-all"
              />
            </div>
            <Button variant="ghost" size="sm" className="bg-slate-100 border-none">
              <Filter className="w-3.5 h-3.5 mr-2" />
              Filter
            </Button>
          </div>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-bold text-text-muted uppercase tracking-wider border-b border-border-color">
                <th className="px-4 py-3">Severity</th>
                <th className="px-4 py-3">Incident Details</th>
                <th className="px-4 py-3">Region</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">AI Confidence</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredIncidents.map((inc) => (
                <React.Fragment key={inc.id}>
                  <tr 
                    className={`hover:bg-slate-50 transition-colors cursor-pointer ${expandedId === inc.id ? 'bg-slate-50/50' : ''}`}
                    onClick={() => toggleExpand(inc.id)}
                  >
                    <td className="px-4 py-4">
                      <Badge level={inc.severity} />
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-text-head">{inc.title}</span>
                        <span className="text-[10px] text-text-muted font-mono">{inc.timestamp}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1.5 text-xs text-text-body font-medium">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        {inc.region}
                      </div>
                    </td>
                    <td className="px-4 py-4 text-xs font-medium text-text-body">
                      {inc.threatType}
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-accent" 
                            style={{ width: `${inc.aiScore}%` }} 
                          />
                        </div>
                        <span className="text-[10px] font-bold font-mono">{inc.aiScore}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1.5">
                        <div className={`w-1.5 h-1.5 rounded-full ${
                          inc.status === 'Active' ? 'bg-high animate-pulse' : 
                          inc.status === 'Investigating' ? 'bg-medium' : 'bg-low'
                        }`} />
                        <span className="text-[10px] font-bold uppercase">{inc.status}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-right">
                      {expandedId === inc.id ? <ChevronUp className="w-4 h-4 ml-auto text-slate-400" /> : <ChevronDown className="w-4 h-4 ml-auto text-slate-400" />}
                    </td>
                  </tr>
                  
                  {/* Expanded Row */}
                  {expandedId === inc.id && (
                    <tr>
                      <td colSpan={7} className="px-8 py-6 bg-slate-50/50 border-y border-slate-100">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                          <div className="col-span-2">
                            <h4 className="text-[10px] font-bold text-text-muted uppercase mb-2">Description</h4>
                            <p className="text-sm text-text-body leading-relaxed">{inc.description}</p>
                            
                            <div className="mt-6 flex flex-wrap gap-2">
                              {inc.modelsTriggered.map((model, i) => (
                                <span key={i} className="px-2 py-1 bg-white border border-slate-200 rounded text-[9px] font-bold text-navy uppercase">
                                  {model}
                                </span>
                              ))}
                            </div>
                          </div>
                          
                          <div className="space-y-4">
                            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
                              <h4 className="text-[10px] font-bold text-text-muted uppercase mb-3">Government Record</h4>
                              {dashboardMode === 'government' ? (
                                <div className="space-y-2">
                                  <div className="flex justify-between text-xs">
                                    <span className="text-text-muted">Case ID:</span>
                                    <span className="font-mono font-bold text-navy">{inc.caseId}</span>
                                  </div>
                                  <div className="flex justify-between text-xs">
                                    <span className="text-text-muted">Evidence:</span>
                                    <span className="font-bold text-navy">{inc.evidenceCount} Files</span>
                                  </div>
                                  <div className="flex justify-between text-xs">
                                    <span className="text-text-muted">Status:</span>
                                    <span className="font-bold text-low uppercase">{inc.legalStatus}</span>
                                  </div>
                                </div>
                              ) : (
                                <div className="flex items-center gap-2 text-text-muted italic text-[10px]">
                                  <ShieldAlert className="w-3.5 h-3.5" />
                                  Classified. Supervisor access required.
                                </div>
                              )}
                            </div>
                            
                            <Button variant="primary" size="sm" className="w-full">
                              <ExternalLink className="w-3.5 h-3.5 mr-2" />
                              View Full Analysis
                            </Button>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default memo(IncidentLog);
