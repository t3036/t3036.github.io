/* tt = {p: ngày, b: bước trong ngày, x: việc đang làm của bước, max: ngày xa nhất, vd: Vận dụng}
   x: thu = [thẻ đã bấm theo thứ tự]; chia = {i, c: nút vừa bấm}; hoi = số thứ tự ý đã chọn; chot = xem ở BUOC.chot */
const KHOA='spark2-b34-3',it=matchMedia('(prefers-reduced-motion:reduce)').matches;
const $=s=>document.querySelector(s),trang=$('#trang');
let tt={p:0,b:0,x:null,max:0};
const luu=()=>{try{localStorage.setItem(KHOA,JSON.stringify(tt))}catch{}};
const nut=(c,v,l='')=>`<button class="nut ${l}" data-v="${v}">${c}</button>`;
const buoc=()=>NGAY[tt.p].buoc[tt.b];

function muc(){
  $('#muc').hidden=!tt.max;
  $('#muc').innerHTML=NGAY.map((t,i)=>{const n=i===0?'Đầu':i===7?'Hoa':i===8?(innerWidth<860?'Đố':'Vận dụng'):i;
    return `<button data-trang="${i}" class="${i===8?'rong':''} ${i<=tt.max?'qua':''}" ${i===tt.p?'aria-current="page"':''} ${i>tt.max?'disabled':''} aria-label="${t.ten}"><span>${n}</span></button>`}).join('')}

function ve(cuon){
  const T=NGAY[tt.p];
  ['--n1','--n2','--n3'].forEach((k,i)=>document.body.style.setProperty(k,T.mau[i]));
  $('#ten').textContent=tt.p?T.ten:'Bài 34. Phân loại nội dung kĩ thuật số';$('#tua').hidden=!tt.p;muc();
  /* Hai nút biểu tượng: mũi tên vòng = học lại ngày đang mở; mũi tên về vạch = học lại từ đầu, xóa hết tiến độ */
  const h=$('#hoc-lai');h.hidden=tt.p<1||tt.p>6;h.title='Học lại ngày '+tt.p;h.setAttribute('aria-label',h.title);
  $('#hoc-dau').hidden=tt.p<1||tt.p===7;
  trang.className=tt.p>0&&tt.p<7&&/chia|chot/.test(buoc().l)?buoc().l+(buoc().l==='chot'?'-buoc':''):'';
  if(tt.p===8)return veVanDung(cuon);
  const bia=(c,h,p,n)=>`<div class="bia"><div class="tranh">${c}</div><div class="chu"><h2>${h}</h2>${p.map(x=>`<p>${x}</p>`).join('')}<div class="hai">${n}</div></div></div>`;
  if(tt.p===0)trang.innerHTML=bia(canhTo(dat(320,290,1.45,mam('vui',{la:2})),'Mầm, một cây nhỏ đang cười trong chậu',.72),'Chăm Mầm',['Mầm là cây nhỏ sống trong máy tính của em. Em cho Mầm xem gì, Mầm sẽ làm theo cái đó.','<b>Mỗi ngày Mầm gặp một chuyện trên mạng. Em giúp đúng, Mầm mọc thêm một chiếc lá!</b>'],nut('Bắt đầu chăm Mầm','sang'));
  else if(tt.p===7)trang.innerHTML=bia(canhTo(dat(206,306,1.32,me('cuoi','xuoi om'))+dat(432,326,1.16,mam('vui',{la:8,hoa:1})),'Mầm nở hoa, mẹ đứng cạnh mỉm cười',.72),'Mầm nở hoa rồi!',['Sáu ngày qua, em chọn giúp Mầm điều an toàn, nên Mầm lớn khỏe và nở hoa.','Giờ em thử trả lời 14 câu nhé!'],nut('Làm Vận dụng','sang')+nut('Chăm lại từ đầu','dau','nhe'));
  else if(buoc().l==='chia')trang.innerHTML=BUOC.chia(buoc());
  else{const [c,loi,phai]=BUOC[buoc().l](buoc());
    trang.innerHTML=`<div class="san"><div class="khung">${c}</div>${loi?`<p class="ke" aria-live="polite"><span>${loi}</span></p>`:''}</div><section class="phai" id="phai">${phai}</section>`}
  if(!cuon)return;
  if(cuon==='dau')scrollTo({top:0});
  (trang.querySelector('.phai .nut:enabled')||trang.querySelector('.nut,.the'))?.focus({preventScroll:true});
  if(cuon==='kq'&&innerWidth<=860)trang.querySelector('.kq-buoc,.tiep')?.scrollIntoView({block:'nearest',behavior:it?'auto':'smooth'})}

