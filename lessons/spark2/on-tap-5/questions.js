/* Ôn tập Chủ đề 5 – Giao tiếp kĩ thuật số. Câu hỏi lấy nguyên từ tmp/SparkLV2_CD5-6.docx
   Loại câu: choice (1 đáp án), multi (nhiều đáp án), match (ghép nối), rows (chọn cho từng dòng).
   clue = gợi ý khi dùng 💡, why = giải thích hiện sau khi trả lời. */
window.TOTAL_SCORE = 1000;
window.PASS_SCORE = 900;
window.TOTAL_HINTS = 3;

window.GAME = {
  id: 'spark2-on-tap-5', finalIcon: '🗼', finalPlace: 'Tháp Phát Sóng',
  winSay: 'Em làm được rồi! Tháp Phát Sóng đã sáng đèn trở lại!',
  winTitle: 'Tháp Phát Sóng đã sáng đèn!', failTitle: 'Tháp Phát Sóng còn chập chờn'
};

window.STAGES = [
  { id: 1, icon: "📮", name: "Bưu Điện Email", lesson: "Bài 25-27 · Email và tập tin đính kèm", color: "#1c7ed6",
    story: "Thành Phố Kết Nối bỗng mất sóng! Con quái vật Nhiễu Sóng 👾 đã bẻ gãy Tháp Phát Sóng Em hãy đi qua 5 trạm để sửa lại tháp. Trạm đầu tiên là Bưu Điện Email, nơi thư từ đang bị gửi nhầm lung tung.",
    goal: "Hiểu tập tin đính kèm Email và khi nào nên dùng Email." },
  { id: 2, icon: "📡", name: "Trạm Chọn Kênh", lesson: "Bài 25-27 · Chọn cách giao tiếp phù hợp", color: "#f76707",
    story: "Ở Trạm Chọn Kênh, Nhiễu Sóng đã trộn lẫn các kênh: tin nhắn, Email, gọi Video… Hãy giúp người dân chọn đúng cách giao tiếp cho từng tình huống.",
    goal: "Phân biệt Email, tin nhắn, trò chuyện Video, hội thảo truyền hình." },
  { id: 3, icon: "💞", name: "Vườn Đồng Cảm", lesson: "Bài 25-27 · Giao tiếp tốt: đồng cảm và tôn trọng", color: "#2f9e44",
    story: "Vườn Đồng Cảm đang héo úa vì những lời nói vô tâm trên mạng. Mỗi câu trả lời đúng của em là một giọt nước tưới cho khu vườn.",
    goal: "Quy tắc ứng xử kĩ thuật số, đồng cảm, tôn trọng." },
  { id: 4, icon: "🏟️", name: "Diễn Đàn Trực Tuyến", lesson: "Bài 25-27 · Nghi thức trực tuyến", color: "#1098ad",
    story: "Trên Diễn Đàn Trực Tuyến, Nhiễu Sóng đã tung ra những bình luận khiếm nhã và chữ IN HOA ầm ĩ. Hãy chỉ ra đâu là cách cư xử phù hợp, đâu là không.",
    goal: "Nghi thức trực tuyến phù hợp và không phù hợp." },
  { id: 5, icon: "🛡️", name: "Trạm Bình Tĩnh", lesson: "Bài 25-27 · Ứng xử khi gặp tình huống trên mạng", color: "#e64980",
    story: "Trạm cuối cùng! Nhiễu Sóng thử thách em bằng những tình huống khó trên mạng. Hãy bình tĩnh và chọn cách ứng xử đúng.",
    goal: "Xã giao trực tuyến, chia sẻ thông tin an toàn, xử lý tin tức gây khó chịu và bình luận đe dọa." }
];

