# 案例 03：Figma 组件审计

## 审计目标

- 文件：[5.6-case](https://www.figma.com/design/AIyyw0FWxLScLnKTsMNwuc/5.6-case?node-id=0-1)
- `fileKey`：`AIyyw0FWxLScLnKTsMNwuc`
- 入口页面：`0:1`，`Icon Assets`
- 审计日期：2026-07-10
- 范围：全部页面、本地组件、组件集、实例、变量、样式、已启用库与候选基础组件

## 文件现状

文件当前只有一个页面。审计前的顶层结构为：

| 节点 | ID | 类型 | 尺寸 |
| --- | --- | --- | --- |
| `Icon Assets / Foundations` | `10:2` | Frame | 1440 × 406 |
| `Components / Icon Masters` | `11:2` | Section | 1440 × 540 |
| `Icon Assets / Theme Modes` | `22:5` | Frame | 1440 × 340 |
| `Frame` | `23:63` | Frame | 32 × 32 |

### 本地组件

| 组件 | 节点 ID | 组件 Key | 属性 |
| --- | --- | --- | --- |
| `Icon/Smart Search` | `12:6` | `fed8743c32a2a03143f763e621d4166c2947b361` | 无 |
| `Icon/Workflow Approved` | `13:9` | `b0783647d2a5eb10b06f99c2313cb351f131bfeb` | 无 |
| `Icon/Data Sync` | `14:10` | `fb446569c5232612accc5214a3813c90380fa17a` | 无 |
| `Icon/Secure Share` | `15:9` | `bb3b74671f5aee03b791a11a0db5cd4cfd5fa7df` | 无 |
| `Icon/Component Link` | `16:7` | `04cf424aa9a7fd0f012c42ba03918a9f0fb7e217` | 无 |
| `Icon/Release Ready` | `17:6` | `025420cd5fc1e3a1cb713e059f8564faba3534c1` | 无 |
| `Icon/Slot` | `18:2` | `8815aea93b8f7b54fdc7ea6ecd56faa8c09438b6` | `Icon` Instance Swap |

审计前没有本地 Component Set。现有实例均能追溯到以上图标主组件。

### 变量与样式

| 集合 | 模式 | 内容 |
| --- | --- | --- |
| `Icon Primitives` | `Value` | 5 个颜色变量 |
| `Icon Theme` | `Light`、`Dark` | 5 个语义颜色变量 |
| `Icon Geometry` | `Value` | 5 个尺寸、keyline、stroke 变量 |

本地样式包含 3 个 Paint Style：`Icon/Default`、`Icon/On Dark`、`Icon/Accent`。没有本地 Text、Effect 或 Grid Style。

命名约定采用 `/` 表示组件或 Token 层级；设计系统变体采用 `Property=Value`。

## 已启用组件库

- `Material 3 Design Kit`
- `Simple Design System`
- `iOS 18 and iPadOS 18`

高级筛选工具栏统一采用 `Simple Design System` 的控件，保持同一套视觉、变量和组件属性模型；前置业务图标复用当前文件的本地主组件。

## 选用基础组件

| 角色 | 发布组件集 Key | 选用属性/变体 | 实际主组件 Key |
| --- | --- | --- | --- |
| Search | `715a105916909fcad1d649ed31db27dc26375edd` | Default Placeholder | `52e3a2ffff8fbd3bdeb08b65b90b50023733e0e2` |
| Search | 同上 | Default Filled | `47d14d47e69b5424591d2964110f0146515368fe` |
| Search | 同上 | Disabled Placeholder | `199a473e0c7e8d93e1f86eb46ced474b96e189ab` |
| Select Field | `b4d568282b67de741c52524b83888113e79a662c` | Default | `86a93139cbfba1193ee16807ff4900a56c64a4f4` |
| Select Field | 同上 | Disabled | `7b0c9b4450a805229f434fdbf6198f97915b6f06` |
| Date Picker Field | `1c7aa9b8462c0fee48b6b7da87429ab256a2b89c` | Default | `f5d3646287f8c6efc20668756d5c7bdfb5e3535e` |
| Date Picker Field | 同上 | Disabled | `ec03fe97a2b236735c16e9197883a0e1e47deb48` |
| Button | `cc8b558dc7d9684011b6b99ce8e6509399bc836b` | Neutral Default | `af4db6779364afa444f7cf2df078c98861cc1c82` |
| Button | 同上 | Neutral Disabled | `cf70389288270091b5ed7c9ace5b325e28e19571` |
| Button | 同上 | Primary Default | `c8d51d520980822780402227046ea3e450bbc6cd` |
| Button | 同上 | Primary Disabled | `cb373a96e914129c04b7143c4b5ac140dd725d1d` |
| Button | 同上 | Subtle Default | `8c1581bb8d843e0119e85bc8d55bb5cc545a2dde` |
| Button | 同上 | Subtle Disabled | `86817e4d36ac2ddc49e11c37f7e32d4e7f8bd081` |
| Tag | `0fcd16616b41884b21451ffa4a2fc98a03093b49` | Brand Secondary | `e793771a0643b75369a36fc03350cd0b74ebee3f` |
| Tag | 同上 | Positive Secondary | `0b2f9214ba30c02e1bd37cf6f503a9e6ce0ab120` |
| Leading Icon | 本地 `12:6` | `Icon/Smart Search` | `fed8743c32a2a03143f763e621d4166c2947b361` |
| Swap proof | 本地 `14:10` | `Icon/Data Sync` | `fb446569c5232612accc5214a3813c90380fa17a` |

## 可用组件属性

- Search：`Value` Text；`State` 与 `Value Type` Variant。
- Select Field：Label、Value、Description、Error Text；Label、Error、Description、Open Boolean；State 与 Value Type Variant。
- Date Picker Field：Label、Value、Description、Error Text；Label、Error、Description Boolean；State 与 Value Type Variant。
- Button：Label Text；首尾图标 Boolean 与 Instance Swap；Variant、State、Size Variant。
- Tag：Label Text；Removable Boolean；Scheme、State、Variant Variant。

## 可行性结论

高级筛选工具栏具备完整的 Search、Select、Date Picker、Button、Tag 与图标来源。全部控件可以使用真实 Instance 拼装，Disabled 状态也有对应主组件变体。最终采用该方向，无需修改或复制任何基础组件主定义。
