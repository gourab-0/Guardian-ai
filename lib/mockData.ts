import { 
  Incident, 
  ThreatRegion, 
  AnomalyDataPoint, 
  TimelineStep, 
  PlaybookAction, 
  ChatMessage, 
  Case,
  SeverityLevel
} from './types';

export const INITIAL_THREAT_INDEX = 78;

export const MOCK_KPI = {
  standard: {
    activeCases: 24,
    escalationRisk: 'High',
    escalationPct: 18,
    forecastIncidents: 3,
    affectedVector: 'Authentication Layer',
    avgResponseTime: '14 min',
    aiConfidence: 92,
  },
  government: {
    activeCases: 12,
    coordinatedCampaigns: 3,
    jurisdictionsImpacted: 5,
    evidenceSecured: 847,
    courtReady: 234,
    nationalThreatLevel: 'HIGH',
    aiConfidence: 94,
  }
};

export const MOCK_REGIONS: ThreatRegion[] = [
  { id: '1', name: 'South Asia', country: 'India', riskScore: 82, threatCount: 3, severity: 'HIGH', lat: 20.5, lng: 78.9, threatTypes: ['Cyber Attack', 'Terrorism'] },
  { id: '2', name: 'East Asia', country: 'China', riskScore: 67, threatCount: 2, severity: 'MEDIUM', lat: 35.8, lng: 104.1, threatTypes: ['Misinformation', 'Financial Fraud'] },
  { id: '3', name: 'Western Europe', country: 'Germany', riskScore: 45, threatCount: 1, severity: 'MEDIUM', lat: 51.1, lng: 10.4, threatTypes: ['Cyber Attack'] },
  { id: '4', name: 'North America', country: 'USA', riskScore: 38, threatCount: 2, severity: 'LOW', lat: 37.1, lng: -95.7, threatTypes: ['Financial Fraud', 'Scam'] },
  { id: '5', name: 'Middle East', country: 'Iran', riskScore: 71, threatCount: 2, severity: 'HIGH', lat: 32.4, lng: 53.6, threatTypes: ['Terrorism', 'Misinformation'] },
  { id: '6', name: 'Southeast Asia', country: 'Indonesia', riskScore: 55, threatCount: 1, severity: 'MEDIUM', lat: -0.7, lng: 113.9, threatTypes: ['Financial Fraud'] },
];

export const MOCK_ANOMALY_DATA: AnomalyDataPoint[] = [
  { time: '11:30', value: 22, isAnomaly: false },
  { time: '11:33', value: 25, isAnomaly: false },
  { time: '11:36', value: 28, isAnomaly: false },
  { time: '11:39', value: 24, isAnomaly: false },
  { time: '11:42', value: 30, isAnomaly: false },
  { time: '11:45', value: 68, isAnomaly: true },
  { time: '11:48', value: 45, isAnomaly: false },
  { time: '11:51', value: 35, isAnomaly: false },
  { time: '11:54', value: 29, isAnomaly: false },
  { time: '11:57', value: 32, isAnomaly: false },
  { time: '12:00', value: 31, isAnomaly: false },
  { time: '12:03', value: 89, isAnomaly: true },
  { time: '12:06', value: 61, isAnomaly: false },
  { time: '12:09', value: 44, isAnomaly: false },
  { time: '12:12', value: 38, isAnomaly: false },
  { time: '12:15', value: 33, isAnomaly: false },
  { time: '12:18', value: 27, isAnomaly: false },
  { time: '12:21', value: 72, isAnomaly: true },
  { time: '12:24', value: 48, isAnomaly: false },
  { time: '12:27', value: 36, isAnomaly: false },
];

export const MOCK_FORECAST_DATA = [
  { time: '12:00', actual: 31, predicted: null, upper: null, lower: null },
  { time: '12:15', actual: 38, predicted: null, upper: null, lower: null },
  { time: '12:30', actual: 44, predicted: 44, upper: 52, lower: 36 },
  { time: '12:45', actual: null, predicted: 51, upper: 61, lower: 41 },
  { time: '13:00', actual: null, predicted: 58, upper: 70, lower: 46 },
  { time: '13:15', actual: null, predicted: 64, upper: 78, lower: 50 },
  { time: '13:30', actual: null, predicted: 72, upper: 88, lower: 56 },
];

