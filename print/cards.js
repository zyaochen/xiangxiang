// Picture cards for toddlers. `ask` is one small thing to do together.
const DECKS = [
  {
    "id": "animals",
    "title": "认动物",
    "cards": [
      {
        "id": "giant-panda",
        "name": "大熊猫",
        "ask": "学一学：抱着竹子，咔嚓咔嚓",
        "credit": "J. Patrick Fischer · CC BY-SA 3.0"
      },
      {
        "id": "asian-elephant",
        "name": "大象",
        "ask": "比一比：用胳膊当长鼻子",
        "credit": "Yathin S Krishnappa · CC BY-SA 3.0"
      },
      {
        "id": "giraffe",
        "name": "长颈鹿",
        "ask": "踮起脚，看谁的脖子长",
        "credit": "Hans Hillewaert · CC BY-SA 3.0"
      },
      {
        "id": "zebra",
        "name": "斑马",
        "ask": "找一找：黑条条，白条条",
        "credit": "Yathin S Krishnappa · CC BY-SA 3.0"
      },
      {
        "id": "rabbit",
        "name": "小兔",
        "ask": "跳一跳：两只脚一起蹦",
        "credit": "JM Ligero Loarte · CC BY 3.0"
      },
      {
        "id": "domestic-cat",
        "name": "小猫",
        "ask": "学一学：喵——",
        "credit": "Karin Langner-Bahmann · CC BY-SA 3.0"
      },
      {
        "id": "emperor-penguin",
        "name": "企鹅",
        "ask": "走一走：左摇摇，右摆摆",
        "credit": "Ian Duffy from UK · CC BY 2.0"
      },
      {
        "id": "owl",
        "name": "猫头鹰",
        "ask": "睁大眼睛，再慢慢闭上",
        "credit": "Carlos Delgado · CC BY-SA 4.0"
      },
      {
        "id": "green-sea-turtle",
        "name": "海龟",
        "ask": "慢慢地，划一划水",
        "credit": "Charles J. Sharp · CC BY-SA 4.0"
      },
      {
        "id": "mute-swan",
        "name": "天鹅",
        "ask": "把脖子弯成一个 2",
        "credit": "Sanchezn · CC BY-SA 3.0"
      },
      {
        "id": "cabbage-white-butterfly",
        "name": "蝴蝶",
        "ask": "扇一扇小翅膀",
        "credit": "Sarefo · CC BY-SA 3.0"
      },
      {
        "id": "seven-spot-ladybug",
        "name": "七星瓢虫",
        "ask": "数一数背上的黑点点",
        "credit": "Dominik Stodulski · CC BY-SA 3.0"
      }
    ]
  },
  {
    "id": "food",
    "title": "水果和蔬菜",
    "cards": [
      {
        "id": "apple",
        "name": "苹果",
        "ask": "摸一摸家里的苹果，滑不滑？",
        "credit": "Evan-Amos · CC0"
      },
      {
        "id": "banana",
        "name": "香蕉",
        "ask": "我来剥皮，你来咬一口",
        "credit": "Evan-Amos · CC BY-SA 3.0"
      },
      {
        "id": "strawberry",
        "name": "草莓",
        "ask": "什么颜色？红红的",
        "credit": "Ivar Leidus · CC BY-SA 4.0"
      },
      {
        "id": "watermelon",
        "name": "西瓜",
        "ask": "拍一拍，咚咚咚",
        "credit": "Fred Hsu · CC BY-SA 3.0"
      },
      {
        "id": "sweet-orange",
        "name": "橙子",
        "ask": "闻一闻，香不香？",
        "credit": "Evan-Amos · CC BY-SA 3.0"
      },
      {
        "id": "grape",
        "name": "葡萄",
        "ask": "一颗，两颗，三颗",
        "credit": "Vyacheslav Argenberg · CC BY 4.0"
      },
      {
        "id": "carrot",
        "name": "胡萝卜",
        "ask": "小兔也爱吃",
        "credit": "Evan-Amos · Public domain"
      },
      {
        "id": "tomato",
        "name": "番茄",
        "ask": "圆圆的，红红的",
        "credit": "Softeis · CC BY-SA 3.0"
      },
      {
        "id": "corn",
        "name": "玉米",
        "ask": "一粒一粒，排排坐",
        "credit": "The original Uploader was wstoakLL at English Wikipedia · Public domain"
      },
      {
        "id": "cucumber",
        "name": "黄瓜",
        "ask": "听一听，咬起来脆脆的",
        "credit": "Stephen Ausmus, USDA ARS · Public domain"
      },
      {
        "id": "pumpkin",
        "name": "南瓜",
        "ask": "抱一抱，好重呀",
        "credit": "Infrogmation of New Orleans · CC BY-SA 3.0"
      },
      {
        "id": "eggplant",
        "name": "茄子",
        "ask": "什么颜色？紫紫的",
        "credit": "Joydeep · CC BY-SA 3.0"
      }
    ]
  },
  {
    "id": "vehicles",
    "title": "车车和飞机",
    "cards": [
      {
        "id": "fire-engine",
        "name": "消防车",
        "ask": "学一学：呜哇——呜哇——",
        "credit": "William Murphy · CC BY-SA 2.0"
      },
      {
        "id": "ambulance",
        "name": "救护车",
        "ask": "我们给它让让路",
        "credit": "AleWi · CC BY-SA 4.0"
      },
      {
        "id": "police-car",
        "name": "警车",
        "ask": "看到了，挥挥手",
        "credit": "Raymond Wambsgans · CC BY 2.0"
      },
      {
        "id": "excavator",
        "name": "挖掘机",
        "ask": "用小手当铲子，挖一挖",
        "credit": "kallerna · CC BY-SA 4.0"
      },
      {
        "id": "garbage-truck",
        "name": "垃圾车",
        "ask": "谢谢你，把垃圾带走",
        "credit": "Bdonjc · CC BY-SA 4.0"
      },
      {
        "id": "high-speed-rail",
        "name": "高铁",
        "ask": "呼——开得真快",
        "credit": "Samson Ng . D201@EAL · CC BY-SA 4.0"
      },
      {
        "id": "airliner",
        "name": "飞机",
        "ask": "张开胳膊，飞一圈",
        "credit": "G B_NZ · CC BY-SA 2.0"
      },
      {
        "id": "helicopter",
        "name": "直升机",
        "ask": "伸出手，转圈圈",
        "credit": "Fly45yt · CC BY 4.0"
      }
    ]
  }
];
