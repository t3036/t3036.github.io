/* ===== BỘ CẮT GIẤY ===== */
const it=matchMedia('(prefers-reduced-motion:reduce)').matches;
const TOI='#3d1422',GAU='#a8653a',GAUS='#c98a58',GAUD='#8a4e2b',KEM='#f6dcb8',CAO='#ef7f2e',CAOD='#c95f1a';
const p=(d,f,them='')=>`<path d="${d}" fill="${f}" ${them}/>`;
const net=(d,w=5,c=TOI)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const e=(x,y,rx,ry,f)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"/>`;
const g=s=>`<g class="g">${s}</g>`;

const MIENG={cuoi:p('M126,184Q150,196 174,184Q170,212 150,212Q130,212 126,184Z',TOI)+e(150,205,11,6,'#f08a86'),mim:net('M132,186Q141,195 150,187Q159,195 168,186'),
  o:e(150,192,10,12,TOI),meo:net('M134,196Q142,186 150,193Q158,200 167,190'),lech:net('M136,190Q156,198 172,180'),buon:net('M134,196Q150,182 166,196')};
const mat=(k,x1=108,x2=192,y=134)=>k==='vui'?net(`M${x1-14},${y+4}Q${x1},${y-14} ${x1+14},${y+4}M${x2-14},${y+4}Q${x2},${y-14} ${x2+14},${y+4}`,6)
  :`<g class="mi">${[x1,x2].map(x=>k==='to'?e(x,y,16,17,'#fff')+e(x,y,8,9,TOI)+e(x+3,y-4,3,3,'#fff'):e(x,y,9,11,TOI)+e(x+3,y-4,3.4,3.4,'#fff')).join('')}</g>`
   +(k==='liec'?p(`M${x1-17},${y-15}h34v11q-17,5 -34,0ZM${x2-17},${y-15}h34v11q-17,5 -34,0Z`,GAUD):'');
const MAY={thuong:'M94,106Q108,98 121,105M179,105Q192,98 206,106',cao:'M92,98Q108,84 122,96M178,96Q192,84 208,98',lo:'M92,106Q106,92 122,92M178,92Q194,92 208,106',gian:'M92,96L122,108M178,108L208,96'};

/* Đầu gấu dùng cho Gấu thật và cho mặt nạ của Cáo */
const dauGau=(m,mieng,may)=>g(e(84,72,33,33,GAUD)+e(216,72,33,33,GAUD))+e(85,75,18,18,'#eba893')+e(215,75,18,18,'#eba893')
  +g(p('M150,46C218,46 252,94 248,146C244,204 202,230 150,230C98,230 56,204 52,146C48,94 82,46 150,46Z',GAU))
  +p('M150,46C190,46 216,62 231,86C200,72 176,68 150,68C124,68 100,72 69,86C84,62 110,46 150,46Z',GAUS)
  +e(78,170,14,9,'#e58f78')+e(222,170,14,9,'#e58f78')+g(e(150,180,49,38,KEM))+p('M133,152Q150,144 167,152Q168,168 150,171Q132,168 133,152Z',TOI)+e(145,154,5,3,'#8a5564')
  +MIENG[mieng]+mat(m)+net(MAY[may],6,GAUD);
const than=(khan,trong='',f=GAU,bung=KEM)=>g(p('M52,420C44,300 76,214 150,214C224,214 256,300 248,420Z',f))+p('M96,420C88,330 110,262 150,262C190,262 212,330 204,420Z',bung)+trong
  +g(p('M88,216Q150,250 212,216Q222,232 214,248Q150,282 86,248Q78,232 88,216Z',khan)+p('M176,250L212,244L222,318L204,310L190,322Z',khan))+net('M100,234Q150,262 202,234',4,'rgba(255,255,255,.55)');
const tayGau=(kieu,f=GAU,fd=GAUD)=>{
  const ban=(x,y)=>g(e(x,y,24,22,fd))+e(x,y+2,10,8,'#eba893');
  const t=(d,x,y)=>g(net(d,42,f))+ban(x,y);
  if(kieu==='gio')return t('M70,280Q40,316 66,346',70,350)+t('M232,276Q276,240 262,190',262,182);
  if(kieu==='ma')return t('M72,284Q26,250 60,196',64,190)+t('M228,284Q274,250 240,196',236,190);
  return `<g class="tay-go">${t('M72,280Q34,318 74,352',80,354)}</g><g class="tay-go" style="animation-delay:.11s">${t('M228,280Q266,318 226,352',220,354)}</g>`};