const de=b=>`<div class="de"><h2>${b.h}</h2><p>${b.p}</p></div>`;
const kq=(ok,h,p,n)=>`<div class="kq-buoc ${ok?'dung':''}" aria-live="polite"><h2>${h}</h2><p>${p}</p>${n}</div>`;
/* Hình trên hai nút phân loại: nút trái là loại tốt, nút phải là loại cần tránh */
const hn=d=>`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`,KHIEN='<path d="M24 5Q32 11 41 11Q42 34 24 43Q6 34 7 11Q16 11 24 5Z"/>',THAN='<rect x="9" y="22" width="30" height="21" rx="5"/><path d="M24 30v5"/>';
const HINHNUT={khien:hn(KHIEN+'<path d="M16 24l6 6l11-12"/>'),nut:hn(KHIEN+'<path d="M26 9l-6 11l9 5l-6 11"/>'),cam:hn('<circle cx="24" cy="24" r="18"/><path d="M12 12l24 24"/>'),khoa:hn(THAN+'<path d="M15 22v-6a9 9 0 0 1 18 0v6"/>'),ho:hn(THAN+'<path d="M15 22v-8a9 9 0 0 1 17-4"/>')};
const BUOC={
  thu(b){
    const x=tt.x||[],cuoi=x.at(-1),con=b.y.length-new Set(x).size,y=b.y[cuoi];
    return [y?y[1](x.map(i=>b.y[i][3])):b.dau(),y?y[2]+(!con&&b.het?' '+b.het:''):b.kc,
     de(b)+`<div class="cac-the">${b.y.map((t,i)=>`<button class="the ${x.includes(i)?'da':''}" data-i="${i}" aria-pressed="${i===cuoi}">${t[0]}</button>`).join('')}</div><div class="tiep">${con?`<p>Còn ${con} ${b.y.length===con?'thẻ':'thẻ nữa'}</p>`:nut(b.tiep,'buoc')}</div>`]},
  chia(b){
    const {i=0,c}=tt.x||{},y=b.y[i],xong=c!==undefined,ok=c===y[1],m=mam(!xong?'binh':!ok?'nghi':y[1]?'canthan':'vui');
    const n=(k,the='button',l='')=>`<${the} class="the chon-${k} ${l}" ${the==='button'?`data-i="${k}"`:''}>${HINHNUT[b.ic[k]]}<span>${b.nh[k]}</span></${the}>`;
    return `<div class="tren"><div class="cham" role="img" aria-label="Cái thứ ${i+1} trong ${b.y.length}">${b.y.map((_,j)=>`<i class="${j<i||(j===i&&ok)?'d':j===i?'n':''}"></i>`).join('')}</div><div class="de"><h2>${b.h}</h2></div></div>
     <div class="san"><div class="khung">${b.man?b.man(y,m,ok):san(theND(...y.slice(3),y[0]),m,'',y[0].join(' '))}</div>
     <div class="thoai ${xong?(ok?'dung':'sai'):''}" aria-live="polite">${xong?`<h2>${ok?'Đúng rồi!':'Chưa đúng đâu!'}</h2>`:''}<p>${!xong?b.p:ok?y[2]:b.goi}</p></div></div>
     <div class="dai ${xong?'xong':''}">${xong?n(c,'div',ok?'dung':'sai')+(ok?nut(i+1<b.y.length?'Cái tiếp theo':b.tiep,'chia-tiep'):nut('Chọn lại','lai')):n(0)+n(1)}</div>`},
  hoi(b){
    const y=b.y[tt.x];
    return [y?y[2]():b.dau(),y?`Em chọn: ${y[0]}`:b.kc,de(b)+(y?kq(y[1],y[3],y[4],y[1]?nut(b.tiep,'buoc'):nut('Chọn lại','lai'))
      :`<div class="cac-y">${b.y.map((t,i)=>`<button class="the" data-i="${i}">${t[0]}</button>`).join('')}</div>`)]},
  /* x: {d: [câu đã ghép đúng], cam: từ đang cầm, sai: từ vừa ghép sai} */
  chot(b){
    const {d=[],cam,sai}=tt.x||{},het=d.length===b.y.length,tu=tuCua(b),con=tu.map((_,i)=>(i*2+1)%tu.length).filter(i=>!d.includes(i));
    return [canhTo(dat(320,298,1.38,mam('vui',het?{la:tt.p+2,moi:1}:{la:tt.p+1})),het?'Mầm mọc thêm một chiếc lá':'Mầm đang chờ',.72),het?`Mầm mọc thêm lá rồi! Mầm có ${tt.p+2} chiếc lá.`:`Em ghép đủ ${b.y.length} câu thì Mầm mọc thêm một chiếc lá!`,
     `<div class="chot">${het&&b.anh?`<img src="hinh/${b.anh}" alt="">`:''}<h2>${b.h}</h2>${het?'':`<p class="viec">Từ nào còn thiếu? Em kéo từ vào chỗ trống nhé!</p><div class="kho">${con.map(i=>`<button class="tu" data-tu="${i}" aria-pressed="${cam===i}">${tu[i]}</button>`).join('')}</div>`}
      <ul>${b.y.map((x,i)=>`<li data-cau="${i}">${x.replace(/\[(.+?)\]([.,:]?)/,(_,t,dau)=>`<span class="lien">${d.includes(i)?`<b class="da-ghep">${t}</b>`:`<button class="o" data-o="${i}" aria-label="Chỗ trống câu ${i+1}"></button>`}${dau}</span>`)}</li>`).join('')}</ul></div>
      ${het?`<div class="kq-buoc dung" aria-live="polite"><h2>Đúng hết rồi! Em nhớ bài giỏi lắm!</h2></div><div class="hai-cuoi">${nut(tt.p===6?'Xem Mầm nở hoa':'Sang ngày '+(tt.p+1),'sang')}${nut('Học lại ngày '+tt.p,'hoc-lai','nhe')}</div>`
       :`<p class="nhac ${sai===undefined?'dung':''}" aria-live="polite">${cam!==undefined?`Giờ em chạm vào chỗ trống hợp với “${tu[cam]}” nhé!`:sai!==undefined?`“${tu[sai]}” chưa hợp với câu này. Em đọc lại cả câu nhé!`:d.length?`Đúng rồi! Còn ${b.y.length-d.length} câu nữa.`:''}</p>`}`]}
};
const tuCua=b=>b.y.map(x=>x.match(/\[(.+?)\]/)[1]);
/* Ghép một từ vào một câu; dùng chung cho kéo thả và chạm */
function ghep(tu,cau){
  const x=tt.x||{},d=x.d||[];if(d.includes(cau))return;
  tt.x=tu===cau?{d:[...d,cau]}:{d,sai:tu};luu();
  if(tt.x.d.length===buoc().y.length)return ve('kq');
  ve();const o=tu!==cau&&trang.querySelector(`[data-o="${cau}"]`);if(o)o.classList.add('lech');
  trang.querySelector('.tu').focus({preventScroll:true})}