window.QUESTIONS = [
  /* ===== Trạm 1 – Email ===== */
  { stage: 1, type: "choice",
    q: "Em hãy cho biết, tập tin đính kèm Email là gì?",
    opts: ["Một biểu tượng trong Email.", "Một đường liên kết trong Email.", "Một cách để định dạng Email.", "Một tập tin được gửi kèm trong Email."],
    a: 3, clue: "“Đính kèm” nghĩa là gửi thêm theo cùng.",
    why: "Tập tin đính kèm là tập tin (ảnh, tài liệu, Video…) được gửi kèm theo Email. Biểu tượng, đường liên kết hay định dạng đều không phải là tập tin." },
  { stage: 1, type: "multi", pick: 2,
    q: "Em hãy cho biết, tùy chọn nào sau đây là đúng khi nói về tập tin đính kèm Email? (Chọn 2)",
    opts: ["Em chỉ có thể đính kèm một tập tin cho mỗi Email.", "Người nhận Email có thể tải xuống tập tin đính kèm.", "Không có giới hạn về kích thước của các tập tin đính kèm.", "Các tập tin như hình ảnh, Video và tài liệu có thể được đính kèm."],
    a: [1, 3], clue: "Câu có chữ “chỉ” và “không có giới hạn” thường là sai.",
    why: "Người nhận có thể tải tập tin đính kèm về máy, và em có thể đính kèm hình ảnh, Video, tài liệu. Một Email được đính kèm nhiều tập tin, nhưng dung lượng tập tin thì có giới hạn." },
  { stage: 1, type: "choice",
    q: "Em sắp đi một chuyến tham quan ngoại khóa và giáo viên của em cần gửi giấy xin phép cho cả lớp. Theo em, giáo viên nên sử dụng phương thức giao tiếp nào?",
    opts: ["Gọi điện thoại", "Đăng lên mạng xã hội", "Email", "Gọi Video"],
    a: 2, clue: "Cần gửi một giấy tờ đến nhiều người cùng lúc.",
    why: "Email gửi được cùng lúc cho nhiều người và đính kèm được giấy xin phép. Gọi điện hay gọi Video phải gọi từng người; đăng mạng xã hội thì không riêng tư." },
  { stage: 1, type: "choice",
    q: "Em hãy cho biết, tùy chọn nào sau đây là ví dụ về nghi thức thích hợp trong một Email?",
    opts: ["Viết các câu một cách rời rạc.", "Viết toàn bộ nội dung Email trong dòng chủ đề.", "Chỉ gửi một dòng văn bản trong mỗi Email.", "Hãy lịch sự và dành thời gian để viết đúng chính tả."],
    a: 3, clue: "Một Email đẹp là Email lịch sự và không có lỗi.",
    why: "Email thích hợp cần lời lẽ lịch sự và đúng chính tả. Dòng chủ đề chỉ ghi ngắn gọn nội dung chính, còn nội dung viết ở phần thân thư thành câu rõ ràng." },

  /* ===== Trạm 2 – Chọn cách giao tiếp ===== */
  { stage: 2, type: "choice",
    q: "Em hãy cho biết, khi nào sử dụng trò chuyện Video là KHÔNG phù hợp?",
    opts: ["Nói chuyện với cha mẹ khi họ đi công tác.", "Làm việc trên một dự án nhóm với các bạn cùng lớp.", "Nói chuyện với một thành viên gia đình ở một quốc gia khác.", "Hỏi giáo viên của em về một bài tập lúc 2 giờ sáng."],
    a: 3, clue: "Hãy để ý đến thời gian trong các lựa chọn.",
    why: "2 giờ sáng là lúc mọi người đang ngủ, gọi Video cho giáo viên lúc đó là không phù hợp. Các tình huống còn lại đều là lúc gọi Video rất có ích." },
  { stage: 2, type: "match", cols: ["Tình huống", "Phương thức"],
    q: "Em hãy ghép nối phương thức giao tiếp ở bên phải sang tình huống sử dụng tương ứng ở bên trái.",
    pairs: [
      ["Dùng cho những tin nhắn có nội dung dài và không cần phản hồi ngay.", "Email"],
      ["Dùng cho những tin nhắn ngắn, không trang trọng và cần phản hồi nhanh ngay cả khi người đó đang ở nhà.", "Tin nhắn"],
      ["Dùng để giao tiếp và tương tác qua lại tức thì.", "Hội thảo truyền hình"]
    ],
    clue: "Email: dài, không gấp. Tin nhắn: ngắn, nhanh.",
    why: "Email hợp với nội dung dài, không cần trả lời ngay. Tin nhắn hợp với lời ngắn, thân mật, cần trả lời nhanh. Hội thảo truyền hình cho phép nhìn thấy và trao đổi qua lại ngay lập tức." },
  { stage: 2, type: "match", cols: ["Ví dụ", "Loại giao tiếp"],
    q: "Em hãy ghép nối từng loại giao tiếp ở bên phải với ví dụ phù hợp ở bên trái.",
    pairs: [
      ["Dùng điện thoại di động để cho ai đó biết là em sẽ đến muộn so với giờ đã hẹn.", "Tin nhắn văn bản"],
      ["Giao tiếp trực diện với những người dùng Internet khác thông qua việc sử dụng Webcam.", "Trò chuyện bằng Video"],
      ["Trò chuyện (Chat) với bạn bè khi đang chơi điện tử.", "Nhắn tin trong ứng dụng"],
      ["Gửi bài tập đã hoàn thành với nhiều tài liệu đính kèm cho giáo viên.", "Email"]
    ],
    clue: "Webcam → Video; nhiều tài liệu đính kèm → Email.",
    why: "Báo đến muộn: tin nhắn văn bản trên điện thoại. Dùng Webcam: trò chuyện Video. Chat khi chơi điện tử: nhắn tin ngay trong ứng dụng trò chơi. Gửi bài kèm nhiều tài liệu: Email." },

  /* ===== Trạm 3 – Đồng cảm, tôn trọng ===== */
  { stage: 3, type: "choice",
    q: "Trong các tùy chọn sau, tùy chọn nào là quy tắc ứng xử kĩ thuật số (Digital Etiquette)?",
    opts: ["Dùng các nguồn giả trên mạng.", "Đưa sự hài hước và châm biếm vào tin nhắn.", "Đăng các thông điệp có tính phỉ báng trên mạng.", "Duy trì tính tích cực trong tin nhắn và bài đăng của em."],
    a: 3, clue: "Quy tắc ứng xử giúp mọi người thấy dễ chịu khi trò chuyện.",
    why: "Quy tắc ứng xử kĩ thuật số là cư xử đúng đắn trên mạng, ví dụ giữ thái độ tích cực. Nguồn giả, lời châm biếm hay phỉ báng đều làm tổn thương và gây hiểu lầm." },
  { stage: 3, type: "choice",
    q: "Em hãy cho biết, tại sao phải cẩn thận với những gì được đăng trên Internet?",
    opts: ["Tất cả người dùng trên Internet thực hành nghi thức phù hợp.", "Tất cả những gì được đăng trên Internet đều được mọi người tha thứ.", "Khi đăng một điều gì đó trên Internet, thì sẽ không thể xóa hoàn toàn khỏi Internet.", "Không cần phải cẩn thận với những gì được đăng trên Internet."],
    a: 2, clue: "Hãy nghĩ: người khác có thể chụp màn hình hoặc chia sẻ lại bài đăng.",
    why: "Thứ gì đã đăng lên Internet có thể bị lưu lại, chụp màn hình, chia sẻ tiếp nên không thể xóa hoàn toàn. Vì vậy em phải suy nghĩ kỹ trước khi đăng." },
  { stage: 3, type: "choice",
    q: "Điều nào KHÔNG phải là một phần của thực hành giao tiếp tốt?",
    opts: ["Đồng cảm (Empathy)", "Căn chỉnh (Alignment)", "Sự tôn trọng (Respect)", "Phép lịch sự (Etiquette)"],
    a: 1, clue: "Một đáp án là thuật ngữ trình bày văn bản, không phải cách cư xử.",
    why: "Căn chỉnh (Alignment) là cách sắp xếp chữ trên trang, không liên quan đến giao tiếp. Đồng cảm, tôn trọng và lịch sự đều là phần của giao tiếp tốt." },
  { stage: 3, type: "rows",
    q: "Em hãy chọn Đúng hoặc Sai với mỗi phát biểu về việc giao tiếp kĩ thuật số.",
    choices: ["Đúng", "Sai"],
    rows: [
      ["Đồng cảm là khả năng thấu hiểu và chia sẻ cảm xúc với người khác.", 0],
      ["Quy tắc ứng xử kĩ thuật số là quy tắc ứng xử đúng đắn trên Internet.", 0],
      ["Tôn trọng là khi em mong một việc gì đó xảy ra hai lần.", 1]
    ],
    clue: "Một câu định nghĩa “tôn trọng” nghe rất lạ.",
    why: "Đồng cảm là thấu hiểu, chia sẻ cảm xúc; quy tắc ứng xử kĩ thuật số là cư xử đúng đắn trên Internet. Tôn trọng là đối xử tử tế, coi trọng người khác, không phải “mong một việc xảy ra hai lần”." },
  { stage: 3, type: "rows",
    q: "Với mỗi câu phát biểu về hoạt động giao tiếp trên môi trường số, em hãy chọn Đúng hoặc Sai.",
    choices: ["Đúng", "Sai"],
    rows: [
      ["Phép xã giao trên môi trường số là bộ quy tắc giúp định hướng cách mọi người tương tác xã hội trên mạng.", 0],
      ["Vì em đang không giao tiếp mặt đối mặt nên tôn trọng là điều không cần thiết.", 1],
      ["Đồng cảm là khả năng thấu hiểu rằng phía sau thiết bị bên kia là một con người thật và có cảm xúc.", 0]
    ],
    clue: "Trên mạng hay ngoài đời, người bên kia vẫn là người thật.",
    why: "Dù không gặp mặt, người bên kia màn hình vẫn có cảm xúc, nên tôn trọng luôn cần thiết. Hai câu còn lại đúng: phép xã giao số định hướng cách tương tác trên mạng, đồng cảm là hiểu rằng phía sau thiết bị là một con người thật." },
  { stage: 3, type: "choice",
    q: "Em hãy cho biết, tùy chọn nào là cách giao tiếp thích hợp trên môi trường kĩ thuật số?",
    opts: ["Dùng toàn chữ IN HOA để trả lời tin nhắn.", "Chia sẻ địa chỉ của em trên mạng xã hội.", "Trả lời Email của giáo viên và gọi thầy/cô bằng tên trêu chọc theo kiểu ác ý.", "Dùng lời lẽ quan tâm, hòa nhã trên ứng dụng nhắn tin."],
    a: 3, clue: "Chọn cách nói khiến người nhận thấy dễ chịu và an toàn.",
    why: "Lời lẽ quan tâm, hòa nhã là cách giao tiếp thích hợp. Chữ IN HOA giống như đang hét, chia sẻ địa chỉ là nguy hiểm, còn gọi tên trêu chọc là thiếu tôn trọng." },

  /* ===== Trạm 4 – Nghi thức trực tuyến ===== */
  { stage: 4, type: "rows",
    q: "Em là thành viên của một diễn đàn trực tuyến chuyên thảo luận về môn bóng chày. Có một người đăng lên bình luận sau: \"Tôi hiện sống ở New Jersey, nhưng từng sống ở Florida được hơn 40 năm. Florida Pythons sẽ luôn là đội tôi yêu!\". Em quyết định trả lời bình luận này.\nỞ mỗi câu trả lời, hãy chọn Thích hợp hoặc chọn Không thích hợp.",
    choices: ["Thích hợp", "Không thích hợp"],
    rows: [
      ["Có phải chú đã quá già để còn mê bóng chày không nhỉ? Bóng chày là môn cho người trẻ mà, thật đấy.", 1],
      ["Cháu có thể hiểu được sao chú lại thích đội Pythons. Nếu sống ở Florida, chắc cháu cũng sẽ rất yêu mến họ!", 0],
      ["Pythons là một đội kém cỏi, ông chú thích họ nên cũng cùng một giuộc, thế nhé!", 1]
    ],
    clue: "Câu trả lời thích hợp thể hiện sự đồng cảm, không chê bai.",
    why: "Câu thứ hai thể hiện sự đồng cảm và tôn trọng nên thích hợp. Chê người khác già hay chê đội bóng họ yêu kèm lời xúc phạm đều là không thích hợp." },
  { stage: 4, type: "rows",
    q: "Em hãy hoàn thành các câu dưới đây bằng cách lựa chọn đúng tùy chọn từ mỗi danh sách thả xuống.",
    choices: ["Tích cực", "Tiêu cực"],
    rows: [
      ["Đối xử với người khác theo cách em muốn được đối xử là một ví dụ về cách giao tiếp ____.", 0],
      ["Tôn trọng quyền riêng tư của người khác là một ví dụ về cách giao tiếp ____.", 0],
      ["Dùng lời lẽ thô lỗ hoặc không thích hợp là một ví dụ về cách giao tiếp ____.", 1]
    ],
    clue: "Việc khiến người khác buồn lòng là tiêu cực.",
    why: "Đối xử với người khác như cách mình muốn được đối xử và tôn trọng quyền riêng tư là giao tiếp tích cực. Lời lẽ thô lỗ, không thích hợp là giao tiếp tiêu cực." },
  { stage: 4, type: "choice",
    q: "Tùy chọn nào là nghi thức trực tuyến KHÔNG phù hợp?",
    opts: ["Hãy đối xử với người khác theo cách bạn muốn được đối xử.", "Giải quyết vấn đề mâu thuẫn trên trực tuyến ngoài thực tế (theo hướng tích cực).", "Chỉ nói trực tuyến những gì bạn sẽ nói trực tiếp.", "Giao tiếp về những người khác mà không có sự cho phép của họ."],
    a: 3, clue: "Đọc kỹ chữ KHÔNG: tìm việc làm sai.",
    why: "Nói về người khác khi chưa được họ cho phép là xâm phạm quyền riêng tư, nên không phù hợp. Ba lựa chọn còn lại đều là nghi thức trực tuyến tốt." },
  { stage: 4, type: "multi", pick: 2,
    q: "Em hãy cho biết, tùy chọn nào sau đây là ví dụ về nghi thức trực tuyến phù hợp? (Chọn 2)",
    opts: ["Tôn trọng người khác.", "Nếu em không đồng ý với bài đăng của ai đó, hãy trả lời rằng: Họ thật ngu ngốc và không nên tham gia thảo luận.", "Sử dụng dấu câu và định dạng thích hợp.", "Chỉ đăng biểu tượng cảm xúc thay vì lời nói.", "Đăng bình luận châm biếm để người khác biết em hài hước."],
    a: [0, 2], clue: "Một đáp án về thái độ, một đáp án về cách viết.",
    why: "Tôn trọng người khác và viết đúng dấu câu, định dạng giúp người đọc hiểu và thấy dễ chịu. Chê người khác ngu ngốc, chỉ đăng biểu tượng cảm xúc hay châm biếm dễ gây hiểu lầm và tổn thương." },
  { stage: 4, type: "choice",
    q: "Tùy chọn nào dưới đây là nghi thức trực tuyến KHÔNG phù hợp?",
    opts: ["Hãy đối xử với người khác theo cách em muốn được đối xử.", "Tôn trọng sự riêng tư của người khác.", "Viết Email sử dụng tất cả các chữ IN HOA.", "Giải quyết vấn đề mâu thuẫn trên trực tuyến ngoài thực tế (theo hướng tích cực)."],
    a: 2, clue: "Trên mạng, viết chữ IN HOA giống như đang hét lên.",
    why: "Viết toàn chữ IN HOA bị xem như đang la hét, gây khó chịu cho người đọc. Ba lựa chọn còn lại là nghi thức phù hợp." },
  { stage: 4, type: "multi", pick: 2,
    q: "Em hãy cho biết, hành vi nào sau đây là ví dụ về nghi thức trực tuyến kém? (Chọn 2)",
    opts: ["Tạo một hồ sơ chuyên nghiệp trên LinkedIn và một hồ sơ xã hội trên Facebook.", "Quảng bá sản phẩm mà em bán trong một nhóm Facebook không liên quan.", "Gửi Email với toàn bộ nội dung được viết bằng chữ IN HOA.", "Tạo nhiều tài khoản Email.", "Đăng Video chú mèo của em đang đuổi theo một chú cún trên Youtube."],
    a: [1, 2], clue: "Tìm hành vi làm phiền người khác.",
    why: "Quảng cáo trong nhóm không liên quan là làm phiền (Spam), còn viết toàn chữ IN HOA giống như la hét. Có nhiều tài khoản, nhiều hồ sơ hay đăng Video thú cưng không làm phiền ai." },

  /* ===== Trạm 5 – Ứng xử khi gặp tình huống ===== */
  { stage: 5, type: "rows",
    q: "Với mỗi câu phát biểu về ứng xử thích hợp khi tham gia trực tuyến, em hãy chọn Đúng hoặc Sai.",
    choices: ["Đúng", "Sai"],
    rows: [
      ["Rất dễ nhận ra và hiểu được cảm xúc qua tin nhắn kĩ thuật số.", 1],
      ["Viết toàn chữ IN HOA khi nhắn tin chỉ ra rằng người đó có cách giao tiếp đúng đắn và thái độ hào hứng.", 1],
      ["Nhắn tin ngắn gọn và rõ ràng giúp người nhận hiểu được ý định của em.", 0]
    ],
    clue: "Qua tin nhắn, em không thấy được nét mặt và giọng nói.",
    why: "Tin nhắn không có nét mặt, giọng nói nên rất khó đoán cảm xúc; chữ IN HOA bị hiểu là la hét. Nhắn ngắn gọn, rõ ràng giúp người nhận hiểu đúng ý em." },
  { stage: 5, type: "match", cols: ["Ví dụ", "Hướng dẫn"],
    q: "Em hãy ghép nối các hướng dẫn thực hành phép xã giao trực tuyến ở bên phải với từng ví dụ tương ứng ở bên trái.",
    pairs: [
      ["Một bạn cùng lớp đăng ảnh về em mà chưa hỏi ý kiến.", "Tôn trọng quyền riêng tư của người khác."],
      ["Gửi tin nhắn trực tiếp cho giáo viên vào nửa đêm ngày cuối tuần.", "Gửi tin nhắn vào thời gian thích hợp."],
      ["KÍNH GỬI THẦY/CÔ", "Tránh ghi toàn chữ IN HOA."],
      ["Hai người bạn trò chuyện về một bạn cùng lớp trong phần nhắn tin trực tiếp.", "Không trao đổi thông tin về người khác mà chưa hỏi ý kiến của họ."]
    ],
    clue: "Nửa đêm → thời gian; chữ to → IN HOA.",
    why: "Đăng ảnh người khác khi chưa hỏi: cần tôn trọng quyền riêng tư. Nhắn lúc nửa đêm: cần gửi vào thời gian thích hợp. “KÍNH GỬI THẦY/CÔ” viết hoa toàn bộ: tránh chữ IN HOA. Bàn tán về bạn khác: không trao đổi thông tin về người khác khi chưa hỏi ý kiến." },
  { stage: 5, type: "choice",
    q: "Em nên phản hồi như thế nào cho phù hợp với một bài đăng trên diễn đàn mạng hỏi về những sở thích cá nhân của mọi người?",
    opts: ["Tôi thích chơi bóng chày với bạn bè sau giờ học. Có thể tôi sẽ tham gia đội tuyển khu vực địa phương mùa tới.", "TÔI THÍCH CHƠI ĐIỆN TỬ VỚI BẠN MINH! CHÚNG TÔI CHƠI KHI LÀM XONG BÀI TẬP!", "Sưu tập đồng xu là sở thích của tôi. John Doe sưu tập tem, anh ta sống trên con phố lớn trong khu. Bạn có muốn tôi kể ra những đồng xu đáng giá mà John có không?", "Tôi sưu tập tem. Hãy cho tôi biết bạn sống ở đâu, tôi sẽ đến tận nhà và cho bạn xem bộ sưu tập tem của tôi."],
    a: 0, clue: "Chỉ nói về bản thân, không viết IN HOA, không lộ thông tin của ai.",
    why: "Câu đầu chia sẻ sở thích của chính mình một cách lịch sự. Các câu khác viết IN HOA, tiết lộ thông tin của người khác, hoặc hỏi địa chỉ nhà – rất không an toàn." },
  { stage: 5, type: "choice",
    q: "Em đọc một số tin tức trực tuyến làm em khó chịu. Em nên làm gì tiếp theo?",
    opts: ["Viết một Email tức giận cho tác giả.", "Tạm ngừng, hít thở và suy nghĩ trước khi em hành động.", "Ngừng đọc tin tức trực tuyến.", "Nói với mọi người bạn biết rằng tin tức là giả mạo."],
    a: 1, clue: "Khi bực bội, việc đầu tiên là bình tĩnh lại.",
    why: "Khi khó chịu, hãy dừng lại, hít thở và suy nghĩ trước khi làm gì. Viết thư tức giận hay vội nói tin là giả đều có thể làm mọi việc tệ hơn." },
  { stage: 5, type: "choice",
    q: "Em kiểm tra tài khoản mạng xã hội của mình và thấy một vài bình luận gây tổn thương, mang tính đe dọa. Em hãy cho biết, em nên làm gì trong tình huống này?",
    opts: ["Bỏ qua và tin mọi việc sẽ trôi qua.", "Xóa bình luận đó để không ai nhìn thấy.", "Đáp trả lại các bình luận ác ý đó.", "Nhờ ai đó giúp đỡ."],
    a: 3, clue: "Em không phải tự giải quyết một mình.",
    why: "Bình luận đe dọa là chuyện nghiêm trọng: hãy nhờ người lớn tin cậy (cha mẹ, thầy cô) giúp đỡ. Bỏ qua hoặc xóa đi làm mất bằng chứng, còn đáp trả chỉ khiến tình hình xấu hơn." }
];
