/* Mầm: cây nhỏ trong chậu. Mỗi loại tác động là một trạng thái riêng trong TT, cùng loại tác động thì cùng trạng thái:
   dáng lá (la: kiểu lá, g: độ nghiêng), màu thân (than), màu lá (mla), mặt, tay, dấu quanh đầu. */
const XANH='#b0e47c',LA='#72cb55',COI='#5a4750';
Object.assign(MAT,{
  xoay:[-21,21].map(x=>net(`M${x},7c0,-4 6,-3 6,2c0,7 -12,7 -12,-2c0,-10 18,-11 18,0`,2.8)).join(''),
  met:net('M-31,6H-11M11,6H31',3.4)+`<g fill="${COI}"><path d="M-28,7a7.5,8 0 0 0 14,0ZM14,7a7.5,8 0 0 0 14,0Z"/></g>`,
  liec:`<g fill="#ffffff" ${V}><ellipse cx="-21" cy="6" rx="11" ry="12"/><ellipse cx="21" cy="6" rx="11" ry="12"/></g><g fill="${COI}"><circle cx="-26" cy="7" r="5"/><circle cx="16" cy="7" r="5"/></g>`,
  nghi:`<g fill="${COI}"><ellipse cx="-23" cy="3" rx="7" ry="9"/><ellipse cx="19" cy="3" rx="7" ry="9"/></g><g fill="#fff"><circle cx="-26" cy="-1" r="3"/><circle cx="16" cy="-1" r="3"/></g>`});
Object.assign(MIENG,{luoi:net('M-12,28Q0,37 12,27',3)+P('M2,33C2,44 14,43 12,29Z','#f86e60'),an:'',nho:net('M-7,31Q0,35 7,31',3),run:net('M-14,34l5,-4l5,4l5,-4l5,4l5,-4l4,3',3)});
const KIEULA={
  tron:c=>P('M0,0C10,-22 36,-24 50,-10C40,10 16,14 0,0Z',c)+net('M6,-1Q24,-10 40,-9',1.8,dam(c,.8)),
  gai:c=>P('M0,0L9,-15L15,-10L23,-23L29,-14L41,-22L41,-12L58,-14L43,-3L45,6L31,3L24,12L15,4Z',c)+net('M8,-2L40,-10',1.8,dam(c,.8)),
  cuon:c=>P('M0,0C6,-22 36,-32 50,-17C61,-3 47,13 35,6C27,0 34,-11 42,-6C36,-14 20,8 0,0Z',c),
  gam:c=>P('M0,0C5,-12 12,-17 20,-19Q22,-9 31,-12Q36,-14 35,-20Q45,-17 50,-10Q47,-4 42,-1Q33,-3 31,7Q14,11 0,0Z',c)+`<g fill="#9065ae"><circle cx="13" cy="-5" r="3.4"/><circle cx="24" cy="1" r="2.6"/><circle cx="41" cy="-9" r="3"/></g>`,
  vang:c=>P('M0,0C10,-22 36,-24 50,-10C40,10 16,14 0,0Z',c)+'<path d="M33,-20Q44,-18 50,-10Q44,1 32,7Q38,-6 33,-20Z" fill="#e3bb4f"/>'+net('M6,-1Q24,-10 40,-9',1.8,dam(c,.8))};
/* Tay trái; tay phải là hình gương */
const TAY={xuoi:'M-48,38Q-63,44 -66,60',gio:'M-48,32Q-70,24 -76,0',ma:'M-46,56Q-88,46 -46,27',che:'M-51,46Q-44,56 -13,40',om:'M-47,37Q-46,60 24,53',om2:'M-47,37Q-50,73 22,65',dam:'M-48,40Q-78,44 -74,18',
  chan:'M-48,34Q-74,34 -82,12',cam:'M-48,40Q-60,58 -78,62',voi:'M-48,34Q-76,32 -94,14',cam2:'M-50,52Q-44,60 -10,52',vin:'M-38,72L-37,62',hong:'M-46,32Q-90,46 -48,62'};
