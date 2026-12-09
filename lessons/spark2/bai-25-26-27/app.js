const TF=['👍 Đúng','👎 Sai'], FIT=['😊 Phù hợp','🙅 Không phù hợp'], YN=['✅ Nên làm','🚫 Không nên làm'];
// Mỗi khối: {t:loại, h:tiêu đề, ...}. Khối sau chỉ hiện khi làm xong khối trước.
// ok: các đáp án được chấp nhận; bỏ trống = câu hỏi ý kiến, chọn gì cũng được
const warm=(img,h,a,why,ok)=>({t:'warm',img,h,a,why,ok});
const read=(h,img,list)=>({t:'read',h,img,list});
const explore=(h,tabs)=>({t:'explore',h,tabs});
const one=(h,a,ok,why,more)=>({t:'one',h,a,ok,why,...more});
const sort=(h,labels,rows,why)=>({t:'sort',h,labels,rows,why});
const match=(h,pairs,why)=>({t:'match',h,pairs,why});
const order=(h,steps,why)=>({t:'order',h,steps,why});
const mail=(h,fields,why)=>({t:'mail',h,fields,why});

const LESSONS=[
{icon:'📧',name:'Thư điện tử',color:'#2563eb',blocks:[
 warm('warm2','Gửi cô bài tập có nhiều tệp, em chọn cách nào?',['📧 Email','📱 Tin nhắn SMS','📞 Gọi điện'],'Mình cùng tìm hiểu Email nhé!',[0]),
 read('Email là gì?','aimail',[['📧','Email (thư điện tử) là thư gửi và nhận qua Internet'],['⌨️','Viết trên máy tính, máy tính bảng hoặc điện thoại'],['📬','Muốn gửi, cần biết địa chỉ Email của người nhận']]),
 explore('Khám phá Email',[
  ['🎩','Thư lịch sự','email','Email hợp với thư cần viết lịch sự, nghiêm túc. Thư có lời chào, điều em muốn nói và lời cảm ơn.','Em viết thư xin phép cô giáo.'],
  ['📎','Gửi kèm tệp','attach','Em có thể gửi tài liệu, hình ảnh hoặc bài làm đi cùng lá thư. Việc này gọi là đính kèm.','Em viết thư cho cô và gửi kèm tệp bài tập Toán.'],
  ['🕒','Trả lời sau','later','Người nhận không cần trả lời ngay. Khi nào rảnh, họ mở thư ra đọc rồi trả lời.','Buổi chiều em gửi thư, buổi tối cô mới đọc.'],
  ['🏫','Gửi nhiều người','teacher','Một lá thư Email có thể gửi cho nhiều người cùng lúc.','Cô gửi giấy xin phép đi tham quan cho cả lớp.']]),
 one('Tập tin đính kèm là gì?',['Tập tin được gửi kèm trong Email','Một biểu tượng trong Email','Một đường liên kết trong Email','Một cách định dạng Email'],[0],'📎 Đính kèm = gửi kèm theo thư.'),
 order('Xếp các phần của một lá thư',['👋 Mở đầu: "Kính gửi cô,"','📄 Nội dung: "Em xin gửi bài tập Toán."','🙏 Kết thúc: "Em cảm ơn cô ạ!"'],'Mở đầu → Nội dung → Kết thúc.'),
 mail('Em tập soạn Email gửi bài cho cô',[
  ['Chủ đề',['alo cô ơi','Em gửi bài tập Toán','(để trống)'],1],
  ['Lời chào',['Ê!','CÔ ƠI!!!','Kính gửi cô,'],2],
  ['📎 Đính kèm',['Bai_tap_Toan.pdf','Anh_con_meo.jpg','Không đính kèm'],0]],'📨 Thư của em đã rõ ràng và lịch sự.'),
 one('Chọn 2 ý đúng về tập tin đính kèm',['Người nhận tải xuống được','Đính kèm được ảnh, video, tài liệu','Mỗi Email chỉ đính kèm 1 tệp','Tệp to bao nhiêu cũng được'],[0,1],'Gửi được nhiều tệp, nhưng dung lượng có giới hạn.'),
 one('Cô cần gửi giấy xin phép đi ngoại khóa cho cả lớp. Cô dùng gì?',['📹 Gọi video','📧 Email','📣 Mạng xã hội','📞 Gọi điện'],[1],'Giấy tờ trang trọng, có tệp → Email.')]},

{icon:'💬',name:'Nhắn tin',color:'#7c3aed',blocks:[
 read('Tin nhắn SMS','sms',[['✂️','Ngắn, thân mật: 1–3 câu'],['📶','Không cần Internet'],['🔔','Báo nhanh: "Mình đến muộn nhé!"']]),
 sort('SMS: đúng hay sai?',TF,[['SMS thường chỉ 1–3 câu',0],['SMS bắt buộc phải có Internet',1],['SMS hợp để báo nhanh một việc nhỏ',0]],'SMS: ngắn, nhanh, không cần mạng.'),
 read('Tin nhắn tức thời','im',[['🟢','Nói chuyện với người đang trực tuyến'],['🖼️','Gửi được ảnh, tệp, video'],['💬','Ví dụ: Zalo, Messenger']]),
 explore('Nhắn tin trong ứng dụng',[
  ['🎓','Lớp học','classroom','Trong ứng dụng học tập, em có thể nhắn tin để trao đổi với thầy cô và các bạn.','Cô nhắc cả lớp nộp bài, em trả lời: "Dạ vâng ạ!"'],
  ['🎮','Trò chơi','game','Nhiều trò chơi trên mạng có khung chat để người chơi nhắn tin cho nhau.','Đang đua xe, em nhắn cho bạn: "Cố lên!"'],
  ['👥','Nhóm học tập','group','Các bạn cùng làm một bài chung có thể lập nhóm để nhắn tin và gửi tài liệu cho nhau.','Mai gửi vào nhóm tài liệu bạn ấy vừa tìm được.']]),
 one('Một người lạ trong trò chơi hỏi địa chỉ nhà. Em trả lời thế nào?',['🏠 Nói địa chỉ cho bạn ấy','🛡️ Không nói, và báo người lớn','📞 Cho số điện thoại thay địa chỉ'],[1],'🛡️ Không đưa thông tin cá nhân cho người lạ.',{chat:'Người lạ: "Nhà cậu ở đâu thế?"'})]},

{icon:'📞',name:'Gọi điện và video',color:'#15803d',blocks:[
 warm('warm1','Có tin gấp cho bố mẹ, em làm gì?',['📞 Gọi điện','💬 Nhắn tin','📧 Email'],'Xem khi nào nên gọi nhé!',[0]),
 explore('Gọi điện thoại',[
  ['⚡','Cần trả lời ngay','call','Khi gọi điện, hai người nghe và trả lời nhau ngay lập tức.','Em gọi hỏi mẹ: "Mấy giờ mẹ đến đón con?"'],
  ['🚨','Việc gấp','urgent','Khi có việc gấp, em nên gọi điện để người kia biết ngay.','Em bị ốm ở trường, cô gọi điện cho bố mẹ.'],
  ['🗣️','Chuyện khó viết','talk','Có chuyện dài hoặc khó hiểu, viết ra rất lâu. Gọi điện giúp em nói và hỏi lại cho rõ.','Em gọi cho bạn để giải thích cách làm một bài khó.']]),
 explore('Gọi video và họp video',[
  ['📹','Nhìn thấy nhau','video','Gọi video giúp em vừa nghe tiếng, vừa nhìn thấy người ở xa. Máy cần có camera (webcam).','Em gọi video để thấy mặt ông bà ở quê.'],
  ['👨‍👩‍👧‍👦','Họp nhiều người','meeting','Nhiều người ở nhiều nơi có thể cùng vào một cuộc gọi video để học hoặc bàn bạc.','Cả lớp học trực tuyến cùng cô giáo.'],
  ['💡','Chuẩn bị',null,'Trước khi gọi video, em nên chọn chỗ yên tĩnh, đủ ánh sáng và mạng Internet ổn định.','Em tắt ti vi và ngồi ở nơi sáng trước giờ học.']]),
 one('Khi nào gọi video là KHÔNG phù hợp?',['Nói chuyện với người thân ở nước ngoài','Nói chuyện với bố mẹ đang đi công tác','Hỏi bài cô giáo lúc 2 giờ sáng','Làm dự án nhóm cùng các bạn'],[2],'🌙 2 giờ sáng là giờ cô đang ngủ.'),
 match('Ghép ví dụ với cách giao tiếp',[['Gửi bài tập có nhiều tệp cho cô','📧 Email'],['Dùng điện thoại báo mình đến muộn','📱 Tin nhắn văn bản'],['Gặp mặt qua webcam','📹 Trò chuyện video'],['Chat với bạn khi chơi game','🎮 Nhắn tin trong ứng dụng']]),
 match('Ghép tiếp nhé',[['Tin ngắn, thân mật, cần trả lời nhanh','💬 Tin nhắn'],['Nội dung dài, chưa cần trả lời ngay','📧 Email'],['Trao đổi qua lại ngay tức thì','📹 Hội thảo truyền hình']]),
 match('Em chọn cách nào?',[['Hỏi cô về bài, gửi kèm bài làm','📧 Email'],['Báo nhanh bạn: mình đang đến','💬 Tin nhắn'],['5 bạn ở xa nhau cùng bàn dự án','📹 Gọi video nhóm'],['Báo bố mẹ việc khẩn cấp','📞 Gọi điện thoại']])]},

{icon:'🤖',name:'AI giúp sửa Email',color:'#0e7490',blocks:[
 read('AI giúp được gì?','aimail',[['✨','Câu rõ ràng, dễ hiểu'],['🎩','Giọng lịch sự'],['🔤','Sửa lỗi chính tả']]),
 one('Em chọn câu hỏi AI nào tốt nhất?',['"Sửa đi"','"Chỉnh email sau cho lịch sự, rõ ràng hơn: …"','"Viết gì cũng được"'],[1],'Nói rõ em muốn gì thì AI giúp đúng hơn.'),
 sort('Minh nhờ AI sửa thư. Bạn ấy có nên gõ thông tin dưới đây vào ô chat với AI không?',['✅ Được gõ vào','🔒 Không gõ, giữ kín'],[['Lời chào: "Kính gửi giáo viên,"',0],['Mật khẩu Email của Minh',1],['Số điện thoại của mẹ Minh',1],['Câu xin lỗi: "Em xin lỗi vì nộp bài muộn."',0],['Họ tên thật và tên lớp của Minh',1]],'🔒 Giữ kín thông tin riêng. Viết "giáo viên" thay cho tên thật.'),
 one('AI sửa email xong, em làm gì?',['Gửi luôn','Đọc lại và sửa cho đúng ý em','Nhờ AI gửi mà không đọc'],[1],'🔍 Đúng ý em? Hợp người nhận? Có lộ thông tin riêng?')]},

{icon:'🤝',name:'Ứng xử khi trực tuyến',color:'#b45309',blocks:[
 warm('warm4','Gặp người lớn, em thường làm gì?',['🙇 Chào hỏi lễ phép','😊 Mỉm cười','🙈 Lờ đi'],'Trên mạng cũng cần cư xử đẹp như ngoài đời.',[0,1]),
 read('Etiquette: quy tắc ngoài đời',['life1','life2','life3'],[['👋','Chào người lớn'],['🤫','Giữ trật tự ở thư viện'],['🚶','Xếp hàng, không chen']]),
 read('Netiquette: quy tắc trên mạng',['net1','net2'],[['💬','Nhắn tin lịch sự'],['👍','Bình luận tích cực'],['🤝','Thân thiện, hợp tác']]),
 one('Đâu là quy tắc ứng xử kĩ thuật số?',['Giữ tích cực trong tin nhắn và bài đăng','Thêm châm biếm vào tin nhắn','Đăng lời nói xấu người khác','Dùng nguồn tin giả'],[0],'🌞 Tích cực là quy tắc đẹp.'),
 explore('Ba điều đẹp',[
  ['🤝','Tôn trọng','respect','Em đối xử với người khác theo cách em muốn họ đối xử với mình.','Bạn có ý kiến khác, em vẫn lắng nghe và nói nhẹ nhàng.'],
  ['💚','Đồng cảm',null,'Đồng cảm là hiểu cảm xúc của người khác và chia sẻ với họ. Trước khi gửi tin, em nghĩ xem người nhận sẽ thấy thế nào.','Bạn đang buồn, em nhắn: "Mình hiểu. Cố lên nhé!"'],
  ['⭐','Tử tế',null,'Tử tế là quan tâm đến người khác, nói và làm điều tốt. Em không lan truyền tin đồn.','Thấy bạn đăng tranh, em khen và động viên bạn.']]),
 sort('Đúng hay sai?',TF,[['Đồng cảm là hiểu và chia sẻ cảm xúc với người khác',0],['Quy tắc ứng xử kĩ thuật số là cách cư xử đúng trên Internet',0],['Tôn trọng là mong một việc xảy ra hai lần',1]]),
 sort('Đúng hay sai?',TF,[['Trên mạng cũng có quy tắc giúp em biết cách nói chuyện lịch sự với mọi người',0],['Khi nhắn tin, em không gặp mặt bạn nên không cần tôn trọng bạn',1],['Đồng cảm là hiểu rằng người nhận tin nhắn cũng biết vui, biết buồn như em',0]]),
 one('Điều nào KHÔNG thuộc giao tiếp tốt?',['Phép lịch sự (Etiquette)','Căn chỉnh (Alignment)','Đồng cảm (Empathy)','Tôn trọng (Respect)'],[1],'📐 Căn chỉnh là cách trình bày chữ.'),
 sort('Chú ấy viết: "Tôi sống ở Florida hơn 40 năm. Tôi luôn yêu đội Florida Pythons!" Em trả lời sao cho hợp?',['😊 Thích hợp','🙅 Không thích hợp'],[['Chú già rồi mà còn mê bóng chày à?',1],['Cháu hiểu vì sao chú thích đội ấy ạ!',0],['Đội đó dở tệ, ai thích cũng dở!',1]],'💚 Hiểu cảm xúc người khác, không chê bai.'),
 sort('Giao tiếp tích cực hay tiêu cực?',['🌞 Tích cực','⛈️ Tiêu cực'],[['Đối xử với người khác như em muốn được đối xử',0],['Tôn trọng quyền riêng tư của người khác',0],['Dùng lời thô lỗ',1]])]},

{icon:'✍️',name:'Viết tin nhắn đẹp',color:'#be185d',blocks:[
 warm('warm5','Nhận tin nhắn toàn chữ IN HOA, em thấy sao?',['😠 Như bị quát','😟 Hơi buồn','😐 Bình thường'],'Cách viết cũng làm người đọc vui hay buồn.'),
 one('Bạn quên làm bài. Em chọn tin nhắn nào?',['SAO BẠN KHÔNG LÀM BÀI TẬP HẢ?','Sao bạn không làm bài tập vậy?'],[1],'🔠 Viết IN HOA hết giống như đang hét.',{chat:'Bạn: "Tớ chưa làm bài."',reveal:'r2'}),
 one('Em muốn rủ bạn đi chơi. Tin nào dễ hiểu?',['b t ntn? mai đi k?','Bạn thế nào? Mai đi nhé?'],[1],'✏️ Viết ngắn, rõ. Tránh viết tắt khó hiểu.',{reveal:'r1'}),
 one('Bài của bạn còn lỗi. Em viết gì?',['Giỏi quá trời! (làm gì cũng sai)','Mình góp ý để bạn làm tốt hơn nhé!'],[1],'💞 Không châm chọc, dễ làm bạn buồn.',{chat:'Bạn: "Cậu xem bài tớ với!"',reveal:'r3'}),
 sort('Phù hợp hay không?',FIT,[['"Cảm ơn bạn đã giúp mình ôn bài!"',0],['"TẠI SAO BẠN KHÔNG TRẢ LỜI MÌNH!!!"',1],['"Bài của bạn sai hết, ngốc quá!"',1],['"Bài vẽ của bạn đẹp lắm!"',0],['"TÔI KHÔNG THÍCH BÀI NÀY!!!"',1]]),
 sort('Đúng hay sai?',TF,[['Qua tin nhắn rất dễ hiểu cảm xúc của nhau',1],['Viết toàn IN HOA là cách nhắn tin đúng đắn',1],['Nhắn ngắn gọn, rõ ràng giúp người nhận hiểu em',0]]),
 one('Cách giao tiếp nào thích hợp?',['Dùng lời quan tâm, hòa nhã','Đăng địa chỉ nhà lên mạng','Gọi cô bằng tên trêu chọc','Trả lời bằng toàn chữ IN HOA'],[0],'💖 Lời hòa nhã làm ai cũng vui.'),
 one('Viết Email thế nào là lịch sự?',['Viết hết vào dòng chủ đề','Mỗi Email chỉ một dòng','Viết câu rời rạc','Lịch sự, viết đúng chính tả'],[3],'🔤 Đọc lại và kiểm tra chính tả trước khi gửi.'),
 one('Chọn 2 việc nên làm',['Tôn trọng người khác','Chê người khác ngốc khi không đồng ý','Chỉ gửi biểu tượng cảm xúc','Dùng dấu câu đúng','Bình luận châm biếm cho vui'],[0,3],'👍 Tôn trọng và viết cho đúng.'),
 one('Chọn 2 việc cư xử KÉM',['Gửi Email toàn chữ IN HOA','Quảng cáo bán hàng trong nhóm không liên quan','Tạo hồ sơ nghề nghiệp trên mạng','Đăng video mèo đuổi chó'],[0,1],'📢 Đừng quát bằng chữ, đừng quảng cáo sai chỗ.')]},

{icon:'🔐',name:'Riêng tư và an toàn',color:'#c2410c',blocks:[
 read('Hỏi trước khi đăng','privacy',[['🙋','Xin phép trước khi đăng ảnh bạn'],['🏠','Không chia sẻ địa chỉ, số điện thoại'],['🤫','Không bàn chuyện riêng của người khác']]),
 read('Nhắn tin đúng lúc','time',[['🌅','Nên: sáng, chiều, đầu tối'],['🌙','Tránh: giờ nghỉ trưa, quá khuya'],['⏳','Không nhắn dồn dập. Bận thì báo lại sau']]),
 sort('Khi nhắn tin và chia sẻ trên mạng, em nên hay không nên làm việc dưới đây?',YN,[['Nhắn hỏi bài cô giáo lúc 11 giờ đêm',1],['Đăng ảnh bạn khi chưa xin phép',1],['Bận học thì nhắn: "Lát nữa mình trả lời nhé!"',0],['Đưa số điện thoại của bạn mình cho người khác khi bạn chưa đồng ý',1]]),
 one('Thấy "TIN SỐC: Mai trường nghỉ học!!!", em làm gì?',['📤 Chia sẻ ngay','🔎 Kiểm tra: hỏi thầy cô, bố mẹ','😱 Báo cả lớp nghỉ'],[1],'🔎 Kiểm tra đúng rồi mới chia sẻ.',{reveal:'r4'}),
 match('Ghép chuyện với quy tắc',[['Bạn đăng ảnh em mà chưa hỏi','🔐 Tôn trọng quyền riêng tư'],['Hai bạn nhắn riêng kể chuyện bạn khác','🤫 Không bàn về người khác khi chưa được phép'],['Nhắn cô lúc nửa đêm cuối tuần','⏰ Nhắn đúng lúc'],['"KÍNH GỬI THẦY CÔ"','🔡 Tránh viết toàn IN HOA']]),
 one('Điều nào KHÔNG nên làm trên mạng?',['Đối xử tốt như em muốn được đối xử','Kể chuyện người khác khi họ chưa cho phép','Chỉ nói trên mạng điều em dám nói trực tiếp','Gỡ mâu thuẫn ở ngoài đời một cách tích cực'],[1],'🤫 Chuyện của ai, người đó quyết định.'),
 one('Điều nào KHÔNG nên làm?',['Gỡ mâu thuẫn ở ngoài đời một cách tích cực','Tôn trọng sự riêng tư','Viết Email toàn chữ IN HOA','Đối xử tốt như em muốn được đối xử'],[2],'🔠 IN HOA hết giống như đang hét.'),
 one('Diễn đàn hỏi về sở thích. Em trả lời thế nào?',['Mình thích chơi game với Minh sau khi làm xong bài','Mình thích chơi bóng chày với bạn sau giờ học','Mình sưu tập xu. Bạn Jack ở phố lớn có nhiều xu quý lắm','Mình sưu tập tem. Cho mình địa chỉ, mình đến nhà bạn'],[1],'🛡️ Nói về mình, không lộ thông tin của ai.'),
 one('Đọc tin trên mạng thấy khó chịu. Em làm gì?',['Dừng lại, hít thở, nghĩ rồi mới làm','Bảo mọi người đó là tin giả','Viết Email giận dữ cho tác giả','Không bao giờ đọc tin nữa'],[0],'🌬️ Hít thở trước, hành động sau.'),
 one('Có người bình luận đe dọa em. Em làm gì?',['Xóa đi để không ai thấy','Kệ, rồi sẽ qua','Cãi lại họ','Nhờ người lớn giúp đỡ'],[3],'🤗 Em không đơn độc. Hãy nói với người lớn.'),
 one('Vì sao phải cẩn thận khi đăng lên Internet?',['Đăng gì cũng được mọi người tha thứ','Đã đăng thì khó xóa hết được','Ai trên mạng cũng cư xử tốt','Không cần cẩn thận'],[1],'🧷 Đã lên mạng thì có thể ở đó rất lâu.')]},

{icon:'🧠',name:'Dùng AI có trách nhiệm',color:'#4338ca',blocks:[
 read('AI hỗ trợ em giao tiếp','aichat',[['💡','Gợi ý lời lịch sự, rõ ràng'],['👥','Đổi lời cho hợp bạn bè hay thầy cô'],['❓','Gợi ý khi em chưa biết nói gì']]),
 read('Nhưng AI có thể sai','aidut',[['😠','Giọng điệu không hợp'],['❌','Thêm ý không phải của em'],['🙋','Em vẫn chịu trách nhiệm với điều em gửi']]),
 order('Em nhờ AI giúp viết một tin nhắn. Em làm việc nào trước, việc nào sau?',['🤖 AI gợi ý câu trả lời','👀 Em đọc kĩ để hiểu','✏️ Em sửa cho đúng ý mình','💗 Em xem lời đã lịch sự chưa','📨 Em gửi và chịu trách nhiệm'],'Đọc → Sửa → Kiểm tra → mới Gửi.'),
 sort('Khi dùng AI, em nên hay không nên làm việc dưới đây?',YN,[['Nhờ AI gợi ý câu cảm ơn thân thiện',0],['Dùng AI giả làm người khác',1],['Dùng AI viết lời chế nhạo bạn',1],['Nhờ AI bịa tin để chia sẻ',1],['Đọc lại và sửa câu AI viết',0]],'🚫 Không dùng AI để giả mạo, xúc phạm, bịa tin, gây cãi nhau, lừa dối.'),
 one('Em gửi bình luận do AI viết mà không sửa. Ai chịu trách nhiệm?',['🤖 Chỉ AI','🙋 Chính em','🤷 Không ai cả'],[1],'🙋 Em bấm gửi thì em chịu trách nhiệm.')]}];