export const MOCK_THREATS = [
  { category: 'Cyber Attack', count: 34, confidence: 91, color: '#EF4444' },
  { category: 'Financial Fraud', count: 28, confidence: 87, color: '#F59E0B' },
  { category: 'Misinformation', count: 19, confidence: 83, color: '#8B5CF6' },
  { category: 'Terrorism', count: 12, confidence: 94, color: '#0B1F3A' },
  { category: 'Hate Speech', count: 9, confidence: 79, color: '#EC4899' },
  { category: 'Scam', count: 16, confidence: 85, color: '#06B6D4' },
];

export const MOCK_CRISIS = {
  level: 'MEDIUM' as SeverityLevel,
  confidence: 84,
  summary: 'Coordinated bot activity detected across 3 platforms. Anomaly Model reports +78 score spike.',
  affectedPlatforms: ['Twitter/X', 'Telegram', 'Dark Web'],
};

export const MOCK_TIMELINE: TimelineStep[] = [
  { step: 'Multi-Modal Fusion', model: 'Model 1', details: 'Unified embeddings created from 3 data sources', confidence: 95, timestamp: '12:01:05' },
  { step: 'Anomaly Detection', model: 'Model 3', details: 'Spike in login activity — score: 88', confidence: 88, timestamp: '12:02:10' },
  { step: 'Threat Detection', model: 'Model 2', details: 'Fraud + Cyber Attack signals detected', confidence: 91, timestamp: '12:03:00' },
  { step: 'Severity Classification', model: 'Model 4', details: 'Crisis level = MEDIUM', confidence: 84, timestamp: '12:03:45' },
  { step: 'Playbook Suggested', model: 'Model 6', details: 'Escalate to SOC recommended', confidence: 93, timestamp: '12:04:20' },
];

export const MOCK_INCIDENTS: Incident[] = [
  { id: 'INC-001', title: 'Bot Network Coordinated Login Surge', description: 'Mass bot-like login activity detected from Asia-Pacific IPs.', region: 'Asia', severity: 'HIGH', aiScore: 88, status: 'Active', timestamp: '12:02:10', modelsTriggered: ['Model 2', 'Model 3'], threatType: 'Cyber Attack', caseId: 'CASE-2024-001', evidenceCount: 47, legalStatus: 'Under Review' },
  { id: 'INC-002', title: 'Coordinated Misinformation Campaign', description: 'Viral false narrative spreading across 4 social platforms.', region: 'Europe', severity: 'MEDIUM', aiScore: 74, status: 'Investigating', timestamp: '11:55:00', modelsTriggered: ['Model 2'], threatType: 'Misinformation', caseId: 'CASE-2024-002', evidenceCount: 23, legalStatus: 'Open' },
  { id: 'INC-003', title: 'UPI Fraud Cluster Detected', description: 'Pattern of fraudulent UPI transactions targeting elderly users.', region: 'India', severity: 'HIGH', aiScore: 91, status: 'Escalated', timestamp: '11:44:30', modelsTriggered: ['Model 2', 'Model 5'], threatType: 'Financial Fraud', caseId: 'CASE-2024-003', evidenceCount: 89, legalStatus: 'Court Ready' },
  { id: 'INC-004', title: 'Terrorist Recruitment Content', description: 'Cross-platform recruitment messaging targeting youth.', region: 'Middle East', severity: 'CRITICAL', aiScore: 97, status: 'Active', timestamp: '11:30:15', modelsTriggered: ['Model 1', 'Model 2', 'Model 3'], threatType: 'Terrorism', caseId: 'CASE-2024-004', evidenceCount: 134, legalStatus: 'Court Ready' },
  { id: 'INC-005', title: 'Dark Web Data Breach Listing', description: 'Government credentials listed for sale on dark web marketplace.', region: 'Global', severity: 'HIGH', aiScore: 85, status: 'Investigating', timestamp: '10:58:00', modelsTriggered: ['Model 2', 'Model 6'], threatType: 'Cyber Attack', caseId: 'CASE-2024-005', evidenceCount: 31, legalStatus: 'Open' },
];

