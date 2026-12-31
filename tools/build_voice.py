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
    # Book 4: 刷牙洗澡噗噗泡 (gentle playful bath-time cadence)
    ("bath_1", "挤一点点草莓牙膏，小牙刷准备好了！", "-10%", "+2Hz"),
    ("bath_2", "刷刷门牙，刷刷大牙，小牙齿亮晶晶！", "-10%", "+2Hz"),
    ("bath_3", "咕噜咕噜，吐出来，小嘴巴香喷喷！", "-10%", "+2Hz"),
    ("bath_4", "跳进暖暖浴缸里，小黄鸭也来陪洗啦！", "-12%", "+2Hz"),
    ("bath_5", "噗噗噗，泡泡满天飞，戳破它！啵、啵、啵！", "-10%", "+2Hz"),
    ("bath_6", "大毛巾包成小鸭鸭，擦擦头，擦擦脚。", "-14%", "+1Hz"),
    ("bath_7", "香香软软去睡觉，妈妈亲亲小脸蛋！", "-16%", "+0Hz"),
    # Book 5: 彩虹水果咔嚓嚓 (cheerful sensory snack cadence)
    ("fruits_1", "红红的草莓像爱心，点一下，甜滋滋！", "-10%", "+2Hz"),
    ("fruits_2", "弯弯的香蕉像月亮，剥开来，软绵绵！", "-10%", "+2Hz"),
    ("fruits_3", "绿皮红瓤大西瓜，咔嚓一口，汁多多！", "-10%", "+2Hz"),
    ("fruits_4", "圆圆的橘子像太阳，滚呀滚，酸酸甜甜！", "-10%", "+2Hz"),
    ("fruits_5", "一串紫葡萄亮晶晶，一颗两颗数不清！", "-10%", "+2Hz"),
    ("fruits_6", "红黄绿橙紫都在这，拼一盘彩虹水果吧！", "-10%", "+2Hz"),
    ("fruits_7", "啊呜一口吃光光，小肚子真开心！", "-10%", "+2Hz"),
    # Book 6: 滴滴叭叭去哪里？ (lively onomatopoeia cadence)
    ("vehicles_1", "小红车，滴滴滴！轱辘转呀去公园。", "-10%", "+2Hz"),
    ("vehicles_2", "消防车，呜哇呜哇！跑得快，来帮忙！", "-10%", "+2Hz"),
    ("vehicles_3", "小火车，呜，咔嚓咔嚓，长长队伍过山洞！", "-10%", "+2Hz"),
    ("vehicles_4", "大飞机，呼，飞上天，穿过软软白云朵！", "-10%", "+2Hz"),
    ("vehicles_5", "小帆船，哗啦啦，顺着海风摇呀摇。", "-12%", "+1Hz"),
    ("vehicles_6", "车车停在窗外面，是谁坐在里面呀？", "-10%", "+2Hz"),
    ("vehicles_7", "玩了一圈回家啦，明天再去兜风吧！", "-12%", "+1Hz"),
    # Book 7: 生气的小乌云飞走啦 (calm soothing emotion-regulation cadence)
    ("emotions_1", "头顶飘来小乌云，想想现在有点气。", "-14%", "+0Hz"),
    ("emotions_2", "气呼呼，跺跺脚！咚、咚、咚，不打人。", "-12%", "+1Hz"),
    ("emotions_3", "深深吸一口草莓香，呼，把乌云吹走！", "-16%", "+0Hz"),
    ("emotions_4", "点一点，吹个大泡泡，烦恼装进泡泡里！", "-14%", "+1Hz"),
    ("emotions_5", "小乌云飘远啦，大太阳探出头！", "-12%", "+2Hz"),
    ("emotions_6", "妈妈张开大臂弯，抱一抱，心软软。", "-16%", "+0Hz"),
    ("emotions_7", "生气也没关系，吹吹泡泡就会好！", "-14%", "+1Hz"),
    # Book 8: 春风夏雨秋叶冬雪 (poetic nature sensory cadence)
    ("seasons_1", "春风轻轻吹过来，点一点，花朵开啦！", "-12%", "+2Hz"),
    ("seasons_2", "夏天云朵鼓鼓的，滴答滴答下小雨！", "-12%", "+1Hz"),
    ("seasons_3", "小青蛙最爱夏天雨，跳上荷叶呱呱唱！", "-10%", "+2Hz"),
    ("seasons_4", "秋天大树换新衣，红枫叶呀转圈落！", "-12%", "+1Hz"),
    ("seasons_5", "冬天飘下白雪花，冰冰凉，软绵绵！", "-14%", "+1Hz"),
    ("seasons_6", "滚两个圆圆大雪球，堆个笑眯眯小雪人！", "-12%", "+2Hz"),
    ("seasons_7", "春夏秋冬都好玩，爸爸妈妈陪着看！", "-12%", "+1Hz"),
    # Book 9: 一二三，数一数！ (clear rhythmic counting cadence)
    ("counting_1", "一！一轮暖暖大太阳，照得草地亮堂堂。", "-12%", "+2Hz"),
    ("counting_2", "二！两只长长小兔耳，竖起来，听风声。", "-12%", "+2Hz"),
    ("counting_3", "三！三条金色小鲤鱼，池塘里，吐泡泡。", "-12%", "+2Hz"),
    ("counting_4", "四！四朵香香小红花，点一朵，香一朵。", "-12%", "+2Hz"),
    ("counting_5", "五！五颗闪闪小星星，挂在天空眨眼睛。", "-12%", "+2Hz"),
    ("counting_6", "一、二、三、四、五，五位好朋友都来啦！", "-12%", "+2Hz"),
    ("counting_7", "想想的小手真灵巧，拍拍五下表扬你！", "-10%", "+2Hz"),
    # Hub interactive game warm feedback clips
    ("hub_great", "哇！答对啦，想想真聪明，奖励一颗小星星！", "-8%", "+2Hz"),
    ("hub_try", "没关系呀，再想一想，试一试另一个答案吧！", "-10%", "+2Hz"),
    ("hub_star", "太棒啦，今日好习惯又点亮一颗小星星！", "-8%", "+2Hz"),
    ("hub_story", "新故事摇出来啦，快用自己的话讲给爸爸妈妈听吧！", "-10%", "+2Hz"),
]


async def _synth_all(force: bool) -> None:
    import edge_tts

    VOICE_DIR.mkdir(parents=True, exist_ok=True)
    sem = asyncio.Semaphore(2)

    async def _one(stem: str, text: str, rate: str, pitch: str) -> None:
        out = VOICE_DIR / f"{stem}.mp3"
        if out.exists() and out.stat().st_size > 1000 and not force:
            return
        tmp = out.with_suffix(".mp3.tmp")
        async with sem:
            for attempt in range(4):
                try:
                    comm = edge_tts.Communicate(text, ZH_VOICE, rate=rate, pitch=pitch)
                    await comm.save(str(tmp))
                    if tmp.exists() and tmp.stat().st_size > 1000:
                        tmp.replace(out)
                        return
                except Exception:  # noqa: BLE001
                    tmp.unlink(missing_ok=True)
                    if attempt == 3:
                        raise
                await asyncio.sleep(1.0 * (attempt + 1))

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
