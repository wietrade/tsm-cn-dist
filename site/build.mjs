import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';

const siteDir = path.dirname(fileURLToPath(import.meta.url));
const repoDir = path.resolve(siteDir, '..');
const contentPath = path.join(siteDir, 'content.md');
const layoutPath = path.join(siteDir, 'layout.html');
const outputPath = path.join(repoDir, 'docs', 'index.html');

const markdown = fs.readFileSync(contentPath, 'utf8');
const layout = fs.readFileSync(layoutPath, 'utf8');
if (!layout.includes('<!-- CONTENT -->')) {
  throw new Error('site/layout.html 缺少 <!-- CONTENT --> 占位符');
}

const contentHtml = marked.parse(markdown, {
  gfm: true,
  mangle: false,
  headerIds: false,
}).trimEnd();

const html = layout.replace('<!-- CONTENT -->', contentHtml);
fs.writeFileSync(outputPath, html, 'utf8');
console.log(`[site] 已生成 ${path.relative(repoDir, outputPath)}（${Buffer.byteLength(html)} 字节）`);
