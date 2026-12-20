// Bổ sung: hình cho từ, cảnh cho từng câu truyện, ngữ pháp, câu hỏi sau truyện.
export const PIC = {
  "好久不见":"👋","最近":"📅","忙":"😵‍💫","工作":"💼","重新":"🔄","开始":"🏁","练习":"🏋️",
  "起床":"⏰","早上":"🌅","点":"🕗","半":"🕡","上班":"🏢","下班":"🌆","睡觉":"😴","一般":null,
  "服务员":"🤵","菜单":"📖","点菜":"✍️","辣":"🌶️","好吃":"😋","米饭":"🍚","一共":"🧮","买单":"💳",
  "多少钱":"💰","贵":"💎","便宜":"🏷️","件":"👕","颜色":"🎨","试":"🪞","大":"🐘","小":"🐭",
  "地铁站":"🚇","怎么走":"🗺️","一直":"⬆️","往":"🧭","左":"⬅️","右":"➡️","远":"🔭","打车":"🚕",
  "周末":"🎉","天气":"🌤️","下雨":"🌧️","晴天":"☀️","打算":"🤔","爬山":"⛰️","一起":"👫","有空":"🛋️",
  "舒服":"😌","头疼":"🤕","发烧":"🤒","感冒":"🤧","医生":"🧑‍⚕️","药":"💊","休息":"🛌","好好儿":"👍",
  "公司":"🏢","开会":"👥","经理":"👔","同事":"🧑‍💼","加班":"🌙","完成":"✅","准备":"📝","帮忙":"🤝",
  "喂":"📞","约":"🗓️","见面":"🙋","联系":"📲","地方":"📍","改":"✏️","迟到":"🐢","等":"⏳",
  "旅行":"✈️","订":"🎟️","附近":"🏘️","房间":"🚪","护照":"🛂","行李":"🧳","风景":"🏞️","拍照":"📷",
  "爱好":"❤️","游泳":"🏊","音乐":"🎵","唱歌":"🎤","比":"⚖️","感兴趣":"🤩","次":null,
  "租":"🔑","房子":"🏠","房租":"💵","厨房":"🍳","干净":"✨","离":"📏","方便":"👌","搬家":"📦",
  // từ trong truyện
  "以前":"⏪","后来":"⏩","发现":"🔍","忘":"🤷","着急":"😰","不好意思":"😳","别":"✋","早饭":"🥣","公共汽车":"🚌","教室":"🏫","笑":"😄","开玩笑":"🤪",
  "第一次":"🥇","听说":"👂","有名":"⭐","马上":"⚡","旁边":"👈","生日":"🎂","礼物":"🎁","商店":"🏬","大衣":"🧥","蛋糕":"🍰","地图":"🗺️","自行车":"🚲",
  "热情":"🤗","放心":"😮‍💨","准备":"📝","外面":"🚪","失望":"😞","打电话":"📱","彩虹":"🌈","热水":"♨️","压力":"🥵","心情":"💭","同事":"🧑‍💼","安静":"🤫",
  "踢足球":"⚽","聊":"💬","毕业":"🎓","咖啡馆":"☕","招手":"🙋","夏天":"🌞","摄影师":"📸","弹吉他":"🎸","手指":"☝️","邻居":"🏘️","窗户":"🪟","床":"🛏️","大海":"🌊","画儿":"🖼️"
};
// cảnh minh họa cho từng câu truyện, theo thứ tự câu
export const SCENES = {
  1: ["👨📚🇨🇳","💼😵‍💫","✈️🇨🇳","📝❓😰","😰😳","👫💬","🎧⏰","😄💬"],
  2: ["⏰😴👩‍🏫","🏃🚪","🚗🚌⏳","🏫🕗","🧑‍🎓🧑‍🎓🏫","😄🧑‍🎓","📱🤔","🤪😂"],
  3: ["👨🗺️🌶️","🍜⭐","🤵💬","🤵👍","😋🥵","🥛🥛🥛","👵💬🌶️","🥗😌"],
  4: ["🎂📅","👧🎁","🏬🧥","🧥💰😟","🏠😞","🍰👧","🍰👩😄","👩❤️🎁"],
  5: ["👩🏙️","📱🔋","👵🗺️","👵💬❓","🚶➡️⏳","👵🚲","👵👩😄","👩❤️🏙️"],
  6: ["⛰️👫","🍎🥤🎒","🌧️☔","😞📱","🏠💬","🍿📺","🌈☀️","😄👍"],
  7: ["👨‍💼🇨🇳","💡💬","🤕♨️","🤧♨️","🥵💼","🧑‍💼♨️","😄","💬♨️"],
  8: ["🏢🙋‍♂️","🤫🧑","🍱🪑","🙋💬","⚽💬","⚽🥅","📣⚽","🤝😄"],
  9: ["🎓👬","🏫🍜","📍🍜","📅🤝","🏫❓","☕🏪","🙋☕","👬☕"],
  10: ["🌞🧳","🏞️📷📷","👴📷","👴📷🔄","📷😊","👴📸","🏞️😄","🖼️❤️"],
  11: ["👩🎸","👭💬","🎸⏰","☝️😣🎶","🐕🔊","🎸🎶","🐕😌","👩🎸😄"],
  12: ["🎓🏙️","🛏️🧱","💵🏢","📚🌙","🖼️🌊","😮‍💨🖼️","🏠🪟","💭🛏️"]
};
export const GRAMMAR = {
  1: { p: "A 还不错，就是 B", vi: "“Cũng ổn, chỉ là…”: khen phần chính, rồi nói một điểm chưa tốt sau 就是.", ex: [["这 家 饭馆 还 不错 ， 就是 有点儿 贵 。","Quán này cũng được, chỉ là hơi đắt."],["我 的 工作 还 不错 ， 就是 太 忙 了 。","Công việc của mình cũng ổn, chỉ là bận quá."]], blank: ["就是","所以","因为"] },
  2: { p: "先 V1 ，然后 V2", vi: "Kể thứ tự việc: trước tiên làm V1, sau đó làm V2.", ex: [["我 先 吃 早饭 ， 然后 去 上班 。","Mình ăn sáng trước, sau đó đi làm."],["你 先 休息 ， 然后 我们 再 说 。","Bạn nghỉ trước đi, rồi mình nói tiếp."]], blank: ["然后","先","一般"] },
  3: { p: "再 来 + số lượng + danh từ", vi: "Gọi thêm món: 再来 nghĩa là “cho thêm”.", ex: [["服务员 ， 再 来 一 瓶 啤酒 。","Phục vụ ơi, cho thêm một chai bia."],["再 来 两 碗 米饭 ， 谢谢 。","Thêm hai bát cơm, cảm ơn."]], blank: ["再","在","太"] },
  4: { p: "Tính từ + 一点儿", vi: "Muốn “hơn một chút”: đặt 一点儿 sau tính từ (便宜一点儿 = rẻ hơn chút).", ex: [["太 贵 了 ， 便宜 一点儿 吧 。","Đắt quá, rẻ hơn chút đi."],["有 没有 大 一点儿 的 ？","Có cái nào to hơn chút không?"]], blank: ["一点儿","有点儿","很"] },
  5: { p: "往 + hướng + động từ", vi: "Chỉ đường: 往 + 左/右/前 + 走/拐.", ex: [["到 路口 往 右 拐 。","Đến ngã tư thì rẽ phải."],["一直 往 前 走 就 到 了 。","Cứ đi thẳng là tới."]], blank: ["往","在","从"] },
  6: { p: "…… ， 怎么样 ？", vi: "Rủ rê, đề nghị: nói ý kiến rồi hỏi 怎么样 (thế nào?).", ex: [["我们 去 看 电影 ， 怎么样 ？","Chúng mình đi xem phim, thế nào?"],["明天 早上 八 点 见 ， 怎么样 ？","Tám giờ sáng mai gặp nhé, được không?"]], blank: ["怎么样","什么","哪儿"] },
  7: { p: "从 + thời điểm + 开始", vi: "“Bắt đầu từ…”: 从 + thời gian + 开始.", ex: [["我 从 昨天 开始 头疼 。","Mình đau đầu từ hôm qua."],["从 明天 开始 ， 我 每天 跑步 。","Từ mai, mình chạy bộ mỗi ngày."]], blank: ["从","在","到"] },
  8: { p: "Động từ + 好", vi: "好 sau động từ nghĩa là đã làm xong, sẵn sàng (准备好 = chuẩn bị xong).", ex: [["报告 我 已经 写 好 了 。","Báo cáo mình viết xong rồi."],["你 准备 好 了 吗 ？","Bạn chuẩn bị xong chưa?"]], blank: ["好","很","已经"] },
  9: { p: "能 不 能 + động từ ？", vi: "Hỏi lịch sự “có thể… không?”: 能不能 + động từ.", ex: [["能 不 能 改 到 星期五 ？","Có thể đổi sang thứ Sáu không?"],["你 能 不 能 等 我 一下 ？","Bạn đợi mình một chút được không?"]], blank: ["能","会","要"] },
  10: { p: "帮 + người + động từ", vi: "Nhờ ai làm giúp: 帮 + người + động từ (帮我拍照 = chụp ảnh giúp tôi).", ex: [["你 能 帮 我 拍 一 张 照片 吗 ？","Bạn chụp giúp mình một tấm ảnh được không?"],["请 帮 我 叫 一 辆 出租车 。","Làm ơn gọi giúp tôi một chiếc taxi."]], blank: ["帮","从","在"] },
  11: { p: "A 比 B 更 + tính từ", vi: "So sánh: A hơn B. Thêm 更 để nhấn mạnh “còn… hơn”.", ex: [["游泳 比 跑步 更 有意思 。","Bơi còn thú vị hơn chạy bộ."],["今天 比 昨天 更 冷 。","Hôm nay còn lạnh hơn hôm qua."]], blank: ["比","更","很"] },
  12: { p: "A 离 B + 很 近 / 很 远", vi: "Nói khoảng cách: A cách B gần/xa.", ex: [["我 家 离 公司 很 近 。","Nhà mình cách công ty rất gần."],["机场 离 这儿 远 不 远 ？","Sân bay cách đây có xa không?"]], blank: ["离","从","往"] }
};
// câu hỏi đọc hiểu sau truyện: [câu hỏi, [đáp án...], chỉ số đúng]
export const QUIZ = {
  1: [["Vì sao Tiểu Minh muốn học lại?",["Muốn đi du lịch Trung Quốc","Công ty bắt học","Muốn thi HSK"],0],["Bạn của anh ấy khuyên gì?",["Đi học ở trường","Mỗi ngày luyện một chút","Học thật nhiều trong một tuần"],1]],
  2: [["Vì sao cô Lý đến muộn?",["Dậy muộn và chờ xe buýt","Xe bị hỏng","Quên sách ở nhà"],0],["Học sinh đã làm gì?",["Về nhà hết","Đùa rằng hôm nay là Chủ nhật","Tặng cô quà"],1]],
  3: [["Tiểu Vương gọi món thế nào?",["Rất cay","Cay nhẹ","Không gọi món"],1],["Sau đó anh ấy thế nào?",["Chỉ gọi món không cay","Thích ăn cay hơn","Không đi nhà hàng nữa"],0]],
  4: [["Vì sao Tiểu Mỹ không mua áo khoác?",["Không thích màu đỏ","Đắt quá","Cửa hàng đóng cửa"],1],["Cuối cùng cô tặng mẹ gì?",["Một bó hoa","Bánh kem tự làm","Áo khoác"],1]],
  5: [["Vì sao Anna phải hỏi đường?",["Điện thoại hết pin","Không biết đọc bản đồ","Đi cùng bạn bị lạc"],0],["Bà cụ đã làm gì?",["Gọi taxi cho Anna","Đạp xe đuổi theo để dẫn đường","Vẽ bản đồ"],1]],
  6: [["Vì sao họ không đi leo núi?",["Trời mưa to","Bạn bị ốm","Hết tiền"],0],["Buổi chiều có gì đặc biệt?",["Tuyết rơi","Cầu vồng","Mất điện"],1]],
  7: [["Câu nói “vạn năng” là gì?",["Đi khám bác sĩ đi","Uống nhiều nước nóng","Ngủ sớm đi"],1],["Bây giờ David thế nào?",["Cũng hay nói câu đó","Không thích câu đó","Về nước rồi"],0]],
  8: [["Lúc đầu Trương Vĩ trông thế nào?",["Rất ồn ào","Trầm, ít nói","Hay đi muộn"],1],["Hai người có chung sở thích gì?",["Đá bóng","Hát karaoke","Chơi game"],0]],
  9: [["“Chỗ cũ” là ở đâu?",["Quán nhỏ trước cổng trường","Nhà A Minh","Công viên"],0],["Bây giờ chỗ đó là gì?",["Ngân hàng","Quán cà phê","Vẫn là quán cũ"],1]],
  10: [["Ai chụp ảnh giúp nhân vật?",["Một bạn trẻ","Một ông cụ từng là nhiếp ảnh gia","Hướng dẫn viên"],1],["Trong ảnh có gì?",["Hồ, núi và khuôn mặt cười","Chỉ có hồ","Một ngôi chùa"],0]],
  11: [["Tiểu Vũ bắt đầu học guitar năm bao nhiêu tuổi?",["Hai mươi","Ba mươi","Bốn mươi"],1],["Bây giờ con chó hàng xóm thế nào?",["Vẫn sủa","Nằm im lặng nghe","Chạy đi chỗ khác"],1]],
  12: [["Căn phòng đầu tiên thiếu gì?",["Giường","Cửa sổ và bếp","Điện"],1],["Nhân vật dán gì lên tường?",["Ảnh gia đình","Tranh biển cả","Bản đồ"],1]]
};
export const LICON = {1:'👋',2:'⏰',3:'🍜',4:'🛍️',5:'🚇',6:'⛰️',7:'💊',8:'💼',9:'📞',10:'✈️',11:'🎸',12:'🏠'};
// Hỏi–đáp luyện nói: [câu hỏi (tách từ), nghĩa, câu trả lời mẫu (tách từ), nghĩa, [từ khóa chấp nhận]]
export const QA = {
  1: [["你 最近 怎么样 ？","Dạo này bạn thế nào?","还 不错 ， 就是 工作 有点儿 忙 。","Cũng ổn, chỉ là công việc hơi bận.",["不错","忙","还好","很好"]],
      ["你 还 在 学 中文 吗 ？","Bạn còn học tiếng Trung không?","我 两 年 没 学 了 ， 现在 重新 开始 。","Mình hai năm không học, giờ bắt đầu lại.",["学","开始"]],
      ["你 每天 练习 多 长 时间 ？","Mỗi ngày bạn luyện bao lâu?","我 每天 练习 三十 分钟 。","Mỗi ngày mình luyện ba mươi phút.",["分钟","小时"]]],
  2: [["你 每天 几 点 起床 ？","Mỗi ngày bạn dậy lúc mấy giờ?","我 一般 六 点 半 起床 。","Mình thường dậy lúc sáu rưỡi.",["点","起床"]],
      ["你 几 点 下班 ？","Mấy giờ bạn tan làm?","我 五 点 半 下班 。","Năm rưỡi mình tan làm.",["点","下班"]],
      ["下班 以后 你 做 什么 ？","Tan làm bạn làm gì?","我 先 去 跑步 ， 然后 回家 做饭 。","Mình chạy bộ trước, rồi về nấu cơm.",["先","然后","回家"]]],
  3: [["您 想 吃 点儿 什么 ？","Anh muốn ăn gì?","我 要 一 个 宫保鸡丁 ， 再 来 一 碗 米饭 。","Cho tôi một gà Cung Bảo, thêm một bát cơm.",["要","来"]],
      ["你 能 吃 辣 吗 ？","Bạn ăn cay được không?","我 不 太 能 吃 辣 。","Mình không ăn cay được lắm.",["辣"]],
      ["您 用 微信 还是 支付宝 ？","Anh trả bằng WeChat hay Alipay?","我 用 微信 。","Tôi dùng WeChat.",["微信","支付宝","现金"]]],
  4: [["这 件 衣服 三百 块 。","Cái áo này ba trăm tệ.","太 贵 了 ！ 便宜 一点儿 吧 。","Đắt quá! Rẻ hơn chút đi.",["贵","便宜"]],
      ["你 喜欢 什么 颜色 ？","Bạn thích màu gì?","我 喜欢 蓝色 。","Mình thích màu xanh dương.",["色"]],
      ["你 想 试试 吗 ？","Bạn muốn thử không?","好 ， 我 试试 。","Được, để tôi thử.",["试"]]],
  5: [["请问 ， 地铁站 怎么 走 ？","Xin hỏi, ga tàu điện ngầm đi thế nào?","一直 往 前 走 ， 然后 往 左 拐 。","Cứ đi thẳng, rồi rẽ trái.",["往","走"]],
      ["远 不 远 ？","Có xa không?","不 太 远 ， 走路 十 分钟 就 到 了 。","Không xa lắm, đi bộ mười phút là tới.",["远","近","分钟"]],
      ["你 怎么 去 公司 ？","Bạn đến công ty bằng gì?","我 坐 地铁 去 公司 。","Mình đi tàu điện ngầm đến công ty.",["坐","打车","走路","开车","骑"]]],
  6: [["这个 周末 你 有空 吗 ？","Cuối tuần này bạn rảnh không?","有空 。 你 有 什么 打算 ？","Rảnh. Bạn định làm gì?",["空","时间"]],
      ["我们 一起 去 爬山 ， 怎么样 ？","Chúng ta cùng đi leo núi, thế nào?","好 啊 ！ 我们 几 点 见 ？","Được đó! Mấy giờ mình gặp?",["好","行","可以"]],
      ["明天 天气 怎么样 ？","Ngày mai thời tiết thế nào?","天气 预报 说 明天 是 晴天 。","Dự báo nói mai trời nắng.",["晴","雨","天气"]]],
  7: [["你 哪儿 不 舒服 ？","Bạn thấy khó chịu ở đâu?","我 头疼 ， 还 有点儿 发烧 。","Tôi đau đầu, còn hơi sốt.",["疼","发烧","感冒"]],
      ["从 什么 时候 开始 的 ？","Bắt đầu từ lúc nào?","从 昨天 晚上 开始 的 。","Từ tối hôm qua.",["从","开始","昨天"]]],
  8: [["下午 开会 ， 你 准备 好 了 吗 ？","Chiều nay họp, bạn chuẩn bị xong chưa?","还 没 呢 ， 报告 还 差 一点儿 。","Chưa, báo cáo còn thiếu một chút.",["好","没"]],
      ["你 常常 加班 吗 ？","Bạn có hay tăng ca không?","我 有时候 加班 。","Thỉnh thoảng mình tăng ca.",["加班"]],
      ["需要 帮忙 吗 ？","Cần giúp không?","谢谢 ， 我 自己 可以 。","Cảm ơn, mình tự làm được.",["谢谢","帮","需要","不用"]]],
  9: [["喂 ， 你 明天 晚上 有 时间 吗 ？","Alo, tối mai bạn có thời gian không?","明天 不 行 ， 能 不 能 改 到 后天 ？","Mai không được, đổi sang ngày kia được không?",["改","可以","有","行"]],
      ["我们 在 哪儿 见面 ？","Mình gặp nhau ở đâu?","在 老 地方 见 吧 。","Gặp ở chỗ cũ nhé.",["在","见"]]],
  10: [["请 给 我 看看 您 的 护照 。","Xin cho tôi xem hộ chiếu của anh.","好 的 ， 给 您 。","Vâng, đây ạ.",["给"]],
       ["你 去 过 哪儿 旅行 ？","Bạn đã đi du lịch ở đâu?","我 去 过 杭州 ， 那儿 的 风景 特别 美 。","Mình đã đi Hàng Châu, phong cảnh ở đó rất đẹp.",["去"]],
       ["附近 有 什么 好玩儿 的 地方 ？","Gần đây có chỗ nào chơi vui?","西湖 很 近 ， 你 可以 去 看看 。","Tây Hồ rất gần, bạn có thể đi xem.",["近","去","看"]]],
  11: [["你 有 什么 爱好 ？","Bạn có sở thích gì?","我 喜欢 游泳 ， 也 喜欢 听 音乐 。","Mình thích bơi, cũng thích nghe nhạc.",["喜欢"]],
       ["你 多 长 时间 游 一 次 ？","Bao lâu bạn bơi một lần?","我 一 个 星期 游 三 次 。","Một tuần mình bơi ba lần.",["次"]],
       ["唱歌 和 游泳 ， 哪个 更 难 ？","Hát và bơi, cái nào khó hơn?","唱歌 比 游泳 更 难 。","Hát khó hơn bơi.",["比","难"]]],
  12: [["您 想 租 什么样 的 房子 ？","Anh muốn thuê nhà thế nào?","一 室 一 厅 就 行 。","Một phòng ngủ một phòng khách là được.",["室","厅","房"]],
       ["你 家 离 公司 远 吗 ？","Nhà bạn cách công ty có xa không?","我 家 离 公司 很 近 。","Nhà mình cách công ty rất gần.",["离","近","远"]],
       ["您 的 预算 是 多少 ？","Ngân sách của anh là bao nhiêu?","三千 以下 。","Dưới ba nghìn.",["千","万","百"]]]
};
// Cặp tối thiểu (nghe phân biệt): [zhA, pyA, viA, zhB, pyB, viB]
export const PAIRS = {
  1: [["练习","liàn xí","luyện tập","联系","lián xì","liên lạc"],["中文","zhōng wén","tiếng Trung","中午","zhōng wǔ","buổi trưa"],["学","xué","học","雪","xuě","tuyết"],["想","xiǎng","muốn, nhớ","像","xiàng","giống"]],
  2: [["睡觉","shuì jiào","ngủ","水饺","shuǐ jiǎo","sủi cảo"],["十","shí","mười","四","sì","bốn"],["半","bàn","rưỡi","班","bān","ca, lớp"],["早","zǎo","sớm","找","zhǎo","tìm"]],
  3: [["买","mǎi","mua","卖","mài","bán"],["汤","tāng","canh","糖","táng","đường"],["菜","cài","món ăn","才","cái","mới"],["水","shuǐ","nước","睡","shuì","ngủ"]],
  4: [["试","shì","thử","十","shí","mười"],["小","xiǎo","nhỏ","笑","xiào","cười"],["大","dà","to","打","dǎ","đánh"],["钱","qián","tiền","浅","qiǎn","nhạt (màu)"]],
  5: [["左","zuǒ","trái","坐","zuò","ngồi"],["右","yòu","phải","有","yǒu","có"],["拐","guǎi","rẽ","怪","guài","lạ"],["远","yuǎn","xa","元","yuán","đồng (tiền)"]],
  6: [["山","shān","núi","三","sān","ba"],["雨","yǔ","mưa","鱼","yú","cá"],["晴","qíng","nắng","请","qǐng","mời"]],
  7: [["药","yào","thuốc","咬","yǎo","cắn"],["头","tóu","đầu","偷","tōu","ăn trộm"],["医生","yī shēng","bác sĩ","一生","yì shēng","cả đời"],["休息","xiū xi","nghỉ ngơi","消息","xiāo xi","tin tức"]],
  8: [["公司","gōng sī","công ty","工资","gōng zī","lương"],["经理","jīng lǐ","quản lý","经历","jīng lì","trải qua"],["同事","tóng shì","đồng nghiệp","同时","tóng shí","cùng lúc"]],
  9: [["改","gǎi","đổi","该","gāi","nên"],["等","děng","đợi","灯","dēng","đèn"],["约","yuē","hẹn","月","yuè","tháng"],["迟到","chí dào","đến muộn","知道","zhī dào","biết"]],
  10: [["订","dìng","đặt","顶","dǐng","đỉnh"],["湖","hú","hồ","虎","hǔ","hổ"],["近","jìn","gần","金","jīn","vàng"],["美","měi","đẹp","没","méi","không có"]],
  11: [["游泳","yóu yǒng","bơi","有用","yǒu yòng","có ích"],["唱","chàng","hát","长","cháng","dài"],["比","bǐ","hơn","鼻","bí","mũi"],["更","gèng","càng, hơn","跟","gēn","với"]],
  12: [["租","zū","thuê","猪","zhū","con lợn"],["房","fáng","nhà","方","fāng","vuông"],["离","lí","cách","里","lǐ","trong"],["干净","gān jìng","sạch sẽ","安静","ān jìng","yên tĩnh"]]
};
// Thẻ biến điệu: SANDHI[id] = [{rule, vi, items:[[zh, pinyin khi đọc, ghi chú]]}]
export const SANDHI = {
  1: [{ rule: "3 + 3 → 2 + 3", vi: "Hai thanh 3 đi liền nhau thì chữ đầu đọc thành thanh 2. Pinyin trong app vẫn ghi thanh 3, nhưng khi nói hãy đọc thanh 2.", items: [["你好","ní hǎo","nǐ → ní"],["好久","háo jiǔ","hǎo → háo"],["可以","ké yǐ","kě → ké"],["小美","xiáo měi","xiǎo → xiáo"],["也很忙","yé hěn máng","yě → yé"]] },
      { rule: "不 + thanh 4 → bú", vi: "不 bình thường đọc bù. Đứng trước thanh 4 thì đọc bú. Pinyin trong app đã ghi đúng cách đọc.", items: [["不错","bú cuò","trước thanh 4 → bú"],["不太","bú tài","trước thanh 4 → bú"],["不见不散","bú jiàn bú sàn","cả hai 不 đều đọc bú"],["不忙","bù máng","trước thanh 2 → giữ bù"],["不好意思","bù hǎo yì si","trước thanh 3 → giữ bù"]] }],
  2: [{ rule: "Thanh nhẹ", vi: "Trợ từ (了, 吗, 呢, 的…) và âm tiết sau của một số từ đọc nhẹ, ngắn, không có thanh điệu.", items: [["你呢","nǐ ne","呢 đọc nhẹ"],["好了","hǎo le","了 đọc nhẹ"],["谢谢","xiè xie","xie thứ hai nhẹ"],["朋友","péng you","you nhẹ"],["早上","zǎo shang","shang nhẹ"],["看了看","kàn le kan","le và kan sau nhẹ"]] }],
  3: [{ rule: "一 đổi thanh", vi: "一 khi đứng một mình, đếm số, số thứ tự, ngày tháng: yī. Trước thanh 4: yí. Trước thanh 1, 2, 3: yì.", items: [["一个","yí ge","个 vốn thanh 4 → yí"],["一共","yí gòng","trước thanh 4 → yí"],["一瓶","yì píng","trước thanh 2 → yì"],["一起","yì qǐ","trước thanh 3 → yì"],["一天","yì tiān","trước thanh 1 → yì"],["第一","dì yī","số thứ tự → yī"]] }]
};
