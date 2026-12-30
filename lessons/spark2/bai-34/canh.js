/* Cảnh của bài 34. Bên trái là thứ đang chiếu trên màn hình, bên phải là Mầm và đồ Mầm tự làm. */
const giua='text-anchor="middle"';
const cuaPhong=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><rect x="-92" y="-100" width="184" height="200" rx="30" fill="#fff" opacity=".6"/><path d="M-92,46Q-50,10 -8,40Q40,4 92,36V70Q92,100 62,100H-62Q-92,100 -92,70Z" fill="var(--n2)" opacity=".75"/><circle cx="44" cy="-48" r="17" fill="var(--n2)" opacity=".8"/><path d="M0,-100V100M-92,-4H92" stroke="var(--n1)" stroke-width="9"/><path d="M-106,104H106" stroke="var(--n2)" stroke-width="13" stroke-linecap="round"/></g>`;
const keTuong=(x,y)=>`<g transform="translate(${x} ${y})" fill="var(--n2)"><rect x="-70" y="0" width="140" height="11" rx="5.5"/><rect x="-54" y="-52" width="17" height="52" rx="4"/><rect x="-34" y="-62" width="20" height="62" rx="4"/><rect x="-11" y="-46" width="15" height="46" rx="4"/><path d="M22,-26H56L51,0H27Z"/><path d="M39,-26C22,-40 26,-58 38,-64C52,-56 54,-40 39,-26Z"/></g>`;
const may_=(x,y,k)=>`<path transform="translate(${x} ${y}) scale(${k})" d="M-50,14C-72,14 -70,-16 -46,-14C-42,-42 0,-44 6,-22C30,-34 48,-8 38,0C58,2 54,14 40,14Z" fill="#fff" opacity=".7"/>`;
const TUONG={phong:cuaPhong(516,64),bia:cuaPhong(128,96)+keTuong(516,96),vuon:may_(110,70,1.1)+may_(560,-14,.9)+may_(330,-20,.7)+'<path d="M-900,340Q-300,250 60,322Q330,262 640,318Q1100,250 1540,340Z" fill="var(--n2)" opacity=".55"/>'};
/* Tranh lớn: hiện đủ, không cắt mép; nền vẽ dư hai bên và phía trên để lấp khung rộng hoặc cao hơn */
const canhTo=(s,nhan='',ban=.66,tuong='bia')=>svg(640,500,`<rect x="-900" y="-900" width="2440" height="1500" fill="var(--n1)"/><g class="tuong">${TUONG[tuong]}</g><path d="M-900,${500*ban+10}Q320,${500*ban-16} 1540,${500*ban+10}V1200H-900Z" fill="var(--n2)"/>`+s,nhan).replace('xMidYMid slice','xMidYMax meet').replace('0 0 640 500','0 26 640 474');
const san=(trai,m,them='',nhan='')=>canhTo(trai+dat(500,326,1.16,m)+them,nhan,.66,'phong');
const may=s=>manHinh(44,56,340,236,s);
const hinh=(f,x,y,w)=>`<image href="hinh/${f}.svg" x="${x}" y="${y}" width="${w}" height="${w}"/>`;

/* ---- Thứ đang chiếu ---- */
/* Thanh trình phát: nhìn là biết đang chiếu video */
const phat=(pt,nen,trong)=>`<rect width="340" height="236" fill="${nen}"/>${trong}<rect y="202" width="340" height="34" fill="#4b5468"/><path d="M16,211V227L30,219Z" fill="#fff"/><path d="M46,219H322" stroke="#717e9c" stroke-width="5" stroke-linecap="round"/><path d="M46,219H${46+276*pt}" stroke="#f7644a" stroke-width="5" stroke-linecap="round"/>${tron(46+276*pt,219,7.5,'#fff')}`;
const so123=(n,x,y)=>`<circle cx="${x}" cy="${y}" r="15" fill="#457495"/>`+chu(x,y+7,n,19,giua+' style="fill:#fff"');
const cheMo=(w,h)=>`<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${mo(w,h)}</svg>`;
const vidXau=()=>may(phat(.36,'#b16f7c',cheMo(340,204)));
const N=(d,w=3.4)=>net(d,w,'#586f82');
const gt=(x,n,s)=>`<g transform="translate(${x} 30)"><rect width="98" height="138" rx="9" fill="#ffffff" ${V}/>${s}</g>`+so123(n,x+49,30);
const dauRong=N('M31,58a18,17 0 1 0 36,0a18,17 0 1 0 -36,0'),thanRong=N('M49,75C49,96 22,92 24,108C28,126 54,102 66,112C76,120 72,128 80,128');
const chieuVe=()=>may(phat(.42,'#cae3e8',gt(12,1,dauRong)+gt(121,2,dauRong+thanRong)+gt(230,3,`<path d="M49,75C49,96 22,92 24,108C28,126 54,102 66,112C76,120 72,128 80,128" fill="none" stroke="#faa784" stroke-width="13" stroke-linecap="round"/><circle cx="49" cy="58" r="18" fill="#faa784"/>`+dauRong+thanRong+N('M39,43L32,31M59,43L66,31')+tron(43,56,2.6,'#5a4750')+tron(55,56,2.6,'#5a4750')+N('M43,65Q49,70 55,65',2.6))+dat(300,148,.5,but(0,0,1),-46)));
const chieuBanh=()=>may(phat(.55,'#fbddaa',`<path d="M0,168H340V204H0Z" fill="#f7c171"/>`+dat(58,120,1,P('M-30,-56H30L36,52H-36Z','#fffaf0')+P('M-30,-56L-22,-68H22L30,-56Z','#f2d8aa')+chu(0,8,'Bột',25,giua))
  +dat(176,122,1,P('M-62,-14H62C60,40 34,56 0,56C-34,56 -60,40 -62,-14Z','#84c3df')+`<ellipse cx="0" cy="-14" rx="62" ry="17" fill="#fce8b3" ${V}/>`+net('M-30,-14Q0,-24 30,-14Q8,-6 -14,-12',3,'#ebc36d')+net('M14,-16L48,-78',7,'#b57540')+net('M14,-16C-6,-34 14,-48 28,-42M14,-16C34,-18 40,-34 28,-42M14,-16L28,-42',3,'#7e8fa4'))
  +dat(280,142,1,P('M-22,14C-24,-14 -8,-30 0,-30C8,-30 24,-14 22,14C16,30 -16,30 -22,14Z','#fbd29e'))+dat(306,154,.8,P('M-22,14C-24,-14 -8,-30 0,-30C8,-30 24,-14 22,14C16,30 -16,30 -22,14Z','#fff6e6'))+N('M112,66a70,26 0 0 1 76,-22M188,44l-13,-6M188,44l-9,10',3.6)));
const banhRang=(x,y,k)=>dat(x,y,k,[0,45,90,135].map(g=>`<rect x="-6" y="-25" width="12" height="50" rx="3" fill="#8ea1b9" transform="rotate(${g})"/>`).join('')+`<circle r="18" fill="#a1b3c9" ${V}/>`+tron(0,0,7,'#eef1f6'));
const chieuRobot=()=>may(phat(.3,'#d2ccee',`<rect x="126" y="18" width="78" height="52" rx="12" fill="#acc0d9" ${V}/>`+tron(150,44,7,'#5a6b80')+tron(180,44,7,'#5a6b80')+`<rect x="118" y="106" width="94" height="66" rx="10" fill="#bdcee6" ${V}/>`+N('M165,76V98M165,98l-7,-8M165,98l7,-8',3.4)
  +P('M40,96H88V112H40Z','#acc0d9')+N('M94,126L112,132',3.4)+P('M242,96H290V112H242Z','#acc0d9')+N('M236,126L218,132',3.4)+banhRang(52,48,.82)+banhRang(280,46,.82)+banhRang(60,166,.62)+dat(276,170,1,P('M-34,-5H4V5H-34Z','#8ea1b9')+P('M4,-10H36Q42,0 36,10H4Z','#f8825f'))));
const chieuTroChoi=()=>may(`<rect width="340" height="236" fill="#afe1f5"/><path d="M0,176Q90,150 180,172T340,164V236H0Z" fill="#a1da7f"/>`+[0,1,2].map(i=>`<path transform="translate(${26+i*30} 24) scale(.42)" d="M0,-30L9,-10L31,-8L14,6L20,28L0,16L-20,28L-14,6L-31,-8L-9,-10Z" fill="${i<2?'#f6ad21':'#fff'}"/>`).join('')+`<rect x="232" y="13" width="94" height="22" rx="11" fill="#fff"/><rect x="236" y="17" width="58" height="14" rx="7" fill="#f7644a"/>`
  +`<rect x="74" y="52" width="192" height="62" rx="18" fill="#ffffff" ${V}/>`+chu(170,95,'3 + 4 = ?',34,giua)+[[6,66],[7,170],[8,274]].map(([n,x])=>`<circle cx="${x}" cy="166" r="33" fill="${n===7?'#f9d569':'#ffffff'}" ${V}/>`+chu(x,178,n,33,giua)).join('')+P('M186,176L192,214L202,204L213,221L222,215L211,199L225,197Z','#ffffff'));
/* Lời ghét bỏ trong phòng Chat: chỉ thấy bóng khung chat đã làm mờ */
/* Hai ví dụ xấu ở ngày 1 (chị muốn thấy hình): hoạt hình nhẹ, không ai bị thương, không lời tục */
const quaCau=(x,y,k,c,la)=>dat(x,y,k,P('M-46,4C-48,-48 48,-48 46,4C46,42 26,54 0,54C-26,54 -46,42 -46,4Z',c)+P('M0,-34C-22,-42 -24,-58 -14,-62Q-4,-58 0,-46Q4,-60 16,-62C24,-56 20,-42 0,-34Z',la)+dat(0,4,.82,MAT.ngo+MIENG.gian+net(MAY.gian,4)));
const damNhau=(d,x,y,c)=>net(d,17,dam(c))+net(d,13,c)+`<circle cx="${x}" cy="${y}" r="14" fill="${c}" ${V}/>`;
const vidDanhNhau=()=>may(phat(.36,'#f7cfa6',`<path d="M0,162H340V204H0Z" fill="#e5a873"/>`
  +P('M170,30L184,62L214,42L208,76L244,80L214,100L236,128L200,122L194,154L170,130L146,154L140,122L104,128L126,100L96,80L132,76L126,42L156,62Z','#ffe27a')
  +quaCau(66,124,1,'#6fa8dc','#5b9a4e')+quaCau(274,124,1,'#f2806b','#5b9a4e')
  +damNhau('M104,126Q128,120 146,100',150,96,'#6fa8dc')+damNhau('M236,126Q212,120 194,100',190,96,'#f2806b')
  +[[34,44],[306,44]].map(([x,y])=>net(`M${x-14},${y-8}q8,-10 14,0t14,0M${x-10},${y+8}q6,-8 11,0t11,0`,4,'#9a4a34')).join('')));
const chatXau=()=>may(`<rect width="340" height="236" fill="#ecd5e2"/><rect width="340" height="38" fill="#a96f8c"/>`+chu(16,27,'Phòng Chat',22,'style="fill:#fff"')
  +[[0,'Đừng chơi với Nấm!','#6fa8dc'],[1,'Ừ, nghỉ chơi luôn!','#f2806b'],[0,'Đuổi Nấm ra đi!','#6fa8dc']].map(([phai,t,c],i)=>{const y=74+i*62;
    return quaCau(phai?308:32,y+2,.46,c,'#5b9a4e')+(phai?P(`M42,${y-23}H262Q276,${y-23} 276,${y-9}L286,${y+4}L276,${y+9}Q276,${y+23} 262,${y+23}H42Q28,${y+23} 28,${y+9}V${y-9}Q28,${y-23} 42,${y-23}Z`,'#ffffff')
     :P(`M78,${y-23}H298Q312,${y-23} 312,${y-9}V${y+9}Q312,${y+23} 298,${y+23}H78Q64,${y+23} 64,${y+9}L54,${y+4}L64,${y-9}Q64,${y-23} 78,${y-23}Z`,'#ffffff'))+chu(phai?152:188,y+8,t,23,giua)}).join(''));
const chonXem=()=>may(`<rect width="340" height="236" fill="#f1f6fa"/>`+chu(170,40,'Hôm nay xem gì?',29,giua)+[[20,60,'#fbbf9c'],[180,60,'#c7e3a7'],[20,150,'#c4b7e4'],[180,150,'#fadb8b']].map(([x,y,f])=>`<rect x="${x}" y="${y}" width="140" height="76" rx="12" fill="${f}"/>`+tron(x+70,y+38,19,'#fff')+`<path d="M${x+64},${y+28}V${y+48}L${x+80},${y+38}Z" fill="#637893"/>`).join(''));
/* Thẻ giới thiệu một nội dung, để xếp loại. loai: web | chat | video */
const theND=(f,loai,mau,[a,b])=>may(`<rect width="340" height="236" fill="#fffefa"/><rect width="340" height="138" fill="${mau}"/>`+(loai==='web'?`<rect x="10" y="9" width="320" height="22" rx="11" fill="#fff" opacity=".85"/>`:'')
  +(loai==='chat'?dat(120,72,1,P('M-62,-44H42Q58,-44 58,-28V8Q58,24 42,24H-30L-50,42L-46,24H-62Q-78,24 -78,8V-28Q-78,-44 -62,-44Z','#fffefa')+[-42,-10,22].map(x=>tron(x,-10,7,'#ac718c')).join(''))+dat(236,88,.8,P('M-62,-44H42Q58,-44 58,-28V8Q58,24 42,24H34L38,42L14,24H-62Q-78,24 -78,8V-28Q-78,-44 -62,-44Z','#dfa9be')+[-42,-10,22].map(x=>tron(x,-10,7,'#fff')).join('')):hinh(f,125,loai==='web'?39:18,90))
  +(loai==='video'?`<path d="M24,122H316" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M24,122H120" stroke="#f7644a" stroke-width="6" stroke-linecap="round"/>`+tron(120,122,8,'#fff'):'')+chu(170,176,a,27,giua)+chu(170,212,b,27,giua));

