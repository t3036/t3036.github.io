/* Sáu ngày chăm Mầm. Mỗi ngày là chuỗi bước:
   thu  = bấm thử từng thẻ, nhìn Mầm thay đổi     chia = xếp từng cái vào một trong hai loại
   hoi  = quyết định giúp Mầm, sai thì chọn lại    chot = điều cần nhớ: kéo [từ] vào chỗ trống, đủ ba câu thì Mầm mọc lá
   Cảnh (canh.js) là hàm để vẽ theo số lá hiện có; mam('…') lấy trạng thái trong mam.js. */
const CACH={v:'Phần mềm diệt Virus',m:'Mật khẩu mạnh',r:'Cài đặt quyền riêng tư'};
/* Ba lần xây: đúng thì hiện phần vừa xây, sai thì nói vì sao chưa chặn được */
const xay=(k,co,kc,h,dung,sai,tiep)=>({l:'hoi',kc,h,p:'Em bấm vào một cách bảo vệ nhé!',dau:()=>nha(co,k,mam('ngong')),tiep,
  y:Object.keys(CACH).map(c=>c===k?[CACH[c],1,()=>nha([...co,k],k,mam('yen'),1),...dung]:[CACH[c],0,()=>nha([...new Set([...co,c])],k,mam('lung'),-1),'Chưa chặn được!',sai[c]])});

/* Mầm kể 1, 2 rồi 3 điều cho người lạ: hồn nhiên, thấy ngờ ngợ, rồi giật mình che miệng */
const KE=['binh','vui','nghi','lo'];

