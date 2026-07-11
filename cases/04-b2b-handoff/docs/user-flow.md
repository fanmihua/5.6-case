# FlowDesk 业务闭环与核心用户流程

## 业务摘要

FlowDesk 是面向 IT 运维、平台运营与服务协作的智能运营平台。设计稿可见能力覆盖工作台聚合、指标与记录洞察、事项管理、流程自动化、服务任务、资源与系统配置、产品文档。

系统级闭环为：

`资源 / 业务接入 → 监控与洞察 → 异常与事项 → 自动化处置 → 服务协同 → 文档沉淀 → 工作台回流`

主要角色根据页面内容推断为平台用户、平台管理员、流程设计者/执行者、服务处理人。真实角色名称、职责与权限矩阵仍待产品确认。

## 核心链路选择

本轮选择“流程自动化创建与执行”，覆盖 6 个关键画板：

1. [FD-FLOW-01 流程列表](https://www.figma.com/design/eZ7Te6a2wwRs9d9G6BtLzE/FlowDesk?node-id=152495-35240)：搜索、筛选、查看、创建、执行与执行历史入口。
2. [FD-FLOW-02 查看已有流程](https://www.figma.com/design/eZ7Te6a2wwRs9d9G6BtLzE/FlowDesk?node-id=152495-35882)：查看流程图并进入编辑或执行。
3. [FD-FLOW-03 新建/编辑流程](https://www.figma.com/design/eZ7Te6a2wwRs9d9G6BtLzE/FlowDesk?node-id=152495-36393)：编排节点、保存、保存并执行。
4. [FD-FLOW-04 选择执行方案](https://www.figma.com/design/eZ7Te6a2wwRs9d9G6BtLzE/FlowDesk?node-id=152496-35240)：选择执行节点及临时/新增/已有执行方案。
5. [FD-FLOW-05 填写参数](https://www.figma.com/design/eZ7Te6a2wwRs9d9G6BtLzE/FlowDesk?node-id=152496-35652)：填写任务名称、请求参数和成功条件。
6. [FD-FLOW-06 任务执行](https://www.figma.com/design/eZ7Te6a2wwRs9d9G6BtLzE/FlowDesk?node-id=152496-35951)：观察节点状态、终止执行、查看节点详情与操作记录。

选择依据：源稿提供了列表、详情、编排、分步执行和长任务状态，能同时验证入口、主路径、分支、返回、取消、未保存、权限、数据、异常和中断恢复。

## 主路径

```text
FD-FLOW-01 流程列表
  └─ FLOW-01 创建流程
      → FD-FLOW-03 新建/编辑流程
          └─ FLOW-09 保存并执行
              → FD-FLOW-04 选择执行方案
                  └─ FLOW-12 下一步
                      → FD-FLOW-05 填写参数
                          └─ FLOW-15 提交执行
                              → FD-FLOW-06 任务执行
```

Figma prototype 起点：`152495:35240`，名称为 `FlowDesk｜流程自动化创建与执行`。

## 分支

### 查看已有流程

`FD-FLOW-01 --FLOW-02 流程名称--> FD-FLOW-02`

### 从列表直接执行

`FD-FLOW-01 --FLOW-03 执行--> FD-FLOW-04`

### 从详情编辑或执行

- `FD-FLOW-02 --FLOW-05 编辑--> FD-FLOW-03`
- `FD-FLOW-02 --FLOW-06 执行--> FD-FLOW-04`

### 执行历史

`FLOW-04 执行历史`在列表中可见，目标画板缺失。本轮只创建透明热区与原生 Annotation，未创建错误连线。

## 返回与取消

| 交互 | 来源 | 目标 | 口径 |
| --- | --- | --- | --- |
| FLOW-07 | 查看已有流程 | 流程列表 | 恢复筛选、分页和滚动位置 |
| FLOW-10 / FLOW-11 | 新建/编辑流程 | 流程列表 | 有改动时先执行 Unsaved 确认；prototype 表达确认后的导航 |
| FLOW-13 / FLOW-14 | 选择执行方案 | 查看已有流程 | 丢弃未提交 run draft；是否保留草稿待确认 |
| FLOW-16 | 填写参数 | 选择执行方案 | 保留已填参数；切换执行方案时的清空规则待确认 |
| FLOW-17 / FLOW-18 | 填写参数 | 查看已有流程 | 需离开确认；未提交任务不得留下孤立记录 |
| FLOW-19 | 任务执行 | 查看已有流程 | 后台任务继续运行，依赖 taskId 恢复 |

## 中断与恢复

### 终止执行

源稿在任务执行页提供 `FLOW-20 终止执行`。完整恢复语义建议为：

1. 点击终止后展示二次确认。
2. 确认后进入“终止中”，终止请求使用 taskId 与幂等键。
3. 服务端返回最终“已终止”或失败原因。
4. 终止失败时保持执行中并允许重试。
5. 用户可返回流程详情，再次执行或根据权限从失败节点重试。

终止确认、终止结果画板、回滚范围与续跑口径均待确认，因此本轮未把 `FLOW-20` 连到猜测页面。

### 刷新与断线

任务提交后必须返回 `taskId`。执行页通过 taskId 获取当前节点、已完成节点、失败节点和最后更新时间。刷新、断线或跨页面返回后均可恢复，不因离开页面而取消后台任务。

## Prototype 连线清单

全部页面跳转使用 `NAVIGATE`，目标均为整理页顶层 Frame。

| 交互 | 起点 | 目标 | 热区节点 |
| --- | --- | --- | --- |
| FLOW-01 | FD-FLOW-01 | FD-FLOW-03 | `152497:37547` |
| FLOW-02 | FD-FLOW-01 | FD-FLOW-02 | `152498:37545` |
| FLOW-03 | FD-FLOW-01 | FD-FLOW-04 | `152498:38321` |
| FLOW-05 | FD-FLOW-02 | FD-FLOW-03 | `152498:39445` |
| FLOW-06 | FD-FLOW-02 | FD-FLOW-04 | `152498:39780` |
| FLOW-07 | FD-FLOW-02 | FD-FLOW-01 | `152498:40118` |
| FLOW-09 | FD-FLOW-03 | FD-FLOW-04 | `152498:40407` |
| FLOW-10 | FD-FLOW-03 | FD-FLOW-01 | `152498:40552` |
| FLOW-11 | FD-FLOW-03 | FD-FLOW-01 | `152498:40718` |
| FLOW-12 | FD-FLOW-04 | FD-FLOW-05 | `152498:40880` |
| FLOW-13 | FD-FLOW-04 | FD-FLOW-02 | `152498:41040` |
| FLOW-14 | FD-FLOW-04 | FD-FLOW-02 | `152498:41234` |
| FLOW-15 | FD-FLOW-05 | FD-FLOW-06 | `152498:41551` |
| FLOW-16 | FD-FLOW-05 | FD-FLOW-04 | `152498:41858` |
| FLOW-17 | FD-FLOW-05 | FD-FLOW-02 | `152498:42163` |
| FLOW-18 | FD-FLOW-05 | FD-FLOW-02 | `152498:42473` |
| FLOW-19 | FD-FLOW-06 | FD-FLOW-02 | `152498:42617` |

以下交互保留原生 Annotation 与透明热区，未创建页面连线：

- `FLOW-04` 执行历史：目标画板缺失。
- `FLOW-08` 保存：保存成功反馈或状态画板缺失。
- `FLOW-20` 终止执行：确认和结果画板缺失。
- `FLOW-21` 操作记录：目标画板缺失。

## 路由建议

| 页面 | 建议路由 | 关键参数 |
| --- | --- | --- |
| FD-FLOW-01 | `/automation/workflows` | `query`, `page`, `size` |
| FD-FLOW-02 | `/automation/workflows/:workflowId` | `workflowId`, `versionId` |
| FD-FLOW-03 | `/automation/workflows/new`、`/automation/workflows/:workflowId/edit` | `workflowId?`, `versionId` |
| FD-FLOW-04 | `/automation/workflows/:workflowId/run/scheme` | `workflowId`, `versionId` |
| FD-FLOW-05 | `/automation/workflows/:workflowId/run/parameters` | `draftId`, `workflowId` |
| FD-FLOW-06 | `/automation/runs/:taskId` | `taskId`, `workflowId` |
