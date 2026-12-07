/* Ôn tập Chủ đề 4 – Công dân số. Câu hỏi lấy nguyên từ tmp/SparkLV2_CD4.docx
   Loại câu: choice (1 đáp án), multi (nhiều đáp án), rows (chọn cho từng dòng).
   clue = gợi ý khi dùng 💡, why = giải thích hiện sau khi trả lời. */
window.TOTAL_SCORE = 1000;
window.PASS_SCORE = 900;
window.TOTAL_HINTS = 3;

window.GAME = {
  id: 'spark2-on-tap-4', finalIcon: '🪪', finalPlace: 'Hộ Chiếu Công Dân Số',
  winSay: 'Chúc mừng em! Em đã được cấp Hộ Chiếu Công Dân Số!',
  winTitle: 'Em đã nhận Hộ Chiếu Công Dân Số!', failTitle: 'Hộ Chiếu Công Dân Số chưa được cấp'
};

window.STAGES = [
  { id: 1, icon: "🛡️", name: "Cổng An Ninh", lesson: "Bài 22 · Quyền công dân kĩ thuật số", color: "#1c7ed6",
    story: "Em đến Thành Phố Số để thi lấy Hộ Chiếu Công Dân Số. Trạm đầu tiên là Cổng An Ninh, nơi bảo vệ máy tính của cả thành phố khỏi kẻ xâm nhập. Hãy cho thấy em hiểu Hack là gì!",
    goal: "Hiểu Hack là gì và nhận ra hành vi Hack." },
  { id: 2, icon: "☂️", name: "Trạm Lá Chắn", lesson: "Bài 23 · Bắt nạt trực tuyến", color: "#f76707",
    story: "Ở Trạm Lá Chắn, mọi người học cách nhận ra và chống lại bắt nạt trực tuyến (Cyberbullying). Em hãy giúp những bạn đang bị bắt nạt nhé.",
    goal: "Nhận ra Cyberbullying, biết cách phản ứng và lên tiếng bênh vực." },
  { id: 3, icon: "🏛️", name: "Quảng Trường Văn Minh", lesson: "Bài 23 · Ứng xử trực tuyến", color: "#2f9e44",
    story: "Quảng Trường Văn Minh là nơi người dân Thành Phố Số gặp gỡ và trò chuyện. Hãy chọn những cách ứng xử đúng mực của một công dân số tốt.",
    goal: "Dịch vụ dựa trên Internet, ứng xử đúng mực, tôn trọng bản quyền." },
  { id: 4, icon: "👣", name: "Bãi Cát Dấu Chân", lesson: "Bài 24 · Dấu chân kĩ thuật số", color: "#1098ad",
    story: "Trên Bãi Cát Dấu Chân, mỗi việc em làm trên mạng đều để lại một dấu chân không bao giờ bị sóng xóa đi. Hãy tìm xem đâu là dấu chân kĩ thuật số.",
    goal: "Nhận ra thông tin thuộc dấu chân kĩ thuật số và hiểu nó tồn tại lâu dài." },
  { id: 5, icon: "🏫", name: "Ngôi Trường Số", lesson: "Bài 24 · Bảo vệ bản thân và dùng công nghệ đúng cách", color: "#e64980",
    story: "Trạm cuối là Ngôi Trường Số. Em hãy chứng tỏ mình biết bảo vệ danh tính, duyệt Web an toàn và dùng công nghệ đúng cách ở trường!",
    goal: "Bảo vệ danh tính trực tuyến, duyệt Web an toàn, dữ liệu được chia sẻ, dùng công nghệ ở trường." }
];

