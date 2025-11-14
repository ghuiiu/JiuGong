import React, { useState, useEffect } from 'react';

// 格式化类象文本，将标题加粗并移除括号
const formatLeixiangText = (text) => {
    if (!text) return { __html: '' };
    const htmlText = text.replace(/【(.*?)】/g, '<strong>$1</strong>');
    return { __html: htmlText.replace(/\n/g, '<br />') };
};

// 十二地支万物类象数据 (已更新)
const dizhiData = {
  '子': { wanwuleixiang: '【概念】:首领、名人、智慧、聪明、豪奢、阴私、奸邪、暗味、色欲、悲泣、丢失、策划者、战略家、洞察力、流动性、潜在能量。\n【人物】:女人、儿童、艺人、书画者、盗贼、好色之人、旅游之人、科学研究者、文化事业、化学行业、秘书、会计、水上工作者、运输者、从事液体物质经营者、黑衣人、混血人、淫乱人、心理学家、侦探、航海者、潜水员、调酒师、药剂师。\n【形态】:面黑或眼大、大头、身体圆润、皮肤光滑、发质细密、体型匀称。\n【性情】:可圆可方、处事圆滑、上善若水、聪明吉祥、适应性强、善变、含蓄、隐忍、情感丰富。\n【人体】:肾、精神、血液、血管、大脑、卵子、脚趾、生殖系统、内分泌系统、精液、经血、骨髓、泌尿系统。\n【动物】:老鼠、田鼠、鸟类、蝙蝠、鱼类、喜水动物、海豚、水母、水獭、海鸥、章鱼。\n【姓氏】:洪、水、海、江、沈、潘、游、浦、池、潭。\n【植物】:蔬菜、水果、水草、芦苇、荷花、棱角、水稻等一切水中生长的植物、水葫芦、茭白、浮萍、睡莲、海带、紫菜。\n【静物】:书画、乐器、珠宝玉器、墨水、颜料、首饰、筐、笼、绳索、汤匙、碗、杯、桶、瓶、盆、瓮、液体物品、丝绸、布匹、大豆、茶、糖、盐、饮品、车、船、交通工具、潜水装备、航海仪器、温度计、血压计、洗涤剂、化妆品。\n【地理】:江、河、湖、海、塘、沟渠、安河、道路、水管、厕所、厨房、水池、喷泉、水厂、饮料厂、化工厂、水库、湿地、水井、下水道、污水处理厂、水族馆。\n【方位】:正北。\n【星宿】:玄武七宿中的女宿、虚宿、危宿。\n【分野】:吴地、青州、江苏南部、上海。山东北部、东部。\n【天时】:雨、雪、雾、霜、露水、雹、潮湿、极夜。\n【食物】:黑豆、黑芝麻、黑木耳、黑米、海带、紫菜、贝类、螃蟹、冬瓜、黄瓜、梨、白菜、黄瓜。\n【色彩】:黑色、深蓝色、藏青色。\n【五行】:阳水。\n【五味】:咸。\n【五音】:羽。\n【数字】:1、6。' },
  '丑': { wanwuleixiang: '【概念】:忠厚、正直、贤良、福德、职称、难堪、丑陋、田宅、房屋、财产、院落、争斗、诅咒、冤仇、告状、官司、举荐、稳固、承载、包容、务实、保守、固执、闭塞、压抑、隐藏。\n【人物】:领导、房地产经纪、种植者、采矿者、长者、父母、僧人、基督徒、教徒、驼背、个子矮、瘸子、建筑师、陶艺家、地质学家、殡葬从业者、仓库管理员、农业技术员。\n【形态】:丑陋、矮子、瘸子、驼背、大肚子、秃发人、眼睛有毛病者、鼻子有毛病者、嘴有毛病者、诅咒的人、受冤屈的人、精神病、言语瓮里瓮气、体型敦实、肤色偏黄、肤质粗糙、面部轮廓方正。\n【性情】:忠厚、贤良、说话不好听、爱骂人、告状、务实肯干、耐心坚韧、不善变通、内心执着、情绪内敛。\n【人体】:脾、胃、肠、血管、精神、大脑、神经、足、棉布、眼睛、子宫、结肠、脾脏、肛门、嘴唇、肌肉、脂肪、消化系统、胰脏。\n【动物】:牛、马、驴、骡、羊、猪、龟、鳖、蜈蚣、鸭、鹅等、蚯蚓、蜗牛、蟾蜍、穿山甲、蚂蚁、土拨鼠。\n【姓氏】:田、陈、黄、郭、邱、岳、陶、尹、韦、庄。\n【植物】:蔬菜、瓜果、桑树、地瓜、土豆、山药、萝卜、生姜、大蒜、莲藕、花生、芋头、人参。\n【静物】:车、首饰、珠宝、柜子、尺子、食物、枯物、锁、钥匙、鞋子、陶罐、砖块、石磨、犁耙、锄头、水泥、沙袋、保险柜、土地证。\n【地理】:主桑园、河流、桥梁、宫殿、礼堂、寺庙、仓库、田园、菜地、监狱、死尸、坟墓、丘陵、堤坝、城墙、窑洞、矿坑、地下室、垃圾场、污水处理站。\n【方位】:北偏东。\n【星宿】:斗宿、牛宿、女宿。\n【分野】:吴越之地、扬州。\n【天时】:阴天、多云、雨天、湿气、梅雨、雾霾、沙尘暴。\n【食物】:小米、南瓜、山药、红薯、土豆、胡萝卜、生姜、蜂蜜、牛肉、羊肉。\n【色彩】:黄色、土黄色、棕黄色、米黄色。\n【五行】:阴土。\n【五味】:甘。\n【五音】:宫。\n【数字】:5、10。' },
  '寅': { wanwuleixiang: '【概念】:开始、发挥、实际、变化、木器、文章、文艺、艺术、教育、管理、婚姻、喜庆、生机、成长、突破、开创、革新、扩张、冲动、倔强。\n【人物】:官员、领导、管理员、朋友、家长、丈夫、女婿、文化人、医生、药品产销者、医疗器械产销者、教徒、木匠、艺人、教育工作者、采矿者、园林设计师、林业工作者、雕塑家、出版编辑、武术教练、探险家。\n【形态】:方脸、面色青白、额头大、有胡须、身材魁梧、身形挺拔、眉眼舒展、轮廓分明、行动敏捷。\n【性情】:仁慈、虚伪、伪装、易怒、积极进取、热情豪爽、刚直不阿、固执己见、充满活力。\n【人体】:肝、胆、发、口、眼、筋、手、指甲、腿、神经系统、韧带、关节、淋巴、足少阳胆经、筋脉。\n【动物】:老虎、豹子、猫、狐狸、狗、啄木鸟、狮子、狼、松鼠、猫头鹰、老鹰、长颈鹿。\n【姓氏】:林、杨、柳、柏、桂、柴、梁、梅、樊、柯。\n【植物】:高大树木、竹子、果树、花木等、松树、槐树、梧桐树、白桦树、樱花树、甘蔗、芦苇。\n【静物】:横梁、柱子、电杆、屏风、保健、炉灶、车后轮、香炉、盆、桌椅、桥梁、竹制品、蔬菜、食品、书籍、文件、袜子、鞋子、衣服、虎画、毛画、山水画、乐器、木雕、书架、衣柜、毛笔、竹筏、秋千。\n【地理】:山林、桥梁、花园、草坪、果园、丘陵、房山、柱状建筑、办公室、寺院、塔等、森林保护区、林场、公园、艺术馆、健身房、体育馆。\n【方位】:东北。\n【星宿】:尾宿、箕宿、斗宿。\n【分野】:燕地、幽州。\n【天时】:风、云、春天、惊蛰、春分、黎明、多风天气。\n【食物】:菠菜、芹菜、韭菜、豆芽、青椒、柠檬、酸梅、坚果、绿色蔬菜、猪肝。\n【色彩】:绿色、青色、翠色、橄榄绿。\n【五行】:阳木。\n【五味】:酸。\n【五音】:角。\n【数字】:3、8。' },
  '卯': { wanwuleixiang: '【概念】:逃亡、振动、摇摆、急促、消耗、失盗、流动、文化、艺术、欢乐、祥和、柔和、生长、延展、传播、灵动、敏感、细腻、多变。\n【人物】:长子、富贵女子、丈夫、母亲、姑母、教徒、偷盗者、艺人、诗人、作家、画家、舞蹈家、记者、导游、服装设计师、美容师、快递员。\n【形态】:面长、脸色青白、大脑门、身体细长、身形纤瘦、线条流畅、举止轻盈、眉眼秀丽。\n【性情】:冲动、直白、说话不拐弯抹角、性急、活泼开朗、情感丰富、善于表达、心思细腻、缺乏耐心。\n【人体】:十指、毛发、肝、胆、四肢、胆经、肝经、脖子、手腕、脚腕、膝盖、肩头、指甲、筋腱、乳腺、泪腺、内分泌系统。\n【动物】:兔子、松鼠、羊、鹿、水獭、旱獭、蝴蝶、蜻蜓、蛐蛐、甲壳虫、天鹅、鸽子、鸳鸯、燕子、蚕、蜜蜂。\n【姓氏】:叶、苗、花、蓝、蔡、苏、苗、萧、符、茅。\n【植物】:花草、叶子、植物的茎、农作物、兰花、月季、茉莉花、蒲公英、薄荷、芦苇、稻苗。\n【静物】:家具、床、柜、窗、茶几、船、车、被子、毯子、衣物、药材、书、报、材料、纸张、扇子、窗帘、围巾、丝巾、乐器、相框、相册、梳子。\n【地理】:桥梁、道路、大街、车船、树木、森林、花园、艺苑、绿化带、步行街、艺术馆、画廊、美容院、服装店。\n【方位】:东方。\n【星宿】:心宿、房宿。\n【分野】:宋地、豫州。\n【天时】:风、云、春分、清明、仲春、清晨、微风天气。\n【食物】:绿豆、豌豆、空心菜、豆角、黄瓜、杨梅、话梅、绿茶、豆芽。\n【色彩】:绿色、嫩绿、浅绿、草绿、葱绿。\n【五行】:阴木。\n【五味】:酸。\n【五音】:角。\n【数字】:3、8。' },
  '辰': { wanwuleixiang: '【概念】:斗争、死丧、困难、牢狱、官司、迟滞、玩恶、坚硬、凶怪、打架、动摇、辈分、惊恐、焦虑、孕育、恶梦、自缢、停滞、阻碍、积累、守护、防御、孕育新生、混沌未开、潜藏危机。\n【人物】:黑社会、流氓、无赖、公检法人员、军人、安全工作者、捕猎者、杀人犯、病人、医生、律师、寡妇、将要死亡的人、孕妇、胖人、保安、狱警、城管、考古学家、地质勘探员、仓库保管员、殡葬师、调解员。\n【形态】:圆脸、满脸严肃、冷酷、色黄、多须、体态丰腴、身形壮实、面部线条硬朗、眼神锐利。\n【性情】:心狼手辣、心情冷酷、思想顽固、邪恶多淫、坚韧不拔、固执己见、果敢决绝、野心勃勃、缺乏变通。\n【人体】:肠、胃、胸、乳、眼睛斜视、视物昏花、臀、脾、作践、项背、坐骨神经、肌肉、脂肪、消化系统、胰腺。\n【动物】:龙、蛟、鱼类、蜥蜴、蚯蚓、不带翅膀的虫、昆虫类的幼虫、鳄鱼、穿山甲、刺猬、土拨鼠、蜗牛、田螺。\n【姓氏】:田、黄、程、杜、邱、岳、陶、陆、陈、庄。\n【植物】:农作物、蔬菜、瓜果、桑树、地瓜、土豆、山药、植物的根、玉米、高粱、芋头、红薯、莲藕、茨菇、荸荠。\n【静物】:瓷盆、瓦罐、甲胄、渔网、缸瓮、钱物、头盔、盆、皮毛、衣物、五谷、米麦、药品、碾磨、香纸、石磨、石臼、土灶、砖瓦、陶器、保险柜、存钱罐、土地契约、古玩、农具。\n【地理】:走廊、寺观、沟渠、土堆、浅滩、删减、泥泞、池塘、山包、高岗、坟墓、庄稼地、医院、公检司法机关、矿山、采石场、堤坝、防洪闸、垃圾填埋场、污水处理厂、养老院、烈士陵园。\n【方位】:东偏南。\n【星宿】:角宿、亢宿。\n【分野】:郑地、兖州。\n【天时】:龙卷风、台风、飓风、浓云密布、暴雨、雷暴、沙尘、谷雨、季春。\n【食物】:小米、玉米、南瓜、红薯、山药、芋头、土豆、牛肉、蜂蜜、饴糖。\n【色彩】:黄色、深黄、金黄、橙黄、褐黄。\n【五行】:阳土。\n【五味】:甘。\n【五音】:宫。\n【数字】:5、10。' },
  '巳': { wanwuleixiang: '【概念】:信息、惊扰、怪异、争斗、口舌、流血、变化、乞索、讨债、赏赐、奖赏、聪明、狡诈、虚伪、忧愁、文艺、轻狂、谩骂、犯法、灵动、转化、传播、热情、躁动、突发、虚浮、短暂。\n【人物】:精神病患者、经常做梦的人、怪人、流血受伤的人、爱打架者、讨债者、文艺工作者、犯法者、虚伪狡诈者、厨师、歌手、少女、美人、乞丐、妇人、记者、主播、广告策划、魔术师、网络博主、消防员、电工、电焊工。\n【形态】:红脑门、大嘴、头发黄、眼目不整、水蛇腰、哈腰、走路摇摆、身形纤细、皮肤偏红、眼神闪烁、动作敏捷。\n【性情】:狡猾善变、神经质、虚伪怪异、精神恍惚、思维活跃、热情奔放、急躁冲动、敏感多疑、缺乏耐心。\n【人体】:血液、心、面部、口腔、喉咙、齿、唇、左肩、小肠、眼睛、肛门、血管、内分泌腺、舌、三焦经、头部神经。\n【动物】:蛇、蚓、蝉、萤火虫、飞虫、飞鸟、蜥蜴、鳝鱼、蝴蝶、蜻蜓、蜜蜂、燕子、麻雀、蜈蚣。\n【姓氏】:朱、夏、许、郑、丁、焦、黎、罗、卢、贺。\n【植物】:植物的尖部、藤萝、瓜秧、牵牛、蒺藜、爬山虎等蔓状类植物、向日葵、辣椒、仙人掌、仙人球、凤仙花、昙花。\n【静物】:文字、文件、文书、书画、证件票据、砖瓦、花果、烟囱、电视机、灯、手机、电器、发热物体、火光、烟雾、火灾、霓虹灯、蜡烛、打火机、火柴、音响设备、投影仪、电子屏幕。\n【地理】:热闹向阳之地、娱乐场所、砖厂、化工厂、弯曲的河流、弯曲的小路、长城、电器店、酒吧、舞厅、直播间、网吧、发电厂、烧烤摊、加油站。\n【方位】:南偏东。\n【星宿】:翼宿、轸宿。\n【分野】:楚地、荆州。\n【天时】:星星、炎热、盛夏、中午、夏至、闪电、高温天气、干旱。\n【食物】:辣椒、生姜、大蒜、桂圆、荔枝、红枣、巧克力、羊肉、红糖、红酒。\n【色彩】:红色、玫红、橙红、深红、绛红。\n【五行】:阴火。\n【五味】:苦。\n【五音】:徵。\n【数字】:2、7。' },
  '午': { wanwuleixiang: '【概念】:惊恐、疑惑、口舌、是非、诚信、火光、文书、诅咒、胎孕、词讼、信息、光彩、热烈、权威、爆发、显赫、照亮、躁动、激烈、彰显。\n【人物】:富商、名人、经理、第三者、善良的人、教徒、爱骑马的人、纺织者、胆小者、电业、惊恐者、胎孕、爱骂人者、文化人、广告经营者、导演、演员、制片人、工矿冶炼、兵工、烧伤者、烫伤者、发烧者、企业家、消防员、灯光师、主持人、珠宝商。\n【形态】:目圆、面赤、身体高大、身形挺拔、面色红润、眼神锐利、气势威严。\n【性情】:脾气急躁、点火就着、热情豪爽、果断直接、自尊心强、易冲动发怒、充满自信。\n【人体】:心、口、目、血液、神经、小肠、头、舌、肚脐、面部神经、咽喉、瞳孔、血液循环系统。\n【动物】:马、鹿、獐、麝、漂亮的鸟类、凤凰、孔雀、雄鹰、火烈鸟、鹦鹉、猫头鹰。\n【姓氏】:马、朱、许、邓、丁、夏、骆、焦、黎、卢。\n【植物】:花、盆景、绿篱、观赏树、牡丹、玫瑰、石榴、紫薇、木棉、向日葵。\n【静物】:电话、信息、手机、文章、电视机、书画、旌旗、裤子、枪炮弹药、烟花爆竹、丝绸、布料、棉麻织品、锅炉、暖气、奖杯、皇冠、宝石、金饰、太阳能板、激光设备、霓虹灯牌、火焰喷射器。\n【地理】:漂亮壮丽的建筑物、客厅、大厅、厨房、窑燥、窗户、电影院、山岭、娱乐场所、电站、电子设备厂、商店、炉治、高岭、田园、道路、鸟窝、鸡窝、乌笼子、皇宫、剧院、博物馆、珠宝店、锅炉房、烧烤店、火焰山景区。\n【方位】:南方。\n【星宿】:星宿、张宿。\n【分野】:周地、三河。\n【天时】:闪电、太阳、炎热、正午、夏至、酷暑、雷暴、极光、日全食。\n【食物】:辣椒、羊肉、桂圆、荔枝、红枣、巧克力、红酒、火锅、烧烤、生姜。\n【色彩】:红色、大红色、正红色、朱红色、紫红色。\n【五行】:阳火。\n【五味】:苦。\n【五音】:徵。\n【数字】:2、7。' },
  '未': { wanwuleixiang: '【概念】:口味、味道、酒食、宴会、婚姻、喜庆、拜神、召见、会见、小的收获、否定、滋养、包容、储蓄、沉淀、调和、服务、庇护、安逸。\n【人物】:丰满之人、胖人、喜食者、好打扮者、经营酒水者、厨师、调酒师、茶师、教徒、经营食品者、父母、老人、姑嫂、姨妹、寡妇、营养师、美食评论家、糕点师、家政服务人员、保育员、酒店经理、婚庆策划师。\n【形态】:肥胖、丰满、肉多、皮肤干燥、唇厚、脸型圆润、体态富态、行动迟缓、笑容和蔼。\n【性情】:豪爽好饮、乐观性直、知书达理、温和宽容、乐于助人、安于现状、注重享受、缺乏决断。\n【人体】:头、胃、肝、脊柱、右肩、腹腔、手、口舌、脾脏、胰腺、肌肉、脂肪组织、消化系统。\n【动物】:海鲜、河虾、羊、鹿、驴、骡等一切能提供人们饮食的动物、奶牛、鹅、鸭、鸽子、鹌鹑、蜗牛。\n【姓氏】:田、黄、陈、程、邱、岳、陶、韦、尹、庄。\n【植物】:农作物、蔬菜、果树等一切能提供人们饮食的植物、葡萄、苹果、梨、香蕉、西瓜、甘蔗、南瓜。\n【静物】:盘子、碗、帽子、衣裳、印信、酒器、用嘴的乐器、医疗器械、药品、窗帘、食品、陶罐、砂锅、蒸笼、餐具、餐巾、桌布、储物箱、棉被、枕头。\n【地理】:院子、墙、坑、低洼处、沼泽、湖泊、监狱、动物的圈、水库、自来水、厨房、田宅、田地、坟墓、田野、砖厂、庙宇、神祠、养老院、疗养院、甜品店、餐厅、农家乐、粮仓、储物室。\n【方位】:南偏西。\n【星宿】:井宿、鬼宿。\n【分野】:秦地、雍州。\n【天时】:多云、燥热、长夏、午后、闷热天气、梅雨季节、潮湿气候。\n【食物】:糯米、红枣、桂圆、蜂蜜、山药、南瓜、土豆、牛肉、羊肉、黄酒。\n【色彩】:黄色、淡黄、米黄、琥珀黄、棕黄。\n【五行】:阴土。\n【五味】:甘。\n【五音】:宫。\n【数字】:5、10。' },
  '申': { wanwuleixiang: '【概念】:运动、传递、道路、疾病、精神、意识、交易、失脱、问题、阻隔、困难、肃杀、决断、变革、锐利、收敛、权威、斩断、规范。\n【人物】:军人、公检法、猎人、恶人、旅游者、首饰加工者、冶炼者、金属加工、汽车制造者、财务、经商、医生、屠宰、穿孝的人、律师、法官、警察、飞行员、机械工程师、钟表匠、珠宝鉴定师、外科医生。\n【形态】:圆脸、圆眼、脖子粗短、脑门后平、身材肥大、骨骼突出、轮廓硬朗、眼神锐利、皮肤偏白。\n【性情】:严肃、不怒而威、急躁、刚正不阿、果断决绝、原则性强、冷漠理智、缺乏变通。\n【人体】:大肠、右胸、右臂、骨、肺、食道、气管、骨骼系统、关节、牙齿、皮肤、呼吸系统、免疫系统。\n【动物】:狮子、老虎、猴子、猿、猩猩、狼、鹰、猫头鹰、蛇、犀牛、鲨鱼。\n【姓氏】:金、吕、姜、钟、徐、汤、武、谢、柯、方。\n【植物】:大麦、坚果、榛子、核桃、栗子、松子、胡桃、仙人掌、龙舌兰、铁树、松树。\n【静物】:刀、剑、武器、绢帛、经文、羽毛、药物、金银、铁器、汽车、飞机、石制品、金属制品、水泥制品、手术刀、钥匙、钟表、硬币、奖杯、铁轨、防盗门、保险柜、雕塑、金属护栏。\n【地理】:道路、关口、路障、悬崖、湖、池、河水之发源地、灵柩、神堂、佛堂、麦地、机械场、金属加工冶炼厂、水泥厂、首饰厂、海关、监狱、法庭、机场、高速公路、矿山、五金店、兵器库。\n【方位】:西偏南。\n【星宿】:参宿、觜宿。\n【分野】:晋地、益州。\n【天时】:霹雳、闪电、秋天、霜降、傍晚、台风、冰雹、雷电交加的天气。\n【食物】:白萝卜、梨、杏仁、银耳、百合、牛奶、鸭肉、鸡肉、螃蟹。\n【色彩】:白色、金色、银色、铅灰色、铂金色。\n【五行】:阳金。\n【五味】:辛。\n【五音】:商。\n【数字】:4、9。' },
  '酉': { wanwuleixiang: '【概念】:密谋、筹划、策划、缜密、精致、细节、完美、金融、经济、市场、交易、买卖、收敛、肃杀、规则、秩序、沉淀、冷静、尖锐、权威。\n【人物】:经商人、策划人、总经理、细致完美的人、资助自己的异性朋友、女人、女友、第三者、戴金银首饰的人、歌星、律师、教师、从事说教工作的人、金融工作者、经纪人、银行工作者、刀伤的人、会计师、审计师、珠宝设计师、翻译、礼仪培训师、质检员、品酒师。\n【形态】:形貌端庄、面色黄白、声音清脆圆润、体型修长、线条流畅、五官精致、举止优雅。\n【性情】:文静、文雅、谈吐不凡、细腻认真、心思缜密、追求完美、注重细节、敏感多虑、外柔内刚。\n【人体】:右肋、手臂、口、耳、目、嘴、鼻、肛门、尿道、手、骨骼、经血、小肠、呼吸系统、皮肤、毛发、牙齿、生殖系统。\n【动物】:鸡、鸽、鸭、鹅、羊、善鸣叫的鸟类、鹦鹉、孔雀、猫头鹰、喜鹊、啄木鸟。\n【姓氏】:金、钱、吕、钟、贾、贺、钮、戴、施、汤。\n【植物】:葱、姜、辣椒、大蒜、小麦、辛辣植物、薄荷、茴香、香菜、韭菜、洋葱。\n【静物】:金银、首饰、皮革、玻璃制品、金属制品、玉石制品、镜子、玻璃、宝剑、小刀、手术刀、钱币、信用卡、珠宝、首饰、洗衣机、瓜果、口罩、石柱、石碑、酒制品、菜食、餐具、奖杯、精密仪器、钢笔、梳子、剪刀、瓷器、银器。\n【地理】:门、窗、路、停车场、平坦之地、跑道、光滑之地、酒店、房子、车子、乐器、金融大厦、商场、珠宝店、展览馆、音乐厅、美术馆、写字楼。\n【方位】:西。\n【星宿】:胃宿、昴宿。\n【分野】:鲁地、徐州。\n【天时】:霜、雪、深秋、傍晚、凌晨、阴天、大雾天气。\n【食物】:白萝卜、银耳、杏仁、百合、梨、牛奶、豆腐、螃蟹、鸭肉。\n【色彩】:白、乳白、银白、象牙白、珍珠白。\n【五行】:阴金。\n【五味】:辛。\n【五音】:商。\n【数字】:4、9。' },
  '戌': { wanwuleixiang: '【概念】:欺诈、虚伪、虚耗、虚假、思考、空虚、伪装、虚幻、缥缈、茫然、不切合实际、深邃、精神、宗教、厚重、收藏、结束、保守、制约、沉稳、神秘、潜藏、转变。\n【人物】:军人、狱警、门卫、长者、教徒、猎人、恶人、黑社会、强盗、乞丐、善人、小孩、舅舅、妹妹、建筑者、保安、消防员、古董收藏家、考古学家、哲学家、占卜师、风水师、守墓人。\n【形态】:方脸、眼泡大、嘴唇厚、手掌松软、皮肤干燥、体型壮实、骨骼较大、面部轮廓分明、神色沉稳。\n【性情】:慈祥、宽厚、态度安然、稳重踏实、坚守原则、沉默寡言、固执保守、外柔内刚。\n【人体】:命门、膀胱、腿足、腹部、胃、脾、臀、胸、大肠、肌肉、脂肪、免疫系统、消化系统、内分泌系统。\n【动物】:狗、豺、狼、鹰、大雁、藏獒、秃鹫、狐狸、猫头鹰、骆驼。\n【姓氏】:田、黄、陈、邱、岳、陶、陆、尹、庄、程。\n【植物】:红柳、甘草、枸杞、枣树、仙人掌、地黄等沙漠或抗旱的植物、沙棘、龙舌兰、沙枣树、梭梭树、胡杨。\n【静物】:服装、鞋履、刀剑、手铐、刑具、农具、钥匙、锁头、碾磨、瓦器、石块、出土文物、佛珠、坛子、坚硬之物、干燥之物、炉子、燥、变压器、瓷器、锁、药箱、钥匙、尸骨、保险柜、金属工具、雕塑、石碑、砖瓦、陶器、石磨、秤砣、火盆、香炉。\n【地理】:高岗、高坡、山岭、寺观、学校、牢狱、冶炼厂、化工厂、堂屋、坟墓、墙垣、矿山、采石场、火葬场、垃圾处理场、变电站、停车场、城墙、城堡。\n【方位】:西偏北。\n【星宿】:奎宿、娄宿。\n【分野】:赵地、冀州。\n【天时】:云、阴天、秋季、霜降、黄昏、阴天、大风天气。\n【食物】:红薯、山药、土豆、南瓜、栗子、核桃、牛肉、羊肉、狗肉。\n【色彩】:黄色、深黄、棕黄、橙黄、土黄。\n【五行】:阳土。\n【五味】:甘。\n【五音】:宫。\n【数字】:5、10。' },
  '亥': { wanwuleixiang: '【概念】:惊讶、胆怯、流动、光明、召见、隐私、脏脏、偷盗、目眩、恍惚、困难、疑惑、争斗、沉溺、索取、潜藏、滋润、幽暗、包容、终结、混沌、孕育、迷离。\n【人物】:儿童、军人、酗酒人、乞丐、艺人、盗贼、产销饮品者、风流淫荡之人、下流之人、阴谋之人、哭泣之人、腹泻之人、心理咨询师、潜水员、调酒师、药剂师、神秘学研究者、流浪者、隐士。\n【形态】:长脸、黑面、手脚也黑、大头、身形圆润、体态柔和、眼神深邃、行动迟缓。\n【性情】:聪明伶俐、精神恍惚、神经衰弱、风流淫荡、敏感细腻、随波逐流、善于隐藏、优柔寡断、情感丰富。\n【人体】:眼、头发、毛发、肾、膀胱、血液、体液、分泌物、肛门、脚、生殖系统、内分泌系统、骨髓、淋巴、泌尿系统。\n【动物】:猪、熊、鱼虾等水中生长的动物、鲸鱼、海豚、水獭、章鱼、墨鱼、海象。\n【姓氏】:水、江、海、洪、游、潘、沈、浦、池、潭。\n【植物】:梅花、葫芦、水草、海带、荷花、水稻、菱角、芦苇等水中生长的植物、睡莲、浮萍、茭白、水葫芦、紫菜、海带。\n【静物】:笔墨、布匹、毛皮、帐子、麻布、图画、幔帐、伞、雨具、斗笠、圆环、酱油、醋、糖、盐、饮料、渔网、救生圈、热水袋、浴缸、水壶、墨汁、墨砚、丝绸、雨衣。\n【地理】:庭院、菜园、墙角、低洼地、江河、湖海、仓库、寺院、楼台、饮料厂、酒厂、盐场、酱油厂、浴场等、湿地、沼泽、地下河、水库、水族馆、游泳馆、温泉、地下室。\n【方位】:北偏西。\n【星宿】:室宿、壁宿。\n【分野】:卫地、并州。\n【天时】:云、阴天、冬天、深夜、大雾、细雨、冰雪、极寒天气。\n【食物】:黑豆、黑芝麻、黑木耳、黑米、海带、紫菜、海参、墨鱼、猪腰、鸭肉。\n【色彩】:黑色、蓝色、深蓝、藏青、墨色。\n【五行】:阴水。\n【五味】:咸。\n【五音】:羽。\n【数字】:1、6。' }
};

