/* ===== PHẦN HỌC: em dùng máy của Lan, làm thật từng thứ rồi mới biết tên gọi =====
   0 mở đầu · 0a Cookies · 0b Thông tin xác thực · 0c Nội dung điền vào biểu mẫu · 0d xếp loại cả ba
   tt.hoc = {a,b,c,d: đang ở bước mấy, tieng, vid} */
const TIM=co=>`<svg viewBox="0 0 60 56" aria-hidden="true"><path d="M30,52C6,36 4,22 6,15C10,3 25,3 30,14C35,3 50,3 54,15C56,22 54,36 30,52Z" fill="${co?'#e0483e':'#fff'}" stroke="#e0483e" stroke-width="4"/></svg>`;
const hinh64=s=>`<svg viewBox="0 0 64 64" aria-hidden="true">${s}</svg>`;
const HINH={
 taikhoan:hinh64(p('M4,14h56v38H4Z','#e4eef5')+e(20,28,7,7,'#2f8fb0')+p('M9,46q11,-16 22,0Z','#2f8fb0')+net('M37,27h16M37,38h12',4,TOI)),
 mk:hinh64('<rect x="3" y="19" width="58" height="27" rx="9" fill="#e4eef5"/>'+[17,32,47].map(x=>e(x,32.5,5,5,TOI)).join('')),
 otp:hinh64('<rect x="16" y="3" width="32" height="58" rx="7" fill="#3d1422"/><rect x="20" y="10" width="24" height="40" rx="3" fill="#fff"/><text x="32" y="36" text-anchor="middle" font-family="\'Baloo 2\'" font-weight="800" font-size="17" fill="#22695c">48</text>'),
 van:hinh64(net('M18,42Q15,15 32,15Q49,15 47,40M25,48Q22,24 32,24Q42,24 39,48M32,33V52M12,32Q14,7 32,7Q50,7 52,32',4,'#2f8fb0')),
 mat:lan().replace('0 0 300 400','30 10 240 230'),
 nha:hinh64(p('M8,34L32,10L56,34H50V56H14V34Z','#f2b84b')+p('M27,56V42h10V56Z','#7b2a43')),
 dt:hinh64('<rect x="17" y="4" width="30" height="56" rx="6" fill="#22695c"/><rect x="21" y="11" width="22" height="36" fill="#e8f5ef"/>'+e(32,53,3,3,'#fff')),
 thu:hinh64(p('M5,14h54v38H5Z','#fbe3df')+net('M7,17L32,37L57,17',4,'#d9553f')),
 tieng:hinh64('<circle cx="32" cy="32" r="27" fill="#5db4d0"/>'+net('M5,32H59M32,5Q12,32 32,59M32,5Q52,32 32,59',3,'#fff')),
 tim:TIM(1),ao:hinh64(p('M20,10L6,20L13,31L18,28V54H46V28L51,31L58,20L44,10Q32,20 20,10Z','#e8776b')),
 com:hinh64(p('M8,30H56Q54,54 32,54Q10,54 8,30Z','#2f8fb0')+p('M12,30Q32,2 52,30Z','#fffaf0')+net('M22,20l2,2M32,16l2,2M41,21l2,2',2.5,'#d9c7b0'))};
const NGUOI={lan:o=>lan(o),minh:o=>lan({...o,minh:1})};
const DAU='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5,13l5,5l10,-12" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const VID={vmeo:['mèo',['Mèo con tập nhảy','Mèo ngủ trong hộp','Mèo rượt cuộn len']],vbong:['bóng đá',['Sút bóng vào lưới','Tập tâng bóng','Thủ môn bắt bóng']],vve:['dạy vẽ',['Vẽ con cá','Vẽ ngôi nhà','Tô màu cầu vồng']]};

