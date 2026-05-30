const puzzles = [
  {
    id: "rainy-13th-floor",
    title: "雨天的十三楼",
    difficulty: "新手",
    categories: ["新手", "经典", "日常反转"],
    preview: "小林每天坐电梯回家，却总是在十二楼下电梯再爬一层。只有下雨天，他才能直接到十三楼。",
    surface:
      "小林住在十三楼。晴天时，他每天只能坐电梯到十二楼，然后走楼梯回家。可一到下雨天，他就能坐电梯直接到十三楼。为什么？",
    solution:
      "小林个子很矮，晴天时按不到十三楼的按钮，只能按到十二楼。下雨天他带伞，可以用伞尖按到十三楼按钮，所以能直接到家。",
    facts: [
      {
        id: "short",
        answer: "是",
        required: true,
        keywords: ["矮", "个子", "身高", "够不到", "按不到"],
        contradictions: ["很高", "巨人"],
      },
      {
        id: "button",
        answer: "是",
        required: true,
        keywords: ["按钮", "电梯按钮", "十三楼", "13楼", "按键"],
        contradictions: ["电梯坏", "停电"],
      },
      {
        id: "umbrella",
        answer: "是",
        required: true,
        keywords: ["伞", "雨伞", "伞尖", "下雨", "雨天"],
        contradictions: ["别人帮他"],
      },
      {
        id: "not-forbidden",
        answer: "不是",
        required: false,
        keywords: ["禁止", "诅咒", "闹鬼", "物业"],
      },
    ],
  },
  {
    id: "snow-without-footprints",
    title: "没有脚印的雪地",
    difficulty: "新手",
    categories: ["新手", "经典", "脑洞大开"],
    preview: "雪地中央有两具死者，周围没有脚印，只剩一滩水和一些碎玻璃。",
    surface:
      "雪地中央有两具死者，周围没有任何脚印。旁边只有一滩水和一些碎玻璃。发生了什么？",
    solution:
      "所谓死者不是人，而是两条鱼。鱼缸从窗边或桌上掉到雪地里摔碎，水流了出来，鱼死在雪地上，所以周围没有人的脚印。",
    facts: [
      {
        id: "not-human",
        answer: "不是",
        required: true,
        keywords: ["人", "人类", "尸体", "死者是人"],
        solveTerms: ["不是人", "鱼"],
        contradictions: ["被杀", "谋杀"],
      },
      {
        id: "fish",
        answer: "是",
        required: true,
        keywords: ["鱼", "金鱼", "宠物鱼", "两条鱼"],
        contradictions: ["鸟", "猫", "狗"],
      },
      {
        id: "fish-tank",
        answer: "是",
        required: true,
        keywords: ["鱼缸", "玻璃缸", "水族箱", "碎玻璃"],
        contradictions: ["枪", "刀"],
      },
      {
        id: "fall",
        answer: "是",
        required: true,
        keywords: ["掉", "摔", "落下", "摔碎", "从高处"],
        contradictions: ["自己走"],
      },
    ],
  },
  {
    id: "last-photo",
    title: "迟到的合照",
    difficulty: "重推理",
    categories: ["重推理", "温情", "反转"],
    preview: "女孩收到一张多年后的合照，照片里每个人都在笑，只有她哭了。",
    surface:
      "女孩收到一张多年后才寄到的合照。照片里所有人都笑得很开心，只有她看完后哭了。她并没有被照片吓到，为什么？",
    solution:
      "那是一张她小时候和家人的合照。照片多年后才被找回或寄到，而照片里的人有些已经离世。她哭不是因为恐惧，而是因为终于看到了遗失的珍贵回忆。",
    facts: [
      {
        id: "old-photo",
        answer: "是",
        required: true,
        keywords: ["旧照片", "小时候", "童年", "多年以前", "以前拍的"],
        contradictions: ["未来照片"],
      },
      {
        id: "family",
        answer: "是",
        required: true,
        keywords: ["家人", "亲人", "父母", "全家", "合照"],
        contradictions: ["陌生人"],
      },
      {
        id: "lost",
        answer: "是",
        required: true,
        keywords: ["丢失", "遗失", "找回", "迟到", "多年后"],
        contradictions: ["刚拍的"],
      },
      {
        id: "not-scared",
        answer: "不是",
        required: false,
        keywords: ["鬼", "灵异", "吓", "恐怖"],
      },
      {
        id: "passed",
        answer: "是或不是",
        required: true,
        keywords: ["去世", "离世", "不在了", "死亡", "还活着"],
        contradictions: ["所有人都还在"],
      },
    ],
  },
  {
    id: "restaurant-bill",
    title: "没人点的晚餐",
    difficulty: "重推理",
    categories: ["重推理", "悬疑", "日常反转"],
    preview: "餐厅里没有客人，却打印出一张账单。老板看完账单后立刻报警。",
    surface:
      "深夜，餐厅已经没有客人。收银机突然打印出一张账单，老板看了一眼账单后立刻报警。为什么？",
    solution:
      "账单不是新客人点餐，而是系统打印了之前未结算或被隐藏的订单。账单上的桌号或备注暴露出店里曾有人被困、求救或发生异常，老板意识到可能有人还在店内或后厨，所以报警。",
    facts: [
      {
        id: "not-new-customer",
        answer: "不是",
        required: true,
        keywords: ["新客人", "有人点餐", "刚来的客人", "外卖"],
        solveTerms: ["不是新客人", "旧订单", "未结算"],
      },
      {
        id: "bill-clue",
        answer: "是",
        required: true,
        keywords: ["账单", "小票", "备注", "桌号", "订单"],
        contradictions: ["广告"],
      },
      {
        id: "help",
        answer: "是",
        required: true,
        keywords: ["求救", "被困", "报警", "危险", "后厨", "店内"],
        contradictions: ["恶作剧"],
      },
      {
        id: "system",
        answer: "是",
        required: false,
        keywords: ["系统", "收银机", "打印机", "自动打印"],
      },
    ],
  },
  {
    id: "birthday-candle",
    title: "不能吹灭的蜡烛",
    difficulty: "脑洞大开",
    categories: ["脑洞大开", "新手", "温情"],
    preview: "孩子生日那天，所有人都让他不要吹蜡烛。孩子却很开心。",
    surface:
      "孩子过生日，蛋糕上插着蜡烛。奇怪的是，所有人都让他不要吹灭蜡烛。孩子听后不仅没有难过，反而很开心。为什么？",
    solution:
      "那不是普通生日现场，而是在医院或康复场景里。孩子刚恢复呼吸能力，医生和家人希望他不要勉强吹蜡烛；大家的重点不是吹灭蜡烛，而是庆祝他平安恢复。",
    facts: [
      {
        id: "hospital",
        answer: "是",
        required: true,
        keywords: ["医院", "病房", "医生", "康复", "治疗"],
        contradictions: ["游乐场"],
      },
      {
        id: "breathing",
        answer: "是",
        required: true,
        keywords: ["呼吸", "肺", "气管", "不能用力", "刚恢复"],
        contradictions: ["懒得吹"],
      },
      {
        id: "happy",
        answer: "是",
        required: true,
        keywords: ["平安", "恢复", "活着", "康复", "庆祝"],
        contradictions: ["被惩罚"],
      },
      {
        id: "not-magic",
        answer: "不是",
        required: false,
        keywords: ["魔法", "永远不灭", "诅咒", "灵异"],
      },
    ],
  },
  {
    id: "silent-phone",
    title: "沉默的电话",
    difficulty: "猎奇",
    categories: ["猎奇", "悬疑", "重推理"],
    preview: "男人每天接到同一个号码的电话，对方从不说话。有一天电话停止了，他却崩溃了。",
    surface:
      "男人每天都会接到同一个号码的电话。电话接通后，对方从不说话。某一天电话再也没有打来，男人却崩溃了。为什么？",
    solution:
      "电话来自一位无法说话或不方便说话的亲人，沉默本身就是报平安的约定。电话停止，意味着对方可能已经出事或离世，所以男人崩溃。",
    facts: [
      {
        id: "known-person",
        answer: "是",
        required: true,
        keywords: ["亲人", "家人", "认识", "熟人", "重要的人"],
        contradictions: ["陌生骚扰"],
      },
      {
        id: "cannot-speak",
        answer: "是",
        required: true,
        keywords: ["不能说话", "无法说话", "失语", "不方便说话", "沉默"],
        contradictions: ["故意吓他"],
      },
      {
        id: "signal",
        answer: "是",
        required: true,
        keywords: ["报平安", "约定", "信号", "确认活着", "每天"],
        contradictions: ["诈骗"],
      },
      {
        id: "stopped",
        answer: "是",
        required: true,
        keywords: ["出事", "死亡", "去世", "离世", "危险", "停止"],
        contradictions: ["换号码"],
      },
    ],
  },
  {
    id: "library-last-page",
    title: "图书馆的最后一页",
    difficulty: "重推理",
    categories: ["重推理", "悬疑", "经典"],
    preview: "管理员在一本书的最后一页发现一句话，看完后立刻封锁了图书馆。",
    surface:
      "深夜，图书馆管理员整理归还书籍时，在一本书的最后一页发现一句话。她看完后立刻封锁了图书馆，并报警。为什么？",
    solution:
      "那句话不是普通涂鸦，而是被困者留下的求救信息。书刚被归还，说明写下信息的人可能仍在图书馆某个隐蔽空间或曾被困其中。管理员意识到这可能是求救线索，所以封锁图书馆并报警。",
    facts: [
      {
        id: "message",
        answer: "是",
        required: true,
        keywords: ["留言", "一句话", "字", "写", "最后一页", "求救信息"],
        contradictions: ["印刷错误"],
      },
      {
        id: "help",
        answer: "是",
        required: true,
        keywords: ["求救", "救命", "被困", "危险", "报警"],
        contradictions: ["恶作剧"],
      },
      {
        id: "returned-book",
        answer: "是",
        required: true,
        keywords: ["归还", "刚还", "书", "借书", "还书"],
        contradictions: ["新书"],
      },
      {
        id: "inside-library",
        answer: "是或不是",
        required: true,
        keywords: ["图书馆里", "地下室", "密室", "隐蔽", "还在里面"],
        contradictions: ["外星人"],
      },
    ],
  },
  {
    id: "mirror-at-midnight",
    title: "午夜的镜子",
    difficulty: "猎奇",
    categories: ["猎奇", "悬疑", "脑洞大开"],
    preview: "女孩每天午夜照镜子，镜子里的人都比她慢半拍。有一天，镜中人先笑了。",
    surface:
      "女孩每天午夜都会照镜子。奇怪的是，镜子里的人总是比她慢半拍。某天晚上，她还没笑，镜子里的人却先笑了。为什么？",
    solution:
      "那不是镜子，而是单向玻璃或监控屏幕。女孩一直以为自己在照镜子，其实对面有人模仿她。某天对方失误或故意先笑，暴露了真相。",
    facts: [
      {
        id: "not-mirror",
        answer: "不是",
        required: true,
        keywords: ["镜子", "真正的镜子", "反射"],
        solveTerms: ["不是镜子", "单向玻璃", "屏幕"],
        contradictions: ["鬼"],
      },
      {
        id: "someone",
        answer: "是",
        required: true,
        keywords: ["有人", "另一个人", "对面", "模仿", "观察"],
        contradictions: ["自己幻想"],
      },
      {
        id: "delay",
        answer: "是",
        required: true,
        keywords: ["慢半拍", "延迟", "模仿", "跟着做"],
        contradictions: ["时间旅行"],
      },
      {
        id: "exposed",
        answer: "是",
        required: true,
        keywords: ["先笑", "暴露", "失误", "故意"],
        contradictions: ["梦"],
      },
    ],
  },
  {
    id: "wrong-wedding-ring",
    title: "戴错的婚戒",
    difficulty: "温情",
    categories: ["温情", "日常反转", "重推理"],
    preview: "老人每天都把婚戒戴在错误的手上，家人从不提醒他。",
    surface:
      "一位老人每天都把婚戒戴在错误的手上。家人明明知道，却从来不提醒他。为什么？",
    solution:
      "老人患有记忆障碍，他以为伴侣还活着或还在身边。家人不提醒，是因为不想每天让他重新经历失去伴侣的痛苦。戒指戴错并不重要，保留他的安宁更重要。",
    facts: [
      {
        id: "memory",
        answer: "是",
        required: true,
        keywords: ["失忆", "记忆", "阿尔茨海默", "认知障碍", "忘记"],
        contradictions: ["故意炫耀"],
      },
      {
        id: "spouse",
        answer: "是",
        required: true,
        keywords: ["伴侣", "妻子", "丈夫", "老伴", "婚戒"],
        contradictions: ["陌生人"],
      },
      {
        id: "passed-away",
        answer: "是",
        required: true,
        keywords: ["去世", "离世", "不在了", "死亡"],
        contradictions: ["离婚"],
      },
      {
        id: "protect",
        answer: "是",
        required: true,
        keywords: ["不提醒", "保护", "不想让他难过", "安宁", "痛苦"],
        contradictions: ["嘲笑"],
      },
    ],
  },
  {
    id: "empty-bus",
    title: "空车上的售票员",
    difficulty: "新手",
    categories: ["新手", "日常反转", "经典"],
    preview: "一辆空公交车开到终点，售票员却说今天车上很挤。",
    surface:
      "一辆公交车开到终点时，车上一个乘客都没有。可售票员却对司机说：今天车上真挤。为什么？",
    solution:
      "公交车刚刚参加了报废前的最后一次营运或特殊纪念活动。车上没有活乘客，但车厢里挤满了过去乘客留下的失物、纪念物或照片。售票员说的是回忆很挤，不是真的坐满了人。",
    facts: [
      {
        id: "not-people",
        answer: "不是",
        required: true,
        keywords: ["乘客", "人", "活人", "坐满"],
        solveTerms: ["没有人", "不是活人"],
        contradictions: ["拥挤的人群"],
      },
      {
        id: "memory",
        answer: "是",
        required: true,
        keywords: ["回忆", "纪念", "照片", "过去", "最后一次"],
        contradictions: ["灵异"],
      },
      {
        id: "bus-ending",
        answer: "是",
        required: true,
        keywords: ["终点", "报废", "最后", "退役", "末班"],
        contradictions: ["新车"],
      },
      {
        id: "metaphor",
        answer: "是",
        required: true,
        keywords: ["比喻", "不是字面", "心里", "感慨"],
        contradictions: ["撒谎骗钱"],
      },
    ],
  },
  {
    id: "red-umbrella",
    title: "红伞下的人",
    difficulty: "猎奇",
    categories: ["猎奇", "悬疑", "重推理"],
    preview: "雨夜里，所有人都躲开那个撑红伞的人。第二天，街上多了一束花。",
    surface:
      "雨夜里，路人看到一个撑红伞的人，都会下意识绕开。第二天，那个位置多了一束花。发生了什么？",
    solution:
      "红伞不是人在撑，而是事故现场留下的警示物或纪念物。前一晚那里发生过交通事故，红伞被用来遮挡或标记遗体。路人绕开是因为知道那是事故现场，第二天有人献花悼念。",
    facts: [
      {
        id: "not-person",
        answer: "不是",
        required: true,
        keywords: ["撑伞的人", "人", "活人"],
        solveTerms: ["不是人", "没有人在撑"],
        contradictions: ["鬼魂"],
      },
      {
        id: "accident",
        answer: "是",
        required: true,
        keywords: ["事故", "车祸", "交通事故", "死亡", "遗体"],
        contradictions: ["求婚"],
      },
      {
        id: "marker",
        answer: "是",
        required: true,
        keywords: ["标记", "遮挡", "警示", "红伞"],
        contradictions: ["装饰"],
      },
      {
        id: "flowers",
        answer: "是",
        required: true,
        keywords: ["花", "悼念", "祭奠", "献花"],
        contradictions: ["庆祝"],
      },
    ],
  },
  {
    id: "perfect-score",
    title: "满分试卷",
    difficulty: "脑洞大开",
    categories: ["脑洞大开", "新手", "反转"],
    preview: "学生交了白卷，老师却给了满分。",
    surface:
      "一名学生考试时交了白卷。老师看完后不仅没有生气，还给了他满分。为什么？",
    solution:
      "这不是普通考试，而是心理或安全测试。题目要求是在发现试卷异常、泄题或危险提示时不要作答并立即上交。学生遵守了规则，所以满分。",
    facts: [
      {
        id: "not-normal-test",
        answer: "不是",
        required: true,
        keywords: ["普通考试", "正常考试", "考试"],
        solveTerms: ["不是普通考试", "测试"],
        contradictions: ["作弊"],
      },
      {
        id: "instruction",
        answer: "是",
        required: true,
        keywords: ["要求", "规则", "说明", "不要作答", "白卷"],
        contradictions: ["不会写"],
      },
      {
        id: "safety",
        answer: "是或不是",
        required: true,
        keywords: ["安全", "心理", "观察", "服从规则", "异常"],
        contradictions: ["老师偏心"],
      },
      {
        id: "full-score",
        answer: "是",
        required: true,
        keywords: ["满分", "正确", "遵守", "上交"],
        contradictions: ["乱判"],
      },
    ],
  },
  {
    id: "hotel-no-window",
    title: "没有窗户的房间",
    difficulty: "重推理",
    categories: ["重推理", "悬疑", "经典"],
    preview: "旅客要求换到没有窗户的房间，住进去后终于睡着了。",
    surface:
      "一名旅客住进酒店后整夜睡不着。第二天，他要求换到一间没有窗户的房间。换房后，他终于睡得很安稳。为什么？",
    solution:
      "旅客曾经历过创伤或事故，对窗外某种景象、声音或高度产生恐惧。没有窗户的房间隔绝了触发源，所以他能睡着。重点不是房间更好，而是避免心理触发。",
    facts: [
      {
        id: "trauma",
        answer: "是",
        required: true,
        keywords: ["创伤", "心理", "恐惧", "害怕", "阴影"],
        contradictions: ["洁癖"],
      },
      {
        id: "window-trigger",
        answer: "是",
        required: true,
        keywords: ["窗户", "窗外", "高度", "景象", "声音"],
        contradictions: ["床不舒服"],
      },
      {
        id: "no-window",
        answer: "是",
        required: true,
        keywords: ["没有窗户", "无窗", "隔绝", "看不到"],
        contradictions: ["更便宜"],
      },
      {
        id: "sleep",
        answer: "是",
        required: true,
        keywords: ["睡着", "安稳", "安心", "不害怕"],
        contradictions: ["昏迷"],
      },
    ],
  },
  {
    id: "child-did-not-cry",
    title: "没有哭的孩子",
    difficulty: "温情",
    categories: ["温情", "新手", "日常反转"],
    preview: "孩子摔碎了最喜欢的杯子，却没有哭。大人们反而哭了。",
    surface:
      "孩子不小心摔碎了自己最喜欢的杯子。他没有哭，旁边的大人们却哭了。为什么？",
    solution:
      "孩子刚从重病或事故中恢复，过去很长时间无法自己拿杯子。杯子碎了代表他终于能像普通孩子一样活动。孩子不哭，大人哭是因为看见他恢复了。",
    facts: [
      {
        id: "recovered",
        answer: "是",
        required: true,
        keywords: ["恢复", "康复", "病", "事故", "治疗"],
        contradictions: ["故意摔"],
      },
      {
        id: "can-move",
        answer: "是",
        required: true,
        keywords: ["自己拿", "能动", "行动", "手", "活动"],
        contradictions: ["惩罚"],
      },
      {
        id: "adults-cry",
        answer: "是",
        required: true,
        keywords: ["感动", "大人哭", "父母", "家人", "高兴"],
        contradictions: ["心疼杯子"],
      },
      {
        id: "cup-symbol",
        answer: "是",
        required: false,
        keywords: ["杯子", "摔碎", "普通", "象征"],
      },
    ],
  },
  {
    id: "train-ticket",
    title: "没有目的地的车票",
    difficulty: "重推理",
    categories: ["重推理", "悬疑", "脑洞大开"],
    preview: "男人买了一张没有目的地的车票，检票员看后让他立刻下车。",
    surface:
      "男人上车后出示了一张没有目的地的车票。检票员看了一眼，立刻让他下车。为什么？",
    solution:
      "那不是普通车票，而是医院、监狱或演习场景中用来标识身份或状态的票据。没有目的地说明他不该离开原地点，可能是病人、逃离者或需要被保护的人。检票员识别出异常，所以让他下车。",
    facts: [
      {
        id: "not-ticket",
        answer: "不是",
        required: true,
        keywords: ["普通车票", "真正车票", "车票"],
        solveTerms: ["不是普通车票", "票据", "标识"],
        contradictions: ["逃票"],
      },
      {
        id: "identity",
        answer: "是",
        required: true,
        keywords: ["身份", "状态", "病人", "监狱", "演习", "标识"],
        contradictions: ["中奖"],
      },
      {
        id: "no-destination",
        answer: "是",
        required: true,
        keywords: ["没有目的地", "目的地", "不该离开", "不能走"],
        contradictions: ["旅游"],
      },
      {
        id: "conductor",
        answer: "是",
        required: true,
        keywords: ["检票员", "发现", "异常", "下车"],
        contradictions: ["讨厌他"],
      },
    ],
  },
  {
    id: "silent-applause",
    title: "无声的掌声",
    difficulty: "脑洞大开",
    categories: ["脑洞大开", "温情", "经典"],
    preview: "表演结束后，全场观众都在鼓掌，可剧院里一点声音都没有。",
    surface:
      "一场演出结束后，全场观众都在鼓掌。奇怪的是，剧院里一点掌声都听不到。为什么？",
    solution:
      "这是为听障群体或手语演出准备的剧场。观众用无声鼓掌的方式表达赞赏，比如举手晃动。大家确实在鼓掌，但不是用拍手发声。",
    facts: [
      {
        id: "deaf",
        answer: "是",
        required: true,
        keywords: ["听障", "聋", "手语", "无声", "听不到"],
        contradictions: ["闹鬼"],
      },
      {
        id: "not-clap-sound",
        answer: "不是",
        required: true,
        keywords: ["拍手", "掌声", "声音"],
        solveTerms: ["不是拍手", "无声鼓掌"],
        contradictions: ["录音坏了"],
      },
      {
        id: "gesture",
        answer: "是",
        required: true,
        keywords: ["举手", "晃动", "手势", "表达赞赏"],
        contradictions: ["被禁止"],
      },
      {
        id: "performance",
        answer: "是",
        required: false,
        keywords: ["演出", "剧院", "观众"],
      },
    ],
  },
  {
    id: "black-dress",
    title: "黑裙子的生日会",
    difficulty: "猎奇",
    categories: ["猎奇", "悬疑", "重推理"],
    preview: "生日会上所有人都穿黑色，寿星却笑得很开心。",
    surface:
      "一场生日会上，所有宾客都穿着黑色衣服。按理说这像葬礼，可寿星却笑得很开心。为什么？",
    solution:
      "这场生日会其实是寿星战胜重病后的重生派对。黑色衣服代表告别过去的病痛或低谷，不是悼念死亡。大家穿黑色是约定好的主题，寿星开心是因为自己活下来了。",
    facts: [
      {
        id: "not-funeral",
        answer: "不是",
        required: true,
        keywords: ["葬礼", "死亡", "悼念"],
        solveTerms: ["不是葬礼"],
        contradictions: ["真的死人"],
      },
      {
        id: "birthday",
        answer: "是",
        required: true,
        keywords: ["生日", "寿星", "生日会"],
        contradictions: ["假生日"],
      },
      {
        id: "illness",
        answer: "是",
        required: true,
        keywords: ["重病", "病痛", "康复", "活下来", "战胜"],
        contradictions: ["诅咒"],
      },
      {
        id: "theme",
        answer: "是",
        required: true,
        keywords: ["主题", "约定", "黑色", "告别过去"],
        contradictions: ["被迫"],
      },
    ],
  },
  {
    id: "missing-left-shoe",
    title: "消失的左鞋",
    difficulty: "新手",
    categories: ["新手", "经典", "日常反转"],
    preview: "鞋店老板每天只丢左脚鞋，却从不报警。",
    surface:
      "一家鞋店每天都会少一只左脚鞋。老板明明知道，却从不报警。为什么？",
    solution:
      "鞋店门口放着左脚样鞋做展示，右脚鞋都收在店内。少的不是被偷的库存，而是顾客试穿或工作人员更换展示时拿走了样鞋。老板知道原因，所以不报警。",
    facts: [
      {
        id: "display",
        answer: "是",
        required: true,
        keywords: ["展示", "样鞋", "门口", "陈列", "左脚"],
        contradictions: ["小偷"],
      },
      {
        id: "not-theft",
        answer: "不是",
        required: true,
        keywords: ["偷", "被偷", "盗窃", "报警"],
        solveTerms: ["不是偷"],
        contradictions: ["抢劫"],
      },
      {
        id: "right-inside",
        answer: "是",
        required: true,
        keywords: ["右脚", "店内", "库存", "成双"],
        contradictions: ["只有左鞋"],
      },
      {
        id: "owner-knows",
        answer: "是",
        required: true,
        keywords: ["老板知道", "原因", "不报警", "正常"],
        contradictions: ["失忆"],
      },
    ],
  },
  {
    id: "three-empty-bowls",
    title: "三只空碗",
    difficulty: "重推理",
    categories: ["重推理", "温情", "悬疑"],
    preview: "母亲每天摆三只空碗，家里却只有她一个人吃饭。",
    surface:
      "母亲每天吃饭时都会摆三只空碗。家里明明只有她一个人，她却从不觉得奇怪。为什么？",
    solution:
      "三只空碗是给不在家的家人留的位置。可能孩子和伴侣已经离世或长期失踪，母亲因为记忆障碍或情感习惯，仍然保持这个仪式。她不觉得奇怪，是因为在她心里家人还会回来。",
    facts: [
      {
        id: "family",
        answer: "是",
        required: true,
        keywords: ["家人", "孩子", "伴侣", "丈夫", "亲人"],
        contradictions: ["陌生人"],
      },
      {
        id: "not-home",
        answer: "是",
        required: true,
        keywords: ["不在", "离世", "失踪", "回不来", "去世"],
        contradictions: ["在房间里"],
      },
      {
        id: "memory-or-ritual",
        answer: "是或不是",
        required: true,
        keywords: ["记忆", "习惯", "仪式", "每天", "等他们回来"],
        contradictions: ["骗人"],
      },
      {
        id: "empty-bowls",
        answer: "是",
        required: true,
        keywords: ["空碗", "三只", "摆碗", "留位置"],
        contradictions: ["给宠物"],
      },
    ],
  },
];