// 九宫格数据
const ninePalacesData = [
    { bagua: '巽', wuxing: '木', color: '#4CAF50', dizhi: ['辰', '巳'], wanwuleixiang: '【巽阴木】：为风，使万物消散，其好动而慢，进退无常，具有自由活动和渗透的特性\n【归纳】：飘动、巧妙、三教九流、缺乏针对性的，条、藤、管、任意状、外实内虚，具散发、传播性质的人事物\n【象意】：自由运动、流动徘徊、不稳定、渗透、忙碌奔波、轻浮、空虚、随声附和、基础不稳、顺从、疑惑、轻快、深入浅出、高度、货运、迷途、谦逊、荣誉、普遍性、摸不着边际\n【性情】：进退不果、柔和谦虚、心情不定、虛情假意、没有主见、超俗世外、华而不实、反复不定、难以决断、优柔寡断、心情徘徊、狡猾市侩\n【形态】：基础差的、外实内虚、外刚内柔，轻浮，忙碌、波动、神奇的、烟状气态、向下向里发展、上实下虚、游动传播\n【天时】：刮风、巨风、龙卷风、臭气\n【地理】：东南方、花木茂盛之地，草原，寺观楼台，洞穴、山林之地，邮局， 过道，长廊，升降机，传送带，工艺厂，码头，商店，电梯，各种管理处，通风道、直升机、索道、盘山公路、出入口、芦苇荡\n【人物】：长女、科技人员、教师、僧尼、仙道之人、商人、尼姑、狡猾者、流浪者、优柔寡断者、文质彬彬者、新闻人员、公安人员、能工巧匠、自由职业者、寡妇、秃头、木匠、有狐臭、营销员\n【动物】：鸡、鸭、鹅、蝴蝶、蚯蚓、蜻蜓、蛇、带鱼、鳝鱼等（长条类）\n【靜物】：树木、木制品，纤维品，竹木品，香烟，水果，丝绳，药材，汽艇，帆船，宣传品，各种票据，下面有口之物、草鞋、椅子、风筝、床、毛巾、抽屉、化妆品、雕刻物、有香味的东西\n【食物】：鸡肉、泥鳅、鲤鱼、大蒜、有刺激味的、胡萝卜、芹菜、韭菜\n【人体】：大腿、胆、肝、气管、神经、左肩、耳\n【疾病】：伤风、感冒，气管阻塞，哮喘、支气管炎、中风、肋骨神经痛、内脏疾病、肝脏损害、脱肛、胆结石、脱发、 食道疾病、特疮、狐臭、发恶臭的病、毛发病、动脉硬化、骨折、受风寒、疥癣、胆类疾病、传染病、坐骨神经痛、淋巴疾病、抽筋、强直强硬症，病情不稳定、左肩疼、胀气、忧郁症、血管病等\n【时间】：辰巳年月日时 \n【颜色】：绿色，碧绿，洁白\n【姓氏】：草木旁，排行4、5、3、8', topText: '4538 兑 巽 坤' },
    { bagua: '离', wuxing: '火', color: '#F44336', dizhi: ['午'], wanwuleixiang: '【离阴火】：外刚内柔，离为火，其性好动而躁，具有光明，美丽，变化，迅速等特性。归纳为多彩、散发热量、外显、出众、深度内涵、求真的人事物\n【象意】：光明、文明、前进、上升、华丽鲜艳、光彩照人、显示轻浮、流动、时尚、枯燥、空虚、装饰、文章、文学、巧言聪明、尊敬、化妆、警惕、文采、远见、洞察、判断、鉴定、餐馆、暴露、虚伪\n【性情】：重礼节、爱美、喜欢装扮、虚心好学、知书达理、易冲动、性急暴躁、肉心虚荣、聪敏、名誉、色情\n【形态】：鲜明、明亮、发光、美丽、可燃、冒火\n【天时】：晴天、热天、干旱、彩虹、光、闪电、云霞\n【地理】：南方、朝阳的场所、电影院、图书馆、印刷厂、冶炼厂、电视台、火车站、火山、教堂、华丽街道、学校、电厂、广告牌、美容院、画廊、殿堂\n【人物】：中女、文人、目疾人、中层干部、漂亮的人、美容师、作家、画家、编辑、纪检员、白领、艺术家、多情的人、幻想者、摄影者、影视工作者、通信行业、侦查员、博学者、虚伪的人\n【动物】：龟、带壳的蚌类、蟹、鸟、凤凰、孔雀、萤火虫、硬壳虫\n【静物】：报刊、图书、字画、文件、证件、电话、广告、打火机、手机、电动机、锅炉、玻璃门窗、电脑、电视、复印机、化妆品、电气焊工具、电子、电器产品\n【食物】：烧烤类、味苦的食物、贝类、虾蟹、红色食物\n【人体】：眼睛、头部、血液、心脏、乳房、小肠、女人私处\n【疾病】：心脏病、眼疾、视力减退、近视、色盲、头疼、精神疲劳、神经错乱、耳疾、失眠、幻觉症、烫伤、热症、面部疾病\n【颜色】：红色、紫色、花色 \n【姓氏】：火字旁的、红、赤、紫', topText: '9327 乾 离 震' },
    { bagua: '坤', wuxing: '土', color: '#C28342', dizhi: ['未', '申'], wanwuleixiang: '【坤阴土】：为地，有生化万物之功，平稳发展，动静有序而安稳，具有潜意识和柔顺的特性\n【归纳】：乡土气息、可见花草、厚胖、粗糙、内部、第二位有关的人事物\n【象意】：大地、方形、平安、开阔、稳健、文雅、柔顺、平衡、包容、含蓄、勤俭、谦卑、依赖、迷惘、忧虑、慈悲、伏藏、消极沉默、优柔寡断、懦弱迟缓，卑贱丑陋、逆来受、敬奉神佛\n【性情】：温厚柔顺、行动迟缓、吝啬消极、感情暖昧、守信诚实、卑贱狭小、固执、保守、多重性格\n【形态】：方形、粗笨、柔软、平常、普通、共用、虚空、包容、黄色、粉状、平整、多数\n【天时】：阴天，雾气，冰霜、多云、露水、低气压、温暖\n【地理】：西南方、田野、乡村、农村、 民房、农贸市场、故乡、矿野、原籍、矮屋、平地、盆地、空地、仓库、肉联厂、鸡窝、兔圈、庄稼地\n【人物】：母亲、妇人、农民、群众、房地产、农牧业经营者、体胖、大腹人、忠厚之人、副手、书商、寡妇、建筑工人、胆小、丑陋、女领导、奶奶、领导夫人、皇后\n【动物】：牛、百兽、母马、乌鸦、鸽子、海鸥、夜行动物\n【静物】：方柔之物、水泥，砖瓦，五谷、布帛、丝棉、土中之物、食物、大车、衣服、药品、箱子、农具、日用品、书包、妇女用品、纸张、汽车\n【植物与食物】：苔、小麦、芹菜、柿子、面粉、肉类、长在土中的食物\n【人体】：腹，右肩，耳，肌肉，女性生殖器，肠，消化器官、右手、右臂、脾脏、肚脐\n【疾病】：胃疾、消化系统疾病、食欲不振、贫血、下体流血、过度疲劳、失眠、恶心、痢疾、消化不良、便秘、黄疸、皮肤病、肩周炎、虚脱、伤寒、健忘症、皮肤斑、浮肿、慢性病、晕症、癌症\n【时间】：农历六七月份，丑未年月日时\n【颜色】：深黄或黑色，\n【姓氏】：带士姓的人，排行2、5、8、10', topText: "875'10 巽 坤 坎" },
    { bagua: '震', wuxing: '木', color: '#4CAF50', dizhi: ['卯'], wanwuleixiang: '【震阳木】：为雷，使万物运动勇敢直前，具有震动，奋起，惊动的特征。蓄势震动、瞬间突发声音、出现动态效果的人、事、物\n【象意】：奋进，上升，躁动，积极，性急，冲动，兴起，显现，影响大，迅速、 喧哗、争论、转移、旺盛、发育、果断、生长、妄动\n【性情】：易怒、性急、多动少静、勤奋直爽、自尊心强、心烦易乱、倔强、宁死不屈、意气风发、积极果断、刚愎自用、独断专行、冲动鲁莽\n【形态】：震动、激烈、急躁、华而不实、有声有响、高速、勇敢、竞争、吃惊、外虚内实、上虚下实、好看而无内容、粗糙、移动\n【天时】：雷雨，地震，火山喷发，雷鸣、大冰雹、闪电、海啸、东风\n【地理】：东方、树木、竹林、草木繁茂、闹市，广播电台、歌舞厅、公安机关、军队、机场、战场、运动场、菜市场、停车场、花店、乐器店、游乐场、公园、夜总会、音乐厅、商店、噪声大的场所\n【人物】：长男、长子、名人、将帅、驾驶员、运动员、军人、飞行员、说大话的人、音乐家、易发怒的、壮士、精神过敏、警察、法官、社会活动家、歌手、吵架者、木匠、旅行者、狂人、足球爱好者、名医、学生\n【动物】：龙、蛇、百虫、鲤鱼、善鸣之物、昆虫、蜈蚣、燕子、蛛、蝉、蜂\n【静物】：木、竹、鲜花、芦苇，乐器、电话，飞机、汽车、火车、鞭炮、闹钟、音响、手机，裙裤、电器、铃铛、麦可风、武器、鼓、腰带、绳子、箱子\n【人体】：足、肝、发，声音、左肋、大拇指、舌、喉咙、左手臂、左手\n【食物】：醋、酸的食物、樱桃、柠檬、凤梨、橘子、蜜柑、梅子、海藻、蔬菜类、筋、蹄\n【疾病】：神经病、足疾、扭伤、脚气、发狂、歇斯底里、恐惧、精神失常、癫痫病、心悸、关节炎、肝脏疾病、气喘、喉咙疾病、手足麻痹、毛发病、神经衰弱、神经过敏、妇科病、腿痛、多动症、强迫症、碰撞性伤\n【时间】：春二月，卯年月日时（13）\n【颜色】：绿色，碧色\n【姓氏】：带“木”的人，排行3、4、8', topText: '3438 离 震 艮' },
    { bagua: '中', wuxing: '土', color: '#C28342', dizhi: [], wanwuleixiang: '【人物】：核心人物、领导、官吏、富人\n【身体】：中枢神经、脾胃、腹部、心脏\n【动物】：蛇、猴\n【静物】：房屋、土地、黄金、贵重物品、车辆\n【性格】：稳定、中庸、包容、固执\n【地理】：中央、城市中心、平地、高山\n【概念】：中央、核心、稳定、土', topText: '' },
    { bagua: '兑', wuxing: '金', color: '#FFD700', dizhi: ['酉'], wanwuleixiang: '【兑阴金】：为泽，为雨，其性偏激好静，动而下沉，至喜反忧，具有言辞喜悦向往的特性\n【归纳】：转换局势、深邃、口腔、管状内堵塞/流动、回收、表里不一、引导有关人事物\n【象意】：口舌、俏骂、吵闹、雄辩、讲演、言谈、娱乐、歌唱、亲密、爱欲、媚力、使上面开口、外软内坚、议论、饮食、舞会、色情、恩惠、和睦、敬爱、魅力、接吻\n【性情】：喜悦、口舌是非、阿谀奉承、开朗、色情、亲热、温和、多愁善感、重情讲义、忧愁、口馋\n【形态】：坚硬、顽固、口舌有关、说唱有关、不动、金黄、发光发亮、昂贵、光华、锋利\n【天时】：潮湿的天气、气压低、露水、阴雨连绵、小雨、黄昏、星星\n【地理】：西方、沼泽地、峡谷、湖泊、池塘、滑冰厂、娱乐场、井、坑、洞、穴、咖啡馆、废物收购站、音乐厅、娱乐场所、影剧院、公关部、会议室、小路\n【人物】：少女、二奶、坐台小姐、歌手、话务员、小女孩、教师、律师、讲解员、翻译、巫师、媒婆、神汉、导游、相声演员、性媚力者，经销人员，音乐家、评论家、牙医、厨师\n【动物】：羊、鸡、兔、猴、水鸟、沼泽地动物、猿猴\n【静物】：金银首饰、植物、乐器、带口之物，金属制品、破损物、垃圾箱、骨头、石榴、刀剑、剪刀、手术刀、油桶、锅碗、植物\n【食物】：荷叶、水草、芦苇、菱角、水稻、泥鳅、羊肉、石榴、啤酒、辣味食品\n【人体】：口、舌、牙齿、咽喉、肺、右肋、肛门、女性性器官、气管、胸部、大肠\n【疾病】：口腔疾病、牙病、舌病、咽喉病、气喘、胸部疾病、结核病、受伤、打伤、神经衰弱、性器官病、贫血、皮肤病、咳嗽、膀胱病、尿道病\n【时间】：秋天，8月，西年月日时 \n【颜色】：白色、浅黄、金色、金黄色 \n【姓氏】：带口字的，金字旁的，排行2、7', topText: '7249 坎 兑 巽' },
    { bagua: '艮', wuxing: '土', color: '#C28342', dizhi: ['丑', '寅'], wanwuleixiang: '【艮阳土】：为阻隔，艰难之意。有静止和安定的特性。（不是绝对的停止）。从硬到软， 有阻隔性，从大向小延伸，有纽带连接的人、事、物（如漏斗、显示器）\n【象意】：静止、呆板、稳定、固守、慎重、等待、困难、迟滞、诚实守信、主观任性、沉着固执、中止、独立、艰难、安定\n【性情】：保守、固执、憨厚、诚实守信、稳重、谨慎迟缓、安静笃实、任劳任怨\n【形态】：坚硬的、顽固的、或与腿有关的、向下发展、或是上硬下软、停止不前、独立存在，静止、保守\n【天时】：云、雾、山峦、阴天\n【地理】：山径路、丘陵、坟墓、山地、高坡、堤坎、休息室、大楼、仓库、宗庙祠堂、矿山、采石场、监狱、派出所、银行、桥梁、东北方\n【人物】：少男、山里人、童子、宗教人员、土建人员、警卫、矿工、贵族、法官、房地产商、犯人、保守者、学生、信徒、家具商、孤独人\n【动物】：虎、狗、鼠、狐狸、喜鹊、啄木鸟、爬虫、有尾巴的动物、有牙有角的动物\n【静物】：岩石、山坡、石碑、土坑、桌子、床、瓜果、土中之物、木生之物、石块、门户、门槛、台阶、座位、屏风、墙壁、瓷器\n【人体】：鼻子、背部、手指、关节、左腿、脚趾、乳房、脾胃、结肠、男性生殖器\n【食物】：牛肉、兽肉、根类食物、山蘑菇、汤圆、甘薯、糖果\n【疾病】：筋骨酸痛、脾胃病、消化不良、虚弱、小儿麻痹症、疮肿、瘤、结石、皮肤过敏、疑难杂症、虚胀、麻木、痘类疾病\n【时间】：冬春之交，丑寅年月日时\n【颜色】：黄色，棕色，咖啡色，棕黄色 \n【姓氏】：土旁的，排行5、7、10、8', topText: '875‘10 震 艮 乾' },
    { bagua: '坎', wuxing: '水', color: '#2196F3', dizhi: ['子'], wanwuleixiang: '【坎阳水】：有危险，掉进陷井的含义，假象，表示艰难险阻的状态，具有曲折多变，永不止息的特性。与液体或影像有关、流动性或柔韧性强、有凹槽承载水的人、事、物\n【象意】：心急好动、不规则形、仁慈义气、愁闷、苦难、劳苦、险阻、烦恼、陷落、沉溺、色情、诱惑、交际、交往、关系、结合、悲哀、哭泣、毒害、灾难、踌躇、缺陷、失败、困难、思考、暗昧、滋润、沉默、狡诈、漂泊、隐伏、追求时尚、聪明智慧、外柔内刚、漂泊不定、沉论隐浮\n【性情】：外柔内刚、随波逐流、善谋多智、多心计、城府深、善算计、奸诈、多变的性格。旺相则有独立的见解、创新思维\n【形态】：劳碌、辛苦、忍耐、流动、暗昧、不成形状，寒冷、变化\n【天时】：雨、雪、露、霜、水、寒风、深夜、月\n【地理】：北方的、江河湖海、溪涧、泉井沟渠、洼地、下水道、鱼池、浴池、酒吧、消防队，妓院、洗头房、地下室、水库、车站、码头、医院、电影院、俱乐部、渔场、洗手间、厨房、水库\n【人物】：中男、江湖之人、匪人、盗贼、娼妇、医生、逃亡者、黑社会人物、劳务打工人员、心理学家、酒鬼、吸毒者、诈骗犯、船员、驾驶员、水产经营者、流动性强的职业、旅游家\n【动物】：猪、鼠、水鸟、鱼类、水中动物、狐狸、四足动物、夜行动物\n【静物】：液体、饮料、油、酒、涂料、黑色的、冷藏设备、潜水艇、浮瓶、汽车的轮子、墨水、带核的果品、带子、绳子、裙子、汤具、水具、渔具、音像制品、文具、毒药、消防设备、浮萍\n【身体】：肾、膀胱、泌尿系统、生殖系统、血液、内分泌系统、耳、肛门、液体、骨髓\n【疾病】：肾病、耳病、怕冷、水肿、疮、月经不调、花柳病、性病、妇女病、中毒、血行不畅、脚部疾病、神经衰弱症、抑郁症、糖尿病、血液病、膀胱病、尿道病、骨髓病、风寒、拉肚子、遗精、流感\n【时间】：冬天的11月，子年、子月、子日、子时\n【颜色】：黑色，紫色，蓝色\n【姓氏】：带“水“旁的，排行第1，第6', topText: '1616 坤 坎 兑'},
    { bagua: '乾', wuxing: '金', color: '#FFD700', dizhi: ['戌', '亥'], wanwuleixiang: '【乾阳金】：为天，为太阳，为主宰万物，积极主动，遇事稳妥，不焦不躁有威严，统率决断之意，具有刚健的特性。大部分人落此宫，有头脑。具有高、广阔、华丽、精美、震撼、荣誉第一、物性突显等特征的人、事、物\n【象意】：圆、原始，向上，本源、高亢、核心、傲慢、精华、健全、有创造性、活动力、统帅，扩大、有威严、权力、战争、竞争、胆量、优胜、充实、满足、模范、正直、尊敬、喜悦、 健壮、圆满、收获、永久、法则、核心、长辈、父亲、坚固、激烈\n【性情】：刚健勇猛、重情讲义、多动少静、威严豁达、正直勤勉、自尊高傲、严正威武\n【形态】：高档的、精致完美的、高的、大的，坚硬的、圆滑的、趾高气昂的、金黄色的、贵重的、白色的等\n【天时】：冰、雹、雾、晴天、晴空、太阳、寒气、雪、霜\n【地理】：西北方，京都，大城市，形盛高亢之所，大饭店，名盛古迹，大会堂， 圣地，寺院，高级住宅，大厦，金属工厂，配件商店、广场、繁华地、首脑集中地、银行、警察局、机关、武馆、博物馆、邮局\n【人物】：主席，总统，一把手，主要领导人，总经理，老板，祖父，名流，专家，厂长、寺院主持、元老、高贵的人、长辈人、大人、老头、公门人、宦官。 \n【静物】：金玉珠宝、圆珠、木果、高档用品、金钱、钟表、圆形金属、帽子、神佛、物品、手饰、飞机，高大物、火车、轿车、刀剑、贵重物品\n【动物】：马、天鹅、狮子、大象、老虎、熊、龙、鹰、鲸鱼、猪、狗、鹅、凶猛的动物\n【人体】：头、面部、肺部、右腿、骨骼、男性生殖器官、胸部、肋骨、指甲、大肠、皮毛、精液、右下腹\n【植物】：秋花、菊花、大树、能结果的树、药草\n【食物】：水果、糖果、蛋糕、年糕、豆腐、冰激淋、鸡蛋、高级食品、香肠、干肉、马肉、米、麦、豆类、花生、辣味食品\n【疾病】：头痛、脑淤血、心脏病、肺部疾病、神经病、肋膜炎、发肿、扭伤、皮肤病、骨折、骨病、硬化性疾病、老病、 旧病、伤寒、急性暴病、结肠疾病\n【时间】：秋天、戌亥年月日\n【颜色】：大赤色、玄色、金黄色、白色、强烈耀眼的颜色\n【姓氏】：带金属旁的姓。在兄弟中排行老大，老四，老九', topText: '6149艮 乾 离' }
  ];

