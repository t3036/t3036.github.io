/* Khiên Số — khung chung cho Level 1 bài 21–23 (Chủ đề: An toàn bảo mật).
   Trang bài học có <main id="ks"></main>, rồi gọi KhienSo({ ma, tram:[...], cuoi?:[...], huyHieu }).
   Trạm: { ten, icon, mau, gioiThieu, ghiNho, hd:[hoạt động] }.
     ghiNho là chuỗi HTML: hiện hộp Ghi nhớ khi xong trạm.
     ghiNho là { cau, thua }: thành hoạt động "Ghi nhớ" kéo từ ở cuối trạm (bắt buộc làm mới mở trạm sau).
   Hoạt động { loai, ten, yeuCau?, nhan?, lop?, ... }:
     the      the:[[icon, tiêu đề, nội dung]]                     xong khi mở hết thẻ
     docHieu  the:[{ ic, ten, noi, hoi?, a?, d?, goiY? }]          đọc từng thẻ một; thẻ có câu hỏi phải trả lời đúng mới sang thẻ sau
     doan     the:[{ ic, hoi, a, d, goiY?, ten, noi }]             đố trước — đoán đúng mới mở thông tin
     hinh     canh: html có [data-diem="k"], diem:[{ ic, nhan, hoi?, a?, d?, goiY?, ten, noi }]   bấm hết các điểm trên hình
     keoTu    cau:['chữ [[từ cần điền]] chữ'], thua?:[từ nhiễu], giai?:[giải thích từng câu]
     chon     cau:[câu hỏi]                                       xong khi trả lời đúng hết (được làm lại)
     phanLoai nhom:[tên giỏ], muc:[[chữ, số giỏ, lí do?]]          xong khi xếp hết thẻ
     sapXep   buoc:[[chữ trên thẻ, chi tiết]]                     bấm đúng thứ tự
     soi      html (chỗ cần tìm có data-co="giải thích"), xoa?, dem?, ketQua?
     chinh    dong:[[icon, tên, ghi chú, [lựa chọn 0, 1], số lựa chọn đúng, giải thích]]
     moPhong  canh: html, buoc:[{ goi, dich: selector, lam(canh, t), ghi }], chiDan?: nhấp nháy chỗ cần bấm
     tuyChinh ve(el, xong)
   Câu hỏi: { hoi, a:[...], d:[chỉ số đúng], giai, goiY, sao? } | { loai:'ds', hoi, cau:[[chữ, true/false]] } | { loai:'ghep', hoi, cap:[[trái, phải]] }
     sao: true — câu tính sao: lần trả lời đầu tiên được ghi lại; không có cuoi thì trạm cuối là "Tổng kết" tính sao từ các câu này.
   Hoạt động mở khóa lần lượt; tiến độ, kết quả câu tính sao và số sao tốt nhất lưu ở localStorage. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const tron = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
const lac = el => { el.classList.remove('ks-lac'); void el.offsetWidth; el.classList.add('ks-lac'); };
const nut = (lop, html) => { const b = document.createElement('button'); b.type = 'button'; b.className = lop; b.innerHTML = html; return b; };
const MAU = ['#0284c7', '#ea580c', '#9333ea', '#16a34a', '#e11d48', '#ca8a04', '#0d9488', '#4f46e5'];

let ac, tatTieng = false;
function am(loai) {
  if (tatTieng) return;
  const not = { dung: [660, 880], sai: [220, 165], mo: [523, 659, 784, 1047], lat: [740], xong: [523, 659, 784, 1047, 1319] }[loai];
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    not.forEach((f, i) => {
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .09;
      o.type = loai === 'sai' ? 'square' : 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(.0001, t);
      g.gain.exponentialRampToValueAtTime(loai === 'sai' ? .05 : .14, t + .015);
      g.gain.exponentialRampToValueAtTime(.0001, t + .22);
      o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + .24);
    });
  } catch (e) {}
}
function phao(el) {
  const r = el ? el.getBoundingClientRect() : { left: innerWidth / 2 - 60, top: innerHeight / 3, width: 120 };
  const hinh = ['🎉', '⭐', '✨', '🎊', '💙', '🧡'];
  for (let i = 0; i < 22; i++) {
    const s = document.createElement('span'); s.className = 'ks-phao'; s.textContent = hinh[i % hinh.length];
    s.style.left = r.left + Math.random() * r.width + 'px'; s.style.top = Math.max(10, r.top + 10) + 'px';
    s.style.setProperty('--x', (Math.random() * 2 - 1) * 180 + 'px'); s.style.setProperty('--y', -(Math.random() * 180 + 60) + 'px');
    document.body.append(s); setTimeout(() => s.remove(), 1300);
  }
}
function bao(chu) {
  $('.ks-bao')?.remove();
  const t = document.createElement('div'); t.className = 'ks-bao'; t.setAttribute('role', 'status'); t.innerHTML = chu;
  document.body.append(t); setTimeout(() => t.remove(), 3400);
}

/* ---------- câu hỏi: mỗi loại trả về { cham(): true/false/chuỗi nhắc, khoa(): hiện đáp án đúng } ---------- */
const CAU = {
  chon(tl, c) {
    const bs = tron(c.a.map((t, i) => [t, i])).map(([t, i]) => { const b = nut('ks-lc-o', t); b.i = i; b.setAttribute('aria-pressed', 'false'); return b; });
    const bat = b => b.getAttribute('aria-pressed') === 'true', dung = b => c.d.includes(b.i);
    tl.className = 'ks-lc'; tl.append(...bs);
    bs.forEach(b => b.onclick = () => {
      bs.forEach(x => { x.classList.remove('sai'); if (c.d.length === 1) x.setAttribute('aria-pressed', x === b); });
      if (c.d.length > 1) b.setAttribute('aria-pressed', !bat(b));
    });
    return {
      cham() {
        const n = bs.filter(bat).length;
        if (n !== c.d.length) return c.d.length > 1 ? `Em cần chọn đúng <b>${c.d.length}</b> đáp án (đang chọn ${n}).` : 'Em hãy chọn một đáp án nhé!';
        bs.forEach(b => b.classList.toggle('sai', bat(b) && !dung(b)));
        return bs.every(b => bat(b) === dung(b));
      },
      khoa() { bs.forEach(b => { b.disabled = true; b.classList.toggle('dung', dung(b)); }); }
    };
  },
  ds(tl, c) {
    tl.className = 'ks-ds';
    const hang = c.cau.map(([t, v]) => {
      const h = document.createElement('div'); h.className = 'ks-ds-h'; h.innerHTML = `<span>${t}</span>`;
      const nhom = document.createElement('span'); nhom.className = 'ks-ds-n';
      h.bs = [nut('', '✔ Đúng'), nut('', '✘ Sai')]; h.v = v;
      h.bs.forEach((b, k) => {
        b.setAttribute('aria-pressed', 'false');
        b.onclick = () => { h.chon = k === 0; h.bs.forEach((x, j) => x.setAttribute('aria-pressed', j === k)); hang.forEach(x => x.classList.remove('sai')); };
      });
      nhom.append(...h.bs); h.append(nhom); tl.append(h); return h;
    });
    return {
      cham() {
        if (hang.some(h => h.chon === undefined)) return 'Em chọn <b>Đúng</b> hoặc <b>Sai</b> cho tất cả các dòng nhé!';
        hang.forEach(h => h.classList.toggle('sai', h.chon !== h.v));
        return hang.every(h => h.chon === h.v);
      },
      khoa() { hang.forEach(h => { h.bs.forEach(b => b.disabled = true); h.bs[h.v ? 0 : 1].classList.add('dung'); }); }
    };
  },
  ghep(tl, c) {
    tl.className = 'ks-gh';
    const cot = () => { const d = document.createElement('div'); d.className = 'ks-gh-c'; tl.append(d); return d; };
    const cT = cot(), cP = cot();
    const T = c.cap.map(([t], i) => { const b = nut('ks-gh-o', t); b.i = i; cT.append(b); return b; });
    const P = tron(c.cap.map(([, p], i) => [p, i])).map(([p, i]) => { const b = nut('ks-gh-o', p); b.i = i; cP.append(b); return b; });
    const noi = new Map(); let chon = null;
    const to = (b, k) => { b.dataset.so = k < 0 ? '' : k + 1; b.style.setProperty('--g', k < 0 ? '' : MAU[k % MAU.length]); b.classList.toggle('noi', k >= 0); };
    const ve = () => {
      T.forEach((b, k) => { b.classList.toggle('chon', b === chon); to(b, noi.has(b) ? k : -1); });
      P.forEach(b => { const t = [...noi].find(([, p]) => p === b); to(b, t ? T.indexOf(t[0]) : -1); });
    };
    const xoaSai = () => T.forEach(b => b.classList.remove('sai'));
    T.forEach(b => b.onclick = () => { noi.delete(b); chon = chon === b ? null : b; xoaSai(); ve(); });
    P.forEach(b => b.onclick = () => {
      if (!chon) return bao('👈 Em bấm một ô ở <b>cột trái</b> trước, rồi bấm ô phù hợp ở cột phải.');
      for (const [t, p] of noi) if (p === b) noi.delete(t);
      noi.set(chon, b); chon = null; xoaSai(); ve();
    });
    return {
      cham() {
        if (noi.size < T.length) return 'Em hãy nối đủ tất cả các cặp nhé!';
        T.forEach(b => b.classList.toggle('sai', noi.get(b).i !== b.i));
        return T.every(b => noi.get(b).i === b.i);
      },
      khoa() { T.forEach(b => noi.set(b, P.find(p => p.i === b.i))); chon = null; ve(); [...T, ...P].forEach(b => b.disabled = true); }
    };
  }
};

