/* Bộ "hành trình trạm" cho bài 30, 31 (spark2).
   Trang khai báo: <body data-ma data-ten>, các <section class="tram" data-icon (tên trong ICON) data-ten>, trong đó các <div class="hd" id>.
   K.tao({id: spec}) dựng hoạt động có sẵn; hoạt động tự viết gọi K.xong(hd). Cuối trang gọi K.batDau().
   Hoạt động trong một trạm hiện lần lượt; trạm xong mới mở trạm sau. Trạm cuối có <div id="ketQua"> để chấm sao.
   Làm sai thì hiện lời mách: mach (cả câu), hoặc riêng từng thẻ/dòng/cặp ở phần tử thứ ba [chữ, đáp án, mách]; câu chon dùng luôn goiY nếu không có mach.
   Câu có diem:true được tính sao (đúng ngay lần đầu mới tính đúng).
   Tiến độ lưu trong trình duyệt (TD): tải lại thì mỗi hoạt động đã xong được giải lại bằng hd.giai(v); hoạt động tự viết phải tự gán hd.giai, v là giá trị đưa vào K.xong(hd, v).
   Giáo viên: bấm đúp chuột phải vào tựa bài để mở khóa toàn bộ trang, làm lại lần nữa để khóa. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const tron = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const tao = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const lac = e => { e.classList.remove('lac'); void e.offsetWidth; e.classList.add('lac'); };

// icon nét (theo bộ lucide), 24x24
const ICON = {
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
  star: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  sunrise: '<path d="M12 2v8"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m8 6 4-4 4 4"/><path d="M16 18a4 4 0 0 0-8 0"/>',
  armchair: '<path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"/><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"/><path d="M5 18v2"/><path d="M19 18v2"/>',
  bot: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
  trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
  phone: '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
  hand: '<path d="M18 11V6a2 2 0 0 0-4 0v5"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
  scale: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
  help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
  listCheck: '<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
  pencil: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  listOrder: '<path d="M10 6h11"/><path d="M10 12h11"/><path d="M10 18h11"/><path d="M4 6h1v4"/><path d="M4 10h2"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>',
  message: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z"/>',
  timer: '<path d="M10 2h4"/><path d="M12 14l3-3"/><circle cx="12" cy="14" r="8"/>',
  house: '<path d="M3 10 12 3l9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M9 21v-7h6v7"/>',
  map: '<path d="M14.1 5.9 9 3 3 5.6v15.4l6-2.6 6 2.9 6-2.6V3.3l-6 2.6"/><path d="M9 3v15"/><path d="M15 6v15"/>',
  rotate: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  pointer: '<path d="m9 9 5 12 1.8-5.2L21 14Z"/><path d="M7.2 2.2 8 5.1"/><path d="m5.1 8-2.9-.8"/><path d="M14 4.1 12 6"/><path d="m6 12-1.9 2"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  monitor: '<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/>',
  ruler: '<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/>',
  person: '<circle cx="12" cy="5" r="2"/><path d="M12 7v7"/><path d="m8 22 4-8 4 8"/><path d="M7 10h10"/>',
  footprints: '<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"/>',
  arm: '<path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/>',
};
const ic = (ten, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICON[ten] || ''}</svg>`;

const K = { dung: 0, tong: 0 };

// tiến độ: xong {id: giá trị em chọn}, sai {id: 1} (đã sai ít nhất một lần), viec [ô vận dụng đã đánh dấu]
const KHOA = 'hanh-trinh:' + document.body.dataset.ma;
const TD = { xong: {}, sai: {}, viec: [], tram: 0, moHet: false, daGui: false };
try {
  const cu = JSON.parse(localStorage.getItem(KHOA));
  for (const k in TD) if (cu && typeof cu[k] === typeof TD[k] && cu[k] && Array.isArray(cu[k]) === Array.isArray(TD[k])) TD[k] = cu[k];
} catch { /* dữ liệu hỏng hoặc trình duyệt chặn lưu: học như lần đầu */ }
const luu = () => { try { localStorage.setItem(KHOA, JSON.stringify(TD)); } catch { /* không lưu được vẫn học bình thường */ } };
let dangKhoiPhuc = false;
// mở hai tab: tab kia vừa lưu thì tải lại tab này, không thì bản cũ ở đây ghi đè mất tiến độ
addEventListener('storage', e => { if (e.key === KHOA) location.reload(); });
// bấm Back mà trình duyệt trả lại trang giữ sẵn: tiến độ trong đó có thể đã cũ
addEventListener('pageshow', e => { if (e.persisted) location.reload(); });

