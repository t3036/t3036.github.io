/* Trang Ghi nhớ dùng chung. Mỗi bài khai báo BAI rồi nạp file này:
   khoa, ten, the [hình, tên, nghĩa], viec {h, y}, xep {ten, h, p, o, y: [câu, ô đúng, vì sao]}, chon {ten, h, p, y: [câu, đúng?, vì sao], khen}, nho */
const ICON = {
  note: '<path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z"/><path d="M15 3v4a2 2 0 0 0 2 2h4"/>',
  tach: '<path d="M12 3v18M3 7h5v10H3zM16 7h5v10h-5z"/>',
  list: '<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  rotate: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  check: '<path d="M20 6 9 17l-5-5"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>',
  cam: '<circle cx="12" cy="12" r="10"/><path d="m5 5 14 14"/>',
  khoa: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  bo: '<rect x="8" y="7" width="8" height="13" rx="4"/><path d="m9 3 1.5 3M15 3l-1.5 3M8 11H3M8 15l-5 3M16 11h5M16 15l5 3M12 8v12"/>',
  khien: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  chia: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m11 12 9-9M16 7l3 3"/>',
  mat: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  banh: '<path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5z"/><path d="M8.5 9v.010M15.5 15.500v.010M11.5 16.500v.010M7.5 14v.010M12 12v.010"/>',
  nguoi: '<circle cx="12" cy="8" r="4.5"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  dt: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M9 8h6M9 12h6M11 18h2"/>',
  van: '<path d="M6 11a6 6 0 0 1 12 0v3M9 20c-1-3 0-6 0-9a3 3 0 0 1 6 0c0 4 0 7-1 10M12 11v9M6 15v3"/>',
  phieu: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h4"/>',
};
const ic = t => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON[t]}</svg>`;
const MAT = {
  dung: '<path d="M46 54q6-8 12 0M74 54q6-8 12 0"/><path d="M56 62h20q-2 12-10 12t-10-12z" fill="#16324a" stroke-width="3"/>',
  sai: '<path d="M52 47v6M80 47v6" stroke-width="7"/><path d="M58 68h15"/>',
  cho: '<path d="M52 50v5M80 50v5" stroke-width="7"/><path d="M58 65q8 6 16 0"/>',
};
const may = m => `<svg class="may" viewBox="0 0 132 124" aria-hidden="true" fill="none" stroke="#16324a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M54 92h24l4 16H50z" fill="#8dbbf5"/><path d="M36 110h60"/><rect x="20" y="20" width="92" height="72" rx="17" fill="#a9cdfa"/><rect x="31" y="31" width="70" height="50" rx="9" fill="#fff"/>${MAT[m]}</svg>`;
const SAO = '<path d="M12 2l3.09 6.260L22 9.270l-5 4.87 1.18 6.880L12 17.770l-6.18 3.250L7 14.14 2 9.270l6.91-1.010L12 2z"/>';

const { the: THE, xep: XEP, chon: CHON } = BAI, CAN = CHON.y.filter(y => y[1]).length;
const TAB = [['note', 'Thẻ nhớ'], ['tach', XEP.ten], ['list', CHON.ten], ['flag', 'Hoàn thành']];
const tron = n => [...Array(n).keys()].map(i => [Math.random(), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]);

/* tt: b bước, lat thẻ đã lật, tu thứ tự câu, i câu đang làm, tl ô đã chọn từng câu, chon các câu đã đánh dấu, cham đã chấm */
const moi = () => ({ b: 0, lat: [], tu: tron(XEP.y.length), i: 0, tl: [], chon: [], cham: false });
let tt = moi();
try {
  const c = JSON.parse(localStorage.getItem(BAI.khoa));
  if (c && TAB[c.b] && [c.lat, c.tu, c.tl, c.chon].every(Array.isArray) && c.tu.length === XEP.y.length && c.tu.every(k => XEP.y[k]) && c.i >= 0 && c.i <= c.tu.length) tt = c;
} catch {}
const luu = () => { try { localStorage.setItem(BAI.khoa, JSON.stringify(tt)); } catch {} };
const xong = [() => tt.lat.length === THE.length, () => tt.i >= XEP.y.length, () => tt.cham];
const hetBai = () => xong[1]() && xong[2]();
const dungXep = () => tt.tu.filter((k, i) => tt.tl[i] === XEP.y[k][1]).length;
const dungChon = () => tt.chon.filter(k => CHON.y[k][1]).length;

document.body.innerHTML = `<header class="top"><h1><span>Ghi nhớ</span> ${BAI.ten}</h1><button class="btn lai" data-lai>${ic('rotate')}Học lại</button><nav class="steps" aria-label="Các bước"></nav></header><main></main>`;
const main = document.querySelector('main'), nav = document.querySelector('nav');
const nutDi = (b, t) => `<button class="btn chinh" data-b="${b}">${t} ${ic('arrow')}</button>`;
const bao = (m, loi) => `${may(m)}<p class="bao ${m}">${loi}</p>`;

const VE = [
  () => `<div class="dau"><div><h2>${THE.length} điều cần nhớ</h2><p class="phu">Em bấm vào thẻ để xem nghĩa. Lật xong thẻ này, thẻ sau mới mở.</p></div><p class="dem" role="status"></p></div>
    <div class="cot"><div class="cards">${THE.map(([h, t, d], i) => `<button class="card ${tt.lat.includes(i) ? 'lat' : ''}" data-the="${i}"><span class="trong"><span class="mat truoc">${ic(h)}<span>${t}</span><b class="hoi">?</b></span><span class="mat sau"><small>${t}</small><span>${d}</span></span></span></button>`).join('')}</div>
    <div class="giay"><h3>${BAI.viec.h}</h3><ol class="viec">${BAI.viec.y.map((y, i) => `<li><span>${i + 1}</span><div>${y}</div></li>`).join('')}</ol><div class="nuts">${nutDi(1, 'Tiếp tục')}</div></div></div>`,
  () => {
    const n = XEP.y.length, cham = `<div class="cham" aria-hidden="true">${tt.tu.map((k, i) => { const l = tt.tl[i] === undefined ? '' : tt.tl[i] === XEP.y[k][1] ? 'dung' : 'sai'; return `<i class="${l || (i === tt.i ? 'nay' : '')}">${l ? ic(l === 'dung' ? 'check' : 'x') : ''}</i>`; }).join('')}</div>`;
    const dau = `<h2>${XEP.h}</h2><p class="phu">${XEP.p}</p>${cham}`;
    if (tt.i >= n) return `${dau}<div class="cot"><div><p class="to">${dungXep()}/${n}</p><p class="de">tình huống em chọn đúng</p></div><div class="giay">${may('dung')}<div class="nuts"><button class="btn" data-lamlai="xep">${ic('rotate')}Làm lại</button>${nutDi(2, 'Tiếp tục')}</div></div></div>`;
    const [cau, d, vi] = XEP.y[tt.tu[tt.i]], c = tt.tl[tt.i], roi = c !== undefined;
    return `${dau}<div class="cot"><div><p class="dem">Tình huống ${tt.i + 1}/${n}</p><p class="de">${cau}</p><div class="opts ${XEP.o.length === 2 ? 'hai' : ''}">${XEP.o.map((o, i) => { const l = !roi ? '' : i === d ? 'dung' : i === c ? 'sai' : ''; return `<button class="opt ${l}" data-xep="${i}" ${roi ? 'disabled' : ''}><span class="o">${ic(l === 'sai' ? 'x' : 'check')}</span>${o}${l === 'dung' && c !== d ? '<em>Đáp án</em>' : ''}</button>`; }).join('')}</div></div>
      <div class="giay" role="status">${roi ? bao(c === d ? 'dung' : 'sai', `<b>${c === d ? 'Đúng rồi!' : 'Chưa đúng.'}</b> ${vi}`) + `<div class="nuts"><button class="btn chinh" data-tiep>${tt.i === n - 1 ? 'Xem kết quả' : 'Tình huống tiếp'} ${ic('arrow')}</button></div>` : bao('cho', 'Em đọc tình huống rồi chọn nhé!')}</div></div>`;
  },
  () => {
    const n = dungChon(), sai = tt.chon.filter(k => !CHON.y[k][1]);
    return `<div class="dau"><div><h2>${CHON.h}</h2><p class="phu">${CHON.p}</p></div><p class="dem">Đã chọn ${tt.chon.length}/${CAN}</p></div>
    <div class="cot"><div class="opts">${CHON.y.map(([t, d], i) => { const co = tt.chon.includes(i), l = !tt.cham ? (co ? 'chon' : '') : d ? 'dung' : co ? 'sai' : ''; return `<button class="opt ${l}" data-chon="${i}" aria-pressed="${co}" ${tt.cham ? 'disabled' : ''}><span class="o">${ic(l === 'sai' ? 'x' : 'check')}</span>${t}${tt.cham && d && !co ? '<em>Đáp án</em>' : ''}</button>`; }).join('')}</div>
    <div class="giay" role="status">${!tt.cham ? bao('cho', tt.chon.length === CAN ? 'Đủ rồi, em bấm Kiểm tra nhé! Muốn đổi thì bấm bỏ một ô.' : `Em chọn đủ ${CAN} ô nhé!`) : n === CAN ? bao('dung', `<b>Đúng cả ${CAN}!</b> ${CHON.khen}`) : bao('sai', `<b>Em đúng ${n}/${CAN}.</b> ${sai.map(k => CHON.y[k][2]).join(' ')}`)}
      <div class="nuts">${tt.cham ? `<button class="btn" data-lamlai="chon">${ic('rotate')}Làm lại</button>${hetBai() ? nutDi(3, 'Xem kết quả') : nutDi(1, `Làm bước ${XEP.ten}`)}` : `<button class="btn chinh" data-cham ${tt.chon.length === CAN ? '' : 'disabled'}>Kiểm tra</button>`}</div></div></div>`;
  },
  () => {
    const t = XEP.y.length + CAN, d = dungXep() + dungChon(), s = d / t >= .85 ? 3 : d / t >= .6 ? 2 : 1;
    return `<div class="cot"><div class="giay nho"><h3>Em nhớ nhé</h3><ul>${BAI.nho.map(x => `<li>${x}</li>`).join('')}</ul></div>
    <div class="kq">${may('dung')}<h2>Em đã ôn xong!</h2><div class="sao" role="img" aria-label="${s} trên 3 sao">${[1, 2, 3].map(k => `<svg viewBox="0 0 24 24" class="${k <= s ? 'co' : ''}">${SAO}</svg>`).join('')}</div><p>Em đúng <b>${d}/${t}</b> câu. ${s === 3 ? 'Em nhớ bài chắc rồi!' : 'Em ôn lại để đạt 3 sao nhé!'}</p><div class="nuts"><button class="btn" data-lai>${ic('rotate')}Ôn lại từ đầu</button></div></div></div>`;
  },
];
function capThe() {
  main.querySelector('.dem').textContent = `Đã lật ${tt.lat.length}/${THE.length} thẻ`;
  main.querySelectorAll('.card').forEach((c, i) => {
    c.disabled = i > 0 && !tt.lat.includes(i - 1);
    const [, t, d] = THE[i];
    c.setAttribute('aria-label', (c.disabled ? `Thẻ ${i + 1}: chưa mở, em lật thẻ trước nhé` : c.classList.contains('lat') ? `${t}. ${d}` : `${t}: bấm để lật`).replace(/<[^>]*>/g, ''));
  });
}
function ve() {
  luu();
  nav.innerHTML = TAB.map(([h, t], i) => { const x = i < 3 && xong[i](); return `<button data-b="${i}" class="${x ? 'xong' : ''}" ${i === tt.b ? 'aria-current="step"' : ''} ${i === 3 && !hetBai() ? 'disabled' : ''}>${ic(x ? 'check' : h)}<small>${t}</small></button>`; }).join('');
  main.innerHTML = VE[tt.b]();
  if (!tt.b) capThe();
}
/* vẽ lại xong thì đưa tiêu điểm về đúng nút, trên điện thoại thì cuộn cho thấy lời giải thích */
const den = s => { const n = main.querySelector(s); n?.focus({ preventScroll: true }); n?.closest('.giay')?.scrollIntoView({ block: 'nearest' }); };
const sang = b => { tt.b = b; ve(); scrollTo(0, 0); nav.querySelector('[aria-current]').focus({ preventScroll: true }); };

document.addEventListener('click', e => {
  const n = e.target.closest('button'); if (!n || n.disabled) return;
  const d = n.dataset;
  if (d.b) sang(+d.b);
  else if ('lai' in d) { if (confirm('Em muốn học lại từ đầu? Thẻ đã lật và câu đã làm ở trang này sẽ bị xóa.')) { tt = moi(); sang(0); } }
  else if (d.the) {
    n.classList.toggle('lat'); if (!tt.lat.includes(+d.the)) tt.lat.push(+d.the);
    luu(); capThe();
    if (xong[0]()) { const t = nav.children[0]; t.classList.add('xong'); t.querySelector('svg').outerHTML = ic('check'); }
  }
  else if (d.xep) { tt.tl[tt.i] = +d.xep; ve(); den('[data-tiep]'); }
  else if ('tiep' in d) { tt.i++; ve(); scrollTo(0, 0); (main.querySelector('[data-xep]') || main.querySelector('.chinh')).focus({ preventScroll: true }); }
  else if (d.chon) {
    const k = +d.chon, co = tt.chon.includes(k);
    if (!co && tt.chon.length >= CAN) { main.querySelector('.bao').textContent = `Chỉ chọn ${CAN} ô thôi! Em bỏ bớt một ô trước nhé.`; return; }
    tt.chon = co ? tt.chon.filter(x => x !== k) : [...tt.chon, k]; ve(); main.querySelector(`[data-chon="${k}"]`).focus({ preventScroll: true });
  }
  else if ('cham' in d) { tt.cham = true; ve(); den('.chinh'); }
  else if (d.lamlai === 'xep') { Object.assign(tt, { tu: tron(XEP.y.length), i: 0, tl: [] }); sang(1); }
  else if (d.lamlai === 'chon') { Object.assign(tt, { chon: [], cham: false }); sang(2); }
});
ve();