/* ----- Bày màn hình: Lan nói một câu, phần còn lại là trang Web ----- */
const TABLAN=[['a','Xem video'],['b','Lớp học'],['c','Thi vẽ'],['d','Xếp loại']];
/* Trong game, Thỏ cũng dùng trình duyệt này ở nhà */
const nv=o=>'05'.includes(tt.o[0])?lan(o):tho(o);
function man(tab,noi,trang,mat={},lop=''){
  const TAB=tt.o[0]==='0'?TABLAN:[['t',{'1so':'Khách sạn Mây','4a':'Cài đặt trình duyệt'}[tt.o]||'Trang lạ']];
  const i=TAB.findIndex(x=>x[0]===tab);
  $('#hoc').innerHTML=`<div class="hl-lan"><p class="hl-noi" role="status">${noi}</p><div class="hl-nguoi">${nv(mat)}</div></div>
  <div class="hl-may"><div class="hl-tab">${TAB.map(([,t],j)=>`<span class="${j===i?'dang':j<i?'xong':'chua'}" ${j===i?'aria-current="step"':''}>${j<i?`${DAU}<em>${t}</em>`:j===i?t:'?'}</span>`).join('')}</div>
  <div class="hl-thanh"><i></i><i></i><i></i><span></span>${tt.max&&!tab?'<button data-h="khachsan">Chơi tiếp ở khách sạn</button>':''}${tab?'<button data-h="hoclai">Học lại</button>':''}</div>
  <div class="hl-trang ${lop}">${trang}</div></div>`}
/* Đổi lời và nét mặt Lan mà không vẽ lại trang */
function lanNoi(t,mat={}){$('.hl-noi').innerHTML=t;$('.hl-nguoi').innerHTML=nv(mat)}
const VUI={m:'vui',mi:'cuoi',tay:'gio'},NGAC={m:'to',mi:'o',may:'cao'},LO={mi:'meo',may:'lo'};
const nutH=(h,c,v='')=>`<button class="hl-nut" data-h="${h}" data-v="${v}">${c}</button>`;
const buoc=(k,n)=>{tt.hoc[k]=n;luu();toi('0'+k,false);tieuDiem()};
const rung=b=>{b.classList.remove('sai');void b.offsetWidth;b.classList.add('sai')};
const tron=ds=>ds.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
let tam={},ban2=false;

/* ----- Trang sổ bí kíp sau mỗi việc ----- */
const trangSo=(k,them,nut)=>`<div class="hl-so"><img src="hinh/${BK[k].hinh}" alt=""><div><h2>${BK[k].ten}</h2><p>${BK[k].cau[0][0].toUpperCase()+BK[k].cau[0].slice(1)}<b>${BK[k].cau[1]}</b>${BK[k].cau[2]}</p>${them?`<p class="nho">${them}</p>`:''}</div>${CONDAU}</div>${nut}`;

/* ----- Chọn thẻ bỏ vào đúng chỗ: thẻ = [mã hình, chữ, đúng?, lời nhắc khi sai] ----- */
function xepThe(tab,noi,hop,ds,tiep){
  tam={ds:tron(ds),vao:[],tiep};
  man(tab,noi,`<div class="hl-hop ${tab}"><h2>${hop}</h2><div class="hl-trong"></div></div><div class="hl-the">${tam.ds.map((x,i)=>`<button data-h="xep" data-v="${i}">${x[0]}<span>${x[1]}</span></button>`).join('')}</div>`,NGAC)}

/* ----- Từng bước ----- */
const deXuat=()=>[0,1,2].map(i=>[tt.hoc.vid||'vmeo',i]);
const luoi=(ds,bam)=>`<div class="hl-luoi">${ds.map(([k,i])=>{const x=HINHVID[k][i]+`<span>${VID[k][1][i]}</span>`;return bam?`<button data-h="xem" data-v="${k}">${x}</button>`:`<div>${x}</div>`}).join('')}</div>`;
const tenTrang=()=>tt.hoc.tieng==='en'?'Videos for you':'Video cho bạn';
const PHIEU=[['ten','Tên','Lan'],['dc','Địa chỉ','Số 5, đường Hoa Mai'],['sdt','Số điện thoại','0900 222 222'],['thu','Địa chỉ Email','lan4a@example.com']];
const HINHP={ten:HINH.taikhoan,dc:HINH.nha,sdt:HINH.dt,thu:HINH.thu};
const LOAI={c:['Cookies','so','Cái này trang Web tự ghi mà!'],x:['Thông tin xác thực','khoa','Cái này để biết đúng là mình mà!'],b:['Nội dung điền vào biểu mẫu','phieu','Cái này mình tự điền mà!']};
const XEP=[['c',()=>HINHVID[tt.hoc.vid||'vmeo'][0],()=>`Đã xem video ${VID[tt.hoc.vid||'vmeo'][0]}`],['x',()=>HINH.van,()=>'Vân tay để mở máy'],['b',()=>HINH.nha,()=>'Địa chỉ ghi trong phiếu thi vẽ'],['x',()=>HINH.otp,()=>'Mã OTP gửi tới điện thoại'],['c',()=>HINH.tim,()=>'Đã bấm tim video'],['b',()=>HINH.thu,()=>'Email ghi trong phiếu thi vẽ']];