const NHAN = { chon: ['help', 'Đố em'], dungSai: ['listCheck', 'Đúng hay sai'], phanLoai: ['layers', 'Xếp vào nhóm'], keoTu: ['pencil', 'Ghi nhớ'], ghep: ['link', 'Nối cặp'], thuTu: ['listOrder', 'Xếp thứ tự'], tuDanhGia: ['message', 'Em nghĩ sao'] };

function khung(hd, s) {
  const cu = [...hd.childNodes];   // phần viết sẵn trong HTML (vd. hình data-sau) để xuống cuối
  const [icon, nhan] = s.diem ? ['star', s.ic3 ? 'Câu hỏi IC3' : 'Tính sao'] : [s.icon || NHAN[s.loai][0], s.nhan || NHAN[s.loai][1]];
  hd.dataset.loai = s.loai;   // kit.css vẽ mỗi dạng một kiểu
  hd.innerHTML = `<div class="hd-dau"><span class="the${s.diem ? ' ic3' : ''}">${ic(icon)}${nhan}</span></div><p class="de">${s.de}</p>`;
  let noi = hd, noiGoiY, img;
  if (s.hinh) { img = tao('img', 'hinh-de phong'); img.src = s.hinh; img.alt = ''; }
  if (s.loai === 'chon') {   // thẻ câu hỏi (kèm hình, gợi ý) bên trái, đáp án và lời báo bên phải
    noiGoiY = tao('div', 'hd-trai'); noiGoiY.append(...hd.childNodes); if (img) noiGoiY.append(img);
    noi = tao('div', 'hd-phai'); hd.append(noiGoiY, noi);
  } else if (img) {
    noi = tao('div', 'cot-phai'); const w = tao('div', 'co-hinh'); w.append(img, noi); hd.append(w);
  }
  const than = tao('div', 'than'); noi.append(than);
  if (s.goiY) {
    const b = tao('button', 'nut-goi-y', ic('bulb') + 'Xin gợi ý'), p = tao('p', 'goi-y', s.goiY);
    p.hidden = true; b.onclick = () => { p.hidden = false; b.remove(); };
    (noiGoiY || noi).append(b, p);
  }
  const bao = tao('p', 'bao'); bao.setAttribute('role', 'status'); noi.append(bao);
  hd.append(...cu);
  return { than, bao };
}
function hoanThanh(hd, s, sai, bao) {
  if (hd.classList.contains('xong')) return;
  sai = sai || !!TD.sai[hd.id];   // đã sai trước khi tải lại trang thì vẫn tính là sai
  if (s.diem) { K.tong++; if (!sai) K.dung++; }
  bao.className = 'bao dung';
  bao.innerHTML = `<span class="khen">${sai ? 'Đúng rồi' : 'Chính xác'}</span>` + (s.giai || '');
  K.xong(hd);
}
const saiRoi = (bao, txt, mach) => { TD.sai[bao.closest('.hd').id] = 1; luu(); bao.className = 'bao sai'; bao.innerHTML = txt + (mach ? `<span class="mach">${mach}</span>` : ''); };