// thi = true: mỗi câu chỉ chấm một lần (thử thách); false: sai thì sửa lại đến khi đúng.
// lan1(k, dung): gọi sau lần chấm đầu tiên của câu thứ k (để ghi kết quả câu tính sao)
function cauHoi(el, ds, thi, ketThuc, lan1) {
  let k = 0, dung = 0;
  const hien = () => {
    const c = ds[k];
    el.innerHTML = (ds.length > 1 ? `<p class="ks-dem">Câu ${k + 1}/${ds.length}</p>` : '')
      + (c.sao && !thi ? '<p class="ks-sao-tag">⭐ Câu tính sao: lần trả lời <u>đầu tiên</u> của em được tính vào kết quả cuối bài</p>' : '')
      + `<div class="ks-hoi">${c.hoi}${c.d?.length > 1 ? ` <em class="ks-chonn">(Chọn ${c.d.length})</em>` : ''}</div>`
      + (c.loai === 'ghep' ? '<p class="ks-mach">👉 Bấm một ô bên trái, rồi bấm ô phù hợp bên phải. Hai ô cùng màu, cùng số là một cặp.</p>' : '');
    const tl = document.createElement('div'), kt = nut('ks-nut', '✔ Kiểm tra'), pk = document.createElement('div');
    pk.className = 'ks-pk'; pk.setAttribute('aria-live', 'polite');
    el.append(tl, kt, pk);
    const w = CAU[c.loai || 'chon'](tl, c);
    let lan = 0;
    kt.onclick = () => {
      const r = w.cham();
      if (typeof r === 'string') return bao('☝️ ' + r);
      if (++lan === 1) lan1?.(k, r);
      const giai = c.giai ? `<p class="ks-giai">💡 ${c.giai}</p>` : '';
      if (!r && !thi) {
        am('sai'); lac(tl);
        pk.innerHTML = `<p class="ks-no">🤔 Chưa đúng rồi — chỗ sai được tô đỏ. ${c.goiY ? '💡 ' + c.goiY : 'Em đọc lại và thử lần nữa nhé!'}</p>`;
        return;
      }
      if (r && lan === 1) dung++;
      am(r ? 'dung' : 'sai'); w.khoa(); kt.remove();
      pk.innerHTML = (r ? `<p class="ks-ok">🎉 ${lan === 1 ? 'Chính xác!' : 'Đúng rồi!'}</p>` : '<p class="ks-no">😅 Chưa đúng. Đáp án đúng được tô <b>xanh lá</b>.</p>') + giai;
      if (!thi && k + 1 === ds.length) return ketThuc(dung, ds.length);
      const b = nut('ks-nut ks-nut2', k + 1 < ds.length ? 'Câu tiếp theo ➜' : '🏁 Xem kết quả');
      b.onclick = () => { k++; k < ds.length ? hien() : ketThuc(dung, ds.length); if (el.getBoundingClientRect().top < 60) el.scrollIntoView({ behavior: 'smooth' }); };
      pk.after(b); b.focus({ preventScroll: true });
    };
  };
  hien();
}

