# 想想的家庭启蒙书架（Xiangxiang Hub & Little Books）

献给想想妈妈和想想的家庭启蒙总入口与两岁半起交互小绘本。纯静态 HTML / CSS / SVG / JS，零广告、无账号、所有偏好与进度仅保存在本机。

- **在线访问**：<https://zyaochen.github.io/xiangxiang/>
- **小小绘本直达**：<https://zyaochen.github.io/xiangxiang/little/>

---

## 这个仓库包含什么

### 1. 幼儿互动游乐场首页 & 父母知识库（`index.html` + `hub-games.js`）
面向 3–6 岁家庭启蒙的统一入口，严格区分**幼儿主舞台**与**父母知识库**：

- **幼儿主舞台（打开即玩）**：
  - 顶部「🌱 小班 / 🌼 中班 / 🚀 大班」阶段一键切换，自动联动陪玩推荐与题型难度；
  - 内置「30 秒亲子交互试玩台」（数感闯关：小班一眼识数/比大小/识图形、中班 10 以内可视加减、大班 20 以内凑十/认钟表/认钱；看图编故事练表达转盘；生活习惯与安全情景闯关；象形识字/大班拼音碰碰卡/小学必背古诗接龙）；
  - 每日好习惯与运动小星星打卡条（纯本机保存）+ 英语磨耳朵四阶动画/儿歌片单；
  - 直达《想想的小小绘本》与全部 6 座主题离线游乐场。
- **父母知识库（页面下方独立分区）**：
  - 小班 / 中班 / 大班 3 年语数英 + 运动兴趣 + 生活安全全景路线图；
  - 6 座已完成分层折叠瘦身的家长电子书知识库与各自 A4 无屏打印中心。