const BUOC={
 a:[
  ()=>man('a','Trang này hỏi mình dùng tiếng gì. Chọn giúp mình nhé!',`<h2>Xin chào! Hello!</h2><div class="hl-hai">${nutH('tieng','Tiếng Việt','vi')}${nutH('tieng','English','en')}</div>`,{mi:'cuoi'}),
  ()=>man('a','Mình xem gì bây giờ? Bạn chọn một video đi!',`<h2>${tenTrang()}</h2>${luoi([['vmeo',0],['vbong',0],['vve',0],['vbong',1],['vve',1],['vmeo',1]],1)}`,{mi:'cuoi'}),
  ()=>man('a','Hay ghê! Bấm tim giúp mình với!',`<div class="hl-phim">${HINHVID[tt.hoc.vid][2]}</div><button class="hl-tim" data-h="tim" aria-label="Bấm tim video">${TIM(0)}</button>`,VUI),
  ()=>man('a','Mình tắt trang đi uống nước. Giờ mở lại giúp mình nhé!',nutH('molai','Mở lại trang'),{mi:'cuoi'},'tat'),
  ()=>man('a','Ơ, sao trang nhớ hết vậy? Lật ra sau xem thử!',`<h2>${tenTrang()}</h2>${luoi(deXuat())}<div class="hl-nhan"><span>${TIM(1)} Đã thích</span><span>${tt.hoc.tieng==='en'?'English':'Tiếng Việt'}</span></div>${nutH('lat','Lật ra mặt sau')}`,NGAC),
  ()=>xepThe('a','Trang Web tự ghi lại rồi lưu vào Cookies! Trong đó có gì?','Cookies',[
    [HINHVID[tt.hoc.vid||'vmeo'][0],`Xem video ${VID[tt.hoc.vid||'vmeo'][0]}`,1],[HINH.tim,'Bấm tim',1],[HINH.tieng,`Chọn ${tt.hoc.tieng==='en'?'tiếng Anh':'tiếng Việt'}`,1],
    [HINH.ao,'Mặc áo hồng',0,'Trang Web đâu thấy áo của mình!'],[HINH.com,'Vừa ăn cơm',0,'Mình ăn cơm chứ có bấm gì trên trang đâu!']],6),
  ()=>man('a','Cookies là bánh quy, mà bánh này không ăn được!',trangSo('c','',nutH('viec','Vào lớp học','b')),VUI,'so')],
 b:[
  ()=>{tam={thu:[]};man('b','Đây là tài khoản của mình. Ai mở được? Thử cả hai nhé!',`<h2>Lớp học trực tuyến</h2><div class="hl-dang"><p>Tên tài khoản: <b>lan4a</b></p><p>Mật khẩu: <b class="cham"></b></p><p class="kq" role="status"></p></div><div class="hl-mat hai">${[['minh','Minh gõ đại'],['lan','Lan gõ mật khẩu']].map(([k,t])=>`<button data-h="go" data-v="${k}">${NGUOI[k]().replace('0 0 300 400','30 10 240 230')}<span>${t}</span></button>`).join('')}</div>`,{mi:'cuoi'})},
  ()=>{tam={ma:String(1000+Math.floor(Math.random()*9000)),go:''};man('b','Ting! Điện thoại mình có mã OTP. Nhập giúp mình nhé!',`<div class="hl-otp"><div class="hl-dt"><small>Tin nhắn mới</small><p>Mã OTP của bạn là</p><b>${tam.ma}</b><small>Chỉ dùng một lần</small></div><div><h2>Nhập mã OTP</h2><div class="hl-o" role="status">${'<i></i>'.repeat(4)}</div><div class="hl-so-phim">${[1,2,3,4,5,6,7,8,9,'x',0].map(n=>`<button data-h="so" data-v="${n}" ${n==='x'?'aria-label="Xóa một số"':''}>${n==='x'?'Xóa':n}</button>`).join('')}</div></div></div>`,VUI)},
  ()=>man('b','Giờ tới vân tay. Đặt ngón tay vào và giữ yên nhé!',`<h2>Sinh trắc học: vân tay</h2><button class="hl-van" data-h="van" aria-label="Giữ để quét vân tay"><svg class="vong" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54"/><circle class="chay" cx="60" cy="60" r="54" pathLength="100"/></svg>${HINH.van}</button>`,{mi:'cuoi',tay:'gio'}),
  ()=>man('b','Còn khuôn mặt nữa. Ai mở được máy của mình?',`<h2>Sinh trắc học: khuôn mặt</h2><div class="hl-mat">${[['minh',NGUOI.minh()],['gau',gau()],['lan',lan({mi:'cuoi'})]].map(([k,h])=>`<button data-h="quet" data-v="${k}" aria-label="Quét khuôn mặt ${{minh:'Minh',gau:'gấu bông',lan:'Lan'}[k]}">${h.replace('0 0 300 400','30 10 240 230')}<i></i><span>${{minh:'Minh',gau:'Gấu bông',lan:'Lan'}[k]}</span></button>`).join('')}</div>`,{mi:'cuoi'}),
  ()=>xepThe('b','Cái nào giúp trang Web biết chắc đúng là mình?','Thông tin xác thực',[[HINH.taikhoan,'Tên tài khoản',1],[HINH.mk,'Mật khẩu',1],[HINH.otp,'Mã OTP',1],[HINH.van,'Vân tay',1],[HINH.mat,'Khuôn mặt',1],
    [HINH.ao,'Màu áo',0,'Ai mặc áo giống mình cũng được mà!'],[HINH.com,'Món mình thích',0,'Bạn mình cũng biết mình thích món gì!']],5),
  ()=>man('b','Nhờ vậy Minh không vào được tài khoản của mình!',trangSo('x','Vân tay, khuôn mặt gọi là <b>sinh trắc học</b>.',nutH('viec','Đăng ký thi vẽ','c')),VUI,'so')],
 c:[
  ()=>{tam={i:0,ds:tron(PHIEU)};vePhieu()},
  ()=>man('c','Đủ hết rồi! Gửi phiếu giúp mình nhé!',`${phieuThi(4)}${nutH('gui','Gửi phiếu')}`,VUI),
  ()=>man('c','Mình tự điền thì phiếu mới có chữ!',trangSo('b','<b>Biểu mẫu</b> là tờ phiếu có ô trống để điền.',nutH('viec','Xếp lại cả ba','d')),VUI,'so')],
 d:[...XEP.map((x,i)=>()=>man('d','Cái này thuộc loại nào?',`<div class="hl-moi">${x[1]()}<b>${x[2]()}</b><small>${i+1} trên ${XEP.length}</small></div><div class="hl-ba">${Object.entries(LOAI).map(([k,[t,h]])=>`<button data-h="loai" data-v="${k}">${vatTo[h]}<span>${t}</span></button>`).join('')}</div>`,{mi:'cuoi'})),
  ()=>man('d','Bạn giỏi quá! Mang sổ bí kíp đi làm lễ tân thôi!',`<div class="hl-ba xong">${Object.entries(LOAI).map(([k,[t,h]])=>`<div>${vatTo[h]}<span>${t}</span><small>${{c:'Trang Web tự ghi',x:'Để biết đúng là em',b:'Em tự điền'}[k]}</small></div>`).join('')}</div>${nutH('nhanviec','Tới khách sạn Mây')}`,VUI)]
};
const phieuThi=n=>`<h2>Biểu mẫu đăng ký thi vẽ</h2><div class="hl-phieu">${PHIEU.map(([,t,v],i)=>`<p class="${i===n?'dang':''}">${t}: <b>${i<n?v:''}</b></p>`).join('')}</div>`;
function vePhieu(){man('c',tam.i?'Ô tiếp theo hỏi gì? Chọn đúng nhé!':'Mẹ cho mình thi vẽ! Ô đang sáng hỏi gì? Chọn giúp mình!',
  `${phieuThi(tam.i)}<div class="hl-the">${tam.ds.filter(x=>PHIEU.indexOf(x)>=tam.i).map(x=>`<button data-h="dien" data-v="${x[0]}">${HINHP[x[0]]}<span>${x[2]}</span></button>`).join('')}</div>`,{mi:'cuoi'})}