// X形格（四象）数据 (已更新)
const xGridData = [
    { name: '朱雀', color: '#D85140', wanwuleixiang: '【概念】: 前、外、昼、行为、直觉、正道、进攻、创新、明、虚、主动、精神、理想、面子、发展、前途。\n【人物】: 外地、客人、客户、下级、子孙。\n【财运相关】: 财源、未来、钱财、名望。' },
    { name: '白虎', color: '#F2AA3C', wanwuleixiang: '【概念】: 行为、直觉、现实、感性、情商、晚期、服从、霸道、凶星（动则乱）。\n【人物】: 右、女、母、幼、妻、女儿、弟、妹、客人、外地、下级、员工。\n【财运与表象】: 表象、快、快财、钱财、身外物、表现力。' },
    { name: '玄武', color: '#5383EC', wanwuleixiang: '【概念】: 后、内、夜、思想、逻辑、异途、防守、务实、暗、实、被动。\n【人物】: 本地、主人、靠山、领导、长辈。\n【财运与身体】: 财库、过去、肉体、现实、实力、背景、人丁、生命力。' },
    { name: '青龙', color: '#5CA860', wanwuleixiang: '【概念】: 思想、逻辑、理想、理性、智商、早期、指挥、名望、稳靠、事业。\n【人物】: 左、男、父、长、夫、儿子、兄、姐、主人、本地、领导、老板。\n【财运与身体】: 财星（赚钱能力）、本质、稳、正财、身体、人丁、生命力。' },
];