// Ôn tập: 8 câu lấy ngẫu nhiên từ các hoạt động trên
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pool=LESSONS.flatMap(l=>l.blocks).filter(b=>['one','sort','match'].includes(b.t));
const draw=()=>shuffle(pool.map((_,k)=>k)).slice(0,8);
LESSONS.push({icon:'🏆',name:'Ôn tập',color:'#a16207',blocks:draw().map(k=>pool[k])});

// Lời dẫn của Cú Bi, theo đúng thứ tự bài và thứ tự khối. Thêm/bớt khối thì sửa leads tương ứng.
const GUIDE=[
{intro:'Chào em, mình là Cú Bi! Minh vừa làm xong bài tập và muốn gửi cho cô. Mình cùng giúp bạn ấy nhé!',
 goals:['🔎 Biết khi nào dùng Email','📎 Hiểu tập tin đính kèm','📨 Tập soạn một lá thư'],
 leads:['Trước tiên, em thử nghĩ giúp Minh.','Đúng là Email! Nhưng Email là gì nhỉ?','Email có gì đặc biệt? Mình mở từng ô để xem.','Minh muốn gửi kèm bài làm. Em còn nhớ "đính kèm" không?','Thư hay cần có thứ tự. Em xếp giúp Minh.','Giờ đến lượt em soạn thư gửi cô.','Thư đã gửi! Mình xem em hiểu tệp đính kèm đến đâu.','Cô giáo cũng cần gửi thư. Em chọn giúp cô.'],
 outro:'Email hợp với thư dài. Còn khi chỉ cần nhắn vài câu thì sao? Mình sang bài Nhắn tin!'},
{intro:'Trên đường đến lớp, Minh bị kẹt xe. Bạn ấy cần báo nhanh cho Nam. Viết Email thì dài quá!',
 goals:['📱 Biết tin nhắn SMS','⚡ Biết tin nhắn tức thời','🛡️ Nhắn tin an toàn'],
 leads:['Cách đơn giản nhất là gửi một tin SMS.','Em đã nhớ gì về SMS?','Khi có Internet, em còn một cách nhắn khác.','Nhiều ứng dụng cũng cho em nhắn tin. Mình xem thử!','Đang chơi game, bỗng có người lạ nhắn đến…'],
 outro:'Có lúc nhắn tin vẫn chưa đủ, mình cần nghe giọng hoặc thấy mặt nhau. Sang bài Gọi điện nào!'},
{intro:'Tan học, Lan có tin gấp cần báo bố mẹ. Cuối tuần, nhóm của Lan lại cần họp từ xa.',
 goals:['📞 Biết khi nào nên gọi','📹 Biết dùng gọi video','🎯 Chọn đúng cách liên lạc'],
 leads:['Em sẽ khuyên Lan thế nào?','Xem những lúc nào gọi điện là hợp nhất.','Còn khi muốn nhìn thấy nhau thì sao?','Gọi video vui, nhưng phải đúng lúc.','Em đã biết nhiều cách. Mình ghép thử nhé!','Giỏi lắm! Thêm vài cặp nữa.','Thử thách: em giúp Lan chọn cách trong từng việc.'],
 outro:'Em đã biết chọn cách liên lạc. Nếu viết thư mà chưa hay, ai có thể giúp em? Gặp bạn AI nhé!'},
{intro:'Minh nộp bài muộn và muốn viết thư xin lỗi cô, nhưng chưa biết viết sao cho lịch sự.',
 goals:['✨ Biết AI giúp được gì','🔒 Giữ kín thông tin riêng','🔍 Kiểm tra lại lời AI'],
 leads:['AI có thể làm người trợ giúp cho Minh.','Muốn AI giúp đúng, em phải biết cách hỏi.','Khoan đã! Khi hỏi AI, có những thông tin Minh phải giữ kín. Em đọc từng thông tin rồi chọn giúp bạn ấy.','AI sửa xong rồi. Bước tiếp theo là gì?'],
 outro:'Thư hay mới là một nửa. Nửa còn lại là cách cư xử. Mình cùng tìm hiểu nhé!'},
{intro:'Sáng nay Lan khoanh tay chào cô. Tối đến, Lan vào nhóm lớp trên mạng. Trên mạng có cần lễ phép không?',
 goals:['🌐 Hiểu quy tắc ứng xử trên mạng','💖 Biết tôn trọng, đồng cảm, tử tế','😊 Chọn lời nói phù hợp'],
 leads:['Em nhớ lại cách cư xử hằng ngày nhé.','Ngoài đời, chúng ta có những quy tắc đẹp.','Lên mạng cũng có quy tắc riêng.','Em nhận ra quy tắc trên mạng chưa?','Có ba điều đẹp giúp em cư xử tốt.','Mình xem em hiểu ba điều đẹp ra sao.','Nhớ rằng bên kia màn hình cũng là người.','Có một ý đi lạc vào đây. Em tìm ra nhé!','Một chú hâm mộ bóng chày vừa đăng bài. Em giúp chọn câu trả lời.','Cuối cùng, em phân biệt hai kiểu giao tiếp.'],
 outro:'Tấm lòng tốt cần đi cùng cách viết đẹp. Bài sau mình tập viết tin nhắn!'},
{intro:'Nhóm lớp bỗng ồn ào vì một tin nhắn toàn CHỮ IN HOA. Chuyện gì đã xảy ra?',
 goals:['✏️ Viết ngắn gọn, rõ ràng','🔡 Không viết IN HOA hết','💞 Dùng lời hòa nhã'],
 leads:['Thử đặt mình vào chỗ người nhận.','Em giúp bạn nhắn lại cho nhẹ nhàng.','Viết tắt quá thì bạn khó đọc.','Góp ý cũng cần khéo léo.','Giờ em làm người gác cổng cho nhóm lớp.','Cùng kiểm tra lại vài điều.','Em chọn cách giao tiếp đẹp nhất.','Với Email, mình càng cần cẩn thận.','Chọn đủ hai việc tốt nhé.','Còn đây là những việc cần tránh.'],
 outro:'Viết đẹp rồi, mình còn phải giữ an toàn cho mình và bạn bè. Đi tiếp nào!'},
{intro:'Nam chụp được một bức ảnh vui của bạn và muốn đăng ngay. Khoan đã, Nam ơi!',
 goals:['🔐 Tôn trọng quyền riêng tư','⏰ Nhắn tin đúng lúc','🆘 Biết nhờ người lớn giúp'],
 leads:['Trước khi đăng, có một việc phải làm.','Gửi đúng người rồi, còn cần đúng lúc.','Em xét giúp mấy việc sau.','Một tin lạ vừa xuất hiện trong nhóm…','Mỗi chuyện ứng với một quy tắc. Em tìm nhé.','Em nhận ra việc không nên làm chứ?','Thêm một câu để nhớ thật kĩ.','Trên diễn đàn, nói về mình cũng phải cẩn thận.','Có lúc tin trên mạng làm em bực mình.','Nếu gặp lời đe dọa, em cần biết phải làm gì.','Câu cuối: vì sao phải nghĩ trước khi đăng?'],
 outro:'Em đã biết giữ an toàn. Còn một người bạn đặc biệt cần dùng cho đúng: AI!'},
{intro:'Lan nhờ AI viết bình luận rồi định gửi luôn. Nếu lời đó làm bạn buồn thì lỗi của ai?',
 goals:['💡 Dùng AI để gợi ý','👣 Làm đủ các bước','🙋 Chịu trách nhiệm khi gửi'],
 leads:['AI giúp được nhiều việc.','Nhưng AI không phải lúc nào cũng đúng.','Vì vậy mình cần làm theo từng bước.','Có việc dùng AI được, có việc tuyệt đối không.','Bây giờ em trả lời câu hỏi của Lan.'],
 outro:'Tuyệt vời! Em đã đi hết các bài. Mình cùng ôn lại để nhận cúp nhé!'},
{intro:'Đến chặng cuối rồi! Minh, Lan và Cú Bi cùng em ôn lại cả bài.',
 goals:['🧠 Nhớ lại điều đã học','🏆 Hoàn thành 8 thử thách'],
 leads:['Bắt đầu nào!','Em làm tốt lắm.','Tiếp tục nhé.','Gần được nửa đường rồi.','Qua nửa đường rồi!','Cố lên em.','Sắp về đích.','Câu cuối cùng!'],
 outro:'Em nhớ nhé: chọn đúng cách, nói lời đẹp, giữ an toàn và chịu trách nhiệm. 💖'}];