const LOAI = {
  chon(hd, s) {
    const { than, bao } = khung(hd, s); let sai = false;
    than.classList.add('ds-chon');
    s.cac.forEach((c, i) => {
      const b = tao('button', 'lc', `<span class="chu">${'ABCDE'[i]}</span><span>${c}</span>`);
      b.onclick = () => {
        if (i === s.dung) { b.classList.add('dung'); $$('button', than).forEach(x => x.disabled = true); hoanThanh(hd, s, sai, bao); }
        else { sai = true; b.classList.add('sai'); b.disabled = true; lac(b); saiRoi(bao, 'Chưa đúng, em thử lại nhé', s.mach || s.goiY); }
      };
      than.append(b);
    });
    return () => $$('button', than)[s.dung].click();
  },

  dungSai(hd, s) {
    const { than, bao } = khung(hd, s); let sai = false; const nhan = s.nhanNut || ['Đúng', 'Sai'], chon = [];
    const kt = tao('button', 'nut', 'Kiểm tra'); kt.disabled = true;
    s.cau.forEach(([txt], r) => {
      const dong = tao('div', 'ds-dong', `<span class="ds-cau">${txt}</span>`);
      nhan.forEach((n, k) => {
        const b = tao('button', 'o-ds o-ds' + k, n);
        b.onclick = () => {
          chon[r] = k; $$('.o-ds', dong).forEach((x, j) => x.classList.toggle('chon', j === k));
          dong.classList.remove('sai'); kt.disabled = chon.filter(x => x != null).length < s.cau.length;
        };
        dong.append(b);
      });
      than.append(dong);
    });
    than.append(kt);
    kt.onclick = () => {
      let ok = true; const mach = [];
      $$('.ds-dong', than).forEach((dong, r) => {
        if (chon[r] === s.cau[r][1]) { $$('.o-ds', dong).forEach(x => x.disabled = true); return dong.classList.add('dung'); }
        ok = false; if (s.cau[r][2]) mach.push(s.cau[r][2]); dong.classList.add('sai'); lac(dong); chon[r] = null;
        $$('.o-ds', dong).forEach(x => x.classList.remove('chon'));
      });
      if (ok) { kt.remove(); $$('.o-ds', than).forEach(x => x.disabled = true); hoanThanh(hd, s, sai, bao); }
      else { sai = true; kt.disabled = true; saiRoi(bao, 'Có dòng chưa đúng (có dấu ✗), em chọn lại dòng đó nhé', mach.join('<br>') || s.mach); }
    };
    return () => { $$('.ds-dong', than).forEach((dong, r) => $$('.o-ds', dong)[s.cau[r][1]].click()); kt.click(); };
  },

  phanLoai(hd, s) {
    const { than, bao } = khung(hd, s); let sai = false, dang = null;
    const kho = tao('div', 'kho-the'), gios = tao('div', 'cac-gio');
    than.append(tao('p', 'huong-dan', 'Bấm một thẻ, rồi bấm vào nhóm đúng'), kho, gios);
    const tha = (gio, i) => {
      const c = dang; if (!c) { lac(gio); return; }
      dang = null; c.classList.remove('chon'); gios.classList.remove('cho-tha');
      if (+c.dataset.g === i) {
        c.draggable = false; c.disabled = true; $('.gio-trong', gio).append(c); bao.textContent = '';
        if (!kho.children.length) { kho.remove(); hoanThanh(hd, s, sai, bao); }
      } else { sai = true; lac(c); lac(gio); saiRoi(bao, 'Thẻ này không thuộc nhóm đó, em thử nhóm khác nhé', c.mach || s.mach); }
    };
    s.gio.forEach((g, i) => {
      const gio = tao('div', 'gio gio' + i, `<div class="gio-dau">${g}</div><div class="gio-trong"></div>`);
      gio.tabIndex = 0; gio.setAttribute('role', 'button');
      gio.onclick = e => { if (e.target.closest('.the-pl')) return; tha(gio, i); };
      gio.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tha(gio, i); } };
      gio.ondragover = e => e.preventDefault();
      gio.ondrop = e => { e.preventDefault(); tha(gio, i); };
      gios.append(gio);
    });
    tron(s.the).forEach(([txt, g, mach]) => {
      const c = tao('button', 'the-pl', txt); c.draggable = true; c.dataset.g = g; c.mach = mach;
      const nhat = () => {
        if (bao.classList.contains('sai')) bao.textContent = '';   // lời báo dính đáy màn hình, cất đi để thấy các nhóm
        $$('.the-pl', kho).forEach(x => x.classList.remove('chon')); dang = c; c.classList.add('chon'); gios.classList.add('cho-tha'); };
      c.onclick = () => { nhat(); gios.scrollIntoView({ block: 'nearest' }); }; c.ondragstart = e => { nhat(); e.dataTransfer.setData('text/plain', ''); };
      kho.append(c);
    });
    return () => $$('.the-pl', kho).forEach(c => { c.click(); gios.children[c.dataset.g].click(); });
  },

  keoTu(hd, s) {
    const { than, bao } = khung(hd, s); let sai = false, oChon = null; const dapAn = [];
    // câu mở đầu bằng emoji là một ý riêng: xuống dòng cho dễ đọc
    const cau = tao('p', 'cau-kt', `<span class="dong">${s.cau.replace(/\. (?=\p{Extended_Pictographic})/gu, '.</span> <span class="dong">')}</span>`.replace(/\[([^\]]+)\]/g, (_, w) => (dapAn.push(w), `<button class="o-trong" data-i="${dapAn.length - 1}" aria-label="ô trống"></button>`)));
    const kho = tao('div', 'kho-tu');
    than.append(tao('p', 'huong-dan', 'Bấm từ ở dưới để điền vào ô trống, bấm ô đã điền để gỡ ra'), cau, kho);
    const o = $$('.o-trong', cau);
    const go = x => { if (x.chip) x.chip.hidden = false; x.chip = null; x.textContent = ''; x.setAttribute('aria-label', 'ô trống'); };
    const cat = () => { if (bao.classList.contains('sai')) bao.textContent = ''; };   // lời báo dính đáy màn hình, cất đi để thấy kho từ
    o.forEach(x => x.onclick = () => {
      cat();
      if (x.textContent) return go(x);
      o.forEach(y => y.classList.remove('chon')); oChon = x; x.classList.add('chon');
    });
    tron([...dapAn, ...(s.thua || [])]).forEach(w => {
      const c = tao('button', 'tu', w);
      c.onclick = e => {
        if (e.detail > 1) return;   // bấm đúp: từ bên cạnh vừa dồn vào chỗ này
        const dich = oChon && !oChon.textContent ? oChon : o.find(x => !x.textContent);
        if (!dich) return;
        cat();
        dich.classList.remove('chon'); oChon = null; dich.textContent = w; dich.removeAttribute('aria-label'); dich.chip = c; c.hidden = true;
        kiemTra();
      };
      kho.append(c);
    });
    const giai = () => dapAn.forEach(w => $$('.tu', kho).find(c => !c.hidden && c.textContent === w).click());
    function kiemTra() {
      if (o.some(x => !x.textContent)) return;
      let ok = true;
      o.forEach(x => {
        if (x.textContent === dapAn[x.dataset.i]) { x.classList.add('dung'); x.disabled = true; }
        else { ok = false; lac(x); x.classList.add('sai'); x.disabled = true; setTimeout(() => { x.classList.remove('sai'); x.disabled = false; go(x); }, 700); }
      });
      if (ok) { kho.remove(); $('.huong-dan', than).remove(); hoanThanh(hd, s, sai, bao); }
      else { sai = true; saiRoi(bao, 'Có ô chưa đúng, em chọn lại nhé', s.mach); }
    }
    return giai;
  },

  ghep(hd, s) {
    const { than, bao } = khung(hd, s); let sai = false, trai = null, so = 0;
    const cT = tao('div', 'cot'), cP = tao('div', 'cot');
    than.append(tao('p', 'huong-dan', 'Bấm một ô bên trái, rồi bấm ô bên phải khớp với nó'), tao('div', 'ghep'));
    $('.ghep', than).append(cT, cP);
    // dây nối các cặp đúng, vẽ lại khi khung đổi cỡ
    const g = $('.ghep', than), day = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), noi = [];
    day.setAttribute('class', 'day'); day.setAttribute('aria-hidden', 'true'); g.prepend(day);
    const veDay = () => {
      day.innerHTML = noi.map(([a, b, m]) => {
        const x1 = a.offsetLeft + a.offsetWidth, y1 = a.offsetTop + a.offsetHeight / 2, x2 = b.offsetLeft, y2 = b.offsetTop + b.offsetHeight / 2, x = (x1 + x2) / 2;
        return `<path class="${m}" d="M${x1} ${y1}C${x} ${y1} ${x} ${y2} ${x2} ${y2}"/>`;
      }).join('');
    };
    new ResizeObserver(veDay).observe(g);
    s.cap.forEach(([a], i) => {
      const b = tao('button', 'muc', a); b.dataset.i = i;
      b.onclick = () => { $$('.muc', cT).forEach(x => x.classList.remove('chon')); trai = b; b.classList.add('chon'); };
      cT.append(b);
    });
    const phai = [];
    tron(s.cap.map((c, i) => [c[1], i])).forEach(([p, i]) => {
      const b = tao('button', 'muc', p.includes('20-20-20') ? `<span>${p.replace('20-20-20', '<span class="lien">$&</span>')}</span>` : p);
      b.onclick = () => {
        if (!trai) { lac(b); bao.className = 'bao'; bao.textContent = 'Em chọn một ô bên trái trước nhé'; return; }
        if (+trai.dataset.i !== i) { sai = true; lac(b); saiRoi(bao, 'Chưa khớp, em thử ô khác nhé', s.cap[trai.dataset.i][2] || s.mach); return; }
        const m = 'm' + (so % 5);
        trai.classList.remove('chon'); trai.classList.add('khop', m); b.classList.add('khop', m);
        trai.disabled = b.disabled = true; noi.push([trai, b, m]); veDay(); trai = null; bao.textContent = '';
        if (++so === s.cap.length) hoanThanh(hd, s, sai, bao);
      };
      cP.append(phai[i] = b);
    });
    return () => phai.forEach((b, i) => { cT.children[i].click(); b.click(); });
  },

  thuTu(hd, s) {
    const { than, bao } = khung(hd, s); let sai = false, k = 0;
    const dung = [], ds = tao('div', 'thu-tu'); than.append(tao('p', 'huong-dan', 'Bấm lần lượt từ bước 1 đến bước cuối'), ds);
    tron(s.buoc.map((b, i) => [b, i])).forEach(([txt, i]) => {
      const b = tao('button', 'buoc', `<span class="so">?</span><span>${txt}</span>`);
      b.onclick = e => {
        if (e.detail > 1) return;   // bấm đúp: ô khác vừa dời vào chỗ này
        if (i !== k) { sai = true; lac(b); saiRoi(bao, 'Chưa đúng thứ tự, em nghĩ xem bước nào làm trước nhé', s.mach); return; }
        b.disabled = true; b.classList.add('dung'); $('.so', b).textContent = ++k; b.style.order = k; b.style.setProperty('--k', k); bao.textContent = '';
        if (k === s.buoc.length) hoanThanh(hd, s, sai, bao);
      };
      ds.append(dung[i] = b);
    });
    return () => dung.forEach(b => b.click());
  },

  tuDanhGia(hd, s) {
    const { than, bao } = khung(hd, s);
    than.classList.add('tu-dg');
    s.cac.forEach(([txt, phanHoi], i) => {
      const b = tao('button', 'lc lc-tu', txt.replace(/^(\S+) (.+)$/, '<span class="emo-to emo">$1</span> <span>$2</span>'));
      b.onclick = () => {
        $$('button', than).forEach(x => x.disabled = true); b.classList.add('chon-tu');
        bao.className = 'bao'; bao.innerHTML = phanHoi; K.xong(hd, i);
      };
      than.append(b);
    });
    return v => $$('button', than)[v]?.click();
  },
};