/* ---- Đồ Mầm tự làm, toạ độ theo Mầm: nét tay trẻ con, méo hơn bản mẫu ---- */
const sap=(d,c,w=8)=>net(d,w,c,'opacity=".85"');
const giayRong=dat(-122,70,1,`<rect x="-66" y="-50" width="132" height="100" rx="5" fill="#fffefa" ${V}/>`+sap('M-54,42Q-20,34 8,42T54,38','#84ca5e',6)+sap('M-14,-6C2,-34 10,24 26,-2C34,-18 42,16 54,-8','#f77b48',13)+sap('M2,10L0,28M34,12L38,28','#f77b48',6)+`<path d="M-46,-6C-50,-32 -16,-36 -12,-12C-8,14 -44,16 -46,-6Z" fill="#f99463"/>`+sap('M-46,-6C-50,-32 -16,-36 -12,-12C-8,14 -44,16 -46,-6Z','#f77b48',4)+sap('M-40,-26L-46,-42M-20,-28L-12,-42','#da9e12',5)+tron(-36,-14,4,'#5a4750')+tron(-22,-11,2.8,'#5a4750')+net('M-38,0Q-28,8 -18,-1',2.6)+sap('M44,-36m-6,0a6,6 0 1 0 12,0a6,6 0 1 0 -12,0','#f6ad21',5),-6);
const butSap=dat(-94,79,.52,but(0,0,1),-46);
const lemMau='<g opacity=".9"><circle cx="-41" cy="34" r="4.5" fill="#f77b48"/><circle cx="-33" cy="41" r="3" fill="#55a3da"/></g>';
const banhMam=dat(-100,34,1,`<ellipse cx="0" cy="36" rx="46" ry="8" fill="#bfd9eb" ${V}/>`+P('M-28,2L-20,34H20L30,4Z','#e28f3d')+net('M-14,6L-10,32M2,6V32M17,6L12,32',2,'#af6f36')+P('M-36,4C-42,-14 -22,-20 -20,-24C-18,-44 8,-44 12,-32C28,-36 30,-16 26,-14C42,-10 40,8 30,8C26,18 18,8 10,10C2,20 -8,8 -16,10C-26,14 -34,12 -36,4Z','#fb9baf')+tron(-14,-10,3,'#67a7da')+tron(6,-22,3,'#f6ad21')+tron(18,-4,3,'#84ca5e')+dat(-4,-44,1,`<circle r="8" fill="#f15441" ${V}/>`+net('M1,-7Q4,-18 12,-19',2.4)));
const muBep=dat(-4,-49,1,P('M-30,8C-34,-6 -52,-12 -44,-30C-38,-44 -22,-40 -18,-38C-10,-54 14,-52 18,-38C28,-44 46,-36 42,-20C40,-8 30,-6 30,8Q0,0 -30,8Z','#ffffff')+P('M-31,4Q0,-6 31,4L30,20Q0,10 -30,20Z','#eef2f5'),-6);
const robotMam=dat(-126,66,1,P('M-26,34L-28,66H-10L-8,34ZM8,34L12,64H30L25,32Z','#dba361')+P('M-34,-14L32,-18L36,38L-30,42Z','#e7b370')+net('M-30,10L34,6',7,'#f6d79b')+net('M-34,-2L-54,16M33,-6L52,-24',7,'#8ea1b9')+tron(-55,18,7,'#67a7da')+tron(53,-26,7,'#67a7da')+dat(2,-44,1,P('M-30,-24L26,-28L30,22L-26,25Z','#f1c17d')+`<circle cx="-11" cy="-4" r="10" fill="#67a7da" ${V}/><circle cx="13" cy="-6" r="7.5" fill="#f8825f" ${V}/>`+tron(-11,-4,3.4,'#5a4750')+tron(13,-6,3,'#5a4750')+net('M-13,9Q0,20 13,8',2.8)+net('M-4,-26Q-10,-38 -2,-46',3,'#7e8fa4')+tron(-1,-48,5,'#f6ad21'),3),-4);
const tuocVit=dat(-84,60,.8,P('M-10,-5H-40V5H-10Z','#8ea1b9')+P('M-12,-9H16Q22,0 16,9H-12Z','#f8825f'),12);
const hat=(x,y,c)=>P(`M${x-10},${y}C${x-10},${y-12} ${x+10},${y-14} ${x+11},${y}C${x+10},${y+11} ${x-9},${y+11} ${x-10},${y}Z`,c);
const demHat=dat(-96,30,1,`<rect x="-27" y="-32" width="54" height="50" rx="8" fill="#fffefa" ${V}/>`+chu(-1,8,'7',42,giua+' style="font-family:\'Baloo 2\',sans-serif;fill:#c0583f"'),-7)
  +[-206,-181,-156].map((x,i)=>hat(x,102+(i%2)*6,'#67a7da')).join('')+[-126,-102,-126,-102].map((x,i)=>hat(x,(i<2?92:116)+(i%2)*3,'#f89d4f')).join('');