/* ----- Em chạm vào thì chuyện gì xảy ra ----- */
const CHAM={
 khachsan(){toi(GIO[tt.max][2])},hoclai(){toi('0')},nhanviec(){toi('1mo')},viec(k){toi('0'+k)},
 tieng(k){tt.hoc.tieng=k;buoc('a',1)},
 async xem(k){tt.hoc.vid=k;luu();man('a',`Xem video ${VID[k][0]} nào!`,`<div class="hl-phim">${HINHVID[k][2]}<i></i></div>`,VUI);await cho(1900);buoc('a',2)},
 async tim(_,b){b.innerHTML=TIM(1);b.classList.add('no');lanNoi('Cảm ơn bạn!',VUI);await cho(1100);buoc('a',3)},
 molai(){buoc('a',4)},
 async lat(){$('.hl-may').classList.add('lat');await cho(it?0:450);buoc('a',5);$('.hl-may').classList.add('lat-ra')},
 async xep(v,b){const x=tam.ds[v];if(!x[2]){rung(b);return lanNoi(x[3],LO)}
  b.classList.add('di');b.disabled=true;tam.vao.push(v);$('.hl-trong').insertAdjacentHTML('beforeend',`<span>${x[0]}${x[1]}</span>`);
  const het=tam.vao.length===tam.ds.filter(y=>y[2]).length;lanNoi(het?'Đủ rồi, giỏi quá!':'Đúng rồi! Còn gì nữa không?',VUI);
  if(het){const k=tt.o[1],n=tam.tiep;await cho(1500);buoc(k,n)}else $('.hl-the button:enabled').focus({preventScroll:true})},
 async go(k,b){const l=k==='lan',o=$('.cham'),kq=$('.kq');kq.textContent='';
  for(let n=1;n<=(l?6:4);n++){o.textContent='•'.repeat(n);await cho(200)}
  kq.textContent=l?'Mở cửa! Chào Lan!':'Sai mật khẩu!';kq.className='kq '+(l?'dung':'sai');if(!l)rung($('.hl-dang'));
  lanNoi(l?'Mật khẩu này chỉ mình biết thôi!':'Minh không biết mật khẩu nên không vào được!',l?VUI:NGAC);b.disabled=true;tam.thu.push(k);await cho(1700);
  if(tam.thu.length===2)return buoc('b',1);o.textContent='';kq.textContent='';lanNoi('Giờ thử bạn còn lại nhé!',{mi:'cuoi'});$('.hl-mat button:enabled').focus({preventScroll:true})},
 async so(v){if(v==='x')tam.go=tam.go.slice(0,-1);else if(tam.go.length<4)tam.go+=v;
  const ve=()=>$('.hl-o').innerHTML=[0,1,2,3].map(i=>`<i>${tam.go[i]??''}</i>`).join('');ve();
  if(tam.go.length<4)return;
  if(tam.go===tam.ma){$('.hl-o').classList.add('dung');lanNoi('Khớp rồi! Mã chỉ gửi tới máy của mình nên người khác không có.',VUI);await cho(2300);return buoc('b',2)}
  rung($('.hl-o'));lanNoi('Chưa khớp, bạn nhìn lại điện thoại nhé!',LO);await cho(900);tam.go='';ve()},
 async van(_,b){b.classList.add('xong');lanNoi('Mở được rồi! Vân tay không ai giống ai.',VUI);await cho(1900);buoc('b',3)},
 async quet(k,b){b.classList.add('quet');await cho(1100);b.classList.remove('quet');
  if(k!=='lan'){rung(b);b.classList.add('truot');return lanNoi('Không khớp! Đâu phải mặt mình.',LO)}
  b.classList.add('khop');lanNoi('Khớp rồi, đúng là mình!',VUI);await cho(1600);buoc('b',4)},
 async dien(k,b){if(k!==PHIEU[tam.i][0]){rung(b);const x=PHIEU.find(y=>y[0]===k);return lanNoi(`Đây là ${x[1].toLowerCase()}. Ô đang sáng hỏi ${PHIEU[tam.i][1].toLowerCase()} cơ!`,LO)}
  tam.i++;if(tam.i<4){vePhieu();return tieuDiem()}buoc('c',1)},
 async gui(){$('.hl-phieu').classList.add('bay');lanNoi('Gửi xong rồi, cảm ơn bạn!',VUI);await cho(1200);buoc('c',2)},
 async loai(k,b){const d=tt.hoc.d||0,x=XEP[d];if(k!==x[0]){rung(b);return lanNoi(LOAI[x[0]][2],LO)}
  b.classList.add('khop');lanNoi('Đúng rồi!',VUI);await cho(1000);buoc('d',d+1)}
};
/* ----- Thỏ ở nhà xem trang Web khách sạn: em bấm giúp, trang Web tự ghi từng lần ----- */
const XEMKS=[['vuon','Mình là Thỏ, đang ở nhà. Mở phòng có vườn giúp mình!'],['carot','Giờ mình muốn xem món cà rốt!'],['vuon','Cho mình xem lại phòng có vườn nha!']];
const CAROT='<img src="hinh/ca-rot.svg" alt="">';
const theKS=()=>[['vuon','Phòng có vườn',HINHPHONG.vuon],['ho','Phòng có hồ bơi',HINHPHONG.ho],['carot','Món cà rốt',CAROT]];
const ghiKS=(ds,moi)=>`<div class="hl-ghi"><h3>Trang Web tự ghi</h3><ul>${ds.map((d,i)=>`<li class="${i===moi?'moi':''}">${d}</li>`).join('')}</ul></div>`;
const ghiToi=n=>n?[n>2?GHI[0]:'Xem <b>phòng có vườn</b>',GHI[1]].slice(0,n>1?2:1):[];
function xemKS(){tam={n:0};ban2=false;man('t',XEMKS[0][1],`<h2>Khách sạn Mây</h2><div class="hl-luoi ks">${theKS().map(([k,t,h])=>`<button data-h="ks" data-v="${k}">${h}<span>${t}</span></button>`).join('')}</div><div id="ghi">${ghiKS([])}</div>`,{mi:'cuoi'})}
CHAM.ks=async(k,b)=>{if(k!==XEMKS[tam.n][0]){rung(b);return lanNoi(k==='ho'?'Không, mình sợ nước lắm!':XEMKS[tam.n][1],LO)}
  tam.n++;b.classList.add('khop');lanNoi(['Đẹp ghê!','Ngon quá!','Mình mê phòng này!'][tam.n-1],{m:'vui',mi:'cuoi'});$('#ghi').innerHTML=ghiKS(ghiToi(tam.n),tam.n===2?1:0);await cho(1500);b.classList.remove('khop');
  if(tam.n<3)return lanNoi(XEMKS[tam.n][1],{mi:'cuoi'});
  lanNoi('Xem xong rồi! Mình tới khách sạn đây!',{m:'vui',mi:'cuoi',tay:'gio'});$('.hl-luoi').outerHTML=nutH('sang','Về quầy đón Thỏ','1hoi');$('.hl-nut').focus({preventScroll:true})};
