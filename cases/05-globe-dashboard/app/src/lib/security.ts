import type { CategoryFilter, DailyTrend, SecurityRegion } from "../types";

const categoryFactor = (category: CategoryFilter) => {
  if (category === "intrusion") return { attacks: 1.16, risks: 0.86, malware: 0.42, vulnerabilities: 0.5 };
  if (category === "malware") return { attacks: 0.58, risks: 0.78, malware: 1.2, vulnerabilities: 0.46 };
  if (category === "vulnerability") return { attacks: 0.44, risks: 0.92, malware: 0.38, vulnerabilities: 1.18 };
  return { attacks: 1, risks: 1, malware: 1, vulnerabilities: 1 };
};

export function aggregateTrends(regions: SecurityRegion[], category: CategoryFilter): DailyTrend[] {
  const factor = categoryFactor(category);
  const cadence = [0.92, 1.08, 0.98, 1.13, 0.94, 1.17, 1.02];
  if (!regions.length) return [];

  return regions[0].trend.map((sample, index) => {
    const combined = regions.reduce(
      (acc, region) => {
        const point = region.trend[index];
        acc.attacks += point.attacks;
        acc.risks += point.risks;
        acc.viruses += point.viruses;
        acc.trojans += point.trojans;
        acc.criticalVulnerabilities += point.criticalVulnerabilities;
        acc.suspiciousVulnerabilities += point.suspiciousVulnerabilities;
        return acc;
      },
      {
        date: sample.date,
        attacks: 0,
        risks: 0,
        viruses: 0,
        trojans: 0,
        criticalVulnerabilities: 0,
        suspiciousVulnerabilities: 0,
      },
    );
    return {
      ...combined,
      attacks: Math.round(combined.attacks * factor.attacks * cadence[index]),
      risks: Math.round(combined.risks * factor.risks * cadence[(index + 2) % cadence.length]),
      viruses: Math.round(combined.viruses * factor.malware * cadence[(index + 1) % cadence.length]),
      trojans: Math.round(combined.trojans * factor.malware * cadence[(index + 4) % cadence.length]),
      criticalVulnerabilities: Math.round(combined.criticalVulnerabilities * factor.vulnerabilities * cadence[(index + 3) % cadence.length]),
      suspiciousVulnerabilities: Math.round(combined.suspiciousVulnerabilities * factor.vulnerabilities * cadence[(index + 5) % cadence.length]),
    };
  });
}

export const formatCompact = (value: number) =>
  value >= 10_000 ? `${(value / 10_000).toFixed(1)}万` : value.toLocaleString("zh-CN");