function makeGeneratedFact(prefix, id, answer, keywords, contradictions = []) {
  return {
    id: `${prefix}-${id}`,
    answer,
    required: true,
    keywords,
    contradictions,
  };
}

const notPersonCases = [
  ["balcony-fish", "阳台下的两位死者", "阳台下", "两位死者", "一滩水和碎玻璃", "两条鱼", "鱼缸从阳台边掉下摔碎"],
  ["lab-mice", "实验室里的死者", "实验室地面", "三位死者", "笼子碎片和散落饲料", "实验鼠", "实验笼被撞翻，实验鼠逃出后死亡"],
  ["stage-dolls", "舞台中央的尸体", "舞台中央", "一排尸体", "断线和木屑", "木偶", "木偶架断裂，木偶掉在舞台上"],
  ["greenhouse-plants", "温室里的死者", "温室角落", "很多死者", "干裂泥土和空水壶", "植物", "自动浇水系统停止，植物枯死"],
  ["kitchen-crabs", "厨房里的两具尸体", "厨房水池旁", "两具尸体", "盐水和破开的袋子", "螃蟹", "装螃蟹的袋子破了，螃蟹离水后死亡"],
  ["toy-soldiers", "沙盘上的阵亡者", "沙盘上", "许多阵亡者", "倒塌的小旗和塑料碎片", "玩具士兵", "孩子打翻沙盘，玩具士兵散落"],
  ["museum-birds", "展柜里的死者", "博物馆展柜里", "一只死者", "羽毛和裂开的玻璃罩", "标本鸟", "展柜玻璃裂开，鸟类标本倒下"],
  ["flower-shop", "花店门口的死者", "花店门口", "十几位死者", "干枯花瓣和倒下的水桶", "鲜花", "水桶被踢倒，鲜花失水枯萎"],
  ["aquarium-ice", "冰面上的两具尸体", "冰面上", "两具尸体", "融化的冰和透明盒子", "小鱼", "装鱼的冰盒融化破裂，小鱼离水死亡"],
  ["robot-room", "机器人旁的死者", "机器人教室里", "几个死者", "零件和断掉的电线", "小机器人", "电源短路，小机器人全部停止工作"],
];

