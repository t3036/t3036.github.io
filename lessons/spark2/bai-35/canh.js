/* Kịch bản ca trực. Tên cảnh = số giờ (0 mở đầu, 1…5 năm lượt khách, 6 vận dụng) + tên đoạn. */
const $=s=>document.querySelector(s),KHOA='spark2-b35-3'; /* bản học trên máy của Lan; mã gửi sao vẫn là spark2-b35 */
/* Đã sang cảnh khác thì đoạn đang chờ dừng luôn, không vẽ đè cảnh mới */
const cho=ms=>{const l=luot;return new Promise(r=>setTimeout(()=>l===luot&&r(),ms))};
const GIO=[['Tối hôm trước. Sổ bí kíp',19,'0'],['8 giờ. Bạn Thỏ',8,'1mo'],['10 giờ. Hai bạn Gấu',10,'2hoi1'],['2 giờ chiều. Bạn Rùa',14,'3hoi'],['5 giờ chiều. Thỏ đổi ý',17,'4a'],['8 giờ tối. Tin lạ',20,'5hoi'],['Vận dụng',20,'6']];
const NHAN={19:'7 giờ tối',8:'8 giờ',10:'10 giờ',14:'2 giờ chiều',17:'5 giờ chiều',20:'8 giờ tối'};

/* ----- Bày cảnh ----- */
const dung1=`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#ffd98a"/><path d="M6,12.5l4,4l8,-9" fill="none" stroke="#3d1422" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const sai1=`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#fff"/><path d="M12,5v8M12,17.6v.4" fill="none" stroke="#b0392a" stroke-width="3.6" stroke-linecap="round"/></svg>`;
function dien(ds,vao,them=''){
  khach.className='vat'+(them.includes('class="giay')?' co-giay':'');
  khach.innerHTML=ds.map(([cho,ve,noi,truoc,lop=''])=>`<div class="khach ${cho} ${vao?'vao':''} ${lop}">${noi?`<p class="noi">${noi}</p>`:''}${ve}${truoc||''}</div>`).join('')+them}
const kq=(k,a,b)=>k==null?'':`<span class="kq">${k?dung1+a:sai1+b}</span>`;
const may1=(nhan,b,k,a,c)=>`<div class="may"><span class="nhan">${nhan}</span><b>${b}</b>${kq(k,a,c)}</div>`;
const mayGo=(n,k)=>may1('Mật khẩu','<i></i>'.repeat(n)||'&nbsp;',k,'Đúng rồi','Chưa đúng');
const mayMa=(ma,k)=>may1('Mã OTP',ma||'?',k,'Đúng rồi','Không có mã');
const chan=x=>`<svg viewBox="0 0 60 60" width="40" height="40" aria-hidden="true">${x?e(30,42,8,8,TOI)+e(18,30,4,6,TOI)+e(26,22,4,7,TOI)+e(35,22,4,7,TOI)+e(43,30,4,6,TOI):e(30,41,17,13,TOI)+e(10,26,5,6,TOI)+e(22,16,6,7,TOI)+e(38,16,6,7,TOI)+e(50,26,5,6,TOI)}</svg>`;
const mayQuet=(cao,k)=>may1('Quét dấu chân',chan(cao),k,'Khớp với Gấu','Không khớp');
const soTay=(dong,lop='',trong='')=>`<div class="giay"><h3>Trang Web tự ghi</h3>${dong.length?`<ul>${dong.map((d,i)=>`<li class="${lop}" style="animation-delay:${i*(lop==='hien'?.9:.15)}s">${d}</li>`).join('')}</ul>`:`<p class="trong-tron">${trong}</p>`}</div>`;
const GHI=['Xem <b>phòng có vườn</b>, 2 lần','Xem <b>món cà rốt</b> <img src="hinh/ca-rot.svg" alt="" width="26" height="26" style="vertical-align:-6px">'];
const phieu=(ten,ds)=>`<div class="giay phieu"><h3>${ten}</h3>${ds.length?`<ul>${ds.map(([a,b])=>`<li>${a}: <b>${b||'……………'}</b></li>`).join('')}</ul>`:'<p class="trong-tron">Phiếu đang trống.</p>'}</div>`;

const phieuTho=()=>phieu('Phiếu nhận phòng',[['Tên','Thỏ Bông'],['Số điện thoại','0900 111 111']]);

