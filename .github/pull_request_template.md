## Why
<!-- 简述为什么做这次改动，如有对应 Issue 请写 Closes #xxx -->

## What
<!-- 列出主要改动的文件、数据条目或交互变化 -->

## How tested
<!-- 列出本地运行通过的检查命令与浏览器/设备实测结果 -->
- [ ] `ruff check tools && ruff format --check tools`
- [ ] `node --check`（全部修改到的 JS 文件）
- [ ] `python3 tools/build_voice.py --check`（或对应分馆的 `--check` 与单测）
- [ ] 已在浏览器实机预览（涉及视觉/插画/排版改动请附 Before/After 截图）

## Risk & Rollback
<!-- 说明可能的影响范围（例如是否需要刷新 Service Worker 缓存）以及回滚方式 -->

## Checklist
- [ ] 内容符合 2.5–6 岁儿童视角（明亮清晰、无吓人/成人向/焦虑文案）
- [ ] 新增或替换的外部图片/音频均为原创、CC0、Public Domain 或兼容开放许可，并已登记到 `CREDITS.md`（及 `media_manifest.json`）
- [ ] 无广告、无第三方统计脚本、无本机路径或私密链接泄露
- [ ] 若更新了静态缓存资源，已同步递增 `sw.js` 缓存版本
