import { useEffect, useRef } from "react";
import * as echarts from "echarts/core";
import { BarChart, LineChart } from "echarts/charts";
import { GridComponent, LegendComponent, TooltipComponent } from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";
import type { DailyTrend } from "../types";

echarts.use([BarChart, LineChart, GridComponent, LegendComponent, TooltipComponent, CanvasRenderer]);

type ChartKind = "risk" | "malware" | "vulnerability";

type Props = {
  kind: ChartKind;
  data: DailyTrend[];
  reducedMotion: boolean;
};

const seriesMap = {
  risk: [
    { name: "攻击次数", key: "attacks", color: "#d79534" },
    { name: "风险数量", key: "risks", color: "#8797b4" },
  ],
  malware: [
    { name: "病毒", key: "viruses", color: "#d79534" },
    { name: "木马", key: "trojans", color: "#7183a6" },
  ],
  vulnerability: [
    { name: "高危漏洞", key: "criticalVulnerabilities", color: "#d79534" },
    { name: "可疑漏洞", key: "suspiciousVulnerabilities", color: "#7f91b0" },
  ],
} as const;

export function TrendChart({ kind, data, reducedMotion }: Props) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!elementRef.current || !data.length) return;
    const chart = echarts.init(elementRef.current, undefined, { renderer: "canvas" });
    const fields = seriesMap[kind];
    chart.setOption({
      animation: !reducedMotion,
      animationDuration: 700,
      color: fields.map((field) => field.color),
      grid: { left: 42, right: 16, top: 36, bottom: 28, containLabel: false },
      legend: {
        right: 12,
        top: 2,
        itemWidth: 13,
        itemHeight: 4,
        textStyle: { color: "#95a2b8", fontSize: 10, fontFamily: "Noto Sans SC Variable" },
      },
      tooltip: {
        trigger: "axis",
        borderColor: "#775923",
        backgroundColor: "rgba(5, 9, 15, .96)",
        textStyle: { color: "#edf3fb", fontSize: 11 },
        axisPointer: { type: "line", lineStyle: { color: "#806633", type: "dashed" } },
      },
      xAxis: {
        type: "category",
        boundaryGap: kind === "malware",
        data: data.map((item) => item.date),
        axisLine: { lineStyle: { color: "#283241" } },
        axisTick: { show: false },
        axisLabel: { color: "#6f7b8e", fontSize: 9, margin: 9 },
      },
      yAxis: {
        type: "value",
        minInterval: 1,
        splitNumber: 4,
        axisLabel: { color: "#6f7b8e", fontSize: 9 },
        splitLine: { lineStyle: { color: "#18212c", type: "dashed" } },
      },
      series: fields.map((field) => ({
        name: field.name,
        type: kind === "malware" ? "bar" : "line",
        data: data.map((item) => item[field.key]),
        smooth: kind !== "malware",
        symbol: kind === "malware" ? "none" : "circle",
        symbolSize: 5,
        barMaxWidth: 13,
        lineStyle: { width: 2 },
        itemStyle: { color: field.color },
        areaStyle: kind === "vulnerability" ? { opacity: 0.12 } : undefined,
      })),
    });

    const observer = new ResizeObserver(() => chart.resize());
    observer.observe(elementRef.current);
    return () => {
      observer.disconnect();
      chart.dispose();
    };
  }, [data, kind, reducedMotion]);

  if (!data.length) {
    return (
      <div className="empty-state" role="status">
        当前筛选条件下暂无趋势数据
      </div>
    );
  }

  return <div className="trend-chart" ref={elementRef} aria-label="安全趋势图" />;
}