puzzles.push(
  ...notPersonCases.map(([id, title, place, subject, evidence, truth, cause]) => ({
    id: `extra-not-person-${id}`,
    title,
    difficulty: "新手",
    categories: ["新手", "经典", "脑洞大开"],
    preview: `${place}有${subject}，旁边只有${evidence}。`,
    surface: `${place}有${subject}，旁边只有${evidence}。周围没有明显人为痕迹。发生了什么？`,
    solution: `${subject}并不是人，而是${truth}。${cause}，所以现场才会出现${evidence}。`,
    facts: [
      makeGeneratedFact(id, "not-human", "不是", ["人", "人类", "尸体", "死者"], ["谋杀"]),
      makeGeneratedFact(id, "truth", "是", [truth, ...truth.split("")]),
      makeGeneratedFact(id, "evidence", "是", evidence.split(/[和、]/).filter(Boolean)),
      makeGeneratedFact(id, "cause", "是", cause.split(/[，。]/).join("").match(/.{1,2}/g) || [cause]),
    ],
  })),
);

const ruleMisreadCases = [
  ["blank-paper", "被表扬的白卷", "学生交白卷", "考试说明要求发现异常题目时不要作答", "遵守规则"],
  ["empty-plate", "空盘子的晚餐", "客人端走空盘子", "餐厅举办盲盒试菜，空盘代表免单暗号", "免单规则"],
  ["silent-singer", "不唱歌的歌手", "歌手上台后一句也没唱", "演出主题是默剧音乐会，沉默就是表演内容", "默剧表演"],
  ["wrong-answer", "全错的答卷", "考生故意把答案全写错", "这是反作弊测试，题目要求避开泄露答案", "反作弊规则"],
  ["no-paint", "没有上色的画", "画家交了一张没有颜色的画", "比赛主题是雪盲，白色空白正符合主题", "主题创作"],
  ["closed-book", "没有翻开的书", "读书会上没人翻书", "他们在为盲人读者录制有声书，只需要朗读稿", "有声书录制"],
  ["empty-stage", "空舞台的掌声", "观众对空舞台鼓掌", "演员已经完成隐身主题魔术，空舞台是结尾", "魔术结尾"],
  ["unopened-gift", "没拆开的礼物", "孩子收到礼物却不拆", "礼物是时间胶囊，规则要求成年后再打开", "时间胶囊"],
  ["wrong-door", "故意走错门的人", "男人明知门牌错还走进去", "这是消防演练，任务就是确认错误路线", "消防演练"],
  ["no-runner", "没有跑的冠军", "冠军比赛时一步也没跑", "项目是遥控赛车比赛，他控制的是车", "遥控比赛"],
];

