# 首轮 SVG 系列验证记录

## 测试输入

- 参考图：`assets/source/icon-style-reference.png`
- 业务概念：由执行任务在用户授权下选择六个通用设计开发协作概念。
- 目标：可用于前端页面并可导入 Figma 的独立 SVG。

## 实际产物

- `smart-search.svg`
- `workflow-approved.svg`
- `data-sync.svg`
- `secure-share.svg`
- `component-link.svg`
- `release-ready.svg`

六个 SVG 源文件合计 `2277` 字节，均为可编辑矢量元素，没有位图嵌入、外部引用、滤镜、渐变或文本。

## 验证过程与结果

### 结构合同

执行：

```bash
node scripts/validate-icons.mjs
```

结果：

```text
Validated 6 SVG icons: component-link.svg, data-sync.svg, release-ready.svg, secure-share.svg, smart-search.svg, workflow-approved.svg
```

脚本确认六枚图标与 manifest 一致，并统一使用 `32 × 32`、`viewBox="0 0 32 32"`、`currentColor`、`2px`、圆端和圆角连接。

### XML 与系统渲染

执行：

```bash
find assets/generated -name '*.svg' -exec xmllint --noout {} +
qlmanage -t -s 192 -o /tmp/case01-series-render assets/generated/*.svg
```

结果：六个 SVG 均通过 XML 解析，并由系统预览成功生成缩略图。

### 真实浏览器预览

预览地址：

```text
http://127.0.0.1:4187/preview/
```

验证结果：

- `curl -I` 返回 `HTTP 200 OK`。
- 桌面视口 `1280 × 720` 下显示三列、两行图标网格，页面无横向溢出。
- 移动视口 `390 × 844` 下显示两列网格，文案正常换行，页面宽度保持 `390px`。
- 深色区 SVG 计算颜色为 `rgb(244, 244, 245)`。
- 浅色区 SVG 计算颜色为 `rgb(23, 23, 26)`。
- 两种背景都保留 `stroke="currentColor"`，证明颜色由场景继承。
- 基准图标在 `24px`、`32px` 和 `48px` 三种尺寸下均成功渲染。
- 浏览器控制台没有 warning 或 error。

### 网页配置器交互

在真实浏览器中执行以下组合并读取 SVG 的最终属性：

```text
Theme mode = Light
Stroke width = 3.5px
Line cap = Square
Line join = Bevel
```

验证结果：

- 页面摘要更新为 `Light · 3.5px · square / bevel`。
- 首个预览 SVG 的属性更新为 `stroke-width="3.5"`、`stroke-linecap="square"`、`stroke-linejoin="bevel"`。
- Light 模式背景与图标计算色分别为 `rgb(247, 247, 248)`、`rgb(23, 23, 26)`。
- `Reset` 恢复为 `Dark · 2px · round / round`。
- 桌面视口 `1280 × 720` 下配置区为三列，移动视口 `390 × 844` 下配置区为单列、图标为两列，均无横向溢出。
- 最终控制台 error 日志为空。

### 复制 SVG 到剪贴板

实时预览区为六枚图标分别提供“复制 SVG”按钮。最终浏览器校验使用以下非默认配置：

```text
Stroke width = 3.25px
Line cap = Square
Line join = Miter
```

点击 `smart-search` 的复制按钮后：

- 按钮状态变为“已复制”。
- 剪贴板文本以 `<svg` 开头，并包含标准 SVG `xmlns`。
- 剪贴板包含 `stroke-width="3.25"`、`stroke-linecap="square"`、`stroke-linejoin="miter"`。
- `stroke="currentColor"` 保持不变，便于前端继续继承颜色。
- 页面通过同步 `copy` 事件写入 `text/plain` 与 `text/html`，并保留现代 Clipboard API 作为回退。
- 移动视口仍为两列、六个复制按钮全部存在、无横向溢出；全新验证标签页的控制台 error 日志为空。

剪贴板 SVG 不包含 Figma 内部变量或组件绑定。它可粘贴为可编辑矢量，但变量需要在 Figma 中手动绑定；直接使用本文件中的已绑定组件实例可以保留设计系统关系。

本机 `4173` 端口在本轮验证时已被其他案例占用，因此本案例使用独立的 `4187` 端口；本节的 HTTP 与浏览器证据均来自该地址。

### 视觉修正记录