/* Miếng tròn ở vai che nét viền để tay liền với thân */
const veTay=(k,s,c)=>{const [vx,vy]=TAY[k].match(/-?\d+,-?\d+/)[0].split(',').map(Number),[x,y]=TAY[k].match(/-?\d+,-?\d+$/)[0].split(',').map(Number),r=k==='dam'?11:k==='chan'?12:0;
  return `<g transform="scale(${s} 1)">${net(TAY[k],19,dam(c))}${r?tron(x,y,r+2,dam(c)):''}${net(TAY[k],14.6,c,'class="tay-m"')}<g class="than" fill="${c}">${r?`<circle cx="${x}" cy="${y}" r="${r}"/>`:''}${k==='vin'?'':`<circle cx="${vx+3}" cy="${vy}" r="9.7"/>`}</g></g>`};
const mohoi=(x,y,s=1)=>dat(x,y,s,P('M0,-13C8,-3 9,9 0,10C-9,9 -8,-3 0,-13Z','#81d2e8'));
const hoiCham=(x,y)=>chu(x,y,'?',46,'text-anchor="middle" style="fill:#8f6a1c;font-family:\'Baloo 2\',sans-serif;font-weight:700"');
const DAU={
  hoi:hoiCham(74,-34),
  khoi:[-1,1].map(s=>`<g transform="scale(${s} 1)">${P('M58,-34C54,-46 68,-54 74,-46C82,-56 98,-46 91,-35C98,-26 84,-19 77,-26C70,-18 56,-24 58,-34Z','#f4c8b7')}</g>`).join(''),
  mohoi:mohoi(66,-22),mohoi2:mohoi(68,-24)+mohoi(-68,-8,.8),
  run:net('M-72,-14q-8,9 0,18t0,18M72,-14q8,9 0,18t0,18',2.8,'#7098a0'),
  roi:dat(66,-58,1,P('M-30,8C-42,-8 -26,-22 -14,-16C-8,-32 20,-32 22,-16C38,-18 42,4 28,10C22,20 -20,20 -30,8Z','#b2adc9')+net('M-16,2C-8,-12 8,-10 6,0C2,10 -10,4 -2,-4C6,-12 20,-6 16,4',2.6,'#6f6889')),
  den:dat(70,-52,1,P('M-9,14C-24,2 -18,-24 0,-24C18,-24 24,2 9,14Z','#f9d569')+P('M-8,16H8V25H-8Z','#9dabbd')+net('M0,-36v-8M-26,-22l-7,-5M26,-22l7,-5',3,'#da9e12')),
};
/* n: tên gọi cho dễ tra; thứ tự cột: mắt, miệng, mày, tay trái, tay phải */
const TT={
  binh:{f:'binh mim binh xuoi xuoi',g:-14},
  vui:{f:'vui cuoi cao gio gio',g:-32,cd:'nhun'},
  thich:{f:'long cuoi cao ma ma',g:-34,cd:'nhun'},
  khoe:{f:'vui cuoi cao cam xuoi',g:-30,cd:'nhun'},          /* học được điều hay, khoe đồ tự làm */
  cham:{f:'nghi luoi cao cam xuoi',g:-22,cd:'nhun'},         /* đang chăm chú làm */
  sangda:{f:'long cuoi cao cam gio',g:-34,dau:'den',cd:'nhun'},
  nghi:{f:'nghi xeo ngo xuoi cam2',g:-10,dau:'hoi'},
  ngo:{f:'ngo xeo ngo cam xuoi',g:-4},                       /* nghi ngờ, soi kính lúp */
  canthan:{f:'binh nho binh chan hong',g:-24,cd:'nhun'},     /* biết là không nên, giơ tay ngăn lại */
  yen:{f:'nham cuoi binh xuoi xuoi',g:-18,cd:'nhun'},        /* nhẹ nhõm */
  cau:{f:'ngo gian gian dam dam',g:-30,la:'gai',than:'#f99866',mla:'#e67741',dau:'khoi',cd:'rung'},   /* xem đánh nhau */
  ghet:{f:'nham gian gian om om2',g:-68,than:'#aeb69c',mla:'#8c84a0',quay:1,cd:'lui'},                 /* đọc lời ghét bỏ */
  so:{f:'hoang o buon ma ma',g:-60,than:'#c5e5b3',mla:'#98d38a',dau:'run',cd:'rung'},                 /* sợ, giật mình */
  nap:{f:'hoang an buon vin vin',g:26,than:'#c5e5b3',mla:'#98d38a',lun:42,dau:'run',cd:'lun'},       /* sợ quá, trốn vào chậu */
  buon:{f:'khoc meo buon om om2',g:52,la:'vang',than:'#a7cb8d',mla:'#9ab861',dau:'roi',cd:'lun'},      /* buồn, giữ một mình */
  lo:{f:'liec o buon che che',g:24,dau:'mohoi',ho:1,cd:'rung'},                                       /* lộ thông tin */
  du:{f:'xoay nho cao xuoi xuoi',g:-14,la:'cuon',than:'#c9e282',mla:'#aace4b',cd:'lac'},              /* bị dụ dỗ */
  benh:{f:'met run buon om om2',g:20,la:'gam',than:'#d6dc7c',mla:'#9cc050',dom:1,cd:'lac'},            /* dính Virus */
  ngac:{f:'hoang o cao ma ma',g:-26},                        /* chỉ nghe kể: ngạc nhiên, lá vẫn khỏe */
  tiec:{f:'long meo buon voi xuoi',g:0},                     /* tiếc bức tranh */
  ngong:{f:'liec nho buon om om2',g:-6,dau:'mohoi'},          /* lo, nhìn mối nguy ngoài nhà */
  lung:{f:'liec xeo ngo xuoi ma',g:4,dau:'mohoi2',cd:'lac'}  /* chọn sai cách: lúng túng, không bị thương */
};
/* o = {la: số lá, hoa: nở hoa, moi: lá vừa mọc, sau: vẽ sau lưng, truoc: đồ cầm (nằm dưới tay), mu: đội đầu, tay: 'trái phải'} */
function mam(t='binh',o={}){
  const s=TT[t],[mat,mieng,may,tt1,tt2]=s.f.split(' '),[t1,t2]=o.tay?.split(' ')||[tt1,tt2];
  const n=o.la??2+Math.min(Math.max(tt.p-1,0),6),b=s.than||XANH,c=s.mla||LA,hang=Math.ceil((n-2)/2),dinh=-64-20*hang;
  const chiec=i=>{const j=i>>1,k=i%2?-1:1;
    return `<g transform="translate(0 ${j?-52-20*j:-44}) scale(${k*(j?.92:1.18)} ${j?.92:1.18})"><g class="${o.moi&&i===n-1?'la-moi':'la-g'}" style="transform:rotate(${j?s.g:Math.min(s.g-4,26)}deg)">${KIEULA[s.la||'tron'](c)}</g></g>`};
  const ngon=o.hoa?hoa(0,dinh-10):`<g class="la-m" transform="translate(0 ${dinh+4}) rotate(${s.g>40?42:s.g>15?22:0})">${P('M0,2C-12,-7 -9,-22 0,-29C9,-22 12,-7 0,2Z',c)}</g>`;
  const than=net(`M0,-40V${dinh}`,9,dam(c))+net(`M0,-40V${dinh}`,5,c)+Array.from({length:n},(_,i)=>chiec(i)).reverse().join('')+ngon
   +P('M-54,6C-56,-58 56,-58 54,6'+(s.lun?'L52,30H-52Z':'C56,58 44,78 0,78C-44,78 -56,58 -54,6Z'),b,'class="than"')
   +(s.dom?'<g fill="#9065ae" opacity=".8"><circle cx="-38" cy="-18" r="5"/><circle cx="-30" cy="-28" r="3"/><circle cx="41" cy="-14" r="4.4"/><circle cx="40" cy="44" r="4"/></g>':'')
   +`<g transform="translate(${s.quay?8:0} 0)"><g fill="${s.ho?'#f86851':'#f99573'}" opacity=".8"><ellipse cx="-35" cy="26" rx="${s.ho?12:9}" ry="${s.ho?8:5.5}"/><ellipse cx="35" cy="26" rx="${s.ho?12:9}" ry="${s.ho?8:5.5}"/></g>${MAT[mat]+MIENG[mieng]+net(MAY[may],3.2)}</g>`+(o.mu||'');
  return `<g class="mam ${s.cd||''}">${o.sau||''}<g transform="translate(0 ${s.lun||0}) rotate(${s.quay?5:0} 0 78)">${than}</g>`
   +P('M-50,72H50L40,132Q0,140 -40,132Z','#f88c5d')+P('M-60,64Q0,78 60,64L57,86Q0,98 -57,86Z','#f9a278')+(DAU[s.dau]||'')+(o.truoc||'')+veTay(t1,1,b)+veTay(t2,-1,b)+'</g>'}
