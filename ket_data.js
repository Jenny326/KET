// KET Reading Part 4 - 考点数据（前6个考点）
const KET_DATA = [
  {
    id: 1,
    title: "考点 1 固定搭配 (1)",
    points: [
      { en: "as well as", cn: "除...之外还有", sentence: "Red pandas live in Nepal, Northern Myanmar, India and Bhutan, as well as in China.", sentenceCn: "红熊猫生活在尼泊尔、缅甸北部、印度、不丹，以及中国。", source: "Trainer1" },
      { en: "a big fan of", cn: "...的狂热爱好者", sentence: "Yujia is a big fan of basketball.", sentenceCn: "俞佳是个篮球迷。", source: "青少版 1" },
      { en: "a large number of", cn: "大量的", sentence: "The area still has quite a large number of white wolves.", sentenceCn: "这片区域仍有相当数量的白狼。", source: "青少版 2" },
      { en: "a long way", cn: "很长的路", sentence: "I have to travel a long way to school each day.", sentenceCn: "我每天上学都要走很长的路", source: "Trainer1" },
      { en: "a way of doing sth.", cn: "做某事的方法", sentence: "In 1927, he showed everyone his new idea: a way of sending pictures using electricity.", sentenceCn: "1927 年，他向所有人展示了自己的新想法：一种用电传输图像的方法。", source: "青少版 1" },
      { en: "a way to do sth.", cn: "做某事的方式", sentence: "Visiting Vanuatu's underwater post office is a great way for tourists to see some of its local sea life.", sentenceCn: "参观瓦努阿图的水下邮局，是游客观赏当地海洋生物的绝佳方式。", source: "青少版 3" },
      { en: "at least", cn: "至少", sentence: "For example, my class goes camping at least once a year.", sentenceCn: "比如，我们班每年至少露营一次。", source: "Trainer1" },
      { en: "at that time", cn: "那时", sentence: "At that time in the UK, nobody was interested in marathons.", sentenceCn: "那时在英国，没人对马拉松感兴趣。", source: "标准版 1" }
    ],
    exercises: [
      { q: "My home is far, so I walk a long ____ to get to the station.", options: ["way", "transport", "mile"], answer: 0, pointIndex: 3, analysis: "a long way 表示\"很长的路\"。选项 B transport（交通工具）、C mile（英里）都不能和 a long 搭配表示路程。" },
      { q: "I'm a big ____ of pop music and I listen to it every day.", options: ["partner", "fan", "member"], answer: 1, pointIndex: 1, analysis: "a big fan of 表示\"……的狂热爱好者\"。选项 A partner（搭档）、C member（成员）不符合句意和搭配。" },
      { q: "At that ____, people travelled only by horse.", options: ["time", "year", "day"], answer: 0, pointIndex: 7, analysis: "at that time 是固定搭配，表示\"那时\"。选项 B year（年份）、C day（日子）不能构成这个短语。" },
      { q: "Reading books is a good ____ of learning new words.", options: ["plan", "way", "event"], answer: 1, pointIndex: 4, analysis: "a way of doing sth. 表示\"做某事的方法\"。选项 A plan（计划）、C event（事件）无此搭配，不符合语境。" },
      { q: "Pandas eat bamboo, ____ as other green plants too.", options: ["soon", "much", "well"], answer: 2, pointIndex: 0, analysis: "as well as 表示\"以及、除……之外还有\"。选项 A soon（很快）、B much（很多）不符合短语用法和句意。" },
      { q: "There is quite a ____ number of birds living in this forest.", options: ["large", "tall", "full"], answer: 0, pointIndex: 2, analysis: "a large number of 表示\"大量的\"。选项 B tall（高的）、C full（满的）不能修饰 number 表数量多。" },
      { q: "Taking a walk is a nice ____ to relax after study.", options: ["thing", "way", "game"], answer: 1, pointIndex: 5, analysis: "a way to do sth. 表示\"做某事的方式\"。选项 A thing（东西）、C game（游戏）不符合句意。" },
      { q: "My family goes hiking at ____ once a month.", options: ["least", "little", "low"], answer: 0, pointIndex: 6, analysis: "at least 是固定搭配，表示\"至少\"。选项 B little（少量）、C low（低的）不能和 at 搭配构成该含义。" }
    ]
  },
  {
    id: 2,
    title: "考点 2 固定搭配 (2)",
    points: [
      { en: "at the age of", cn: "在...岁时", sentence: "His love of skateboarding began at the age of 11.", sentenceCn: "他对滑板的热爱始于 11 岁。", source: "青少版 1" },
      { en: "be added to", cn: "被添加到...中", sentence: "One of the things that was added to them was the fruit of an African tree called the cola tree.", sentenceCn: "其中一种被添加到软饮料里的成分，是一种非洲可乐树的果实。", source: "青少版 2" },
      { en: "be allowed to do sth.", cn: "被允许做某事", sentence: "Visitors are not allowed to swim there.", sentenceCn: "游客不允许在那里游泳。", source: "青少版 3" },
      { en: "be called", cn: "被称为……", sentence: "The white wolf, which is also called the Arctic wolf, lives in the Canadian Arctic and northern Greenland.", sentenceCn: "白狼也被称为北极狼，生活在加拿大北极地区和格陵兰岛北部。", source: "青少版 3" },
      { en: "be good at", cn: "擅长……", sentence: "They spend a lot of their time in trees and are very good at climbing.", sentenceCn: "它们大部分时间都待在树上，并且非常擅长攀爬。", source: "Trainer1" },
      { en: "invite sb. to do sth.", cn: "邀请某人做某事", sentence: "She saw an advertisement in her university newspaper inviting women to join the US space programme.", sentenceCn: "她在大学报纸上看到一则广告，邀请女性加入美国太空项目。", source: "青少版 1" },
      { en: "be interested in", cn: "对...感兴趣", sentence: "He was interested in music from an early age.", sentenceCn: "他从小就对音乐感兴趣。", source: "标准版 2" },
      { en: "be made from", cn: "由...制成，看不出原材料", sentence: "Half your clothes are probably made from plastic.", sentenceCn: "你一半的衣服可能都是由塑料制成的。", source: "Trainer2" }
    ],
    exercises: [
      { q: "You are not ____ to park your car here. It's a bus stop.", options: ["agreed", "liked", "allowed"], answer: 2, pointIndex: 2, analysis: "be allowed to do sth. 表示\"被允许做某事\"。B.liked（喜欢）、A.agreed（同意）都不符合禁止停车的语境。" },
      { q: "My little brother is very ____ at drawing cartoons.", options: ["good", "nice", "great"], answer: 0, pointIndex: 4, analysis: "be good at 是固定搭配，表示\"擅长……\"。B.nice（美好的）、C.great（极好的）都不能和介词 at 搭配表示擅长。" },
      { q: "Extra salt is often ____ to the soup for better taste.", options: ["put", "made", "added"], answer: 2, pointIndex: 1, analysis: "be added to 表示\"被添加到……中\"。A.put 搭配应为 put into；B.made 放入此处语义不通。" },
      { q: "He started learning the guitar at the ____ of seven.", options: ["age", "year", "time"], answer: 0, pointIndex: 0, analysis: "at the age of 是固定搭配，表示\"在……岁时\"。B.year、C.time 都无法与 at the 搭配表达年龄。" },
      { q: "The tallest mountain in Japan is ____ Mount Fuji.", options: ["described", "called", "known"], answer: 1, pointIndex: 3, analysis: "be called 意为\"被称为……\"。A.described、C.known 后面都必须加 as，此处用法不匹配。" },
      { q: "Many young people are ____ in playing computer games.", options: ["special", "pleased", "interested"], answer: 2, pointIndex: 6, analysis: "be interested in 固定搭配，表示\"对……感兴趣\"。A.special（特别的）、B.pleased（高兴的）都不能和 in 搭配。" },
      { q: "We would like to ____ you to come to our school party.", options: ["show", "invite", "look"], answer: 1, pointIndex: 5, analysis: "invite sb. to do sth. 表示\"邀请某人做某事\"。A.show（展示）、C.look（看）没有邀请的含义。" },
      { q: "This delicious cheese is ____ from fresh milk.", options: ["made", "done", "taken"], answer: 0, pointIndex: 7, analysis: "be made from 表示\"由……制成\"。B.done、C.taken 均没有这种固定搭配，语义不通。" }
    ]
  },
  {
    id: 3,
    title: "考点 3 固定搭配 (3)",
    points: [
      { en: "be successful at sth.", cn: "在某事上成功", sentence: "He was very successful at it.", sentenceCn: "他在这方面非常成功。", source: "标准版 1" },
      { en: "belong to", cn: "属于", sentence: "The bakery belongs to Aslam.", sentenceCn: "这家面包店属于 Aslam.", source: "青少版 2" },
      { en: "board games", cn: "棋盘游戏，指棋类、桌游等", sentence: "There is everything from toy soldiers to board games.", sentenceCn: "这里的展品应有尽有，从玩具士兵到棋盘游戏都有。", source: "Trainer1" },
      { en: "catch +交通工具", cn: "赶渡轮/交通工具", sentence: "So every day, Jordan has to catch the ferry across the sea to go to school.", sentenceCn: "所以乔丹每天都得赶渡轮过海去上学。", source: "Trainer1" },
      { en: "change to", cn: "变为; 描述状态的变化", sentence: "When they are born, wolf pups have dark fur and their eyes are blue, but these change to a yellow-gold colour when the wolves are about 10 weeks old.", sentenceCn: "狼崽出生时皮毛深色、眼睛蓝色，但大约 10 周大时，眼睛会变为金黄色。", source: "青少版 3" },
      { en: "come from", cn: "来自", sentence: "This is where the word for the popular soft drink 'cola', comes from.", sentenceCn: "这就是流行软饮料\"cola\"一词的来源。", source: "青少版 2" },
      { en: "decide to do sth.", cn: "决定做某事", sentence: "If you decide to walk there, it will take you two days.", sentenceCn: "那里没有路；如果你决定步行前往，要花两天时间。", source: "青少版 3" },
      { en: "do something about it", cn: "采取行动、做点什么", sentence: "I knew that I had to do something about it.", sentenceCn: "我知道我必须为此做点什么。", source: "Trainer2" }
    ],
    exercises: [
      { q: "The caterpillar will ____ to a butterfly after a few weeks.", options: ["take", "change", "become"], answer: 1, pointIndex: 4, analysis: "change to 表示\"变为、转变成\"，描述状态的变化。选项 A take（take to 意为\"开始喜欢\"，语义不符）；C become（其后直接接名词或形容词，无需加 to）。" },
      { q: "The old house on the hill ____ to my grandfather.", options: ["keeps", "belongs", "lends"], answer: 1, pointIndex: 1, analysis: "belong to 是固定搭配，表示\"属于\"。选项 A keeps（意为\"保持\"，不能表示所有权）；C lends（意为\"借出\"，主语通常是人，语义不符）。" },
      { q: "He was very ____ at playing the piano from a young age.", options: ["successful", "interested", "popular"], answer: 0, pointIndex: 0, analysis: "be successful at 表示\"在某事上成功\"。选项 B interested（搭配为 be interested in，介词不对）；C popular（搭配为 be popular with，意为\"受……欢迎\"，用法不符）。" },
      { q: "Every morning, we have to ____ the early bus to get to school on time.", options: ["travel", "make", "catch"], answer: 2, pointIndex: 3, analysis: "catch the bus 是固定搭配，表示\"赶公交车\"。选项 A travel（后接交通工具时需搭配 by）；B make（make the bus 无此搭配，语义不通）。" },
      { q: "After thinking for a long time, she finally ____ to study abroad.", options: ["thought", "supposed", "decided"], answer: 2, pointIndex: 6, analysis: "decide to do sth. 表示\"决定做某事\"。选项 A think（后常接 that 从句或 about，不直接接 to do）；B suppose（意为\"猜测、认为\"，不符合\"主动选择\"的语境）。" },
      { q: "On weekends, my family likes to play ____ like chess and Monopoly.", options: ["games", "competitions", "matches"], answer: 0, pointIndex: 2, analysis: "board games 是固定搭配，指\"棋盘游戏、桌游\"。选项 B competitions / C matches（均意为\"比赛、竞赛\"，不与 board 搭配表示玩具类型）。" },
      { q: "The word \"piano\" ____ from Italian.", options: ["begins", "comes", "starts"], answer: 1, pointIndex: 5, analysis: "come from 表示\"来自、来源于\"，用于解释单词或事物的来源。选项 A begins / C starts（意为\"开始\"，不能用于表示来源）。" },
      { q: "The river is polluted. We need to ____ something about it soon.", options: ["have", "make", "do"], answer: 2, pointIndex: 7, analysis: "do something about it 是固定短语，表示\"采取行动、做点什么\"。选项 A have（have something about it 语义不通）；B make（make something about it 无法表达\"采取行动\"的含义）。" }
    ]
  },
  {
    id: 4,
    title: "考点 4 固定搭配 (4)",
    points: [
      { en: "enter a competition", cn: "参加比赛", sentence: "Why don't you enter our writing competition?", sentenceCn: "那为什么不参加我们的写作比赛呢？", source: "Trainer2" },
      { en: "fill…with…", cn: "用…填满", sentence: "Then he filled it with more than 700 books written for children of all ages.", sentenceCn: "然后他用 700 多本适合各年龄段孩子的书填满了它。", source: "青少版 2" },
      { en: "for more details", cn: "如需更多详情", sentence: "For more details, please visit our website.", sentenceCn: "如需更多详情，请访问我们的网站。", source: "Trainer2" },
      { en: "for this reason", cn: "出于这个原因", sentence: "For this reason you can't wash anything in the lake.", sentenceCn: "出于这个原因，你不能在湖里洗任何东西。", source: "青少版 3" },
      { en: "go back home", cn: "回家、返乡", sentence: "The Millers decided to go back home to Nashville, Tennessee, USA.", sentenceCn: "米勒一家决定回美国田纳西州纳什维尔的家。", source: "Trainer2" },
      { en: "grow up", cn: "成长、长大", sentence: "It explores all parts of growing up, and its exhibitions include lots of different things, from storybooks to baby clothes.", sentenceCn: "它探索了成长的方方面面，展品种类繁多，从故事书到婴儿衣物都有。", source: "Trainer1" },
      { en: "have a long history of", cn: "拥有…的悠久历史", sentence: "The University was started by a woman, Fatima al-Fihri and has a long history of teaching women and activities for womens' education.", sentenceCn: "这所大学由法蒂玛·菲赫里创办，在女子教学和女性教育活动方面有着悠久的历史。", source: "Trainer1" },
      { en: "have to", cn: "必须、不得不", sentence: "In the modern game of tennis, a player has to get four points to win a game, and six games to win a set.", sentenceCn: "在现代网球比赛中，选手必须得到 4 分才能赢一局，赢 6 局才能赢一盘。", source: "Exam Booster -1" }
    ],
    exercises: [
      { q: "She ____ the box with colorful toys and gave it to her little brother.", options: ["carried", "filled", "collected"], answer: 1, pointIndex: 1, analysis: "fill...with... 意为\"用……填满\"。选项 A carried（携带，不与 with 搭配）；C collected（收集，无法表达\"填满\"的含义）。" },
      { q: "For more ____, please call us at 555-1234.", options: ["signs", "directions", "details"], answer: 2, pointIndex: 2, analysis: "for more details 是常见短语，用于引导读者获取更多信息。选项 A signs（标志/迹象）；B directions（方向/指引），均不符合\"获取信息\"的语境。" },
      { q: "This ancient city ____ a long history of over 2,000 years.", options: ["makes", "goes", "has"], answer: 2, pointIndex: 6, analysis: "have a long history of 表示\"拥有……的悠久历史\"。选项 A makes（制造，不能与 history 搭配）；B goes（无此搭配）。" },
      { q: "Why don't you ____ our school's art competition?", options: ["enter", "arrive", "go"], answer: 0, pointIndex: 0, analysis: "enter a competition 是固定搭配，意为\"参加比赛\"。选项 B arrive（到达，后需接介词 at/in）；C go（去，不能直接接 competition 表示参赛）。" },
      { q: "After a long trip, they decided to ____ home to see their parents.", options: ["away", "back", "out"], answer: 1, pointIndex: 4, analysis: "go back home 是固定短语，意为\"回家、返乡\"。选项 A away（go away home 语义不通）；C out（go out home 不符合英语表达习惯）。" },
      { q: "The weather was terrible. For this ____, we stayed at home all day.", options: ["fact", "reason", "answer"], answer: 1, pointIndex: 3, analysis: "for this reason 是固定搭配，意为\"出于这个原因\"。选项 A fact（for this fact 不能构成因果搭配）；C answer（for this answer 语义不通）。" },
      { q: "Children grow ____ very quickly during their first few years.", options: ["out", "away", "up"], answer: 2, pointIndex: 5, analysis: "grow up 是固定短语，意为\"成长、长大\"。选项 A out（grow out 意为\"长大穿不下\"，侧重衣物不合身）；B away（grow away 无此常用搭配）。" },
      { q: "To ride a bike safely, you ____ to wear a helmet.", options: ["should", "must", "have"], answer: 2, pointIndex: 7, analysis: "have to 表示\"必须、不得不\"，后接动词原形，描述规则或义务。选项 A should（应该，语气偏建议）；B must（必须，但 must 后不能直接接 to，用法不符）。" }
    ]
  },
  {
    id: 5,
    title: "考点 5 固定搭配 (5)",
    points: [
      { en: "in total", cn: "总共、总计", sentence: "There are five Nobel Prizes in total: Physics, Chemistry, Medicine, Literature and Peace.", sentenceCn: "诺贝尔奖总共有五项：物理、化学、医学、文学以及和平奖。", source: "标准版 2" },
      { en: "invite sb. to do sth.", cn: "邀请某人做某事", sentence: "Sheeran then invited Luke to come on stage to join him.", sentenceCn: "希兰随后邀请卢克上台和他一起演唱。", source: "Trainer2" },
      { en: "it doesn't matter", cn: "没关系、不重要", sentence: "I always say that it doesn't matter how young you are – all of us can help the environment if we want to.", sentenceCn: "我常说，你年纪多大并不重要 —— 只要愿意，我们所有人都能为环保出一份力。", source: "Trainer2" },
      { en: "it is clear to sb. that…", cn: "对某人来说…很明显", sentence: "It was clear to everyone that Luke was having lots of fun.", sentenceCn: "所有人都清楚地看到卢克玩得非常开心。", source: "Trainer2" },
      { en: "it is possible to do sth.", cn: "做某事是可能的", sentence: "However, it is possible to fly over the lake in a helicopter.", sentenceCn: "不过，乘坐直升机从湖上方飞过是可能的。", source: "青少版 3" },
      { en: "it takes sb. time to do sth.", cn: "某人花费时间做某事", sentence: "If you decide to walk there, it will take you two days.", sentenceCn: "如果你决定步行前往，要花两天时间。", source: "青少版 3" },
      { en: "keep sb. + 形容词", cn: "使某人保持某种状态", sentence: "Plastic is used for warm winter clothes, as well as things that keep you cool in summer.", sentenceCn: "塑料被用来制作保暖的冬装，也用来制作能让你保持凉爽的夏装。", source: "Trainer2" },
      { en: "kinds of", cn: "种类", sentence: "There are three kinds of bee: the queen, the worker and the drone.", sentenceCn: "蜜蜂分为三种：蜂王、工蜂和雄蜂。", source: "青少版 2" }
    ],
    exercises: [
      { q: "My friend ____ me to her birthday party last week.", options: ["agreed", "invited", "offered"], answer: 1, pointIndex: 1, analysis: "invite sb. to sth. 是固定搭配，意为\"邀请某人参加某活动\"。选项 A agreed（同意，后接不定式时主语应是被邀请者，用法不符）；C offered（提供，搭配为 offer sb. sth.，不符合\"邀请\"的语境）。" },
      { q: "Is it ____ to climb that mountain in winter?", options: ["able", "possible", "available"], answer: 1, pointIndex: 4, analysis: "it is possible to do sth. 表示\"做某事是可能的\"。选项 A able（主语必须是人，不能是 it）；C available（意为\"可获得的\"，不用于表示\"某事可行\"）。" },
      { q: "I'm sorry I broke your cup. \"It doesn't ____. I have another one.\"", options: ["happen", "matter", "bother"], answer: 1, pointIndex: 2, analysis: "it doesn't matter 是固定短语，意为\"没关系、不重要\"。选项 A happen（it doesn't happen 意为\"不会发生\"，语义不符）；C bother（意为\"打扰\"，用法和语境不匹配）。" },
      { q: "This hat will ____ your head warm in the snow.", options: ["put", "keep", "stay"], answer: 1, pointIndex: 6, analysis: "keep sb. + 形容词，意为\"使某人保持某种状态\"。选项 A put（放置，无法表达\"维持状态\"）；C stay（主语通常是人或事物本身，不能接宾语 you）。" },
      { q: "There are 20 students in our class in ____.", options: ["part", "total", "variety"], answer: 1, pointIndex: 0, analysis: "in total 是固定搭配，意为\"总共、总计\"。选项 A part（in part 意为\"部分地\"）；C variety（in variety 无此搭配）。" },
      { q: "It was ____ to everyone that she was tired.", options: ["clear", "fine", "right"], answer: 0, pointIndex: 3, analysis: "it is clear to sb. that… 表示\"对某人来说……很明显\"。选项 B fine（好的）；C right（正确的），均不用于这种\"某事显而易见\"的句型。" },
      { q: "There are many different ____ of flowers in the garden.", options: ["kinds", "ways", "things"], answer: 0, pointIndex: 7, analysis: "different kinds of 表示\"不同种类的\"。选项 B ways（方式方法）；C things（事物），均无法表达\"种类\"的含义。" },
      { q: "It will ____ us about an hour to get to the airport.", options: ["take", "spend", "need"], answer: 0, pointIndex: 5, analysis: "it takes sb. time to do sth. 是固定句型，表示\"某人花费时间做某事\"。选项 B spend（主语必须是人）；C need（不用于此耗时句型）。" }
    ]
  },
  {
    id: 6,
    title: "考点 6 固定搭配 (6)",
    points: [
      { en: "make a mistake", cn: "犯错误", sentence: "Unfortunately, staff made a mistake, and Bluebell was put on the wrong plane.", sentenceCn: "不幸的是，工作人员犯了个错误，布鲁贝尔被送上了错误的飞机。", source: "Trainer2" },
      { en: "make sure", cn: "确保、保证", sentence: "Parents and children need to work together to make sure that everything goes well.", sentenceCn: "家长和孩子需要一起努力，确保顺利。", source: "Trainer1" },
      { en: "move to + 地点", cn: "搬到某地", sentence: "At the age of four, the family moved to Hannibal.", sentenceCn: "四岁时，全家搬到了汉尼拔小镇。", source: "青少版 3" },
      { en: "offer sb. sth.", cn: "向某人主动提供某物", sentence: "'Very often, they offer me food. It's difficult to say no!'", sentenceCn: "他们经常给我提供食物，我很难拒绝！", source: "Trainer2" },
      { en: "one of the first people to do sth.", cn: "最早做某事的人之一", sentence: "He was one of the first people to do this.", sentenceCn: "他是最早做到这件事的人之一。", source: "标准版 1" },
      { en: "over the last two years", cn: "在过去两年里", sentence: "We've planted more than one thousand trees over the last two years.", sentenceCn: "在过去的两年里，我们种了一千多棵树。", source: "Trainer2" },
      { en: "over the years", cn: "多年来", sentence: "The University has had many famous international students over the years.", sentenceCn: "多年来，这所大学培养了许多著名的国际学生。", source: "Trainer1" },
      { en: "parts of + 地点", cn: "...的部分地区", sentence: "These days, there are roads across some parts of the Sahara.", sentenceCn: "如今，撒哈拉沙漠的部分地区已经有了公路。", source: "标准版 1" },
      { en: "share sth. with sb.", cn: "和某人分享某物", sentence: "We believe it is a good idea for young writers to share their work with others.", sentenceCn: "我们认为年轻作者和他人分享自己的作品是个好主意。", source: "Trainer2" }
    ],
    exercises: [
      { q: "We have learned a lot of new words ____ the last few months.", options: ["over", "final", "late"], answer: 0, pointIndex: 5, analysis: "over the last few months 是固定搭配，意为\"在过去的几个月里\"，表示一段时间跨度。选项 B final（最终的）；C late（晚的/迟到的），均无法构成表示\"过去一段时间\"的搭配。" },
      { q: "Please ____ sure you lock the door before you leave.", options: ["get", "do", "make"], answer: 2, pointIndex: 1, analysis: "make sure 是固定短语，意为\"确保、保证\"。选项 A get（get sure 不是固定搭配）；B do（do sure 用法错误，无此表达）。" },
      { q: "In some ____ of the forest, it is very difficult to walk.", options: ["examples", "parts", "things"], answer: 1, pointIndex: 7, analysis: "parts of + 地点 表示\"……的部分地区\"。选项 A examples（例子）；C things（事物），均无法表示\"部分区域\"。" },
      { q: "My neighbour often ____ me vegetables from his garden.", options: ["asks", "offers", "suggests"], answer: 1, pointIndex: 3, analysis: "offer sb. sth. 是固定搭配，意为\"向某人主动提供某物\"。选项 A asks（ask sb. sth. 意为\"向某人要某物\"，逻辑相反）；C suggests（建议，后不接双宾语，用法不符）。" },
      { q: "Don't worry if you ____ a mistake. Everyone does sometimes.", options: ["make", "do", "have"], answer: 0, pointIndex: 0, analysis: "make a mistake 是固定搭配，意为\"犯错误\"。选项 B did（do a mistake 无此搭配）；C had（have a mistake 不是固定表达）。" },
      { q: "My grandmother was one of the ____ people to use computer in her village.", options: ["early", "first", "soon"], answer: 1, pointIndex: 4, analysis: "one of the first people to do sth. 表示\"最早做某事的人之一\"。选项 A early（early people 意为\"早期人类\"，不表示顺序）；C soon（不能用于此结构）。" },
      { q: "I always ____ my lunch with my best friend.", options: ["give", "share", "move"], answer: 1, pointIndex: 8, analysis: "share sth. with sb. 是固定搭配，意为\"和某人分享某物\"。选项 A give（后接双宾语 give sb. sth. 或 give sth. to sb.，不能接 with）；C move（移动，语义不通）。" },
      { q: "Last year, my family ____ to a bigger house in the city centre.", options: ["moved", "left", "got"], answer: 0, pointIndex: 2, analysis: "move to + 地点 表示\"搬到某地\"。选项 B left（left 后不接 to，可说 left for）；C got（got to 表示\"到达\"，不强调定居）。" },
      { q: "The old man has lived in this village ____ many years.", options: ["under", "over", "until"], answer: 1, pointIndex: 6, analysis: "over many years 是固定搭配，意为\"多年来\"。选项 A under（表示\"在……下方/少于\"，与时间跨度语境无关）；C until（表示\"直到……为止\"，侧重截止时间点，不表示多年跨度）。" }
    ]
  }
];
