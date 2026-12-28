# 参与共建指南（Contributing Guide）

欢迎爸爸妈妈、幼师、插画师与开发者一起完善**想想的家庭启蒙书架**系列！这是一套面向 **2.5–6 岁（小班 / 中班 / 大班）** 的纯静态家庭启蒙项目，坚持**零广告、零账号、离线可用、儿童视角优先**。

---

## 一、怎么参与（按角色选入口）

| 你的角色 | 推荐参与方式 | 是否需要写代码 |
|---|---|---|
| **家长 / 幼师 / 提想法** | 直接在本仓库开 [Issue](https://github.com/zyaochen/xiangxiang/issues/new/choose) 或在 [Discussions](https://github.com/zyaochen/xiangxiang/discussions) 发帖（报错、纠错字、提新故事/小游戏建议、反馈孩子实际体验） | 不需要 |
| **首次 / 偶尔技术贡献者** | **Fork 对应仓库 → 新建分支 → 本地自检 → 提 Pull Request** | 需要 |
| **长期核心共建者** | 稳定提交多次 PR 后，可按单个分馆仓库商议协同维护权限（同样走 PR + Review 合入） | 需要 |

> **建议先沟通再大改**：除错别字修复或明显 Bug 外，新增绘本、替换素材或改动游戏玩法前，请先在主仓开 Issue 对齐选题、适龄性与素材版权，避免返工。

---

## 二、7 个仓库分工导航

不知道改哪里时，先统一在主仓 `xiangxiang` 提 Issue，维护者会帮你定位到具体仓库：

| 仓库 | 负责内容 | 在线预览 |
|---|---|---|
| [`xiangxiang`](https://github.com/zyaochen/xiangxiang)（主仓） | 家庭启蒙总入口首页、30 秒试玩台、两岁半起《想想的小小绘本》、A4 打印套装 | [打开首页](https://zyaochen.github.io/xiangxiang/) |
| [`xiangxiang-3to6`](https://github.com/zyaochen/xiangxiang-3to6) | 3–6 岁成长手账：120 双语睡前故事（有声）、600 英语词卡、200 象形字 | [打开游乐场](https://zyaochen.github.io/xiangxiang-3to6/playground/) |
| [`xiangxiang-encyclopedia`](https://github.com/zyaochen/xiangxiang-encyclopedia) | 自然万物大百科：240 词条、60 段自然真音效、恐龙彩色复原 | [打开游乐场](https://zyaochen.github.io/xiangxiang-encyclopedia/playground/) |
| [`xiangxiang-atlas`](https://github.com/zyaochen/xiangxiang-atlas) | 世界地图与中国游历馆：中国 34 省 + 七大洲 48 国实拍、地理之最、昼夜小钟 | [打开游乐场](https://zyaochen.github.io/xiangxiang-atlas/playground/) |
| [`xiangxiang-art-music`](https://github.com/zyaochen/xiangxiang-art-music) | 名画、古典乐与亲子手作馆：51 幅公版名画、42 段古典乐、30 张四季手作卡 | [打开游乐场](https://zyaochen.github.io/xiangxiang-art-music/playground/) |
| [`xiangxiang-city-life`](https://github.com/zyaochen/xiangxiang-city-life) | 城市运转与生活社会馆：12 座社区建筑、36 位暖心职业、24 道零明火安全食谱 | [打开游乐场](https://zyaochen.github.io/xiangxiang-city-life/playground/) |
| [`xiangxiang-culture-time`](https://github.com/zyaochen/xiangxiang-culture-time) | 中国文化与时间长河馆：12 节日、12 生肖、60 成语、20 神话、20 历史、24 节气 | [打开游乐场](https://zyaochen.github.io/xiangxiang-culture-time/playground/) |

---

## 三、儿童适龄与素材版权红线（必读）

1. **儿童视角优先（2.5–6 岁）**
   - 文案简短、温暖、朗朗上口，不制造育儿焦虑；
   - 画面色彩明亮、主体清晰，长卷或竖图应裁切为核心满幅局部，避免在手机/平板里缩成细条或留大白边；
   - 不包含恐怖、暴力、成人向或危险模仿内容（如明火操作、尖锐工具独立使用等）。
2. **严格的素材版权合规**
   - 新增或替换的照片、名画、音乐、自然音效，**必须**为个人原创、`CC0`、`Public Domain`（公有领域）或可免费再分发的开放许可（如 `CC BY` / `CC BY-SA`）；
   - 必须在对应仓库的 `data/media_manifest.json`（含 `source_url`、`license`、`author`、`sha256`）与 `CREDITS.md` 中如实登记署名与来源链接；
   - **禁止**使用无明确授权的网络图片、有水印素材或第三方外链图床（全部资源需随仓离线托管）。
3. **隐私与纯静态原则**
   - 不引入第三方统计脚本、广告、外部追踪字体或账号体系；学习进度与护眼设置仅保存在本机 `localStorage`。

---

## 四、开发流程与单一数据源（SSOT）约定

### 1. Fork 与分支
```bash
git clone https://github.com/<你的用户名>/<目标仓库>.git
cd <目标仓库>
git checkout -b feat/<简短英文主题>   # 或 fix/ / docs/ / content/
```

### 2. 不要直接手改生成产物
- **6 座分馆仓库**采用单一数据源（SSOT）流水线：
  - 修改内容请编辑 `data/*.json` 与 `tools/` 下的脚本；
  - 随后运行 `python3 tools/sync_data.py`（如改动插画或词卡 SVG，同时运行 `python3 tools/build_figures.py` 等脚本）自动重新生成 `book/*.md`、`playground/data.js` 与 SVG 资源；
  - 直接手改生成文件会被 CI 中的 `--check` 门禁拦截。
- **离线缓存刷新**：若更新了静态图片、音频或 JS/CSS 资源，请同步递增对应 `sw.js` 中的缓存版本号（如 `v7` → `v8`）。

### 3. 提交前本地自检

**主仓 `xiangxiang`**：
```bash
ruff check tools && ruff format --check tools
for f in hub-games.js little/*.js print/*.js; do node --check "$f"; done
python3 tools/build_voice.py --check
# 若修改了 little/ 绘本或 print/ 闪卡，需重新导出 PDF：
# python3 tools/make_pdf.py
```

**6 座分馆仓库**（以各仓 `.github/workflows/check.yml` 为准）：
```bash
ruff check tools docs-site && ruff format --check tools docs-site
python3 -m unittest discover -s tools
python3 -m unittest discover -s docs-site
node --check playground/*.js
python3 tools/build_figures.py --check
python3 tools/sync_data.py --check
python3 tools/check_book.py --all
# 含音视频/图片资源的分馆请一并运行对应的 fetch_media.py / fetch_audio.py / fetch_xx_reader.py --check
# 若安装了 mkdocs，建议本地跑一遍严格构建：
# mkdocs build --strict
```

### 4. 提交规范与 PR 要求
- Commit 信息请尽量遵循 [Conventional Commits](https://www.conventionalcommits.org/)（例如 `feat: ...`、`fix: ...`、`content: ...`、`docs: ...`）。
- 提 PR 时请完整填写 PR 模板（变更原因、改动内容、测试结果、风险与回滚）。
- **涉及页面、插画、名画或排版改动时，务必在 PR 描述中附 Before/After 截图**，方便维护者从小朋友视角核对展示效果。

---

## 五、开源许可

- 本系列 7 个仓库的代码与原创静态内容默认基于各仓库根目录 [`LICENSE`](LICENSE)（**MIT License**）开源；
- 各仓库引用的第三方开放许可图片、博物馆公版作品、古典乐与自然音效均保留其原始许可与作者署名，详见各仓库的 `CREDITS.md`（主仓见 `little/CREDITS.md` 与 `print/CREDITS.md`）。
- 向本系列仓库提交 Pull Request，即表示你确认所提交的原创内容可按对应仓库 `LICENSE` 开源，且所有外部素材均已合法合规署名。
