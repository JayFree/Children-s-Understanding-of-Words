// 词汇库 - 包含各场景的预设词汇和拼音
const vocabularyLibrary = {
    "超市": {
        title: "快乐逛超市",
        core: [
            "shōu yín yuán 收银员",
            "huò jià 货架",
            "tuī chē 购物车",
            "lán zi 购物篮",
            "fú wù yuán 服务员"
        ],
        items: [
            "píng guǒ 苹果",
            "niú nǎi 牛奶",
            "miàn bāo 面包",
            "dàn gāo 蛋糕",
            "xī guā 西瓜",
            "xiāng jiāo 香蕉",
            "bǐng gān 饼干",
            "yǐn liào 饮料"
        ],
        environment: [
            "chū kǒu 出口",
            "rù kǒu 入口",
            "dēng 灯",
            "guǎng gào pái 广告牌",
            "shōu yín tái 收银台"
        ]
    },
    "医院": {
        title: "医院小卫士",
        core: [
            "yī shēng 医生",
            "hù shi 护士",
            "bìng chuáng 病床",
            "zhěn shì 诊室",
            "yào fáng 药房"
        ],
        items: [
            "tǐ wēn jì 体温计",
            "tīng zhěn qì 听诊器",
            "yào pǐn 药品",
            "zhù shè qì 注射器",
            "kǒu zhào 口罩",
            "mián qiān 棉签",
            "shū yè guǎn 输液管"
        ],
        environment: [
            "děng hòu qū 等候区",
            "lóu tī 楼梯",
            "zhǐ shì pái 指示牌",
            "xiāo dú shuǐ 消毒水",
            "chuāng hu 窗户"
        ]
    },
    "公园": {
        title: "公园一日游",
        core: [
            "yóu kè 游客",
            "qīng jié gōng 清洁工",
            "tíng zi 亭子",
            "qiáo 桥",
            "yóu lè chǎng 游乐场"
        ],
        items: [
            "fēng zheng 风筝",
            "qiú 球",
            "dēng shān zhàng 登山杖",
            "shuǐ hú 水壶",
            "mào zi 帽子",
            "tài yáng jìng 太阳镜",
            "cān jīn 餐巾纸"
        ],
        environment: [
            "shù 树",
            "huā 花",
            "cǎo píng 草坪",
            "hú 湖",
            "xiǎo lù 小路"
        ]
    },
    "学校": {
        title: "我爱我的学校",
        core: [
            "lǎo shī 老师",
            "xué shēng 学生",
            "jiào shì 教室",
            "cāo chǎng 操场",
            "tú shū guǎn 图书馆"
        ],
        items: [
            "shū 书",
            "bǐ 笔",
            "běn zi 本子",
            "qiān bǐ hé 铅笔盒",
            "chǐ zi 尺子",
            "xiàng pí 橡皮",
            "kè běn 课本",
            "shū bāo 书包"
        ],
        environment: [
            "hēi bǎn 黑板",
            "zhuō yǐ 桌椅",
            "liáng tíng 凉亭",
            "xuān chuán lán 宣传栏",
            "dà mén 大门"
        ]
    },
    "动物园": {
        title: "奇妙动物园",
        core: [
            "sì yǎng yuán 饲养员",
            "yóu kè 游客",
            "dòng wù guǎn 动物馆",
            "lóng zi 笼子",
            "biǎo yǎn chǎng 表演场"
        ],
        items: [
            "dà xióng māo 大熊猫",
            "shī zi 狮子",
            "lǎo hǔ 老虎",
            "dà xiàng 大象",
            "cháng jǐng lù 长颈鹿",
            "hóu zi 猴子",
            "kǒng què 孔雀",
            "xióng 熊"
        ],
        environment: [
            "shù lín 树林",
            "cǎo dì 草地",
            "shuǐ chí 水池",
            "zhǐ shì pái 指示牌",
            "xiū xi yǐ 休息椅"
        ]
    },
    "海洋馆": {
        title: "神奇海底世界",
        core: [
            "xùn yǎng yuán 驯养员",
            "yóu kè 游客",
            "shuǐ zú guǎn 水族馆",
            "hǎi dǐ suì dào 海底隧道",
            "biǎo yǎn chí 表演池"
        ],
        items: [
            "hǎi tún 海豚",
            "jīn yú 金鱼",
            "shā yú 鲨鱼",
            "hǎi guī 海龟",
            "shān hú 珊瑚",
            "hǎi xīng 海星",
            "hǎi mǎ 海马",
            "zhāng yú 章鱼"
        ],
        environment: [
            "bō li 玻璃",
            "dēng guāng 灯光",
            "hǎi shuǐ 海水",
            "yǐ zi 椅子",
            "guǎng gào pái 广告牌"
        ]
    },
    "农场": {
        title: "开心农场",
        core: [
            "nóng mín 农民",
            "nóng chǎng 农场",
            "niú péng 牛棚",
            "jī wō 鸡窝",
            "cāng kù 仓库"
        ],
        items: [
            "huáng niú 黄牛",
            "mián yáng 绵羊",
            "gōng jī 公鸡",
            "mǔ jī 母鸡",
            "tǔ dòu 土豆",
            "luó bo 萝卜",
            "yù mǐ 玉米",
            "dào tián 稻田"
        ],
        environment: [
            "tián dì 田地",
            "shū cài dì 蔬菜地",
            "guǒ shù 果树",
            "jǐng 井",
            "nóng jù 农具"
        ]
    },
    "餐厅": {
        title: "美味小餐厅",
        core: [
            "chú shī 厨师",
            "fú wù yuán 服务员",
            "kè rén 客人",
            "cān tīng 餐厅",
            "guì tái 柜台"
        ],
        items: [
            "fàn 饭",
            "cài 菜",
            "tāng 汤",
            "kuài zi 筷子",
            "sháo zi 勺子",
            "wǎn 碗",
            "pán zi 盘子",
            "bēi zi 杯子"
        ],
        environment: [
            "zhuō zi 桌子",
            "yǐ zi 椅子",
            "cài dān 菜单",
            "dēng 灯",
            "chuāng lián 窗帘"
        ]
    },
    "机场": {
        title: "小小旅行家",
        core: [
            "fēi xíng yuán 飞行员",
            "kōng jiě 空姐",
            "lǚ kè 旅客",
            "fēi jī 飞机",
            "hòu jī tīng 候机厅"
        ],
        items: [
            "xíng lǐ xiāng 行李箱",
            "hù zhào 护照",
            "jī piào 机票",
            "ān quán jiǎn chá 安全检查",
            "dēng jī pái 登机牌",
            "ěr jī 耳机",
            "líng shí 零食"
        ],
        environment: [
            "pǎo dào 跑道",
            "dēng jī kǒu 登机口",
            "zhǐ shì pái 指示牌",
            "diàn tī 电梯",
            "shāng diàn 商店"
        ]
    },
    "火车站": {
        title: "热闹的火车站",
        core: [
            "chéng wù yuán 乘务员",
            "lǚ kè 旅客",
            "huǒ chē 火车",
            "hòu chē shì 候车室",
            "shòu piào kǒu 售票口"
        ],
        items: [
            "huǒ chē piào 火车票",
            "xíng lǐ 行李",
            "shēn fèn zhèng 身份证",
            "líng shí 零食",
            "kā fēi 咖啡",
            "bào zhǐ 报纸",
            "shǒu jī 手机"
        ],
        environment: [
            "zhàn tái 站台",
            "guǐ dào 轨道",
            "guǎng bō 广播",
            "diàn tī 电梯",
            "ān jiǎn kǒu 安检口"
        ]
    },
    "图书馆": {
        title: "安静的图书馆",
        core: [
            "tú shū guǎn lǐ yuán 图书管理员",
            "dú zhě 读者",
            "shū jià 书架",
            "yuè lǎn shì 阅览室",
            "jiè shū tái 借书台"
        ],
        items: [
            "shū jí 书籍",
            "bào zhǐ 报纸",
            "qī kān 期刊",
            "bǐ jì běn 笔记本",
            "qiān bǐ 铅笔",
            "yǎn jìng 眼镜",
            "shū qiān 书签"
        ],
        environment: [
            "zhuō yǐ 桌椅",
            "tái dēng 台灯",
            "jìng yīn biāo zhì 静音标志",
            "fēn lèi pái 分类牌",
            "chuāng hu 窗户"
        ]
    },
    "博物馆": {
        title: "博物馆奇妙日",
        core: [
            "dǎo yóu 导游",
            "yóu kè 游客",
            "zhǎn lǎn tīng 展览厅",
            "zhǎn guì 展柜",
            "bǎo ān yuán 保安员"
        ],
        items: [
            "gǔ dǒng 古董",
            "huà zuò 画作",
            "diāo sù 雕塑",
            "huà shí 化石",
            "zhǎn lǎn pái 展览牌",
            "zhào xiàng jī 照相机",
            "jiè shào cè 介绍册"
        ],
        environment: [
            "qiáng bì 墙壁",
            "dēng guāng 灯光",
            "lóu tī 楼梯",
            "zhǐ shì pái 指示牌",
            "xiū xi qū 休息区"
        ]
    },
    "游乐园": {
        title: "快乐游乐园",
        core: [
            "gōng zuò rén yuán 工作人员",
            "yóu kè 游客",
            "mó tiān lún 摩天轮",
            "guò shān chē 过山车",
            "xuán zhuǎn mù mǎ 旋转木马"
        ],
        items: [
            "piào 票",
            "bàng bàng táng 棒棒糖",
            "qì qiú 气球",
            "wán jù 玩具",
            "yǐn liào 饮料",
            "bīng jī líng 冰淇淋",
            "mào zi 帽子"
        ],
        environment: [
            "cǎi dēng 彩灯",
            "yīn yuè 音乐",
            "pái fāng 牌坊",
            "xiū xi yǐ 休息椅",
            "cè suǒ 厕所"
        ]
    },
    "游泳馆": {
        title: "我爱游泳",
        core: [
            "jiào liàn 教练",
            "yóu yǒng zhě 游泳者",
            "yóu yǒng chí 游泳池",
            "yī wù jiān 衣物间",
            "chōng xǐ jiān 冲洗间"
        ],
        items: [
            "yóu yǒng yī 游泳衣",
            "yóu yǒng mào 游泳帽",
            "yǎn jìng 泳镜",
            "jiù shēng quān 救生圈",
            "fú bǎn 浮板",
            "máo jīn 毛巾",
            "xiāng zào 香皂"
        ],
        environment: [
            "shuǐ 水",
            "tái jiē 台阶",
            "dēng 灯",
            "xiāo dú chí 消毒池",
            "děng hòu dèng 等候凳"
        ]
    },
    "消防站": {
        title: "勇敢的消防员",
        core: [
            "xiāo fáng yuán 消防员",
            "xiāo fáng chē 消防车",
            "xiāo fáng zhàn 消防站",
            "xùn liàn chǎng 训练场",
            "jiù yuán duì 救援队"
        ],
        items: [
            "xiāo fáng fú 消防服",
            "miàn jù 面具",
            "shuǐ qiāng 水枪",
            "miè huǒ qì 灭火器",
            "ān quán mào 安全帽",
            "shéng suǒ 绳索",
            "tī zi 梯子"
        ],
        environment: [
            "chē kù 车库",
            "lóu tī 楼梯",
            "jǐng bào dēng 警报灯",
            "huá gān 滑竿",
            "xùn liàn shè shī 训练设施"
        ]
    },
    "警察局": {
        title: "人民的守护者",
        core: [
            "mín jǐng 民警",
            "xún jǐng 巡警",
            "jǐng chá jú 警察局",
            "shěn xùn shì 审讯室",
            "liú zhì shì 留置室"
        ],
        items: [
            "jǐng fú 警服",
            "jǐng huī 警徽",
            "shǒu qiāng 手枪",
            "shǒu kào 手铐",
            "duì jiǎng jī 对讲机",
            "jǐng chē 警车",
            "lù yīn bǐ 录音笔"
        ],
        environment: [
            "dà mén 大门",
            "bō li 玻璃",
            "jiàn kòng tóu 监控头",
            "gōng ān biāo zhì 公安标志",
            "dēng 灯"
        ]
    },
    "邮局": {
        title: "小小邮递员",
        core: [
            "yóu dì yuán 邮递员",
            "gù kè 顾客",
            "yóu jú 邮局",
            "guì tái 柜台",
            "bāo guǒ jiān 包裹间"
        ],
        items: [
            "xìn 信",
            "yóu piào 邮票",
            "xìn fēng 信封",
            "bāo guǒ 包裹",
            "kuài dì 快递",
            "qiān zì bǐ 签字笔",
            "zhǐ xiāng 纸箱"
        ],
        environment: [
            "yóu xiāng 邮箱",
            "zhǐ shì pái 指示牌",
            "zhuō zi 桌子",
            "yǐ zi 椅子",
            "kuài dì jià 快递架"
        ]
    },
    "面包店": {
        title: "香喷喷的面包店",
        core: [
            "miàn bāo shī 面包师",
            "diàn yuán 店员",
            "gù kè 顾客",
            "diàn pù 店铺",
            "kǎo xiāng 烤箱"
        ],
        items: [
            "miàn bāo 面包",
            "dàn gāo 蛋糕",
            "nǎi yóu 奶油",
            "miàn fěn 面粉",
            "jī dàn 鸡蛋",
            "táng 糖"
        ],
        environment: [
            "zhǎn guì 展柜",
            "dēng 灯",
            "mén pái 门牌",
            "zhuō yǐ 桌椅",
            "bō li chuāng 玻璃窗"
        ]
    },
    "水果店": {
        title: "新鲜水果店",
        core: [
            "lǎo bǎn 老板",
            "gù kè 顾客",
            "shuǐ guǒ diàn 水果店",
            "huò jià 货架",
            "bīng guì 冰柜"
        ],
        items: [
            "píng guǒ 苹果",
            "xiāng jiāo 香蕉",
            "chéng zi 橙子",
            "xī guā 西瓜",
            "pú tao 葡萄",
            "cǎo méi 草莓",
            "máng guǒ 芒果",
            "lí 梨"
        ],
        environment: [
            "diàn pù 店铺",
            "yíng yè pái 营业牌",
            "diàn zǐ chèng 电子秤",
            "sù liào dài 塑料袋",
            "bō li chuāng 玻璃窗"
        ]
    },
    "宠物店": {
        title: "可爱宠物店",
        core: [
            "chǒng wù yī shēng 宠物医生",
            "diàn yuán 店员",
            "gù kè 顾客",
            "chǒng wù diàn 宠物店",
            "zhěn liáo shì 诊疗室"
        ],
        items: [
            "xiǎo gǒu 小狗",
            "xiǎo māo 小猫",
            "tù zi 兔子",
            "cāng shǔ 仓鼠",
            "chǒng wù liáng 宠物粮",
            "chǒng wù wán jù 宠物玩具",
            "chǒng wù chuáng 宠物床"
        ],
        environment: [
            "lóng zi 笼子",
            "zhǎn guì 展柜",
            "dì bǎn 地板",
            "dēng 灯",
            "xiāo dú yè 消毒液"
        ]
    }
};

// 获取所有场景名称
function getAllScenes() {
    return Object.keys(vocabularyLibrary);
}

// 根据场景名称获取词汇
function getVocabulary(scene) {
    return vocabularyLibrary[scene] || null;
}

// 通用词汇 fallback，用于自定义场景
function getFallbackVocabulary() {
    return {
        title: "快乐识字小报",
        core: [
            "rén wù 人物",
            "shè shī 设施",
            "gōng jù 工具",
            "dì diǎn 地点"
        ],
        items: [
            "wù pǐn 物品",
            "yòng jù 用具",
            "shí pǐn 食品",
            "wán jù 玩具",
            "shū 书",
            "bǐ 笔"
        ],
        environment: [
            "tiān kōng 天空",
            "dà dì 大地",
            "shù 树",
            "huā 花",
            "fáng wū 房屋"
        ]
    };
}