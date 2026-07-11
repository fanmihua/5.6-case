# 性能、响应式与资源清理计划

## Three.js 性能边界

- WebGL 像素比固定为 1，避免大屏和高分屏出现不必要的 GPU 放大成本。
- 球体细分为 72 × 72；大气层为 64 × 64。
- 常规模式最多显示 8 条攻击路径；`prefers-reduced-motion` 下最多显示 4 条。
- 路径每条 72 个采样点；流动包点与脉冲共用单个 RAF。
- 相机距离限制为 5.15—8.35，禁止平移。
- Three 场景随容器尺寸通过 `ResizeObserver` 更新，不按固定像素创建。

## 动效降级

- `prefers-reduced-motion: reduce` 时关闭地球自动旋转、ECharts 动画、路径流动和脉冲扩散。
- reduced-motion 下仍保留静态路径、节点和选中反馈，功能不丢失。
- 用户拖拽时暂停自动旋转，结束约 4.2 秒后恢复。

## 响应式

- 1920 × 1080：固定 16:9 信息大屏，所有核心模块在一屏内。
- 1080 px 以下：顶部换行，地球与分析区改为纵向，图表保持 260 px 可读高度。
- 560 px 以下：隐藏非必要服务细节和指标图标，保留筛选、指标、地球、恢复按钮及全部数据模块。
- 390 × 844 验证结果：`scrollWidth = 390`，没有横向溢出，页面纵向总高度约 2538 px。

## 资源清理

组件卸载或筛选重建场景时执行：

- `cancelAnimationFrame`。
- 清理恢复自转计时器。
- 移除 pointer 监听器。
- 断开 `ResizeObserver`。
- 中止 GeoJSON fetch。
- `OrbitControls.dispose()`。
- 遍历释放纹理、材质和几何体。
- `renderer.dispose()`、`forceContextLoss()` 并移除 Canvas。

## 构建观察

- ECharts、Three.js、React 与图标已拆分为独立 vendor chunks，便于并行加载和浏览器缓存。
- 字体按 Unicode range 分片，浏览器只请求当前文字所需分片。
- 当前目标是独立现场原型；后续若进入生产，可继续对图表和 3D 模块做动态异步加载。
