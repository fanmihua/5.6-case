import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const generatedDir = path.join(root, "assets", "generated");
const manifest = JSON.parse(await readFile(path.join(generatedDir, "manifest.json"), "utf8"));
const previewSource = await readFile(path.join(root, "preview", "index.html"), "utf8");
const files = (await readdir(generatedDir)).filter((file) => file.endsWith(".svg")).sort();
const expectedFiles = manifest.icons.map((icon) => icon.file).sort();

const errors = [];

if (JSON.stringify(files) !== JSON.stringify(expectedFiles)) {
  errors.push(`SVG 文件与 manifest 不一致：\n实际 ${files.join(", ")}\n预期 ${expectedFiles.join(", ")}`);
}

const requiredAttributes = [
  'width="32"',
  'height="32"',
  'viewBox="0 0 32 32"',
  'fill="none"',
  'stroke="currentColor"',
  'stroke-width="2"',
  'stroke-linecap="round"',
  'stroke-linejoin="round"',
];

const forbiddenElements = ["image", "text", "filter", "linearGradient", "radialGradient", "script", "style"];

for (const file of files) {
  const source = await readFile(path.join(generatedDir, file), "utf8");

  for (const attribute of requiredAttributes) {
    if (!source.includes(attribute)) {
      errors.push(`${file} 缺少统一属性 ${attribute}`);
    }
  }

  for (const element of forbiddenElements) {
    if (new RegExp(`<${element}\\b`, "i").test(source)) {
      errors.push(`${file} 包含不允许的 <${element}> 元素`);
    }
  }

  if (/href\s*=|url\s*\(/i.test(source)) {
    errors.push(`${file} 包含外部资源引用`);
  }
}

const requiredPreviewFeatures = [
  'data-mode="dark"',
  'data-mode="light"',
  "data-stroke-width",
  "data-line-cap",
  "data-line-join",
  "data-copy-svg",
  "writeSvgWithCopyEvent",
  "writeSvgToClipboard",
  '"text/plain": new Blob',
  '"text/html": new Blob',
  'svg.setAttribute("stroke-width"',
  'svg.setAttribute("stroke-linecap"',
  'svg.setAttribute("stroke-linejoin"',
];

for (const feature of requiredPreviewFeatures) {
  if (!previewSource.includes(feature)) {
    errors.push(`预览页缺少可配置能力：${feature}`);
  }
}

if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Validated ${files.length} SVG icons: ${files.join(", ")}`);
}
