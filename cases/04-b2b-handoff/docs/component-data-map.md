# FlowDesk 组件、数据、权限与实现映射

## 页面与路由

| 页面 | 整理节点 | 建议路由 | 主要组件 | 数据入口 |
| --- | --- | --- | --- | --- |
| 流程列表 | `152495:35240` | `/automation/workflows` | `WorkflowTable`、`WorkflowFilters`、`Pagination` | `GET /workflows` |
| 查看已有流程 | `152495:35882` | `/automation/workflows/:workflowId` | `FlowCanvas`、`WorkflowNode`、`CanvasToolbar` | `GET /workflows/:id?versionId=` |
| 新建/编辑流程 | `152495:36393` | `/automation/workflows/new`、`/automation/workflows/:id/edit` | `FlowCanvas`、`NodeLibrary`、`NodeConfigPanel`、`UnsavedDialog` | `POST /workflows`、`PUT /workflows/:id/versions/:versionId` |
| 选择执行方案 | `152496:35240` | `/automation/workflows/:id/run/scheme` | `StepHeader`、`ExecutionNodeSelector`、`SchemePanel` | `POST /run-drafts`、`PATCH /run-drafts/:id/scheme` |
| 填写参数 | `152496:35652` | `/automation/workflows/:id/run/parameters` | `ParameterForm`、`SuccessConditionEditor` | `PATCH /run-drafts/:id/parameters`、`POST /runs` |
| 任务执行 | `152496:35951` | `/automation/runs/:taskId` | `ExecutionCanvas`、`RunStatusBadge`、`NodeExecutionPanel`、`TerminateDialog` | `GET /runs/:taskId`、`POST /runs/:taskId/terminate` |

API 路径用于前端交接示意，真实接口命名待后端确认。

## 组件候选

### 全局共享

| 组件 | 职责 | 关键状态 |
| --- | --- | --- |
| `AppHeader` | 顶部模块导航、搜索、通知、帮助、用户入口 | active module、notification count |
| `SideNav` | 模块内导航、折叠与权限过滤 | active item、collapsed、disabled |
| `Breadcrumb` | 返回与层级上下文 | history back、fallback route |
| `PermissionGate` | 控制路由、操作与字段可见/可用 | hidden、disabled、read-only |
| `Feedback` | toast、inline error、page error、loading | success、warning、error、loading |

### 流程自动化

| 组件 | 职责 | 关键状态 |
| --- | --- | --- |
| `WorkflowTable` | 流程列表、操作和执行历史入口 | loading、empty、no-result、error、permission |
| `WorkflowFilters` | 搜索、只看我建的、状态筛选 | dirty query、clear、debounce |
| `FlowCanvas` | 节点、连线、缩放、框选、拖拽 | loading、read-only、dirty、invalid |
| `WorkflowNode` | 节点信息、配置入口、执行状态 | unconfigured、configured、selected、running、success、failed |
| `GatewayNode` | 分支、并行、并行条件、汇聚 | default、selected、invalid |
| `NodeLibrary` | 标准插件、子流程与网关选择 | collapsed、expanded、search-no-result |
| `NodeConfigPanel` | 基础信息、变量、参数与校验 | loading、dirty、validating、error |
| `CanvasToolbar` | 撤销、重做、框选、缩放、复位、全屏 | disabled、active |
| `UnsavedDialog` | 处理离开编辑页 | save-draft、discard、continue-editing |

### 执行流程

| 组件 | 职责 | 关键状态 |
| --- | --- | --- |
| `StepHeader` | 选择方案、填写参数、任务执行三步进度 | current、complete、disabled |
| `ExecutionNodeSelector` | 选择本次执行节点 | all、partial、preview-selected、invalid |
| `SchemePanel` | 临时、新增、已有执行方案 | selected、disabled、permission |
| `ParameterForm` | 任务名、请求参数、Header、Body、超时和成功条件 | dirty、validating、error、submitting |
| `ExecutionCanvas` | 展示节点执行过程 | queued、running、success、failed、skipped、terminated |
| `RunStatusBadge` | 统一长任务与节点状态 | status enum |
| `NodeExecutionPanel` | 输入、输出、错误与重试操作 | loading、success、error、redacted |
| `RunLog` | 操作者、操作与时间 | empty、loading、permission、redacted |
| `TerminateDialog` | 终止确认与原因 | confirming、submitting、failed |

## 数据实体

