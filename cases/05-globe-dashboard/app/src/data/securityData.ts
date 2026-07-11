import type {
  AttackRoute,
  DailyTrend,
  EndpointRisk,
  EventCategory,
  RiskLevel,
  SecurityEvent,
  SecurityRegion,
} from "../types";

const dates = ["07.04", "07.05", "07.06", "07.07", "07.08", "07.09", "07.10"];

const makeTrend = (seed: number): DailyTrend[] =>
  dates.map((date, index) => {
    const wave = Math.sin((index + seed) * 1.18);
    return {
      date,
      attacks: Math.round(seed * 18 + 88 + index * 7 + wave * 24),
      risks: Math.round(seed * 8 + 44 + index * 4 + Math.cos(index + seed) * 13),
      viruses: Math.round(seed * 3 + 18 + (index % 3) * 8 + wave * 5),
      trojans: Math.round(seed * 2 + 14 + ((index + 1) % 4) * 6),
      criticalVulnerabilities: Math.round(seed * 2 + 12 + index * 2 + Math.abs(wave) * 7),
      suspiciousVulnerabilities: Math.round(seed * 3 + 22 + (6 - index) * 2 + Math.abs(Math.cos(index)) * 5),
    };
  });

export const securityRegions: SecurityRegion[] = [
  { id: "shanghai", name: "华东数据区", code: "CN-E", latitude: 31.23, longitude: 121.47, endpoints: 428, vulnerabilities: 1264, blockedAttacks: 984, riskLevel: "critical", updatedAt: "20:46:18", trend: makeTrend(10) },
  { id: "beijing", name: "华北枢纽", code: "CN-N", latitude: 39.9, longitude: 116.4, endpoints: 382, vulnerabilities: 946, blockedAttacks: 742, riskLevel: "high", updatedAt: "20:45:52", trend: makeTrend(8) },
  { id: "guangzhou", name: "华南业务区", code: "CN-S", latitude: 23.13, longitude: 113.26, endpoints: 334, vulnerabilities: 731, blockedAttacks: 628, riskLevel: "high", updatedAt: "20:45:38", trend: makeTrend(7) },
  { id: "chengdu", name: "西南研发区", code: "CN-W", latitude: 30.57, longitude: 104.07, endpoints: 268, vulnerabilities: 418, blockedAttacks: 356, riskLevel: "medium", updatedAt: "20:44:56", trend: makeTrend(5) },
  { id: "singapore", name: "新加坡边缘区", code: "SG", latitude: 1.35, longitude: 103.82, endpoints: 216, vulnerabilities: 347, blockedAttacks: 492, riskLevel: "high", updatedAt: "20:45:05", trend: makeTrend(6) },
  { id: "tokyo", name: "东京接入区", code: "JP", latitude: 35.68, longitude: 139.69, endpoints: 188, vulnerabilities: 284, blockedAttacks: 311, riskLevel: "medium", updatedAt: "20:43:47", trend: makeTrend(4) },
  { id: "frankfurt", name: "法兰克福节点", code: "DE", latitude: 50.11, longitude: 8.68, endpoints: 174, vulnerabilities: 392, blockedAttacks: 405, riskLevel: "high", updatedAt: "20:42:26", trend: makeTrend(6) },
  { id: "london", name: "伦敦接入区", code: "UK", latitude: 51.51, longitude: -0.13, endpoints: 142, vulnerabilities: 215, blockedAttacks: 263, riskLevel: "medium", updatedAt: "20:41:12", trend: makeTrend(3) },
  { id: "virginia", name: "弗吉尼亚节点", code: "US-E", latitude: 37.43, longitude: -78.66, endpoints: 197, vulnerabilities: 509, blockedAttacks: 612, riskLevel: "critical", updatedAt: "20:45:29", trend: makeTrend(9) },
  { id: "saopaulo", name: "圣保罗边缘区", code: "BR", latitude: -23.55, longitude: -46.63, endpoints: 96, vulnerabilities: 138, blockedAttacks: 117, riskLevel: "low", updatedAt: "20:39:44", trend: makeTrend(2) },
];

