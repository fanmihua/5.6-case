import { useEffect, useMemo, useState } from "react";
import {
  Pulse,
  ArrowCounterClockwise,
  BugBeetle,
  Clock,
  Crosshair,
  DesktopTower,
  Funnel,
  GlobeHemisphereEast,
  Broadcast,
  ShieldCheck,
  WarningDiamond,
} from "@phosphor-icons/react";
import { SecurityGlobe } from "./components/SecurityGlobe";
import { Panel } from "./components/Panel";
import { TrendChart } from "./components/TrendChart";
import {
  attackRoutes,
  categoryLabels,
  endpointRisks,
  riskLabels,
  securityEvents,
  securityRegions,
} from "./data/securityData";
import { useReducedMotion } from "./hooks/useReducedMotion";
import { aggregateTrends, formatCompact } from "./lib/security";
import type { CategoryFilter, RiskFilter } from "./types";

const levelOrder = { critical: 4, high: 3, medium: 2, low: 1 } as const;

export function App() {
  const reducedMotion = useReducedMotion();
  const [riskFilter, setRiskFilter] = useState<RiskFilter>("all");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [selectedRegionId, setSelectedRegionId] = useState<string | null>(null);
  const [clock, setClock] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setClock(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const activeRegions = useMemo(
    () =>
      securityRegions.filter((region) => {
        const matchesRisk = riskFilter === "all" || region.riskLevel === riskFilter;
        const matchesCategory =
          categoryFilter === "all" ||
          securityEvents.some((event) => event.regionId === region.id && event.category === categoryFilter);
        return matchesRisk && matchesCategory;
      }),
    [riskFilter, categoryFilter],
  );

  useEffect(() => {
    if (selectedRegionId && !activeRegions.some((region) => region.id === selectedRegionId)) {
      setSelectedRegionId(null);
    }
  }, [activeRegions, selectedRegionId]);

  const selectedRegion = securityRegions.find((region) => region.id === selectedRegionId) ?? null;
  const contextRegions = selectedRegion ? [selectedRegion] : activeRegions;
  const contextIds = useMemo(() => new Set(contextRegions.map((region) => region.id)), [contextRegions]);

  const filteredRoutes = useMemo(
    () =>
      attackRoutes.filter(
        (route) => contextIds.has(route.sourceRegionId) || contextIds.has(route.targetRegionId),
      ),
    [contextIds],
  );

  const events = useMemo(
    () =>
      securityEvents
        .filter((event) => contextIds.has(event.regionId))
        .filter((event) => categoryFilter === "all" || event.category === categoryFilter)
        .filter((event) => riskFilter === "all" || event.riskLevel === riskFilter)
        .sort((a, b) => b.occurredAt.localeCompare(a.occurredAt)),
    [categoryFilter, contextIds, riskFilter],
  );

  const rankedEndpoints = useMemo(
    () =>
      endpointRisks
        .filter((endpoint) => contextIds.has(endpoint.regionId))
        .filter((endpoint) => riskFilter === "all" || endpoint.riskLevel === riskFilter)
        .sort((a, b) => b.score - a.score)
        .slice(0, 10),
    [contextIds, riskFilter],
  );

  const trends = useMemo(
    () => aggregateTrends(contextRegions, categoryFilter),
    [categoryFilter, contextRegions],
  );

  const metrics = useMemo(
    () => ({
      endpoints: contextRegions.reduce((total, region) => total + region.endpoints, 0),
      vulnerabilities: contextRegions.reduce((total, region) => total + region.vulnerabilities, 0),
      attacks: contextRegions.reduce((total, region) => total + region.blockedAttacks, 0),
    }),
    [contextRegions],
  );

  const contextLabel = selectedRegion?.name ?? (activeRegions.length ? "全局态势" : "无匹配区域");
  const regionName = (id: string) => securityRegions.find((region) => region.id === id)?.name ?? id;

  return (
    <div className="dashboard-viewport">
      <div className="dashboard-shell" data-reduced-motion={reducedMotion ? "true" : "false"}>
        <header className="topbar">
          <div className="title-lockup">
            <ShieldCheck size={31} weight="duotone" aria-hidden="true" />
            <div>
              <p>ENTERPRISE SECURITY CLOUD</p>
              <h1>企业安全云态势分析</h1>
            </div>
          </div>

          <div className="topbar-actions">
            <div className="filter-group" aria-label="态势筛选">
              <Funnel size={15} aria-hidden="true" />
              <label>
                <span>风险等级</span>
                <select
                  value={riskFilter}
                  onChange={(event) => setRiskFilter(event.target.value as RiskFilter)}
                  data-testid="risk-filter"
                >
                  <option value="all">全部风险</option>
                  <option value="critical">严重</option>
                  <option value="high">高风险</option>
                  <option value="medium">中风险</option>
                  <option value="low">低风险</option>
                </select>
              </label>
              <label>
                <span>事件类型</span>
                <select
                  value={categoryFilter}
                  onChange={(event) => setCategoryFilter(event.target.value as CategoryFilter)}
                  data-testid="category-filter"
                >
                  <option value="all">全部事件</option>
                  <option value="intrusion">入侵</option>
                  <option value="malware">恶意代码</option>
                  <option value="vulnerability">漏洞</option>
                </select>
              </label>
            </div>
            <div className="service-status">
              <span className="status-dot" />
              <div><b>服务运行正常</b><small>核心引擎在线</small></div>
            </div>
            <div className="service-days">
              <Pulse size={22} weight="duotone" aria-hidden="true" />
              <span>累计安全运行 <strong>812</strong> 天</span>
            </div>
            <div className="live-time">
              <Clock size={15} aria-hidden="true" />
              {clock.toLocaleTimeString("zh-CN", { hour12: false })}
            </div>
          </div>
        </header>

        <main className="dashboard-main">
          <section className="globe-stage" aria-label="全球安全态势">
            <div className="metric-row">
              <article className="metric-item">
                <div className="metric-orb"><DesktopTower size={24} weight="duotone" aria-hidden="true" /></div>
                <div><span>纳管终端</span><strong>{formatCompact(metrics.endpoints)}<small>台</small></strong></div>
              </article>
              <article className="metric-item">
                <div className="metric-orb"><BugBeetle size={24} weight="duotone" aria-hidden="true" /></div>
                <div><span>发现漏洞</span><strong>{formatCompact(metrics.vulnerabilities)}<small>个</small></strong></div>
              </article>
              <article className="metric-item">
                <div className="metric-orb"><Crosshair size={24} weight="duotone" aria-hidden="true" /></div>
                <div><span>攻击拦截</span><strong>{formatCompact(metrics.attacks)}<small>次</small></strong></div>
              </article>
            </div>

            <div className="globe-heading">
              <div><GlobeHemisphereEast size={17} aria-hidden="true" /><span>全球安全节点</span></div>
              <p><b>{activeRegions.length}</b> 个区域在线 · {filteredRoutes.length} 条活动路径</p>
            </div>

            <SecurityGlobe
              regions={activeRegions}
              routes={filteredRoutes}
              selectedRegionId={selectedRegionId}
              reducedMotion={reducedMotion}
              onSelect={setSelectedRegionId}
            />

            {!activeRegions.length && (
              <div className="globe-empty" role="status" data-testid="empty-state">
                <WarningDiamond size={28} weight="duotone" aria-hidden="true" />
                <strong>当前筛选无匹配区域</strong>
                <span>调整风险等级或事件类型后恢复态势数据</span>
              </div>
            )}

            <div className="globe-footer">
              <span><Broadcast size={15} aria-hidden="true" /> 拖拽旋转 · 滚轮缩放 · 点击节点下钻</span>
              {selectedRegion ? (
                <button type="button" onClick={() => setSelectedRegionId(null)} data-testid="reset-global">
                  <ArrowCounterClockwise size={14} aria-hidden="true" />恢复全局视图
                </button>
              ) : (
                <span className="context-indicator">当前：全局态势</span>
              )}
            </div>
          </section>

          <section className="analytics-grid" aria-label={`数据分析：${contextLabel}`}>
            <Panel title="风险趋势" subtitle={contextLabel} className="risk-panel">
              <TrendChart kind="risk" data={trends} reducedMotion={reducedMotion} />
            </Panel>
            <Panel title="恶意代码统计" subtitle={contextLabel} className="malware-panel">
              <TrendChart kind="malware" data={trends} reducedMotion={reducedMotion} />
            </Panel>
            <Panel title="漏洞趋势" subtitle={contextLabel} className="vulnerability-panel">
              <TrendChart kind="vulnerability" data={trends} reducedMotion={reducedMotion} />
            </Panel>

            <Panel title="高危终端 TOP 10" subtitle={contextLabel} className="ranking-panel">
              {rankedEndpoints.length ? (
                <ol className="ranking-list" data-testid="endpoint-ranking">
                  {rankedEndpoints.map((endpoint, index) => (
                    <li key={endpoint.id}>
                      <span className="rank">NO.{index + 1}</span>
                      <div className="endpoint-copy"><b>{endpoint.name}</b><small>{regionName(endpoint.regionId)}</small></div>
                      <div className="risk-bar"><i style={{ width: `${endpoint.score}%` }} /></div>
                      <strong>{endpoint.score}</strong>
                    </li>
                  ))}
                </ol>
              ) : (
                <div className="empty-state">暂无匹配终端</div>
              )}
            </Panel>

            <Panel title="最新安全事件" subtitle={`${contextLabel} · ${events.length} 条`} className="events-panel">
              {events.length ? (
                <ul className="event-list" data-testid="security-events">
                  {events.slice(0, 5).map((event) => (
                    <li key={event.id}>
                      <div className="event-title">
                        <span className={`level level-${event.riskLevel}`}>{riskLabels[event.riskLevel]}</span>
                        <b>{event.title}</b>
                      </div>
                      <div className="event-meta">
                        <span>{categoryLabels[event.category]}</span>
                        <span>{regionName(event.regionId)}</span>
                        <time>{event.occurredAt.slice(11)}</time>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="empty-state">当前区域暂无匹配安全事件</div>
              )}
            </Panel>
          </section>
        </main>

        <div className="selection-announcer" aria-live="polite">
          {selectedRegion ? `已选择${selectedRegion.name}，右侧数据已联动` : "当前为全局安全态势"}
        </div>
      </div>
    </div>
  );
}
