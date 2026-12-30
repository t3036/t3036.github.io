/* Bộ vẽ bài 34: nét mảnh, mỗi mảng màu tự có nét đậm hơn một chút cùng tông. V = "vẽ nét theo màu của chính nó". */
const V='data-v';
const MAU={rong:'#f88359',bom:'#f8ca5d',bung:'#fbdda0',mau:'#5a4750',virus:'#a3da7b',den:'#667088',may:'#73849b'};
function dam(h,k=.68){const [r,g,b]=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));return '#'+[[r,96],[g,64],[b,84]].map(([c,d])=>Math.round(c*k+d*(1-k)).toString(16).padStart(2,'0')).join('')}
const mem=s=>s.replace(/fill="(#[0-9a-f]{6})"([^>]*?) data-v/g,(_,h,x)=>`fill="${h}"${x} stroke="${dam(h)}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"`);
const net=(d,w=2.6,c=MAU.mau,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x} ${V}/>`;
const tron=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const dat=(x,y,s,noi,xoay=0)=>`<g transform="translate(${x} ${y}) rotate(${xoay}) scale(${s})">${noi}</g>`;
const svg=(w,h,s,nhan='')=>mem(`<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" ${nhan?`role="img" aria-label="${nhan}"`:'aria-hidden="true"'}>${s}</svg>`);
const chu=(x,y,s,co=24,x2='')=>`<text x="${x}" y="${y}" font-family="'Be Vietnam Pro',sans-serif" font-weight="600" font-size="${co}" fill="#4b3a45" ${x2}>${s}</text>`;

const O=MAU.mau;
const MAT={
  binh:`<g fill="${O}"><ellipse cx="-21" cy="7" rx="7" ry="9.5"/><ellipse cx="21" cy="7" rx="7" ry="9.5"/></g><g fill="#fff"><circle cx="-18.5" cy="3.5" r="2.8"/><circle cx="23.5" cy="3.5" r="2.8"/></g>`,
  vui:net('M-31,9Q-21,-5 -11,9M11,9Q21,-5 31,9',3.4),
  long:`<g fill="${O}"><ellipse cx="-21" cy="6" rx="11" ry="13"/><ellipse cx="21" cy="6" rx="11" ry="13"/></g><g fill="#fff"><circle cx="-17" cy="1" r="4.4"/><circle cx="25" cy="1" r="4.4"/><circle cx="-25" cy="11" r="2.2"/><circle cx="17" cy="11" r="2.2"/></g>`,
  hoang:`<g fill="#ffffff" ${V}><circle cx="-21" cy="5" r="14"/><circle cx="21" cy="5" r="14"/></g><g fill="${O}"><circle cx="-21" cy="6" r="4.4"/><circle cx="21" cy="6" r="4.4"/></g>`,
  ngo:`<g fill="${O}"><ellipse cx="-17" cy="8" rx="6.5" ry="7"/><ellipse cx="25" cy="8" rx="6.5" ry="7"/></g>${net('M-29,1L-9,3M13,3L35,1',3.4)}`,
  khoc:net('M-31,3Q-21,14 -11,4M11,4Q21,14 31,3',3.4)+`<path d="M-29,13q-10,17 -1,21q9,-4 1,-21Z" fill="#81d2e8"/><path d="M29,13q10,17 1,21q-9,-4 -1,-21Z" fill="#81d2e8"/>`,
  nham:net('M-31,1Q-21,13 -11,3M11,3Q21,13 31,1',3.4)};
const MIENG={cuoi:`<path d="M-15,25Q0,31 15,25Q12,43 0,43Q-12,43 -15,25Z" fill="#aa3a40"/><path d="M-8,39Q0,33 8,39Q4,43 0,43Q-4,43 -8,39Z" fill="#f98375"/>`,
  mim:net('M-10,28Q0,36 10,28',3),o:`<ellipse cx="0" cy="33" rx="7" ry="9" fill="#aa3a40"/>`,xeo:net('M-11,33Q2,26 13,31',3),meo:net('M-13,35Q-6,27 0,33Q6,38 13,31',3),gian:net('M-13,37Q0,26 13,37',3)};