export const MOCK_PLAYBOOK: PlaybookAction[] = [
  { id: 'ACT-001', action: 'Block', description: 'Block suspicious IP cluster from Asia-Pacific range', impact: 'High', confidence: 92, mode: 'Manual', status: 'Pending' },
  { id: 'ACT-002', action: 'Escalate', description: 'Escalate INC-001 to SOC Tier 2 team', impact: 'Medium', confidence: 89, mode: 'Auto', status: 'Executing' },
  { id: 'ACT-003', action: 'Monitor', description: 'Increase monitoring frequency on Auth endpoints', impact: 'Low', confidence: 95, mode: 'Auto', status: 'Approved' },
  { id: 'ACT-004', action: 'Alert', description: 'Notify regional cyber intelligence unit', impact: 'High', confidence: 87, mode: 'Manual', status: 'Pending' },
];

export const MOCK_CHAT_HISTORY: ChatMessage[] = [
  {
    id: 'msg-1',
    role: 'assistant',
    content: 'Guardian AI Intelligence Copilot online. I have access to all active model outputs, anomaly logs, and forecast data. Ask me anything about current threats.',
    timestamp: '12:00:00',
  },
];

export const CANNED_RESPONSES: Record<string, ChatMessage> = {
  default: {
    id: '',
    role: 'assistant',
    content: `**High anomaly detected due to bot-like login spike in Asia-Pacific.**\n\n**Root Cause:** Coordinated bot network using rotating IPs.\n\n**Supporting Data:**\n- Model 3 detected +78 anomaly score\n- Model 2 identified coordinated account pattern\n- Model 5 predicts +22% incident increase in next 60 min\n\n**Risk Score: 82/100**\n\n**Recommended Actions:**\n→ Activate rate limiting on auth endpoints\n→ Flag and quarantine suspicious account cluster\n→ Alert SOC Tier 2`,
    timestamp: '',
    riskScore: 82,
    modelsUsed: ['Model 2', 'Model 3', 'Model 5'],
    recommendedAction: 'Activate rate limiting + Alert SOC',
  }
};

export const MOCK_CASES: Case[] = [
  { id: '1', caseId: 'CASE-2024-001', threatType: 'Cyber Attack', severity: 'HIGH', evidenceCount: 47, assignedOfficer: 'Insp. Sharma', jurisdiction: 'Maharashtra', legalStatus: 'Under Review', aiScore: 88, createdAt: '2024-12-01' },
  { id: '2', caseId: 'CASE-2024-002', threatType: 'Misinformation', severity: 'MEDIUM', evidenceCount: 23, assignedOfficer: 'Insp. Patel', jurisdiction: 'Delhi', legalStatus: 'Open', aiScore: 74, createdAt: '2024-12-02' },
  { id: '3', caseId: 'CASE-2024-003', threatType: 'Financial Fraud', severity: 'HIGH', evidenceCount: 89, assignedOfficer: 'DSP Reddy', jurisdiction: 'Telangana', legalStatus: 'Court Ready', aiScore: 91, createdAt: '2024-12-03' },
  { id: '4', caseId: 'CASE-2024-004', threatType: 'Terrorism', severity: 'CRITICAL', evidenceCount: 134, assignedOfficer: 'DCP Mehta', jurisdiction: 'Central', legalStatus: 'Court Ready', aiScore: 97, createdAt: '2024-12-04' },
];

export const MOCK_AUDIT_LOG = [
  { id: 'AUD-001', action: 'Playbook Executed', user: 'Insp. Sharma', role: 'Officer', timestamp: '12:04:22', details: 'Approved Block action for INC-001', jurisdiction: 'Maharashtra' },
  { id: 'AUD-002', action: 'Case Created', user: 'System (AI)', role: 'System', timestamp: '12:02:15', details: 'Auto-created CASE-2024-001 from INC-001', jurisdiction: 'Maharashtra' },
  { id: 'AUD-003', action: 'Evidence Locked', user: 'DSP Reddy', role: 'Supervisor', timestamp: '11:58:00', details: 'Evidence locked for court submission CASE-2024-003', jurisdiction: 'Telangana' },
];