const guide=text=>div('guide',el('b',{textContent:'🦉'}),el('span',{textContent:text}));

const KEY='giao-tiep-so-baihoc', app=document.getElementById('app'), nav=document.getElementById('nav'), zoom=document.getElementById('zoom');
let done=LESSONS.map(()=>0); // số khối đã xong của mỗi hoạt động
try{const s=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(s))done=done.map((_,i)=>Math.min(Math.max(s[i]|0,0),LESSONS[i].blocks.length))}catch{}
const load=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
const store=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const save=()=>store(KEY,done);
function setReview(){
  let picks=load(KEY+'-on');
  if(!Array.isArray(picks)||picks.length!==8||!picks.every(k=>pool[k]))store(KEY+'-on',picks=draw());
  LESSONS[LESSONS.length-1].blocks=picks.map(k=>pool[k]);
}
const full=i=>done[i]===LESSONS[i].blocks.length;
const open=i=>i===0||full(i-1);

function el(tag,props,...kids){const e=Object.assign(document.createElement(tag),props);e.append(...kids);return e}
const div=(cls,...kids)=>el('div',{className:cls},...kids);
const btn=(text,fn,cls='')=>el('button',{type:'button',textContent:text,onclick:fn,className:cls});
const next=(text,fn)=>btn(text,fn,'big next');
function flash(b){b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad')}
function pic(name){
  const img=()=>el('img',{src:`hinh/${name}.webp`,alt:'Tranh minh họa'});
  const b=btn('',()=>{zoom.replaceChildren(btn('✖️ Đóng',()=>zoom.close(),'big'),img());zoom.showModal()},'pic');
  b.setAttribute('aria-label','Phóng to tranh');b.append(img());return b;
}

// Mỗi loại khối vẽ vào box, gọi ok() khi làm xong, say() để báo đúng/sai
const KINDS={
 warm(box,b,ok,say){
  const items=b.a.map((t,k)=>btn(t,()=>{
   if(b.ok&&!b.ok.includes(k)){flash(items[k]);return say(false)}
   items.forEach(x=>{x.disabled=true;x.classList.remove('bad')});items[k].classList.add(b.ok?'ok':'sel');ok()},'choice'));
  box.append(div('split',pic(b.img),div('opts',...items)));
  return()=>items.forEach((x,k)=>{x.disabled=true;if(b.ok?.includes(k))x.classList.add('ok')});
 },
 read(box,b,ok){
  const go=next('👌 Em hiểu rồi',()=>{go.disabled=true;ok()});
  box.append(div('split',Array.isArray(b.img)?div('row',...b.img.map(pic)):pic(b.img),
   el('ul',{},...b.list.map(([i,t])=>el('li',{},el('b',{textContent:i}),el('span',{textContent:t}))))),div('center',go));
  return()=>{go.disabled=true};
 },
 explore(box,b,ok){
  const seen=new Set(), panel=div('panel');panel.textContent='👆 Chạm vào từng thẻ ❓ để mở';
  const count=div('msg');
  const tabs=b.tabs.map(([icon,label,img,text,example],k)=>{const t=btn('',()=>{
    tabs.forEach(x=>x.classList.remove('on'));t.classList.add('on','seen');
    t.replaceChildren(el('b',{textContent:icon}),el('span',{textContent:label}));t.setAttribute('aria-label',label);
    panel.className=img?'panel has-pic':'panel';
    panel.replaceChildren(...(img?[pic(img)]:[]),div('',el('h3',{textContent:`${icon} ${label}`}),el('p',{textContent:text}),div('example',`🌟 Ví dụ: ${example}`)));
    const before=seen.size;seen.add(k);count.textContent=`👀 ${seen.size}/${b.tabs.length}`;
    if(before<b.tabs.length&&seen.size===b.tabs.length)ok()},'tab');
   t.append(el('b',{textContent:'❓'}));t.setAttribute('aria-label',`Thẻ bí mật số ${k+1}`);return t});
  box.append(div('tabs',...tabs),panel,count);
  return()=>{tabs.forEach((t,k)=>{const [icon,label]=b.tabs[k];seen.add(k);t.classList.add('seen');t.replaceChildren(el('b',{textContent:icon}),el('span',{textContent:label}));t.setAttribute('aria-label',label)});
   panel.textContent='👆 Chạm vào thẻ để xem lại';count.textContent=`👀 ${b.tabs.length}/${b.tabs.length}`};
 },
 one(box,b,ok,say){
  const picked=new Set(), many=b.ok.length>1;
  const items=shuffle(b.a.map((t,k)=>[t,k])).map(([t,k])=>{const x=btn(t,()=>{
    if(!many){picked.clear();picked.add(k);return check()}
    picked.has(k)?picked.delete(k):picked.add(k);x.classList.remove('bad');x.classList.toggle('sel');go.disabled=picked.size!==b.ok.length},'opt');
   x.dataset.k=k;x.dataset.ok=b.ok.includes(k)?'1':'';return x});
  const go=btn('✔️ Xong',()=>check(),'big check');go.disabled=true;
  const wrap=div(b.chat||b.reveal?'choices chat':'choices',...(b.chat?[div('bubble',b.chat)]:[]),div('opts',...items));
  const shot=div('shot');
  const ask=b.chat||b.reveal?div('ask','👇 Em hãy chạm vào 1 ô để chọn câu trả lời'):null;
  if(ask)wrap.children[wrap.children.length-1].before(ask);
  if(b.reveal)box.classList.add('side');
  box.append(wrap,...(many?[div('center',go)]:[]),shot);
  function solved(){
   items.forEach(x=>{x.disabled=true;x.classList.remove('sel','bad');if(x.dataset.ok)x.classList.add('ok')});go.disabled=true;
   if(ask)ask.textContent='🎯 Em đã chọn đúng!';if(b.reveal)shot.append(pic(b.reveal));
  }
  function check(){
   if(picked.size===b.ok.length&&b.ok.every(k=>picked.has(k))){
    solved();ok();
   }else{
    items.forEach(x=>{if(picked.has(+x.dataset.k)){x.classList.remove('sel');flash(x)}});picked.clear();go.disabled=true;say(false);
   }
  }
  return solved;
 },
 sort(box,b,ok,say){
  const rows=shuffle(b.rows);let k=0;
  const num=el('span',{className:'tag'}), card=div('panel'), count=div('msg');
  const dots=n=>{count.textContent='🟢'.repeat(n)+'⚪'.repeat(rows.length-n)};
  const choices=b.labels.map((label,v)=>{const x=btn(label,()=>{
    if(rows[k][1]!==v){flash(x);return say(false)}
    choices.forEach(c=>{c.disabled=true;c.classList.remove('bad')});x.classList.add('ok');dots(k+1);
    if(k+1===rows.length)return ok();
    say(true);go.hidden=false},'big choose');
   x.dataset.v=v;return x});
  // đứng lại ở câu vừa trả lời; học sinh tự bấm để sang câu mới
  const go=next('➡️ Câu tiếp theo',()=>{k++;go.hidden=true;say(null);choices.forEach(c=>{c.disabled=false;c.classList.remove('ok')});paint();
    card.classList.remove('fresh');void card.offsetWidth;card.classList.add('fresh')});
  go.hidden=true;
  function paint(){num.textContent=`Câu ${k+1}/${rows.length}`;card.textContent=rows[k][0];card.dataset.v=rows[k][1];dots(k)}
  paint();box.append(num,card,div('opts two',...choices),count,div('center',go));
  return()=>{num.textContent=`Câu ${rows.length}/${rows.length}`;card.textContent=`🏁 Em đã trả lời đúng ${rows.length} câu`;dots(rows.length);choices.forEach(c=>{c.disabled=true})};
 },
 match(box,b,ok,say){
  let sel=null,left=b.pairs.length;
  const nums=['1️⃣','2️⃣','3️⃣','4️⃣'], all=[];
  const pair=(items,num)=>items.forEach(y=>{y.classList.remove('sel','bad');y.classList.add('ok');y.disabled=true;y.dataset.num=num});
  const side=(col,s)=>div('',...shuffle(b.pairs.map((p,k)=>[p[col],k])).map(([t,k])=>{const x=btn(t,()=>{
    if(s==='L'){if(sel)sel.classList.remove('sel');sel=x;x.classList.remove('bad');x.classList.add('sel');return}
    if(!sel){flash(x);return}
    if(+sel.dataset.m!==k){flash(x);return say(false)}
    pair([sel,x],nums[b.pairs.length-left]);
    sel=null;if(--left)say(true);else ok()});
   x.dataset.m=k;x.dataset.side=s;all.push(x);return x}));
  const hint=el('p',{textContent:'👈 Chạm ô bên trái, rồi chạm ô bên phải 👉'});
  box.append(hint,div('cols',side(0,'L'),side(1,'R')));
  return()=>b.pairs.forEach((_,k)=>pair(all.filter(x=>+x.dataset.m===k),nums[k]));
 },
 order(box,b,ok,say){
  let k=0;const slots=b.steps.map((_,i)=>div('slot',`${i+1}.`));
  let mixed=shuffle(b.steps.map((t,i)=>[t,i]));
  if(mixed.every(([,i],n)=>i===n))mixed.reverse();
  const items=mixed.map(([t,i])=>{const x=btn(t,()=>{
    if(i!==k){flash(x);return say(false)}
    slots[k].textContent=`${k+1}. ${t}`;slots[k].classList.add('ok');x.hidden=true;x.disabled=true;
    items.forEach(c=>c.classList.remove('bad'));
    if(++k===b.steps.length)ok();else say(true)},'step');x.dataset.step=i;return x});
  const hint=el('p',{className:'hint',textContent:'👇 Chạm việc làm đầu tiên, rồi đến các việc tiếp theo'});
  box.append(div('slots',...slots),hint,div('opts steps',...items));
  return()=>{b.steps.forEach((t,n)=>{slots[n].textContent=`${n+1}. ${t}`;slots[n].classList.add('ok')});hint.hidden=true;items.forEach(x=>{x.hidden=true;x.disabled=true})};
 },
 mail(box,b,ok,say){
  let left=b.fields.length;
  const fills=[];
  const rows=b.fields.map(([label,choices,right])=>{
   const value=el('b',{textContent:'❔'});
   const items=choices.map((t,k)=>{const x=btn(t,()=>{
     if(k!==right){flash(x);return say(false)}
     value.textContent=t;list.hidden=true;items.forEach(c=>{c.disabled=true});
     if(!--left){send.disabled=false}say(true)},'field');x.dataset.ok=k===right?'1':'';return x});
   const list=div('opts',...items);
   fills.push(()=>{value.textContent=choices[right];list.hidden=true;items.forEach(c=>{c.disabled=true})});
   return div('',el('span',{textContent:`${label}: `}),value,list)});
  const send=next('📨 Gửi thư',()=>{send.disabled=true;ok()});send.disabled=true;
  box.append(div('mail',...rows),div('center',send));
  return()=>{fills.forEach(f=>f());send.disabled=true};
 }
};

let cur=0;
function drawNav(){
  nav.replaceChildren(...LESSONS.map((l,i)=>{
    const b=btn(open(i)?l.icon:'🔒',()=>show(i),'step-nav'+(i===cur?' now':full(i)?' full':''));
    b.disabled=!open(i);b.title=l.name;b.setAttribute('aria-label',`Hoạt động ${i+1}: ${l.name}`);return b}),
    btn('🔄',()=>{if(confirm('Xóa tiến độ và học lại từ đầu?')){done=done.map(()=>0);save();store(KEY+'-on',null);show(0)}},'reset'));
  nav.children[nav.children.length-1].setAttribute('aria-label','Học lại từ đầu');
}
const whyBox=t=>div('why',/^\p{Extended_Pictographic}/u.test(t)?t:`💡 ${t}`);
function show(i){
  cur=i;const lesson=LESSONS[i], total=lesson.blocks.length;
  document.documentElement?.style.setProperty('--c',lesson.color);
  if(i===LESSONS.length-1)setReview();
  store(KEY+'-xem',i);
  const bar=el('i',{}), count=el('small',{});
  const head=el('header',{},el('h1',{textContent:`${lesson.icon} ${lesson.name}`}),count,div('meter',bar));
  const flow=div('');
  const progress=()=>{bar.style.width=`${done[i]/total*100}%`;count.textContent=`Hoạt động ${i+1}/${LESSONS.length} · ⭐ ${done[i]}/${total}`};
  const story=GUIDE[i];
  const intro=el('section',{},guide(story.intro),el('h2',{textContent:'🎯 Học xong, em sẽ:'}),
    el('ul',{className:'goals'},...story.goals.map(t=>el('li',{textContent:t}))));
  intro.className='intro';
  app.replaceChildren(head,intro,flow);progress();drawNav();
  const add=n=>{
    const b=lesson.blocks[n], box=el('section',{}), msg=div('msg'), after=div('');
    msg.setAttribute('aria-live','polite');
    const names={warm:'🤔 Khởi động',read:'📖 Tìm hiểu',explore:'🔍 Khám phá'};
    box.append(guide(story.leads[n]),el('span',{className:'tag',textContent:names[b.t]||'✏️ Em làm thử'}),el('h2',{textContent:b.h}));
    let finished=false;
    const say=good=>{msg.textContent=good===null?'':good?'✅ Đúng rồi!':'🤔 Thử lại nhé!'};
    const ok=()=>{
      if(finished)return;finished=true;
      msg.textContent=b.t==='warm'&&!b.ok?'💬 Cảm ơn em!':'🎉 Giỏi quá!';
      if(b.why)after.append(whyBox(b.why));
      const first=done[i]===n;
      if(first){done[i]++;save();progress();drawNav()}
      if(n+1===total)return finish(flow,i);
      // chỉ mở khối mới ở lần làm đầu; khối làm lại không sinh trùng
      if(first){const go=next('⬇️ Tiếp tục',()=>{go.disabled=true;go.hidden=true;add(n+1).scrollIntoView()});after.append(div('center',go))}
    };
    const restore=KINDS[b.t](box,b,ok,say);
    box.append(msg,after);flow.append(box);
    if(n<done[i]){finished=true;restore();msg.textContent='✅ Em đã làm xong';if(b.why)after.append(whyBox(b.why))}
    return box;
  };
  // hiện các khối đã xong (để ôn lại) và khối đang học
  for(let n=0;n<=Math.min(done[i],total-1);n++)add(n);
  if(full(i))finish(flow,i);
  window.scrollTo(0,0);
  return !full(i)&&done[i]>0?flow.children[done[i]]:null;
}
function finish(flow,i){
  const last=i===LESSONS.length-1;
  const box=el('section',{},guide(GUIDE[i].outro),el('h2',{textContent:last?'🏆 Em đã học xong cả bài!':'🎊 Xong hoạt động! Đã mở khóa 🔓'}),
    div('center',last?btn('🗺️ Học lại hoạt động đầu',()=>show(0)):next('Hoạt động tiếp ➡️',()=>show(i+1))));
  box.className='end';flow.append(box);
}
// mở lại đúng bài đang xem, cuộn tới phần đang làm dở
const saved=load(KEY+'-xem'), firstOpen=done.findIndex((_,i)=>!full(i));
const resume=show(Number.isInteger(saved)&&LESSONS[saved]&&open(saved)?saved:Math.max(firstOpen,0));
if(resume){history.scrollRestoration='manual';addEventListener('load',()=>resume.scrollIntoView({behavior:'instant'}))}