首次整组预览发现 `component-link` 的纵向占位小于其余图标。只将它的两个组件框从 `14` 单位高调整为 `18` 单位高，并同步调整内部短线位置。其余五枚 SVG 未改动，验证了局部修正不会引发系列无关漂移。

## Figma 写入与组件库验证

目标文件：[5.6 case](https://www.figma.com/design/AIyyw0FWxLScLnKTsMNwuc/5.6-case?node-id=0-1)

本轮通过 Figma Plugin API 将六枚 SVG 作为可编辑矢量主组件写入 `Icon Assets` 页面，并建立变量、Paint Style 和实例替换组件。画布包含：

- Foundations：节点 `10:2`。
- Components / Icon Masters：节点 `11:2`。
- 六个 `32 × 32` 主组件：
  - `Icon/Smart Search`：`12:6`
  - `Icon/Workflow Approved`：`13:9`
  - `Icon/Data Sync`：`14:10`
  - `Icon/Secure Share`：`15:9`
  - `Icon/Component Link`：`16:7`
  - `Icon/Release Ready`：`17:6`
- `Icon/Slot`：节点 `18:2`，提供 `INSTANCE_SWAP` 属性 `Icon#18:0`，默认值指向 `Icon/Smart Search`。

### 变量与样式

- 3 个变量集合：`Icon Primitives`、`Icon Theme`、`Icon Geometry`。
- 15 个变量：5 个基础颜色、5 个语义颜色、3 个尺寸、1 个 keyline、1 个描边宽度。
- 3 个 Paint Style：`Icon/Default`、`Icon/On Dark`、`Icon/Accent`。
- 主组件宽高绑定 `size/default`（`VariableID:5:16`）。
- 所有主图标矢量描边绑定 `Icon/Default` 和 `stroke/default`（`VariableID:5:19`）。
- 语义颜色变量使用明确的 fill/stroke scope；审计确认没有 `ALL_SCOPES`。

### Light / Dark 变量模式

`Icon Theme` 已配置两个 mode：

- `Light`：mode id `5:1`
- `Dark`：mode id `21:0`

五个语义变量在两个 mode 中均使用基础变量别名，未写死重复色值：

| 语义变量 | Light | Dark |
| --- | --- | --- |
| `icon/default` | `neutral/950` | `neutral/050` |
| `icon/on-dark` | `neutral/050` | `neutral/050` |
| `icon/accent` | `purple/500` | `purple/500` |
| `surface/default` | `surface/light` | `surface/dark` |
| `surface/inverse` | `surface/dark` | `surface/light` |

[Icon Assets / Theme Modes](https://www.figma.com/design/AIyyw0FWxLScLnKTsMNwuc/5.6-case?node-id=22-5) 为 `1440 × 340` 的模式预览区。Light 面板 `22:8` 显式使用 mode `5:1`，Dark 面板 `22:46` 显式使用 mode `21:0`。最终自动审计确认两个面板能分别解析出：

```text
Light: icon/default=#17171A, surface/default=#F7F7F8
Dark:  icon/default=#F4F4F5, surface/default=#0E0E11
passed=true
```

### 结构与视觉验收

使用 Figma 读取接口逐个检查主组件，并对完整组件区和整个页面生成截图。最终自动审计结果：

```text
collections=3, variables=15, paintStyles=3
components=7, cards=7
allComponents32=true
allComponentsBoundToDefaultSize=true
sixMastersPresent=true
allMasterStrokesValid=true
slotHasInstanceSwap=true
noAllScopes=true
passed=true
```

完整页面截图中可见 Foundations、六枚主图标和 `Icon/Slot`，未发现裁切、重叠、缺图或标签错位。单组件读取结果同时返回组件描述和 `Icon/Default: #17171A` 样式，证明组件、用途说明与样式均已写入目标文件。

## 人工介入与模型行为

- 用户提供一张组合截图并授权执行任务自行决定业务概念。
- 概念选择、风格规则、SVG 路径、预览页和结构校验均由执行任务完成。
- 用户没有逐枚指定隐喻或路径，也没有在生成过程中进行视觉修正。
- 浏览器整组审查触发了一次有边界的自动局部修正。
- 用户随后提供目标 Figma 文件，并要求建立组件和变量样式；变量结构、组件命名、实例替换模式与画布文档由执行任务完成。
- 全量审计首次只统计到 4 个带统一运行标记的组件；执行任务补齐早先三个组件的共享元数据后再次审计，最终 7 个组件全部通过。