// câu đố nhỏ: chọn đúng mới mở nội dung (m.ten, m.noi); sai hoặc bấm "Xin gợi ý" thì hiện m.goiY.
// Không có m.hoi thì mở nội dung ngay. daBiet: vẽ sẵn trạng thái đã giải (khi mở lại bài).
function doVui(hop, m, moRa, daBiet) {
  hop.innerHTML = (m.hoi ? `<p class="ks-dv-hoi">${m.hoi}</p><div class="ks-dv-a"></div>` : '')
    + (m.hoi && m.goiY && !daBiet ? `<button type="button" class="ks-dv-hg">💡 Xin gợi ý</button><p class="ks-dv-gy" hidden>💡 ${m.goiY}</p>` : '')
    + `<div class="ks-dv-mo" hidden>${m.ten ? `<h4>${m.ten}</h4>` : ''}${m.noi ? `<p>${m.noi}</p>` : ''}</div>`;
  const mo = () => { $('.ks-dv-mo', hop).hidden = false; moRa(); };
  if (!m.hoi) { if (!daBiet) am('lat'); return mo(); }
  const a = $('.ks-dv-a', hop);
  if (daBiet) { const b = nut('ks-dv-o dung', m.a[m.d]); b.disabled = true; a.append(b); return mo(); }
  const goiY = () => { $('.ks-dv-hg', hop)?.remove(); const g = $('.ks-dv-gy', hop); if (g) g.hidden = false; return !!g; };
  $('.ks-dv-hg', hop)?.addEventListener('click', goiY);
  const bs = tron(m.a.map((t, i) => [t, i])).map(([t, i]) => {
    const b = nut('ks-dv-o', t);
    b.onclick = () => {
      if (i !== m.d) { am('sai'); lac(b); b.classList.add('sai'); b.disabled = true; if (!goiY()) bao('🤔 Chưa đúng rồi. Em thử đáp án khác nhé!'); return; }
      bs.forEach(x => x !== b && x.remove()); b.classList.add('dung'); b.disabled = true;
      $('.ks-dv-hg', hop)?.remove(); $('.ks-dv-gy', hop)?.remove(); am('dung'); mo();
    };
    return b;
  });
  a.append(...bs);
}

