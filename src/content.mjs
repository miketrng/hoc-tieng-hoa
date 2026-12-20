// Nội dung bài học. Câu tiếng Trung tách từ bằng dấu cách; pinyin được sinh tự động khi build.
export const LESSONS = [
{
  id: 1, unit: 1, zh: "好久不见", vi: "Lâu rồi không gặp",
  goal: "Chào hỏi, kể lại mình đang làm gì, nói về việc học lại tiếng Trung",
  words: [["好久不见","lâu rồi không gặp"],["最近","dạo này"],["忙","bận"],["工作","công việc, làm việc"],["还","vẫn, còn"],["重新","lại từ đầu"],["开始","bắt đầu"],["练习","luyện tập"]],
  dialog: [
    ["A","好久不见 ！ 你 最近 怎么样 ？","Lâu rồi không gặp! Dạo này bạn thế nào?"],
    ["B","还 不错 ， 就是 工作 有点儿 忙 。 你 呢 ？","Cũng ổn, chỉ là công việc hơi bận. Còn bạn?"],
    ["A","我 也 很 忙 。 你 还 在 学 中文 吗 ？","Mình cũng bận lắm. Bạn vẫn còn học tiếng Trung à?"],
    ["B","我 两 年 没 学 了 ， 现在 想 重新 开始 。","Mình hai năm không học rồi, giờ muốn bắt đầu lại."],
    ["A","太 好 了 ！ 我们 可以 一起 练习 说 中文 。","Tuyệt quá! Chúng ta có thể cùng luyện nói tiếng Trung."],
    ["B","好 啊 ， 我们 每天 练习 三十 分钟 吧 。","Được đó, mỗi ngày mình luyện ba mươi phút nhé."]
  ],
  story: { zh: "重新开始", vi: "Bắt đầu lại", lines: [
    ["小明 以前 学 过 中文 。","Tiểu Minh trước đây từng học tiếng Trung."],
    ["后来 工作 太 忙 了 ， 他 不 学 了 。","Sau đó công việc bận quá, anh ấy không học nữa."],
    ["两 年 以后 ， 他 想 去 中国 旅游 。","Hai năm sau, anh ấy muốn đi du lịch Trung Quốc."],
    ["可是 他 发现 自己 忘 了 很多 汉字 。","Nhưng anh ấy phát hiện mình đã quên rất nhiều chữ Hán."],
    ["他 有点儿 着急 ， 也 有点儿 不 好意思 。","Anh ấy hơi sốt ruột, cũng hơi ngại."],
    ["他 的 朋友 说 ： “ 别 着急 ， 每天 练习 一点儿 就 好 。 ”","Bạn anh ấy nói: “Đừng vội, mỗi ngày luyện một chút là được.”"],
    ["从 那天 开始 ， 小明 每天 听 三十 分钟 中文 。","Từ hôm đó, Tiểu Minh mỗi ngày nghe ba mươi phút tiếng Trung."],
    ["一 个 月 以后 ， 他 已经 能 用 中文 聊天 了 。","Một tháng sau, anh ấy đã có thể trò chuyện bằng tiếng Trung rồi."]
  ], gloss: [["以前","trước đây"],["后来","sau đó"],["发现","phát hiện"],["忘","quên"],["着急","sốt ruột, lo lắng"],["不好意思","ngại, xấu hổ"],["别","đừng"],["已经","đã"]] },
  role: "Bạn là một người bạn Trung Quốc lâu ngày gặp lại người học. Hỏi thăm dạo này thế nào, công việc ra sao, có còn học tiếng Trung không."
},
{
  id: 2, unit: 1, zh: "我的一天", vi: "Một ngày của tôi",
  goal: "Nói giờ giấc và các việc hằng ngày",
  words: [["起床","thức dậy"],["早上","buổi sáng"],["点","giờ"],["半","rưỡi"],["上班","đi làm"],["下班","tan làm"],["睡觉","đi ngủ"],["一般","thường thì"]],
  dialog: [
    ["A","你 每天 早上 几 点 起床 ？","Mỗi sáng bạn dậy lúc mấy giờ?"],
    ["B","我 一般 六 点 半 起床 。","Mình thường dậy lúc sáu rưỡi."],
    ["A","这么 早 ！ 你 几 点 上班 ？","Sớm vậy! Mấy giờ bạn đi làm?"],
    ["B","八 点 上班 ， 下午 五 点 半 下班 。","Tám giờ đi làm, năm rưỡi chiều tan làm."],
    ["A","下班 以后 你 做 什么 ？","Tan làm xong bạn làm gì?"],
    ["B","我 先 去 跑步 ， 然后 回家 做饭 ， 十一 点 睡觉 。","Mình chạy bộ trước, sau đó về nhà nấu cơm, mười một giờ đi ngủ."]
  ],
  story: { zh: "忙碌的星期一", vi: "Thứ Hai bận rộn", lines: [
    ["星期一 早上 ， 李 老师 七 点 才 起床 。","Sáng thứ Hai, cô giáo Lý bảy giờ mới dậy."],
    ["她 没有 时间 吃 早饭 ， 就 跑 出 了 门 。","Cô ấy không có thời gian ăn sáng, liền chạy ra khỏi nhà."],
    ["路上 车 很 多 ， 她 等 了 二十 分钟 公共汽车 。","Trên đường rất nhiều xe, cô ấy chờ xe buýt hai mươi phút."],
    ["到 学校 的 时候 ， 已经 八 点 零 五 分 了 。","Lúc đến trường đã tám giờ năm phút rồi."],
    ["学生们 都 在 教室 里 等 她 。","Học sinh đều đang đợi cô trong lớp."],
    ["一 个 学生 笑 着 说 ： “ 老师 ， 今天 是 星期天 ！ ”","Một học sinh cười nói: “Cô ơi, hôm nay là Chủ nhật!”"],
    ["李 老师 看了看 手机 ， 不 对 ， 今天 真的 是 星期一 。","Cô Lý nhìn điện thoại, không đúng, hôm nay đúng là thứ Hai."],
    ["原来 学生 在 跟 她 开玩笑 。","Hóa ra học sinh đang đùa với cô."]
  ], gloss: [["才","mới (muộn)"],["早饭","bữa sáng"],["公共汽车","xe buýt"],["的时候","lúc, khi"],["教室","lớp học"],["笑","cười"],["原来","hóa ra"],["开玩笑","đùa"]] },
  role: "Bạn là đồng nghiệp người Trung Quốc. Hỏi người học về lịch sinh hoạt hằng ngày: mấy giờ dậy, đi làm, tan làm, làm gì buổi tối."
},
{
  id: 3, unit: 1, zh: "去饭馆吃饭", vi: "Đi ăn nhà hàng",
  goal: "Gọi món, nói khẩu vị, tính tiền",
  words: [["服务员","nhân viên phục vụ"],["菜单","thực đơn"],["点菜","gọi món"],["辣","cay"],["好吃","ngon"],["米饭","cơm"],["一共","tổng cộng"],["买单","tính tiền"]],
  dialog: [
    ["A","服务员 ， 我 要 点菜 。","Phục vụ ơi, tôi muốn gọi món."],
    ["B","好 的 ， 这 是 菜单 。 您 想 吃 点儿 什么 ？","Vâng, đây là thực đơn. Anh muốn ăn gì ạ?"],
    ["A","我 要 一 个 宫保鸡丁 ， 不 要 太 辣 。","Cho tôi một đĩa gà Cung Bảo, đừng cay quá."],
    ["B","好 的 。 还 要 别的 吗 ？","Vâng. Anh còn cần gì nữa không ạ?"],
    ["A","再 来 两 碗 米饭 和 一 瓶 水 。","Thêm hai bát cơm và một chai nước."],
    ["B","一共 八十五 块 。 您 用 微信 还是 支付宝 ？","Tổng cộng tám mươi lăm tệ. Anh trả bằng WeChat hay Alipay ạ?"]
  ],
  story: { zh: "太辣了", vi: "Cay quá", lines: [
    ["小王 第一 次 去 四川 。","Tiểu Vương lần đầu đến Tứ Xuyên."],
    ["他 听说 四川菜 非常 好吃 ， 就 去 了 一 家 有名 的 饭馆 。","Anh ấy nghe nói đồ ăn Tứ Xuyên rất ngon, liền đến một nhà hàng nổi tiếng."],
    ["他 对 服务员 说 ： “ 我 不 太 能 吃 辣 。 ”","Anh ấy nói với phục vụ: “Tôi không ăn cay được lắm.”"],
    ["服务员 说 ： “ 没问题 ， 我们 做 微辣 的 。 ”","Phục vụ nói: “Không sao, chúng tôi làm cay nhẹ.”"],
    ["菜 来 了 ， 他 吃 了 一 口 ， 脸 马上 红 了 。","Món ăn ra, anh ấy ăn một miếng, mặt đỏ ngay lập tức."],
    ["他 喝 了 三 杯 水 ， 还是 觉得 很 辣 。","Anh ấy uống ba cốc nước, vẫn thấy rất cay."],
    ["旁边 的 人 告诉 他 ： “ 在 四川 ， 微辣 也 很 辣 ！ ”","Người bên cạnh nói với anh: “Ở Tứ Xuyên, cay nhẹ cũng rất cay!”"],
    ["从 那 以后 ， 小王 只 点 不 辣 的 菜 。","Từ đó về sau, Tiểu Vương chỉ gọi món không cay."]
  ], gloss: [["第一次","lần đầu tiên"],["听说","nghe nói"],["有名","nổi tiếng"],["微辣","cay nhẹ"],["马上","ngay lập tức"],["还是","vẫn"],["旁边","bên cạnh"],["只","chỉ"]] },
  role: "Bạn là nhân viên phục vụ một nhà hàng Trung Quốc. Chào khách, đưa thực đơn, hỏi món, hỏi khẩu vị (cay hay không), rồi tính tiền."
},
{
  id: 4, unit: 1, zh: "买东西", vi: "Đi mua sắm",
  goal: "Hỏi giá, mặc cả, nói kích cỡ và màu sắc",
  words: [["多少钱","bao nhiêu tiền"],["贵","đắt"],["便宜","rẻ"],["件","cái (áo)"],["颜色","màu sắc"],["试","thử"],["大","to, rộng"],["小","nhỏ"]],
  dialog: [
    ["A","这 件 衣服 多少 钱 ？","Cái áo này bao nhiêu tiền?"],
    ["B","三百 块 。 这 是 今年 最 流行 的 。","Ba trăm tệ. Đây là mẫu thịnh hành nhất năm nay."],
    ["A","太 贵 了 ！ 便宜 一点儿 吧 。","Đắt quá! Rẻ hơn chút đi."],
    ["B","两百五 ， 不能 再 便宜 了 。","Hai trăm rưỡi, không thể rẻ hơn nữa."],
    ["A","有 别的 颜色 吗 ？ 我 可以 试试 吗 ？","Có màu khác không? Tôi thử được không?"],
    ["B","有 白色 和 蓝色 ， 您 试试 吧 。","Có màu trắng và xanh dương, anh thử đi."]
  ],
  story: { zh: "妈妈的生日礼物", vi: "Quà sinh nhật mẹ", lines: [
    ["下 个 星期 是 妈妈 的 生日 。","Tuần sau là sinh nhật mẹ."],
    ["小美 想 给 妈妈 买 一 件 礼物 。","Tiểu Mỹ muốn mua cho mẹ một món quà."],
    ["她 去 商店 看 了 很 久 ， 看到 一 件 红色 的 大衣 。","Cô ấy vào cửa hàng xem rất lâu, thấy một chiếc áo khoác màu đỏ."],
    ["大衣 很 漂亮 ， 可是 要 八百 块 ， 太 贵 了 。","Áo khoác rất đẹp, nhưng giá tám trăm tệ, đắt quá."],
    ["小美 没有 那么 多 钱 ， 只好 回家 了 。","Tiểu Mỹ không có nhiều tiền như vậy, đành về nhà."],
    ["回家 以后 ， 她 自己 给 妈妈 做 了 一 个 蛋糕 。","Về nhà, cô tự làm cho mẹ một cái bánh kem."],
    ["蛋糕 不 太 漂亮 ， 但是 妈妈 特别 高兴 。","Bánh không đẹp lắm, nhưng mẹ đặc biệt vui."],
    ["妈妈 说 ： “ 这 是 我 收到 的 最 好 的 礼物 。 ”","Mẹ nói: “Đây là món quà tuyệt nhất mẹ từng nhận.”"]
  ], gloss: [["生日","sinh nhật"],["礼物","quà"],["商店","cửa hàng"],["大衣","áo khoác"],["只好","đành phải"],["蛋糕","bánh kem"],["特别","đặc biệt"],["收到","nhận được"]] },
  role: "Bạn là người bán quần áo ở chợ Trung Quốc. Chào khách, báo giá hơi cao, cho phép mặc cả, hỏi màu và kích cỡ."
},
{
  id: 5, unit: 1, zh: "问路", vi: "Hỏi đường",
  goal: "Hỏi đường, chỉ hướng, đi tàu điện ngầm và taxi",
  words: [["地铁站","ga tàu điện ngầm"],["怎么走","đi thế nào"],["一直","thẳng, suốt"],["往","về phía"],["左","trái"],["右","phải"],["远","xa"],["打车","bắt taxi"]],
  dialog: [
    ["A","请问 ， 地铁站 怎么 走 ？","Xin hỏi, ga tàu điện ngầm đi thế nào?"],
    ["B","一直 往 前 走 ， 到 红绿灯 往 左 拐 。","Cứ đi thẳng, đến đèn giao thông thì rẽ trái."],
    ["A","远 不 远 ？ 走路 要 多 长 时间 ？","Có xa không? Đi bộ mất bao lâu?"],
    ["B","不 太 远 ， 走路 十 分钟 就 到 了 。","Không xa lắm, đi bộ mười phút là tới."],
    ["A","如果 下雨 ， 我 是不是 应该 打车 ？","Nếu trời mưa, có phải tôi nên bắt taxi không?"],
    ["B","打车 也 可以 ， 不过 现在 路上 很 堵 。","Bắt taxi cũng được, nhưng giờ đường rất tắc."]
  ],
  story: { zh: "迷路", vi: "Lạc đường", lines: [
    ["安娜 刚 到 北京 ， 想 去 天安门 。","Anna vừa đến Bắc Kinh, muốn đi Thiên An Môn."],
    ["她 的 手机 没 电 了 ， 不能 看 地图 。","Điện thoại cô ấy hết pin, không xem được bản đồ."],
    ["她 只好 问 路边 的 一 位 老 奶奶 。","Cô đành hỏi một bà cụ bên đường."],
    ["老 奶奶 说 了 很 长 的 一 段 话 ， 安娜 只 听懂 了 “ 往 右 ” 。","Bà cụ nói một tràng dài, Anna chỉ nghe hiểu được “rẽ phải”."],
    ["她 往 右 走 了 半 个 小时 ， 还是 没 找到 。","Cô đi về bên phải nửa tiếng, vẫn không tìm thấy."],
    ["这时候 ， 老 奶奶 骑 着 自行车 追 了 上来 。","Lúc này, bà cụ đạp xe đuổi theo."],
    ["“ 我 不 放心 ， 带 你 去 吧 ！ ” 老 奶奶 笑 着 说 。","“Bà không yên tâm, để bà dẫn cháu đi!” bà cụ cười nói."],
    ["那天 ， 安娜 觉得 北京 人 真 热情 。","Hôm đó, Anna thấy người Bắc Kinh thật nhiệt tình."]
  ], gloss: [["刚","vừa mới"],["没电","hết pin"],["地图","bản đồ"],["听懂","nghe hiểu"],["找到","tìm thấy"],["自行车","xe đạp"],["放心","yên tâm"],["热情","nhiệt tình"]] },
  role: "Bạn là người qua đường ở Bắc Kinh. Người học hỏi đường đến ga tàu điện ngầm hoặc một địa điểm. Chỉ đường bằng câu ngắn, dùng 往左、往右、一直走."
},
{
  id: 6, unit: 1, zh: "周末计划", vi: "Kế hoạch cuối tuần",
  goal: "Nói về thời tiết, rủ bạn đi chơi, đưa ra kế hoạch",
  words: [["周末","cuối tuần"],["天气","thời tiết"],["下雨","mưa"],["晴天","trời nắng"],["打算","định, dự định"],["爬山","leo núi"],["一起","cùng nhau"],["有空","rảnh"]],
  dialog: [
    ["A","这个 周末 你 有空 吗 ？","Cuối tuần này bạn rảnh không?"],
    ["B","有空 。 你 有 什么 打算 ？","Rảnh. Bạn định làm gì?"],
    ["A","我们 一起 去 爬山 ， 怎么样 ？","Chúng ta cùng đi leo núi, thế nào?"],
    ["B","好 啊 ！ 不过 天气 怎么样 ？","Được đó! Nhưng thời tiết thế nào?"],
    ["A","天气 预报 说 星期六 是 晴天 。","Dự báo thời tiết nói thứ Bảy trời nắng."],
    ["B","太 好 了 ， 那 我们 早上 八 点 见 。","Tuyệt quá, vậy tám giờ sáng chúng ta gặp nhau."]
  ],
  story: { zh: "下雨的周末", vi: "Cuối tuần mưa", lines: [
    ["小李 和 朋友 打算 星期六 去 爬山 。","Tiểu Lý và bạn định thứ Bảy đi leo núi."],
    ["他们 准备 了 很多 吃 的 和 喝 的 。","Họ chuẩn bị rất nhiều đồ ăn thức uống."],
    ["可是 星期六 早上 ， 外面 下 起 了 大雨 。","Nhưng sáng thứ Bảy, bên ngoài đổ mưa to."],
    ["小李 很 失望 ， 给 朋友 打 电话 。","Tiểu Lý rất thất vọng, gọi điện cho bạn."],
    ["朋友 说 ： “ 没关系 ， 来 我 家 吧 ！ ”","Bạn nói: “Không sao, đến nhà mình đi!”"],
    ["他们 在 家 里 一边 吃 东西 ， 一边 看 电影 。","Họ ở nhà vừa ăn vừa xem phim."],
    ["下午 雨 停 了 ， 天上 出现 了 彩虹 。","Buổi chiều mưa tạnh, trên trời xuất hiện cầu vồng."],
    ["小李 说 ： “ 这 个 周末 也 很 不错 ！ ”","Tiểu Lý nói: “Cuối tuần này cũng rất tuyệt!”"]
  ], gloss: [["准备","chuẩn bị"],["外面","bên ngoài"],["失望","thất vọng"],["打电话","gọi điện"],["没关系","không sao"],["一边……一边","vừa… vừa"],["停","dừng, tạnh"],["彩虹","cầu vồng"]] },
  role: "Bạn là bạn thân người Trung Quốc. Rủ người học đi chơi cuối tuần, bàn về thời tiết và chọn hoạt động, giờ gặp."
},
{
  id: 7, unit: 2, zh: "看医生", vi: "Đi khám bệnh",
  goal: "Mô tả triệu chứng, hiểu lời khuyên của bác sĩ",
  words: [["舒服","dễ chịu, khỏe"],["头疼","đau đầu"],["发烧","sốt"],["感冒","cảm cúm"],["医生","bác sĩ"],["药","thuốc"],["休息","nghỉ ngơi"],["好好儿","(làm) cho thật tốt, cẩn thận"]],
  dialog: [
    ["A","你 哪儿 不 舒服 ？","Bạn thấy khó chịu ở đâu?"],
    ["B","我 头疼 ， 还 有点儿 发烧 。","Tôi đau đầu, còn hơi sốt."],
    ["A","从 什么 时候 开始 的 ？","Bắt đầu từ lúc nào?"],
    ["B","从 昨天 晚上 开始 的 ， 一直 没 睡好 。","Từ tối hôm qua, mãi không ngủ ngon được."],
    ["A","你 感冒 了 。 这 是 药 ， 一 天 吃 三 次 。","Bạn bị cảm rồi. Đây là thuốc, ngày uống ba lần."],
    ["B","谢谢 医生 。 我 回去 好好儿 休息 。","Cảm ơn bác sĩ. Tôi sẽ về nghỉ ngơi thật tốt."]
  ],
  story: { zh: "多喝热水", vi: "Uống nhiều nước nóng", lines: [
    ["大卫 在 中国 工作 了 一 年 。","David làm việc ở Trung Quốc một năm rồi."],
    ["他 发现 ， 中国 朋友 有 一 句 “ 万能 ” 的 话 。","Anh ấy phát hiện bạn Trung Quốc có một câu nói “vạn năng”."],
    ["他 头疼 的 时候 ， 朋友 说 ： “ 多 喝 热水 。 ”","Khi anh đau đầu, bạn nói: “Uống nhiều nước nóng vào.”"],
    ["他 感冒 的 时候 ， 朋友 也 说 ： “ 多 喝 热水 。 ”","Khi anh bị cảm, bạn cũng nói: “Uống nhiều nước nóng vào.”"],
    ["有 一 次 他 工作 压力 很 大 ， 心情 不 好 。","Có lần áp lực công việc lớn, tâm trạng anh không tốt."],
    ["同事 拍拍 他 说 ： “ 别 想 太 多 ， 多 喝 热水 。 ”","Đồng nghiệp vỗ vai anh nói: “Đừng nghĩ nhiều, uống nhiều nước nóng vào.”"],
    ["大卫 笑 了 ， 心情 好 了 很多 。","David bật cười, tâm trạng tốt lên nhiều."],
    ["现在 ， 他 也 常常 对 别人 说 这 句 话 。","Bây giờ, anh ấy cũng hay nói câu này với người khác."]
  ], gloss: [["万能","vạn năng"],["热水","nước nóng"],["压力","áp lực"],["心情","tâm trạng"],["同事","đồng nghiệp"],["拍拍","vỗ nhẹ"],["常常","thường xuyên"],["别人","người khác"]] },
  role: "Bạn là bác sĩ ở một phòng khám Trung Quốc. Hỏi triệu chứng, hỏi bắt đầu từ khi nào, kê thuốc và dặn nghỉ ngơi."
},
{
  id: 8, unit: 2, zh: "在公司", vi: "Ở công ty",
  goal: "Nói về công việc, cuộc họp, đồng nghiệp",
  words: [["公司","công ty"],["开会","họp"],["经理","quản lý, trưởng phòng"],["同事","đồng nghiệp"],["加班","tăng ca"],["完成","hoàn thành"],["帮忙","giúp đỡ"],["准备","chuẩn bị"]],
  dialog: [
    ["A","下午 两 点 开会 ， 你 准备 好 了 吗 ？","Hai giờ chiều họp, bạn chuẩn bị xong chưa?"],
    ["B","还 没 呢 ， 报告 还 差 一点儿 。","Chưa đâu, báo cáo còn thiếu một chút."],
    ["A","经理 说 今天 一定 要 完成 。","Quản lý nói hôm nay nhất định phải hoàn thành."],
    ["B","我 知道 ， 今天 晚上 可能 要 加班 了 。","Mình biết, tối nay có lẽ phải tăng ca rồi."],
    ["A","需要 帮忙 的话 ， 告诉 我 。","Nếu cần giúp thì bảo mình nhé."],
    ["B","谢谢 你 ！ 有 你 这样 的 同事 真 好 。","Cảm ơn bạn! Có đồng nghiệp như bạn thật tốt."]
  ],
  story: { zh: "新同事", vi: "Đồng nghiệp mới", lines: [
    ["今天 公司 来 了 一 位 新 同事 ， 叫 张伟 。","Hôm nay công ty có một đồng nghiệp mới, tên là Trương Vĩ."],
    ["他 看起来 很 安静 ， 不 太 喜欢 说话 。","Anh ấy trông rất trầm, không thích nói chuyện lắm."],
    ["中午 吃饭 的 时候 ， 他 一 个 人 坐 在 角落 里 。","Giờ ăn trưa, anh ấy ngồi một mình trong góc."],
    ["我 走 过去 问 他 ： “ 我 可以 坐 这儿 吗 ？ ”","Tôi đi qua hỏi anh: “Tôi ngồi đây được không?”"],
    ["我们 聊 了 一会儿 ， 发现 我们 都 喜欢 踢 足球 。","Chúng tôi trò chuyện một lúc, phát hiện cả hai đều thích đá bóng."],
    ["下班 以后 ， 我们 一起 去 踢 了 一 场 球 。","Tan làm, chúng tôi cùng đi đá một trận."],
    ["原来 张伟 一点儿 也 不 安静 ， 他 在 球场 上 一直 大声 喊 。","Hóa ra Trương Vĩ không trầm chút nào, trên sân bóng anh ấy hét suốt."],
    ["现在 ， 他 是 我 最 好 的 朋友 之一 。","Bây giờ, anh ấy là một trong những người bạn thân nhất của tôi."]
  ], gloss: [["看起来","trông có vẻ"],["安静","yên tĩnh, trầm"],["角落","góc"],["聊","trò chuyện"],["一会儿","một lúc"],["踢足球","đá bóng"],["大声","to tiếng"],["之一","một trong"]] },
  role: "Bạn là đồng nghiệp người Trung Quốc ở văn phòng. Hỏi về tiến độ công việc, cuộc họp chiều nay, đề nghị giúp đỡ."
},
{
  id: 9, unit: 2, zh: "打电话约朋友", vi: "Gọi điện hẹn bạn",
  goal: "Gọi điện, hẹn thời gian địa điểm, đổi lịch",
  words: [["喂","alo"],["约","hẹn"],["联系","liên lạc"],["见面","gặp mặt"],["地方","chỗ, địa điểm"],["改","đổi"],["迟到","đến muộn"],["等","đợi"]],
  dialog: [
    ["A","喂 ， 是 小林 吗 ？ 我 是 阿明 。","Alo, Tiểu Lâm phải không? Mình là A Minh."],
    ["B","阿明 ！ 好久 没 联系 了 ， 有 什么 事 吗 ？","A Minh! Lâu lắm không liên lạc, có chuyện gì vậy?"],
    ["A","明天 晚上 你 有 时间 吗 ？ 我们 见 个 面 吧 。","Tối mai bạn có thời gian không? Mình gặp nhau đi."],
    ["B","明天 不 行 ， 能 不 能 改 到 后天 ？","Mai không được, đổi sang ngày kia được không?"],
    ["A","可以 。 后天 七 点 ， 在 老 地方 见 。","Được. Bảy giờ ngày kia, gặp ở chỗ cũ."],
    ["B","好 ， 不见不散 ！","Ok, không gặp không về!"]
  ],
  story: { zh: "老地方", vi: "Chỗ cũ", lines: [
    ["阿明 和 小林 是 大学 同学 。","A Minh và Tiểu Lâm là bạn đại học."],
    ["上 大学 的 时候 ， 他们 常常 在 学校 门口 的 小 饭馆 吃饭 。","Thời đại học, họ hay ăn ở quán nhỏ trước cổng trường."],
    ["他们 叫 那儿 “ 老 地方 ” 。","Họ gọi chỗ đó là “chỗ cũ”."],
    ["毕业 十 年 了 ， 两 个 人 约 好 在 老 地方 见面 。","Tốt nghiệp mười năm rồi, hai người hẹn gặp ở chỗ cũ."],
    ["阿明 到 了 学校 门口 ， 发现 小 饭馆 已经 没有 了 。","A Minh đến cổng trường, phát hiện quán nhỏ đã không còn nữa."],
    ["那儿 变成 了 一 家 咖啡馆 。","Chỗ đó đã thành một quán cà phê."],
    ["他 正在 着急 ， 小林 在 咖啡馆 里 向 他 招手 。","Anh đang sốt ruột thì Tiểu Lâm trong quán cà phê vẫy tay với anh."],
    ["“ 地方 变 了 ， 我们 没 变 ！ ” 小林 说 。","“Chỗ thì đổi rồi, nhưng chúng ta không đổi!” Tiểu Lâm nói."]
  ], gloss: [["同学","bạn học"],["门口","cổng, cửa"],["毕业","tốt nghiệp"],["约好","hẹn xong"],["变成","biến thành"],["咖啡馆","quán cà phê"],["正在","đang"],["招手","vẫy tay"]] },
  role: "Bạn là bạn cũ người Trung Quốc gọi điện cho người học. Hẹn gặp, đề xuất thời gian và địa điểm, có thể xin đổi lịch."
},
{
  id: 10, unit: 2, zh: "去旅行", vi: "Đi du lịch",
  goal: "Đặt phòng khách sạn, mua vé, kể về chuyến đi",
  words: [["旅行","du lịch"],["订","đặt (phòng, vé)"],["房间","phòng"],["护照","hộ chiếu"],["附近","gần đây"],["行李","hành lý"],["风景","phong cảnh"],["拍照","chụp ảnh"]],
  dialog: [
    ["A","你好 ， 我 在 网上 订 了 一 个 房间 。","Xin chào, tôi đã đặt một phòng trên mạng."],
    ["B","请 给 我 看看 您 的 护照 。","Xin cho tôi xem hộ chiếu của anh."],
    ["A","给 你 。 房间 里 有 无线网 吗 ？","Đây ạ. Trong phòng có wifi không?"],
    ["B","有 ， 密码 在 房卡 上 。 早饭 是 七 点 到 十 点 。","Có, mật khẩu ở trên thẻ phòng. Bữa sáng từ bảy đến mười giờ."],
    ["A","附近 有 什么 好玩儿 的 地方 吗 ？","Gần đây có chỗ nào chơi vui không?"],
    ["B","西湖 很 近 ， 那儿 的 风景 特别 美 。","Tây Hồ rất gần, phong cảnh ở đó đặc biệt đẹp."]
  ],
  story: { zh: "一张照片", vi: "Một tấm ảnh", lines: [
    ["去年 夏天 ， 我 一 个 人 去 杭州 旅行 。","Mùa hè năm ngoái, tôi đi du lịch Hàng Châu một mình."],
    ["西湖 边 的 人 特别 多 ， 大家 都 在 拍照 。","Bên Tây Hồ rất đông người, ai cũng đang chụp ảnh."],
    ["我 请 一 位 老 爷爷 帮 我 拍 一 张 照片 。","Tôi nhờ một ông cụ chụp giúp tôi một tấm ảnh."],
    ["老 爷爷 很 认真 ， 让 我 换 了 好 几 个 地方 。","Ông cụ rất cẩn thận, bảo tôi đổi mấy chỗ liền."],
    ["最后 他 拍 了 一 张 ， 满意 地 笑 了 。","Cuối cùng ông chụp một tấm, hài lòng mỉm cười."],
    ["他 说 他 以前 是 摄影师 ， 拍 了 一辈子 西湖 。","Ông nói trước kia ông là nhiếp ảnh gia, chụp Tây Hồ cả đời."],
    ["那 张 照片 里 ， 有 湖 ， 有 山 ， 还 有 我 的 笑脸 。","Trong tấm ảnh đó có hồ, có núi, còn có khuôn mặt cười của tôi."],
    ["到 现在 ， 它 还是 我 最 喜欢 的 照片 。","Đến giờ, nó vẫn là tấm ảnh tôi thích nhất."]
  ], gloss: [["夏天","mùa hè"],["认真","nghiêm túc, cẩn thận"],["换","đổi"],["最后","cuối cùng"],["满意","hài lòng"],["摄影师","nhiếp ảnh gia"],["一辈子","cả đời"],["笑脸","khuôn mặt cười"]] },
  role: "Bạn là lễ tân khách sạn ở Hàng Châu. Làm thủ tục nhận phòng, hỏi hộ chiếu, giới thiệu bữa sáng, wifi và chỗ chơi gần đó."
},
{
  id: 11, unit: 2, zh: "我的爱好", vi: "Sở thích của tôi",
  goal: "Nói về sở thích, bao lâu một lần, so sánh",
  words: [["爱好","sở thích"],["游泳","bơi"],["音乐","âm nhạc"],["唱歌","hát"],["比","so với, hơn"],["更","càng, hơn"],["感兴趣","có hứng thú (对…感兴趣)"],["次","lần"]],
  dialog: [
    ["A","你 有 什么 爱好 ？","Bạn có sở thích gì?"],
    ["B","我 喜欢 游泳 ， 一 个 星期 游 三 次 。","Mình thích bơi, một tuần bơi ba lần."],
    ["A","真 厉害 ！ 我 对 运动 不 太 感兴趣 。","Giỏi thật! Mình không hứng thú lắm với thể thao."],
    ["B","那 你 喜欢 做 什么 ？","Vậy bạn thích làm gì?"],
    ["A","我 喜欢 听 音乐 ， 也 喜欢 唱歌 。","Mình thích nghe nhạc, cũng thích hát."],
    ["B","唱歌 比 游泳 更 难 ， 我 唱 得 不 好 。","Hát còn khó hơn bơi, mình hát không hay."]
  ],
  story: { zh: "学弹吉他", vi: "Học đàn guitar", lines: [
    ["小雨 三十 岁 的 时候 ， 决定 学 弹 吉他 。","Lúc ba mươi tuổi, Tiểu Vũ quyết định học đàn guitar."],
    ["她 的 朋友 说 ： “ 现在 学 太 晚 了 吧 ？ ”","Bạn cô ấy nói: “Giờ mới học thì muộn quá nhỉ?”"],
    ["小雨 不 这么 想 。 她 每天 下班 后 练习 半 个 小时 。","Tiểu Vũ không nghĩ vậy. Mỗi ngày tan làm cô ấy luyện nửa tiếng."],
    ["刚 开始 ， 她 的 手指 很 疼 ， 弹 得 也 很 难听 。","Lúc mới đầu, ngón tay cô rất đau, đàn cũng rất khó nghe."],
    ["邻居 的 狗 每次 都 跟 着 叫 。","Con chó nhà hàng xóm lần nào cũng sủa theo."],
    ["半 年 以后 ， 她 已经 能 弹 好 几 首 歌 了 。","Nửa năm sau, cô đã đàn được mấy bài hát rồi."],
    ["现在 ， 邻居 的 狗 听到 她 弹 吉他 ， 就 安静 地 躺 着 。","Bây giờ, con chó hàng xóm nghe cô đàn là nằm im lặng."],
    ["小雨 说 ： “ 学习 ， 什么 时候 开始 都 不 晚 。 ”","Tiểu Vũ nói: “Học tập, bắt đầu lúc nào cũng không muộn.”"]
  ], gloss: [["决定","quyết định"],["弹吉他","đàn guitar"],["晚","muộn"],["手指","ngón tay"],["难听","khó nghe"],["邻居","hàng xóm"],["首","bài (hát)"],["躺","nằm"]] },
  role: "Bạn là một người bạn mới quen người Trung Quốc. Hỏi về sở thích, tần suất, so sánh sở thích của hai người."
},
{
  id: 12, unit: 2, zh: "租房子", vi: "Thuê nhà",
  goal: "Hỏi thuê nhà, mô tả căn hộ, thương lượng",
  words: [["租","thuê"],["房子","nhà"],["房租","tiền thuê nhà"],["厨房","bếp"],["干净","sạch sẽ"],["离","cách"],["方便","tiện lợi"],["搬家","chuyển nhà"]],
  dialog: [
    ["A","你好 ， 我 想 租 一 套 房子 。","Xin chào, tôi muốn thuê một căn hộ."],
    ["B","您 想 要 几 室 的 ？ 预算 是 多少 ？","Anh muốn mấy phòng? Ngân sách bao nhiêu?"],
    ["A","一 室 一 厅 就 行 ， 房租 最好 在 三千 以下 。","Một phòng ngủ một phòng khách là được, tiền thuê tốt nhất dưới ba nghìn."],
    ["B","这 套 很 干净 ， 厨房 也 很 大 ， 离 地铁站 很 近 。","Căn này rất sạch, bếp cũng to, cách ga tàu điện rất gần."],
    ["A","交通 很 方便 。 什么 时候 可以 搬家 ？","Giao thông rất tiện. Khi nào thì chuyển vào được?"],
    ["B","下 个 月 一 号 就 可以 搬 进来 。","Mùng một tháng sau là chuyển vào được."]
  ],
  story: { zh: "第一个家", vi: "Ngôi nhà đầu tiên", lines: [
    ["大学 毕业 以后 ， 我 在 上海 租 了 一 个 小 房间 。","Tốt nghiệp đại học, tôi thuê một căn phòng nhỏ ở Thượng Hải."],
    ["房间 只有 十 平方米 ， 没有 厨房 ， 也 没有 窗户 。","Phòng chỉ có mười mét vuông, không có bếp, cũng không có cửa sổ."],
    ["可是 房租 不 贵 ， 离 公司 也 很 近 。","Nhưng tiền thuê không đắt, cách công ty cũng rất gần."],
    ["每天 晚上 ， 我 坐 在 小 床 上 学习 到 很 晚 。","Mỗi tối, tôi ngồi trên chiếc giường nhỏ học đến rất khuya."],
    ["我 在 墙 上 贴 了 一 张 画儿 ， 画 的 是 大海 。","Tôi dán lên tường một bức tranh, vẽ biển cả."],
    ["累 的 时候 ， 我 就 看看 那 张 画儿 。","Lúc mệt, tôi lại nhìn bức tranh đó."],
    ["五 年 以后 ， 我 搬 进 了 一 套 有 大 窗户 的 房子 。","Năm năm sau, tôi chuyển vào một căn hộ có cửa sổ lớn."],
    ["但是 我 还是 常常 想起 那 个 没有 窗户 的 第一 个 家 。","Nhưng tôi vẫn thường nhớ về ngôi nhà đầu tiên không có cửa sổ ấy."]
  ], gloss: [["平方米","mét vuông"],["窗户","cửa sổ"],["床","giường"],["墙","tường"],["贴","dán"],["画儿","bức tranh"],["大海","biển cả"],["想起","nhớ ra, nhớ về"]] },
  role: "Bạn là nhân viên môi giới nhà ở Thượng Hải. Hỏi nhu cầu thuê nhà, ngân sách, giới thiệu một căn hộ và trả lời câu hỏi."
}
];
