// minitests (tùy chọn): danh sách Minitest, hiện ở phần riêng bên dưới nếu có link.
// thuchanhword, thuchanhexcel (tùy chọn): phần "Thực hành Word" / "Thực hành Excel", cùng định dạng.
// chude (tùy chọn): phần "Ôn theo chủ đề", cùng định dạng.
// baihoc (tùy chọn): phần "Bài học" (tách riêng khỏi bài ôn luyện), cùng định dạng.
// Mỗi bài: ['Tên bài', 'link', 'ghi chú bài học (tùy chọn, chỉ hiện nếu có)']. Tên '' thì hiện "Bài ôn N"; link '' = chưa có (7 bài).
var ON_TAP = {
  spark1: { ten: 'SPARK Level 1', tai: 'https://drive.google.com/drive/folders/1u6SQvgswefPCEqlBE-VgtfwLnkDBbqf4?usp=drive_link', tests: [
    ['', 'https://server1-ic3.netlify.app/bai-kiem-tra-hoc-sinh-spark-lv1-can-ban-ve-cong-nghe-munqfhp207o4.html'],
    ['', 'https://tinhoc247.github.io/ic3-spark-lv1/bai-kiem-tra-hoc-sinh-spark-lv1-an-toan-va-bao-mat-mvac5zpz6c3l.html'],
    ['', 'https://tinhoc247.github.io/ic3-spark-lv1/bai-kiem-tra-hoc-sinh-spark-lv1-quan-ly-thong-tin-mvt0ftsteq4u.html'],
    ['', 'https://tinhoc247.github.io/ic3-spark-lv1/bai-kiem-tra-hoc-sinh-spark-lv1-sang-tao-noi-dung-mwxbn9esuu0l.html'],
    ['', 'https://server1-ic3.netlify.app/bai-kiem-tra-hoc-sinh-spark-lv1-cong-dan-so-mxoeg54o1adf.html'],
    // ['', 'https://server1-ic3.netlify.app/bai-kiem-tra-hoc-sinh-spark-lv1-giao-tiep-ki-thuat-so-mxoeh2mwtiic.html'],
    ['', '']
  ] , minitests: [
    ['Minitest 1', 'https://wit.id.vn/20262027/TiH/Spark1_Class3/BAI1/'],
    ['Minitest 2', 'https://wit.id.vn/20262027/TiH/Spark1_Class3/BAI2/'],
    ['Minitest 3', 'https://wit.id.vn/20262027/TiH/Spark1_Class3/BAI3/'],
    ['Minitest 4', 'https://wit.id.vn/20262027/TiH/Spark1_Class3/BAI4/']
  ] },
  spark2: { ten: 'SPARK Level 2', tai: 'https://drive.google.com/drive/folders/15uIfllDedxTDwMYGiz_3px-ZYbl_HcPT?usp=drive_link', tests: [
    ['', 'https://server2-ic3.netlify.app/bai-kiem-tra-hoc-sinh-spark-lv2-can-ban-ve-cong-nghe-mugnjayd2ayh.html'],
    ['', 'https://tinhoc247.github.io/ic3-spark-lv2/bai-kiem-tra-hoc-sinh-spark-lv2-quan-ly-thong-tin-mvachx9gs8cx.html'],
    ['', 'https://tinhoc247.github.io/ic3-spark-lv2/bai-kiem-tra-hoc-sinh-spark-lv2-sang-tao-noi-dung-mw8wwhj7hwrh.html'],
    ['', 'https://tinhoc247.github.io/ic3-spark-lv2/bai-kiem-tra-hoc-sinh-spark-lv2-cong-dan-so-mwosz0k5lnjn.html'],
    ['', 'https://tinhoc247.github.io/ic3-spark-lv2/bai-kiem-tra-hoc-sinh-spark-lv2-giao-tiep-ki-thuat-so-mwxboqngyquy.html'],
    ['', 'https://server2-ic3.netlify.app/bai-kiem-tra-hoc-sinh-spark-lv2-cong-tac-mxoejhefsnlt.html'],
    ['', 'https://server2-ic3.netlify.app/bai-kiem-tra-hoc-sinh-spark-lv2-an-toan-va-bao-mat-mxoek8jse4vx.html']
  ] , minitests: [
    ['Minitest 1', 'https://wit.id.vn/20262027/TiH/Spark2_Class4/BaiOnSo1/'],
    ['Minitest 2', 'https://wit.id.vn/20262027/TiH/Spark2_Class4/BaiOnSo2/'],
    ['Minitest 3', 'https://wit.id.vn/20262027/TiH/Spark2_Class4/BaiOnSo3/'],
    ['Minitest 4', 'https://wit.id.vn/20262027/TiH/Spark2_Class4/BaiOnSo4/']
  ] },
  spark3: { ten: 'SPARK Level 3', tai: 'https://drive.google.com/drive/folders/1NwCZqbz4oUI6waxidgivKi-OFnaM2WPx?usp=drive_link', tests: [
    // Tạm ẩn 7 bài ôn: bỏ dấu // để hiện lại.
    // ['', 'https://server3-ic3.netlify.app/bai-on-luyen-hoc-sinh-spark-lv3-can-ban-ve-cong-nghe-muajzpmcmpsb.html'],
    // ['', 'https://server3-ic3.netlify.app/bai-kiem-tra-hoc-sinh-spark-lv3-quan-ly-thong-tin-muqm0yl9m42x.html'],
    // ['', 'https://tinhoc247.github.io/ic3-spark-lv3/bai-kiem-tra-hoc-sinh-spark-lv3-cong-dan-so-mvacoju8i4pl.html'],
    // ['', 'https://tinhoc247.github.io/ic3-spark-lv3/bai-kiem-tra-hoc-sinh-spark-lv3-sang-tao-noi-dung-mvqsda7yzrdu.html'],
    // ['', 'https://tinhoc247.github.io/ic3-spark-lv3/bai-kiem-tra-hoc-sinh-spark-lv3-giao-tiep-ki-thuat-so-mvt0kmvvozfa.html'],
    // ['', 'https://tinhoc247.github.io/ic3-spark-lv3/bai-kiem-tra-hoc-sinh-spark-lv3-cong-tac-mw1rwcna0p55.html'],
    // ['', 'https://tinhoc247.github.io/ic3-spark-lv3/bai-kiem-tra-hoc-sinh-spark-lv3-an-toan-va-bao-mat-mwile8poyi1j.html']
  ], chude: [
    ['Chủ đề 1', 'https://nttv992.github.io/ic3/quiz.html?q=splv3_cd1', 'Cơ bản về công nghệ'],
    ['Chủ đề 2', 'https://nttv992.github.io/ic3/quiz.html?q=splv3_cd2', 'Công dân số'],
    ['Chủ đề 3', 'https://nttv992.github.io/ic3/quiz.html?q=splv3_cd3', 'Quản lý thông tin'],
    ['Chủ đề 4', 'https://nttv992.github.io/ic3/quiz.html?q=splv3_cd4', 'Sáng tạo nội dung'],
    ['Chủ đề 5', 'https://nttv992.github.io/ic3/quiz.html?q=splv3_cd5', 'Giao tiếp kỹ thuật số'],
    ['Chủ đề 6', 'https://nttv992.github.io/ic3/quiz.html?q=splv3_cd6', 'Cộng tác'],
    ['Chủ đề 7', 'https://nttv992.github.io/ic3/quiz.html?q=splv3_cd7', 'An toàn và bảo mật']
  ], minitests1: [
    ['Test 1', 'https://nttv992.github.io/ic3/quiz.html?q=splv3_t1'],
    ['Test 2', 'https://nttv992.github.io/ic3/quiz.html?q=splv3_t2'],
    ['Test 3', 'https://nttv992.github.io/ic3/quiz.html?q=splv3_t3']
  ], minitests: [
    ['Test 1', 'https://wit.id.vn/20262027/TiH/Spark3_Class5/BaiOnSo1/'],
    ['Test 2', 'https://wit.id.vn/20262027/TiH/Spark3_Class5/BaiOnSo2/'],
    ['Test 3', 'https://wit.id.vn/20262027/TiH/Spark3_Class5/BaiOnSo3/'],
    ['Ngẫu nhiên', 'https://wit.id.vn/20262027/TiH/Spark3_Class5/BaiOnSo4/']
  ], trochoi: [
    ['Bay tới mặt trăng', 'https://snowt.tuyethn3136.workers.dev/products/bay-toi-mat-trang/']
  ] },
  gs61:   { ten: 'GS6 Level 1', tai: 'https://drive.google.com/drive/u/1/folders/1f3yelu5x2Vu2cnZmChQHKFB4G45Q7Xbv', tests: [
    ['Ôn tập 1 - Test 1', 'https://server4-ic3.netlify.app/bai-on-luyen-hoc-sinh-gs6-lv1-can-ban-ve-cong-nghe-test-1-can-ban-ve-cong-nghe-test-2-mvp1tsxb6a21-T1.html', 'Bài 01 đến 11'],
    ['Ôn tập 1 - Test 2', 'https://server4-ic3.netlify.app/bai-on-luyen-hoc-sinh-gs6-lv1-can-ban-ve-cong-nghe-test-1-can-ban-ve-cong-nghe-test-2-mvp1tsxb6a21-T2.html', 'Bài 01 đến 11'],
    ['Ôn tập 2', 'https://server4-ic3.netlify.app/bai-on-luyen-hoc-sinh-gs6-lv1-quan-ly-thong-tin-mwbvu7anuonc.html', 'Bài 12 đến 13'],
    ['Ôn tập 3 ', 'https://server4-ic3.netlify.app/bai-on-luyen-hoc-sinh-gs6-lv1-cong-dan-so-mwls5azrj5s3.html', 'Bài 14 đến 15'],
    ['Ôn tập 4', 'https://server4-ic3.netlify.app/bai-on-luyen-hoc-sinh-gs6-lv1-giao-tiep-ki-thuat-so-mx5u1akai4w0.html', 'Bài 16 đến 18'],
    ['', '']
  ], baihoc: [
    ['Bài 19', '../lessons/level1/bai-19/index.html', 'Sự cần thiết của bảo mật thông tin'],
    ['Bài 20', '../lessons/level1/bai-20/index.html', 'Các mối nguy hiểm khi sử dụng công nghệ kĩ thuật số'],
    ['Bài 21', '../lessons/level1/bai-21/index.html', 'Cách phòng chống rủi ro khi sử dụng công nghệ kĩ thuật số'],
    ['Bài 22', '../lessons/level1/bai-22/index.html', 'Tìm hiểu công nghệ thu thập dữ liệu'],
    ['Bài 23', '../lessons/level1/bai-23/index.html', 'Máy tính và sức khỏe']
  ] },
  gs62:   { ten: 'GS6 Level 2', tests: [
    // ['Ôn tập 1 - Test 1', 'https://server5-ic3.netlify.app/bai-on-luyen-hoc-sinh-gs6-lv2-can-ban-ve-cong-nghe-mw1i45b2axov-T1.html', 'Bài 01 đến 07'],
    // ['Ôn tập 1 - Test 2', 'https://server5-ic3.netlify.app/bai-on-luyen-hoc-sinh-gs6-lv2-can-ban-ve-cong-nghe-mw1i45b2axov-T2.html', 'Bài 01 đến 07'],
    // ['Ôn tập 2', 'https://server5-ic3.netlify.app/bai-on-luyen-hoc-sinh-gs6-lv2-giao-tiep-ki-thuat-so-mwyg02vf5gol.html', 'Bài 08 đến 09'],
    // ['Ôn tập 3 - Test 1', 'https://server5-ic3.netlify.app/bai-on-luyen-hoc-sinh-gs6-lv2-cong-dan-so-mxfi1eoylo6c-T1.html', 'Bài 10 đến 11'],
    ['Ôn tập 3 - Test 2', 'https://server5-ic3.netlify.app/bai-on-luyen-hoc-sinh-gs6-lv2-cong-dan-so-mxfi1eoylo6c-T2.html', 'Bài 10 đến 11'],
    ['', ''],
    ['', '']
  ], thuchanhword: [
    // ['Thực hành Word', 'https://snowt.tuyethn3136.workers.dev/products/msoffice/word/word-simulator'],
    ['Header và Footer', 'https://snowt.tuyethn3136.workers.dev/products/msoffice/word/word-project.html?da=2'],
    ['Style và mục lục', 'https://snowt.tuyethn3136.workers.dev/products/msoffice/word/word-project.html?da=3'],
    ['Track Changes', 'https://snowt.tuyethn3136.workers.dev/products/msoffice/word/word-project.html?da=4'],
  ], thuchanhexcel: [
    ['Tính năng Macro', 'https://snowt.tuyethn3136.workers.dev/products/msoffice/excel/excel-macro'],
  ] },
  gs63:   { ten: 'GS6 Level 3', tests: [
    ['', ''],
    ['', ''],
    ['', ''],
    ['', ''],
    ['', ''],
    ['', ''],
    ['', '']
  ] }
};
var ALIAS = { 'level-1': 'gs61', 'level-2': 'gs62', 'level-3': 'gs63',
  'spark-level-1': 'spark1', 'spark-level-2': 'spark2', 'spark-level-3': 'spark3' };
