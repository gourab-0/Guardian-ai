'use client';

import { create } from 'zustand';
import { 
  SeverityLevel, 
  ThreatCategory, 
  ActionType, 
  UserRole, 
  Incident, 
  AnomalyDataPoint, 
  PlaybookAction 
} from './types';
import { 
  MOCK_ANOMALY_DATA, 
  INITIAL_THREAT_INDEX, 
  MOCK_PLAYBOOK 
} from './mockData';

type ActiveTab = 'overview' | 'threats' | 'incidents' | 'forecast' | 'playbooks' | 'copilot' | 'cases' | 'evidence' | 'audit';

interface DashboardState {
  // Navigation & Mode
  dashboardMode: 'standard' | 'government';
  activeTab: ActiveTab;
  sidebarOpen: boolean;
  
  // Intelligence & Incident State
  selectedRegion: string | null;
  selectedIncidentId: string | null;
  crisisModalOpen: boolean;
  crisisModeActive: boolean;
  currentRole: UserRole;
  
  // Data
  playbookActions: PlaybookAction[];
  threatIndex: number;
  anomalyData: AnomalyDataPoint[];
  aiConfidence: number;
  lastUpdated: Date;
  selectedPlan: 'Individual' | 'Enterprise' | 'Government' | null;

  // Actions
  setDashboardMode: (mode: 'standard' | 'government') => void;
  setActiveTab: (tab: ActiveTab) => void;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  setSelectedRegion: (region: string | null) => void;
  setSelectedIncidentId: (id: string | null) => void;
  setCrisisModalOpen: (open: boolean) => void;
  setCrisisModeActive: (active: boolean) => void;
  setPlaybookActions: (actions: PlaybookAction[]) => void;
  setCurrentRole: (role: UserRole) => void;
  setSelectedPlan: (plan: 'Individual' | 'Enterprise' | 'Government' | null) => void;
  
  // Simulation Action
  tick: () => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  // Initial State
  dashboardMode: 'standard',
  activeTab: 'overview',
  sidebarOpen: false,
  selectedRegion: null,
  selectedIncidentId: null,
  crisisModalOpen: false,
  crisisModeActive: false,
  currentRole: 'Supervisor',
  playbookActions: MOCK_PLAYBOOK,
  threatIndex: INITIAL_THREAT_INDEX,
  anomalyData: MOCK_ANOMALY_DATA,
  aiConfidence: 92,
  lastUpdated: new Date(),
  selectedPlan: null,

  // Actions
  setDashboardMode: (mode) => set({ dashboardMode: mode }),
  setActiveTab: (tab) => set({ activeTab: tab }),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSelectedRegion: (region) => set({ selectedRegion: region }),
  setSelectedIncidentId: (id) => set({ selectedIncidentId: id }),
  setCrisisModalOpen: (open) => set({ crisisModalOpen: open }),
  setCrisisModeActive: (active) => set({ crisisModeActive: active }),
  setPlaybookActions: (actions) => set({ playbookActions: actions }),
  setCurrentRole: (role) => set({ currentRole: role }),
  setSelectedPlan: (plan) => set({ selectedPlan: plan }),

  tick: () => set((state) => {
    // Simulated fluctuations
    const newThreatIndex = Math.min(100, Math.max(0, state.threatIndex + (Math.random() - 0.5) * 4));
    
    const newPoint: AnomalyDataPoint = {
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      value: Math.floor(20 + Math.random() * 60),
      isAnomaly: Math.random() > 0.85,
    };
    
    const newAnomalyData = [...state.anomalyData.slice(1), newPoint];
    const newAiConfidence = Math.min(99, Math.max(75, state.aiConfidence + (Math.random() - 0.5) * 2));
    
    return {
      threatIndex: newThreatIndex,
      anomalyData: newAnomalyData,
      aiConfidence: newAiConfidence,
      lastUpdated: new Date(),
    };
  }),
}));