const kinhLup=dat(-88,40,1,net('M8,24L16,46',11,'#ce7136')+`<circle r="25" fill="#c0ebf9" fill-opacity=".8" stroke="#637893" stroke-width="6"/>`+net('M-12,-6Q-8,-14 0,-14',3.4,'#fff'),8);

/* ---- Trang Web, thư, phòng Chat ---- */
/* Chữ s trong https: luôn đậm, gạch dưới; noi=1 (lúc giới thiệu hoặc trả lời đúng) thì to hơn, nền vàng */
const toS=(u,noi)=>u.startsWith('https')?`http<tspan class="chu-s${noi?' noi':''}" ${noi?'dx="4"':''}>s</tspan><tspan ${noi?'dx="4"':''}>${u.slice(5)}</tspan>`:u;
/* Nền vàng là một lớp chữ y hệt nằm dưới, để viền vàng không che nét gạch */
const chuS=(x,y,u,co,attr,noi)=>(noi&&u.startsWith('https')?`<g class="nen-s">${chu(x,y,toS(u,1),co,attr)}</g>`:'')+chu(x,y,toS(u,noi),co,attr);
const MAUWEB={https:'#2f6e4b',http:'#944d17'};
const thanhWeb=(s,trong,ten='tomau')=>cuaSo(30,46,372,260,s==='https'?dat(30,25,.27,khoa())+chuS(48,31,'https://',22,`style="fill:${MAUWEB.https};font-weight:700"`,ten==='tomau')+chu(ten==='tomau'?158:146,31,ten,22):chu(28,31,'http://',22,`style="fill:${MAUWEB.http};font-weight:700"`)+chu(112,31,ten,22),trong);
/* Trang chỉ để đọc địa chỉ: địa chỉ to, thân trang mờ */
const trangDiaChi=(u,ok)=>`<g transform="translate(30 62)"><rect width="376" height="240" rx="16" fill="#ffffff" ${V}/><path d="M1,84V16Q1,1 16,1H360Q375,1 375,16V84Z" fill="var(--n2)"/>${[22,40,58].map(x=>tron(x,16,5,'#fff')).join('')}<rect x="14" y="30" width="348" height="44" rx="22" fill="#fff"/>${chuS(34,62,u,30,'',ok)}<g fill="var(--n1)"><rect x="20" y="104" width="130" height="112" rx="12"/><rect x="168" y="106" width="186" height="20" rx="10"/><rect x="168" y="140" width="160" height="16" rx="8"/><rect x="168" y="168" width="174" height="16" rx="8"/><rect x="168" y="196" width="104" height="16" rx="8"/></g><path d="M34,200L70,150L94,178L110,162L136,200Z" fill="var(--n2)"/></g>`;
const biThu=(kin)=>kin?P('M-74,-46H74V46H-74Z','#fad67c')+net('M-74,-46L0,12L74,-46',2.4,'#cf9e35')+dat(0,8,.74,khoa())
  :P('M-74,-20L0,-72L74,-20V46H-74Z','#f9c863')+`<rect x="-62" y="-62" width="124" height="76" rx="6" fill="#ffffff" ${V}/>`+chu(0,-15,'Tên: Mầm',22,giua)+P('M-74,-20L0,34L74,-20V46H-74Z','#fad67c');