puzzles.push(
  ...ruleMisreadCases.map(([id, title, action, hiddenRule, reason]) => ({
    id: `extra-rule-${id}`,
    title,
    difficulty: "脑洞大开",
    categories: ["脑洞大开", "新手", "反转"],
    preview: `${action}，所有人却认为他做对了。`,
    surface: `${action}，按常理看这很奇怪，旁边的人却认为他做对了。为什么？`,
    solution: `这不是普通场景，而是有特殊规则：${hiddenRule}。他之所以被认可，是因为${reason}。`,
    facts: [
      makeGeneratedFact(id, "not-normal", "不是", ["普通", "正常", "常规"], ["作弊"]),
      makeGeneratedFact(id, "rule", "是", ["规则", "要求", "说明", "主题", "任务"]),
      makeGeneratedFact(id, "hidden", "是", hiddenRule.match(/.{1,2}/g) || [hiddenRule]),
      makeGeneratedFact(id, "right", "是", ["做对", "正确", "认可", reason]),
    ],
  })),
);

const memoryCases = [
  ["extra-seat", "多摆的一把椅子", "老人每天晚饭多摆一把椅子", "离世的老伴", "不想让老人反复经历失去"],
  ["winter-coat", "夏天的棉衣", "母亲夏天仍把棉衣挂在门口", "失踪的孩子", "她还在等孩子回家"],
  ["two-cups", "两杯热茶", "独居老人每天泡两杯茶", "已经去世的朋友", "这是他们多年的约定"],
  ["old-radio-song", "每天同一首歌", "男人每天播放同一首老歌", "失去记忆的妻子", "歌能让她短暂想起他"],
  ["reserved-ticket", "空着的电影票", "女孩每次看电影都买两张票", "离世的姐姐", "她用这种方式保留陪伴"],
  ["unanswered-letter", "寄不出的信", "父亲每周写信却从不寄出", "已经去世的儿子", "写信是他继续告别的方法"],
  ["birthday-no-cake", "没有蛋糕的生日", "家人过生日却不买蛋糕", "不能进食的病人", "他们用陪伴代替蛋糕"],
  ["schoolbag-door", "门口的书包", "奶奶每天把书包放在门口", "长大的孙子", "她的记忆停在孙子小时候"],
  ["phone-no-answer", "没人接的电话", "女人每天给同一号码打电话", "已故的母亲", "语音信箱保存着母亲声音"],
  ["same-soup", "每天同一碗汤", "男人每天煮同一碗汤却不喝", "已离世的妻子", "那是妻子生前最爱的味道"],
];