K.tao = specs => { for (const [id, s] of Object.entries(specs)) { const hd = $('#' + id); hd.giai = LOAI[s.loai](hd, s); } };

let trams, chips;
function capNhat(t, cuon) {
  if (TD.moHet) {
    $$('.hd', t).forEach(hd => hd.hidden = false);
    chips[trams.indexOf(t)].classList.toggle('xong', $$('.hd:not(.xong)', t).length === 0 && $$('.hd', t).length > 0);
    return;
  }
  let truoc = true, moi = null;
  for (const hd of $$('.hd', t)) {
    if (truoc && hd.hidden) moi = hd;
    hd.hidden = !truoc;
    if (!hd.classList.contains('xong')) truoc = false;
  }
  if (moi && cuon) {   // không tự cuộn: em đọc xong lời giải thích rồi tự bấm
    const b = tao('button', 'nut-cau-sau', 'Câu tiếp theo ' + ic('arrow'));
    b.onclick = () => { b.remove(); moi.scrollIntoView({ block: 'start' }); };
    moi.before(b);
  }
  const i = trams.indexOf(t);
  if (!truoc || t.dataset.xong || t.hidden) return;
  t.dataset.xong = 1; chips[i].classList.add('xong');
  const sau = trams[i + 1];
  if (!sau) return;
  const b = tao('button', 'nut nut-tiep', `Đi tiếp: Trạm ${i + 2} · ${sau.dataset.ten} ${ic('arrow')}`);
  b.onclick = () => { b.remove(); mo(i + 1); };
  t.append(b);
}
function mo(i) {
  const t = trams[i];
  if (i > TD.tram) { TD.tram = i; luu(); }
  $('.hoc-tiep')?.remove();
  t.hidden = false; chips[i].disabled = false;
  chips.forEach((c, j) => c.classList.toggle('dang', j === i));
  capNhat(t);
  t.scrollIntoView({ block: 'start' });
  ketThuc();
}
K.xong = (hd, v = 1) => {
  if (hd.classList.contains('xong')) return;
  hd.classList.add('xong');
  $$('[data-sau]', hd).forEach(e => e.hidden = false);
  $$('.nut-goi-y', hd).forEach(e => e.remove());
  if (dangKhoiPhuc) return;
  TD.xong[hd.id] = v; luu();
  $('.hoc-tiep')?.remove();
  $$('.nut-cau-sau').forEach(e => e.remove());   // em tự cuộn xuống làm luôn thì nút cũ không còn cần
  capNhat(hd.closest('.tram'), true);
  if (TD.moHet) {   // làm xong câu cuối: ô gửi sao tự cuộn tới nó, trả lại chỗ em đang đọc lời giải thích
    const y = scrollY; ketThuc();
    if ($('.sao-to')) { scrollTo({ top: y, behavior: 'instant' }); baoNho('Em đã làm hết bài, xem sao ở cuối trang nhé'); }
  }
  $('.bao', hd).scrollIntoView({ block: 'nearest' });   // lời giải thích luôn nằm trong màn hình
};

