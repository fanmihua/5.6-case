# 图标资产使用说明

## 交付内容

- `assets/source/icon-style-reference.png`：用户提供的风格参考截图。
- `assets/generated/*.svg`：六枚独立 SVG 图标。
- `assets/generated/manifest.json`：图标名称、业务含义和统一规格。
- `docs/style-analysis.md`：从截图提取的视觉规则和本轮生成约束。
- `preview/index.html`：支持浅色/深色、描边粗细、线帽和转角配置的实时 SVG 预览。
- `scripts/validate-icons.mjs`：零依赖结构校验脚本。
- [Figma 文件](https://www.figma.com/design/AIyyw0FWxLScLnKTsMNwuc/5.6-case?node-id=0-1)：变量、Paint Style、六个主组件和 `Icon/Slot`。

## SVG 统一接口

所有图标均使用以下根规格：

```xml
<svg
  width="32"
  height="32"
  viewBox="0 0 32 32"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
```

## 前端使用

推荐将 SVG 以内联方式或通过项目现有的 SVG-to-component 工具导入，这样 `currentColor` 会跟随文本颜色：

```html
<span style="color: #6d5ce7">
  <!-- 在这里内联任意一枚 SVG -->
</span>
```

如果使用 `<img src="...">`，SVG 会按独立文档渲染，外层 `color` 不会传入。需要动态换色时，请使用内联 SVG、SVG 组件或 CSS mask。

图标用于操作按钮时，由业务组件提供可访问名称；纯装饰场景应由业务组件设置 `aria-hidden="true"`。

## Figma 使用

六枚图标已经写入目标文件的 `Icon Assets` 页面，主组件位于 [Components / Icon Masters](https://www.figma.com/design/AIyyw0FWxLScLnKTsMNwuc/5.6-case?node-id=11-2)。

- 直接使用 `Icon/*` 主组件创建实例。
- 通用业务组件优先嵌套 `Icon/Slot`，然后通过 `Icon` 实例替换属性选择具体图标。
- 默认尺寸、描边宽度和语义颜色分别绑定 `size/default`、`stroke/default` 和 `icon/default`。
- `Icon Theme` 提供 `Light`、`Dark` 两个 mode；`icon/default`、`surface/default` 等语义变量会随 mode 解析到对应基础色。
- [Theme Modes 预览区](https://www.figma.com/design/AIyyw0FWxLScLnKTsMNwuc/5.6-case?node-id=22-5) 同时展示两个 mode，两个面板分别设置了显式变量 mode。
- 固定深色容器可使用 `Icon/On Dark`，强调场景使用 `Icon/Accent`。
- 需要在其他文件复用时，先在 Figma 中发布或启用该文件的组件库；本轮已完成当前文件内的可编辑组件与变量结构，没有执行团队库发布。

本地 SVG 仍可单独导入其他文件。它们未包含位图、滤镜、渐变、文本或外部资源，Figma 会解析为可编辑矢量。

## 本地预览与可配置项

在案例目录启动任意静态服务器，例如：

```bash
python3 -m http.server 4187
```

然后访问：

```text
http://127.0.0.1:4187/preview/
```

预览页可直接调整：

- `Theme mode`：Dark / Light。
- `Stroke width`：`1–4px`，步进 `0.25px`。
- `Line cap`：Round / Square / Butt。
- `Line join`：Round / Bevel / Miter。

这些配置通过标准 SVG 属性实时生效，可直接映射到前端组件 props。这里的“圆角”控制描边的 `stroke-linecap` 和 `stroke-linejoin`；路径、矩形等图形本身的几何圆角仍由 SVG 源路径决定，避免运行时改变图标轮廓语义。

每枚实时预览图标都提供“复制 SVG”按钮。复制内容会保留当前描边粗细、line cap、line join 和 `currentColor`，并同时写入剪贴板的 `text/plain` 与 `text/html` 数据，便于粘贴到 Figma 或代码编辑器。

网页复制的是标准 SVG，不包含 Figma 文件内部的变量 ID、Paint Style 或组件引用。粘贴到 Figma 后通常需要手动绑定 `icon/default`、`stroke/default` 等变量；需要自动保留绑定时，应直接从本文件使用已建立的 `Icon/*` 或 `Icon/Slot` 组件实例。

## 校验

```bash
node scripts/validate-icons.mjs
find assets/generated -name '*.svg' -exec xmllint --noout {} +
```