const NGAY=[
{ten:'Chăm Mầm',mau:['#d7efc3','#b7dd9b','#3c6b3f']},

{ten:'Ngày 1. Mầm xem gì?',mau:['#c1e0f4','#9dc9e5','#33647f'],buoc:[
 {l:'thu',kc:'Mầm rất hay bắt chước. Hôm nay Mầm muốn xem gì đó trên mạng.',h:'Xem xong mỗi thứ, Mầm sẽ thay đổi thế nào?',p:'Em bấm từng thẻ cho Mầm xem thử, rồi nhìn Mầm nhé!',dau:()=>san(chonXem(),mam('thich')),tiep:'Xếp loại giúp Mầm',
  y:[['Video dạy vẽ rồng',()=>san(chieuVe(),mam('cham',{truoc:giayRong+butSap,mu:lemMau})),'Mầm vẽ theo được một con rồng!'],
     ['Video dạy làm bánh',()=>san(chieuBanh(),mam('khoe',{truoc:banhMam,mu:muBep})),'Mầm làm được một cái bánh Cupcake!'],
     ['Video sáng chế mô hình',()=>san(chieuRobot(),mam('thich',{truoc:robotMam+tuocVit,tay:'cam gio'})),'Mầm ráp được một chú robot!'],
     ['Trò chơi giáo dục',()=>san(chieuTroChoi(),mam('sangda',{truoc:demHat})),'Mầm vừa chơi vừa học thêm điều mới!'],
     ['Video đánh nhau',()=>san(vidDanhNhau(),mam('cau'),nam(318,396,.84,1)),'Mầm cáu gắt, đòi đánh bạn Nấm. Lá của Mầm nhọn như gai!'],
     ['Phòng Chat rủ nhau ghét bạn khác',()=>san(chatXau(),mam('ghet'),nam(318,396,.84,0)),'Mầm bắt đầu ghét bạn khác mình. Mầm khép lá, quay lưng với bạn Nấm!']]},
 {l:'chia',kc:'Em thấy rồi đó: Mầm xem gì thì làm theo cái đó.',h:'Nếu Mầm xem cái này thì an toàn hay không an toàn?',p:'Đọc tên trên màn hình, rồi chọn giúp Mầm nhé!',nh:['An toàn','Không an toàn'],ic:['khien','cam'],goi:'Nếu Mầm bắt chước cái này thì có lợi hay có hại?',tiep:'Điều cần nhớ',
  y:[[['Trang Web đố vui','về địa lí'],0,'Đố vui giúp Mầm biết thêm về các vùng đất.','dia-cau','web','#cfe6f3'],
     [['Phòng Chat bàn','chuyện đánh nhau'],1,'Chỉ đọc chuyện bạo lực thôi cũng làm Mầm dễ cáu theo.','chat','chat','#d9b6c4'],
     [['Blog cô giáo','giới thiệu sách'],0,'Cô giáo chọn sách hay để Mầm đọc.','sach','web','#fbe6b0'],
     [['Video rủ làm','trò nguy hiểm'],1,'Mầm hay bắt chước, nên có thể làm theo rồi bị thương.','van-truot','video','#d5cfe6']]},
 {l:'chot',h:'Mình xem gì, mình dễ nghĩ theo cái đó',y:['[An toàn]: dạy vẽ, nấu ăn, sáng chế mô hình, trò chơi giáo dục.','[Không an toàn]: nội dung bạo lực hoặc cổ vũ bạo lực, dù là Video hay phòng Chat.','Trên mạng có cả chuyện thật và chuyện [không thật]. Đừng tin hết!']}]},

{ten:'Ngày 2. Video tự chạy',mau:['#f6d2c5','#e7b0a0','#8f4636'],buoc:[
 {l:'hoi',kc:'Mầm xem xong bài vẽ. Máy tự chạy sang video đánh nhau. Mầm không hề bấm vào!',h:'Mầm lỡ thấy video xấu. Em giúp Mầm làm gì?',p:'Em bấm vào việc Mầm nên làm nhé!',dau:()=>san(vidXau(),mam('so')),tiep:'Điều cần nhớ',
  y:[['Mở lại xem có đúng là video xấu không',0,()=>san(vidXau(),mam('nap')),'Mầm sợ hơn rồi!','Thấy không ổn là đủ, khỏi cần xem lại.'],
     ['Tắt đi, rồi kể với người lớn',1,meOm,'Đúng rồi! Kể ra là Mầm hết sợ.','Mẹ không la Mầm đâu, vì Mầm không có lỗi.'],
     ['Giấu đi, kể ra sẽ bị la',0,()=>san(may('<rect width="340" height="236" fill="#59616f"/><path d="M0,0H130L30,236H0Z" fill="#fff" opacity=".08"/>'),mam('buon')),'Mầm ôm nỗi sợ một mình, lá héo dần.','Lỡ thấy video xấu có phải lỗi của Mầm đâu!']]},
 {l:'chot',anh:'noi-dung-xau.jpg',h:'Lỡ thấy nội dung xấu không phải lỗi của em',y:['Thấy nội dung xấu thì [tắt đi], đừng mở lại.','Kể với [ba mẹ hoặc thầy cô]. Em sẽ không gặp rắc rối.','Đọc nhiều nội dung [thù địch] (ghét bỏ người khác) có thể làm em khó chấp nhận người khác mình.']}]},

{ten:'Ngày 3. Gửi tên đi',mau:['#d2eac6','#b2d6a2','#3c6b3f'],buoc:[
 {l:'thu',kc:'Mầm phải gửi tên thì mới tải được mẫu tô màu. Có người xấu đang rình trên đường gửi!',h:'Gửi qua trang nào thì người xấu đọc được tên của Mầm?',p:'Em bấm gửi thử cả hai trang, rồi nhìn gói tin nhé!',dau:()=>san(mauTo(),mam('binh'),dat(170,440,.62,bong())),tiep:'Xem các địa chỉ khác',
  y:[['Gửi qua trang http://',()=>san(goiTin(0),mam('lo')),'Gói tin để hở. Người xấu đọc được: “Tên: Mầm”!'],
     ['Gửi qua trang <span class="lien">http<b class="chu-s noi">s</b>://</span>',()=>san(goiTin(1),mam('yen')),'Gói tin đã khóa, gọi là mã hóa. Người xấu không đọc được gì!']]},
 {l:'chia',kc:'Khóa thông tin lại như vậy gọi là mã hóa.',h:'Trang có địa chỉ này có khóa thông tin gửi đi không?',p:'Nhìn phần đầu của địa chỉ, rồi chọn giúp Mầm nhé!',nh:['Có khóa','Không khóa'],ic:['khoa','ho'],man:(y,m,ok)=>san(trangDiaChi(y[0][0],ok),m,'',y[0][0]),goi:'Tìm xem ngay sau chữ http có <span class="lien">chữ <b class="chu-s">s</b></span> không nhé.',tiep:'Gặp một trang lạ',
  y:[[['https://hocve'],0,'Có <span class="lien">chữ <b class="chu-s">s</b></span> sau http: thông tin được khóa lại.'],
     [['http://choigame'],1,'Chỉ có http, thiếu <span class="lien">chữ <b class="chu-s">s</b>:</span> thông tin để hở.'],
     [['http://quatang'],1,'Thiếu <span class="lien">chữ <b class="chu-s">s</b></span> nên không khóa.'],
     [['https://thuvien'],0,'Có <span class="lien">http<b class="chu-s">s</b></span> là có khóa.']]},
 {l:'hoi',kc:'Một trang lạ có <span class="lien">http<b class="chu-s">s</b></span> và ổ khóa. Trang đó hỏi: “Nhà bạn ở đâu?”',h:'Trang này có ổ khóa rồi. Mầm có nên điền địa chỉ nhà không?',p:'Em bấm vào việc Mầm nên làm nhé!',dau:()=>san(hoiNha(),mam('nghi')),tiep:'Điều cần nhớ',
  y:[['Điền luôn, vì có ổ khóa',0,()=>san(hoiNha(1),mam('lo'),dat(170,428,.72,bong())),'Khoan! Người nhận có thể là người xấu.','Ổ khóa giữ thông tin trên đường đi, chứ không cho biết trang này là của ai.'],
     ['Hỏi người lớn trước',1,meXem,'Đúng rồi! Trang lạ thì hỏi người lớn.','Mẹ sẽ xem trang này là của ai, có cần điền địa chỉ không.']]},
 {l:'chot',anh:'trang-https.jpg',h:'<span class="lien">http<b class="chu-s">s</b></span> và biểu tượng ổ&nbsp;khóa',y:['Có <span class="lien">http<b class="chu-s">s</b></span> là trang Web bảo mật: thông tin em gửi được [mã hóa].','Gặp trang lạ thì vẫn phải [hỏi người lớn].','Có trình duyệt mới không còn hiện [hình ổ khóa].']}]},

{ten:'Ngày 4. Thư của người lạ',mau:['#c1e9eb','#9cd6da','#256a70'],buoc:[
 {l:'thu',kc:'Ting! Có thư báo Mầm được tặng quà. Mầm thích lắm!',h:'Lá thư này có chỗ nào đáng nghi?',p:'Em bấm từng nút để soi từng chỗ trong thư nhé!',dau:()=>san(thuLa(),mam('thich')),tiep:'Mầm nên làm gì?',
  y:[['Người gửi',()=>san(thuLa('gui'),mam('ngo',{truoc:kinhLup})),'“Quà Tặng 88” là ai? Mầm không quen ai tên này.'],
     ['Tệp đính kèm',()=>san(thuLa('tep'),mam('ngo',{truoc:kinhLup})),'Tệp “qua-tang”: không biết bên trong giấu cái gì.'],
     ['Liên kết',()=>san(thuLa('link'),mam('ngo',{truoc:kinhLup})),'“Bấm vào đây”: không biết sẽ bị dẫn tới trang nào.']]},
 {l:'hoi',kc:'Người gửi lạ, tệp lạ, liên kết cũng lạ.',h:'Mầm nên làm gì với lá thư này?',p:'Em bấm vào việc an toàn nhất nhé!',dau:()=>san(thuLa(),mam('nghi')),tiep:'Trong tệp có gì vậy?',
  y:[['Mở tệp ra xem thử',0,()=>san(tranhHong(),mam('benh')),'Ôi! Virus chui ra, làm hỏng tranh, gặm cả lá Mầm.','Tệp lạ có thể giấu thứ gây hại bên trong.'],
     ['Hỏi lại người gửi xem có an toàn không',0,()=>san(tinNhan('Hộp thư của Mầm','Quà Tặng 88',['An toàn mà,','mở đi!']),mam('du')),'Người xấu nào mà chẳng nói “an toàn”!','Mầm nên hỏi người mình quen và tin được.'],
     ['Dừng lại, nói với người lớn',1,meXoa,'Đúng rồi! Dừng lại là an toàn nhất.','Mẹ xem rồi xóa lá thư. Máy tính không sao cả.']]},
 {l:'thu',kc:'May quá, Mầm không mở tệp. Mẹ kể cho Mầm nghe thứ hay giấu trong tệp lạ.',h:'Nếu lỡ mở tệp lạ thì máy tính sẽ bị gì?',p:'Em bấm từng cái tên để xem nhé!',dau:()=>san(tepKin(),mam('nghi')),tiep:'Điều cần nhớ',
  y:[['Virus',()=>san(tranhHong(),mam('ngac')),'Virus chui vào máy, làm hỏng tranh và lây sang tệp khác.'],
     ['Ransomware',()=>san(tranhKhoa(),mam('tiec')),'Ransomware khóa hết tệp lại, rồi đòi tiền mới mở.']]},
 {l:'chot',anh:'thu-doc-hai.png',h:'Phần mềm độc hại',y:['Phần mềm độc hại là tên chung của [Virus, Ransomware] và tất cả các mối đe dọa máy tính khác.','[Tệp và liên kết] trong thư lạ có thể mang phần mềm độc hại vào máy.','Gặp thư lạ: dừng lại, [đừng bấm], nói với người lớn.']}]},

{ten:'Ngày 5. Bạn trong phòng Chat',mau:['#dbcfef','#bfafde','#5f4b8b'],buoc:[
 {l:'thu',kc:'“Rồng Lửa 99” làm quen với Mầm trong phòng Chat. Mầm chưa gặp bạn này bao giờ.',h:'Nếu Mầm kể hết thì người lạ biết được những gì?',p:'Em bấm từng câu Mầm kể, rồi nhìn cuốn sổ của người lạ nhé!',dau:()=>san(soTay([]),mam('binh')),tiep:'Người lạ hỏi tiếp',
  y:[['“Mình tên Mầm”',d=>san(soTay(d),mam(KE[d.length])),'Người lạ ghi ngay tên của Mầm vào sổ.','ten'],
     ['“Mình học trường Lá Non”',d=>san(soTay(d),mam(KE[d.length])),'Giờ người lạ biết Mầm học ở đâu.','truong'],
     ['“Nhà mình gần chợ”',d=>san(soTay(d),mam(KE[d.length])),'Người lạ biết cả chỗ Mầm ở!','nha']],
  het:'Đủ tên, trường, nhà: người lạ có thể tìm tới tận nơi!'},
 {l:'hoi',kc:'Rồng Lửa 99 nhắn: “Gửi hình của bạn cho mình nhé!”',h:'Người lạ xin hình của Mầm. Mầm nên làm gì?',p:'Em bấm vào việc an toàn nhất nhé!',dau:()=>san(tinNhan('Phòng Chat','Rồng Lửa 99',['Gửi hình của bạn','cho mình nhé!']),mam('nghi')),tiep:'Điều cần nhớ',
  y:[['Không trả lời, đưa người lớn xem',1,meChan,'Đúng rồi! Mẹ giúp Mầm chặn người lạ.','Từ giờ Rồng Lửa 99 không nhắn cho Mầm được nữa.'],
     ['Gửi luôn, vì chỉ Chat chứ đâu có gặp',0,()=>san(tinNhan('Phòng Chat','Rồng Lửa 99',['Có hình rồi,','mai gặp nhé!'],dat(170,424,.72,bong())+anhMam),mam('so')),'Người lạ có hình rồi đòi gặp Mầm!','Chỉ Chat thôi vẫn có thể gặp nguy hiểm.'],
     ['Hỏi bạn ấy có phải người tốt không',0,()=>san(tinNhan('Phòng Chat','Rồng Lửa 99',['Mình tốt lắm,','tin mình đi!']),mam('du')),'Người xấu cũng nói mình tốt!','Hỏi người lạ thì không biết được sự thật.']]},
 {l:'chot',anh:'nguoi-la.png',h:'Người lạ trên mạng vẫn là người lạ',y:['Nói chuyện với người lạ trong phòng Chat [không an toàn], dù không gặp mặt.','Đừng kể [tên trường, địa chỉ], số điện thoại, đừng gửi hình.','Đưa tin nhắn cho [người lớn] xem.']}]},

{ten:'Ngày 6. Xây nhà cho Mầm',mau:['#fce7ae','#f9d472','#7d5a10'],buoc:[
 xay('v',[],'Mầm lớn rồi, cần một ngôi nhà an toàn. Virus đang tới gần!','Cách nào chặn được Virus và phần mềm độc hại?',['Xây được tường kính rồi!','Phần mềm diệt Virus là chương trình cài trong máy tính để chống phần mềm độc hại.'],{m:'Mật khẩu giữ tài khoản, chứ không đuổi được Virus.',r:'Quyền riêng tư chọn ai được xem trang của mình, chứ không đuổi được Virus.'},'Xem ai tới nữa'),
 xay('m',['v'],'Kẻ xấu đang đoán mật khẩu để mở cửa nhà Mầm.','Cách nào làm kẻ xấu không đoán ra được?',['Cửa đã khóa chắc rồi!','Mật khẩu càng khó đoán thì tài khoản càng an toàn.'],{v:'Phần mềm diệt Virus không cản được người ngồi đoán mật khẩu.',r:'Đoán trúng mật khẩu là kẻ xấu vào được, quyền riêng tư không cản kịp.'},'Thử vài mật khẩu'),
 {l:'chia',kc:'Mầm sinh năm 2017, đang chọn mật khẩu cho cửa nhà.',h:'Mật khẩu này mạnh hay yếu?',p:'Mầm sinh năm 2017. Kẻ xấu có dễ đoán ra mật khẩu này không?',nh:['Mạnh','Yếu'],ic:['khien','nut'],goi:'Thử làm kẻ xấu xem, có đoán ra được không?',tiep:'Còn trang cá nhân thì sao?',man:(y,m,ok)=>nha(['v','m'],'',m,0,ok&&y[1])+`<b class="mk">${y[0].join(' ')}</b>`,
  y:[[['123456'],1,'Rất nhiều người dùng mật khẩu này, kẻ xấu thử là trúng.'],
     [['mam2017'],1,'Đó là tên và năm sinh của Mầm, người quen đoán ra ngay.'],
     [['Rau#7Tim!Bay'],0,'Trộn chữ cái, số và kí hiệu nên rất khó đoán.'],
     [['Một mật khẩu cho mọi tài khoản'],1,'Lộ một chỗ là mất hết. Mỗi tài khoản cần một mật khẩu riêng.']]},
 {l:'thu',kc:'Đây là trang cá nhân của Mầm trên mạng xã hội. <span class="lien">Cài đặt quyền riêng tư</span> là chỗ chọn ai được xem trang này.',h:'Mỗi mức cho ai xem trang của Mầm?',p:'Em bấm từng mức, rồi nhìn xem ai thấy hình của Mầm nhé!',dau:()=>san(riengTu(),mam('binh')),tiep:'Về nhà Mầm',
  y:[['Mọi người',()=>san(riengTu(0),mam('lo')),'Mọi người: ai cũng xem được, cả người lạ!'],
     ['Bạn bè',()=>san(riengTu(1),mam('vui')),'Bạn bè: bạn Nấm quen Mầm nên xem được, người lạ thì không.'],
     ['Chỉ mình tôi',()=>san(riengTu(2),mam('yen')),'Chỉ mình tôi: ngoài Mầm ra, không ai xem được.']]},
 xay('r',['v','m'],'Người lạ đứng ngoài nhìn vào, xem hết trang cá nhân của Mầm.','Cách nào giúp Mầm chọn ai được xem trang của mình?',['Có rèm cửa rồi!','Cài đặt quyền riêng tư giống rèm cửa: em chọn ai được xem trang của mình.'],{v:'Người lạ đâu phải Virus, phần mềm diệt Virus không che trang giúp Mầm.',m:'Trang đang mở cho mọi người thì không cần mật khẩu cũng xem được.'},'Điều cần nhớ'),
 {l:'chot',anh:'la-chan.png',h:'Ngôi nhà an toàn của Mầm',y:['Tường kính: [phần mềm diệt Virus], bảo vệ máy tính khỏi phần mềm độc hại.','Khóa cửa: [mật khẩu mạnh], mỗi tài khoản một mật khẩu.','Rèm cửa: [cài đặt quyền riêng tư], chọn ai được xem trang của mình, giúp bảo vệ danh tính trên mạng xã hội.']}]},

{ten:'Mầm nở hoa',mau:['#fcd9bf','#f8bc8f','#93492a']},
{ten:'Vận dụng',mau:['#cbddf3','#a9c4e5','#3a5a8a']}
];