const goiTin=(kin)=>thanhWeb(kin?'https':'http',`<rect y="-12" width="370" height="225" rx="11" fill="#f4f8f0"/>`+net('M12,122H358',5,'#a3bd98','stroke-dasharray="4 14"')+dat(185,118,1.05,biThu(kin)))+dat(134,430,.72,bong(kin))+(kin?hoiCham(222,410):P('M238,364H348Q364,364 364,380V410Q364,426 348,426H246L222,440L230,418Q224,414 224,408V380Q224,364 238,364Z','#fffefa')+chu(294,404,'“Mầm”',26,giua));
const mauTo=()=>thanhWeb('http',`<rect y="-12" width="370" height="225" rx="11" fill="#f4f8f0"/><g transform="translate(22 20)"><rect width="140" height="170" rx="8" fill="#ffffff" ${V}/>${N('M70,120C40,110 34,70 70,56C106,70 100,110 70,120ZM70,120V154M70,140Q92,120 104,130M70,56V40',3)}</g>`+chu(182,62,'Tên của bạn:',24)+`<rect x="182" y="78" width="168" height="50" rx="12" fill="#ffffff" ${V}/>`+chu(198,112,'Mầm',26)+`<rect x="182" y="146" width="168" height="44" rx="22" fill="#6f9a5f"/>`+chu(266,176,'Gửi',24,giua+' style="fill:#fff"')).replace(/<text[^>]*>http:\/\/<\/text>/,'').replace('x="112"','x="28"');
const hoiNha=(tl)=>thanhWeb('https',chu(185,64,'Nhà bạn ở đâu?',29,giua)+`<rect x="40" y="86" width="290" height="58" rx="12" fill="#ffffff" ${V}/>`+(tl?chu(58,124,'Gần chợ Hoa',27):net('M58,102V128',3,'#7e8fa4'))+`<rect x="120" y="158" width="130" height="42" rx="21" fill="${tl?'#6f9a5f':'#c1ccb8'}"/>`+chu(185,187,'Gửi',24,giua+` style="fill:${tl?'#fff':'#5b6656'}"`),'trangla');
const thuLa=(sang)=>{const v=(k,x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${sang===k?'#fbe596':'#f3f6f6'}" ${sang===k?'stroke="#b8492f" stroke-width="3"':''}/>`;
  return cuaSo(30,34,384,290,'^Hộp thư của Mầm',v('gui',14,12,354,56)+chu(30,49,'Từ: Quà Tặng 88',25)+v('tep',14,80,354,80)+dat(62,124,.8,qua)+chu(108,129,'qua-tang',26)+v('link',14,172,354,56)+chu(30,208,'Bấm vào đây nhận quà',25,'style="fill:#2c5f9e;text-decoration:underline"'))};
/* Tin nhắn của người lạ, và người lạ ngồi bên dưới */
const tinNhan=(tieuDe,ten,dong,duoi)=>cuaSo(30,40,376,240,'^'+tieuDe,tron(40,42,26,'var(--n2)')+(ten[0]==='R'?dat(40,46,.36,rongNho):dat(40,46,.62,qua))+chu(78,50,ten,24)+P('M34,84H330Q350,84 350,104V150Q350,170 330,170H60L36,186L40,168Q22,166 22,150V104Q22,84 34,84Z','#fce8b4')+dong.map((d,i)=>chu(186,(dong.length>1?120:138)+i*36,d,29,giua)).join(''))+(duoi||dat(206,424,.72,bong()));
const rongNho=P('M-38,0C-40,-36 40,-36 38,0C46,32 24,40 0,40C-24,40 -46,32 -38,0Z',MAU.rong)+P('M-24,-24Q-36,-40 -30,-54Q-20,-46 -14,-28ZM24,-24Q36,-40 30,-54Q20,-46 14,-28Z','#fffaf0')+tron(-15,0,5,O)+tron(15,0,5,O)+net('M-12,18Q0,28 12,18',4);
const anhMam=dat(306,404,.9,`<rect x="-52" y="-62" width="104" height="124" rx="6" fill="#ffffff" ${V}/><rect x="-42" y="-52" width="84" height="84" fill="#b8dbf2"/>`+dat(0,-2,.42,`${P('M0,-50C-60,-90 -80,-60 -56,-40C-30,-34 -10,-40 0,-50C10,-40 30,-34 56,-40C80,-60 60,-90 0,-50Z',LA)}${P('M-54,6C-56,-58 56,-58 54,6C56,58 44,78 0,78C-44,78 -56,58 -54,6Z',XANH)}${MAT.vui+MIENG.cuoi}`)+chu(0,54,'Mầm',19,giua),7);
const soTay=(da)=>cuaSo(26,34,330,190,'^Phòng Chat',tron(36,34,22,'var(--n2)')+dat(36,38,.3,rongNho)+chu(68,42,'Rồng Lửa 99',24)+P('M34,64H290Q308,64 308,82V106Q308,124 290,124H54L34,138L36,122Q18,120 18,106V82Q18,64 34,64Z','#fce8b4')+chu(163,103,da.length>2?'Cảm ơn bạn nhé!':'Bạn kể mình nghe đi!',25,giua))
  +dat(98,398,.84,bong())+`<g transform="translate(184 250)"><rect width="220" height="222" rx="12" fill="#fffefa" ${V}/><path d="M22,-8V12M66,-8V12M110,-8V12M154,-8V12M198,-8V12" stroke="#7e8fa4" stroke-width="5" stroke-linecap="round"/>${chu(110,46,'Sổ của người lạ',23,giua)}${[['ten','Tên: Mầm'],['truong','Trường: Lá Non'],['nha','Nhà: gần chợ']].map(([k,t],i)=>da.includes(k)?`<rect x="9" y="${61+i*52}" width="202" height="44" rx="9" fill="#fbbda6"/>`+chu(18,91+i*52,t,23.5):net(`M20,${98+i*52}H200`,2,'#cdbec4')).join('')}</g>`;
const tranhHong=()=>may(tranh(0,0,340,'xiu',lem))+virus(76,372,1)+virus(268,398,.9);
const tranhKhoa=()=>may(tranh(0,0,340,'xiu')+'<rect width="340" height="236" fill="#5a4750" opacity=".3"/>')+xich(40,60,388,288)+xich(388,60,40,288)+dat(214,164,1,khoa());
const tepKin=()=>may(`<rect width="340" height="236" fill="#eef6f6"/>`+dat(170,120,1.9,qua)+dat(250,62,.9,hoiCham(0,0))+dat(92,70,.7,hoiCham(0,0)));

/* ---- Mẹ giúp Mầm, mỗi ngày một việc khác ---- */
const meMam=(nhan,trai,bame,m,tuong='phong')=>canhTo(trai+dat(338,330,1.14,bame)+dat(516,350,.98,m),nhan,.66,tuong);
const manTat=dat(30,96,.62,manHinh(10,10,240,170,'<rect width="240" height="170" fill="#59616f"/><path d="M0,0H90L20,170H0Z" fill="#fff" opacity=".08"/>'));
const meOm=()=>canhTo(manTat+dat(300,330,1.14,me('cuoi','xuoi om'))+dat(474,350,.98,mam('yen')),'Màn hình đã tắt. Mẹ ôm Mầm, Mầm nhẹ nhõm',.66,'phong');
const meXem=()=>meMam('Mẹ đeo kính, xem trang Web cùng Mầm',cuaSo(12,168,212,214,dat(28,25,.27,khoa())+chu(48,31,'trangla',22),chu(105,46,'Nhà bạn',27,giua)+chu(105,80,'ở đâu?',27,giua)+`<rect x="22" y="104" width="166" height="44" rx="10" fill="#ffffff" ${V}/>`),me('mim','chi xuoi','binh'),mam('yen',{tay:'xuoi xuoi'}));
const thungRac=dat(112,410,1,P('M-54,-46H54L44,62Q0,72 -44,62Z','#8db8bd')+net('M-22,-22L-18,42M0,-22V44M22,-22L18,42',4,'#67999f')+`<ellipse cx="0" cy="-46" rx="60" ry="12" fill="#a8cdd1" ${V}/>`)+dat(112,330,.86,thu+dat(0,4,.62,qua),-14);
const meXoa=()=>meMam('Mẹ và Mầm bỏ lá thư lạ vào thùng rác',thungRac,me('cuoi','chi xuoi'),mam('yen'));
const meChan=()=>meMam('Mẹ giúp Mầm chặn người lạ',`<g transform="translate(26 176)"><rect width="164" height="250" rx="24" fill="${MAU.may}" ${V}/><rect x="11" y="16" width="142" height="218" rx="12" fill="#fffefa"/>${tron(82,86,44,'var(--n2)')}${dat(82,92,.62,rongNho)}<circle cx="82" cy="86" r="44" fill="none" stroke="#c0583f" stroke-width="8"/>${net('M51,117L113,55',8,'#c0583f')}${chu(82,166,'Đã chặn',26,giua)}<rect x="30" y="186" width="104" height="14" rx="7" fill="var(--n1)"/></g>`,me('cuoi','chi xuoi'),mam('yen'));

/* ---- Ngày 6: nhà kính. co = phần đã xây, nguy = mối nguy, kq: 1 bị chặn lại, -1 vẫn tới gần ---- */
const matNhin=(x,y)=>dat(x,y,1.3,net('M-22,0Q0,-20 22,0Q0,20 -22,0Z',3,'#fffefa')+tron(0,0,6.5,'#fffefa'));
const bang=(t)=>`<g transform="translate(0 96)"><rect x="-92" y="-30" width="184" height="60" rx="14" fill="#fffefa" ${V}/>${chu(0,11,t,31,giua)}</g>`;
const NGUY={
  v:kq=>kq>0?virus(92,404,1.05,-4,1)+net('M168,300q10,12 0,24M184,290q16,22 0,44',4,'#408fad'):virus(kq?150:96,kq?270:220,kq?1.3:1.2,4),
  m:kq=>dat(kq<0?128:104,304,.86,bong(kq>0,bang(kq>0?'? ? ?':'1 2 3 4 ?'))),
  r:kq=>dat(kq<0?128:104,304,.86,bong(kq>0,kq>0?hoiCham(84,-40):matNhin(0,100)))};
const nha=(co,nguy,m,kq=0,mo=0)=>{const c=k=>co.includes(k),v='M232,470V250C232,20 588,20 588,250V470Z';
  return canhTo((c('v')?`<path d="${v}" fill="#b0e3f4" fill-opacity=".8"/>`:'')
   +dat(424,330,1.05,m)
   +(c('r')?P('M242,466V228Q256,150 322,104Q360,84 404,83Q384,250 344,330Q352,410 340,466Z','#eb8096')+net('M270,196Q268,330 262,460M306,140Q312,310 300,460M350,104Q340,240 322,330',2.4,'#ce677f')+P('M578,466V228Q570,170 536,128Q552,300 556,466Z','#eb8096'):'')
   +(c('v')?`<path d="M282,236Q292,150 366,108" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity="${c('r')?0:.7}"/>`+net(v,11,'#408fad')+net(v,5,'#80c2dc'):net(v,3,'#728692','stroke-dasharray="8 10"'))
   +(nguy?NGUY[nguy](kq):'')+(c('m')?dat(236,398,.95,khoa('#f8ca5d',mo)):''),'Nhà kính của Mầm',.66,'vuon')};
/* Cài đặt quyền riêng tư: k = 0 mọi người, 1 bạn bè, 2 chỉ mình tôi; dưới màn hình là ai thấy, ai không */
const riengTu=k=>{const co=k!==undefined,xem=(x,duoc)=>co?`<rect x="${x-74}" y="452" width="148" height="38" rx="19" fill="${duoc?'#2f7d57':'#6b6470'}"/>`+chu(x,478,duoc?'Xem được':'Không thấy',21,giua+' style="fill:#fff"'):'';
  return cuaSo(26,40,384,236,'^Trang của Mầm',`<rect x="18" y="16" width="118" height="104" rx="10" fill="var(--n1)" ${V}/>`+dat(77,74,.42,rongNho)+chu(154,48,'Mầm',27)+chu(154,82,'Hình em vẽ rồng',21)
    +`<rect x="18" y="132" width="346" height="44" rx="12" fill="var(--n1)"/>`+chu(32,161,'Ai được xem?',20)+chu(350,161,co?['Mọi người','Bạn bè','Chỉ mình tôi'][k]:'…',21,'text-anchor="end" style="fill:#7d3a10;font-weight:700"'))
   +nam(112,352,.72,k===undefined||k===2?3:2)+dat(300,388,.44,bong(co&&k>0))+xem(112,k<2)+xem(300,k===0)};