function ketThuc() {
  const kq = $('#ketQua'); if (!kq || kq.dataset.xong || trams.at(-1).hidden) return;
  if ($$('.hd:not(.xong)').length) { kq.innerHTML = '<p>Em làm hết các hoạt động trong bài thì số sao sẽ hiện ở đây nhé.</p>'; return; }
  kq.dataset.xong = 1;
  const tile = K.tong ? K.dung / K.tong : 1, sao = tile >= .85 ? 3 : tile >= .6 ? 2 : 1;
  kq.innerHTML = `<div class="sao-to" aria-label="${sao} sao">${[1, 2, 3].map(k => `<svg viewBox="0 0 24 24"${k > sao ? ' class="tat"' : ''}>${ICON.star}</svg>`).join('')}</div>
    <p class="kq-chu">Em làm đúng ngay lần đầu <strong>${K.dung}/${K.tong}</strong> câu tính sao.</p>
    <p>${['', 'Cố lên, em học lại bài rồi thử lần nữa nhé.', 'Giỏi lắm, em đã nắm được phần lớn bài học.', 'Xuất sắc, em là chuyên gia sức khỏe số.'][sao]}</p>
    <button class="nut nut-phu" onclick="hocLai()">${ic('rotate')}Học lại từ đầu</button>`;
  // đã gửi rồi thì tải lại không hiện ô gửi nữa, để bạn dùng máy sau không gửi nhầm sao của bạn trước
  if (TD.daGui) { kq.append(tao('p', '', 'Sao của lần học này đã được gửi. Muốn làm lại thì bấm “Học lại từ đầu” nhé.')); return; }
  if (vuaMoLai) kq.append(nhacMayChung());
  const f = guiSao(kq, document.body.dataset.ma, document.body.dataset.ten, sao, () => {
    if ($('[role=status]', f).textContent.startsWith('✅')) { TD.daGui = true; luu(); }   // học tự do thì không tính là đã gửi
  }, { dung: K.dung, tong: K.tong });
}