const hoa=(x,y,k=1)=>dat(x,y,k,[0,72,144,216,288].map(g=>`<g transform="rotate(${g})">${P('M0,-4C-20,-16 -16,-40 0,-40C16,-40 20,-16 0,-4Z','#f98f77')}</g>`).join('')+`<circle r="11" fill="#f8ca5d" ${V}/>`);

/* Mẹ: cùng họ với Mầm nhưng đã trưởng thành: dáng cao, xanh đậm hơn, tán lá rủ hai bên như mái tóc, hoa đã nở, đeo kính.
   tay = 'trái phải': xuoi | om (ôm sang bên Mầm) | chi (chỉ sang trái) */
const TAYME={xuoi:'M-52,22Q-72,44 -66,68',chi:'M-52,8Q-86,8 -104,-22',om:'M-54,30Q-92,58 -128,46',cam:'M-52,24Q-74,52 -52,58'};
function me(mieng='cuoi',tay='xuoi xuoi',mat='vui'){
  const b='#8bce6f',l='#52a64e',[a,z]=tay.split(' ');
  const la=(x,y,g,k)=>`<g transform="translate(${x} ${y}) rotate(${g}) scale(${k})">${P('M0,0C24,-26 74,-24 98,4C70,26 26,24 0,0Z',l)}${net('M10,0Q46,-8 80,3M34,-3l10,-9M54,-4l11,-8M36,-2l12,8M56,-2l12,7',2,dam(l,.8))}</g>`;
  const t=(k,s)=>`<g transform="scale(${s} 1)">${net(TAYME[k],22,dam(b))}${net(TAYME[k],17.4,b)}${tron(...TAYME[k].match(/-?\d+,-?\d+/)[0].split(',').map((n,i)=>+n+(i?0:4)),11,b)}</g>`;
  return la(-6,-128,-150,.86)+la(6,-128,-30,.86)+la(-14,-126,158,.98)+la(14,-126,22,.98)+la(-26,-116,112,1.02)+la(26,-116,68,1.02)
   +P('M-56,-52C-58,-150 58,-150 56,-52C58,10 62,82 0,82C-62,82 -58,10 -56,-52Z',b)
   +la(-6,-130,152,.56)+la(6,-130,28,.56)+hoa(0,-138,.98)
   +`<g transform="translate(0 -62)"><g fill="#f99573" opacity=".8"><ellipse cx="-37" cy="30" rx="9" ry="5.5"/><ellipse cx="37" cy="30" rx="9" ry="5.5"/></g><g fill="#fffefa" fill-opacity=".4" stroke="#93492a" stroke-width="3"><circle cx="-21" cy="5" r="17.5"/><circle cx="21" cy="5" r="17.5"/></g>${MAT[mat]+MIENG[mieng]}${net('M-30,-19Q-21,-23 -13,-20M13,-20Q21,-23 30,-19',3)}${net('M-4,3Q0,0 4,3M-38,1l-14,-5M38,1l14,-5',3,'#93492a')}</g>`
   +P('M-62,70H62L50,132Q0,142 -50,132Z','#c56c8d')+P('M-72,60Q0,76 72,60L68,86Q0,100 -68,86Z','#d886a2')+t(a,1)+t(z,-1)}

/* Bạn Nấm: bạn khác Mầm, để thấy Mầm cư xử với bạn ra sao */
const nam=(x,y,k,so)=>dat(x,y,k,P('M-30,4C-32,60 -26,74 0,74C26,74 32,60 30,4Z','#fcdfb1')+P('M-62,10C-64,-62 64,-62 62,10C44,22 -44,22 -62,10Z','#f17c61')+tron(-30,-14,8,'#fcdfb1')+tron(4,-30,10,'#fcdfb1')+tron(35,-8,7,'#fcdfb1')+dat(0,34,.62,so===2?MAT.vui+MIENG.cuoi:so===3?MAT.binh+MIENG.mim:so?MAT.hoang+MIENG.run+net(MAY.buon,3.6):MAT.khoc+MIENG.meo+net(MAY.buon,3.6))+P('M-40,68H40L33,112Q0,118 -33,112Z','#80a1c2')+(so===1?net('M-72,30q-8,9 0,18M72,30q8,9 0,18',3,'#7098a0'):''));