const MAY={binh:'M-30,-12Q-21,-17 -12,-13M12,-13Q21,-17 30,-12',cao:'M-32,-17Q-22,-25 -11,-19M11,-19Q22,-25 32,-17',buon:'M-32,-11Q-22,-17 -11,-20M11,-20Q22,-17 32,-11',ngo:'M-33,-6L-9,-6M12,-13Q24,-19 35,-11',gian:'M-32,-19L-10,-9M10,-9L32,-19'};
/* Con rồng Nam vẽ tặng Na, khung 320x220; m: vui | xiu | du (hung dữ); net=1 là bản mới phác */
function rong(m='vui',phac=0){
  const than='M92,104C132,60 150,186 196,164C244,140 212,72 262,66C284,64 290,82 284,96',b=MAU.bom,r=m==='du'?'#e65644':MAU.rong;
  const chan=(x,y,g)=>`<g transform="translate(${x} ${y}) rotate(${g})">${P('M-11,-10L-10,16Q-20,17 -19,26L17,26Q20,16 10,14L11,-10Z',r)}</g>`;
  const mat={vui:tron(60,70,5.4,O)+tron(92,70,5.4,O)+tron(62,67.5,2,'#fff')+tron(94,67.5,2,'#fff'),xiu:net('M53,65l13,11m0,-11l-13,11M86,65l13,11m0,-11l-13,11',2.8),du:net('M50,62L68,70M102,62L84,70',3.4)+tron(61,74,4.4,O)+tron(91,74,4.4,O)}[m];
  let s=P('M280,92C300,78 312,96 304,112C314,116 306,134 292,130C278,138 268,118 280,92Z',b)+chan(150,160,12)+chan(222,158,-14)
  +`<path d="${than}" fill="none" stroke="${b}" stroke-width="56" stroke-dasharray="9 13"/>`+net(than,45,dam(r))+net(than,41,r)+`<path d="${than}" fill="none" stroke="${MAU.bung}" stroke-width="41" stroke-dasharray="4 18"/>`
  +P('M22,82C8,66 20,54 30,56C22,36 40,28 50,36C54,16 78,14 84,30C100,18 120,28 114,44C132,44 138,62 124,72C140,84 132,102 116,98C116,118 96,124 86,112C74,128 52,122 50,108C34,114 18,102 22,82Z',b)
  +P('M52,42Q36,22 42,4Q50,10 52,18Q56,8 64,8Q60,24 66,38Z','#fffaf0')+P('M100,42Q116,22 110,4Q102,10 100,18Q96,8 88,8Q92,24 86,38Z','#fffaf0')
  +P('M38,72C36,40 116,40 114,72C124,104 100,114 76,114C52,114 28,104 38,72Z',r)+`<ellipse cx="76" cy="91" rx="28" ry="16" fill="#faac8a"/>`+tron(68,86,2.6,O)+tron(84,86,2.6,O)
  +(m==='vui'?net('M62,96Q76,106 90,96'):m==='du'?net('M60,101l6,-5l6,5l6,-5l6,5l6,-5'):net('M64,101Q76,93 88,101'))+mat+net('M46,92C28,90 20,104 6,98M106,92C124,90 134,106 148,98',2.2,'#ce782e');
  return phac?`<g class="phac">${s}</g>`:s}
