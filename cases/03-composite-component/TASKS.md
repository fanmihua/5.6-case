# 案例 03 任务

## 当前关卡

案例 03 已完成 Figma 审计、复合组件拼装、Component Set、组件属性、Change to 原型连线、演示实例和结构/截图验证。

## P0：连接与目标确认

- [x] 验证 Figma 账号连接可用。
- [x] 获取具有编辑权限的 Figma Design 文件链接。
- [x] 获取基础组件所在页面、组件集或代表性节点链接。
- [x] 确认允许使用的本地组件或组件库范围。
- [x] 确认复合组件业务用途。

## P1：基础组件审计

- [x] 枚举文件页面和顶层结构。
- [x] 枚举本地 Component 与 Component Set。
- [x] 搜索已启用组件库中的相关基础组件。
- [x] 读取候选组件的变体与组件属性。
- [x] 读取相关变量、样式和命名约定。
- [x] 输出组件来源、节点 ID 与可用能力清单。

## P2：复合组件契约

- [x] 根据真实组件确认高级筛选工具栏是否可行。
- [x] 确认基础组件实例清单与嵌套关系。
- [x] 确认 `Mode`、`State` 等有限变体轴。
- [x] 确认 Text、Boolean、Instance Swap 与嵌套实例属性。
- [x] 确认测试 Section 名称和安全写入位置。
- [x] 用户确认后进入写入。

## P3：实例拼装

- [x] 在测试 Section 中创建真实基础组件实例。
- [x] 使用 Auto Layout 拼装 Compact 主组件。
- [x] 使用 Auto Layout 拼装 Expanded 主组件。
- [x] 验证所有基础元素保留 `mainComponent` 关系。
- [x] 检查 Hug、Fill、Fixed 和文字裁切。

## P4：变体与组件属性

- [x] 创建确认后的全部变体主组件。
- [x] 使用 `Property=Value` 规则命名。
- [x] 使用 `combineAsVariants` 建立 Component Set。
- [x] 手动排列变体网格并调整 Component Set 边界。
- [x] 建立并连接必要的 Text、Boolean 或 Instance Swap 属性。
- [x] 补充 `Change to` 原型交互。

## P5：演示实例与验证

- [x] 创建 Component Set 演示实例。
- [x] 测试所有有效变体切换。
- [x] 测试组件属性修改。
- [x] 用结构元数据检查节点类型、层级、数量、名称和尺寸。
- [x] 用截图检查重叠、裁切、间距和视觉一致性。
- [x] 记录全部创建与修改节点 ID。

## P6：复盘

- [x] 更新 `PROGRESS.md`。
- [x] 输出 Figma 节点链接、结构证据和截图证据。
- [x] 记录成功写入、失败恢复、人工修正和变体建模判断。
- [x] 将可用于课程演示的步骤回传主任务。