/* Kéo thả bằng chuột hoặc ngón tay; nhích dưới 6px thì coi là chạm */
let vuaKeo=false;
trang.addEventListener('pointerdown',e=>{
  vuaKeo=false;const t=e.target.closest('.tu');if(!t||e.button)return;
  const x0=e.clientX,y0=e.clientY,z=t.getBoundingClientRect().width/t.offsetWidth||1;let o=null;
  t.setPointerCapture(e.pointerId);
  const tim=e=>{t.style.pointerEvents='none';const n=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-cau]');t.style.pointerEvents='';return n?.querySelector('.o')||null};
  const di=e=>{const dx=e.clientX-x0,dy=e.clientY-y0;if(!vuaKeo&&Math.hypot(dx,dy)<6)return;
    vuaKeo=true;t.classList.add('keo');t.style.translate=`${dx/z}px ${dy/z}px`;const n=tim(e);if(n!==o){o?.classList.remove('don');n?.classList.add('don');o=n}};
  const xong=e=>{t.removeEventListener('pointermove',di);t.removeEventListener('pointerup',xong);t.removeEventListener('pointercancel',xong);
    o?.classList.remove('don');t.classList.remove('keo');t.style.translate='';
    if(vuaKeo&&o&&e.type==='pointerup')ghep(+t.dataset.tu,+o.dataset.o)};
  t.addEventListener('pointermove',di);t.addEventListener('pointerup',xong);t.addEventListener('pointercancel',xong)});

