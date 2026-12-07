/* Ôn tập Chủ đề 6 – Cộng tác. Câu hỏi lấy nguyên từ tmp/SparkLV2_CD5-6.docx
   Loại câu: choice (1 đáp án), multi (nhiều đáp án).
   clue = gợi ý khi dùng 💡, why = giải thích hiện sau khi trả lời. */
window.TOTAL_SCORE = 1000;
window.PASS_SCORE = 900;
window.TOTAL_HINTS = 3;

window.GAME = {
  id: 'spark2-on-tap-6', finalIcon: '🎈', finalPlace: 'Khinh Khí Cầu Đồng Đội',
  winSay: 'Khinh khí cầu cất cánh rồi! Cả đội cùng bay lên nhờ tinh thần cộng tác của em!',
  winTitle: 'Khinh Khí Cầu Đồng Đội đã cất cánh!', failTitle: 'Khinh khí cầu chưa bay lên được'
};

window.STAGES = [
  { id: 1, icon: "🏕️", name: "Trại Đồng Đội", lesson: "Bài 28 · Cộng tác (Collaboration)", color: "#1c7ed6",
    story: "Lớp em tham gia cuộc thi “Khinh Khí Cầu Đồng Đội”. Không ai làm được một mình, phải cộng tác! Trạm đầu tiên: Trại Đồng Đội.",
    goal: "Hiểu cộng tác là gì và dùng công nghệ phù hợp ở trường." },
  { id: 2, icon: "🔍", name: "Xưởng Bình Duyệt", lesson: "Bài 29 · Bình duyệt và phản hồi", color: "#f76707",
    story: "Ở Xưởng Bình Duyệt, các đội đổi bản thiết kế cho nhau để tìm lỗi và góp ý. Hãy cho thấy em hiểu bình duyệt, phản hồi và chỉnh sửa là gì.",
    goal: "Bình duyệt (Peer Review), phản hồi (Feedback), mục đích chỉnh sửa." },
  { id: 3, icon: "🔥", name: "Lò Lửa Bí Quyết", lesson: "Bài 29 · Yếu tố cộng tác thành công", color: "#f03e3e",
    story: "Lò Lửa chỉ bùng cháy khi đội có đủ bí quyết cộng tác. Chọn đúng các yếu tố giúp nhóm làm việc thành công nhé!",
    goal: "Các yếu tố cốt yếu để cộng tác thành công, trực tiếp và qua mạng." },
  { id: 4, icon: "☁️", name: "Kho Mây", lesson: "Bài 29 · Công cụ cộng tác trực tuyến", color: "#1098ad",
    story: "Trạm cuối là Kho Mây, nơi cả đội cùng cất và chia sẻ bản thiết kế trên đám mây. Hãy dùng đúng công cụ để cả đội cùng làm việc suôn sẻ.",
    goal: "Lợi ích lưu trữ đám mây, quyền chia sẻ, giảm kích thước tập tin." }
];