const svg=s=>`<svg viewBox="0 0 300 400" aria-hidden="true">${s}</svg>`;
const chia=`<g class="g" transform="translate(262 150)">${p('M-7,-6h14v52h14v10h-14v10h10v10h-24Z','#f2b84b')}<circle cy="-18" r="21" fill="#f2b84b"/><circle cy="-18" r="9" fill="#c98a4c"/></g>`;
const dienThoai=(sang,x=250,y=214)=>`<g class="g" transform="translate(${x} ${y}) rotate(8)"><rect x="-30" y="-50" width="60" height="98" rx="10" fill="#3d1422"/><rect x="-24" y="-40" width="48" height="76" rx="4" fill="${sang?'#fff':'#7c93a0'}"/>${sang?p('M-17,-24h34v24h-20l-8,9v-9h-6Z','#22695c')+net('M-9,-12h18',5,'#fff'):''}</g>`;

function gau(o={}){return svg(than('#2f8fb0')+dauGau(o.m||'thuong',o.mi||'mim',o.may||'thuong')+tayGau(o.tay)+(o.chia?chia:'')+(o.dt?dienThoai(1):''))}
/* Cáo mặc bộ đồ gấu: lúc giả dạng giống hệt Gấu, lộ mặt rồi mới thấy tai, đuôi và khóa kéo ở bụng */
function cao(o={}){
  const khoa=net('M150,276V420',5,'#8a8f96')+net('M143,290h14M143,304h14M143,332h14M143,346h14M143,360h14',3,'#8a8f96')+g(p('M144,308h12l3,20q-9,8 -18,0Z','#d9dde0'));
  const m=o.m||'to';
  const dau=g(p('M62,120L48,22Q50,8 64,16L132,74ZM238,120L252,22Q250,8 236,16L168,74Z',CAOD))+p('M72,92L64,44L104,74ZM228,92L236,44L196,74Z','#5c1d31')
    +g(p('M150,58C214,58 250,104 262,154C236,176 206,230 150,232C94,230 64,176 38,154C50,104 86,58 150,58Z',CAO))
    +p('M38,154C76,140 122,150 136,196Q142,214 150,232C94,230 64,176 38,154ZM262,154C224,140 178,150 164,196Q158,214 150,232C206,230 236,176 262,154Z','#fff6e6')
    +p('M136,190Q150,182 164,190Q162,206 150,208Q138,206 136,190Z',TOI)+mat(m,104,196,136)+net(MAY[o.may||'lo'],6,CAOD)
    +(o.mi==='le'?net('M132,212Q150,226 168,212',5)+p('M145,218q2,16 9,14q7,-3 4,-15Z','#f08a86'):net('M134,218Q142,210 150,216Q158,222 166,213',5))+(o.lo&&o.matNa!==false?p('M236,96q15,22 2,30q-14,-4 -2,-30Z','#7fcbe0'):'');
  const duoi=g(p('M226,390C300,392 336,330 312,262C306,238 288,236 282,256C276,300 256,336 214,346Z',CAO)+p('M312,262C306,238 288,236 282,256C280,270 276,284 270,296Q292,286 317,296Q317,280 312,262Z','#fff6e6'));
  return svg((o.lo?duoi:'')+than('#d9553f',o.lo?khoa:'')+(o.lo?dau:'')+(o.matNa===false?'':`<g class="mat-na">${dauGau(o.gm||'thuong',o.gmi||'mim',o.gmay||'thuong')}</g>`)+tayGau(o.tay))}

/* ===== BỐI CẢNH ===== */
const may=(x,y,s,f)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M-60,20C-84,18 -82,-12 -56,-10C-54,-40 -14,-46 -4,-24C10,-42 44,-32 42,-8C70,-14 78,18 54,20Z" fill="${f}"/>`;
const DONGHO=`<svg class="mat-gio" viewBox="0 0 120 120" aria-hidden="true">${g(`<circle cx="60" cy="60" r="56" fill="#7b2a43"/>`)}<circle cx="60" cy="60" r="45" fill="#fffaf0"/>
  ${Array.from({length:12},(_,i)=>`<rect x="58" y="19" width="4" height="${i%3?6:11}" fill="#7b2a43" transform="rotate(${i*30} 60 60)"/>`).join('')}
  <path id="kimgio" d="M60,62V38" stroke="#3d1422" stroke-width="8" stroke-linecap="round"/><path id="kimphut" d="M60,62V27" stroke="#d9553f" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="60" r="6" fill="#3d1422"/></svg>`;
