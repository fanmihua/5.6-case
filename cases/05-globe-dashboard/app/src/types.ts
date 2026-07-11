export type RiskLevel = "low" | "medium" | "high" | "critical";
export type EventCategory = "vulnerability" | "malware" | "intrusion";

export type DailyTrend = {
  date: string;
  attacks: number;
  risks: number;
  viruses: number;
  trojans: number;
  criticalVulnerabilities: number;
  suspiciousVulnerabilities: number;
};

export type SecurityRegion = {
  id: string;
  name: string;
  code: string;
  latitude: number;
  longitude: number;
  endpoints: number;
  vulnerabilities: number;
  blockedAttacks: number;
  riskLevel: RiskLevel;
  updatedAt: string;
  trend: DailyTrend[];
};

export type AttackRoute = {
  id: string;
  sourceRegionId: string;
  targetRegionId: string;
  eventCount: number;
  riskLevel: RiskLevel;
};

export type SecurityEvent = {
  id: string;
  title: string;
  regionId: string;
  endpointName: string;
  riskLevel: RiskLevel;
  category: EventCategory;
  occurredAt: string;
};

export type EndpointRisk = {
  id: string;
  name: string;
  regionId: string;
  score: number;
  riskLevel: RiskLevel;
};

export type RiskFilter = "all" | RiskLevel;
export type CategoryFilter = "all" | EventCategory;
