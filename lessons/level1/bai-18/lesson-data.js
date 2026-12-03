/* BÀI 18: TƯƠNG TÁC TRÊN MÔI TRƯỜNG KĨ THUẬT SỐ (IC3 GS6 Level 1)
   Nguồn: tmp/K6_Bai18_TuongTacTrenMoiTruongKiThuatSo.pptx
   Đáp án suy ra từ nội dung bài. */

/* Mỗi câu dùng 2 lần: "Vận dụng" và "Ôn tập". */
const Q = {
  khongDongBo: {
    type: 'quiz_multiple',
    question: 'Giao tiếp không đồng bộ có thể được sử dụng cho những mục đích nào? (Chọn 2)',
    options: ['Đánh giá ngang hàng (Peer Reviewing)', 'Chỉnh sửa tài liệu', 'Tin nhắn tức thời', 'Chia sẻ màn hình'],
    correctAnswers: [0, 1],
    hint: 'Không đồng bộ: người nhận không cần phản hồi ngay.',
    explain: 'Đánh giá ngang hàng và chỉnh sửa tài liệu có thể làm vào những thời điểm khác nhau.'
  },
  hinhThuc: {
    type: 'quiz_matching',
    question: 'Hãy ghép từng tương tác kĩ thuật số với phát biểu tương ứng.',
    pairs: [
      { left: 'Tin nhắn (Text Message)', right: 'Thông báo cho bạn bè rằng bạn sẽ đến muộn vài phút.' },
      { left: 'Hội nghị truyền hình (Video Conferencing)', right: 'Họp nhóm của các thành viên ở các địa điểm khác nhau.' },
      { left: 'Thư điện tử (Email)', right: 'Cung cấp hướng dẫn từng bước cho đối tác về một dự án.' },
      { left: 'Trò chuyện trực tiếp (Live Chat)', right: 'Liên hệ với bộ phận hỗ trợ trực tuyến để được hỗ trợ.' }
    ],
    hint: 'Việc nào cần nhanh, việc nào cần gặp mặt, việc nào cần viết chi tiết?',
    explain: 'Tin nhắn để báo nhanh, hội nghị để họp nhóm, email cho hướng dẫn chi tiết, live chat để được hỗ trợ.'
  },
  phiNgonNgu: {
    type: 'quiz_multiple',
    question: 'Ba điều nào thể hiện giao tiếp phi ngôn ngữ? (Chọn 3)',
    options: ['Email', 'Giao tiếp bằng mắt', 'Nét mặt', 'Màu tóc', 'Ngôn ngữ cơ thể'],
    correctAnswers: [1, 2, 4],
    hint: 'Đó là cách truyền tải cảm xúc mà không cần lời nói hay chữ viết.',
    explain: 'Ánh mắt, nét mặt và ngôn ngữ cơ thể là giao tiếp phi ngôn ngữ.'
  },
  hoaNhap: {
    type: 'quiz_single',
    question: 'Ngôn ngữ hòa nhập tránh ______ đối với mọi người bất kể chủng tộc hay giới tính của họ.',
    options: ['Thiên kiến (Bias)', 'Sự tôn trọng (Respect)', 'Lòng biết ơn (Gratitude)', 'Lòng hiếu khách (Hospitality)'],
    correctAnswer: 0,
    hint: 'Đó là điều không tốt mà ta cần tránh.',
    explain: 'Ngôn ngữ hòa nhập tôn trọng sự đa dạng và tránh thiên kiến.'
  },
  vanHoa: {
    type: 'quiz_dropdown',
    question: 'Với mỗi câu phát biểu, hãy chọn Đúng hoặc Sai: Những người được thừa hưởng chung một nền di sản thường có cùng niềm tin và mối ưu tiên. ___ Ngôn ngữ trung lập thể hiện những định kiến rập khuôn, kỳ vọng và cả những giới hạn. ___ Văn hóa là một khái niệm không ngừng thay đổi và có thể không phản ánh hoàn toàn bản sắc của một cá nhân nào đó. ___',
    blanks: [
      { options: ['Đúng', 'Sai'], correctAnswer: 1 },
      { options: ['Đúng', 'Sai'], correctAnswer: 1 },
      { options: ['Đúng', 'Sai'], correctAnswer: 0 }
    ],
    hint: 'Cùng di sản chưa chắc nghĩ giống nhau, còn ngôn ngữ trung lập thì khách quan, không thiên vị.',
    explain: 'Chung di sản không có nghĩa là chung niềm tin và ưu tiên, ngôn ngữ trung lập không mang định kiến, nên hai câu này Sai. Câu về văn hóa là Đúng.'
  },
  truongThu: {
    type: 'quiz_matching',
    board: true,
    question: 'Ghép từng tùy chọn email với mục đích tương ứng.',
    pairs: [
      { left: 'Forward', right: 'Gửi thư bạn nhận được từ một người cho người khác.' },
      { left: 'Bcc', right: 'Gửi bản sao cho nhiều người và KHÔNG cho người nhận nhìn thấy các địa chỉ email khác.' },
      { left: 'Reply All', right: 'Trả lời người gửi thư và tất cả những người nhận thư đã biết khác.' },
      { left: 'Cc', right: 'Gửi bản sao cho nhiều người và cho phép người nhận nhìn thấy các địa chỉ email khác.' },
      { left: 'Reply', right: 'Trả lời riêng người gửi thư, không bao gồm những người nhận khác.' }
    ],
    hint: 'Chữ B trong Bcc là "Blind" (ẩn).',
    explain: 'Forward chuyển tiếp, Reply trả lời riêng, Reply All trả lời tất cả, Cc gửi bản sao công khai, Bcc gửi bản sao ẩn.'
  },
  chuyenTiep: {
    type: 'quiz_single',
    question: 'Giáo viên Khoa học gửi email cho cả lớp, đính kèm một mẫu giấy phép PDF. Em không có máy in và phải gửi biểu mẫu cho cha mẹ để in. Trong email của giáo viên, em nên dùng tùy chọn nào?',
    options: ['Forward', 'Reply', 'Reply All', 'Follow Up'],
    correctAnswer: 0,
    hint: 'Cha mẹ chưa có trong email này.',
    explain: 'Forward chuyển tiếp thư cùng tệp đính kèm cho người khác.'
  },
  ungXu: {
    type: 'quiz_dropdown',
    question: 'Chọn Có nếu là cách hành xử đúng mực trên mạng trong môi trường văn phòng, Không nếu không phải: Luôn Cc cho đồng nghiệp khi gửi email để giúp họ nắm được thông tin. ___ Chia sẻ các tập tin lớn từ dịch vụ lưu trữ đám mây hoặc máy chủ thay vì đính kèm trong email. ___ Áp dụng các tiêu chuẩn và giá trị trong tương tác trực tuyến giống như khi tương tác trực tiếp. ___',
    blanks: [
      { options: ['Có', 'Không'], correctAnswer: 1 },
      { options: ['Có', 'Không'], correctAnswer: 0 },
      { options: ['Có', 'Không'], correctAnswer: 0 }
    ],
    hint: 'Có phải lúc nào đồng nghiệp cũng liên quan đến nội dung thư?',
    explain: 'Không nên luôn Cc người không liên quan. Hai việc còn lại là đúng mực.'
  },
  ccCongKhai: {
    type: 'quiz_single',
    question: '“Một bản sao Carbon (Cc) được gửi _________, nghĩa là người nhận ở dòng To sẽ thấy rằng một bản sao đã được gửi và gửi cho ai.”',
    options: ['Công khai (publicly)', 'Tĩnh lặng (statically)', 'Riêng tư (privately)', 'Cố ý (intentionally)'],
    correctAnswer: 0,
    hint: 'Mọi người đều nhìn thấy.',
    explain: 'Cc là bản sao công khai. Muốn ẩn người nhận thì dùng Bcc.'
  },
  aiNhan: {
    type: 'quiz_single',
    question: '<span>Tham khảo hình bên dưới. Nếu người dùng chọn Reply, ai sẽ nhận được phản hồi?</span><img class="slide-photo" src="img/thu-mau.png" alt="Email Lunch Tomorrow: người gửi Ben Walt, To: UAC Admin, Cc: Sally Smith">',
    options: ['Ben Walt và Sally Smith', 'Sally Smith', 'UAC Admin', 'Ben Walt'],
    correctAnswer: 3,
    hint: 'Reply chỉ trả lời cho người gửi thư.',
    explain: 'Ben Walt là người gửi nên chỉ Ben Walt nhận được phản hồi.'
  },
  phanLoai: {
    type: 'quiz_dropdown',
    question: 'Mỗi hoạt động sau là giao tiếp đồng bộ hay không đồng bộ: Gọi video với bạn. ___ Gửi email cho thầy cô. ___ Nhắn tin tức thời. ___ Đánh giá bài làm của bạn sau giờ học. ___',
    blanks: [0, 1, 0, 1].map(c => ({ options: ['Đồng bộ', 'Không đồng bộ'], correctAnswer: c })),
    hint: 'Thông tin có được nhận và phản hồi ngay lập tức không?',
    explain: 'Gọi video và tin nhắn tức thời là đồng bộ. Email và đánh giá ngang hàng là không đồng bộ.'
  },
  khaiNiem: {
    type: 'quiz_matching',
    question: 'Ghép mỗi khái niệm với ý nghĩa đúng.',
    pairs: [
      { left: 'Thiên kiến', right: 'Sự nghiêng về một phía, thường mang tính cảm xúc hoặc vô thức.' },
      { left: 'Định kiến', right: 'Quan niệm cứng nhắc về một đối tượng hoặc nhóm, thường khó thay đổi.' },
      { left: 'Ngôn ngữ hòa nhập', right: 'Cách dùng từ tôn trọng và công nhận sự đa dạng.' },
      { left: 'Giao tiếp phi ngôn ngữ', right: 'Truyền tải cảm xúc qua ánh mắt, nét mặt, cử chỉ.' }
    ],
    hint: 'Chú ý các từ khóa: "vô thức", "cứng nhắc", "đa dạng", "cử chỉ".',
    explain: 'Thiên kiến là nghiêng về một phía, định kiến là quan niệm cứng nhắc, ngôn ngữ hòa nhập tôn trọng đa dạng, phi ngôn ngữ không dùng lời.'
  },
  trungLap: {
    type: 'quiz_single',
    question: 'Câu nào dùng ngôn ngữ trung lập?',
    options: ['Mỗi bạn hãy tự chuẩn bị bài thuyết trình của mình.', 'Con trai thì phải giỏi máy tính hơn con gái.', 'Việc nấu ăn là của các bạn nữ.', 'Người lớn tuổi thì không biết dùng điện thoại.'],
    correctAnswer: 0,
    hint: 'Tìm câu không gán đặc điểm cho một nhóm người nào.',
    explain: 'Câu này khách quan, không mang định kiến về giới tính hay tuổi tác.'
  },
  guiAn: {
    type: 'quiz_single',
    question: 'Cô giáo muốn gửi một thông báo cho nhiều phụ huynh nhưng không để họ nhìn thấy địa chỉ email của nhau. Cô nên đặt các địa chỉ vào trường nào?',
    options: ['Bcc', 'Cc', 'To', 'Subject'],
    correctAnswer: 0,
    hint: 'Cần một bản sao "ẩn".',
    explain: 'Bcc gửi bản sao mà người nhận không thấy các địa chỉ trong đó.'
  },
  traLoiTatCa: {
    type: 'quiz_single',
    question: 'Bạn trưởng nhóm gửi email cho cả nhóm hỏi ngày họp. Em muốn mọi người trong thư đều biết câu trả lời của em. Em nên chọn gì?',
    options: ['Reply All', 'Reply', 'Forward', 'Bcc'],
    correctAnswer: 0,
    hint: 'Không chỉ người gửi cần biết câu trả lời.',
    explain: 'Reply All trả lời người gửi và những người nhận khác trong To và Cc.'
  },
  tepLon: {
    type: 'quiz_single',
    question: 'Em cần gửi cho bạn một video có kích thước rất lớn. Cách nào phù hợp nhất?',
    options: ['Chia sẻ qua dịch vụ lưu trữ đám mây', 'Đính kèm trực tiếp vào email', 'Gửi email đó nhiều lần', 'Cc thêm nhiều người'],
    correctAnswer: 0,
    hint: 'Tệp quá lớn không nên đính kèm.',
    explain: 'Tập tin lớn nên được chia sẻ qua dịch vụ lưu trữ đám mây.'
  },
  chuanBi: {
    type: 'quiz_single',
    question: 'Em nên chuẩn bị thiết bị trước khi cuộc họp trực tuyến bắt đầu khoảng bao lâu?',
    options: ['15 phút', 'Đúng giờ họp mới mở máy', '1 ngày và không cần kiểm tra lại', 'Sau khi họp đã bắt đầu'],
    correctAnswer: 0,
    hint: 'Cần đủ thời gian để thử camera và micro.',
    explain: 'Chuẩn bị trước khoảng 15 phút để kịp kiểm tra và xử lý sự cố.'
  },
  quyTacHop: {
    type: 'quiz_dropdown',
    question: 'Chọn Nên hoặc Không nên khi tham gia hội nghị truyền hình: Chọn không gian yên tĩnh. ___ Bật micro suốt buổi họp. ___ Dùng tính năng Raise Hand khi muốn phát biểu. ___ Vừa họp vừa chơi trò chơi. ___ Tập trung theo dõi và ghi chú. ___',
    blanks: [0, 1, 0, 1, 0].map(c => ({ options: ['Nên', 'Không nên'], correctAnswer: c })),
    hint: 'Nghĩ xem việc nào làm ảnh hưởng đến người khác hoặc khiến em mất tập trung.',
    explain: 'Chọn nơi yên tĩnh, giơ tay khi phát biểu và ghi chú là nên làm. Chỉ bật micro khi phát biểu và không làm việc riêng.'
  },
  tinhHuongKien: {
    type: 'quiz_dropdown',
    question: 'Mỗi tình huống sau có thể hiện thiên kiến không: Chấm bài của bạn thân dễ hơn mà bản thân không nhận ra. ___ Chấm mọi bài theo cùng một tiêu chí đã thống nhất. ___ Vô tình chỉ chú ý đến ý kiến của người mình quý. ___ Nghe hết ý kiến của mọi người rồi mới quyết định. ___',
    blanks: [0, 1, 0, 1].map(c => ({ options: ['Có', 'Không'], correctAnswer: c })),
    hint: 'Thiên kiến là nghiêng về một phía, thường do cảm xúc hoặc vô thức.',
    explain: 'Ưu ái hoặc chỉ chú ý đến người mình quý là thiên kiến. Dùng chung tiêu chí và lắng nghe đủ mọi người thì không.'
  },
  dacDiemThienKien: {
    type: 'quiz_single',
    question: 'Phát biểu nào mô tả đúng về thiên kiến?',
    options: ['Là sự nghiêng về một phía, thường mang tính cảm xúc hoặc vô thức', 'Là cách đánh giá công bằng dựa trên đầy đủ thông tin', 'Là hành động lúc nào cũng được tính toán và cố ý', 'Là cách dùng từ ngữ tôn trọng sự đa dạng'],
    correctAnswer: 0,
    hint: 'Người có thiên kiến có thể không cố ý.',
    explain: 'Thiên kiến là sự nghiêng về một phía, gần giống thiên vị, và có thể xảy ra một cách vô thức.'
  },
  giamThienKien: {
    type: 'quiz_single',
    question: 'Lớp bình chọn sản phẩm hay nhất. Nam định chọn ngay sản phẩm của nhóm bạn thân dù chưa xem các nhóm khác. Nam nên làm gì để tránh thiên kiến?',
    options: ['Xem hết các sản phẩm và đánh giá theo cùng tiêu chí', 'Chọn nhóm bạn thân cho nhanh', 'Chọn theo số đông mà không cần xem', 'Chê các nhóm mình không quen'],
    correctAnswer: 0,
    hint: 'Muốn công bằng thì cần đủ thông tin và một thước đo chung.',
    explain: 'Xem đầy đủ và dùng chung tiêu chí giúp Nam không nghiêng về một phía.'
  },
  tranhKien: {
    type: 'quiz_single',
    question: 'Trong nhóm trực tuyến, một bạn viết: "Mấy bạn mới chuyển trường chắc học kém lắm". Em nên làm gì?',
    options: ['Nhắc bạn không nên đánh giá cả một nhóm khi chưa tìm hiểu', 'Đồng ý và chia sẻ tiếp', 'Thả biểu tượng cười để ủng hộ', 'Viết thêm nhận xét chê nhóm khác'],
    correctAnswer: 0,
    hint: 'Câu nói đó đang gán đặc điểm cho cả một nhóm người.',
    explain: 'Đó là định kiến. Em nên nhắc nhẹ nhàng, lịch sự và không lan truyền.'
  },
  emailHayHop: {
    type: 'quiz_multiple',
    question: 'Khi quyết định giữa gửi thông tin qua email hay tổ chức hội nghị, hai câu hỏi cần xem xét là gì? (Chọn 2)',
    options: ['Sẽ có câu hỏi về thông tin được trình bày không?', 'Có cần sự hợp tác không?', 'Đối tượng bao nhiêu tuổi?', 'Khán giả sẽ ở đâu?'],
    correctAnswers: [0, 1],
    hint: 'Hội nghị phù hợp khi mọi người cần trao đổi qua lại.',
    explain: 'Nếu cần hỏi đáp hoặc hợp tác thì nên họp, nếu không thì email là đủ.'
  }
};