function hocDau(){
  if(tt.max>1&&!confirm('Học lại từ đầu thì bài xóa hết phần em đã làm, kể cả Vận dụng. Em muốn học lại không?'))return;
  tt={p:1,b:0,x:null,max:1};chon={};toiTrang(1)}
function toiTrang(p){Object.assign(tt,{p,b:0,x:null,max:Math.max(tt.max,p)});luu();history.replaceState(null,'','#'+p);ve('dau')}
trang.addEventListener('click',e=>{
  if(tt.p===8)return;
  const tu=e.target.closest('.tu'),o=e.target.closest('.o');
  if(tu||o){if(vuaKeo)return;const cam=tt.x?.cam;
    if(o&&cam!==undefined)return ghep(cam,+o.dataset.o);
    if(tu){tt.x={d:tt.x?.d||[],cam:+tu.dataset.tu};ve();trang.querySelector(`[data-tu="${tu.dataset.tu}"]`).focus({preventScroll:true})}
    return}
  const t=e.target.closest('[data-i]'),v=e.target.closest('[data-v]')?.dataset.v;
  if(t){const i=+t.dataset.i,l=buoc().l;
    tt.x=l==='thu'?[...(tt.x||[]).filter(j=>j!==i),i]:l==='chia'?{i:tt.x?.i||0,c:i}:i;
    luu();ve('kq');if(l==='thu'&&!trang.querySelector('.tiep .nut'))trang.querySelector(`[data-i="${i}"]`).focus({preventScroll:true});return}
  if(v==='sang')return toiTrang(tt.p+1);
  if(v==='dau')return hocDau();
  if(v==='hoc-lai')return toiTrang(tt.p);
  if(v==='lai')tt.x=buoc().l==='chia'?{i:tt.x.i}:null;
  else if(v==='chia-tiep'&&tt.x.i+1<buoc().y.length)tt.x={i:tt.x.i+1};
  else if(v==='buoc'||v==='chia-tiep'){tt.b++;tt.x=null}
  else return;
  luu();ve('dau')});
$('#hoc-lai').addEventListener('click',()=>toiTrang(tt.p));
$('#hoc-dau').addEventListener('click',hocDau);
$('#muc').addEventListener('click',e=>{const x=e.target.closest('[data-trang]');if(x)toiTrang(+x.dataset.trang)});
/* Thầy cô nhảy thẳng: thêm #1 … #8 sau địa chỉ */
const theoDiaChi=()=>{const m=location.hash.match(/^#([0-8])$/);if(m&&+m[1]!==tt.p)Object.assign(tt,{p:+m[1],b:0,x:null,max:Math.max(tt.max,+m[1])});return m};
addEventListener('hashchange',()=>{if(theoDiaChi()){luu();ve('dau')}});
/* Tiến độ lưu bị hỏng thì vẽ sẽ lỗi: bắt đầu lại, không để trang trắng */
try{tt={...tt,...JSON.parse(localStorage.getItem(KHOA))};theoDiaChi();ve()}catch{tt={p:0,b:0,x:null,max:0};theoDiaChi();ve()}
/* Chữ trong hình vẽ xong trước khi phông tải tới thì trình duyệt không tự đổi: vẽ lại chữ khi phông về */
document.fonts.load('600 24px "Be Vietnam Pro"','aưễ');
document.fonts.addEventListener('loadingdone',()=>document.querySelectorAll('svg text').forEach(t=>t.replaceWith(t.cloneNode(true))));