puzzles.push(
  ...memoryCases.map(([id, title, action, person, motive]) => ({
    id: `extra-memory-${id}`,
    title,
    difficulty: "温情",
    categories: ["温情", "重推理", "日常反转"],
    preview: `${action}，旁人觉得奇怪，他却一直坚持。`,
    surface: `${action}。旁人都觉得这件事很奇怪，但他本人并不觉得。为什么？`,
    solution: `这和${person}有关。对方已经不在或无法像从前一样陪伴他，而${motive}，所以他一直保留这个习惯。`,
    facts: [
      makeGeneratedFact(id, "loved-one", "是", ["家人", "亲人", "朋友", "老伴", "孩子", person]),
      makeGeneratedFact(id, "gone", "是或不是", ["去世", "离世", "失踪", "不在", "回不来"]),
      makeGeneratedFact(id, "habit", "是", ["习惯", "每天", "坚持", "约定"]),
      makeGeneratedFact(id, "protect", "是", motive.match(/.{1,2}/g) || [motive]),
    ],
  })),
);

const accidentMarkerCases = [
  ["white-shoes", "路边的白鞋", "路边放着一只白鞋，行人都绕开", "交通事故现场留下的物品", "有人献花悼念"],
  ["blue-towel", "桥上的蓝毛巾", "桥栏杆上挂着蓝毛巾，没人敢拿", "救援人员留下的标记", "那里刚发生过落水事故"],
  ["red-chair", "十字路口的红椅子", "路口摆着一把红椅子，车辆都绕行", "事故警示物", "提醒人们避开现场"],
  ["broken-helmet", "碎裂的头盔", "头盔放在路中央，旁边没有骑手", "骑行事故遗留物", "骑手已被送医"],
  ["black-umbrella", "晴天的黑伞", "晴天路边撑着黑伞，没人靠近", "遮挡事故现场", "黑伞下不是活人"],
  ["single-flower", "车站的一枝花", "车站站台每天多一枝花", "纪念事故遇难者", "家属每天来悼念"],
  ["yellow-line", "楼梯上的黄线", "楼梯上突然多了一圈黄线，没人跨过去", "警方封锁线", "那里发生过坠落事件"],
  ["empty-pram", "空婴儿车", "公园里一辆空婴儿车让所有人沉默", "事故后的纪念物", "孩子曾在那里出事"],
  ["raincoat-tree", "树上的雨衣", "树上挂着雨衣，孩子们都不敢碰", "搜救标记", "雨衣主人曾在附近失踪"],
  ["silent-crossing", "安静的人行道", "人行道边摆满玩具，没人说话", "儿童事故纪念点", "玩具是悼念物"],
];

