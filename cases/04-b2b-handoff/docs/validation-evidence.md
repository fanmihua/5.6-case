# FlowDesk Figma 结构与视觉验证证据

## Figma 交付链接

- [整理页](https://www.figma.com/design/eZ7Te6a2wwRs9d9G6BtLzE/FlowDesk?node-id=152491-35240)
- [全局业务闭环与模块地图](https://www.figma.com/design/eZ7Te6a2wwRs9d9G6BtLzE/FlowDesk?node-id=152493-35240)
- [核心链路状态矩阵](https://www.figma.com/design/eZ7Te6a2wwRs9d9G6BtLzE/FlowDesk?node-id=152494-35240)
- [前端与 AI 还原交接](https://www.figma.com/design/eZ7Te6a2wwRs9d9G6BtLzE/FlowDesk?node-id=152502-36721)
- [Prototype 起点 FD-FLOW-01](https://www.figma.com/design/eZ7Te6a2wwRs9d9G6BtLzE/FlowDesk?node-id=152495-35240)

## 只读侦察证据

- 顶层页面：1，名称为“作品”，节点 `0:1`。
- 源页顶层节点：144。
- 源页后代节点：62,400。
- 源稿现有 reaction 节点：4，均为组件内部 hover/光标动效。
- 源稿现有原生 Annotation：0。
- 代表节点已调用 `get_design_context` 与截图：`1:34208`、`1:36024`、`125:38252`、`1:26674`。
- 全部顶层节点见 [page-inventory.md](./page-inventory.md)。

## 写入权限与能力

- 写入身份具有 Full seat，整理页创建成功。
- 原生 Annotation：创建与读回成功。
- Annotation 分类：`Interaction` 与 `待确认`。
- 原生 Comment：当前 Plugin API 没有创建接口。
- Prototype：支持 `setReactionsAsync`、`NAVIGATE` 和 flow starting point。

## 结构验证

最终只读验证结果：

| 检查项 | 结果 |
| --- | --- |
| 整理页顶层节点 | 15 |
| 可播放顶层 Frame | 6 |
| 可播放 Frame 尺寸 | 全部 1440×800 |
| Flow 起点 | `152495:35240` |
| 透明热区 | 21 |
| 原生 Annotation | 21 |
| Reaction | 17 |
| `NAVIGATE` | 17 |
| `SCROLL_TO` | 0 |
| `CHANGE_TO` | 0（无适用源变体） |
| 非顶层 prototype 目标 | 0 |
| 热区重叠 | 0 |
| 热区填充透明度 | 0.01 |
| 源页顶层节点 | 仍为 144 |

6 个关键源画板的父级、位置与尺寸在写入后保持不变：

| 源节点 | 位置 | 尺寸 |
| --- | --- | --- |
| `1:34208` | `-6691, 5306` | 1440×800 |
| `1:34558` | `-1975.5, 5283` | 1440×800 |
| `1:36024` | `-5180, 5304` | 1440×800 |
| `1:36169` | `-485, 5283` | 1440×800 |
| `1:36349` | `1040, 5283` | 1440×800 |
| `1:36441` | `2565, 5304` | 1440×800 |

完整新增与修改节点清单见 [figma-node-manifest.md](./figma-node-manifest.md)。

## 截图证据

### 整理页

- [完整整理页](./evidence/organizer-full-page-152491-35240.png)
- [全局业务闭环与模块地图](./evidence/organizer-overview-152493-35240.png)
- [核心链路状态矩阵](./evidence/organizer-state-matrix-152494-35240.png)
- [前端与 AI 还原交接](./evidence/organizer-handoff-152502-36721.png)

### 可播放画板

- [FD-FLOW-01](./evidence/organizer-flow-01-152495-35240.png)
- [FD-FLOW-02](./evidence/organizer-flow-02-152495-35882.png)
- [FD-FLOW-03](./evidence/organizer-flow-03-152495-36393.png)
- [FD-FLOW-04](./evidence/organizer-flow-04-152496-35240.png)
- [FD-FLOW-05](./evidence/organizer-flow-05-152496-35652.png)
- [FD-FLOW-06](./evidence/organizer-flow-06-152496-35951.png)

### 源画板

- [流程列表](./evidence/source-flow-list-1-34208.png)
- [查看已有流程](./evidence/source-existing-flow-1-34558.png)
- [新建/编辑流程](./evidence/source-flow-create-1-36024.png)
- [选择执行方案](./evidence/source-flow-execute-1-36169.png)
- [填写参数](./evidence/source-flow-execute-step2-1-36349.png)
- [任务执行](./evidence/source-flow-execute-step3-1-36441.png)

### 补充模块与状态参考

- [服务中心任务列表](./evidence/source-task-center-1-34294.png)
- [事项记录](./evidence/source-event-record-1-35494.png)
- [记录检索](./evidence/source-record-search-1-34655.png)
- [工具箱后台任务](./evidence/source-execution-progress-1-33942.png)
- [工具执行记录详情](./evidence/source-execution-detail-1-34065.png)
- [流程节点库](./evidence/source-flow-create-node-500-78148.png)
- [节点选择面板](./evidence/source-flow-create-config-508-80210.png)
- [编排导览空画布](./evidence/source-flow-create-guide-754-81143.png)
- [编排节点与网关状态规格](./evidence/source-flow-task-result-1-36552.png)
- [执行成功/执行中/执行失败规格](./evidence/source-flow-task-result-1-36877.png)

## 源图与复制图对比

使用 Pillow 对源截图和整理页复制截图进行 RGB 像素比较：

| 页面 | 尺寸 | 变化像素占比 | 最大通道差 | 结论 |
| --- | --- | ---: | ---: | --- |
| FD-FLOW-01 | 1440×800 | 0.000260% | 12 | 无可见差异 |
| FD-FLOW-02 | 1440×800 | 0.000174% | 13 | 无可见差异 |
| FD-FLOW-03 | 1460×808 截图边界 | 2.346908% | 10 | 低幅渲染/抗锯齿差异，目视一致 |
| FD-FLOW-04 | 1460×808 截图边界 | 2.346569% | 13 | 低幅渲染/抗锯齿差异，目视一致 |
| FD-FLOW-05 | 1460×808 截图边界 | 2.346399% | 10 | 低幅渲染/抗锯齿差异，目视一致 |
| FD-FLOW-06 | 1460×808 截图边界 | 2.352587% | 27 | 低幅渲染/抗锯齿差异，目视一致 |

截图检查确认：

- 设计主体未被说明或热区遮挡。
- 画板未缩放。
- 交互说明表位于对应画板右侧。
- 两行三列布局保持一致间距。
- 没有可见编号点或跨画板长连线。
- 透明热区在截图中不可见。

## 修正记录

批量热区写入后，结构回读发现“执行/执行历史”“编辑/执行”“下一步/取消”沿祖先层级扩展到同一按钮组，另有一个返回热区覆盖整段面包屑。随后将 8 个热区缩小到各自 Button 或返回图标的真实边界。最终检查为 0 重叠。

## 未验证内容

- Figma 播放器中的人工逐点击体验仍建议由用户做一次最终验收。
- Comment 创建能力受当前 Plugin API 限制。
- 缺失目标的 4 个交互没有 prototype 连线，等待产品/设计补画或确认。
