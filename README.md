# GPT-5.6 Codex 设计开发功能测试案例集

这是一套面向课程演示和能力复盘的完整案例仓库，用于测试 GPT-5.6 与 Codex 在视觉理解、Figma 写入、复杂产品梳理、前端实现、Three.js 数据可视化和多任务协作方面的表现。

五个案例已经合并到 `main`。每个案例保留自己的需求、任务、进度、证据和运行方式，可以独立演示。

## 案例总览

| 案例 | 主要产物 | 运行或查看方式 |
| --- | --- | --- |
| `01-icon-assets` | 6 枚 SVG、可配置预览、Figma 组件和双模式变量 | 本地打开预览页，或查看 Figma `5.6-case` 文件 |
| `02-personal-site` | 高视觉个人网站、WebGL2 鼠标流体、响应式与 GitHub Pages 版本 | 独立 Vite 工程；另有公开 GitHub Pages 地址 |
| `03-composite-component` | Figma 高级筛选工具栏、6 变体、组件属性与 Change to | 查看 Figma 组件和案例证据 |
| `04-b2b-handoff` | FlowDesk 业务地图、状态补充、Annotation、prototype 与交接文档 | 查看 FlowDesk 整理页和仓库文档 |
| `05-globe-dashboard` | Three.js 安全态势地球、图表联动、筛选、响应式与 Design QA | 独立 Vite 工程 |

## 环境要求

- Node.js 20 或更高版本
- npm
- 现代桌面浏览器，地球与个人网站案例需要 WebGL/WebGL2
- Figma 案例需要对应文件访问权限

根目录没有统一依赖。两个前端应用分别安装和运行，避免案例之间产生依赖冲突。

## 01：图标资产

验证 SVG：

```bash
cd cases/01-icon-assets
node scripts/validate-icons.mjs
```

启动预览：

```bash
cd cases/01-icon-assets
python3 -m http.server 4187
```

浏览器打开 `http://localhost:4187/preview/`。

主要入口：

- `cases/01-icon-assets/README.md`
- `cases/01-icon-assets/docs/style-analysis.md`
- `cases/01-icon-assets/docs/validation.md`
- [Figma 5.6-case](https://www.figma.com/design/AIyyw0FWxLScLnKTsMNwuc/5.6-case?node-id=0-1)

## 02：个人网站

```bash
cd cases/02-personal-site/app
npm ci
npm run dev -- --host 0.0.0.0 --port 4173
```

生产构建：

```bash
npm run build
```

已发布 GitHub Pages 版本：

- [Mira Lin — Soft Matter Studio](https://fanmihua.github.io/mira-lin-soft-matter/)

主要入口：

- `cases/02-personal-site/docs/brief.md`
- `cases/02-personal-site/docs/visual-direction.md`
- `cases/02-personal-site/app/design-qa.md`

## 03：Figma 复合组件

该案例没有本地前端应用。仓库保存了组件审计、变体契约、验证文档和截图；可编辑组件位于 Figma 文件中。

- [Figma 5.6-case](https://www.figma.com/design/AIyyw0FWxLScLnKTsMNwuc/5.6-case?node-id=30-63)
- `cases/03-composite-component/docs/figma-component-audit.md`
- `cases/03-composite-component/docs/composite-spec.md`
- `cases/03-composite-component/docs/validation-evidence.md`

组件集包含 `Mode=Compact/Expanded × State=Default/Applied/Disabled` 六种组合，并具有 Text、Boolean、Instance Swap 和 Change to。

## 04：FlowDesk B 端交接

该案例聚焦产品交互规格与 Figma 整理，本轮没有实现前端代码。

- [AI｜FlowDesk 交互整理](https://www.figma.com/design/eZ7Te6a2wwRs9d9G6BtLzE/FlowDesk?node-id=152491-35240)
- `cases/04-b2b-handoff/docs/page-inventory.md`
- `cases/04-b2b-handoff/docs/user-flow.md`
- `cases/04-b2b-handoff/docs/interaction-state-table.md`
- `cases/04-b2b-handoff/docs/component-data-map.md`
- `cases/04-b2b-handoff/docs/open-questions.md`

整理页包含 6 个可播放画板、21 个透明热区、21 条原生 Annotation 和 17 条 `NAVIGATE` 连线。真实角色、权限、版本和失败恢复口径仍需产品确认。

## 05：Three.js 安全态势地球大屏

```bash
cd cases/05-globe-dashboard/app
npm ci
npm run dev -- --host 0.0.0.0 --port 4177
```

类型检查与生产构建：

```bash
npm run check
npm run build
```

主要入口：

- `cases/05-globe-dashboard/docs/visual-analysis.md`
- `cases/05-globe-dashboard/docs/data-visual-map.md`
- `cases/05-globe-dashboard/docs/performance-plan.md`
- `cases/05-globe-dashboard/docs/assets-and-licenses.md`
- `cases/05-globe-dashboard/app/design-qa.md`

地球使用真实 Three.js 场景，支持旋转、缩放、Hover、区域选择、攻击路径、筛选和多面板联动。

## 项目文档

- `AGENTS.md`：协作和修改规则
- `PROJECT.md`：项目目标与最终状态
- `TASKS.md`：跨案例任务与完成情况
- `docs/decisions.md`：关键决定
- `docs/thread-workflow.md`：多任务与 worktree 协作方式
- `docs/parallel-plan.md`：并行批次和资料清单
- `docs/test-report.md`：统一测试报告

## Git 与交付状态

- 公开仓库的 `main` 是完成安全清理后的统一发布快照，包含五个案例的最终成果。
- `node_modules/`、`dist/`、本地缓存和临时部署文件不会进入交付包。
- 每个前端案例包含锁文件，其他人使用 `npm ci` 可以复现依赖。
- 案例目录内保留了设计、交互和浏览器验证证据。
- 开发过程中的本地 worktree 历史、个人提交邮箱和部署项目标识不进入公开仓库。

## 分发提醒

- Figma 文件、截图和设计内容可能包含团队资产。公开分发前请再次确认文件权限和素材授权。
- 个人网站中的人物、项目、经历和邮箱均为虚构演示内容。
- 地球大屏使用模拟安全数据，不代表真实生产态势。
- GitHub Pages 是当前公开演示地址，其他托管测试版本不再对外开放。