| 场馆 | 主题 | 独立仓库 | 在线游乐场（给孩子） | 电子书（给父母） |
|---|---|---|---|---|
| 🌿 自然万物大百科 | 240 万物词条 · 60 段自然真音效 · 恐龙彩色复原 | [xiangxiang-encyclopedia](https://github.com/zyaochen/xiangxiang-encyclopedia) | [打开游乐场](https://zyaochen.github.io/xiangxiang-encyclopedia/playground/) | [读电子书](https://zyaochen.github.io/xiangxiang-encyclopedia/) |
| 🎠 3–6 岁成长手账 | 120 双语睡前故事（晓晓 / Jenny 有声）· 600 英语词卡 · 200 象形字 | [xiangxiang-3to6](https://github.com/zyaochen/xiangxiang-3to6) | [打开游乐场](https://zyaochen.github.io/xiangxiang-3to6/playground/) | [读电子书](https://zyaochen.github.io/xiangxiang-3to6/) |
| 🌍 世界地图与中国游历馆 | 中国 34 省 + 七大洲 48 国实拍 · 地理之最 · 昼夜小钟 | [xiangxiang-atlas](https://github.com/zyaochen/xiangxiang-atlas) | [打开游乐场](https://zyaochen.github.io/xiangxiang-atlas/playground/) | [读电子书](https://zyaochen.github.io/xiangxiang-atlas/) |
| 🎨 名画、古典乐与亲子手作馆 | 51 幅公版名画 · 42 段古典乐 · 30 张四季手作卡 | [xiangxiang-art-music](https://github.com/zyaochen/xiangxiang-art-music) | [打开游乐场](https://zyaochen.github.io/xiangxiang-art-music/playground/) | [读电子书](https://zyaochen.github.io/xiangxiang-art-music/) |
| 🏙️ 城市运转与生活社会馆 | 12 座社区建筑 · 36 位暖心职业 · 24 道零明火安全食谱 | [xiangxiang-city-life](https://github.com/zyaochen/xiangxiang-city-life) | [打开游乐场](https://zyaochen.github.io/xiangxiang-city-life/playground/) | [读电子书](https://zyaochen.github.io/xiangxiang-city-life/) |
| 🏮 中国文化与时间长河馆 | 12 节日 · 12 生肖 · 60 成语 · 20 神话 · 20 历史 · 24 节气 | [xiangxiang-culture-time](https://github.com/zyaochen/xiangxiang-culture-time) | [打开游乐场](https://zyaochen.github.io/xiangxiang-culture-time/playground/) | [读电子书](https://zyaochen.github.io/xiangxiang-culture-time/) |

### 2. 想想的小小绘本（`little/`，两岁半起）
3 本专为低龄幼童设计的短互动绘本，每页只有一两句短话和一处轻点互动（盖被闭眼、翻遮挡找小兔、点泡泡、穿袜子），全部采用手绘风格纯矢量 SVG（`little/fine.js`），配 3 段真实自然音效（猫呼噜、青蛙叫、猫头鹰），支持 Service Worker 离线访问：

- 《晚安，盖被被》（`goodnight` · 睡前）
- 《小兔，在哪里？》（`peekaboo` · 躲猫猫）
- 《我自己来！》（`myself` · 日常自理）

### 3. A4 无屏打印套装（`print/`）
共 6 份开箱即打的 A4 PDF（位于 `print/pdf/`），其中夜间绘本页面专门使用浅色省墨纸张调色板（`window.XX_PAPER`）：

- **3 本小绘本 PDF**：`goodnight.pdf`、`peekaboo.pdf`、`myself.pdf`
- **3 套实拍认知闪卡 PDF**（共 32 张 CC 许可实拍图）：
  - `animals.pdf`（认动物 · 12 张）
  - `food.pdf`（水果和蔬菜 · 12 张）
  - `vehicles.pdf`（车车和飞机 · 8 张）

---

## 怎么用

### 在线阅读与离线使用
1. 手机或 iPad 浏览器打开 <https://zyaochen.github.io/xiangxiang/>，建议添加到主屏幕。
2. 点进「想想的小小绘本」打开一次即可通过 `little/sw.js` 缓存到本地，飞行模式也能翻看。

### 本地预览
无需安装任何前端构建工具，在仓库根目录起一个静态服务即可：

```bash
python3 -m http.server 8000
# 浏览器打开 http://127.0.0.1:8000/ 或 http://127.0.0.1:8000/little/
```

### 打印纸质版 / 重新生成 PDF
- **直接打印**：下载 `print/pdf/` 下对应的 6 个 PDF 文件双面或单面 A4 打印即可。
- **修改插画或卡片后重打 PDF**（需本机安装 Chrome 与 Python `playwright`）：

```bash
python3 tools/make_pdf.py
```

脚本会起临时本地服务渲染 `print/sheet.html?<item>` 并重新导出全部 6 份 PDF。

---

## 目录结构

```text
.
├── index.html               # 幼儿互动游乐场首页 & 父母知识库总入口
├── hub-games.js             # 首页内置幼儿小游戏、阶段切换、习惯打卡与 3 年路线图逻辑
├── little/                  # 两岁半起《想想的小小绘本》
│   ├── index.html           # 书架与绘本阅读器
│   ├── books.js             # 3 本绘本文案与互动定义
│   ├── fine.js              # 手绘风 SVG 角色与场景（含屏幕/纸张双夜间调色板）
│   ├── art.js               # 基础图形辅助
│   ├── app.js / style.css   # 翻页、点击反馈与音效逻辑
│   ├── sw.js                # 离线缓存 Service Worker
│   ├── audio/               # 3 段开放许可自然音效 MP3
│   └── CREDITS.md           # 音效署名与许可
├── print/                   # A4 打印排版与成品 PDF
│   ├── sheet.html/js/css    # A4 打印排版页（开启省墨纸张调色板）
│   ├── cards.js             # 32 张认知闪卡文案与署名
│   ├── photos/              # 32 张实拍 JPEG 图片
│   ├── pdf/                 # 6 份预生成 A4 PDF
│   └── CREDITS.md           # 图片署名与许可
├── tools/
│   └── make_pdf.py          # 基于 Playwright + Chrome 的 PDF 批量生成脚本
├── docs/finer-art/          # 绘本插画升级前后对比图
└── .github/workflows/
    └── pages.yml            # 推送 main 后自动部署到 GitHub Pages
```

---

## 限制与注意事项

- **跨仓托管**：本仓库只存放总入口首页、`little/` 小小绘本与 `print/` 打印包；六座启蒙馆的电子书与游乐场分别维护在上面表格列出的 6 个独立仓库中。
- **PDF 重建字体依赖**：`tools/make_pdf.py` 建议在 macOS 上运行以使用圆体字 `Yuanti SC`；在 Linux/Windows 缺少该字体时会回退到系统默认无衬线字体，但排版不会出错。
- **浏览器兼容**：离线缓存依赖 Service Worker，音效播放需用户首次点击页面解锁浏览器音频策略。

## 素材署名、许可与隐私

- **开源许可**：本仓库代码与原创静态内容基于 [`LICENSE`](LICENSE)（MIT License）开源。
- **素材署名**：音效与实拍照片均使用 Wikimedia Commons 等开放许可来源，完整作者与协议见 [`little/CREDITS.md`](little/CREDITS.md) 与 [`print/CREDITS.md`](print/CREDITS.md)。
- **隐私承诺**：零第三方统计、零广告、不向任何服务器上传数据；护眼色温与字号等设置仅保存在浏览器 `localStorage`。

## 参与共建

欢迎家长、幼师、插画师与开发者一起完善这套家庭启蒙书架！

- **不写代码也能参与**：直接在 [Issues](https://github.com/zyaochen/xiangxiang/issues/new/choose) 纠错或提新故事/游戏想法，或在 [Discussions](https://github.com/zyaochen/xiangxiang/discussions) 交流陪玩经验。
- **提交代码 / 素材 / 插画**：请先阅读 [`CONTRIBUTING.md`](CONTRIBUTING.md) 了解 7 个仓库分工、SSOT 生成规范、儿童适龄标准与素材版权红线，然后 Fork 提交 Pull Request。