var id = location.search.replace(/^\?(c=)?/, '').split('&')[0];
id = ALIAS[id] || id;
var cf = ON_TAP[id] || ON_TAP.spark1;
document.getElementById('trang').className = 'on-tap chuong-trinh muc-' + (ON_TAP[id] ? id : 'spark1');
document.getElementById('tieu-de').textContent = 'Ôn tập ' + cf.ten;
document.title = 'Ôn tập ' + cf.ten + ' — IC3 GS6';
document.getElementById('tai-lieu').href = cf.tai || '#';
var muc = ON_TAP[id] ? id : 'spark1';
function veThe(luoi, ds, tenMacDinh, icon, lop) {
  ds.forEach(function (t, i) {
    var name = t[0], href = t[1], note = t[2] || '';
    if (!href) return;
    var d = document.createElement('a');
    d.className = 'the-cap-do ' + muc + (lop ? ' ' + lop + ' ' + lop + '-' + (i % 4 + 1) : '');
    d.href = href; d.target = '_blank'; d.rel = 'noopener';
    d.innerHTML = '<span class="the-icon" aria-hidden="true">' + (icon || '📝') + '</span>' +
      '<span class="the-ten">' + (name || tenMacDinh + ' ' + (i + 1)) +
      (note ? '<small class="the-ghi-chu">' + note + '</small>' : '') + '</span>';
    luoi.appendChild(d);
  });
}
veThe(document.getElementById('luoi'), cf.tests, 'Bài ôn');
function vePhan(ds, tieuDe, icon, id, tenMacDinh, iconThe, lop) {
  if (!(ds || []).some(function (t) { return t[1]; })) return;
  var h = document.createElement('h2');
  h.className = 'tieu-de-phan';
  h.innerHTML = '<span aria-hidden="true">' + icon + '</span> ' + tieuDe;
  var luoi = document.createElement('div');
  luoi.className = 'luoi-cap-do';
  luoi.id = id;
  document.getElementById('trang').append(h, luoi);
  veThe(luoi, ds, tenMacDinh, iconThe, lop);
}
if (cf.baihoc) {
  var h0 = document.createElement('h2');
  h0.className = 'tieu-de-phan';
  h0.innerHTML = '<span aria-hidden="true">📝</span> Bài ôn luyện';
  document.getElementById('luoi').before(h0);
}
vePhan(cf.baihoc, 'Bài học', '📖', 'luoi-bai-hoc', 'Bài', '📖');
vePhan(cf.thuchanhword, 'Thực hành Word', '<img src="../lessons/spark2/van-phong-15-21/img/word.svg" alt="" style="height:1.2em;width:1.2em;vertical-align:-.2em">', 'luoi-thuc-hanh-word', 'Thực hành', '<img src="../lessons/spark2/van-phong-15-21/img/word.svg" alt="" style="height:1.2em;width:1.2em;vertical-align:-.2em">');
vePhan(cf.thuchanhexcel, 'Thực hành Excel', '<img src="../lessons/spark2/van-phong-15-21/img/excel.svg" alt="" style="height:1.2em;width:1.2em;vertical-align:-.2em">', 'luoi-thuc-hanh-excel', 'Thực hành', '<img src="../lessons/spark2/van-phong-15-21/img/excel.svg" alt="" style="height:1.2em;width:1.2em;vertical-align:-.2em">');
vePhan(cf.chude, 'Ôn theo chủ đề', '📚', 'luoi-chu-de', 'Chủ đề');
vePhan(cf.minitests1, 'Minitest 1', '📋', 'luoi-minitest-1', 'Test', '📋', 'the-de');
vePhan(cf.minitests, cf.minitests1 ? 'Minitest 2' : 'Minitest','⏱️', 'luoi-minitest', 'Minitest', '⏱️', 'the-minitest');
vePhan(cf.trochoi, 'Trò chơi', '🎮', 'luoi-tro-choi', 'Trò chơi', '🚀');
