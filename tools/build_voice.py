#!/usr/bin/env python3
"""Deterministic Xiaoxiao Neural TTS voice builder for Xiangxiang Little Books & Hub.

Synthesizes gentle, warm, mom-like Chinese narration MP3s via Microsoft Edge Neural TTS
(zh-CN-XiaoxiaoNeural, 24 kHz 48 kbps mono MP3) for:
  - 22 pages across the 3 toddler little books (goodnight / peekaboo / myself)
  - 4 warm encouragement clips for the Hub interactive mini-games

Usage:
  uv run --with edge-tts python3 tools/build_voice.py
  python3 tools/build_voice.py --check
"""

from __future__ import annotations

import argparse
import asyncio
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VOICE_DIR = ROOT / "little" / "audio" / "voice"

ZH_VOICE = "zh-CN-XiaoxiaoNeural"

# (filename_stem, text, rate, pitch)
VOICE_CLIPS: list[tuple[str, str, str, str]] = [
    # Book 1: 晚安，盖被被 (soft, slow bedtime lullaby cadence)
    ("goodnight_1", "天黑黑，星星亮。月亮出来啦。", "-18%", "+0Hz"),
    ("goodnight_2", "小猫困了。盖被被，晚安，小猫。", "-18%", "+0Hz"),
    ("goodnight_3", "小熊困了。盖被被，晚安，小熊。", "-18%", "+0Hz"),
    ("goodnight_4", "小青蛙困了。盖被被，晚安，小青蛙。", "-18%", "+0Hz"),
    ("goodnight_5", "猫头鹰不困。他在树上，陪着大家。", "-18%", "+0Hz"),
    ("goodnight_6", "想想也困了。亲亲左边，亲亲右边。", "-18%", "+0Hz"),
    ("goodnight_7", "盖被被，抱抱小兔。晚安，想想。", "-20%", "+0Hz"),
    # Book 2: 小兔，在哪里？ (warm playful peekaboo cadence)
    ("peekaboo_1", "小兔说：来找我呀！一、二、三！", "-10%", "+2Hz"),
    ("peekaboo_2", "在大树后面吗？不是，是小熊！", "-10%", "+2Hz"),
    ("peekaboo_3", "在纸箱里面吗？不是，是小猫！", "-10%", "+2Hz"),
    ("peekaboo_4", "在荷叶下面吗？不是，是小青蛙！", "-10%", "+2Hz"),
    ("peekaboo_5", "在花丛后面吗？不是，是小鸭！", "-10%", "+2Hz"),
    ("peekaboo_6", "咦，两只长耳朵！找到啦，是小兔！", "-10%", "+2Hz"),
    ("peekaboo_7", "大家抱一抱。再玩一次，好吗？", "-12%", "+2Hz"),
    # Book 3: 我自己来！ (gentle encouraging daytime cadence)
    ("myself_1", "早上好！想想说：我自己来！", "-10%", "+2Hz"),
    ("myself_2", "穿袜子。一只，两只。", "-12%", "+2Hz"),
    ("myself_3", "洗小手。搓搓搓，泡泡飞！", "-10%", "+2Hz"),
    ("myself_4", "吃饭饭，啊呜！洒了一点点，没关系。", "-12%", "+2Hz"),
    ("myself_5", "哗啦！积木倒了。想想有点想哭。", "-14%", "+1Hz"),
    ("myself_6", "妈妈说：我在这儿。抱一抱，抱一抱。", "-16%", "+1Hz"),
    ("myself_7", "再来一次。一块，两块，三块！", "-10%", "+2Hz"),
    ("myself_8", "会说我自己来，也会说帮帮我。", "-12%", "+2Hz"),
    # Hub interactive game warm feedback clips
    ("hub_great", "哇！答对啦，想想真聪明，奖励一颗小星星！", "-8%", "+2Hz"),
    ("hub_try", "没关系呀，再想一想，试一试另一个答案吧！", "-10%", "+2Hz"),
    ("hub_star", "太棒啦，今日好习惯又点亮一颗小星星！", "-8%", "+2Hz"),
    ("hub_story", "新故事摇出来啦，快用自己的话讲给爸爸妈妈听吧！", "-10%", "+2Hz"),
]


async def _synth_all(force: bool) -> None:
    import edge_tts

    VOICE_DIR.mkdir(parents=True, exist_ok=True)
    sem = asyncio.Semaphore(4)

    async def _one(stem: str, text: str, rate: str, pitch: str) -> None:
        out = VOICE_DIR / f"{stem}.mp3"
        if out.exists() and out.stat().st_size > 1000 and not force:
            return
        async with sem:
            comm = edge_tts.Communicate(text, ZH_VOICE, rate=rate, pitch=pitch)
            await comm.save(str(out))

    await asyncio.gather(*(_one(*item) for item in VOICE_CLIPS))


def check_all() -> int:
    missing = [
        stem
        for stem, *_ in VOICE_CLIPS
        if not (VOICE_DIR / f"{stem}.mp3").exists()
        or (VOICE_DIR / f"{stem}.mp3").stat().st_size < 1000
    ]
    if missing:
        print(f"MISSING/EMPTY voice clips ({len(missing)}): {missing}", file=sys.stderr)
        return 1
    total_kb = (
        sum((VOICE_DIR / f"{s}.mp3").stat().st_size for s, *_ in VOICE_CLIPS) / 1024
    )
    print(
        f"OK: {len(VOICE_CLIPS)} Xiaoxiao voice clips verified ({total_kb:.1f} KB total)."
    )
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(
        description="Build or check Xiaoxiao neural voice MP3s."
    )
    ap.add_argument(
        "--check", action="store_true", help="Verify all MP3s exist and are non-empty."
    )
    ap.add_argument("--force", action="store_true", help="Re-synthesize all MP3s.")
    args = ap.parse_args()
    if args.check:
        return check_all()
    asyncio.run(_synth_all(force=args.force))
    return check_all()


if __name__ == "__main__":
    raise SystemExit(main())