puzzles.push(
  ...accidentMarkerCases.map(([id, title, scene, marker, event]) => ({
    id: `extra-accident-${id}`,
    title,
    difficulty: "猎奇",
    categories: ["猎奇", "悬疑", "重推理"],
    preview: `${scene}。第二天，那里出现了悼念物。`,
    surface: `${scene}。路人都下意识避开。第二天，那里出现了悼念物。为什么？`,
    solution: `那不是普通摆设，而是${marker}。${event}，所以路人才会避开，后来也有人前来悼念。`,
    facts: [
      makeGeneratedFact(id, "not-decoration", "不是", ["装饰", "普通摆设", "玩笑"], ["求婚"]),
      makeGeneratedFact(id, "accident", "是", ["事故", "出事", "死亡", "受伤", "现场"]),
      makeGeneratedFact(id, "marker", "是", marker.match(/.{1,2}/g) || [marker]),
      makeGeneratedFact(id, "memorial", "是", ["花", "悼念", "纪念", "家属", "沉默"]),
    ],
  })),
);

const helpClueCases = [
  ["receipt", "收据上的字", "便利店收据背面", "求救字样", "顾客可能被胁迫"],
  ["hotel-bible", "旅馆圣经里的纸条", "旅馆房间抽屉", "夹着求救纸条", "前一位住客被困或受威胁"],
  ["laundry-tag", "洗衣标签", "送洗衣服的标签", "写着奇怪地址", "衣服主人留下求救线索"],
  ["returned-bookmark", "归还的书签", "归还书里的书签", "写着救命", "借书人可能失踪"],
  ["pizza-box", "披萨盒底部", "披萨盒底部", "刻着求救信息", "送餐途中有人传递线索"],
  ["museum-ticket", "展票背面", "展览门票背面", "出现被困位置", "参观者留下线索"],
  ["old-camera", "相机最后一张照片", "相机最后一张照片", "拍到求救手势", "拍照者可能遭遇危险"],
  ["train-napkin", "列车餐巾纸", "餐车餐巾纸", "写着车厢号", "有人在车上求救"],
  ["school-desk", "课桌底部", "旧课桌底部", "刻着不要回家", "学生曾留下危险提示"],
  ["locker-scratch", "储物柜划痕", "车站储物柜内侧", "划着求救数字", "数字指向被困地点"],
];

