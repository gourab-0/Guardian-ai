export type SeverityLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
export type ThreatCategory = 'Terrorism' | 'Financial Fraud' | 'Cyber Attack' | 'Misinformation' | 'Hate Speech' | 'Scam';
export type ActionType = 'Block' | 'Escalate' | 'Monitor' | 'Alert' | 'Freeze' | 'Geo-fence';
export type UserRole = 'Analyst' | 'Officer' | 'Supervisor' | 'National Command';

export interface Incident {
  id: string;
  title: string;
  description: string;
  region: string;
  severity: SeverityLevel;
  aiScore: number;        // 0–100
  status: 'Active' | 'Investigating' | 'Resolved' | 'Escalated';
  timestamp: string;
  modelsTriggered: string[];
  threatType: ThreatCategory;
  caseId?: string;        // government mode only
  evidenceCount?: number; // government mode only
  legalStatus?: 'Open' | 'Under Review' | 'Court Ready';
}

export interface ThreatRegion {
  id: string;
  name: string;
  country: string;
  riskScore: number;  // 0–100
  threatCount: number;
  severity: SeverityLevel;
  lat: number;
  lng: number;
  threatTypes: ThreatCategory[];
}

export interface AnomalyDataPoint {
  time: string;
  value: number;
  isAnomaly: boolean;
}

export interface TimelineStep {
  step: string;
  model: string;
  details: string;
  confidence: number;
  timestamp: string;
  expanded?: boolean;
}

export interface PlaybookAction {
  id: string;
  action: ActionType;
  description: string;
  impact: 'Low' | 'Medium' | 'High';
  confidence: number;
  mode: 'Auto' | 'Manual';
  status: 'Pending' | 'Approved' | 'Rejected' | 'Executing';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  riskScore?: number;
  modelsUsed?: string[];
  recommendedAction?: string;
}

export interface Case {  // government only
  id: string;
  caseId: string;
  threatType: ThreatCategory;
  severity: SeverityLevel;
  evidenceCount: number;
  assignedOfficer: string;
  jurisdiction: string;
  legalStatus: string;
  aiScore: number;
  createdAt: string;
}