```ts
type Workflow = {
  id: string
  name: string
  status: 'draft' | 'published' | 'needs_update' | 'archived'
  owner: UserSummary
  updatedAt: string
  currentVersionId: string
}

type WorkflowVersion = {
  id: string
  workflowId: string
  nodes: WorkflowNodeModel[]
  edges: WorkflowEdgeModel[]
  updatedAt: string
}

type ExecutionScheme = {
  id?: string
  type: 'temporary' | 'new' | 'existing'
  name?: string
  nodeIds: string[]
}

type RunDraft = {
  id: string
  workflowId: string
  versionId: string
  scheme: ExecutionScheme
  parameters: Record<string, unknown>
  dirty: boolean
}

type RunTask = {
  taskId: string
  workflowId: string
  versionId: string
  status: 'queued' | 'running' | 'success' | 'failed' | 'terminating' | 'terminated'
  progress: { completed: number; total: number }
  startedAt?: string
  endedAt?: string
}

type NodeExecution = {
  nodeId: string
  status: 'queued' | 'running' | 'success' | 'failed' | 'skipped' | 'terminated'
  input?: unknown
  output?: unknown
  error?: { code: string; message: string }
  retryable: boolean
}

type RunLog = {
  id: string
  taskId: string
  actor: UserSummary
  action: string
  createdAt: string
  detail?: unknown
}
```
## 状态与接口约束

- 创建、保存、提交执行和终止都使用幂等键。
- `RunTask` 与 `NodeExecution` 使用稳定枚举；UI 不从颜色反推状态。
- 执行页通过 `taskId` 轮询或订阅状态，支持刷新与断线恢复。
- 列表查询保留 `query`、筛选、分页与滚动位置。
- 流程编辑使用 `versionId`；保存后的版本更新与发布关系待确认。
- 表单错误包含字段路径；节点错误包含 `nodeId`，便于画布定位。
- 敏感参数、节点输出和操作记录按字段权限脱敏。

## 权限建议

| 权限 | 页面 / 操作 | 失败表现 |
| --- | --- | --- |
| `read:workflow` | 列表、流程详情 | 无权限页或返回有权限入口 |
| `create:workflow` | 创建流程 | 创建 CTA 禁用并解释 |
| `edit:workflow` | 编辑、保存 | 只读模式或编辑锁提示 |
| `execute:workflow` | 选择方案、参数、提交 | 执行按钮禁用并解释 |
| `read:workflow-run` | 运行状态与历史 | 无权限页或字段裁剪 |
| `terminate:workflow-run` | 终止执行 | 隐藏或禁用，并解释原因 |
| `retry:workflow-run` | 重试失败节点 | 失败节点不展示重试或显示禁用态 |
| `read:workflow-run-log` | 操作记录 | 记录入口禁用或内容脱敏 |

权限必须由路由、操作和数据字段三层共同控制，后端再次鉴权。

## 前端 / AI 还原顺序

1. 建立 `AppHeader`、`SideNav`、路由骨架与页面级错误边界。
2. 建立 `Workflow`、`WorkflowVersion`、`RunDraft`、`RunTask` typed mock service。
3. 实现流程列表、详情与统一权限守卫。
4. 实现 `FlowCanvas`、节点/网关、节点配置和 dirty-state。
5. 实现三步执行流程与 run draft 跨步骤状态。
6. 实现 taskId 轮询、刷新恢复、终止、失败与重试。
7. 按状态矩阵补齐 Loading、Empty、No result、Error、Permission、Success、Disabled、Unsaved。
8. 用真实触发、状态变化和结果验证 21 个交互 ID。

## AI 实现提示词骨架

```text
请实现 FlowDesk 流程自动化创建与执行链路。Figma 整理页节点为 152491:35240，核心画板为 FD-FLOW-01 至 FD-FLOW-06。保持源稿 1440×800 的信息密度、顶部导航、侧导航、表格和编排画布。实现 FLOW-01 至 FLOW-21 的已确认行为；FLOW-04、FLOW-20、FLOW-21 的目标形态先保留待确认，不自行补成最终页面。使用 typed mock service 表达 Workflow、WorkflowVersion、RunDraft、RunTask、NodeExecution 和 RunLog。创建、保存、提交和终止使用幂等键；执行页支持 taskId 轮询、刷新与断线恢复。按交互状态表实现 Loading、Empty、No result、Error、Permission、Success、Disabled 和 Unsaved。先不接真实后端。
```
