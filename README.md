![AI Atlas](.github/cover.jpg)

# AI Atlas · AI 宇宙图谱

[![Atlas data](https://github.com/qianrong0709/ai-atlas-web/actions/workflows/checks.yml/badge.svg?branch=main)](https://github.com/qianrong0709/ai-atlas-web/actions/workflows/checks.yml) · [Contributing](CONTRIBUTING.md)

Explore AI models and tools through a bilingual graph, timeline, and AI for Science directory. Both Chinese and English editions run offline as self-contained HTML files.

**[中文版 / Chinese](https://qianrong0709.github.io/ai-atlas-web/)** · **[English version](https://qianrong0709.github.io/ai-atlas-web/en.html)**

[知识图谱](https://qianrong0709.github.io/ai-atlas-web/#graph) · [星图模式](https://qianrong0709.github.io/ai-atlas-web/#stars) · [AI for Science](https://qianrong0709.github.io/ai-atlas-web/#science) · [模型时间轴](https://qianrong0709.github.io/ai-atlas-web/#time)

一个可离线浏览的中文 AI 模型与工具目录。收录 545 个条目，涵盖 8 个领域，其中 AI for Science 专区提供 14 个研究方向的 107 项资源。

## 离线使用

下载 `index.html`（中文）或 `en.html`（English），用桌面浏览器打开即可。每个文件均内嵌脚本、数据和图标，无需安装依赖或启动服务器。若需要离线切换语言，请把两个文件保存到同一目录。在线两种语言共用收藏。

Download either `index.html` (Chinese) or `en.html` (English) for standalone offline use. Save both in the same folder to switch languages offline. The hosted editions share favorites.

- 在「知识图谱」中拖动节点或画布，用滚轮或双指缩放。点击节点展开关联，按 Esc 返回全图。
- 选择「星图模式」逐层浏览，或使用搜索框定位模型。按 ⌘ K 或 Ctrl K 聚焦搜索框。
- 点击卡片上的对比按钮，选择 2 至 4 个条目。收藏保存在当前浏览器中。

## 数据说明

本版为 2026 年 12 月 15 日的目录快照。模型家族、具体型号、应用、框架与评测资源分别计数。知识图谱连线表示条目共享的目录标签。时间轴区分服务型号记录与论文首次提交日期。

部分型号资料来自 [Models.dev](https://models.dev/)，部分评测参考 [Artificial Analysis](https://artificialanalysis.ai/leaderboards/models)。版本、价格与使用条件请以对应项目的官方资料为准。

图标来自 [Lobe Icons](https://github.com/lobehub/lobe-icons)，MIT 许可声明已保留在 HTML 内。各商标属于其权利人。

## Localization / 本地化维护

The Chinese page is canonical. English translations of catalog fields and UI text are stored in `locales/en.json`. Run `node scripts/build-locales.mjs` to regenerate `en.html`, and `node scripts/build-locales.mjs --check` to check synchronization. New Chinese catalog text requires an English translation; identifiers and source links are preserved.
