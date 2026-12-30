/* 14 câu, lời đề giữ nguyên slide 26–39. ds: từng ý chọn 1 trong 2; mc: chọn 1; hai: chọn 2. d = đáp án. */
const DS='Đúng|Sai';
const CAU=[
{h:'Với mỗi câu phát biểu về nội dung kĩ thuật số không an toàn, em hãy chọn Đúng hoặc Sai.',l:DS,y:[['Xem Video quay hành vi bạo lực là an toàn vì em không đích thân tham gia vào hành vi bạo lực đó',1],['Nói chuyện với người lạ trong phòng Chat là an toàn vì đó là hoạt động trực tuyến, không phải gặp mặt trực tiếp',1],['Đọc các nội dung thúc đẩy thái độ thù địch có thể làm giảm khả năng chấp nhận sự đa dạng trong em',0]],v:'Chỉ xem hay chỉ Chat vẫn có hại. Đọc nhiều nội dung thù địch làm mình khó chấp nhận người khác mình.'},
{h:'Với mỗi câu phát biểu về nội dung kĩ thuật số, em hãy chọn Đúng hoặc Sai.',l:DS,y:[['Mọi thứ trên mạng đều là thật',1],['Mọi thứ trên mạng đều không an toàn',1],['Xem nội dung không an toàn có thể làm thay đổi suy nghĩ của em',0]],v:'Trên mạng có cái thật, cái không thật; có cái an toàn, cái không an toàn.'},
{h:'Với mỗi câu phát biểu về tính an toàn của nội dung kĩ thuật số, em hãy chọn Đúng hoặc Sai.',l:DS,y:[['Liên kết trong Email luôn là những liên kết an toàn',1],['Mã hoá là một loại bảo mật',0],['Biểu tượng ổ khoá trên thanh địa chỉ của trình duyệt Web cho biết đó là một trang Web bảo mật',0]],v:'Liên kết trong thư lạ có thể dẫn tới phần mềm độc hại. Mã hóa giống như khóa thông tin vào hộp.'},
{h:'Với mỗi câu phát biểu về tính an toàn của các hành vi kĩ thuật số, hãy chọn An toàn hoặc Không an toàn.',l:'An toàn|Không an toàn',y:[['Tập tin đính kèm mà em nhận được từ người lạ',1],['Video cổ vũ những hành vi gây hại',1],['Nội dung hướng dẫn cách vẽ một con rồng',0],['Trò chơi mang tính giáo dục',0]],v:'Tệp của người lạ có thể giấu Virus. Video dạy vẽ và trò chơi giáo dục giúp em học và chơi vui.'},
{h:'Em hãy xác định tùy chọn nào là nội dung kĩ thuật số không an toàn?',c:['Phòng Chat bàn luận về bạo lực','Trang Web đố vui về địa lí','Blog nơi giáo viên của em đề xuất các đầu sách','Video chỉ em cách làm bánh Cupcake'],d:[0],v:'Nội dung bạo lực là không an toàn, dù ở Video hay phòng Chat. Ba tùy chọn kia giúp em học điều hay.'},
{h:'Với mỗi câu phát biểu về nội dung kĩ thuật số không an toàn, em hãy chọn Đúng hoặc Sai.',l:DS,y:[['Xem nội dung không thích hợp trên mạng luôn là một hành vi cố ý.',1],['Quay lại trang không thích hợp là một cách hay để đảm bảo nội dung đó đúng là không an toàn.',1],['Nếu nói cho cha mẹ hoặc giáo viên biết khi em nhìn thấy nội dung không thích hợp trên mạng, em sẽ gặp rắc rối.',1]],v:'Có khi video tự chạy, như chuyện của Mầm. Thấy không ổn thì tắt đi và kể với người lớn, em không có lỗi.'},
{h:'Em hãy cho biết, https của trang Web cho ta biết điều gì?',c:['Một trang Web an toàn','Một trang Web có các mối đe dọa tiềm ẩn','Một trang Web không an toàn','Một trang Web do chính phủ giám sát'],d:[0],v:'https cho biết thông tin em gửi đi được mã hóa.'},
{h:'Bước tiếp theo an toàn nhất là gì khi em nhận được một siêu liên kết (URL) trong Email từ một người gửi mà em không biết?',c:['Trả lời và hỏi người gửi URL có an toàn để mở không','Dừng lại, tạm dừng và nói chuyện với người lớn','Chuyển tiếp nó đến càng nhiều người càng tốt','Nhấp vào liên kết để xem những gì họ làm'],d:[1],v:'Hỏi người gửi thì kẻ xấu vẫn nói “an toàn mà”. Người lớn em quen mới đáng tin.'},
{h:'Em hãy cho biết, tùy chọn nào sau đây sẽ giúp người dùng tránh được các nội dung độc hại trực tuyến?',c:['Không mở các Email đính kèm lạ','Sử dụng mật khẩu yếu','Nhấp vào các Banner quảng cáo','Chia sẻ thông tin cá nhân'],d:[0],v:'Không mở tệp lạ thì Virus không chui vào máy được.'},
{h:'Em hãy cho biết, phát biểu nào sau đây mô tả chính xác một trang Web an toàn?',c:['Một trang Web cho phép tải xuống dữ liệu nhanh hơn','Một trang Web xử lí và bảo vệ thông tin cá nhân của em','Một trang Web ít có khả năng bị sập','Một trang Web thường xuyên được giám sát bởi chính phủ'],d:[1],v:'An toàn là giữ được thông tin của em, không phải là chạy nhanh hay ít bị sập.'},
{h:'Em hãy cho biết, tùy chọn nào là phát biểu đúng về phần mềm độc hại?',c:['Phần mềm độc hại chỉ có Ransomware','Phần mềm độc hại chỉ có Virus','Phần mềm độc hại chỉ các mối đe dọa máy tính không phải là Virus','Phần mềm độc hại bao gồm Virus và tất cả các mối đe dọa máy tính khác'],d:[3],v:'Virus và Ransomware đều là phần mềm độc hại, và còn nhiều loại khác nữa.'},
{h:'Em hãy cho biết, tùy chọn nào nên được sử dụng với phương tiện truyền thông xã hội để giúp bảo vệ danh tính cá nhân?',c:['Cài đặt quyền riêng tư','Danh tính bí mật','Nhóm riêng tư','Nhóm công khai'],d:[0],v:'Cài đặt quyền riêng tư cho em chọn ai được xem trang của mình.'},
{h:'Em hãy cho biết, tùy chọn nào là cách để tạo mật khẩu mạnh? (Chọn 2)',c:['Sử dụng thông tin cá nhân như địa chỉ hoặc số điện thoại.','Không sử dụng mật khẩu duy nhất cho các tài khoản quan trọng.','Sử dụng một cụm từ dễ suy nghĩ ra.','Sử dụng hỗn hợp các chữ cái và kí hiệu.'],d:[1,3],v:'“Không sử dụng mật khẩu duy nhất” nghĩa là không dùng chung một mật khẩu cho nhiều tài khoản.'},
{h:'Phần mềm diệt Virus là gì?',c:['Ăn cắp, xem hoặc làm hỏng dữ liệu của người dùng khác.','Một chương trình bảo vệ máy tính hoặc mạng khỏi phần mềm độc hại (Computer Viruses).','Một hình thức quấy rối trực tuyến.','Khả năng cho nhiều người dùng truy cập vào cùng một tập tin.'],d:[1],v:'Đó là bức tường kính em xây cho nhà của Mầm.'}
];
/* tt.vd = {i: câu đang làm, kq: [true|false…], tl: câu trả lời của câu vừa chấm, xong} */
let chon={};
const dungHet=(c,x)=>c.y?c.y.every((y,i)=>x[i]===y[1]):c.d.length===Object.keys(x).length&&c.d.every(k=>x[k]);
const du=(c,x)=>c.y?c.y.every((_,i)=>x[i]!==undefined):Object.keys(x).length===c.d.length;
function veVanDung(cuon){
  tt.vd??={i:0,kq:[],tl:null};const v=tt.vd;
  if(v.i>=CAU.length)return ketQua();
  const c=CAU[v.i],cham=!!v.tl,x=v.tl||chon,ok=cham&&v.kq[v.i],nh=c.l?.split('|');
  const than=c.y?`<div class="ds">${c.y.map((y,i)=>`<div class="hang ${cham?(x[i]===y[1]?'dung':'sai'):''}"><span id="y${i}">${y[0]}${cham&&x[i]!==y[1]?` <span class="nhan">Đáp án: ${nh[y[1]]}</span>`:''}</span><span class="chon" role="group" aria-labelledby="y${i}">${nh.map((n,j)=>`<button class="lc" data-y="${i}" data-j="${j}" aria-pressed="${x[i]===j}" ${cham?'disabled':''}>${n}</button>`).join('')}</span></div>`).join('')}</div>`
   :`<div class="ds ${c.d.length>1?'hai-o':''}">${c.c.map((t,i)=>`<button class="lc ${cham?(c.d.includes(i)?'dung':x[i]?'sai':''):''}" data-c="${i}" aria-pressed="${!!x[i]}" ${cham?'disabled':''}><span class="dau-c"></span><span>${t}${cham&&c.d.includes(i)?' <span class="nhan">Đáp án đúng</span>':''}</span></button>`).join('')}</div>`;
  const canh=svg(240,400,'<rect x="-400" y="-600" width="1040" height="1100" fill="var(--n1)"/><path d="M-400,316Q120,300 640,316V600H-400Z" fill="var(--n2)"/>'+dat(120,232,1.1,mam(!cham?'binh':ok?'vui':'nghi',{la:8,hoa:1}))).replace('xMidYMid slice','xMidYMax meet');
  trang.innerHTML=`<div class="vd"><div class="ban"><div class="khung">${canh}</div><div class="vay" aria-label="Câu ${v.i+1} trên ${CAU.length}">${CAU.map((_,i)=>`<i class="${v.kq[i]===true?'d':v.kq[i]===false?'s':''} ${i===v.i?'n':''}">${i+1}</i>`).join('')}</div></div>
   <section class="cau" id="phai"><h2>Câu ${v.i+1}. ${c.h}</h2>${than}<div class="duoi" aria-live="polite"><div>${cham?`<h3 class="${ok?'d':'s'}">${ok?'Đúng rồi, giỏi lắm!':'Chưa đúng, em xem đáp án nhé.'}</h3><p>${c.v}</p>`:`<p>${c.y?'Em chọn cho từng ý, rồi bấm Trả lời.':c.d.length>1?`Em chọn 2 đáp án (đã chọn ${Object.keys(x).length}), rồi bấm Trả lời.`:'Em chọn một đáp án, rồi bấm Trả lời.'}</p>`}</div>${cham?nut(v.i+1<CAU.length?'Câu tiếp theo':'Xem kết quả','tiep'):`<button class="nut" data-v="cham" ${du(c,x)?'':'disabled'}>Trả lời</button>`}</div></section></div>`;
  if(cuon==='cham'){if(innerWidth<=860)trang.querySelector('.duoi').scrollIntoView({block:'end',behavior:it?'auto':'smooth'});trang.querySelector('.nut').focus({preventScroll:true})}
  else if(cuon)scrollTo({top:0})}
