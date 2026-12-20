// Bổ sung: hình cho từ, cảnh cho từng câu truyện, ngữ pháp, câu hỏi sau truyện.
export const PIC = {
  "好久不见":"👋","最近":"📅","忙":"😵‍💫","工作":"💼","还":"🔁","重新":"🔄","开始":"🏁","练习":"🏋️",
  "起床":"⏰","早上":"🌅","点":"🕗","半":"🕡","上班":"🏢","下班":"🌆","睡觉":"😴","一般":"📆",
  "服务员":"🤵","菜单":"📋","点菜":"🗒️","辣":"🌶️","好吃":"😋","米饭":"🍚","一共":"🧮","买单":"💳",
  "多少钱":"💰","贵":"💎","便宜":"🏷️","件":"👕","颜色":"🎨","试":"🪞","大":"🐘","小":"🐭",
  "地铁站":"🚇","怎么走":"🗺️","一直":"⬆️","往":"🧭","左":"⬅️","右":"➡️","远":"🔭","打车":"🚕",
  "周末":"🎉","天气":"🌤️","下雨":"🌧️","晴天":"☀️","打算":"🤔","爬山":"⛰️","一起":"👫","有空":"🛋️",
  "舒服":"😌","头疼":"🤕","发烧":"🤒","感冒":"🤧","医生":"🧑‍⚕️","药":"💊","休息":"🛌","好好儿":"👍",
  "公司":"🏢","开会":"👥","经理":"👔","同事":"🧑‍💼","加班":"🌙","完成":"✅","已经":"☑️","准备":"📝",
  "喂":"📞","约":"🤝","时间":"⌚","见面":"🙋","地方":"📍","改":"✏️","迟到":"🐢","等":"⏳",
  "旅行":"✈️","宾馆":"🏨","房间":"🛏️","护照":"🛂","机票":"🎫","行李":"🧳","风景":"🏞️","拍照":"📷",
  "爱好":"❤️","游泳":"🏊","音乐":"🎵","唱歌":"🎤","比":"⚖️","更":"📈","感兴趣":"🤩","次":"🔢",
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
  1: { p: "A 还不错，就是 B", vi: "“Cũng ổn, chỉ là…”: khen phần chính, rồi nói một điểm chưa tốt sau 就是.", ex: [["这 家 饭馆 还 不错 ， 就是 有点儿 贵 。","Quán này cũng được, chỉ là hơi đắt."],["我 的 工作 还 不错 ， 就是 太 忙 了 。","Công việc của mình cũng ổn, chỉ là bận quá."]], blank: ["就是","还","最近"] },
  2: { p: "先 V1 ，然后 V2", vi: "Kể thứ tự việc: trước tiên làm V1, sau đó làm V2.", ex: [["我 先 吃 早饭 ， 然后 去 上班 。","Mình ăn sáng trước, sau đó đi làm."],["你 先 休息 ， 然后 我们 再 说 。","Bạn nghỉ trước đi, rồi mình nói tiếp."]], blank: ["然后","先","一般"] },
  3: { p: "再 来 + số lượng + danh từ", vi: "Gọi thêm món: 再来 nghĩa là “cho thêm”.", ex: [["服务员 ， 再 来 一 瓶 啤酒 。","Phục vụ ơi, cho thêm một chai bia."],["再 来 两 碗 米饭 ， 谢谢 。","Thêm hai bát cơm, cảm ơn."]], blank: ["再","还","太"] },
  4: { p: "Tính từ + 一点儿", vi: "Muốn “hơn một chút”: đặt 一点儿 sau tính từ (便宜一点儿 = rẻ hơn chút).", ex: [["太 贵 了 ， 便宜 一点儿 吧 。","Đắt quá, rẻ hơn chút đi."],["有 没有 大 一点儿 的 ？","Có cái nào to hơn chút không?"]], blank: ["一点儿","有点儿","很"] },
  5: { p: "往 + hướng + động từ", vi: "Chỉ đường: 往 + 左/右/前 + 走/拐.", ex: [["到 路口 往 右 拐 。","Đến ngã tư thì rẽ phải."],["一直 往 前 走 就 到 了 。","Cứ đi thẳng là tới."]], blank: ["往","在","从"] },
  6: { p: "…… ， 怎么样 ？", vi: "Rủ rê, đề nghị: nói ý kiến rồi hỏi 怎么样 (thế nào?).", ex: [["我们 去 看 电影 ， 怎么样 ？","Chúng mình đi xem phim, thế nào?"],["明天 早上 八 点 见 ， 怎么样 ？","Tám giờ sáng mai gặp nhé, được không?"]], blank: ["怎么样","什么","哪儿"] },
  7: { p: "从 + thời điểm + 开始", vi: "“Bắt đầu từ…”: 从 + thời gian + 开始.", ex: [["我 从 昨天 开始 头疼 。","Mình đau đầu từ hôm qua."],["从 明天 开始 ， 我 每天 跑步 。","Từ mai, mình chạy bộ mỗi ngày."]], blank: ["从","在","到"] },
  8: { p: "Động từ + 好", vi: "好 sau động từ nghĩa là đã làm xong, sẵn sàng (准备好 = chuẩn bị xong).", ex: [["报告 我 已经 写 好 了 。","Báo cáo mình viết xong rồi."],["你 准备 好 了 吗 ？","Bạn chuẩn bị xong chưa?"]], blank: ["好","完成","已经"] },
  9: { p: "能 不 能 + động từ ？", vi: "Hỏi lịch sự “có thể… không?”: 能不能 + động từ.", ex: [["能 不 能 改 到 星期五 ？","Có thể đổi sang thứ Sáu không?"],["你 能 不 能 等 我 一下 ？","Bạn đợi mình một chút được không?"]], blank: ["能","会","要"] },
  10: { p: "Động từ lặp lại: 看看, 试试", vi: "Lặp động từ để nói nhẹ nhàng, “thử… một chút”.", ex: [["我 可以 看看 吗 ？","Tôi xem một chút được không?"],["你 试试 这 件 吧 。","Bạn thử cái này xem."]], blank: ["看看","看见","看到"] },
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