/* ----- Sổ bí kíp: c = Cookies, x = xác thực, b = biểu mẫu ----- */
const BK={
 c:{ten:'Cookies',cau:['là những điều trang Web ','tự ghi lại',' khi em xem, em bấm.'],vd:'video đã xem, món đồ đã bấm vào.',hinh:'cookies.png'},
 x:{ten:'Thông tin xác thực',cau:['giúp trang Web biết chắc ','đúng là em',' chứ không phải người khác.'],vd:'tên tài khoản, mật khẩu, mã OTP, vân tay, khuôn mặt.',hinh:'xac-thuc.jpg'},
 b:{ten:'Nội dung điền vào biểu mẫu',cau:['là những gì em ','tự điền',' vào ô trống trên trang Web.'],vd:'tên, địa chỉ, số điện thoại, địa chỉ Email.',hinh:'bieu-mau.jpg'}};
const bk=(k,dau)=>`<div class="giay bk"><h3>${BK[k].ten}</h3><p>${BK[k].cau[0]}<b>${BK[k].cau[1]}</b>${BK[k].cau[2]}</p><p class="vd">Ví dụ: ${BK[k].vd}</p>${dau?CONDAU:''}</div>`;
/* Lượt khách 1, 2, 3 ứng với trang nào, bạn nào */
const KN={1:'c',2:'x',3:'b'},BAN={1:o=>tho(o),2:o=>gau(o),3:o=>rua(o)};
const ba=n=>['c','x','b'].map((k,i)=>[k===KN[n]?'dung':'sai'+i,BK[k].ten]);

/* ----- Mặt quầy ----- */
function quayVe(html,lop=''){quay.className='quay '+lop;quay.innerHTML=(html.includes('class="ten"')||tt.o==='6'?'':DO)+html}
const loi=(h,p1,them='')=>`<div class="loi"><h2>${h}</h2>${p1?`<p>${p1}</p>`:''}${them}</div>`;
const nut=(c,o)=>`<button class="nut" data-toi="${o}">${c}</button>`;
const da=k=>(tt.da[tt.o]||[]).includes(k);
function hoi(q,p1=q.p,h=q.h){quayVe(`<div class="loi">${p1?`<p>${p1}</p>`:''}<h2>${h}</h2></div><div class="chon ${q.c.length===2?'hai':''}">${q.c.map(([k,c,hinh])=>`<button data-hoi="${k}">${hinh||''}<span>${c}${da(k)?' <small>(đã thử)</small>':''}</span></button>`).join('')}</div>`)}
/* ----- Câu hỏi của từng lượt khách ----- */
const H={
 '1hoi':{h:'Em xem trang Web ghi gì. Thỏ thích phòng nào nhất?',c:[['ho','Phòng có hồ bơi',HINHPHONG.ho],['vuon','Phòng có vườn',HINHPHONG.vuon],['cao','Phòng trên cao',HINHPHONG.cao]]},
 '2hoi1':{h:'Một bạn giả làm Gấu! Em hỏi câu nào để biết?',c:[['an','Bạn thích ăn gì?'],['nha','Nhà bạn ở đâu?'],['mk','Bạn tự gõ mật khẩu nhé?']]},
 '2hoi2':{h:'Cả hai đều gõ đúng! Làm sao nhận ra Gấu thật?',c:[['otp','Gửi mã tới điện thoại của Gấu'],['lai','Gõ lại mật khẩu lần nữa'],['quet','Quét dấu chân của hai bạn']]},
 '4hoi':{h:'Xóa Cookies rồi, phiếu Thỏ điền sáng nay có mất không?',c:[['mat','Phiếu cũng biến mất'],['con','Phiếu vẫn còn']]},
 '1ten':{h:'Những điều trang Web tự ghi gọi là gì?',c:ba(1)},
 '2ten':{h:'Mật khẩu, mã OTP, vân tay gọi chung là gì?',c:ba(2)},
 '3ten':{h:'Những điều Rùa tự điền gọi là gì?',c:ba(3)}};
const V1=()=>[['trai',gau(),'Mình là Gấu. Cho mình lấy chìa khóa phòng 5!'],['phai',cao(),'Mình mới là Gấu. Chìa khóa của mình!']];
const V2=()=>[['trai',cao({gmi:'lech',gmay:'cao'}),'Mình là Gấu nè!',mayGo(6,1)],['phai',gau({may:'lo',mi:'o'}),'Ơ, mình mới là Gấu!',mayGo(6,1)]];
const caoLo=(cho,noi)=>[cho,cao({lo:1,m:'to',tay:'ma'}),noi,'','roi'];