sanh.insertAdjacentHTML('afterbegin',`
<svg class="nen" viewBox="0 0 1366 480" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <rect width="1366" height="480" fill="#f7bcb5"/>${Array.from({length:12},(_,i)=>`<rect x="${i*120+12}" width="48" height="480" fill="#f9c9c2"/>`).join('')}
  ${g(p('M0,0H1366V26'+Array.from({length:14},(_,i)=>`q-49,44 -97.6,0`).join('')+'Z','#ee9d97'))}
  ${g(p('M0,392H1366V480H0Z','#ee9d97'))}<rect y="404" width="1366" height="6" fill="#f7bcb5"/></svg>
<svg class="cua" viewBox="0 0 300 390" preserveAspectRatio="xMinYMax meet" aria-hidden="true">
  <defs><clipPath id="kinh"><path d="M34,390V150C34,20 266,20 266,150V390Z"/></clipPath></defs>
  ${g(p('M8,390V150C8,-14 292,-14 292,150V390Z','#22695c'))}<g clip-path="url(#kinh)"><rect class="troi" width="300" height="390"/><circle class="mat-troi" cx="210" cy="118" r="34"/><g class="sao-dem"><circle cx="70" cy="110" r="3" fill="#fff"/><circle cx="110" cy="70" r="3" fill="#fff"/><circle cx="176" cy="60" r="3" fill="#fff"/><circle cx="120" cy="170" r="3" fill="#fff"/><circle cx="250" cy="190" r="3" fill="#fff"/><circle cx="66" cy="200" r="3" fill="#fff"/></g>
  <g class="may-troi">${g(may(90,140,.8,'#fff'))}${g(may(190,190,1,'#eefaff'))}</g>${g(p('M0,300Q70,240 150,290T300,270V390H0Z','#7fc3a0'))}${g(p('M0,346Q110,296 300,340V390H0Z','#5aa885'))}</g>
  ${g(p('M144,48h12V390h-12Z','#22695c')+p('M34,216h232v12H34Z','#22695c'))}<circle cx="132" cy="252" r="9" fill="#f2b84b"/><circle cx="168" cy="252" r="9" fill="#f2b84b"/>
  </svg>
<svg class="tu" id="tu" viewBox="0 0 300 370" preserveAspectRatio="xMaxYMin meet" aria-hidden="true"></svg>`);
function veTu(co5){
  tu.innerHTML=g(`<rect x="6" y="6" width="288" height="352" rx="10" fill="#7b2a43"/>`)+Array.from({length:9},(_,i)=>{const x=22+i%3*88,y=22+(i/3|0)*110,s=i+1;
   return `<rect x="${x}" y="${y}" width="80" height="102" rx="6" fill="${s===5?'#ffd98a':'#5c1d31'}"/><text x="${x+40}" y="${y+27}" text-anchor="middle" font-family="'Baloo 2'" font-weight="800" font-size="25" fill="${s===5?'#3d1422':'#ffd98a'}">${s}</text>`
   +(s!==5||co5?`<g class="g" transform="translate(${x+40} ${y+52})"><circle r="12" fill="#f2b84b"/><circle r="5" fill="#5c1d31"/>${p('M-4,10h8v24h8v7h-16Z','#f2b84b')}</g>`:'')}).join('')}
