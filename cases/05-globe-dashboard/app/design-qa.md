# Design QA

## Comparison Target

- Source visual truth: `../references/security-situation-dashboard.png`
- Source normalized evidence: `evidence/reference-1920x1080.png`
- Browser implementation screenshot: `evidence/implementation-1920x1080.png`
- Full-view comparison: `evidence/design-qa-comparison-final.png`
- Focused comparison: `evidence/design-qa-focused-comparison-final.png`
- Viewport: 1920 × 1080, 16:9
- State: 全局态势、全部风险、全部事件、正常动效
- Browser capture note: Codex Desktop 内置 Browser 完成渲染与交互验证；其物理截图经等比例视觉校准输出为 1920 × 1080，没有改变页面内容。

## Findings

最终复核未发现可执行的 P0、P1 或 P2 问题。

- 字体与排版：Noto Sans SC Variable 的标题、指标、正文和小字层级清晰；标题比参考更克制，用于通用安全产品品牌，属于可接受差异。
- 间距与布局：左 52.5% 地球区、右 47.5% 分析区、三项指标和右侧三行模块保持参考比例；1920 × 1080 无核心内容溢出或遮挡。
- 色彩与视觉 Token：黑蓝基底、冷蓝灰地球、琥珀路径和低对比面板边界与参考方向一致。
- 图像与资产：地球使用 NASA 实际纹理与 Natural Earth GeoJSON，清晰度、裁切和色调符合视觉方向；参考图没有进入运行页面。
- 文案与内容：品牌文案已通用化；指标、终端名、事件类型、时间和区域都可读且语义一致。
- 图标：全部来自 Phosphor Icons，风格统一，没有 emoji、占位框、手绘 SVG 或字符图标。
- 状态与交互：Hover、节点点击、拖拽、受限缩放、筛选、空结果、区域联动和全局恢复均通过真实浏览器验证。
- 响应式与可访问性：390 × 844 和 1000 × 900 无横向溢出；键盘可访问筛选与恢复按钮；reduced-motion 状态真实生效。

## Comparison History

### Pass 1 — blocked

- [P2] 地球纹理偏饱和、局部光照过亮，与参考的冷蓝灰半透明质感存在明显差异。
- [P2] 节点脉冲扩散范围过大，抢占地球主体并降低路径可读性。
- [P2] 全局聚合折线过于单调上升，缺少参考图的峰谷节奏。
- Evidence: `evidence/design-qa-comparison-pass1.png`

修复：

- 在 Three.js 材质编译阶段对真实 NASA 纹理做亮度保持的蓝灰去饱和处理，并降低环境光、主光和暖光强度。
- 将脉冲最大缩放从 3.7 降为 2.55，降低透明度；reduced-motion 下固定为更小静态环。
- 为全局聚合趋势加入确定性 7 日节奏，使三类图表具有可读峰谷，同时保持区域原始数据。

### Pass 2 — passed

- Post-fix full view: `evidence/design-qa-comparison-final.png`
- Post-fix focused view: `evidence/design-qa-focused-comparison-final.png`
- P0/P1/P2 remaining: none

## Primary Browser Checks

- Hover 华东数据区：显示区域、严重等级、984 次拦截、428 台终端和更新时间。
- 点击华东数据区：指标、三图表、Top 10 与事件流全部切换到同一上下文。
- 拖拽与滚轮：地球旋转和缩放生效，区域上下文保持。
- 恢复全局：分析区 aria-label 回到“数据分析：全局态势”。
- 空结果：`低风险 + 入侵` 显示明确空状态。
- 过滤恢复：`低风险 + 漏洞` 显示 1 个区域、1 条活动路径和圣保罗漏洞事件。
- reduced-motion：页面根节点报告 `data-reduced-motion="true"`，地球和图表按计划降级。
- Console: 最终代码无 error；早期 `THREE.Clock` 弃用警告已通过移除该 API 修复。

## Follow-up Polish

- [P3] 可在后续品牌化阶段为标题和面板标题增加定制的金色框架资产。
- [P3] 若接入真实 GIS 区域边界，可为选中区域增加面状高亮，进一步接近参考图的区域焦点。

## Implementation Checklist

- [x] 源视觉与实现截图同输入比较。
- [x] 字体、间距、颜色、图像质量和文案逐项检查。
- [x] P0/P1/P2 修复并进行第二次对照。
- [x] 浏览器交互、控制台、桌面和移动端验证。

final result: passed