/* ----- Phiếu của Rùa ----- */
const O6=[['ten','Tên',1],['mk','Mật khẩu trò chơi',0,'Có mật khẩu là vào được trò chơi của Rùa.'],['dc','Địa chỉ',1,'Không biết gửi cặp tới đâu.'],['tien','Số tiền trong heo đất',0,'Gửi cặp đâu cần biết Rùa có bao nhiêu tiền.'],['sdt','Số điện thoại',1,'Tới nơi mà không gọi được cho ai.'],['truong','Tên bạn thân',0,'Gửi cặp đâu cần biết Rùa chơi với ai.']];
O6[0][3]='Không biết gọi ai ra nhận cặp.';
let tick={};
function veO(p1='',h='Em cần hỏi Rùa những gì? Đừng hỏi thừa nhé!'){
  quayVe(`<div class="loi">${p1?`<p>${p1}</p>`:''}<h2>${h}</h2></div><div class="o-hoi">${O6.map(([k,t])=>`<button class="o" data-o="${k}" aria-pressed="${!!tick[k]}"><i>${tick[k]?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4,13l5,5l11,-12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>':''}</i>${t}</button>`).join('')}<button class="nut" data-gui ${Object.keys(tick).length?'':'disabled'}>Gửi cặp sách</button></div>`)}
const phieuRua=v=>phieu('Phiếu gửi cặp sách',O6.filter(x=>tick[x[0]]).map(x=>[x[1],v?.[x[0]]]));
const RUA={ten:'Rùa Chậm Rãi',dc:'Ao Sen, nhà số 7',sdt:'0900 000 000'};

/* ----- Các đoạn ----- */
const CANH={
 ...HOC,
 '1mo'(m){dien([['b1',tho({m:'vui',mi:'cuoi'})],['b2',gau({m:'vui',mi:'cuoi',tay:'gio'})],['b3',rua({mi:'cuoi'})]],m);
   quayVe(loi('Em làm lễ tân, đón khách ở khách sạn Mây nhé!')+nut('Xem Thỏ đang làm gì','1so'))},
 '1so'(){xemKS()},
 '1hoi'(m){dien([['trai',tho({m:'to',may:'cao'}),'Mình tới rồi nè! Có phòng cho mình không?']],m,soTay(GHI));hoi(H['1hoi'])},
 '1dung'(){dien([['trai',tho({m:'vui',mi:'cuoi',may:'cao',tay:'ma'}),'Sao bạn biết hay vậy?','','nhay']],0,soTay(GHI));
   quayVe(loi('Đúng rồi! Thỏ đã xem phòng này 2 lần.')+nut('Mở sổ bí kíp','1ten'),'dung')},
 '1ten'(){dien([['trai',tho({mi:'cuoi'}),'Mình có kể với ai đâu ta?']],0,soTay(GHI));hoi(H['1ten'])},
 '1khen'(){dien([['trai',tho({m:'vui',mi:'cuoi'}),'Cảm ơn bạn lễ tân!']],0,bk('c',1));
   quayVe(loi('Đúng rồi! Đó là Cookies.')+nut('Mời Thỏ nhận phòng','1nhan'),'dung')},
 '1nhan'(m){dien([['trai',tho({m:'vui',mi:'cuoi',tay:'gio'}),'Mình tự điền phiếu xong rồi!']],m,phieuTho());
   quayVe(loi('Thỏ điền phiếu để nhận phòng.')+nut('Đón khách tiếp theo','2hoi1'))},

 '2hoi1'(m){dien(V1(),m);hoi(H['2hoi1'])},
 '2lo1'(){dien([['trai',gau({m:'vui',mi:'cuoi',may:'cao'}),'Mình đây mà!',mayGo(6,1)],caoLo('phai','Ối, lộ rồi!')]);
   quayVe(loi('Đúng rồi! Chỉ Gấu thật mới biết mật khẩu.')+nut('Rồi Cáo làm gì nữa?','2trom'),'dung')},
 '2trom'(){dien([['giua',gau(),'',mayGo(4),'go'],['nap',cao({lo:1,m:'liec',mi:'le',may:'cao',matNa:false}),'Hí hí, thấy hết rồi!']]);
   quayVe(loi('Cáo nhìn trộm mật khẩu của Gấu!')+nut('Cáo quay lại quầy kìa!','2hoi2'))},
 '2hoi2'(m){dien(V2(),m);hoi(H['2hoi2'])},
 '2lo2'(){const q=tt.cach==='quet';
   dien([caoLo('trai',q?'Ối, chân mình bé xíu!':'Ơ, máy mình đâu có kêu!'),['phai',gau({m:'vui',mi:'cuoi',may:'cao',dt:!q,tay:q?'':'gio'}),'Mình là Gấu thật đó!',q?mayQuet(0,1):mayMa('4827',1)]]);
   quayVe((q?loi('Chính xác! Không ai có dấu chân giống Gấu.'):loi('Chính xác! Mã OTP chỉ gửi tới máy của Gấu.'))+nut('Đưa chìa khóa cho Gấu','2ten'),'dung')},
 '2ten'(){dien([['giua',gau({m:'vui',mi:'cuoi',may:'cao',tay:'gio',chia:1}),'Cảm ơn bạn lễ tân nha!']]);hoi(H['2ten'])},
 '2khen'(){dien([['trai',gau({m:'vui',mi:'cuoi',may:'cao',tay:'gio',chia:1}),'Mình là Gấu thật mà!']],0,bk('x',1));
   quayVe(loi('Đúng rồi! Đó là Thông tin xác thực.')+nut('Đón khách tiếp theo','3hoi'),'dung')},

 '3hoi'(m){dien([['trai',rua({may:'lo'}),'Mình còn đi chơi. Gửi cặp về nhà giúp mình nha!']],m,phieuRua());veO()},
 '3dung'(){tick={ten:1,dc:1,sdt:1};dien([['trai',rua({m:'vui',mi:'cuoi',may:'cao',tay:'gio'}),'Cặp về tới nhà rồi, cảm ơn bạn!']],0,`<div class="mai-nha">${NHA}</div>`);
   quayVe(loi('Giỏi lắm! Ba ô là vừa đủ.')+nut('Mở sổ bí kíp','3ten'),'dung')},
 '3ten'(){tick={ten:1,dc:1,sdt:1};dien([['trai',rua({m:'vui',mi:'cuoi'}),'Phiếu này mình tự điền đó.']],0,phieuRua(RUA));hoi(H['3ten'])},
 '3khen'(){dien([['trai',rua({m:'vui',mi:'cuoi',tay:'gio'}),'Mai mình có cặp đi học rồi!']],0,bk('b',1));
   quayVe(loi('Đúng rồi! Đó là Nội dung điền vào biểu mẫu.')+nut('Thỏ quay lại kìa!','4a'),'dung')},

 '4a'(){xoaKS()},
 '4hoi'(m){dien([['trai',tho({m:'vui',mi:'cuoi'}),'Xóa hết rồi nha!']],m,soTay([],'','Không còn Cookies nào.'));hoi(H['4hoi'])},
 '4mo'(){const d=tt.doan==='con';dien([['trai',tho({m:'to',mi:'o',may:'cao'}),'Ơ, phiếu của mình vẫn còn!']],0,phieuTho());
   quayVe(loi(d?'Đúng rồi! Phiếu đã gửi thì vẫn còn.':'Phiếu vẫn còn! Xóa Cookies không xóa được phiếu đã gửi.')+nut('Hết ca, về nhà với Lan','5hoi'),d?'dung':'')},

 '5hoi'(){tinLa()},
 '5dung'(){tinLaXong()},
 '5ket'(){dien([['b1',tho({m:'vui',mi:'cuoi',tay:'gio'})],['b2',gau({m:'vui',mi:'cuoi',tay:'gio'})],['b3',rua({m:'vui',mi:'cuoi',tay:'gio'}),'Hẹn gặp lại bạn nha!'],['b4',cao({lo:1,m:'vui',mi:'le',may:'cao',matNa:false})]]);
   quayVe(`<div class="loi"><h2>Em giỏi lắm! Nhớ ba loại này nhé!</h2></div><div class="ten chot"><ul>${[['so','Trang Web tự ghi','Cookies'],['khoa','Để biết chắc đúng là em','Thông tin xác thực'],['phieu','Em tự điền vào ô trống','Nội dung điền vào biểu mẫu']].map(([k,a,t])=>`<li>${vatTo[k]}${a}<b>${t}</b></li>`).join('')}</ul></div>${nut('Làm phần Vận dụng','6')}`)},
 '6'(m){veVD(m)}
};

/* ----- Khách làm theo lời em rồi mới có kết quả ----- */
const HOI={
 async ho(){dien([['trai',tho({uot:1,m:'to',mi:'meo',may:'lo'}),'Ướt hết tai mình rồi!','','run']],0,soTay(GHI));await cho(1300);hoi(H['1hoi'],'','Trang Web ghi Thỏ xem phòng nào nhiều nhất?')},
 async cao(){dien([['trai',tho({m:'to',mi:'o',may:'lo',tay:'ma'}),'Cao quá, mình sợ!','','run']],0,soTay(GHI));await cho(1300);hoi(H['1hoi'],'','Trang Web ghi Thỏ xem phòng nào nhiều nhất?')},
 async vuon(){toi('1dung')},
 async an(){dien([['trai',gau({m:'vui',mi:'cuoi',may:'cao'}),`Mật ong! ${matOng}`],['phai',cao({gm:'vui',gmi:'cuoi',gmay:'cao'}),`Mật ong! ${matOng}`]]);await cho(1300);
   hoi(H['2hoi1'],'','Ai cũng biết Gấu thích mật ong. Hỏi câu khác nhé!')},
 async nha(){dien([['trai',gau({mi:'cuoi'}),'Hang số 3, Đồi Thông!'],['phai',cao({gmi:'lech',gmay:'cao'}),'Hang số 3, Đồi Thông!']]);await cho(1300);
   hoi(H['2hoi1'],'','Bạn bè cũng biết nhà Gấu. Hỏi câu khác nhé!')},
 async mk(){for(let n=0;n<=6;n++){dien([['trai',gau(),'',mayGo(n),'go'],['phai',cao({gmay:n>2?'lo':'thuong',gmi:n>2?'meo':'mim'}),n>2?'Ờ… ừm…':'',mayGo(Math.min(n,4)),'go']]);await cho(260)}
   dien([['trai',gau({mi:'cuoi'}),'',mayGo(6,1)],['phai',cao({gm:'to',gmi:'o',gmay:'lo'}),'',mayGo(4,0)]]);await cho(1300);toi('2lo1')},
 async lai(){for(let n=0;n<=6;n++){dien([['trai',cao({gmi:'lech',gmay:'cao'}),'',mayGo(n),'go'],['phai',gau(),'',mayGo(n),'go']]);await cho(200)}
   dien([['trai',cao({gm:'vui',gmi:'cuoi',gmay:'cao'}),'Đúng nữa nè!',mayGo(6,1)],['phai',gau({may:'lo',mi:'buon'}),'Hu hu, mình cũng đúng mà!',mayGo(6,1)]]);await cho(1000);
   hoi(H['2hoi2'],'','Cáo biết mật khẩu rồi. Gấu có gì mà Cáo không có?')},
 async otp(){dien([['trai',cao(),'',mayMa()],['phai',gau({m:'to',mi:'o',may:'cao',dt:1,tay:'gio'}),'Ting! Mình có mã nè!',mayMa()]]);await cho(1500);
   dien([['trai',cao({gm:'to',gmi:'meo',gmay:'lo'}),'Mã gì cơ?',mayMa('',0)],['phai',gau({m:'vui',mi:'cuoi',dt:1,tay:'gio'}),'',mayMa('4827',1)]]);await cho(1500);tt.cach='otp';toi('2lo2')},
 async quet(){dien([['trai',cao({gm:'to',gmi:'meo',gmay:'lo'}),'Ơ… quét chân á?',mayQuet(1)],['phai',gau({mi:'cuoi'}),'Chân mình đây!',mayQuet(0)]]);await cho(1500);
   dien([['trai',cao({gm:'to',gmi:'o',gmay:'lo'}),'',mayQuet(1,0)],['phai',gau({m:'vui',mi:'cuoi'}),'',mayQuet(0,1)]]);await cho(1500);tt.cach='quet';toi('2lo2')},
 async mat(){tt.doan='mat';toi('4mo')},async con(){tt.doan='con';toi('4mo')},
 async dung(){toi(tt.o[0]+'khen')},
 async sai0(){await xemLai()},async sai1(){await xemLai()},async sai2(){await xemLai()},
};
/* Chọn sai tên gọi thì mở đúng trang sổ bí kíp, đọc rồi mới được chọn tiếp */
async function xemLai(){const n=tt.o[0];dien([['trai',BAN[n]({mi:'o',may:'cao'}),'Xem lại sổ bí kíp nha!']],0,bk(KN[n]));await cho(1500);
  hoi(H[tt.o],'Em đọc sổ rồi chọn lại nhé!')}
async function guiVali(){
  const thua=O6.filter(x=>tick[x[0]]&&!x[2]),thieu=O6.filter(x=>!tick[x[0]]&&x[2]);
  if(thua.length){dien([['trai',rua({rut:1,m:'to',mi:'meo',may:'lo'}),'Sao bạn hỏi cái đó?','','run']],0,phieuRua());await cho(1200);return veO(thua[0][3],`Em bỏ ô “${thua[0][1]}” rồi gửi lại nhé!`)}
  if(thieu.length){dien([['trai',rua({m:'to',mi:'o',may:'lo'}),'Ủa, còn thiếu mà?']],0,phieuRua());await cho(1200);return veO(thieu[0][3],'Phiếu còn thiếu. Em chọn thêm nhé!')}
  dien([['trai',rua({mi:'cuoi'}),'Để mình tự điền nha!']],0,phieuRua());await cho(1100);dien([['trai',rua({mi:'cuoi'}),'Mình điền xong rồi!']],0,phieuRua(RUA));await cho(1700);
  toi('3dung')}

/* ===== VẬN DỤNG: 9 câu, ba câu đầu giữ lời slide 10 ===== */
const BA=['Thông tin xác thực','Nội dung điền vào biểu mẫu','Cookies'];
const VAT=[['so','Cookies',2],['khoa','Thông tin xác thực',0],['phieu','Nội dung điền vào biểu mẫu',1]];
const CAU=[
 {t:'Địa chỉ em nhập vào khi mua hàng trên mạng là ví dụ về',d:1,v:'Em tự điền địa chỉ vào phiếu mua hàng, giống Rùa điền phiếu gửi cặp sách.'},
 {t:'Tên tài khoản và mật khẩu dùng để đăng nhập tài khoản Email là ví dụ về',d:0,v:'Chúng giúp biết chắc em là chủ tài khoản, giống lúc tìm Gấu thật.'},
 {t:'Thông tin liên kết với hoạt động của em trên trực tuyến và được một máy chủ Web thu thập là ví dụ về',d:2,v:'Trang Web tự ghi lại việc em làm, giống lúc Thỏ xem trang Web khách sạn.'},
 {t:'Mã OTP gửi tới điện thoại khi bố đăng nhập',d:0,v:'Mã OTP giúp biết chắc đúng là bố đang đăng nhập.'},
 {t:'Số điện thoại mẹ ghi khi đăng ký lớp học bơi trên mạng',d:1,v:'Mẹ tự điền số điện thoại vào phiếu đăng ký, nên đó là nội dung điền vào biểu mẫu.'},
 {t:'Trang Web nhớ món đồ chơi em vừa xem',d:2,v:'Em chỉ xem thôi mà trang Web tự nhớ: đó là Cookies.'},
 {t:'Dấu vân tay dùng để đăng nhập',d:0,v:'Vân tay là sinh trắc học, dùng để xác minh danh tính.'},
 {t:'Trang Web lạ bảo em điền địa chỉ nhà để nhận quà. Em nên làm gì?',c:['Điền địa chỉ để nhận quà','Dừng lại và hỏi bố mẹ','Rủ các bạn cùng điền'],d:1,v:'Địa chỉ nhà là thông tin cá nhân. Trang lạ hỏi thì dừng lại, hỏi bố mẹ.'},
 {t:'Em xóa Cookies trên trình duyệt. Điều gì xảy ra?',c:['Trang Web không còn nhớ món em đã xem','Địa chỉ em đã gửi đi cũng bị xóa theo','Tài khoản Email của em bị xóa'],d:0,v:'Chỉ những gì trang Web tự ghi bị xóa. Phiếu em đã gửi đi thì vẫn còn.'}];
let chon={};
/* tt.vd = {i, kq:[9], tl: câu trả lời vừa chấm}; i = 0 là cả ba câu thả xuống */
function veVD(){
  tt.vd??={i:0,kq:[],tl:null};const v=tt.vd;if(v.i>=CAU.length)return ketQua();
  const cham=v.tl!==null;
  if(v.i===0){const x=v.tl||chon,n=[0,1,2].filter(i=>x[i]===CAU[i].d).length;
    dien([['trai',gau(cham?{m:'vui',mi:'cuoi'}:{})],['phai',tho(cham?{m:'vui',mi:'cuoi'}:{})]]);
    quayVe(`<div class="loi"><h2>Câu 1, 2, 3. Em hãy hoàn thành các câu dưới đây bằng cách lựa chọn đúng tùy chọn từ mỗi danh sách thả xuống.</h2></div><div class="dong">${[0,1,2].map(i=>`<label class="${cham?(x[i]===CAU[i].d?'d':'s'):''}"><span>${CAU[i].t}</span><select data-s="${i}" ${cham?'disabled':''}><option value="">Em chọn ở đây</option>${BA.map((b,j)=>`<option value="${j}" ${x[i]===j?'selected':''}>${b}</option>`).join('')}</select>${cham&&x[i]!==CAU[i].d?`<span class="da">Đáp án: ${BA[CAU[i].d]}. ${CAU[i].v}</span>`:''}</label>`).join('')}</div>
     <div class="duoi">${cham?`<h3 class="${n===3?'d':''}">${n===3?'Đúng cả ba câu, giỏi lắm!':`Em đúng ${n} trong 3 câu.`}</h3>${nut('Câu tiếp theo','tiep')}`:`<button class="nut" data-cham ${Object.keys(x).length===3?'':'disabled'}>Trả lời</button>`}</div>`);return}
  const c=CAU[v.i],ok=cham&&v.tl===c.d,ds=c.c?c.c.map((t,i)=>['',t,i]):VAT;
  dien([['b1',cham?(ok?tho({m:'vui',mi:'cuoi',tay:'ma'}):tho({may:'lo',mi:'o'})):tho()],['b4',cham?(ok?rua({m:'vui',mi:'cuoi'}):rua({may:'lo'})):rua()]],0,`<div class="mau-giay" ${cham?'style="animation:none"':''}><small>Câu ${v.i+1} trên ${CAU.length}</small>${c.t}</div>`);
  quayVe(`<div class="loi"><h2>${c.c?'Em chọn câu trả lời đúng nhé!':'Đây là loại thông tin nào? Em chọn một trong ba ô nhé!'}</h2></div><div class="chon ${cham?'xong':''}">${ds.map(([k,t,i])=>`<button data-c="${i}" class="${cham?(i===c.d?'d':i===v.tl?'s':''):''}" ${cham?'disabled':''}>${k?vatTo[k]:''}<span>${t}</span></button>`).join('')}</div>
   <div class="duoi">${cham?`<div><h3 class="${ok?'d':''}">${ok?'Đúng rồi!':'Chưa đúng, em xem đáp án nhé.'}</h3><p>${c.v}</p></div>${nut(v.i+1<CAU.length?'Câu tiếp theo':'Xem kết quả','tiep')}`:''}</div>`)}
const saoSvg=co=>`<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M30,5Q33,5 36,13L41,22L51,23Q58,25 53,31L46,38L48,49Q48,56 41,53L30,47L19,53Q12,56 12,49L14,38L7,31Q2,25 9,23L19,22L24,13Q27,5 30,5Z" fill="${co?'#f2b84b':'#a7788a'}"/></svg>`;
function ketQua(){
  const n=tt.vd.kq.filter(Boolean).length,t=CAU.length,sao=n/t>=.85?3:n/t>=.6?2:0,sai=CAU.map((c,i)=>[c,i]).filter(([,i])=>!tt.vd.kq[i]);
  dien([['b1',tho(sao?{m:'vui',mi:'cuoi',tay:'gio'}:{may:'lo'})],['b2',gau(sao?{m:'vui',mi:'cuoi',tay:'gio'}:{may:'lo'})],['b3',rua(sao?{m:'vui',mi:'cuoi',tay:'gio'}:{may:'lo'})],['b4',cao({lo:1,matNa:false,m:sao?'vui':'to',mi:'le',may:'cao'})]]);
  quayVe(`<div class="tong"><h2 tabindex="-1">${sao===3?'Tuyệt vời!':sao?'Giỏi lắm!':'Gần được rồi!'} Em đúng ${n}/${t} câu.</h2>${sao?`<div class="sao" role="img" aria-label="${sao} sao">${[1,2,3].map(i=>saoSvg(i<=sao)).join('')}</div>`:'<p>Đúng từ 6 câu là có sao. Em xem lại câu sai rồi làm lại nhé!</p>'}<div id="nop"></div><div class="hai">${nut('Làm lại Vận dụng','lam-lai')}${nut('Học lại từ đầu','0')}</div>${sai.length?`<details ${sao?'':'open'}><summary>Xem lại ${sai.length} câu sai</summary><ol>${sai.map(([c,i])=>`<li value="${i+1}">${c.t}${i<3?'…':''}<br><b>${c.c?c.c[c.d]:BA[c.d]}</b><br>${c.v}</li>`).join('')}</ol></details>`:''}</div>`);
  if(sao)guiSao($('#nop'),'spark2-b35','Bài 35: Thông tin lưu trữ về người dùng',sao,undefined,{dung:n,tong:t})}

/* ===== MÁY ===== */
let tt={o:'0',da:{},max:0},ban=false,luot=0;
try{const c=JSON.parse(localStorage.getItem(KHOA));if(c&&CANH[c.o]&&c.da&&Number.isInteger(c.max))tt=c}catch{}
const luu=()=>{try{localStorage.setItem(KHOA,JSON.stringify(tt))}catch{}};
gio.innerHTML=DONGHO+'<span></span>';
function ngoaiCanh(){
  const n=+tt.o[0],h=GIO[n][1];document.body.classList.toggle('thi',n===6);document.body.classList.toggle('nha',n===0||['1so','4a','5hoi','5dung'].includes(tt.o));sanh.dataset.gio=h;
  kimgio.style.transform=`rotate(${h*30}deg)`;kimphut.style.transform=`rotate(${h*360}deg)`;gio.querySelector('span').textContent=NHAN[h];gio.setAttribute('aria-label',`Đồng hồ: ${NHAN[h]}. Bấm để xem lại các giờ đã qua`);
  veTu(n<2||(n===2&&!['2ten','2khen'].includes(tt.o)));
  lich.hidden=true;gio.setAttribute('aria-expanded','false');
  lich.innerHTML=GIO.map(([t],i)=>`<button data-gio="${i}" ${i===n?'aria-current="true"':''} ${i>tt.max?'disabled':''}>${i>tt.max?t.split('. ')[0]+'…':t}</button>`).join('')}
function tieuDiem(){const f=document.body.classList.contains('nha')?$('#hoc .hl-trang button:enabled'):quay.querySelector('.nut:enabled,.chon button:enabled,select:enabled');f?.focus({preventScroll:true})}
function toi(o,m=true){
  luot++;ban=false;if(o==='3hoi')tick={};
  tt.o=o;tt.max=Math.max(tt.max,+o[0]);luu();ngoaiCanh();const x=CANH[o](m);
  if(m){history.replaceState(null,'','#'+o[0]);scrollTo({top:0,behavior:it?'auto':'smooth'});Promise.resolve(x).then(tieuDiem)}}
quay.addEventListener('change',ev=>{const s=ev.target.closest('select');if(!s)return;if(s.value==='')delete chon[s.dataset.s];else chon[s.dataset.s]=+s.value;quay.querySelector('[data-cham]').disabled=Object.keys(chon).length<3});
quay.addEventListener('click',async ev=>{
  const b=ev.target.closest('button');const d=b?.dataset,v=tt.vd;
  /* ô nộp sao tự lo nút của nó */
  if(!b||ban||!['toi','cham','c','o','hoi','gui'].some(k=>k in d))return;
  if(d.toi==='tiep'){v.i=v.i===0?3:v.i+1;v.tl=null;chon={};luu();veVD();scrollTo({top:0});return tieuDiem()}
  if(d.toi==='lam-lai'){tt.vd=null;chon={};luu();veVD();scrollTo({top:0});return tieuDiem()}
  if(d.toi)return toi(d.toi);
  if(d.cham!==undefined){v.tl=chon;[0,1,2].forEach(i=>v.kq[i]=chon[i]===CAU[i].d);luu();veVD();return denDuoi()}
  if(d.c!==undefined){v.tl=+d.c;v.kq[v.i]=v.tl===CAU[v.i].d;luu();veVD();return denDuoi()}
  if(d.o){tick[d.o]?delete tick[d.o]:tick[d.o]=1;dien([['trai',rua({may:'lo'}),'Mình còn đi chơi. Gửi cặp về nhà giúp mình nha!']],0,phieuRua());veO();return quay.querySelector(`[data-o="${d.o}"]`).focus({preventScroll:true})}
  const l=luot;ban=true;
  if(d.hoi){(tt.da[tt.o]??=[]).includes(d.hoi)||tt.da[tt.o].push(d.hoi);luu();b.classList.add('vua')}
  b.parentNode.classList.add('cho');quay.querySelectorAll('button').forEach(x=>x.disabled=true);scrollTo({top:0,behavior:it?'auto':'smooth'});
  await (d.hoi?HOI[d.hoi]():guiVali());
  if(l===luot){ban=false;tieuDiem()}});
function denDuoi(){const n=quay.querySelector('.duoi');if(innerWidth<=860)n.scrollIntoView({block:'end',behavior:it?'auto':'smooth'});tieuDiem()}
/* Học lại về nhà Lan; giờ đã mở và điểm Vận dụng vẫn giữ, bấm đồng hồ là quay lại được */
hoclai.addEventListener('click',()=>toi('0'));
gio.addEventListener('click',()=>{lich.hidden=!lich.hidden;gio.setAttribute('aria-expanded',String(!lich.hidden));if(!lich.hidden)lich.querySelector('button:enabled').focus()});
lich.addEventListener('click',ev=>{const b=ev.target.closest('[data-gio]');if(b)toi(GIO[+b.dataset.gio][2],'nhay')});
addEventListener('keydown',ev=>{if(ev.key==='Escape'&&!lich.hidden){lich.hidden=true;gio.setAttribute('aria-expanded','false');gio.focus()}});
/* Thầy cô nhảy thẳng: thêm #1 … #6 sau địa chỉ */
const diaChi=()=>location.hash.match(/^#([0-6])$/)?.[1];
addEventListener('hashchange',()=>{const n=diaChi();if(n&&n!==tt.o[0])toi(GIO[+n][2],'nhay')});
ganHoc();
const n0=diaChi();if(n0&&n0!==tt.o[0])toi(GIO[+n0][2],false);else toi(tt.o,false);