const saoSvg=co=>`<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M30,5Q33,5 36,13L41,22L51,23Q58,25 53,31L46,38L48,49Q48,56 41,53L30,47L19,53Q12,56 12,49L14,38L7,31Q2,25 9,23L19,22L24,13Q27,5 30,5Z" fill="${co?'#f3b94a':'#ebe3dd'}"/></svg>`;
function ketQua(){
  const n=tt.vd.kq.filter(Boolean).length,t=CAU.length,sao=n/t>=.85?3:n/t>=.6?2:0;
  const sai=CAU.map((c,i)=>[c,i]).filter(([,i])=>!tt.vd.kq[i]);
  trang.innerHTML=`<div class="kq"><h2 id="kq-h" tabindex="-1">${sao===3?'Tuyệt vời!':sao?'Giỏi lắm!':'Gần được rồi!'} Em đúng ${n}/${t} câu.</h2>${sao?`<div class="sao" role="img" aria-label="${sao} sao">${[1,2,3].map(i=>saoSvg(i<=sao)).join('')}</div>`:'<p>Đúng từ 9 câu là có sao. Em xem lại câu sai, chăm Mầm lại rồi làm lại nhé!</p>'}
   <div id="nop"></div>
   <div class="hai" style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center">${nut('Làm lại Vận dụng','lam-lai',sao?'nhe':'')}${nut('Chăm Mầm lại từ đầu','doc-lai','nhe')}</div>${sai.length?`<details ${sao?'':'open'}><summary>Xem lại ${sai.length} câu sai</summary><ol>${sai.map(([c,i])=>`<li value="${i+1}">${c.h}<br><span class="nhan">${c.y?c.y.map(y=>y[0].replace(/\.$/,'')+': '+c.l.split('|')[y[1]]).join('<br>'):c.d.map(k=>c.c[k]).join('<br>')}</span><br>${c.v}</li>`).join('')}</ol></details>`:''}</div>`;
  scrollTo(0,0);
  if(sao){guiSao($('#nop'),'spark2-b34','Bài 34: Phân loại nội dung kĩ thuật số',sao,undefined,{dung:n,tong:t})}
  $('.kq').scrollTo?.(0,0);$('#kq-h').focus({preventScroll:true})}
trang.addEventListener('click',e=>{
  if(tt.p!==8)return;const x=e.target.closest('button');if(!x)return;const v=tt.vd,c=CAU[v.i],d=x.dataset;
  if(d.y!==undefined){chon[d.y]=+d.j}
  else if(d.c!==undefined){if(c.d.length===1)chon={[d.c]:1};else if(chon[d.c])delete chon[d.c];else if(Object.keys(chon).length<2)chon[d.c]=1;else return}
  else if(d.v==='cham'){v.tl=chon;v.kq[v.i]=dungHet(c,chon);luu();return veVanDung('cham')}
  else if(d.v==='tiep'){v.i++;v.tl=null;chon={};luu();return veVanDung(1)}
  else if(d.v==='lam-lai'){tt.vd=null;chon={};luu();return veVanDung(1)}
  else if(d.v==='doc-lai'){return hocDau()}
  else return;
  const s=d.y!==undefined?`[data-y="${d.y}"][data-j="${d.j}"]`:`[data-c="${d.c}"]`;veVanDung();trang.querySelector(s).focus({preventScroll:true})});