const DizhiSquare = ({ onClick }) => {
    const wuxingColors = {
        '木': '#5CA860',
        '火': '#D85140',
        '土': '#C28342',
        '金': '#F2AA3C',
        '水': '#5383EC',
    };
    const dizhiWuxing = {
        '子': '水', '丑': '土', '寅': '木', '卯': '木', '辰': '土', '巳': '火',
        '午': '火', '未': '土', '申': '金', '酉': '金', '戌': '土', '亥': '水',
    };
    const dizhiPositions = [
        { char: '巳', top: '0%', left: '25%' }, { char: '午', top: '0%', left: '50%' }, { char: '未', top: '0%', left: '75%' },
        { char: '辰', top: '25%', left: '0%' }, { char: '申', top: '25%', left: '100%' },
        { char: '卯', top: '50%', left: '0%' }, { char: '酉', top: '50%', left: '100%' },
        { char: '寅', top: '75%', left: '0%' }, { char: '戌', top: '75%', left: '100%' },
        { char: '丑', top: '100%', left: '25%' }, { char: '子', top: '100%', left: '50%' }, { char: '亥', top: '100%', left: '75%' },
    ];

    return (
        <div className="absolute inset-0 w-full h-full pointer-events-none">
            {dizhiPositions.map(({ char, top, left }) => {
                const wuxing = dizhiWuxing[char];
                const color = wuxingColors[wuxing];
                const textShadow = '0 0 2px white, 0 0 2px white';
                return (
                    <div
                        key={char}
                        onClick={() => onClick(char)}
                        className="absolute text-center text-lg font-bold cursor-pointer pointer-events-auto"
                        style={{
                            top,
                            left,
                            transform: 'translate(-50%, -50%)',
                            color: color,
                            textShadow: textShadow
                        }}
                    >
                        {char}
                    </div>
                );
            })}
        </div>
    );
};