const practice = q => Object.assign({ topic: 'Vận dụng' }, q);
const info = (topic, title, content, extra) => Object.assign({ type: 'info', topic, title, content }, extra);

const T1 = 'Tương tác với người khác';
const T2 = 'Tùy chọn khi phản hồi thư';
const T3 = 'Quy tắc hội nghị truyền hình';

const LESSON = {
  icon: '💬',
  title: 'Bài 18: Tương tác trên môi trường kĩ thuật số',
  sections: [
    { title: T1, slides: [
      info('Chủ đề: Giao tiếp kĩ thuật số', 'Tương tác trên môi trường kĩ thuật số', 'Bài học gồm 3 nội dung và phần Ôn tập.', { things: [
        { icon: '🤝', name: T1, en: '' }, { icon: '📧', name: T2, en: '' }, { icon: '🎥', name: T3, en: '' } ] }),
      info(T1, 'Hai phương pháp giao tiếp', 'Đoán xem mỗi phương pháp là gì rồi mở thẻ kiểm tra.', { cards: [
        { icon: '📹', front: 'Đồng bộ (Synchronous)', back: 'Thông tin được gửi và nhận ngay lập tức.<br>Ví dụ: gọi video, tin nhắn tức thời.' },
        { icon: '📨', front: 'Không đồng bộ (Asynchronous)', back: 'Có độ trễ thời gian giữa gửi và nhận.<br>Ví dụ: gửi email, chỉnh sửa tài liệu, đánh giá ngang hàng.' } ] }),
      practice(Q.phanLoai),
      practice(Q.khongDongBo),
      info(T1, 'Một vài hình thức giao tiếp phù hợp', 'Em sẽ chọn hình thức nào cho mỗi tình huống? Đoán trước rồi mở thẻ.', { cards: [
        { icon: '🎧', front: 'Liên hệ bộ phận hỗ trợ', back: 'Trò chuyện trực tiếp (Live Chat)' },
        { icon: '⏰', front: 'Thông báo đến muộn', back: 'Tin nhắn (Text Message)' },
        { icon: '🌏', front: 'Họp nhóm với thành viên ở nhiều nơi', back: 'Hội nghị trực tuyến (Video Conferencing)' },
        { icon: '📋', front: 'Cung cấp hướng dẫn, thông tin dự án', back: 'Thư điện tử (Email)' } ] }),
      practice(Object.assign({ board: true }, Q.hinhThuc)),
      info(T1, 'Giao tiếp phi ngôn ngữ', '', { imageUrl: 'img/phi-ngon-ngu.png', fill: 'Là cách giao tiếp qua [*ánh mắt], [*nét mặt], [*cử chỉ]… giúp truyền tải [cảm xúc] và thái độ mà không dùng lời nói hay chữ viết.',
        decoys: ['email', 'tin nhắn'] }),
      practice(Q.phiNgonNgu),
      info(T1, 'Thiên kiến và định kiến', 'Mở từng thẻ để phân biệt hai khái niệm.', { imageUrl: 'img/dinh-kien.png', cards: [
        { icon: '⚖️', front: 'Thiên kiến', back: 'Sự nghiêng về một phía, thường mang tính cảm xúc hoặc vô thức. Người có thiên kiến có thể không cố ý nhưng vẫn thiên về một bên (gần giống thiên vị).' },
        { icon: '🧱', front: 'Định kiến', back: 'Quan niệm cứng nhắc về một đối tượng hoặc nhóm, thường đã ăn sâu và khó thay đổi.' } ] }),
      practice(Q.dacDiemThienKien),
      practice(Q.giamThienKien),
      info(T1, 'Ngôn ngữ hòa nhập (Inclusive Language)', '', { imageUrl: 'img/hoa-nhap.jpg', remember: 'Ngôn ngữ hòa nhập còn gọi là ngôn ngữ bao hàm.', fill: 'Là cách dùng từ ngữ [tôn trọng] và công nhận sự [đa dạng], tránh [thiên kiến] hay định kiến với mọi người, bất kể [chủng tộc], giới tính hay đặc điểm khác.',
        decoys: ['chế giễu', 'giống nhau'] }),
      practice(Q.hoaNhap),
      info(T1, 'Ngôn ngữ trung lập (Neutral Language)', '', { remember: 'Ngôn ngữ trung lập giúp giao tiếp lịch sự, tôn trọng, tránh gây hiểu lầm hoặc xúc phạm.', fill: 'Là cách dùng từ ngữ [khách quan], không [thiên vị], không mang [định kiến] về giới tính, sắc tộc, tôn giáo, quan điểm cá nhân hay bất kỳ đặc điểm nào khác.',
        decoys: ['chủ quan', 'cảm tính'] }),
      practice(Q.trungLap),
      practice(Q.vanHoa),
      practice(Q.khaiNiem),
      practice(Q.tinhHuongKien),
      practice(Q.tranhKien)
    ]},
    { title: T2, slides: [
      info(T2, 'To, Cc và Bcc', 'Ba ô địa chỉ này khác nhau thế nào? Mở thẻ để xem.', { imageUrl: 'img/to-cc-bcc.png', cards: [
        { icon: '📥', front: 'To', back: 'Nhập địa chỉ email người nhận.' },
        { icon: '👀', front: 'Cc (Carbon copy)', back: 'Gửi bản sao cho nhiều người và <b>cho phép</b> nhìn thấy địa chỉ email người khác.' },
        { icon: '🙈', front: 'Bcc (Blind carbon copy)', back: 'Gửi bản sao cho nhiều người và <b>không cho phép</b> nhìn thấy địa chỉ email người khác.' } ] }),
      info(T2, 'Reply, Reply All và Forward', 'Đoán chức năng của mỗi nút rồi mở thẻ.', { imageUrl: 'img/menu-reply.png', cards: [
        { icon: '↩️', front: 'Reply', back: 'Chỉ trả lời riêng cho người gửi thư.' },
        { icon: '👥', front: 'Reply All', back: 'Trả lời cho tất cả mọi người trong trường To và Cc.' },
        { icon: '➡️', front: 'Forward', back: 'Chuyển tiếp thư cho người khác.' } ] }),
      practice(Q.truongThu),
      practice(Q.ccCongKhai),
      practice(Q.aiNhan),
      practice(Q.chuyenTiep),
      practice(Q.traLoiTatCa),
      practice(Q.guiAn),
      info(T2, 'Lưu ý khi phản hồi thư', '', { imageUrl: 'img/phan-hoi-thu.jpg', fill: '• Không nên luôn Cc cho người [không liên quan] đến nội dung.<br>• Tập tin quá lớn: hãy chia sẻ qua dịch vụ lưu trữ [đám mây].<br>• Khi tương tác trực tuyến, áp dụng các tiêu chuẩn và giá trị như khi tương tác [trực tiếp].',
        decoys: ['thân thiết', 'USB'] }),
      practice(Q.ungXu),
      practice(Q.tepLon)
    ]},
    { title: T3, slides: [
      info(T3, 'Chọn không gian yên tĩnh', '', { imageUrl: 'img/on-ao.jpg', fill: 'Lựa chọn không gian [yên tĩnh], ít [tiếng ồn].',
        decoys: ['đông người', 'ánh sáng'] }),
      info(T3, 'Chuẩn bị trước giờ họp', '', { fill: 'Chuẩn bị [thiết bị] trước khi bắt đầu cuộc họp khoảng [15 phút].',
        decoys: ['1 phút', 'đồ ăn'] }),
      info(T3, 'Camera và Micro', '', { imageUrl: 'img/tat-mic.jpg', fill: '[Bật] Camera, [tắt] Micro, chỉ dùng Micro khi [phát biểu].',
        decoys: ['ăn uống'] }),
      info(T3, 'Giơ tay phát biểu', '', { imageUrl: 'img/gio-tay.png', fill: 'Dùng tính năng [giơ tay] (Raise Hand) khi muốn [phát biểu].',
        decoys: ['rời họp', 'chia sẻ màn hình'] }),
      info(T3, 'Tập trung', '', { imageUrl: 'img/ghi-chu.png', fill: '[Tập trung] theo dõi và [ghi chú].',
        decoys: ['ngủ gật', 'chơi game'] }),
      info(T3, 'Ứng xử đúng mực', '', { imageUrl: 'img/hoi-nghi.png', fill: 'Áp dụng các [*tiêu chuẩn] và [*giá trị] khi tương tác trực tuyến như khi tương tác [trực tiếp].',
        decoys: ['mật khẩu', 'một mình'] }),
      practice(Q.chuanBi),
      practice(Q.quyTacHop),
      practice(Q.emailHayHop)
    ]},
    { title: 'Ôn tập', slides: [
      ...['vanHoa', 'truongThu', 'chuyenTiep', 'ungXu', 'hinhThuc', 'phiNgonNgu', 'hoaNhap', 'ccCongKhai', 'aiNhan', 'emailHayHop', 'khongDongBo',
        'phanLoai', 'khaiNiem', 'trungLap', 'guiAn', 'traLoiTatCa', 'tepLon', 'chuanBi', 'quyTacHop', 'tinhHuongKien', 'tranhKien', 'dacDiemThienKien', 'giamThienKien']
        .map(k => Object.assign({ topic: 'Ôn tập' }, Q[k])),
      info('Hoàn thành', 'Chúc mừng em! 🎉', 'Em đã hoàn thành Bài 18.', { final: true })
    ]}
  ]
};
