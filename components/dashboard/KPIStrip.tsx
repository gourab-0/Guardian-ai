'use client';

import React from 'react';
import { TrendingUp, Clock, ShieldAlert, Activity, Users, FileCheck, Globe } from 'lucide-react';
import { useDashboardStore } from '@/lib/store';
import { MOCK_KPI } from '@/lib/mockData';
import Card from '../ui/Card';

const KPIStrip: React.FC = () => {
  const dashboardMode = useDashboardStore((state) => state.dashboardMode);
  
  const standardKpi = MOCK_KPI.standard;
  const govKpi = MOCK_KPI.government;

  const standardCards = [
    { 
      label: 'Escalation Probability', 
      value: standardKpi.escalationRisk, 
      trend: `↑${standardKpi.escalationPct}%`, 
      icon: TrendingUp, 
      color: 'text-high',
      caption: 'vs previous 60m'
    },
    { 
      label: 'Temporal Projection', 
      value: `+${standardKpi.forecastIncidents}`, 
      trend: 'Next 1h', 
      icon: Activity, 
      color: 'text-accent',
      caption: 'Predicted occurrences'
    },
    { 
      label: 'Primary Attack Vector', 
      value: standardKpi.affectedVector, 
      trend: 'CRITICAL', 
      icon: ShieldAlert, 
      color: 'text-medium',
      caption: 'Main vulnerability path'
    },
    { 
      label: 'Mean Response Latency', 
      value: standardKpi.avgResponseTime, 
      trend: '↓2m', 
      icon: Clock, 
      color: 'text-low',
      caption: 'Detection to mitigation'
    },
  ];

  const govCards = [
    { 
      label: 'Federal Investigations', 
      value: govKpi.activeCases, 
      trend: 'Priority', 
      icon: FileCheck, 
      color: 'text-high',
      caption: 'Open active cases'
    },
    { 
      label: 'Coherent Campaigns', 
      value: govKpi.coordinatedCampaigns, 
      trend: '3 Active', 
      icon: Activity, 
      color: 'text-accent',
      caption: 'Coordinated threats'
    },
    { 
      label: 'Geospatial Jurisdictions', 
      value: govKpi.jurisdictionsImpacted, 
      trend: 'National', 
      icon: Globe, 
      color: 'text-medium',
      caption: 'Affected domains'
    },
    { 
      label: 'Forensic Inventory', 
      value: govKpi.evidenceSecured, 
      trend: `${govKpi.courtReady} Ready`, 
      icon: Users, 
      color: 'text-low',
      caption: 'Court-ready assets'
    },
  ];

  const cards = dashboardMode === 'government' ? govCards : standardCards;

  return (
    <div className="col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, i) => (
        <Card key={i} className="group hover:border-accent/50 transition-colors">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-1">{card.label}</p>
              <h3 className="text-xl font-display font-bold text-text-head group-hover:text-navy transition-colors">{card.value}</h3>
            </div>
            <div className={`p-2 rounded-lg bg-slate-100 group-hover:bg-accent/10 transition-colors`}>
              <card.icon className={`w-5 h-5 ${card.color}`} />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
              card.color.replace('text-', 'bg-').replace('text-', 'text-')
            } bg-opacity-10`}>
              {card.trend}
            </span>
            <span className="text-[10px] text-text-muted">{card.caption}</span>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default KPIStrip;