export default function App() {
  const [selectedInfo, setSelectedInfo] = useState(null);
  const [modalTab, setModalTab] = useState('bagua');
  const [uploadedImage, setUploadedImage] = useState(null);
  const [jiugongTextColors, setJiugongTextColors] = useState(Array(9).fill('white'));
  const [xGridTextColors, setXGridTextColors] = useState(Array(4).fill('white'));
  const [imageAspectRatio, setImageAspectRatio] = useState('1 / 1');
  const [gridLineColor, setGridLineColor] = useState('rgba(255, 255, 255, 0.5)');
  const [viewMode, setViewMode] = useState('jiugong'); // 'jiugong' or 'xgrid'
  const [showDizhi, setShowDizhi] = useState(false);
  
  // 分析图片亮度以确定文字和线条颜色
  useEffect(() => {
    if (!uploadedImage) return;

    const img = new Image();
    img.crossOrigin = 'Anonymous';
    img.src = uploadedImage;

    img.onload = () => {
        setImageAspectRatio(`${img.naturalWidth} / ${img.naturalHeight}`);
        const canvas = document.createElement('canvas');
        const imgWidth = img.width;
        const imgHeight = img.height;
        canvas.width = imgWidth;
        canvas.height = imgHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);

        // 九宫格颜色分析
        const cellWidth = imgWidth / 3;
        const cellHeight = imgHeight / 3;
        const newJiugongColors = [];
        let totalLuminance = 0;

        for (let row = 0; row < 3; row++) {
            for (let col = 0; col < 3; col++) {
                const x = col * cellWidth;
                const y = row * cellHeight;
                const imageData = ctx.getImageData(x, y, cellWidth, cellHeight);
                const data = imageData.data;
                let r = 0, g = 0, b = 0;
                for (let i = 0; i < data.length; i += 4) {
                    r += data[i]; g += data[i + 1]; b += data[i + 2];
                }
                const pixelCount = data.length / 4;
                const avgR = r / pixelCount;
                const avgG = g / pixelCount;
                const avgB = b / pixelCount;
                const luminance = (avgR * 299 + avgG * 587 + avgB * 114) / 1000;
                totalLuminance += luminance;
                newJiugongColors.push(luminance > 128 ? 'black' : 'white');
            }
        }
        setJiugongTextColors(newJiugongColors);
        const avgLuminance = totalLuminance / 9;
        setGridLineColor(avgLuminance > 128 ? 'rgba(0, 0, 0, 0.5)' : 'rgba(255, 255, 255, 0.5)');

        // X形格 (四象) 颜色分析
        const getQuadrantLuminance = (pathPoints) => {
            let r = 0, g = 0, b = 0, count = 0;
            const tempCanvas = document.createElement('canvas');
            tempCanvas.width = imgWidth;
            tempCanvas.height = imgHeight;
            const tempCtx = tempCanvas.getContext('2d');
            tempCtx.beginPath();
            tempCtx.moveTo(pathPoints[0].x * imgWidth, pathPoints[0].y * imgHeight);
            for (let i = 1; i < pathPoints.length; i++) {
                tempCtx.lineTo(pathPoints[i].x * imgWidth, pathPoints[i].y * imgHeight);
            }
            tempCtx.closePath();
            tempCtx.clip();
            tempCtx.drawImage(canvas, 0, 0);
            
            const imageData = tempCtx.getImageData(0, 0, imgWidth, imgHeight);
            const data = imageData.data;
            for (let i = 0; i < data.length; i += 4) {
                if (data[i+3] > 0) { // Check if pixel is not transparent
                    r += data[i]; g += data[i+1]; b += data[i+2];
                    count++;
                }
            }
            if (count === 0) return 128; // Default luminance
            const avgR = r / count;
            const avgG = g / count;
            const avgB = b / count;
            return (avgR * 299 + avgG * 587 + avgB * 114) / 1000;
        };
        
        const quadrants = [
            [{x:0,y:0}, {x:1,y:0}, {x:0.5,y:0.5}], // Top (朱雀)
            [{x:1,y:0}, {x:1,y:1}, {x:0.5,y:0.5}], // Right (白虎)
            [{x:1,y:1}, {x:0,y:1}, {x:0.5,y:0.5}], // Bottom (玄武)
            [{x:0,y:1}, {x:0,y:0}, {x:0.5,y:0.5}]  // Left (青龙)
        ];

        const newXGridColors = quadrants.map(points => {
            const luminance = getQuadrantLuminance(points);
            return luminance > 128 ? 'black' : 'white';
        });
        setXGridTextColors(newXGridColors);
    };
  }, [uploadedImage]);
  
  const handleGongClick = (gong) => {
    setSelectedInfo({ type: 'gong', data: gong });
    setModalTab('bagua');
  };

  const handleXSectionClick = (section) => {
    setSelectedInfo({ type: 'x_section', data: section });
  };
  
  const handleDizhiClick = (dizhiChar) => {
    setSelectedInfo({ type: 'dizhi', data: { name: dizhiChar, ...dizhiData[dizhiChar] } });
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            setUploadedImage(e.target.result);
        };
        reader.readAsDataURL(file);
    }
  };

  const handleClear = () => {
    setUploadedImage(null);
    setShowDizhi(false);
    setViewMode('jiugong');
    setImageAspectRatio('1 / 1');
  };

  const renderModal = () => {
    if (!selectedInfo) return null;

    const isGong = selectedInfo.type === 'gong';
    const data = selectedInfo.data;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={() => setSelectedInfo(null)}>
        <div className="bg-white rounded-2xl shadow-xl p-4 w-full max-w-md mx-auto flex flex-col h-[70vh]" onClick={e => e.stopPropagation()}>
          <div className="flex-grow overflow-y-auto mb-2">
            {isGong ? (
              <>
                {modalTab === 'bagua' && <div dangerouslySetInnerHTML={formatLeixiangText(data.wanwuleixiang)}></div>}
                {!showDizhi && data.dizhi.includes(modalTab) && dizhiData[modalTab] && <div dangerouslySetInnerHTML={formatLeixiangText(dizhiData[modalTab].wanwuleixiang)}></div>}
              </>
            ) : (
              <div dangerouslySetInnerHTML={formatLeixiangText(data.wanwuleixiang)}></div>
            )}
          </div>
          <div className="border-t border-gray-200 pt-2">
              <nav className="-mb-px flex space-x-4 overflow-x-auto whitespace-nowrap no-scrollbar" aria-label="Tabs">
                  {isGong ? (
                    <>
                      <button onClick={() => setModalTab('bagua')} className={`flex-shrink-0 ${modalTab === 'bagua' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-2 px-1 border-b-2 font-bold text-base`}>
                          {data.bagua}卦
                      </button>
                      {!showDizhi && data.dizhi.map(dz => (
                          <button key={dz} onClick={() => setModalTab(dz)} className={`flex-shrink-0 ${modalTab === dz ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-2 px-1 border-b-2 font-bold text-base`}>
                              {dz}
                          </button>
                      ))}
                    </>
                  ) : (
                     <h3 className="text-indigo-600 font-bold text-base">{data.name}</h3>
                  )}
              </nav>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
      <div className="w-full min-h-[100svh] bg-white flex flex-col">
        <div className="text-center py-6 px-4">
          <h1 className="text-3xl font-bold text-gray-800">洪易九宫断</h1>
        </div>
        <div className="w-full mx-auto relative flex items-center justify-center p-4 flex-grow">
            <div className="w-full h-full relative" style={{ aspectRatio: imageAspectRatio }}>
                <div 
                    className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-in-out`}
                    style={{ 
                        width: showDizhi ? 'calc(100% - 40px)' : '100%',
                        height: showDizhi ? 'calc(100% - 40px)' : '100%',
                    }}
                >
                    <div className="w-full h-full relative">
                        {uploadedImage ? (
                          <>
                            <img src={uploadedImage} alt="Uploaded" className="absolute inset-0 w-full h-full object-cover" />
                            {viewMode === 'jiugong' ? (
                                <div className="absolute inset-0 grid grid-cols-3 grid-rows-3">
                                    {ninePalacesData.map((gong, index) => (
                                        <div
                                            key={index}
                                            onClick={() => gong.bagua !== '中' && handleGongClick(gong)}
                                            className="flex items-start justify-center p-1 cursor-pointer hover:bg-black/20 transition-all duration-200"
                                            style={{
                                                borderRight: (index % 3 < 2) ? `1px solid ${gridLineColor}` : 'none',
                                                borderBottom: (index < 6) ? `1px solid ${gridLineColor}` : 'none',
                                            }}
                                        >
                                            <span className="text-xs font-bold text-center" style={{ color: jiugongTextColors[index], textShadow: '0 0 3px rgba(0,0,0,0.7)' }}>
                                                {gong.topText}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="absolute inset-0 w-full h-full">
                                    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
                                        {/* Clickable transparent paths */}
                                        <path d="M 0 0 L 100 0 L 50 50 Z" fill="transparent" className="cursor-pointer" onClick={() => handleXSectionClick(xGridData[0])} />
                                        <path d="M 100 0 L 100 100 L 50 50 Z" fill="transparent" className="cursor-pointer" onClick={() => handleXSectionClick(xGridData[1])} />
                                        <path d="M 100 100 L 0 100 L 50 50 Z" fill="transparent" className="cursor-pointer" onClick={() => handleXSectionClick(xGridData[2])} />
                                        <path d="M 0 100 L 0 0 L 50 50 Z" fill="transparent" className="cursor-pointer" onClick={() => handleXSectionClick(xGridData[3])} />
                                        {/* Lines */}
                                        <line x1="0" y1="0" x2="100" y2="100" stroke={gridLineColor} strokeWidth="0.5" />
                                        <line x1="100" y1="0" x2="0" y2="100" stroke={gridLineColor} strokeWidth="0.5" />
                                    </svg>
                                    {/* Text labels as divs to prevent stretching */}
                                    <div className="absolute w-full h-full inset-0" style={{pointerEvents: 'none'}}>
                                        <div className="absolute" style={{top: '5%', left: '50%', transform: 'translate(-50%, -50%)', color: xGridTextColors[0], textShadow: '0 0 3px rgba(0,0,0,0.7)'}}>
                                            <span className="font-bold text-base">{xGridData[0].name}</span>
                                        </div>
                                        <div className="absolute" style={{top: '50%', right: '5%', transform: 'translate(50%, -50%)', color: xGridTextColors[1], textShadow: '0 0 3px rgba(0,0,0,0.7)'}}>
                                            <span className="font-bold text-base">{xGridData[1].name}</span>
                                        </div>
                                        <div className="absolute" style={{bottom: '5%', left: '50%', transform: 'translate(-50%, 50%)', color: xGridTextColors[2], textShadow: '0 0 3px rgba(0,0,0,0.7)'}}>
                                            <span className="font-bold text-base">{xGridData[2].name}</span>
                                        </div>
                                        <div className="absolute" style={{top: '50%', left: '5%', transform: 'translate(-50%, -50%)', color: xGridTextColors[3], textShadow: '0 0 3px rgba(0,0,0,0.7)'}}>
                                            <span className="font-bold text-base">{xGridData[3].name}</span>
                                        </div>
                                    </div>
                                </div>
                            )}
                          </>
                        ) : (
                          <>
                            {viewMode === 'jiugong' ? (
                              <div className="w-full h-full aspect-square grid grid-cols-3">
                                  {ninePalacesData.map((gong, index) => (
                                      <button
                                          key={index}
                                          onClick={() => gong.bagua !== '中' && handleGongClick(gong)}
                                          className={`p-2 flex flex-col items-center justify-start text-white font-bold transition-all duration-200 transform hover:scale-105 active:scale-100 ${gong.bagua === '中' ? 'cursor-default' : ''} 
                                            ${(index % 3 < 2) ? 'border-r-2 border-gray-300' : ''}
                                            ${(index < 6) ? 'border-b-2 border-gray-300' : ''}
                                          `}
                                          style={{ backgroundColor: gong.color }}
                                      >
                                          <span className="text-xs text-center">{gong.topText}</span>
                                      </button>
                                  ))}
                              </div>
                            ) : (
                              <div className="w-full h-full aspect-square relative">
                                  <svg viewBox="0 0 100 100" className="w-full h-full">
                                      <path d="M 0 0 L 100 0 L 50 50 Z" fill={xGridData[0].color} className="cursor-pointer hover:opacity-80 transition-opacity" onClick={() => handleXSectionClick(xGridData[0])} />
                                      <path d="M 100 0 L 100 100 L 50 50 Z" fill={xGridData[1].color} className="cursor-pointer hover:opacity-80 transition-opacity" onClick={() => handleXSectionClick(xGridData[1])} />
                                      <path d="M 100 100 L 0 100 L 50 50 Z" fill={xGridData[2].color} className="cursor-pointer hover:opacity-80 transition-opacity" onClick={() => handleXSectionClick(xGridData[2])} />
                                      <path d="M 0 100 L 0 0 L 50 50 Z" fill={xGridData[3].color} className="cursor-pointer hover:opacity-80 transition-opacity" onClick={() => handleXSectionClick(xGridData[3])} />
                                      {/* Lines */}
                                      <line x1="0" y1="0" x2="100" y2="100" stroke="rgba(255, 255, 255, 0.5)" strokeWidth="0.5" />
                                      <line x1="100" y1="0" x2="0" y2="100" stroke="rgba(255, 255, 255, 0.5)" strokeWidth="0.5" />
                                      {/* Text labels */}
                                      <text x="50" y="15" textAnchor="middle" dominantBaseline="middle" fill="white" fontSize="12" fontWeight="bold" style={{ pointerEvents: 'none' }}>{xGridData[0].name}</text>
                                      <text x="85" y="50" textAnchor="middle" dominantBaseline="middle" fill="white" fontSize="12" fontWeight="bold" style={{ pointerEvents: 'none' }}>{xGridData[1].name}</text>
                                      <text x="50" y="85" textAnchor="middle" dominantBaseline="middle" fill="white" fontSize="12" fontWeight="bold" style={{ pointerEvents: 'none' }}>{xGridData[2].name}</text>
                                      <text x="15" y="50" textAnchor="middle" dominantBaseline="middle" fill="white" fontSize="12" fontWeight="bold" style={{ pointerEvents: 'none' }}>{xGridData[3].name}</text>
                                  </svg>
                              </div>
                            )}
                          </>
                        )}
                    </div>
                </div>
                {showDizhi && <DizhiSquare onClick={handleDizhiClick} />}
            </div>
        </div>
        
        <div className="w-full p-4 bg-white shadow-inner">
            <div className="grid grid-cols-2 sm:flex sm:justify-center sm:items-center gap-2 sm:gap-4">
                <label htmlFor="image-upload-footer" className="cursor-pointer bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-xl transition-all duration-300 shadow-md flex items-center justify-center text-center">
                    上传照片
                </label>
                <input id="image-upload-footer" type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                <button onClick={handleClear} className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-xl transition-all duration-300 shadow-md flex items-center justify-center text-center">
                    清空
                </button>
                <button onClick={() => setViewMode(viewMode === 'jiugong' ? 'xgrid' : 'jiugong')} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded-xl transition-all duration-300 shadow-md flex items-center justify-center text-center">
                   {viewMode === 'jiugong' ? '切换四象' : '切换九宫'}
                </button>
                <button onClick={() => setShowDizhi(!showDizhi)} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded-xl transition-all duration-300 shadow-md flex items-center justify-center text-center">
                    {showDizhi ? '隐藏地支' : '显示地支'}
                </button>
            </div>
        </div>
        
        {renderModal()}
      </div>
    </>
  );
}