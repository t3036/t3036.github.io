/* Gửi số sao phần cuối bài học về trang tra cứu. Dùng chung cho mọi bài:
     <script src="../../gui-sao.js"></script>
     guiSao(phanTu, 'spark2-b28-29', 'Bài 28–29: Cộng tác (Collaboration)', soSao, moNhiemVu, { dung: 14, tong: 16 });   // ô gửi hiện ngay sau phanTu; 2 tham số cuối không bắt buộc
   Bài mới: thêm 1 dòng vào lessons/bai-hoc.json (cùng mã bài, khối, tên, link) để trang tra cứu hiện "Chưa học".
   Em phải tự bấm Gửi (không tự gửi), tránh máy dùng chung gửi nhầm cho bạn trước. */
function guiSao(sau, bai, ten, sao, daGui, cau) {   // daGui(): gọi khi gửi xong hoặc chọn học tự do, vd. để mở nhiệm vụ sau
  const f = document.createElement('form');
  // nổi bật: nền vàng, viền cam dày, nút cam lớn
  f.style.cssText = 'display:flex;flex-wrap:wrap;gap:12px;justify-content:center;align-items:center;margin:16px auto;padding:20px;max-width:640px;background:#fff3c4;border:5px solid #f57c00;border-radius:20px;box-shadow:0 8px 0 #f57c00';
  const chon = 'font:inherit;font-size:20px;font-weight:900;width:min(100%,440px);padding:12px 18px;border:3px solid #1c3f8f;border-radius:14px;background:#fff;color:#1c3f8f;cursor:pointer';
  f.innerHTML = '<p style="width:100%;text-align:center;margin:0;font-size:26px;font-weight:900;color:#c2410c">📣 Khoan đã! Em là ai nhỉ?</p>'
    + '<button type="button" data-ai="truong" style="' + chon + '">🏫 Em học trường Tiểu học Võ Văn Tần</button>'
    + '<button type="button" data-ai="tudo" style="' + chon + '">🌍 Em vào học tự do</button>'
    + '<div hidden style="width:100%;text-align:center"><label style="display:block;font-weight:800;font-size:19px">✏️ Nhập tên K12 của em<br><input required maxlength="40" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="ví dụ: anhnv012" style="font:inherit;font-size:24px;text-align:center;padding:10px;margin-top:6px;width:min(100%,14em);border:3px solid #1c3f8f;border-radius:12px;background:#fff"></label>'
    + '<div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-top:14px">'
    + '<button type="button" data-ve style="' + chon + ';width:auto">⬅ Quay lại</button>'
    + '<button type="submit" style="font-size:24px;font-weight:900;padding:12px 32px;background:#f57c00;border-color:#b45309;color:#fff">📤 GỬI ' + '⭐'.repeat(sao) + '</button></div></div>'
    + '<p role="status" style="width:100%;text-align:center;margin:0;font-weight:800;font-size:19px"></p>';
  const o = f.querySelector('input'), nut = f.querySelector('[type=submit]'), bao = f.querySelector('[role=status]');
  try { o.value = sessionStorage.getItem('k12') || ''; } catch (e) {}
  const o2 = f.querySelector('div'), truong = f.querySelector('[data-ai=truong]'), tudo = f.querySelector('[data-ai=tudo]');
  const hienNhap = on => { o2.hidden = !on; truong.hidden = tudo.hidden = on; bao.textContent = ''; };
  truong.onclick = () => { hienNhap(true); o.focus(); };
  f.querySelector('[data-ve]').onclick = () => { hienNhap(false); truong.focus(); };
  // học tự do: không gửi gì, chỉ mở nhiệm vụ tiếp theo
  tudo.onclick = () => { bao.textContent = '🎉 Chúc em học vui!'; daGui?.(); };
  f.onsubmit = async e => {
    e.preventDefault();
    nut.disabled = true; bao.textContent = 'Đang gửi…';
    try {
      // text/plain: yêu cầu "đơn giản", máy chủ không cần xử lý preflight
      const r = await fetch('https://snowt.tuyethn3136.workers.dev/api/bai-hoc/sao', {
        method: 'POST', headers: { 'content-type': 'text/plain' },
        body: JSON.stringify({ username: o.value.trim(), bai, ten, sao, ...cau }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d.name) throw new Error(d.error || 'Chưa gửi được, em thử lại nhé!');
      try { sessionStorage.setItem('k12', o.value.trim()); } catch (e) {}
      bao.textContent = '✅ Đã gửi cho ' + d.name + ' · Lớp ' + d.class;
      daGui?.();
      f.style.background = '#d7f8e2'; f.style.borderColor = '#15803d'; f.style.boxShadow = '0 8px 0 #15803d';
    } catch (err) {
      bao.textContent = '⚠️ ' + (err instanceof TypeError ? 'Không kết nối được, em thử lại nhé!' : err.message);
    }
    nut.disabled = false;
  };
  sau.after(f);
  f.scrollIntoView({ block: 'center', behavior: 'smooth' });
  return f;
}