/* ---------- các loại hoạt động: ve(vùng, dữ liệu, xong, luuSao) — có thể trả về { daXong() } để vẽ trạng thái đã xong ---------- */
const VE = {
  the(el, hd, xong) {
    const luoi = document.createElement('div'), dem = document.createElement('p'), da = new Set();
    luoi.className = 'ks-the'; dem.className = 'ks-dem';
    const cn = () => {
      dem.innerHTML = da.size < hd.the.length ? `👆 Bấm vào từng thẻ để mở — đã mở <b>${da.size}/${hd.the.length}</b>` : '✅ Em đã mở hết các thẻ!';
      if (da.size === hd.the.length) xong();
    };
    hd.the.forEach(([ic, ten, noi]) => {
      const b = nut('ks-lat', `<span class="ks-lat-ic">${ic}</span><span class="ks-lat-ten">${ten}</span><span class="ks-lat-noi">${noi}</span>`);
      b.setAttribute('aria-expanded', 'false');
      b.onclick = () => { const mo = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', mo); if (mo) { am('lat'); da.add(b); } cn(); };
      luoi.append(b);
    });
    el.append(luoi, dem); cn();
  },
  docHieu(el, hd, xong) {
    const n = hd.the.length, hieu = new Set();
    let k = 0, xa = 0, het = false;   // xa: thẻ xa nhất em đã mở tới
    el.innerHTML = '<div class="ks-dh"><div class="ks-dh-cham"></div><div class="ks-dh-the" aria-live="polite"></div></div>';
    const cham = $('.ks-dh-cham', el), the = $('.ks-dh-the', el);
    const veCham = () => {
      cham.innerHTML = '';
      hd.the.forEach((m, i) => {
        const b = nut(i === k ? 'dang' : hieu.has(i) ? 'da' : '', m.ic); b.title = m.ten; b.disabled = i > xa;
        b.onclick = () => { k = i; hien(); }; cham.append(b);
      });
    };
    const hien = () => {
      const m = hd.the[k];
      the.innerHTML = `<p class="ks-dh-so">Thẻ ${k + 1}/${n}</p><h4>${m.ic} ${m.ten}</h4><div class="ks-dh-noi">${m.noi}</div>`;
      const tiep = nut('ks-nut ks-nut2 ks-dh-tiep', k + 1 < n ? 'Tiếp theo ➜' : '✅ Em đã hiểu hết');
      tiep.onclick = () => {
        if (k + 1 < n) { k++; xa = Math.max(xa, k); return hien(); }
        het = true; tiep.remove(); the.insertAdjacentHTML('beforeend', '<p class="ks-ok">🎉 Giỏi lắm! Muốn xem lại thẻ nào, em bấm biểu tượng của thẻ đó ở phía trên.</p>'); xong();
      };
      const moTiep = () => { hieu.add(k); veCham(); if (!(het && k + 1 === n)) the.append(tiep); };
      if (!m.hoi || hieu.has(k)) return moTiep();
      veCham();
      the.insertAdjacentHTML('beforeend', `<div class="ks-dh-hoi"><p>✍️ ${m.hoi}</p><div class="ks-dv-a"></div><p class="ks-dv-gy" hidden>💡 ${m.goiY || 'Em đọc lại thẻ ở trên nhé!'}</p></div>`);
      const a = $('.ks-dv-a', the);
      tron(m.a.map((t, i) => [t, i])).forEach(([t, i]) => {
        const b = nut('ks-dv-o', t);
        b.onclick = () => {
          if (i !== m.d) { am('sai'); lac(b); b.classList.add('sai'); b.disabled = true; $('.ks-dv-gy', the).hidden = false; return; }
          am('dung'); $$('.ks-dv-o', a).forEach(x => x !== b && x.remove()); b.classList.add('dung'); b.disabled = true; $('.ks-dv-gy', the).hidden = true; moTiep();
        };
        a.append(b);
      });
    };
    hien();
    return { daXong: () => { het = true; xa = n - 1; hd.the.forEach((_, i) => hieu.add(i)); hien(); } };
  },
  doan(el, hd, xong) {
    const luoi = document.createElement('div'), dem = document.createElement('p'), n = hd.the.length;
    luoi.className = 'ks-doan'; dem.className = 'ks-dem';
    let da = 0;
    const cn = () => { dem.innerHTML = da < n ? `🧠 Đoán đúng để mở thông tin — đã mở <b>${da}/${n}</b>` : '✅ Em đã giải hết các câu đố!'; if (da === n) xong(); };
    const ve = daBiet => {
      luoi.innerHTML = ''; da = 0;
      hd.the.forEach(m => {
        const c = document.createElement('div'); c.className = 'ks-dv'; c.innerHTML = `<span class="ks-dv-ic">${m.ic}</span><div></div>`; luoi.append(c);
        doVui(c.lastChild, m, () => { c.classList.add('xong'); da++; cn(); }, daBiet);
      });
      cn();
    };
    el.append(luoi, dem); ve(false);
    return { daXong: () => ve(true) };
  },
  hinh(el, hd, xong) {
    el.innerHTML = `<div class="ks-hinh"><div class="ks-hinh-canh">${hd.canh}</div><div class="ks-hinh-tt" aria-live="polite"><p class="ks-hinh-goi">👆 Bấm vào từng dấu <span class="ks-dau-mau">?</span> trên hình để khám phá. Có chỗ phải <b>giải đố</b> mới mở được thông tin!</p></div></div><p class="ks-dem"></p>`;
    const tt = $('.ks-hinh-tt', el), dem = $('.ks-dem', el), diem = $$('[data-diem]', el), da = new Set(), n = hd.diem.length;
    const cn = () => { dem.innerHTML = da.size < n ? `🔎 Đã khám phá <b>${da.size}/${n}</b> chỗ` : '✅ Em đã khám phá hết!'; if (da.size === n) xong(); };
    const danhDau = (d, k) => { da.add(k); d.classList.add('da'); $('.ks-dau', d).textContent = '✓'; };
    diem.forEach(d => {
      const k = +d.dataset.diem, m = hd.diem[k];
      d.insertAdjacentHTML('beforeend', '<span class="ks-dau" aria-hidden="true">?</span>');
      d.setAttribute('role', 'button'); d.tabIndex = 0; d.setAttribute('aria-label', m.nhan || m.ten);
      const xem = () => {
        diem.forEach(x => x.classList.toggle('dang', x === d));
        tt.innerHTML = `<h4 class="ks-hinh-ten">${m.ic || '🔎'} ${m.nhan || m.ten}</h4><div></div><button type="button" class="ks-hinh-ve">⬆ Quay lại hình</button>`;
        $('.ks-hinh-ve', tt).onclick = () => $('.ks-hinh-canh', el).scrollIntoView({ behavior: 'smooth', block: 'start' });
        doVui($('div', tt), m, () => { if (!da.has(k)) { danhDau(d, k); cn(); } }, da.has(k));
        if (innerWidth < 820) tt.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      };
      d.onclick = e => { e.preventDefault(); xem(); };
      d.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); xem(); } };
    });
    cn();
    return { daXong: () => { diem.forEach(d => danhDau(d, +d.dataset.diem)); cn(); } };
  },
  keoTu(el, hd, xong) {
    const dap = [];
    const cau = hd.cau.map((c, i) => `<li>${c.replace(/\[\[(.+?)\]\]/g, (_, w) => { dap.push(w); return `<button type="button" class="ks-o" data-k="${dap.length - 1}" style="min-width:${Math.min(12, Math.max(3.5, w.length * .62)).toFixed(1)}em">❔</button>`; })}${hd.giai?.[i] ? `<span class="ks-kt-giai" hidden>💡 ${hd.giai[i]}</span>` : ''}</li>`).join('');
    el.innerHTML = `<p class="ks-mach ks-kt-hd">👉 Bấm chọn một từ, rồi bấm vào chỗ trống <b>❔</b> phù hợp (hoặc kéo thả từ vào chỗ trống).</p><div class="ks-kho ks-kt-kho"></div><ol class="ks-kt">${cau}</ol><div class="ks-pk" aria-live="polite"></div>`;
    const kho = $('.ks-kt-kho', el), pk = $('.ks-pk', el), o = $$('.ks-o', el);
    let chip = null, trong = null, con = dap.length;
    const bo = () => { chip?.classList.remove('chon'); trong?.classList.remove('chon'); chip = trong = null; };
    const dien = b => {
      b.textContent = dap[+b.dataset.k]; b.classList.add('dung'); b.disabled = true;
      const li = b.closest('li'); if (!$('.ks-o:not(.dung)', li)) $('.ks-kt-giai', li)?.removeAttribute('hidden');
    };
    const het = () => { kho.remove(); $('.ks-kt-hd', el)?.remove(); };
    const thu = (c, b) => {
      const w = dap[+b.dataset.k];
      bo();
      if (c.textContent.trim().toLowerCase() !== w.toLowerCase()) {
        am('sai'); lac(b); b.sai = (b.sai || 0) + 1;
        pk.innerHTML = `<p class="ks-no">❌ “${c.textContent}” chưa hợp với chỗ trống này. ${b.sai > 1 ? `💡 Gợi ý: từ cần điền bắt đầu bằng “<b>${w[0]}</b>…” và có <b>${w.split(/\s+/).length}</b> tiếng.` : 'Em đọc cả câu rồi thử từ khác nhé!'}</p>`;
        return;
      }
      am('dung'); dien(b); c.remove(); pk.innerHTML = '';
      if (!--con) { het(); pk.innerHTML = `<p class="ks-ok">🎉 ${hd.xongChu || 'Em đã điền đúng hết!'}</p>`; xong(); }
    };
    tron([...dap, ...(hd.thua || [])]).forEach(w => {
      const c = nut('ks-chip', w); c.draggable = true;
      c.onclick = () => { if (trong) return thu(c, trong); const lai = chip === c; bo(); if (!lai) { chip = c; c.classList.add('chon'); } };
      c.ondragstart = e => { e.dataTransfer.setData('text/plain', ''); bo(); chip = c; c.classList.add('chon'); };
      kho.append(c);
    });
    o.forEach(b => {
      b.onclick = () => { if (chip) return thu(chip, b); const lai = trong === b; bo(); if (!lai) { trong = b; b.classList.add('chon'); } };
      b.ondragover = e => e.preventDefault();
      b.ondrop = e => { e.preventDefault(); if (chip) thu(chip, b); };
    });
    return { daXong: () => { o.forEach(b => !b.disabled && dien(b)); het(); } };
  },
  chon(el, hd, xong, luuSao) { cauHoi(el, hd.cau, false, xong, (k, r) => hd.cau[k].sao && luuSao(k, r)); },
  phanLoai(el, hd, xong) {
    el.innerHTML = `<div class="ks-kho"></div><div class="ks-gio">${hd.nhom.map((n, i) => `<div class="ks-gio-o" data-n="${i}" role="button" tabindex="0"><h4>${n}</h4><div class="ks-gio-ds"></div></div>`).join('')}</div><div class="ks-pk" aria-live="polite"></div>`;
    const kho = $('.ks-kho', el), pk = $('.ks-pk', el); let chon = null;
    const danh = b => { chon?.classList.remove('chon'); chon = b; b?.classList.add('chon'); };
    tron(hd.muc).forEach(([t, n, ly]) => {
      const b = nut('ks-chip', t); b.n = n; b.ly = ly; b.draggable = true;
      b.onclick = () => danh(chon === b ? null : b);
      b.ondragstart = e => { e.dataTransfer.setData('text/plain', ''); danh(b); };
      kho.append(b);
    });
    $$('.ks-gio-o', el).forEach(o => {
      const tha = () => {
        if (!chon) return bao('👆 Em bấm chọn một thẻ trước, rồi bấm vào giỏ phù hợp.');
        const b = chon;
        // sai lần 2 trở đi với cùng một thẻ: hiện lí do để em học, không chỉ đoán loại trừ
        if (+o.dataset.n !== b.n) { am('sai'); danh(null); lac(b); b.sai = (b.sai || 0) + 1; pk.innerHTML = `<p class="ks-no">❌ “${b.textContent}” không thuộc giỏ này. ${b.sai > 1 && b.ly ? '💡 ' + b.ly : 'Em đọc kĩ rồi thử giỏ khác nhé!'}</p>`; return; }
        danh(null); b.disabled = true; b.draggable = false; $('.ks-gio-ds', o).append(b); am('dung');
        pk.innerHTML = `<p class="ks-ok">✅ Chính xác!${b.ly ? ' ' + b.ly : ''}</p>`;
        if (!kho.children.length) { kho.remove(); xong(); }
      };
      o.onclick = tha;
      o.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tha(); } };
      o.ondragover = e => e.preventDefault();
      o.ondrop = e => { e.preventDefault(); tha(); };
    });
  },
  sapXep(el, hd, xong) {
    el.innerHTML = '<ol class="ks-thutu"></ol><div class="ks-kho"></div><div class="ks-pk" aria-live="polite"></div>';
    const ol = $('ol', el), kho = $('.ks-kho', el), pk = $('.ks-pk', el); let k = 0;
    tron(hd.buoc.map((b, i) => [b, i])).forEach(([[the, ct], i]) => {
      const b = nut('ks-chip', the);
      b.onclick = () => {
        if (i !== k) { am('sai'); lac(b); pk.innerHTML = `<p class="ks-no">❌ Đây chưa phải bước ${k + 1}. Em nghĩ xem việc gì cần làm trước nhé!</p>`; return; }
        k++; am('dung'); b.remove(); pk.innerHTML = '';
        ol.insertAdjacentHTML('beforeend', `<li><div><b>${the}</b>${ct ? `<span>${ct}</span>` : ''}</div></li>`);
        if (k === hd.buoc.length) { kho.remove(); xong(); }
      };
      kho.append(b);
    });
  },
  soi(el, hd, xong) {
    el.innerHTML = `<div class="ks-canh${hd.xoa ? ' ks-xoa' : ''}">${hd.html}</div><p class="ks-dem"></p><ol class="ks-tim"></ol>`;
    const canh = $('.ks-canh', el), co = $$('[data-co]', canh), dem = $('.ks-dem', el), ds = $('.ks-tim', el);
    let n = 0;
    const cn = () => dem.innerHTML = `${hd.dem || '🔍 Đã tìm thấy'}: <b>${n}/${co.length}</b>`;
    canh.onclick = e => {
      const c = e.target.closest('[data-co]');
      // chỉ báo "bình thường" khi bấm trúng chữ, bấm vào khoảng trống thì bỏ qua
      const trungChu = [...e.target.childNodes].some(x => x.nodeType === 3 && x.textContent.trim());
      if (!c) { if (e.target !== canh && trungChu) { am('sai'); bao(hd.khongPhai || '🙂 Chỗ này bình thường. Em tìm chỗ khác nhé!'); } return; }
      if (c.classList.contains('thay')) return;
      c.classList.add('thay'); n++; am('dung'); cn();
      ds.insertAdjacentHTML('beforeend', `<li>${c.dataset.co}</li>`);
      if (n === co.length) { if (hd.ketQua) ds.insertAdjacentHTML('afterend', `<div class="ks-kq-soi">${hd.ketQua}</div>`); xong(); }
    };
    co.forEach(c => { c.tabIndex = 0; c.onkeydown = e => { if (e.key === 'Enter') c.click(); }; });
    cn();
  },
  chinh(el, hd, xong) {
    el.innerHTML = `<div class="ks-cd"><div class="ks-cd-dau">${hd.dau || '🛡️ Mức an toàn'}: <b class="ks-cd-so">0%</b><div class="ks-cd-thanh"><i></i></div></div></div><div class="ks-pk" aria-live="polite"></div>`;
    const khung = $('.ks-cd', el), pk = $('.ks-pk', el);
    const cn = () => {
      const p = Math.round(dong.filter(r => r.ok).length / dong.length * 100), i = $('.ks-cd-thanh i', el);
      $('.ks-cd-so', el).textContent = p + '%'; i.style.width = p + '%'; i.style.background = `hsl(${p * 1.2},75%,42%)`;
      if (p === 100) xong();
    };
    const dong = hd.dong.map(([ic, ten, ghi, chon, d, ly]) => {
      const r = document.createElement('div'); r.className = 'ks-cd-d';
      r.innerHTML = `<span class="ks-cd-ic">${ic}</span><span class="ks-cd-chu"><b>${ten}</b><small>${ghi}</small></span><span class="ks-cd-ch"></span>`;
      const bs = chon.map(t => nut('', t));
      const dat = (k, bam) => {
        bs.forEach((b, j) => b.setAttribute('aria-pressed', j === k));
        r.ok = k === d; r.classList.toggle('ok', r.ok);
        if (!bam) return;
        am(r.ok ? 'dung' : 'sai');
        pk.innerHTML = r.ok ? `<p class="ks-ok">✅ ${ly}</p>` : `<p class="ks-no">⚠️ “${chon[k]}” chưa an toàn đâu!</p>`;
        cn();
      };
      bs.forEach((b, k) => b.onclick = () => dat(k, true));
      $('.ks-cd-ch', r).append(...tron(bs));   // đổi chỗ ngẫu nhiên để em không đoán theo vị trí
      dat(1 - d, false); khung.append(r); return r;
    });
    cn();
  },
  moPhong(el, hd, xong) {
    el.innerHTML = `<p class="ks-mp-goi"></p><div class="ks-mp-canh">${hd.canh}</div><div class="ks-pk" aria-live="polite"></div>`;
    const goi = $('.ks-mp-goi', el), canh = $('.ks-mp-canh', el), pk = $('.ks-pk', el);
    let k = 0, sai = 0;
    const nhay = on => { $$('.ks-dich', canh).forEach(x => x.classList.remove('ks-dich')); if (on) $(hd.buoc[k].dich, canh)?.classList.add('ks-dich'); };
    const hien = () => { sai = 0; goi.innerHTML = `<span class="ks-mp-so">Bước ${k + 1}/${hd.buoc.length}</span> ${hd.buoc[k].goi}`; nhay(hd.chiDan); };
    canh.addEventListener('click', e => {
      if (k >= hd.buoc.length) return;
      const b = hd.buoc[k], t = e.target.closest(b.dich);
      if (!t || !canh.contains(t)) {
        if (!e.target.closest('button,[data-bam]')) return;
        am('sai');
        if (++sai >= 2) { nhay(true); bao('💡 Gợi ý: bấm vào chỗ đang <b>nhấp nháy</b> nhé!'); }
        else bao('🙂 Chưa đúng chỗ. Em đọc lại hướng dẫn rồi thử lại nhé!');
        return;
      }
      b.lam?.(canh, t); am('dung');
      if (b.ghi) pk.innerHTML = `<p class="ks-giai">💡 ${b.ghi}</p>`;
      if (++k < hd.buoc.length) return hien();
      nhay(false); goi.innerHTML = '🎉 ' + (hd.xongChu || 'Em đã hoàn thành phần thực hành!'); xong();
    });
    hien();
  },
  tuyChinh(el, hd, xong) { hd.ve(el, xong); }
};
const NHAN = { docHieu: '📘 Tìm hiểu', the: '📖 Khám phá', doan: '🧠 Đố vui khám phá', hinh: '🔎 Khám phá hình', keoTu: '🧩 Kéo từ suy đoán', chon: '❓ Vận dụng', phanLoai: '🧺 Phân loại', sapXep: '🔢 Sắp xếp', soi: '🔍 Điều tra', chinh: '⚙️ Thiết lập', moPhong: '🖱️ Thực hành', tuyChinh: '🎮 Trải nghiệm' };
const tinhSao = (d, t) => d / t >= .8 ? 3 : d / t >= .6 ? 2 : 1;

