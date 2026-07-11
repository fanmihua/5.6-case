# 案例 03：验证证据

## 结构验证

- Section：`30:63`，2320 × 1280。
- Component Set：`32:182`，2184 × 534。
- 变体数量：6。
- 变体轴：`Mode = Compact / Expanded`，`State = Default / Applied / Disabled`。
- 每个变体包含 9 个直接基础组件实例。
- 6 个变体的直接实例 `mainComponent` 缺失计数均为 0。
- Component Set 属性定义：2 个 Variant、1 个 Text、2 个 Boolean、1 个 Instance Swap。
- 4 个非 Variant 属性在每个变体中均存在真实 `componentPropertyReferences`。

## 变体与属性切换验证

在演示实例 `35:409` 上按顺序调用实例属性切换，结果均与请求一致：

| 请求 | 实际 | 尺寸 |
| --- | --- | --- |
| Compact / Default | Compact / Default | 680 × 80 |
| Compact / Applied | Compact / Applied | 680 × 126 |
| Compact / Disabled | Compact / Disabled | 680 × 80 |
| Expanded / Default | Expanded / Default | 680 × 218 |
| Expanded / Applied | Expanded / Applied | 680 × 264 |
| Expanded / Disabled | Expanded / Disabled | 680 × 218 |

属性覆盖结果：

- `Summary#32:0`：`3 filters applied`
- `Show Applied Summary#32:1`：`true`
- `Show Clear#32:2`：`true`
- `Leading Icon#32:3`：`14:10`
- 嵌套 Leading Icon 的实际主组件：`Icon/Data Sync`，Key `fb446569c5232612accc5214a3813c90380fa17a`

## 原型验证

- 业务 `ON_CLICK → CHANGE_TO` 连线：6 条。
- Disabled 变体业务连线：0 条。
- 交互起点实例 `35:346` 继承 Compact / Default 的 Filters → Expanded / Default 连线。

## 截图证据

- [Component Set 合并后的初始检查](../evidence/component-set-before-prototype.png)：发现 Applied 摘要被统一 Boolean 默认值隐藏。
- [Component Set 修正后截图](../evidence/component-set-validated.png)：Applied 摘要和 Clear 恢复，6 个变体无裁切与重叠。
- [最终 Section 全景](../evidence/final-section.png)：包含 Component Set、交互起点实例和属性覆盖实例。

最终截图检查通过：文字完整、控件未重叠、Component Set 边界完整、三列两行矩阵清晰、Disabled 状态可辨识。

## 失败恢复记录

1. 页面节点 `0:1` 无法直接返回 design context；通过 metadata 定位 `10:2` 后补齐精确图层上下文。
2. 候选组件审计首次读取子变体的 `componentPropertyDefinitions` 触发 API 限制；metadata 确认画布无新增节点，修正为在 Component Set 读取定义、子变体读取 `variantProperties`。
3. `combineAsVariants` 合并后统一采用 Default 变体的 Boolean 默认值，Applied 摘要被隐藏；截图发现后改为 State 控制外层插槽、Boolean 控制插槽内容。
4. 首次清除属性引用传入 `null` 被 API 拒绝；只读审计确认没有局部写入，改用合法空对象 `{}` 后完成修正。

每次失败后均先检查当前状态。没有遗留孤立节点或重复 Component Set。