window.QUESTIONS = [
  /* ===== Bài 28 ===== */
  { stage: 1, type: "choice",
    q: "Cộng tác là gì?",
    opts: ["Chia sẻ ý tưởng với người khác.", "Nhanh chóng làm xong bài tập được giao.", "Làm việc độc lập.", "Đạt được điểm số cao nhất."],
    a: 0, clue: "Cộng tác thì luôn có “người khác” cùng tham gia.",
    why: "Cộng tác là làm việc cùng nhau, chia sẻ ý tưởng với người khác. Làm độc lập là ngược lại; làm nhanh hay điểm cao không phải là ý nghĩa của cộng tác." },
  { stage: 1, type: "choice",
    q: "Một ví dụ về việc sử dụng công nghệ kỹ thuật số một cách thích hợp trong trường học hoặc nơi làm việc là gì?",
    opts: ["Chơi Game hầu hết thời gian trong ngày.", "Quay Video các bạn cùng lớp ăn trưa và đăng lên mạng.", "Bí mật ghi lại âm thanh của anh chị em của bạn để chia sẻ cho bạn bè của bạn.", "Hợp tác với các bạn cùng lớp trong một bài tập nhóm."],
    a: 3, clue: "Công nghệ ở trường nên phục vụ việc học.",
    why: "Dùng công nghệ để hợp tác làm bài tập nhóm là thích hợp. Quay hay ghi âm người khác rồi đăng lên mạng khi chưa xin phép là xâm phạm quyền riêng tư; chơi Game cả ngày thì không phù hợp với trường học." },

  /* ===== Bài 29 – Bình duyệt, phản hồi ===== */
  { stage: 2, type: "choice",
    q: "Bình duyệt (Peer Review) là gì?",
    opts: ["Kiểm tra công việc/sản phẩm mà một bạn học khác đã hoàn thành khi cộng tác chung.", "Cho điểm các bạn học khác vào cuối dự án cộng tác, dựa trên mức độ công việc mà họ đã hoàn thành.", "Đảm bảo mỗi người trong nhóm đều đảm nhận trách nhiệm như nhau khi cộng tác trên mạng.", "Đánh giá vai trò của bạn học trong nhóm ở mỗi giai đoạn làm bài tập."],
    a: 0, clue: "Peer = bạn cùng trang lứa, Review = xem lại.",
    why: "Bình duyệt là các bạn kiểm tra công việc/sản phẩm của nhau để tìm lỗi và góp ý. Nó không phải là cho điểm hay chia đều trách nhiệm." },
  { stage: 2, type: "choice",
    q: "Học sinh viết bài luận trên lớp rồi chia sẻ với nhau trên mạng để sửa và gửi bình luận. Quy trình này được gọi là gì?",
    opts: ["Bình duyệt (Peer Review)", "Công dân kỹ thuật số", "Giao tiếp tiêu cực", "Dữ liệu cá nhân"],
    a: 0, clue: "Các bạn xem và góp ý bài của nhau.",
    why: "Chia sẻ bài cho bạn học để sửa và bình luận chính là bình duyệt (Peer Review)." },
  { stage: 2, type: "choice",
    q: "Phản hồi (Feedback) là gì?",
    opts: ["Đưa ra các đề xuất để cải thiện kết quả.", "Chia sẻ bớt khối lượng công việc.", "Cạnh tranh thành tích cao nhất.", "Cùng nhau làm bài tập theo nhóm."],
    a: 0, clue: "Phản hồi giúp sản phẩm tốt hơn.",
    why: "Phản hồi là những góp ý, đề xuất giúp người khác cải thiện kết quả công việc." },
  { stage: 2, type: "choice",
    q: "Việc bạn chia sẻ công việc với các bạn cùng lớp để nhận phản hồi được gọi là gì?",
    opts: ["Xuất bản (Publishing)", "Trách nhiệm (Responsibilities)", "Vai trò (Roles)", "Đánh giá ngang hàng (Peer Review)"],
    a: 3, clue: "“Ngang hàng” nghĩa là các bạn cùng lớp.",
    why: "Đưa bài cho các bạn cùng lớp xem để nhận phản hồi gọi là đánh giá ngang hàng (Peer Review), cũng chính là bình duyệt." },
  { stage: 2, type: "choice",
    q: "Tùy chọn nào là ví dụ về việc bình duyệt (Peer Review)?",
    opts: ["Nộp bài luận mà không hề sửa hoặc điều chỉnh.", "Nhờ cha mẹ hoặc giáo viên đưa ra lời khuyên về bài viết của bạn.", "Đưa ra ý kiến của bạn về công việc/sản phẩm của từng người khác.", "Nhận phản hồi từ bạn học trước khi xuất bản bài luận."],
    a: 3, clue: "Người góp ý trong bình duyệt là bạn học, và việc này diễn ra trước khi nộp/xuất bản.",
    why: "Bình duyệt là nhận phản hồi từ bạn học trước khi xuất bản. Nhờ cha mẹ, giáo viên thì không phải là “ngang hàng”; nộp bài không sửa thì không có bình duyệt." },
  { stage: 2, type: "choice",
    q: "Mục đích của việc chỉnh sửa là gì?",
    opts: ["Nhận được điểm số tuyệt đối.", "Phối hợp với nhau để hướng đến một mục tiêu.", "Khắc phục lỗi và làm cho bài tập hoàn chỉnh hơn.", "Chia sẻ ý tưởng của bạn."],
    a: 2, clue: "Chỉnh sửa = sửa lỗi.",
    why: "Chỉnh sửa giúp khắc phục lỗi và làm bài tập hoàn chỉnh hơn. Phối hợp hướng đến mục tiêu hay chia sẻ ý tưởng là nói về cộng tác." },

  /* ===== Bài 29 – Yếu tố cộng tác thành công ===== */
  { stage: 3, type: "multi", pick: 2,
    q: "Hai yếu tố để cộng tác thành công là gì? (Chọn 2)",
    opts: ["Chỉnh sửa câu chữ", "Lắng nghe", "Điều chỉnh cấu trúc bài", "Giao tiếp rõ ràng"],
    a: [1, 3], clue: "Hai đáp án đúng nói về cách mọi người nói chuyện với nhau.",
    why: "Lắng nghe và giao tiếp rõ ràng giúp cả nhóm hiểu nhau. Chỉnh sửa câu chữ, điều chỉnh cấu trúc bài là việc sửa bài, không phải yếu tố cộng tác." },
  { stage: 3, type: "choice",
    q: "Một yếu tố quan trọng của sự hợp tác thành công là gì?",
    opts: ["Phê bình ý tưởng hoặc quan điểm của mọi người trước khi hiểu chúng.", "Xác thực ý tưởng.", "Chơi trò chơi trong giờ làm việc nhóm.", "Thay đổi vai trò của mọi người mỗi khi bạn gặp nhau."],
    a: 1, clue: "Hãy ghi nhận ý tưởng của bạn bè.",
    why: "Xác thực ý tưởng là ghi nhận, xem xét nghiêm túc ý tưởng của mọi người. Phê bình khi chưa hiểu, chơi trong giờ làm nhóm hay đổi vai liên tục đều làm nhóm rối." },
  { stage: 3, type: "choice",
    q: "Đâu là yếu tố cốt yếu để cộng tác thành công qua mạng?",
    opts: ["Mọi người đều có khả năng làm việc độc lập và ngoài thực tế (Offline).", "Mọi người đều đóng góp vai trò và trách nhiệm trong nhóm.", "Mọi người phải cùng tuổi và luôn đồng thuận về chiến lược tối ưu.", "Mọi người có nguồn gốc xuất xứ giống nhau và sống trong cùng khu vực."],
    a: 1, clue: "Không cần giống nhau, chỉ cần ai cũng góp sức.",
    why: "Cộng tác thành công khi mỗi người đều có vai trò và làm tròn trách nhiệm. Tuổi tác, quê quán hay nơi ở không quyết định nhóm làm việc tốt." },
  { stage: 3, type: "multi", pick: 3,
    q: "Đâu là ba yếu tố cốt yếu để cộng tác thành công? (Chọn 3)",
    opts: ["Cả nhóm đều là bạn bè của nhau.", "Tập trung hoàn thành nhiệm vụ.", "Lắng nghe và tham gia đóng góp.", "Mọi người có chung niềm tin.", "Cả nhóm đã từng làm việc với nhau trước đây.", "Mục tiêu và kỳ vọng rõ ràng."],
    a: [1, 2, 5], clue: "Đáp án đúng nói về cách làm việc, không phải về mối quan hệ của các thành viên.",
    why: "Tập trung vào nhiệm vụ, lắng nghe và đóng góp, có mục tiêu rõ ràng là ba yếu tố cốt yếu. Không cần là bạn bè, có chung niềm tin hay đã từng làm việc cùng nhau." },
  { stage: 3, type: "choice",
    q: "Yếu tố nào KHÔNG phải là yếu tố hợp tác thành công?",
    opts: ["Giao tiếp rõ ràng.", "Phê bình ý kiến hoặc quan điểm của mọi người trước khi hiểu chúng.", "Tiếp tục nhiệm vụ.", "Đặt mục tiêu và kỳ vọng rõ ràng."],
    a: 1, clue: "Đọc kỹ chữ KHÔNG: tìm việc làm hại nhóm.",
    why: "Phê bình khi chưa hiểu ý kiến của bạn sẽ gây mất đoàn kết. Giao tiếp rõ ràng, tiếp tục nhiệm vụ và đặt mục tiêu rõ ràng đều giúp hợp tác thành công." },

  /* ===== Bài 29 – Công cụ trực tuyến ===== */
  { stage: 4, type: "multi", pick: 2,
    q: "Em hãy cho biết, trong các tùy chọn sau, tùy chọn nào là lợi ích của việc lưu trữ tập tin trên đám mây trực tuyến? (Chọn 2)",
    opts: ["Các tập tin có thể được truy cập bất cứ nơi nào bằng thiết bị có kết nối với Internet.", "Lưu trữ đám mây là một dịch vụ miễn phí.", "Dữ liệu chỉ có thể được truy cập thông qua kết nối có dây.", "Mọi người được chia sẻ tài liệu và đều có thể xem các thay đổi đã lưu."],
    a: [0, 3], clue: "Đám mây cần Internet, không cần dây.",
    why: "Tập tin trên đám mây mở được ở bất cứ đâu có Internet, và người được chia sẻ đều thấy các thay đổi đã lưu. Đám mây không phải lúc nào cũng miễn phí và không cần kết nối có dây." },
  { stage: 4, type: "choice",
    q: "Em đang làm việc trên một tập tin dự án với nhiều người. Em hãy cho biết, tính năng nào sau đây cho phép em chọn mức độ mỗi người có thể tương tác với tập tin?",
    opts: ["Xuất tài liệu (Export)", "Nhập tài liệu (Import)", "Quyền chia sẻ (Sharing Permissions)", "Bảo vệ tài liệu (Protect Document)"],
    a: 2, clue: "Ví dụ: người chỉ được xem, người được sửa.",
    why: "Quyền chia sẻ (Sharing Permissions) cho em chọn mỗi người được xem, nhận xét hay chỉnh sửa tập tin." },
  { stage: 4, type: "choice",
    q: "Kích cỡ tập tin của tài liệu em đang làm việc quá lớn. Em hãy cho biết, tùy chọn nào sau đây là cách em có thể giảm kích thước của tập tin?",
    opts: ["Ẩn tất cả các đánh dấu (Markup) trên tài liệu.", "Hạn chế chỉnh sửa (Restrict Editing) trên tài liệu.", "Nén ảnh (Compress the Pictures) trong tài liệu.", "Lưu tài liệu dưới dạng tài liệu hỗ trợ Macro."],
    a: 2, clue: "Thứ gì trong tài liệu thường “nặng” nhất?",
    why: "Hình ảnh thường chiếm nhiều dung lượng, nén ảnh sẽ làm tập tin nhỏ lại. Ẩn đánh dấu hay hạn chế chỉnh sửa không làm thay đổi kích thước tập tin." }
];