window.KhienSo = Object.assign(B => {
  const khoa = 'khienso-' + B.ma;
  let st = {};
  try { st = JSON.parse(localStorage.getItem(khoa)) || {}; } catch (e) {}
  const ghi = () => { try { localStorage.setItem(khoa, JSON.stringify(st)); } catch (e) {} };
  st.xong = st.xong || 0;
  const coThi = !!B.cuoi?.length, tenCuoi = coThi ? 'Thử thách cuối' : 'Tổng kết';
  const main = $('#ks'), ds = [], fx = [], tramDau = [], tramCuoi = [];

  const ban = document.createElement('nav'); ban.className = 'ks-ban'; ban.setAttribute('aria-label', 'Các trạm của bài học');
  ban.innerHTML = `<div class="ks-ban-tram">${B.tram.map((t, i) => `<a href="#tram-${i + 1}" style="--m:${t.mau}" title="Trạm ${i + 1}: ${t.ten}"><span>${t.icon}</span><small>${t.ten}</small></a>`).join('')}<a href="#tram-cuoi" style="--m:#b7791f" title="${tenCuoi}"><span>🏆</span><small>${tenCuoi}</small></a></div>`
    + '<div class="ks-ban-tien" title="Tiến độ"><i></i></div><span class="ks-ban-so"></span><button type="button" class="ks-tieng" title="Bật/tắt âm thanh">🔊</button>';
  main.before(ban);
  $('.ks-tieng', ban).onclick = e => { tatTieng = !tatTieng; e.currentTarget.textContent = tatTieng ? '🔇' : '🔊'; };
  ban.onclick = e => { if (e.target.closest('a')?.classList.contains('khoa')) { e.preventDefault(); bao('🔒 Trạm này chưa mở. Em hoàn thành các hoạt động trước nhé!'); } };

  B.tram.forEach((t, ti) => {
    const s = document.createElement('section'); s.className = 'ks-tram'; s.id = 'tram-' + (ti + 1); s.style.setProperty('--m', t.mau);
    s.innerHTML = `<header class="ks-tram-dau"><span class="ks-tram-ic">${t.icon}</span><div><small>Trạm ${ti + 1}</small><h2>${t.ten}</h2>${t.gioiThieu ? `<p>${t.gioiThieu}</p>` : ''}</div></header>`;
    tramDau[ti] = ds.length;
    const gn = t.ghiNho && typeof t.ghiNho === 'object';
    const hds = gn ? [...t.hd, { loai: 'keoTu', nhan: '📌 Ghi nhớ', lop: 'ks-gn', ten: `Ghi nhớ — Trạm ${ti + 1}: ${t.ten}`, yeuCau: 'Kéo các <b>từ khóa</b> vào chỗ trống để hoàn thành phần ghi nhớ của trạm. Làm xong phần này mới mở được trạm tiếp theo!', xongChu: '📌 Đây là những điều quan trọng nhất của trạm. Em đọc lại một lượt nhé!', ...t.ghiNho }] : t.hd;
    hds.forEach(hd => {
      ds.push({ hd, ti });
      const a = document.createElement('article'), so = ds.length; a.className = 'ks-hd ks-khoa' + (hd.lop ? ' ' + hd.lop : ''); a.id = 'hd-' + so;
      const nhan = hd.nhan || (hd.loai === 'chon' && hd.cau.every(c => c.sao) ? '⭐ Câu hỏi tính sao' : NHAN[hd.loai]);
      a.innerHTML = `<header><span class="ks-so">${so}</span><div><span class="ks-nhan">${nhan}</span><h3>${hd.ten}</h3></div><span class="ks-tt" aria-hidden="true">🔒</span></header><div class="ks-than"></div><p class="ks-khoa-tb">🔒 Hoàn thành hoạt động ${so - 1} để mở khóa</p>`;
      s.append(a);
    });
    tramCuoi[ti] = ds.length - 1;
    if (t.ghiNho && !gn) s.insertAdjacentHTML('beforeend', `<aside class="ks-ghinho" hidden><h4>📌 Ghi nhớ — Trạm ${ti + 1}</h4>${t.ghiNho}</aside>`);
    main.append(s);
  });
  // các câu tính sao trong bài (khóa = số hoạt động - số câu)
  const saoCau = ds.flatMap(({ hd }, i) => hd.loai === 'chon' ? hd.cau.flatMap((c, k) => c.sao ? [{ c, key: i + '-' + k }] : []) : []);

  const cuoi = document.createElement('section'); cuoi.className = 'ks-tram ks-cuoi'; cuoi.id = 'tram-cuoi'; cuoi.style.setProperty('--m', '#b7791f');
  cuoi.innerHTML = `<header class="ks-tram-dau"><span class="ks-tram-ic">🏆</span><div><small>Đích đến</small><h2>${tenCuoi}</h2><p>${B.cuoiGioiThieu || (coThi ? 'Mỗi câu chỉ được trả lời <b>một lần</b>. Trả lời đúng càng nhiều, em càng được nhiều sao!' : 'Số sao của em được tính từ <b>lần trả lời đầu tiên</b> ở các câu hỏi ⭐ trong bài.')}</p></div></header><div class="ks-hd ks-khoa"><div class="ks-than"></div><p class="ks-khoa-tb">🔒 Hoàn thành tất cả ${ds.length} hoạt động để ${coThi ? 'mở Thử thách cuối' : 'xem tổng kết'}</p></div>`;
  main.append(cuoi);
  main.insertAdjacentHTML('afterend', '<footer class="ks-chan"><button type="button">↺ Học lại từ đầu</button></footer>');
  $('.ks-chan button').onclick = () => { if (confirm('Xóa tiến độ và học lại bài này từ đầu?')) { try { localStorage.removeItem(khoa); } catch (e) {} location.reload(); } };

  const luuSao = i => (k, r) => {
    st.cs = st.cs || {};
    const key = i + '-' + k;
    if (!(key in st.cs)) { st.cs[key] = r ? 1 : 0; ghi(); }
  };

  function mo(i, im) {
    const { hd, ti } = ds[i], a = $('#hd-' + (i + 1));
    a.classList.remove('ks-khoa'); if (!im) a.classList.add('ks-moi');
    $('.ks-tt', a).textContent = '🔓';
    const than = $('.ks-than', a);
    if (hd.yeuCau) than.insertAdjacentHTML('beforeend', `<p class="ks-yc">🎯 ${hd.yeuCau}</p>`);
    const vung = document.createElement('div'); vung.className = 'ks-vung'; than.append(vung);
    let da = false, api;
    fx[i] = im2 => {
      if (da) return; da = true;
      if (im2) api?.daXong?.();
      a.classList.add('ks-xong'); $('.ks-tt', a).textContent = '✅';
      if (!im2) { am('mo'); phao($('header', a)); }
      if (i + 1 > st.xong) { st.xong = i + 1; ghi(); }
      if (i === tramCuoi[ti]) $(`#tram-${ti + 1} .ks-ghinho`)?.removeAttribute('hidden');
      const tiep = i + 1 < ds.length, sau = tiep ? $('#hd-' + (i + 2)) : cuoi;
      tiep ? mo(i + 1, im2) : moCuoi(im2);
      const b = nut('ks-nut ks-tiep', tiep ? `🔓 Đã mở khóa hoạt động ${i + 2} — Đi tiếp ⬇` : `🏆 Đã mở ${tenCuoi} — Đi tiếp ⬇`);
      b.onclick = () => sau.scrollIntoView({ behavior: 'smooth', block: 'start' });
      than.append(b);
      capNhat();
    };
    api = VE[hd.loai](vung, hd, () => fx[i](), luuSao(i));
  }

  function hienKQ(than, sao, chu, im) {
    if (sao > (st.sao || 0)) { st.sao = sao; ghi(); }
    than.innerHTML = `<div class="ks-kq"><div class="ks-sao">${[1, 2, 3].map(k => `<span class="${k <= sao ? 'co' : ''}" style="--k:${k}">★</span>`).join('')}</div>`
      + `<h3>${['', 'Cố gắng thêm nhé!', 'Giỏi lắm!', 'Xuất sắc!'][sao]}</h3><p>${chu}</p>`
      + (sao === 3 && B.huyHieu ? `<p class="ks-huy">${B.huyHieu}</p>` : `<p>Ôn lại phần <b>Ghi nhớ</b> ở các trạm rồi ${coThi ? 'làm lại' : 'luyện lại các câu ⭐'} để đạt 3 sao nhé!</p>`)
      + (st.sao > sao ? `<p class="ks-dem">Kết quả tốt nhất của em: ${'⭐'.repeat(st.sao)}</p>` : '') + '</div>';
    if (!im) { am('xong'); phao($('.ks-sao', than)); }
    capNhat();
  }

  function moCuoi(im) {
    const hop = $('.ks-hd', cuoi), than = $('.ks-than', cuoi);
    if (!hop.classList.contains('ks-khoa')) return;
    hop.classList.remove('ks-khoa');
    const thi = (cauThi, chu, chuLai) => {
      than.innerHTML = '';
      cauHoi(than, tron(cauThi), true, (dung, tong) => {
        hienKQ(than, tinhSao(dung, tong), chu(dung, tong));
        const lai = nut('ks-nut', chuLai); lai.onclick = () => thi(cauThi, chu, chuLai); than.append(lai);
        than.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    };
    if (coThi) {
      than.innerHTML = `<p class="ks-yc">🎯 Có <b>${B.cuoi.length} câu hỏi</b> ôn lại cả bài. Đạt từ 80% số câu đúng: ⭐⭐⭐ · từ 60%: ⭐⭐ · dưới 60%: ⭐</p>`
        + (st.sao ? `<p class="ks-dem">Kết quả tốt nhất của em: ${'⭐'.repeat(st.sao)}</p>` : '');
      const bd = nut('ks-nut ks-to', '🚀 Bắt đầu thử thách');
      bd.onclick = () => thi(B.cuoi, (d, t) => `Em trả lời đúng ngay lần đầu <b>${d}/${t}</b> câu.`, '↺ Làm lại thử thách');
      than.append(bd);
      return;
    }
    const dung = saoCau.filter(x => st.cs?.[x.key] === 1).length;
    hienKQ(than, tinhSao(dung, saoCau.length), `Ở <b>${saoCau.length} câu hỏi ⭐</b> trong bài, em trả lời đúng ngay lần đầu <b>${dung}</b> câu. (Từ 80%: ⭐⭐⭐ · từ 60%: ⭐⭐)`, im);
    // chỉ ra các hoạt động có câu ⭐ trả lời sai lần đầu, để em biết cần xem lại chỗ nào
    const xemLai = [...new Set(saoCau.filter(x => st.cs?.[x.key] !== 1).map(x => +x.key.split('-')[0]))];
    if (xemLai.length) than.insertAdjacentHTML('beforeend', `<div class="ks-xemlai"><b>📖 Các câu ⭐ em cần xem lại:</b><ul>${xemLai.map(i => `<li><a href="#hd-${i + 1}">Hoạt động ${i + 1}: ${ds[i].hd.ten}</a></li>`).join('')}</ul></div>`);
    const lai = nut('ks-nut', '🔁 Luyện lại các câu ⭐ (mỗi câu trả lời một lần)');
    lai.onclick = () => thi(saoCau.map(x => x.c), (d, t) => `Lần luyện lại này em đúng ngay <b>${d}/${t}</b> câu.`, '🔁 Luyện lại lần nữa');
    than.append(lai);
  }

  function capNhat() {
    const n = Math.min(st.xong, ds.length);
    $$('.ks-ban-tram a', ban).forEach((a, ti) => {
      a.className = ti === B.tram.length ? (n < ds.length ? 'khoa' : st.sao ? 'xong' : 'dang')
        : n > tramCuoi[ti] ? 'xong' : n >= tramDau[ti] ? 'dang' : 'khoa';
    });
    $('.ks-ban-tien i', ban).style.width = n / ds.length * 100 + '%';
    $('.ks-ban-so', ban).textContent = `${n}/${ds.length} hoạt động`;
  }

  mo(0, true);
  for (let i = 0; i < Math.min(st.xong, ds.length); i++) fx[i](true);
  capNhat();
  if (st.xong > 0 && st.xong < ds.length) setTimeout(() => {
    $('#hd-' + (st.xong + 1)).scrollIntoView({ block: 'start' });
    bao(`👋 Chào mừng em quay lại! Tiếp tục từ <b>hoạt động ${st.xong + 1}</b> nhé.`);
  }, 300);
}, { am, phao, bao, tron, nut });
})();