const DO=`<svg class="do so" viewBox="0 0 110 70" aria-hidden="true">${g(p('M6,60L20,14H92L104,60Z','#2f8fb0')+p('M14,52L25,10H88L97,52Z','#fffaf0'))}${net('M34,24h42M31,36h50',4,'#c9b7a0')}</svg>
<svg class="do chuong" viewBox="0 0 90 60" aria-hidden="true">${g(p('M12,46C12,8 78,8 78,46Z','#f2b84b')+p('M4,46h82v10h-82Z','#7b2a43')+`<circle cx="45" cy="13" r="6" fill="#7b2a43"/>`)}</svg>
<svg class="do phieu" viewBox="0 0 100 70" aria-hidden="true">${g(p('M8,62L22,8H86L94,62Z','#22695c')+p('M18,56L29,14H80L86,56Z','#fff'))}${net('M36,26h36M34,37h40M32,47h30',4,'#c9b7a0')}</svg>`;
const matOng=`<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8,12h24q6,12 0,24H8q-6,-12 0,-24Z" fill="#f2b84b"/><path d="M6,6h28v7H6Z" fill="#7b2a43"/><path d="M12,13v9q3,5 6,0v-5q3,-3 6,0v9q3,4 5,0V13Z" fill="#ffe3a1"/></svg>`;
const dung=`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#ffd98a"/><path d="M6,12.5l4,4l8,-9" fill="none" stroke="#3d1422" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const sai=`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#fff"/><path d="M12,5v8M12,17.6v.4" fill="none" stroke="#b0392a" stroke-width="3.6" stroke-linecap="round"/></svg>`;
/* ===== THỎ, RÙA, KẺ LẠ ===== */
const TH='#fbf3ea',THD='#e9d3c6';
function tho(o={}){
  const tai=o.uot?g(p('M104,84C60,70 26,110 30,168C32,190 52,190 56,170C62,140 84,120 112,112ZM196,84C240,70 274,110 270,168C268,190 248,190 244,170C238,140 216,120 188,112Z',THD))+p('M40,196q9,14 0,20q-9,-6 0,-20ZM262,196q9,14 0,20q-9,-6 0,-20ZM52,214q7,11 0,16q-7,-5 0,-16Z','#5db4d0')
   :g(p('M98,100C70,40 74,-24 100,-26C126,-26 134,40 130,92ZM202,100C230,40 226,-24 200,-26C174,-26 166,40 170,92Z',TH))+p('M106,84C90,40 90,0 102,-2C114,-2 120,40 120,80ZM194,84C210,40 210,0 198,-2C186,-2 180,40 180,80Z','#f3b5a9');
  return svg(`<g transform="translate(18 47) scale(.88)">${than('#e9a13b','',TH,'#fff')}${tai}${g(p('M150,56C214,56 244,100 240,148C236,204 198,230 150,230C102,230 64,204 60,148C56,100 86,56 150,56Z',TH))}${e(84,170,16,10,'#f6bcae')}${e(216,170,16,10,'#f6bcae')}${p('M138,160Q150,154 162,160Q160,172 150,174Q140,172 138,160Z','#e08a86')}${MIENG[o.mi||'mim']}${o.mi==='cuoi'?p('M143,188h14v11q-7,3 -14,0Z','#fff'):''}${mat(o.m||'thuong')}${net(MAY[o.may||'thuong'],5,'#c9a796')}${tayGau(o.tay,TH,THD)}</g>`)}
const RU='#9cc77c',RUD='#5d9468',MAI='#3f7a5c';
function rua(o={}){
  const dau=`<g transform="translate(0 ${o.rut?118:6})">${g(p('M150,56C206,56 234,96 230,142C226,196 194,222 150,222C106,222 74,196 70,142C66,96 94,56 150,56Z',RU))}${e(92,166,14,9,'#e8a58b')}${e(208,166,14,9,'#e8a58b')}${MIENG[o.mi||'mim']}${mat(o.m||'thuong',114,186,134)}${net('M88,134a26,26 0 1 0 52,0a26,26 0 1 0 -52,0M160,134a26,26 0 1 0 52,0a26,26 0 1 0 -52,0M140,130q10,-6 20,0',5,'#7b2a43')}${net(MAY[o.may||'thuong'],5,RUD)}</g>`;
  return svg(g(p('M20,420C6,270 70,168 150,168C230,168 294,270 280,420Z',MAI))+p('M44,420C34,296 84,196 150,196C216,196 266,296 256,420Z',RUD)+dau+g(p('M70,420C60,330 96,268 150,268C204,268 240,330 230,420Z','#f0e2a8'))+net('M150,272V420M84,340Q150,356 216,340',4,'#d3bf78')+(o.rut?'':tayGau(o.tay,RU,RUD)))}
const keLa=()=>svg(g(p('M30,420C24,300 70,236 104,222C80,140 104,70 150,66C196,70 220,140 196,222C230,236 276,300 270,420Z','#4a2238'))+p('M108,190C94,130 116,92 150,90C184,92 206,130 192,190C176,212 124,212 108,190Z','#6b3a54')+net('M126,152h12M162,152h12',7,'#ffd98a'));