const tranh=(x,y,w,m,them='',phac=0)=>`<g transform="translate(${x} ${y}) scale(${w/320})"><rect width="320" height="220" fill="#fffefa"/>${phac?'':'<path d="M0,190Q70,176 150,192T320,186V220H0Z" fill="#cde99f"/>'}${rong(m,phac)}${them}</g>`;
const manHinh=(x,y,w,h,trong,chan=1)=>(chan?P(`M${x+w/2-22},${y+h+8}h44l9,30h-62Z`,'#9dabbd'):'')+`<rect x="${x-10}" y="${y-10}" width="${w+20}" height="${h+20}" rx="14" fill="${MAU.may}" ${V}/><svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="#fffefa"/>${trong}</svg>`;
/* Cửa sổ trình duyệt có thanh địa chỉ */
const cuaSo=(x,y,w,h,url,trong,co=22)=>`<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="12" fill="#fffefa" ${V}/><path d="M1,46V12Q1,1 12,1H${w-12}Q${w-1},1 ${w-1},12V46Z" fill="var(--n2)"/><rect x="12" y="8" width="${w-24}" height="31" rx="15" fill="#fff"/>${url[0]==='~'?dat(32,24,.8,net('M4,4L10,10',3)+`<circle r="7" fill="none" stroke="${O}" stroke-width="3"/>`)+chu(48,31,url.slice(1),co):url[0]==='^'?chu(28,31,url.slice(1),co):url}<svg x="1" y="46" width="${w-2}" height="${h-47}" viewBox="0 0 ${w-2} ${h-47}">${trong}</svg></g>`;
const qua=P('M-26,-12h52v40h-52Z','#f8725d')+P('M-31,-24h62v15h-62Z','#f98770')+P('M-6,-24h12v52h-12Z','#fad881')+P('M0,-25C-28,-28 -24,-50 -10,-44Q-2,-40 0,-25C2,-40 6,-46 14,-44C28,-46 26,-26 0,-25Z','#fad881');
const thu=P('M-52,-34h104v68h-104Z','#fffefa')+P('M-52,-34L0,8L52,-34','#cee7ea');
const virus=(x,y,s,x2=0,thua=0)=>dat(x,y,s,net('M-26,-20l-14,-13M26,-20l14,-13M-34,6h-17M34,6h17M-22,26l-11,15M22,26l11,15M0,-34v-17',4,'#79ae56')+[[-42,-35],[42,-35],[-53,6],[53,6],[-34,43],[34,43],[0,-53]].map(([a,b])=>tron(a,b,5.5,'#88c562')).join('')+`<circle r="35" fill="${MAU.virus}" ${V}/>`+tron(-12,-5,9,'#fff')+tron(14,-5,9,'#fff')+tron(-10+x2,-3,4,O)+tron(16+x2,-3,4,O)+net(thua?'M-24,-14l15,-6M27,-14l-15,-6':'M-24,-18l15,6M27,-18l-15,6',3)+net(thua?'M-10,19Q0,11 11,19':'M-15,13Q0,22 16,11',3));
const bong=(thua,truoc='')=>P('M-120,260V210C-122,110 -84,82 -56,66C-72,-6 -46,-72 0,-76C46,-72 72,-6 56,66C84,82 122,110 120,210V260Z',MAU.den)+'<path d="M-40,40C-52,-10 -32,-52 0,-54C32,-52 52,-10 40,40C24,60 -24,60 -40,40Z" fill="#4d566d"/>'
  +(thua?tron(-15,2,8,'#fff')+tron(17,2,8,'#fff')+tron(-14,4,3.4,'#4d566d')+tron(18,4,3.4,'#4d566d')+net('M-8,28Q1,20 11,28',3.4,'#fff')+net('M-26,-14L-10,-18M10,-14L26,-20',3.4,'#fff')
   :'<path d="M-30,-4L-6,6Q-10,14 -20,11Q-29,8 -30,-4ZM30,-4L6,6Q10,14 20,11Q29,8 30,-4Z" fill="#fff"/>'+net('M-14,26Q4,36 18,22',3.4,'#fff'))+net('M-56,66Q0,96 56,66',2.4,'#697a9d')+truoc;
const khoa=(m='#f8ca5d',mo=0)=>(d=>net(d,15,'#7e8fa4')+net(d,10.5,'#bbc7d6'))(mo?'M26,-4V-40C26,-76 78,-76 78,-40V-26':'M-26,-4V-30C-26,-66 26,-66 26,-30V-4')+`<rect x="-44" y="-8" width="88" height="70" rx="13" fill="${m}" ${V}/>`+tron(0,20,8,'#a98544')+'<path d="M-4,22h8l4,20h-16Z" fill="#a98544"/>';
const xich=(x1,y1,x2,y2)=>net(`M${x1},${y1}L${x2},${y2}`,13,'#8d9db1')+`<path d="M${x1},${y1}L${x2},${y2}" stroke="#c6d0dd" stroke-width="8" stroke-dasharray="12 9" stroke-linecap="round"/>`;
const lem='<g opacity=".9"><path d="M20,60C60,20 120,90 180,50C240,20 300,60 304,110C250,90 220,140 160,118C100,100 60,130 20,60Z" fill="#93ce68"/><path d="M70,130C120,110 190,170 260,140C300,150 270,200 210,190C150,206 70,190 70,130Z" fill="#a385c1"/></g>';
/* Nội dung xấu: chỉ là mảng nhòe, kèm con mắt gạch chéo */
let _m=0;const mo=(w,h)=>{const i='mo'+(++_m);return `<defs><filter id="${i}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${w/18}"/></filter></defs><rect width="${w}" height="${h}" fill="#b16f7c"/><g filter="url(#${i})"><ellipse cx="${w*.3}" cy="${h*.35}" rx="${w*.26}" ry="${h*.3}" fill="#8d5f70"/><ellipse cx="${w*.7}" cy="${h*.6}" rx="${w*.28}" ry="${h*.32}" fill="#76566f"/><ellipse cx="${w*.55}" cy="${h*.2}" rx="${w*.2}" ry="${h*.2}" fill="#d08779"/></g>`+dat(w/2,h/2,w/300,net('M-46,0Q0,-44 46,0Q0,44 -46,0Z',7,'#fff')+tron(0,0,13,'#fff')+net('M-40,36L40,-36',8,'#fff'))};
const but=(x,y,s,g=0)=>dat(x,y,s,P('M22,-12H92V12H22Z','#f8ca5d')+P('M0,0L22,-12V12Z','#fbcda7')+P('M92,-12h8q8,0 8,12t-8,12h-8Z','#f98770'),g);