export const attackRoutes: AttackRoute[] = [
  { id: "r1", sourceRegionId: "virginia", targetRegionId: "shanghai", eventCount: 216, riskLevel: "critical" },
  { id: "r2", sourceRegionId: "frankfurt", targetRegionId: "beijing", eventCount: 128, riskLevel: "high" },
  { id: "r3", sourceRegionId: "london", targetRegionId: "shanghai", eventCount: 96, riskLevel: "medium" },
  { id: "r4", sourceRegionId: "singapore", targetRegionId: "guangzhou", eventCount: 142, riskLevel: "high" },
  { id: "r5", sourceRegionId: "tokyo", targetRegionId: "shanghai", eventCount: 118, riskLevel: "medium" },
  { id: "r6", sourceRegionId: "saopaulo", targetRegionId: "shanghai", eventCount: 42, riskLevel: "low" },
  { id: "r7", sourceRegionId: "chengdu", targetRegionId: "beijing", eventCount: 74, riskLevel: "medium" },
  { id: "r8", sourceRegionId: "beijing", targetRegionId: "guangzhou", eventCount: 93, riskLevel: "high" },
];

const eventSeeds: Array<[string, string, EventCategory, RiskLevel, string]> = [
  ["shanghai", "EDR-SH-042", "intrusion", "critical", "横向移动行为已拦截"],
  ["shanghai", "DB-SH-018", "vulnerability", "high", "关键数据库存在高危组件漏洞"],
  ["shanghai", "WEB-SH-109", "malware", "critical", "勒索软件投递链被阻断"],
  ["beijing", "OPS-BJ-024", "intrusion", "high", "异常权限提升行为已隔离"],
  ["beijing", "API-BJ-207", "vulnerability", "medium", "API 网关依赖需要升级"],
  ["guangzhou", "POS-GZ-088", "malware", "high", "木马回连域名命中阻断策略"],
  ["guangzhou", "WEB-GZ-031", "intrusion", "critical", "暴力破解触发零信任封禁"],
  ["chengdu", "DEV-CD-061", "vulnerability", "medium", "研发终端暴露过期运行时"],
  ["singapore", "EDGE-SG-018", "intrusion", "high", "边缘节点扫描流量异常升高"],
  ["singapore", "APP-SG-029", "malware", "medium", "可疑脚本已进入沙箱分析"],
  ["tokyo", "EDGE-TY-011", "vulnerability", "medium", "访问代理发现弱加密套件"],
  ["frankfurt", "VPN-DE-032", "intrusion", "high", "异地凭证登录已二次校验"],
  ["london", "MAIL-UK-014", "malware", "medium", "钓鱼附件已清除"],
  ["virginia", "CLOUD-US-118", "intrusion", "critical", "云控制台令牌滥用已阻断"],
  ["virginia", "NODE-US-076", "malware", "high", "容器镜像检出恶意载荷"],
  ["saopaulo", "EDGE-BR-006", "vulnerability", "low", "边缘代理补丁进入维护窗口"],
];

export const securityEvents: SecurityEvent[] = eventSeeds.map((event, index) => ({
  id: `event-${index + 1}`,
  regionId: event[0],
  endpointName: event[1],
  category: event[2],
  riskLevel: event[3],
  title: event[4],
  occurredAt: `2026-07-10 ${String(20 - Math.floor(index / 5)).padStart(2, "0")}:${String(46 - (index * 3) % 40).padStart(2, "0")}:${String(18 + index).padStart(2, "0")}`,
}));

const endpoints: Array<[string, string, number, RiskLevel]> = [
  ["shanghai", "EDR-SH-042", 98, "critical"], ["virginia", "CLOUD-US-118", 96, "critical"],
  ["shanghai", "WEB-SH-109", 94, "critical"], ["guangzhou", "WEB-GZ-031", 91, "critical"],
  ["beijing", "OPS-BJ-024", 88, "high"], ["frankfurt", "VPN-DE-032", 84, "high"],
  ["singapore", "EDGE-SG-018", 82, "high"], ["virginia", "NODE-US-076", 79, "high"],
  ["guangzhou", "POS-GZ-088", 76, "high"], ["shanghai", "DB-SH-018", 74, "high"],
  ["chengdu", "DEV-CD-061", 68, "medium"], ["tokyo", "EDGE-TY-011", 64, "medium"],
  ["london", "MAIL-UK-014", 58, "medium"], ["beijing", "API-BJ-207", 55, "medium"],
  ["saopaulo", "EDGE-BR-006", 31, "low"],
];

export const endpointRisks: EndpointRisk[] = endpoints.map((endpoint, index) => ({
  id: `endpoint-${index + 1}`,
  regionId: endpoint[0],
  name: endpoint[1],
  score: endpoint[2],
  riskLevel: endpoint[3],
}));

export const riskLabels: Record<RiskLevel, string> = {
  low: "低风险",
  medium: "中风险",
  high: "高风险",
  critical: "严重",
};

export const categoryLabels: Record<EventCategory, string> = {
  vulnerability: "漏洞",
  malware: "恶意代码",
  intrusion: "入侵",
};
