# FlowDesk 核心链路交互与状态表

## 标注能力实测

- 原生 Figma Annotation：当前 Plugin API 支持创建与读回。本轮在 21 个透明热区上创建 21 条 Annotation。
- 原生 Figma Comment：当前 Plugin API 没有评论创建接口，本轮未声称创建 Comment。
- 等价交付：6 块画板旁的结构化说明表、21 个透明热区、21 条原生 Annotation 与 17 条 prototype 连线。
- Annotation 分类：明确交互使用预设 `Interaction`；缺失目标或业务口径未定使用 `待确认`。

## 交互规格

| ID | 触发元素 / 方式 | UI 响应 / 目标 | 所需数据 | 权限 | 异常行为 | 前端还原口径 | 待确认 / 标记 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FLOW-01 | 创建流程按钮 / 单击 | 打开新建编排 / FD-FLOW-03 | 空间、身份、默认模板 | `create:workflow` | 无权限禁用并解释；失败保留列表 | 初始化幂等草稿 | 模板创建、自动保存；触发点可见，规则建议 |
| FLOW-02 | 流程名称 / 单击 | 打开已有流程 / FD-FLOW-02 | `workflowId`、空间 | `read:workflow` | 不存在或无权限时留在列表 | 详情路由并保留筛选分页 | 整行或名称可点；设计稿可见 |
| FLOW-03 | 执行 / 单击 | 进入执行方案 / FD-FLOW-04 | `workflowId`、`versionId` | `execute:workflow` | 待更新、禁用或校验失败时解释原因 | 创建 run draft，提交前重校验 | 旧版本能否执行；设计稿可见 |
| FLOW-04 | 执行历史 / 单击 | 打开运行历史 / 目标缺失 | `workflowId`、分页、筛选 | `read:workflow-run` | Empty、Error 可恢复 | 建议 `/workflows/:id/runs` | 目标页和默认筛选待确认；触发点可见 |
| FLOW-05 | 编辑 / 单击 | 打开可编辑编排 / FD-FLOW-03 | `workflowId`、版本、节点与连线 | `edit:workflow` | 编辑锁冲突转只读 | 加载版本快照并建立 dirty-state | 编辑锁与冲突合并；设计稿可见 |
| FLOW-06 | 执行 / 单击 | 进入执行方案 / FD-FLOW-04 | `workflowId`、`versionId` | `execute:workflow` | 版本或节点无效时定位问题 | 提交前校验版本 | 是否使用最新版本；设计稿可见 |
| FLOW-07 | 返回图标 / 单击 | 返回流程列表 / FD-FLOW-01 | 筛选、分页、滚动 | `read:workflow` | 恢复失败使用默认列表 | `history.back()`，无历史时列表路由 | 是否保留画布视口；返回入口可见 |
| FLOW-08 | 保存 / 单击 | 保存并保持当前视口 / 当前页 | 草稿、节点、连线、参数 | `edit:workflow` | 就地校验；网络失败保留内容 | 幂等保存，成功更新版本并清 dirty | 草稿/发布/自动保存；触发可见，成功反馈待补 |
| FLOW-09 | 保存并执行 / 单击 | 保存后进入执行方案 / FD-FLOW-04 | 完整草稿、版本 | `edit:workflow` + `execute:workflow` | 保存失败禁止跳转；防重复提交 | `save → validate → create run draft` | 是否发布版本；设计稿可见 |
| FLOW-10 | 取消 / 单击 | 按 Unsaved 规则返回 / FD-FLOW-01 | dirty-state、来源 | `edit:workflow` | 确认失败留在当前页 | 仅确认放弃后导航 | 保存草稿选项；触发可见，确认规则建议 |
| FLOW-11 | 返回图标 / 单击 | 与取消共用离开守卫 / FD-FLOW-01 | dirty-state、来源 | `read:workflow` | 保留未保存内容 | 统一 route guard | 目标是列表或详情；入口可见、目标待确认 |
| FLOW-12 | 下一步 / 单击 | 校验后进入参数页 / FD-FLOW-05 | 节点、方案类型、版本 | `execute:workflow` | 无可执行节点时禁用并解释 | 更新 `runDraft.scheme`，暂不提交任务 | 三类方案持久化差异；设计稿可见 |
| FLOW-13 | 取消 / 单击 | 丢弃未提交草稿 / FD-FLOW-02 | run draft、来源 | `execute:workflow` | 服务端草稿异步清理 | 未提交前不产生执行记录 | 是否二次确认；触发点可见 |
| FLOW-14 | 返回图标 / 单击 | 返回流程详情 / FD-FLOW-02 | run draft、来源 | `read:workflow` | 保留详情上下文 | 与取消共用离开处理 | 草稿能否续填；返回入口可见 |
| FLOW-15 | 下一步 / 单击 | 提交并进入任务执行 / FD-FLOW-06 | 任务名、参数、成功条件、幂等键 | `execute:workflow` | 字段错误就地提示；失败保留参数 | `POST run` 返回 `taskId` | 成功条件 DSL 与变量域；设计稿可见 |
| FLOW-16 | 上一步 / 单击 | 返回并保留参数 / FD-FLOW-04 | run draft | `execute:workflow` | 恢复失败保留本地缓存 | 跨步骤共享同一 run draft | 切换方案时参数清空规则；设计稿可见 |
| FLOW-17 | 取消 / 单击 | 确认后丢弃草稿 / FD-FLOW-02 | run draft、dirty-state | `execute:workflow` | 不得产生孤立运行记录 | 统一离开守卫 | 是否保存为方案草稿；确认规则待补 |
| FLOW-18 | 返回图标 / 单击 | 按取消规则返回 / FD-FLOW-02 | run draft、dirty-state | `read:workflow` | 失败留页并保留参数 | 与取消共用 route guard | 浏览器返回行为；入口可见 |
| FLOW-19 | 返回图标 / 单击 | 返回详情，后台任务继续 / FD-FLOW-02 | `taskId`、`workflowId`、状态 | `read:workflow-run` | 详情失败可回任务执行页 | 不因离页取消；按 taskId 恢复 | 后台任务入口；返回入口可见 |
| FLOW-20 | 终止执行 / 单击 | 终止确认后进入终止中/已终止 / 目标缺失 | `taskId`、当前节点、终止原因 | `terminate:workflow-run` | 失败保持执行中；幂等重试 | `POST terminate` + 状态轮询 | 范围、回滚、文案与目标画板；触发可见 |
| FLOW-21 | 操作记录 / 单击 | 打开操作记录 / 目标缺失 | `taskId`、分页、操作者 | `read:workflow-run-log` | Empty、Error；敏感字段脱敏 | 抽屉或 `/runs/:taskId/logs` | 展示形态与脱敏；触发可见 |

