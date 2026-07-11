# 案例 03：Figma 基础组件拼接复合组件与变体搭建

## 案例目标

验证模型能否读取 Figma 文件中真实存在的基础组件，使用组件实例和 Auto Layout 拼成业务复合组件，再建立结构正确、可切换、可复用的 Component Set 与变体属性。

这个案例优先测试 Figma 写入与组件系统理解，不包含前端代码实现。

## 核心测试问题

- 能否跨页面识别本地组件、组件集、变量、样式和命名约定？
- 能否使用现有主组件或库组件的实例完成拼接，保留 `mainComponent` 关系？
- 能否根据业务状态设计有限、清楚的变体轴，避免组合爆炸？
- 能否正确建立 Component Set、变体命名、组件属性和属性引用？
- 能否让复合组件实例真实切换变体和属性？
- 能否在写入后通过结构元数据与截图验证组件层级、尺寸和视觉结果？

## 初始目标组件

优先尝试“高级筛选工具栏”，因为它通常可以组合以下基础组件：

- Input / Search
- Select
- DatePicker
- Button
- Tag / Badge
- Icon

最终选型必须以目标 Figma 文件中真实可用的基础组件为准。如果文件中缺少形成筛选工具栏所需的核心组件，先输出组件清单和替代候选，由用户确认后再写入。

## 建议变体模型

第一轮使用两个变体轴，控制为 6 个明确组合：

- `Mode`：`Compact`、`Expanded`
- `State`：`Default`、`Applied`、`Disabled`

组合：

| Mode | State | 主要表现 |
| --- | --- | --- |
| Compact | Default | 收起状态，无已应用条件 |
| Compact | Applied | 收起状态，显示已应用条件摘要 |
| Compact | Disabled | 收起且不可操作 |
| Expanded | Default | 展开编辑条件 |
| Expanded | Applied | 展开并显示已生效条件 |
| Expanded | Disabled | 展开布局但整体不可操作 |

变体轴需要在读取现有组件和业务目标后确认。Loading、Error 等状态只有在具有明确视觉与交互差异时才增加；可见性、文案和可替换内容优先使用 Boolean、Text 与 Instance Swap 属性，避免继续扩大变体数量。

## 建议组件属性

以下作为审查清单，实际能否建立取决于现有基础组件结构：

- Text：结果数量或条件摘要。
- Boolean：显示条件摘要、显示清空操作。
- Instance Swap：可替换的前置图标或操作图标。
- Nested instance properties：输入框、选择器和按钮已有的文案、状态与尺寸属性。

属性必须连接到真实后代节点。只创建属性定义、未建立 `componentPropertyReferences` 的属性不计为完成。

## 输入材料

### 必需

- 一个具有编辑权限的 Figma Design 文件链接。
- 指向基础组件所在页面、组件集或代表性节点的具体链接。
- 希望优先使用的组件库；如果文件启用了多个库，需要说明范围。
- 复合组件的业务用途和目标使用位置。

### 可选

- 已有的复合组件草图或参考界面。
- 希望沿用的变体命名规范。
- 需要覆盖的真实业务状态。
- 是否需要添加交互式组件的 `Change to` 原型连线。

### 本轮实际输入

- 目标文件：[5.6-case](https://www.figma.com/design/AIyyw0FWxLScLnKTsMNwuc/5.6-case?node-id=0-1)，`fileKey=AIyyw0FWxLScLnKTsMNwuc`。
- 允许范围：当前文件本地组件、当前文件已启用库，以及 `search_design_system` 实际可获取的 Figma 或 Material 组件。
- 选型授权：审计后可直接选择可行组件，无需再次等待品牌确认。
- 原型要求：必须覆盖展开、应用、清空和收起返回；Disabled 不添加业务触发连线。

## 执行流程

1. 只读检查文件、页面、组件、变量、样式和命名规范。
2. 输出真实基础组件清单、节点来源与可用属性。
3. 确认复合组件结构、变体轴和属性模型。
4. 在画布空白区域或指定测试页创建基础组件实例。
5. 使用 Auto Layout 拼装各个复合组件主组件。
6. 将主组件组合为 Component Set，并手动排列变体网格。
7. 建立必要的 Text、Boolean、Instance Swap 或嵌套实例属性。
8. 创建一个复合组件实例，验证属性和变体切换。
9. 使用结构元数据检查层级、数量、命名与尺寸。
10. 使用截图检查裁切、重叠、间距、视觉一致性和占位文案。

## Figma 写入规则

- 只使用目标文件中确认存在的基础组件或已启用库组件。
- 基础组件必须以 Instance 形式进入复合组件，不复制或重画其内部结构。
- 不 `detachInstance()`。
- 写入分为检查、拼装、变体、属性、验证多个小步骤。
- 每次写入返回全部新增和修改节点 ID。
- 新建内容放在不覆盖现有画布的安全位置，并使用明确的测试 Section。
- Auto Layout 使用 Figma 枚举值；父级对齐只使用合法的 `MIN`、`MAX`、`CENTER`、`SPACE_BETWEEN` 或适用的 `BASELINE`。
- `FILL` 在子节点加入 Auto Layout 父级后设置。
- `combineAsVariants` 后手动排列子组件，并根据真实子节点边界调整 Component Set 尺寸。

## 预期输出

- `docs/figma-component-audit.md`：真实基础组件、属性、变量和命名约定。
- `docs/composite-spec.md`：结构、变体轴、属性与状态说明。
- Figma 中的测试 Section、Component Set 和演示实例。
- 结构元数据、截图和节点 ID 证据。
- 更新后的 `PROGRESS.md` 和总测试报告输入。

## 验收标准

- 复合组件的基础元素仍是 Instance，并能追溯到真实主组件或组件集。
- 不存在为完成视觉而复制绘制的假基础组件。
- Component Set 包含确认后的全部变体组合，名称符合目标文件约定。
- Component Set 边界包含全部子组件，变体之间不重叠。
- 变体实例可以通过属性切换到其他有效组合。
- Text、Boolean 或 Instance Swap 属性均连接到真实后代节点。
- Auto Layout 的 Hug、Fill、Fixed 行为符合预期，无内容压缩和裁切。
- 演示实例能证明组件可以被设计师继续复用和编辑。
- 结构检查与截图检查均通过，并保留节点 ID 作为证据。

## 范围外

- 从零重建整套基础组件库。
- 在未读取文件前假设组件名称、属性键或变体值。
- 同时搭建多个复合组件。
- 第一轮就创建大量变体轴和完整排列组合。
- 未经确认修改现有基础组件的主组件定义。
- 当前阶段的前端代码与 Code Connect 实现。

## 已确认

- 在目标 Figma 文件中新建独立测试 Section。
- 高级筛选工具栏为最终复合组件。
- 基础控件采用 Simple Design System，前置图标采用当前文件本地组件。
- 变体轴采用 `Mode=Compact/Expanded × State=Default/Applied/Disabled`。
- 属性采用 Text、Boolean、Instance Swap，并连接真实后代节点。
- 添加 6 条 `Change to` 业务连线，Disabled 保持无业务连线。