window.QUESTIONS = [
  /* ===== Trạm 1 – Bài 22 ===== */
  { stage: 1, type: "choice",
    q: "Em hãy cho biết, Hack là gì?",
    opts: ["Xâm nhập vào một hệ thống máy tính.", "Tải một ứng dụng đáng tin.", "Dùng máy tính công cộng, như ở thư viện.", "Chơi Game trực tuyến với những người khác."],
    a: 0, clue: "Hack là việc vào nơi mình không được phép vào.",
    why: "Hack là xâm nhập vào hệ thống máy tính khi không được phép. Tải ứng dụng đáng tin, dùng máy tính công cộng hay chơi Game trực tuyến đều là việc bình thường." },
  { stage: 1, type: "multi", pick: 2,
    q: "Trong các tùy chọn sau, tùy chọn nào là ví dụ về hành vi Hack? (Chọn 2)",
    opts: ["Dùng Email gửi đi một loại Virus máy tính có khả năng làm hại máy tính của người khác.", "Dùng tài khoản chung để đăng nhập.", "Hỏi xin mật khẩu của người khác.", "Dùng một chương trình để truy cập vào máy tính của người khác mà chưa được cho phép."],
    a: [0, 3], clue: "Tìm hành vi làm hại hoặc xâm nhập máy tính của người khác.",
    why: "Gửi Virus làm hại máy tính người khác và dùng chương trình truy cập máy tính người khác khi chưa được phép đều là Hack. Dùng tài khoản chung hay hỏi xin mật khẩu không phải là xâm nhập hệ thống." },
  { stage: 1, type: "rows",
    q: "Với mỗi câu phát biểu về hành vi Hack, em hãy chọn Đúng hoặc Sai.",
    choices: ["Đúng", "Sai"],
    rows: [
      ["Xâm nhập vào một hệ thống máy tính được coi là hành vi Hack.", 0],
      ["Lập trình để tạo ra một ứng dụng có thể tự động gửi tin nhắn cho bạn bè được coi là hành vi Hack.", 1],
      ["Tải trò chơi về máy tính của em được coi là hành vi Hack.", 1]
    ],
    clue: "Chỉ việc xâm nhập trái phép mới là Hack.",
    why: "Hack là xâm nhập vào hệ thống máy tính. Tự lập trình một ứng dụng nhắn tin hay tải trò chơi về máy của mình thì không phải là Hack." },

  /* ===== Trạm 2 – Bài 23: Bắt nạt trực tuyến ===== */
  { stage: 2, type: "choice",
    q: "Tùy chọn nào dưới đây là một ví dụ về Cyberbullying?",
    opts: ["Gửi tin nhắn gây tổn thương cho ai đó trực tuyến.", "Lan truyền tin đồn về ai đó trong giờ học.", "Nói những điều gây tổn thương về ai đó trong bữa ăn trưa.", "Để lại những ghi chú gây tổn thương trên bàn của ai đó ở trường."],
    a: 0, clue: "“Cyber” nghĩa là trên mạng.",
    why: "Cyberbullying là bắt nạt trên mạng, như gửi tin nhắn gây tổn thương trực tuyến. Các lựa chọn còn lại cũng là bắt nạt nhưng xảy ra ngoài đời, không phải trên mạng." },
  { stage: 2, type: "choice",
    q: "Tùy chọn nào dưới đây KHÔNG phải là một ví dụ về Cyberbullying?",
    opts: ["Quay Video của mọi người mà họ không biết và đăng nó lên mạng.", "Nói những điều gây tổn thương về ai đó trong bữa ăn trưa.", "Lan truyền tin đồn về ai đó trên phương tiện truyền thông xã hội.", "Gửi tin nhắn Email gây tổn thương cho ai đó."],
    a: 1, clue: "Tìm hành vi KHÔNG diễn ra trên mạng.",
    why: "Nói điều gây tổn thương trong bữa ăn trưa là bắt nạt trực tiếp, không phải trên mạng. Đăng Video lén quay, tung tin đồn trên mạng xã hội hay gửi Email gây tổn thương đều là Cyberbullying." },
  { stage: 2, type: "rows",
    q: "Với mỗi câu phát biểu sau đây, em hãy chọn Đúng nếu là hành vi bắt nạt trực tuyến và chọn Sai nếu không phải.",
    choices: ["Đúng", "Sai"],
    rows: [
      ["Hành vi cố ý gây bẽ mặt người khác bằng cách chia sẻ thông tin riêng tư.", 0],
      ["Đây là hành vi trái luật và bị cơ quan hành pháp xử lý nghiêm trọng.", 0],
      ["Hành vi gửi, đăng hoặc chia sẻ nội dung ác ý.", 0]
    ],
    clue: "Cả ba câu đều mô tả đúng về bắt nạt trực tuyến.",
    why: "Bắt nạt trực tuyến là cố ý làm người khác bẽ mặt bằng thông tin riêng tư, hoặc gửi, đăng, chia sẻ nội dung ác ý. Đây là hành vi trái luật và có thể bị xử lý nghiêm." },
  { stage: 2, type: "choice",
    q: "Phản ứng thích hợp nếu em bị bắt nạt trên mạng (Cyberbullying) là gì?",
    opts: ["Bỏ qua nó và không làm gì cả.", "Làm gì đó để trả thù.", "Ngừng sử dụng máy tính.", "Dừng lại, tạm dừng, nói chuyện với người lớn."],
    a: 3, clue: "Em không phải tự giải quyết một mình.",
    why: "Khi bị bắt nạt trên mạng, hãy dừng lại, bình tĩnh và nói chuyện với người lớn tin cậy. Im lặng không giải quyết được gì, còn trả thù chỉ làm mọi việc tệ hơn." },
  { stage: 2, type: "choice",
    q: "Khi tham gia trực tuyến, có người gửi cho em tin nhắn khiếm nhã. Em nên phản ứng như thế nào cho phù hợp?",
    opts: ["Trả lời lại và yêu cầu người kia dừng hành vi của họ.", "Trả lời theo cách công khai.", "Dừng lại và nói chuyện này cho người lớn.", "Phớt lờ tin nhắn và không nói cho ai biết."],
    a: 2, clue: "Đừng đáp trả, cũng đừng giữ im lặng một mình.",
    why: "Hãy dừng lại và kể cho người lớn biết để được giúp đỡ. Trả lời lại có thể khiến người kia làm tiếp, còn giấu một mình thì em không được bảo vệ." },
  { stage: 2, type: "rows",
    q: "Em là một người dám lên tiếng bênh vực khi gặp hành vi bắt nạt trực tuyến (Cyberbullying), em sẽ phản ứng như thế nào?\nVới mỗi câu phát biểu về việc lên tiếng bênh vực, em hãy chọn Đúng hoặc Sai.",
    choices: ["Đúng", "Sai"],
    rows: [
      ["Liên hệ và hỏi thăm người đang bị bắt nạt. Hỏi xem em có thể làm gì để giúp đỡ.", 0],
      ["Trả đũa người có hành vi bắt nạt.", 1],
      ["Dừng lại và nói chuyện này cho người lớn.", 0]
    ],
    clue: "Người bênh vực giúp đỡ nạn nhân, không đi trả đũa.",
    why: "Lên tiếng bênh vực là hỏi thăm, giúp đỡ người bị bắt nạt và báo cho người lớn. Trả đũa là một hành vi bắt nạt khác, không phải bênh vực." },

  /* ===== Trạm 3 – Bài 23: Ứng xử trực tuyến ===== */
  { stage: 3, type: "choice",
    q: "Em hãy cho biết, tùy chọn nào sau đây là dịch vụ dựa trên Internet?",
    opts: ["Microsoft", "Thư điện tử (Email)", "Chia đôi màn hình chơi Game (Split-Screen Gaming)", "Bách khoa toàn thư (Encyclopedia)"],
    a: 1, clue: "Dịch vụ này cần Internet để gửi và nhận.",
    why: "Thư điện tử (Email) cần Internet để gửi và nhận thư. Microsoft là tên một công ty; chia đôi màn hình chơi Game và bách khoa toàn thư không cần Internet." },
  { stage: 3, type: "choice",
    q: "Trong các tùy chọn sau, tùy chọn nào là ứng xử phù hợp trên môi trường kĩ thuật số?",
    opts: ["Dùng các nguồn giả trên mạng.", "Đưa sự hài hước và châm biếm vào tin nhắn.", "Đăng các thông điệp có tính phỉ báng trên mạng.", "Duy trì tính tích cực trong tin nhắn và bài đăng của em."],
    a: 3, clue: "Chọn cách cư xử khiến mọi người thấy dễ chịu.",
    why: "Giữ thái độ tích cực trong tin nhắn và bài đăng là ứng xử phù hợp. Nguồn giả, lời châm biếm hay phỉ báng đều gây hiểu lầm và làm tổn thương người khác." },
  { stage: 3, type: "rows",
    q: "Với mỗi ví dụ, em hãy chọn Có nếu là ví dụ về kĩ năng ứng xử đúng mực hoặc chọn Không nếu không phải.",
    choices: ["Có", "Không"],
    rows: [
      ["Một người bạn rất biết lắng nghe và cố gắng thấu hiểu cảm xúc của người khác.", 0],
      ["Một thầy/cô không trả lời Email sau vài tháng.", 1],
      ["Một học sinh cư xử tốt bụng với mọi người khi ở trước mặt, nhưng nói những điều sai sự thật và làm người khác tổn thương trên mạng.", 1]
    ],
    clue: "Ứng xử đúng mực phải giống nhau cả ngoài đời lẫn trên mạng.",
    why: "Biết lắng nghe và thấu hiểu là ứng xử đúng mực. Để Email nhiều tháng không trả lời là thiếu tôn trọng, còn tử tế trước mặt nhưng nói xấu trên mạng là không đúng mực." },
  { stage: 3, type: "choice",
    q: "Em đặt mua một Game mới nhưng khi nhận được thì phát hiện rằng đó là một bản sao chép trái phép, không phải Game chính hãng. Tùy chọn nào sau đây là cách phản ứng thích hợp của một công dân tốt trên môi trường kĩ thuật số?",
    opts: ["Chạy phần mềm chống Virus cho đĩa Game rồi mới cài đặt, vì có thể có Virus trong Game.", "Trước khi cài đặt, thiết lập tường lửa cho máy tính để chặn kết nối đến Internet.", "Yêu cầu hoàn tiền và thông báo cho cửa hàng rằng bản Game em nhận được không phải loại chính hãng.", "Loan tin trên mạng xã hội để mọi người biết nơi mua được bản sao giá rẻ của trò chơi đó."],
    a: 2, clue: "Công dân tốt không dùng bản sao chép trái phép.",
    why: "Bản sao trái phép vi phạm bản quyền, nên em không cài đặt mà yêu cầu hoàn tiền và báo cho cửa hàng. Loan tin chỗ bán bản sao giá rẻ là giúp hành vi sai lan rộng." },

  /* ===== Trạm 4 – Bài 24: Dấu chân kĩ thuật số ===== */
  { stage: 4, type: "choice",
    q: "Trong các tùy chọn sau, tùy chọn nào là một phần của dấu chân kĩ thuật số?",
    opts: ["Số đôi giày mà em sở hữu.", "Những điều em nói trong tin nhắn dạng chữ với bạn bè.", "Điểm số của em ở trường.", "Những lượt/nội dung tìm kiếm mà em thực hiện trên Internet."],
    a: 3, clue: "Dấu chân kĩ thuật số là dấu vết em để lại khi dùng Internet.",
    why: "Những lần em tìm kiếm trên Internet được ghi lại nên là một phần của dấu chân kĩ thuật số. Số đôi giày và điểm số ở trường không phải dấu vết trên Internet." },
  { stage: 4, type: "choice",
    q: "Thông tin nào là một phần của dấu chân kĩ thuật số (Digital Footprint) của em?",
    opts: ["Nhạc được lưu trên ổ cứng máy tính.", "Bài đăng trên mạng xã hội.", "Biên lai mua hàng tại một cửa hàng địa phương.", "Bưu thiếp và thư em gửi cho một người bạn qua thư."],
    a: 1, clue: "Tìm thứ được đưa lên mạng.",
    why: "Bài đăng trên mạng xã hội nằm trên Internet nên là dấu chân kĩ thuật số. Nhạc lưu trong máy, biên lai cửa hàng và thư giấy thì không ở trên mạng." },
  { stage: 4, type: "multi", pick: 2,
    q: "Em hãy cho biết, tùy chọn nào sau đây là những thông tin thuộc dấu chân kĩ thuật số? (Chọn 2)",
    opts: ["Cuộc gọi điện thoại mà em nhận được.", "Trang Web mà em truy cập.", "Email mà em gửi đi.", "Bài tập ở trường mà em nộp."],
    a: [1, 2], clue: "Hai đáp án đúng đều cần dùng Internet.",
    why: "Trang Web em truy cập và Email em gửi đi đều để lại dấu vết trên Internet. Cuộc gọi điện thoại và bài tập nộp ở trường thì không." },
  { stage: 4, type: "choice",
    q: "Điều gì KHÔNG phải là một phần của dấu chân kĩ thuật số (Footprint) của em?",
    opts: ["Nhạc được lưu trên ổ cứng máy tính.", "Bài đăng trên mạng xã hội.", "Mua hàng trực tuyến.", "Đăng ký nhận bản tin Email."],
    a: 0, clue: "Tìm thứ chỉ nằm trong máy, không đưa lên mạng.",
    why: "Nhạc lưu trên ổ cứng chỉ nằm trong máy tính, không để lại dấu vết trên Internet. Bài đăng, mua hàng trực tuyến và đăng ký bản tin Email đều là dấu chân kĩ thuật số." },
  { stage: 4, type: "rows",
    q: "Với mỗi câu phát biểu, em hãy chọn Đúng hoặc Sai.",
    choices: ["Đúng", "Sai"],
    rows: [
      ["Bình luận, hình ảnh và các thông tin khác mà em đăng trên mạng được gọi là dấu chân kĩ thuật số của em.", 0],
      ["Em có thể xóa vĩnh viễn những bình luận tiêu cực khỏi Internet bất cứ khi nào em muốn.", 1],
      ["Mỗi bài tập ở trường mà em hoàn thành đều là một phần của dấu chân kĩ thuật số.", 1]
    ],
    clue: "Đã đăng lên mạng thì rất khó xóa hẳn.",
    why: "Những gì em đăng lên mạng là dấu chân kĩ thuật số và không thể xóa vĩnh viễn, vì người khác có thể đã lưu hoặc chia sẻ. Bài tập làm ở trường không phải đều nằm trên Internet." },

  /* ===== Trạm 5 – Bài 24: Bảo vệ bản thân, dùng công nghệ đúng cách ===== */
  { stage: 5, type: "multi", pick: 2,
    q: "Em hãy cho biết, vì sao người dùng nên bảo vệ danh tính trực tuyến của họ? (Chọn 2)",
    opts: ["Internet có bộ nhớ lâu dài.", "Người dùng luôn nói thật khi trực tuyến.", "Người dùng không cần bảo vệ danh tính trực tuyến.", "Người dùng thường không sử dụng hình ảnh thật của họ."],
    a: [0, 3], clue: "Trên mạng, thông tin còn lại rất lâu và người khác chưa chắc là ai.",
    why: "Internet lưu thông tin rất lâu, và nhiều người trên mạng không dùng hình ảnh thật nên em khó biết họ là ai. Vì vậy cần bảo vệ danh tính; không phải ai trên mạng cũng nói thật." },
  { stage: 5, type: "multi", pick: 2,
    q: "Em hãy cho biết, tùy chọn nào là đúng khi nói đến duyệt Web trực tuyến an toàn? (Chọn 2)",
    opts: ["Em hoàn toàn an toàn miễn là em không tải xuống bất cứ thứ gì.", "Em phải xóa các tập tin Internet tạm thời.", "Các trình duyệt có tính năng bảo mật có thể an toàn hơn các trình duyệt khác.", "Chỉ cung cấp thông tin cá nhân cho các trang Web an toàn."],
    a: [2, 3], clue: "Câu có chữ “hoàn toàn” thường là sai.",
    why: "Trình duyệt có tính năng bảo mật giúp duyệt Web an toàn hơn, và em chỉ nên đưa thông tin cá nhân cho trang Web an toàn. Không tải gì xuống vẫn chưa chắc hoàn toàn an toàn." },
  { stage: 5, type: "rows",
    q: "Em hãy chọn Có nếu đó là dữ liệu an toàn mà em có thể chia sẻ trên mạng hoặc Không nếu không phải.",
    choices: ["Có", "Không"],
    rows: [
      ["Mật khẩu của em.", 1],
      ["Tên của em.", 0],
      ["Trường học của em.", 1],
      ["Ngày sinh của em.", 1]
    ],
    clue: "Chỉ có một thông tin an toàn để chia sẻ.",
    why: "Tên là thông tin có thể chia sẻ. Mật khẩu, trường học và ngày sinh giúp kẻ xấu tìm ra em hoặc lấy tài khoản của em, nên không được chia sẻ trên mạng." },
  { stage: 5, type: "multi", pick: 2,
    q: "Em hãy cho biết, tùy chọn nào là những hành vi sử dụng công nghệ kĩ thuật số ở trường học phù hợp? (Chọn 2)",
    opts: ["Học sinh nên mở loa ngoài khi xem Video, thay vì dùng tai nghe.", "Học sinh và giáo viên không nên dùng mạng xã hội trong lớp học.", "Học sinh nên chia sẻ mật khẩu cho nhau biết.", "Học sinh không nên đánh cắp hoặc làm hư hại tài sản của người khác."],
    a: [1, 3], clue: "Hai đáp án đúng đều bắt đầu bằng “không nên”.",
    why: "Không dùng mạng xã hội trong lớp và không đánh cắp, làm hư tài sản của người khác là hành vi phù hợp. Mở loa ngoài làm phiền người khác, còn chia sẻ mật khẩu là không an toàn." },
  { stage: 5, type: "choice",
    q: "Điều gì KHÔNG phải là một ví dụ về việc sử dụng công nghệ kĩ thuật số một cách thích hợp ở trường học?",
    opts: ["Sử dụng máy ảnh của trường để chụp ảnh cho một dự án nhóm.", "Tiến hành nghiên cứu trực tuyến cho một bài báo em đang viết.", "Chơi Game hầu hết thời gian trong ngày.", "In một bài luận để nộp cho một giáo viên."],
    a: 2, clue: "Đọc kỹ chữ KHÔNG: tìm việc không phục vụ học tập.",
    why: "Chơi Game gần như cả ngày ở trường là không thích hợp. Chụp ảnh cho dự án, nghiên cứu trực tuyến và in bài luận đều là dùng công nghệ để học tập." }
];