// máy dùng chung: mở lại trang thì cho biết đây là phần đã làm từ trước
let vuaMoLai = false;
function nhacMayChung() {
  const p = tao('p', 'hoc-tiep', '<span>Đây là phần đã làm trước đó trên máy này. Nếu không phải bài của em, em bấm:</span> '), b = tao('button', 'nut-lai', ic('rotate') + 'Học lại từ đầu');
  b.onclick = hocLai; p.append(b); return p;
}

function hocLai() {
  const d = tao('dialog', 'hop-hoi', `<p>Em muốn học lại từ đầu? Những phần đã làm trong bài này sẽ bị xóa.</p>
    <div><button class="nut nut-phu" value="khong">Không, học tiếp</button><button class="nut" value="co">Học lại từ đầu</button></div>`);
  $$('button', d).forEach(b => b.onclick = () => d.close(b.value));
  d.onclose = () => {
    d.remove();
    if (d.returnValue !== 'co') return;
    Object.assign(TD, { xong: {}, sai: {}, viec: [], tram: 0, moHet: false, daGui: false }); luu();
    location.reload();
  };
  document.body.append(d); d.showModal();
}

function moHet() {
  trams.forEach(t => { t.hidden = false; capNhat(t); });
  chips.forEach(c => c.disabled = false);
  $$('.nut-tiep, .nut-cau-sau').forEach(e => e.remove());
  ketThuc();
}
function baoNho(txt) {
  $('.bao-nho')?.remove();
  const e = tao('div', 'bao-nho', txt); e.setAttribute('role', 'status'); document.body.append(e); setTimeout(() => e.remove(), 2500);
}