CHAM.sang=k=>toi(k);
/* Thỏ xóa Cookies: em bấm nút xóa thật */
function xoaKS(){ban2=false;man('t','Trang Web nhớ mình xem gì hả? Xóa giúp mình với!',`<h2>Cookies đã lưu</h2><div id="ghi">${ghiKS(GHI)}</div>${nutH('xoa','Xóa Cookies')}`,{may:'lo'})}
CHAM.xoa=async(_,b)=>{$('.hl-ghi').classList.add('bay');b.style.visibility='hidden';await cho(it?0:1000);
  $('#ghi').innerHTML='<p class="hl-trong-tron">Không còn Cookies nào.</p>';lanNoi('Xóa xong rồi, cảm ơn bạn!',{m:'vui',mi:'cuoi'});b.outerHTML=nutH('sang','Về quầy lễ tân','4hoi');$('.hl-nut').focus({preventScroll:true})};
/* ----- 8 giờ tối, ở nhà: trang lạ đòi thông tin trên máy của Lan ----- */
const oLa=(a='',b='')=>`<p>Địa chỉ nhà: <b>${a}</b></p><p>Mật khẩu: <b>${b}</b></p>`;
function tinLa(){ban2=false;man('t','Có trang lạ đòi tặng quà! Mình làm gì đây?',`<div class="hl-la"><h2>NHẬN QUÀ NGAY!</h2><div class="hl-dang">${oLa()}</div></div><div class="hl-the">${[['dien','Điền hết'],['nua','Chỉ điền địa chỉ'],['bo','Thoát ra, hỏi bố mẹ']].map(([k,t])=>`<button data-h="la" data-v="${k}"><span>${t}</span></button>`).join('')}</div>`,NGAC)}
CHAM.la=async(k,b)=>{if(k==='bo'){lanNoi('Mình thoát ra đây!',VUI);$('.hl-la').classList.add('bay');await cho(it?0:1100);return toi('5dung')}
  $('.hl-la .hl-dang').innerHTML=oLa('Số 5, đường Hoa Mai',k==='dien'?'••••••':'');await cho(900);
  $('.hl-la').insertAdjacentHTML('beforeend',`<div class="hl-ke">${keLa()}</div>`);lanNoi(k==='dien'?'Ối! Kẻ lạ vào được tài khoản của mình rồi!':'Ối! Kẻ lạ biết nhà mình ở đâu rồi!',LO);await cho(2600);
  tinLa();lanNoi('Làm lại nhé! Bạn chọn cách khác đi.',{may:'lo'});tieuDiem()};