/* ===== ĐỒ VẬT ===== */
const to=(w,h,s,l='')=>`<svg class="${l}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${s}</svg>`;
const HINHPHONG={
 vuon:to(90,60,p('M0,0H90V60H0Z','#a9dfee')+g(p('M0,34Q40,20 90,32V60H0Z','#7fc3a0'))+g(p('M20,60V40h10V60Z','#8a4e2b')+e(25,30,15,15,'#5aa885'))+[50,64,78].map(x=>e(x,48,5,5,'#d9553f')+p(`M${x-1.5},52h3v8h-3Z`,'#22695c')).join('')),
 ho:to(90,60,p('M0,0H90V60H0Z','#f7e2b8')+g(p('M8,22Q45,12 82,22V52Q45,60 8,52Z','#5db4d0'))+net('M20,34q7,-6 14,0t14,0t14,0M26,44q7,-6 14,0t14,0',3,'#fff')),
 cao:to(90,60,p('M0,0H90V60H0Z','#a9dfee')+g(p('M32,60V8H60V60Z','#ee9d97'))+[[38,14],[49,14],[38,28],[49,28],[38,42],[49,42]].map(([x,y])=>p(`M${x},${y}h6v8h-6Z`,'#fffaf0')).join('')+g(may(16,24,.2,'#fff')+may(76,34,.22,'#fff')))};