puzzles.push(
  ...helpClueCases.map(([id, title, place, clue, danger]) => ({
    id: `extra-help-${id}`,
    title,
    difficulty: "重推理",
    categories: ["重推理", "悬疑", "经典"],
    preview: `有人在${place}发现了${clue}，看完后立刻报警。`,
    surface: `有人在${place}发现了${clue}。看完后，他没有继续自己的事，而是立刻报警。为什么？`,
    solution: `${clue}不是普通涂写，而是求救线索。${danger}，发现者意识到有人可能处在危险中，所以报警。`,
    facts: [
      makeGeneratedFact(id, "clue", "是", [clue, "纸条", "字", "信息", "数字"]),
      makeGeneratedFact(id, "help", "是", ["求救", "救命", "危险", "报警"]),
      makeGeneratedFact(id, "not-prank", "不是", ["恶作剧", "玩笑", "广告"], ["广告"]),
      makeGeneratedFact(id, "danger", "是或不是", danger.match(/.{1,2}/g) || [danger]),
    ],
  })),
);

const identityCases = [
  ["hospital-band", "不该上车的人", "手环", "医院病人身份", "他不应该离开医院"],
  ["prison-stamp", "没有目的地的票", "印章", "服刑人员标识", "他不能自由乘车离开"],
  ["drill-card", "红色通行证", "通行证", "演习中的危险身份", "他需要被拦下确认"],
  ["child-tag", "写错名字的名牌", "名牌", "走失儿童信息", "大人发现孩子不是家属带来的"],
  ["allergy-card", "被退回的甜点", "卡片", "严重过敏提示", "服务员阻止他食用"],
  ["pilot-badge", "不能登机的机长", "胸牌", "模拟训练身份", "他不是当天真实机长"],
  ["visitor-badge", "被请出的客人", "访客牌", "过期访客身份", "他不该出现在楼里"],
  ["exam-pass", "无座号准考证", "准考证", "隔离考场提示", "他必须去特殊考场"],
  ["funeral-ribbon", "生日会的黑丝带", "丝带", "纪念活动身份", "这不是普通生日会"],
  ["rescue-tag", "不能回家的钥匙", "钥匙扣", "救援登记信息", "房屋已经不安全"],
];

puzzles.push(
  ...identityCases.map(([id, title, item, identity, reason]) => ({
    id: `extra-identity-${id}`,
    title,
    difficulty: "重推理",
    categories: ["重推理", "悬疑", "反转"],
    preview: `工作人员看到一个${item}后，立刻阻止了对方。`,
    surface: `一个人看起来行为正常，但工作人员看到他身上的${item}后，立刻阻止了他继续前进。为什么？`,
    solution: `那个${item}不是普通物品，而是${identity}。${reason}，所以工作人员必须阻止他。`,
    facts: [
      makeGeneratedFact(id, "item", "是", [item, "标识", "牌", "证", "卡"]),
      makeGeneratedFact(id, "identity", "是", identity.match(/.{1,2}/g) || [identity]),
      makeGeneratedFact(id, "not-normal", "不是", ["普通", "正常", "随便"], ["误会"]),
      makeGeneratedFact(id, "stop", "是", ["阻止", "拦下", "不能", "不该", reason]),
    ],
  })),
);