// giải lại các hoạt động đã xong, mở lại các trạm đã tới
function khoiPhuc() {
  dangKhoiPhuc = true;
  for (const hd of $$('.hd')) if (hd.id in TD.xong) try { hd.giai(TD.xong[hd.id]); } catch (e) { console.error(hd.id, e); }
  dangKhoiPhuc = false;
  // không vượt quá trạm còn việc chưa làm, phòng khi bài được sửa sau lúc em học
  const conViec = trams.findIndex(t => $('.hd:not(.xong)', t)), toi = Math.max(0, Math.min(TD.tram | 0, conViec < 0 ? trams.length - 1 : conViec));
  trams.forEach((t, i) => { if (i <= toi) { t.hidden = false; chips[i].disabled = false; } capNhat(t); if (i < toi) $('.nut-tiep', t)?.remove(); });
  chips.forEach((c, i) => c.classList.toggle('dang', i === toi));
  $$('.van-dung input').forEach((o, i) => {
    o.checked = TD.viec.includes(i);
    o.onchange = () => { TD.viec = $$('.van-dung input').flatMap((x, j) => x.checked ? [j] : []); luu(); };
  });
  vuaMoLai = !!$('.hd.xong');
  if (TD.moHet) moHet();
  else if (vuaMoLai) {
    history.scrollRestoration = 'manual';
    ketThuc();
    if (!$('.sao-to')) ($$('.hd:not(.xong)', trams[toi])[0] || $('.nut-tiep', trams[toi])).before(nhacMayChung());
    const nhac = $('.hoc-tiep');   // đã gửi sao thì chưa có, lời nhắc đặt ở đầu trang bên dưới
    if (nhac) {
      // hình tải chậm, cán cân giãn ra làm trang đổi chiều cao: giữ đúng chỗ tới khi em tự cuộn hay bấm
      let emCham = false; for (const k of ['wheel', 'touchstart', 'pointerdown', 'keydown']) addEventListener(k, () => emCham = true, { once: true, passive: true });
      const cuon = () => { if (!emCham && nhac.isConnected) nhac.scrollIntoView({ block: 'start', behavior: 'instant' }); };
      new ResizeObserver(() => requestAnimationFrame(cuon)).observe(document.body);
    }
  }
  vuaMoLai = false;
  // trang đang mở khóa, đã gửi sao, hoặc mới chỉ làm sai: nhắc ngay đầu trang
  if (!$('.hoc-tiep') && (Object.keys(TD.xong).length || Object.keys(TD.sai).length)) $('.hero').after(nhacMayChung());
}