/* Mỗi video một hình riêng */
const v9=(nen,s)=>to(90,60,p('M0,0H90V60H0Z',nen)+s);
const meo=(x,y,c,ngu)=>`<g transform="translate(${x} ${y})">${g(p('M-19,-6L-17,-23L-5,-14H5L17,-23L19,-6Q21,16 0,16Q-21,16 -19,-6Z',c))}${ngu?net('M-11,-1q3,3 6,0M5,-1q3,3 6,0',2):e(-8,-1,2.6,3.6,TOI)+e(8,-1,2.6,3.6,TOI)}${p('M-2.5,5h5l-2.5,3Z','#eba893')}${net('M-5,11q2.5,2.5 5,0q2.5,2.5 5,0',1.8)}</g>`;
const bong=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${g(e(0,0,14,14,'#fff'))}${p('M0,-6l6,4l-2,7h-8l-2,-7Z',TOI)}${net('M0,-6V-13M6,-2l7,-2M4,5l4,6M-4,5l-4,6M-6,-2l-7,-2',1.8)}</g>`;
const HINHVID={
 vmeo:[v9('#f7e2b8',p('M0,48H90V60H0Z','#7fc3a0')+net('M12,46Q24,8 40,20',2.5,'#e08a3c')+meo(56,27,'#8d8a99')),
  v9('#cfe3f2',meo(45,27,'#e9a13b',1)+g(p('M16,36H74V58H16Z','#b98352'))+p('M16,36H74V42H16Z','#9a6a3e')+net('M66,12h6l-6,7h6',2.2)),
  v9('#f6cfd0',p('M0,48H90V60H0Z','#d99a9c')+meo(30,32,'#fffaf0')+g(e(68,40,12,12,'#5a7fc0'))+net('M59,36q9,-5 18,2M58,42q10,-5 20,1M62,49q7,-6 14,-2M58,48Q48,56 40,54',2,'#fffaf0'))],
 vbong:[v9('#7fc3a0',net('M16,52V10H74V52',4,'#fff')+net('M28,10V50M40,10V50M52,10V50M64,10V50M16,22H74M16,34H74M16,46H74',1,'#d9f0e2')+bong(56,28,.8)),
  v9('#a9dfee',p('M0,50H90V60H0Z','#7fc3a0')+bong(56,17,.85)+g(p('M22,8H38V34L58,40Q64,44 60,50H22Z','#d9553f'))+p('M22,8H38V24H22Z','#fffaf0')+net('M66,30v5M74,26l3,4',2.2,'#fff')),
  v9('#f4d58a',g(p('M14,56V28q0,-6 5,-6t5,6V14q0,-5 4.500,-5t4.500,5V12q0,-5 4.500,-5t4.500,5V30q6,-6 9,-1L42,56Z','#2f8fb0'))+bong(64,32,1.05))],
 vve:[v9('#fffaf0',g(p('M20,30Q40,8 62,30Q40,52 20,30Z','#ee8d4b')+p('M58,30L76,16V44Z','#d9553f'))+e(32,27,3,3,TOI)+net('M42,22q6,8 0,16',2.2,'#fffaf0')+net('M10,54q8,-5 16,0t16,0t16,0t16,0',2.5,'#5db4d0')),
  v9('#e4f1d8',g(p('M26,30H64V54H26Z','#fffaf0'))+g(p('M20,32L45,10L70,32Z','#d9553f'))+p('M40,54V40H50V54Z','#7b2a43')+p('M30,36h7v7h-7ZM53,36h7v7h-7Z','#5db4d0')+e(78,12,6,6,'#f2b84b')),
  v9('#dff0fb',['#d9553f','#f2b84b','#5aa885','#2f8fb0'].map((c,i)=>net(`M${14+i*6},52A${31-i*6},${34-i*6} 0 0 1 ${76-i*6},52`,6,c)).join('')+may(16,50,.2,'#fff')+may(74,50,.2,'#fff'))]};
const NHA=to(260,220,g(p('M34,100H226V220H34Z','#fffaf0'))+g(p('M10,108L130,14L250,108Z','#3f7a5c'))+g(p('M104,220V150Q130,124 156,150V220Z','#7b2a43'))+[[54,126],[172,126]].map(([x,y])=>p(`M${x},${y}h34v34h-34Z`,'#ffd98a')).join('')+net('M194,176q9,-14 18,0',4,'#5c1d31')+g(p('M180,220V192Q180,174 203,174Q226,174 226,192V220Z','#d9553f'))+p('M188,220V202h30v18Z','#ffd98a'));
const vatTo={so:`<svg viewBox="0 0 64 64" aria-hidden="true">${g(p('M10,8h42q4,0 4,4v42q0,4 -4,4H10Z','#2f8fb0'))}${p('M16,14h34v38H16Z','#fffaf0')}${net('M22,24h22M22,33h22M22,42h14',3,'#c9b7a0')}</svg>`,
 khoa:`<svg viewBox="0 0 64 64" aria-hidden="true">${net('M20,30V20Q20,8 32,8Q44,8 44,20V30',7,'#c9d2d8')}${g(p('M12,28h40q4,0 4,4v22q0,4 -4,4H12q-4,0 -4,-4V32q0,-4 4,-4Z','#f2b84b'))}${e(32,41,5,5,TOI)}${p('M30,42h4v9h-4Z',TOI)}</svg>`,
 phieu:`<svg viewBox="0 0 64 64" aria-hidden="true">${g(p('M10,12h44v48H10Z','#22695c')+p('M15,18h34v37H15Z','#fff'))}${p('M23,6h18v10H23Z','#c98a4c')}${net('M21,27h8M34,27h10M21,36h8M34,36h10M21,45h8M34,45h10',3,'#c9b7a0')}</svg>`};

/* Lan; minh:1 thì thành bạn Minh, tóc ngắn áo xanh */
const TOC='#4a2a22',DA='#f8d5b8';
function lan(o={}){
  const ao=o.minh?'#2f8fb0':'#e8776b';
  const toc=o.minh?'':g(p('M66,120C26,122 14,176 34,222C52,214 74,180 80,150ZM234,120C274,122 286,176 266,222C248,214 226,180 220,150Z',TOC))+e(68,140,11,11,'#f2b84b')+e(232,140,11,11,'#f2b84b');
  return svg(toc+g(p('M62,420C54,310 84,234 150,234C216,234 246,310 238,420Z',ao))+p('M124,212h52v28q-26,24 -52,0Z','#eebf9c')
    +g(e(64,146,14,18,DA)+e(236,146,14,18,DA))+g(p('M150,48C212,48 240,92 236,140C232,196 198,228 150,228C102,228 68,196 64,140C60,92 88,48 150,48Z',DA))
    +g(o.minh?p('M58,134C48,60 96,26 152,28C212,26 252,64 242,134C230,104 214,94 196,92L176,78L158,94L132,78L112,96C86,98 68,110 58,134Z',TOC):p('M58,140C44,62 96,30 150,30C204,30 256,62 242,140C234,104 206,84 150,84C94,84 66,104 58,140Z',TOC))
    +e(88,176,15,10,'#f3ab9c')+e(212,176,15,10,'#f3ab9c')+p('M145,166q5,6 10,0','none','stroke="#d99a7c" stroke-width="4" stroke-linecap="round"')
    +MIENG[o.mi||'mim']+mat(o.m||'thuong',112,188,142)+net(MAY[o.may||'thuong'],5,TOC)+tayGau(o.tay,ao,DA))}
const CONDAU='<svg class="con-dau" viewBox="0 0 120 120" role="img" aria-label="Đã đóng dấu"><circle cx="60" cy="60" r="54" fill="#fffaf0" stroke="#b0392a" stroke-width="6"/><circle cx="60" cy="60" r="43" fill="none" stroke="#b0392a" stroke-width="3"/><path d="M38,62l15,16l30,-34" fill="none" stroke="#b0392a" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg>';
