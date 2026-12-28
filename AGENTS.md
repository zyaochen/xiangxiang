# AGENTS.md — Xiangxiang Hub (`zyaochen/xiangxiang`)

Static, zero-ad, offline-first Chinese early-learning hub (ages 2.5–6): hub landing page (`index.html`, `hub-games.js`), interactive picture books (`little/`), and A4 print kits (`print/`). Six topic pavilions live in sibling repos (`xiangxiang-{3to6,encyclopedia,atlas,art-music,city-life,culture-time}`); see `CONTRIBUTING.md`.

## Hard Rules
- **Workflow**: Work on a feature branch (or fork) and open a PR to `main`. Never push directly to `main`, force-push, or self-merge.
- **Child-appropriate (ages 2.5–6)**: Short, warm, anxiety-free Chinese copy; bright, clear visuals; no scary, adult, or unsafe content.
- **Media licensing**: Every external photo/audio asset must be original, `CC0`, `Public Domain`, or compatible open license (`CC BY` / `CC BY-SA`), stored locally in-repo (no hotlinked CDNs), and credited in `little/CREDITS.md` or `print/CREDITS.md`.
- **Privacy & purity**: Zero analytics, zero ads, zero external tracking fonts or accounts. Preferences stay in `localStorage`.
- **Offline cache & PDFs**: Bump the cache version in `little/sw.js` when changing `little/` assets; re-run `python3 tools/make_pdf.py` if modifying printable books or cards.
- **Clean commits**: Conventional Commits (English); never commit secrets, local absolute paths, or unrelated refactors.

## Required Checks Before Opening a PR
```bash
ruff check tools && ruff format --check tools
for f in hub-games.js little/*.js print/*.js; do node --check "$f"; done
python3 tools/build_voice.py --check
```

## PR Delivery
- Follow `.github/pull_request_template.md` (Why / What / How tested / Risk & Rollback + Checklist).
- For any visual/UI/illustration change, preview in a browser (desktop + tablet/mobile viewport) and attach Before/After screenshots.
- If requirements, age-appropriateness, or asset licensing are ambiguous, stop and ask before editing.