## 状态矩阵

| 状态 | 标记 | 触发 / 范围 | UI 响应 | 恢复与异常行为 | 前端口径 / 证据 |
| --- | --- | --- | --- | --- | --- |
| Loading | 建议补充 | 首次列表、画布加载、提交执行、节点轮询 | 列表骨架、画布局部 loading、按钮 loading、执行进度 | 超时转 Error；保留筛选、草稿与参数 | 分层 loading，避免整页白屏 |
| Empty | 建议补充 | 尚无流程、无执行记录 | 空态说明与创建 CTA；历史空态返回详情 | CTA 受权限控制；无权限换只读说明 | 与 No result 分开；`754:81143` 仅是导览空画布 |
| No result | 建议补充 | 搜索或筛选无匹配 | 显示关键词/条件、清空筛选、返回全部 | 清空后恢复列表与分页位置 | 仅替换内容区，保留搜索与创建入口 |
| Error | 建议补充 | 列表、节点配置、参数提交、执行查询失败 | 页面错误、字段错误、toast、节点错误标记与重试 | 保留用户输入；跳过/重试受权限控制 | 失败/跳过/重试形态在 `1:36877` 可见，页面 Error 缺失 |
| Permission | 建议补充 + 待确认 | 查看、创建、编辑、执行、终止、重试、敏感参数 | 无权限页或只读模式；危险操作禁用并解释 | 联系管理员或返回列表 | 路由、操作、字段三层守卫；真实权限矩阵待确认 |
| Success | 设计稿可见 + 建议补充 | 保存、提交、节点成功、整体完成 | 节点绿色成功态；保存/提交需 toast 与去重反馈 | 查看记录、返回详情或再次执行 | 节点成功态见 `1:36441`、`1:36877`；保存反馈缺失 |
| Disabled | 设计稿可见 + 待确认 | 执行中修改参数、开始/结束节点、必填项未满足 | 保持可识别并解释原因 | 执行结束或权限变化后重算 | `1:36441` 修改参数禁用；编排器开始/结束节点禁用 |
| Unsaved | 建议补充 | 编辑后返回、取消、切页、关闭 | 保存草稿/放弃/继续编辑；可选草稿恢复 | 恢复视口、节点选择与表单值 | 节点、连线、参数、名称任一变化触发 dirty-state |
| Interrupt / Recovery | 设计稿可见 + 待确认 | 终止、断网、刷新、重新进入 | 终止确认；最后成功节点、当前状态与恢复动作 | 再次执行、失败节点重试或返回详情；幂等防重复 | `1:36441` 有终止入口；确认、结果与续跑规则待确认 |

## Prototype 动作统计

- 热区：21。
- 原生 Annotation：21。
- `NAVIGATE`：17。
- 无目标连线：4（FLOW-04、FLOW-08、FLOW-20、FLOW-21）。
- `SCROLL_TO`：0。
- `CHANGE_TO`：0。源稿没有适合表达这些页面内状态的交互组件变体，本轮保留状态规格，未创建失真的组件变体。
