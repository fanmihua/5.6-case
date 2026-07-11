# 案例 03：高级筛选工具栏复合组件契约

## Figma 位置

- 测试 Section：[Test / Case 03 / Advanced Filter Toolbar](https://www.figma.com/design/AIyyw0FWxLScLnKTsMNwuc/5.6-case?node-id=30-63)，ID `30:63`
- Component Set：[Advanced Filter Toolbar](https://www.figma.com/design/AIyyw0FWxLScLnKTsMNwuc/5.6-case?node-id=32-182)，ID `32:182`
- 交互起点实例：[Demo / Interactive Start](https://www.figma.com/design/AIyyw0FWxLScLnKTsMNwuc/5.6-case?node-id=35-346)，ID `35:346`
- 属性覆盖实例：[Demo / Property Override](https://www.figma.com/design/AIyyw0FWxLScLnKTsMNwuc/5.6-case?node-id=35-409)，ID `35:409`

## 复合结构

```text
Advanced Filter Toolbar
├── Toolbar Row
│   ├── Search Group
│   │   ├── Leading Icon (local Instance)
│   │   └── Search (SDS Instance)
│   └── Mode Toggle (SDS Button Instance)
├── Applied Summary Row
│   └── Applied Summary Content
│       ├── Region Tag (SDS Instance)
│       ├── Status Tag (SDS Instance)
│       └── Summary Text
├── Advanced Fields Row
│   ├── Select Field (SDS Instance)
│   └── Date Picker Field (SDS Instance)
└── Actions Row
    ├── Clear Action Slot
    │   └── Clear Button (SDS Instance)
    └── Apply Button (SDS Instance)
```

所有输入、选择、日期、按钮、标签与图标节点均为 Instance。Auto Layout 包装层只负责复合结构。

## 变体矩阵

| Mode | State | 节点 ID | 尺寸 | 表现 |
| --- | --- | --- | --- | --- |
| Compact | Default | `31:459` | 680 × 80 | 搜索与 Filters 操作 |
| Compact | Applied | `31:531` | 680 × 126 | 搜索、已应用 Tag 与摘要 |
| Compact | Disabled | `31:593` | 680 × 80 | 全部核心控件使用 Disabled 主组件 |
| Expanded | Default | `31:657` | 680 × 218 | 展开 Select、Date Picker 与 Apply |
| Expanded | Applied | `31:718` | 680 × 264 | 展开字段、已应用摘要、Clear 与 Apply |
| Expanded | Disabled | `31:779` | 680 × 218 | 展开布局，核心控件全部 Disabled |

Component Set 按 State 三列、Mode 两行排列，尺寸为 2184 × 534，边界覆盖全部子组件。

## 组件属性

| 属性 | 类型 | Key | 连接节点 |
| --- | --- | --- | --- |
| `Mode` | Variant | `Mode` | 6 个主组件 |
| `State` | Variant | `State` | 6 个主组件 |
| `Summary` | Text | `Summary#32:0` | 每个变体的 `Summary Text.characters` |
| `Show Applied Summary` | Boolean | `Show Applied Summary#32:1` | 每个变体的 `Applied Summary Content.visible` |
| `Show Clear` | Boolean | `Show Clear#32:2` | 每个变体的 `Clear Action.visible` |
| `Leading Icon` | Instance Swap | `Leading Icon#32:3` | 每个变体的 `Leading Icon.mainComponent` |

Applied/Default 的结构差异由 State 变体决定；Boolean 属性控制对应插槽内部内容。这个结构同时保留正确的 Applied 默认表现与设计师可编辑性。

## Change to 连线

| 来源 | 触发节点 | 目标 | 用途 |
| --- | --- | --- | --- |
| Compact / Default `31:459` | Mode Toggle `31:471` | Expanded / Default `31:657` | 展开 |
| Expanded / Default `31:657` | Apply `31:712` | Compact / Applied `31:531` | 应用 |
| Expanded / Default `31:657` | Mode Toggle `31:668` | Compact / Default `31:459` | 收起返回 |
| Compact / Applied `31:531` | Mode Toggle `31:543` | Expanded / Applied `31:718` | 展开已应用条件 |
| Expanded / Applied `31:718` | Clear `31:767` | Compact / Default `31:459` | 清空 |
| Expanded / Applied `31:718` | Mode Toggle `31:729` | Compact / Applied `31:531` | 收起并保留条件 |

全部连线采用 `ON_CLICK`、`CHANGE_TO`、`SMART_ANIMATE`、`EASE_OUT`、0.2 秒。两个 Disabled 变体没有业务 Change to 连线。

## 演示实例

- `Demo / Interactive Start` 保持 Compact / Default，作为完整交互链路起点。
- `Demo / Property Override` 保持 Expanded / Applied，Summary 改为 `3 filters applied`，Leading Icon 切换为本地 `Icon/Data Sync`，两个 Boolean 保持开启。

## 修改边界

- 只在新 Section `30:63` 中创建内容。
- 没有修改现有基础组件主定义。
- 没有执行 `detachInstance()`。
- 没有向根目录、`docs/`、`shared/` 或其他案例写入文件。