function tinLaXong(){ban2=false;man('t','May quá, mình chưa đưa gì cho trang lạ!',`<h2>Trang lạ hỏi thông tin, em thoát ra và hỏi bố mẹ!</h2>${nutH('sang','Xem lại ba loại thông tin','5ket')}`,VUI,'mo')}
/* Vào từ đầu việc thì làm lại từ bước đầu, tải lại trang thì ở đúng bước đang làm */
const viecHoc=k=>m=>{tt.hoc??={};if(m===true||!BUOC[k][tt.hoc[k]])tt.hoc[k]=0;luu();ban2=false;BUOC[k][tt.hoc[k]]()};
const HOC={
 '0'(m){tt.hoc??={};ban2=false;if(m===true){tt.da={};luu()}
  man('','Chào bạn, mình là Lan! Tối nay lên mạng cùng mình nhé!',`<h2>Trang Web biết gì về mình?</h2>${nutH('viec','Mở máy cùng Lan','a')}`,VUI,'mo')},
 '0a':viecHoc('a'),'0b':viecHoc('b'),'0c':viecHoc('c'),'0d':viecHoc('d')};

function ganHoc(){
  const h=$('#hoc');let giu;
  h.addEventListener('click',async ev=>{
    const b=ev.target.closest('[data-h]');if(!b||b.disabled)return;const k=b.dataset.h;
    if(ban2&&k!=='hoclai'&&k!=='khachsan')return;
    if(k==='van'&&ev.detail&&!b.dataset.du)return; /* chuột, ngón tay thì phải giữ; bàn phím thì Enter là được */
    const l=luot;ban2=true;await CHAM[k](b.dataset.v,b);if(l===luot)ban2=false});
  h.addEventListener('pointerdown',ev=>{const b=ev.target.closest('.hl-van');if(!b||ban2)return;b.classList.add('giu');
    giu=setTimeout(()=>{giu=0;b.dataset.du=1;ban2=true;CHAM.van('',b)},1200)});
  for(const s of['pointerup','pointercancel','pointerout'])h.addEventListener(s,ev=>{const b=ev.target.closest('.hl-van');if(!b||!giu||b.contains(ev.relatedTarget))return;
    clearTimeout(giu);giu=0;b.classList.remove('giu');lanNoi('Nhấc tay sớm quá, giữ lâu hơn chút nhé!',LO)});
  h.addEventListener('contextmenu',ev=>{if(ev.target.closest('.hl-van'))ev.preventDefault()});
  addEventListener('keydown',ev=>{if(!$('#hoc .hl-so-phim'))return;const v=ev.key==='Backspace'?'x':ev.key;if(/^[0-9x]$/.test(v))$(`.hl-so-phim [data-v="${v}"]`).click()})}