const silentCases = [
  ["silent-cheer", "无声的欢呼", "体育馆", "所有观众举手晃动", "听障观众用无声方式欢呼"],
  ["quiet-birthday", "安静的生日歌", "病房", "大家只张嘴不出声", "病人需要安静环境"],
  ["no-bell-school", "没有铃声的学校", "学校", "学生看灯光换教室", "学校为听障学生设置灯光提示"],
  ["silent-movie", "没有掌声的首映", "影院", "观众挥手而不拍手", "导演是听障人士"],
  ["quiet-alarm", "不响的警报", "工厂", "警报只闪灯", "车间噪声太大所以用灯光报警"],
  ["silent-wedding", "没有誓词的婚礼", "婚礼现场", "新人用手语交换誓言", "他们无法或不愿开口说话"],
  ["muted-dance", "没有音乐的舞会", "礼堂", "大家按地板震动跳舞", "参与者通过震动感受节拍"],
  ["silent-class", "无声的课堂", "教室", "老师全程不说话", "这是一节手语课"],
  ["quiet-countdown", "没有倒数的新年", "广场", "人们只举牌倒数", "现场为特殊群体设计无声倒计时"],
  ["silent-rescue", "不能喊的救援", "山洞", "救援队用灯光交流", "大声会引发落石危险"],
];

puzzles.push(
  ...silentCases.map(([id, title, place, action, reason]) => ({
    id: `extra-silent-${id}`,
    title,
    difficulty: "脑洞大开",
    categories: ["脑洞大开", "温情", "新手"],
    preview: `${place}里大家都在表达情绪，却几乎没有声音。`,
    surface: `${place}里，大家明明都在表达强烈情绪，却几乎没有声音。为什么？`,
    solution: `这不是冷漠或恐怖事件，而是${reason}。他们用${action}来表达，所以现场几乎没有声音。`,
    facts: [
      makeGeneratedFact(id, "silent", "是", ["无声", "没有声音", "安静", "不出声"]),
      makeGeneratedFact(id, "gesture", "是", action.match(/.{1,2}/g) || [action]),
      makeGeneratedFact(id, "reason", "是", reason.match(/.{1,2}/g) || [reason]),
      makeGeneratedFact(id, "not-scary", "不是", ["灵异", "恐怖", "冷漠"], ["鬼"]),
    ],
  })),
);

const watcherCases = [
  ["fake-mirror", "先笑的镜子", "镜子", "单向玻璃", "对面有人模仿她"],
  ["delayed-screen", "慢半拍的自己", "屏幕", "延迟监控画面", "画面不是实时反射"],
  ["photo-booth", "多出来的影子", "拍照亭", "夹层里的观察者", "有人躲在机器后"],
  ["window-face", "窗外的脸", "窗户", "室内投影", "影像来自投影设备"],
  ["hotel-tv", "关不掉的电视", "电视", "监控回放", "画面里是隔壁房间"],
  ["changing-room", "试衣间的回声", "镜面墙", "单向观察玻璃", "有人在另一侧观察"],
  ["elevator-camera", "电梯里的第二个人", "电梯屏幕", "监控延迟", "屏幕显示的是上一班电梯"],
  ["old-photo", "照片里多出的手", "照片", "双重曝光", "相机记录了两次影像"],
  ["doorbell", "没人按的门铃", "门铃屏幕", "循环录像", "画面不是当前门外"],
  ["classroom-screen", "黑板上的背影", "电子黑板", "远程课堂画面", "背影来自另一个教室"],
];

puzzles.push(
  ...watcherCases.map(([id, title, object, truth, reason]) => ({
    id: `extra-watch-${id}`,
    title,
    difficulty: "猎奇",
    categories: ["猎奇", "悬疑", "脑洞大开"],
    preview: `他以为自己看见的是${object}里的正常画面，后来发现不对。`,
    surface: `他以为自己看见的是${object}里的正常画面，但某个细节突然提前或延迟出现，让他意识到不对。为什么？`,
    solution: `${object}并不是普通意义上的反射或实时画面，而是${truth}。${reason}，所以画面才会出现异常。`,
    facts: [
      makeGeneratedFact(id, "not-normal", "不是", ["普通", "正常", "实时", "反射"], ["鬼"]),
      makeGeneratedFact(id, "object", "是", [object, "画面", "影像"]),
      makeGeneratedFact(id, "truth", "是", truth.match(/.{1,2}/g) || [truth]),
      makeGeneratedFact(id, "reason", "是", reason.match(/.{1,2}/g) || [reason]),
    ],
  })),
);

const timeOrderCases = [
  ["future-letter", "明天寄来的信", "信件", "邮戳日期是过去", "收件人一直误以为是未来寄来的"],
  ["late-alarm", "迟到的闹钟", "闹钟", "时区被调错", "它其实按另一个城市时间响"],
  ["old-message", "刚收到的遗言", "短信", "手机延迟发送", "信息很早以前就写好"],
  ["newspaper", "没有新闻的报纸", "报纸", "纪念复刻版", "内容来自很多年前"],
  ["clock-back", "倒着走的钟", "钟", "展览装置", "它本来就是倒计时艺术品"],
  ["birthday-again", "一年两个生日", "生日", "领养证明日期", "家人为他补过真正生日"],
  ["train-arrival", "先到的列车", "列车", "站台广播延迟", "听到的是上一班车信息"],
  ["old-ticket", "今天有效的旧票", "门票", "延期活动", "原活动因事故延期到今天"],
  ["last-sunset", "最后一次日落", "日落", "极地环境", "接下来进入极夜"],
  ["first-grave", "出生前的墓碑", "墓碑", "同名亲人", "墓碑上的名字不是他本人"],
];

puzzles.push(
  ...timeOrderCases.map(([id, title, object, hiddenTime, reason]) => ({
    id: `extra-time-${id}`,
    title,
    difficulty: "重推理",
    categories: ["重推理", "经典", "反转"],
    preview: `一个关于${object}的时间顺序看起来完全不合理。`,
    surface: `一个关于${object}的时间顺序看起来完全不合理，旁人却觉得正常。为什么？`,
    solution: `关键在于时间顺序被误解了：${hiddenTime}。${reason}，所以看似矛盾的事情其实成立。`,
    facts: [
      makeGeneratedFact(id, "time", "是", ["时间", "日期", "顺序", "过去", "延迟"]),
      makeGeneratedFact(id, "object", "是", [object]),
      makeGeneratedFact(id, "hidden", "是", hiddenTime.match(/.{1,2}/g) || [hiddenTime]),
      makeGeneratedFact(id, "reason", "是", reason.match(/.{1,2}/g) || [reason]),
    ],
  })),
);

export { puzzles };