K.batDau = () => {
  trams = $$('.tram');
  const nav = $('#banDo');
  nav.append(tao('p', 'ban-do-ten', ic('map') + 'Lộ trình'));
  chips = trams.map((t, i) => {
    const c = tao('button', 'chip', `<span class="chip-o">${ic(t.dataset.icon)}</span><span class="chip-ten">${t.dataset.ten}</span>`);
    c.title = `Trạm ${i + 1}: ${t.dataset.ten}`;
    c.disabled = i > 0; c.onclick = () => t.scrollIntoView({ block: 'start' });
    nav.append(c);
    t.hidden = i > 0;
    t.insertAdjacentHTML('afterbegin', `<div class="tram-so">Trạm ${i + 1}/${trams.length}</div>`);
    return c;
  });
  trams.forEach(t => { const b = $('.bieu-tuong', t); if (b) b.innerHTML = ic(t.dataset.icon); });
  $$('[data-ic]').forEach(e => e.insertAdjacentHTML('afterbegin', ic(e.dataset.ic)));
  chips[0].classList.add('dang');
  $$('.hd [data-sau]').forEach(e => e.hidden = true);
  khoiPhuc();
  const lai = tao('button', 'nut-lai', ic('rotate') + 'Học lại từ đầu'); lai.onclick = hocLai; $('.hero').append(lai);
  // giáo viên: bấm đúp chuột phải vào tựa bài
  let lanTruoc = -1e9;
  $('.hero h1').addEventListener('contextmenu', e => {
    e.preventDefault();
    if (e.timeStamp - lanTruoc > 700) { lanTruoc = e.timeStamp; return; }
    lanTruoc = -1e9; TD.moHet = !TD.moHet; luu();
    if (!TD.moHet) return location.reload();   // khóa lại: dựng lại trang theo tiến độ đã lưu
    moHet(); baoNho('Đã mở khóa toàn bộ trang');
  });
  // phóng to hình
  document.addEventListener('click', e => {
    const img = e.target.closest('img.phong'); if (!img) return;
    const lop = tao('div', 'lop-phong', `<img src="${img.src}" alt=""><span>Bấm để đóng</span>`);
    lop.onclick = () => lop.remove(); document.body.append(lop);
  });
};
