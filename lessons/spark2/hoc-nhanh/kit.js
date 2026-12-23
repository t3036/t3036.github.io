/* Khung trang học nhanh Spark 2 (4 bước: Thẻ nhớ, Phân biệt, Câu hỏi, Hoàn thành).
   Trang cần <template id="buoc2"> chứa nội dung bước 2, nạp gui-sao.js rồi file này, sau đó gọi:
   hocNhanh({ ma, ten, tua, buoc2, h1, h2, the: [[icon, mặt trước, tiếng Anh, mặt sau]], viec: { ten, ds: [[icon, đậm, nhỏ]] },
              cau: [{ hoi, t, o: [phương án], d: vị trí đúng, g: giải thích }], nho: [html] })
   Không lưu tiến độ khi tải lại trang, giống trang ghi nhớ bài 28-29. */
const ICON = {
  note: '<path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z"/><path d="M15 3v4a2 2 0 0 0 2 2h4"/>',
  list: '<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
  help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
  chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M13 8H7"/><path d="M17 12H7"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  hand: '<path d="M18 11V6a2 2 0 0 0-4 0v5"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
  scale: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
  bot: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
  phone: '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20"/>',
  camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>',
  ban: '<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>',
  wifi: '<path d="M2 8.800a15 15 0 0 1 20 0"/><path d="M5 12.900a10 10 0 0 1 14 0"/><path d="M8.500 16.400a5 5 0 0 1 7 0"/><path d="M12 20h.01"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  mic: '<rect width="6" height="12" x="9" y="2" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2"/><path d="M12 19v3"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  sliders: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h9M17 18h3"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="15" cy="18" r="2"/>',
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  rotate: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  pencil: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  star: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
};
const MAT = {
  ok: '<path d="M20 58C8 54 4 42 8 30M112 58c12-4 16-16 12-28"/><path d="M46 54q6-8 12 0M74 54q6-8 12 0"/><path d="M56 62h20q-2 12-10 12t-10-12z" fill="#16324a" stroke-width="3"/>',
  bad: '<path d="M20 62C8 64 5 74 8 82M112 60c12-3 15-12 11-22"/><path d="M52 47v6M80 47v6" stroke-width="7"/><path d="M58 68h15"/>',
  nhac: '<path d="M20 62C8 64 5 74 8 82M112 62c12 2 15 12 12 20"/><path d="M52 50v5M80 50v5" stroke-width="7"/><path d="M58 65q8 6 16 0"/>',
};

function hocNhanh(B) {
  const $ = s => document.querySelector(s);
  const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const ic = (ten, cls = "") => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICON[ten]}</svg>`;
  const may = mat => `<svg class="may" viewBox="0 0 132 124" aria-hidden="true" fill="none" stroke="#16324a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M54 92h24l4 16H50z" fill="#8dbbf5"/><path d="M36 110h60"/><rect x="20" y="20" width="92" height="72" rx="17" fill="#a9cdfa"/><rect x="31" y="31" width="70" height="50" rx="9" fill="#fff"/>${MAT[mat]}</svg>`;
  const hinh = (ten, kieu = "") => `<svg viewBox="0 0 24 24" style="${kieu}">${ICON[ten]}</svg>`;
  const tiep = i => `<button class="btn main" data-go="${i}">Tiếp tục ${ic("arrow")}</button>`;
  const BUOC = [["note", "Thẻ nhớ"], ["list", B.buoc2], ["help", "Câu hỏi"], ["flag", "Hoàn thành"]];
  const N = B.cau.length;

  const LE = [["pencil", "left:14px;top:150px;transform:rotate(-8deg)"], ["chat", "left:16px;top:330px;transform:rotate(7deg)"], ["star", "left:12px;top:510px;transform:rotate(-12deg)"],
    ["phone", "right:12px;top:130px;transform:rotate(10deg)"], ["wifi", "right:14px;top:310px;transform:rotate(-9deg)"], ["globe", "right:12px;top:500px"]];
  document.body.insertAdjacentHTML("afterbegin", `
<header class="top"><h1>${B.tua}</h1><nav class="steps" aria-label="Các bước">${BUOC.map(([i, t], k) => `<button data-go="${k}"><span class="n">${ic(i)}${ic("check", "xong")}</span><small>${t}</small></button>`).join("")}</nav></header>
<div class="ve" aria-hidden="true">${LE.map(x => hinh(...x)).join("")}</div>
<main>
  <section>
    <div class="dau"><div><h2>${B.h1}</h2><p class="hint">Bấm vào <mark>từng thẻ</mark> để lật xem nghĩa.</p></div><p class="flipped" id="flipped" role="status"></p></div>
    <div class="b1"><div class="cards" id="cards"></div>
      <div><h3>${B.viec.ten}</h3><ol class="flow">${B.viec.ds.map(([i, d, n]) => `<li><span>${ic(i)}</span><div><b>${d}</b>${n || ""}</div></li>`).join("")}</ol><div class="cuoi">${tiep(1)}</div></div></div>
  </section>
  <section><h2>${B.h2}</h2><div id="noiDung2"></div><div class="go">${tiep(2)}</div></section>
  <section><h2>Em trả lời nhé</h2><div id="cauHoi"></div></section>
  <section><div class="end">
    <div class="kq">${may("ok")}<h2>Em đã học xong!</h2><div class="sao" id="sao" role="img"></div><p class="loi" id="loi"></p></div>
    <div><div class="nho"><div class="score"><div><b id="diem"></b>câu trả lời đúng</div></div><p class="hint">Em nhớ nhé</p><ul>${B.nho.map(x => `<li>${x}</li>`).join("")}</ul></div>
      <div class="go"><button class="btn" id="again">${ic("rotate")} Học lại từ đầu</button></div></div>
  </div></section>
</main>
<div class="chan" aria-hidden="true">${["note", "star", "camera", "chat", "pencil", "lock", "mic", "globe"].map(x => hinh(x)).join("")}</div>`);
  $("#noiDung2").append($("#buoc2").content);

  // chuyển bước
  const secs = document.querySelectorAll("main section"), nut = document.querySelectorAll(".steps button"), xong = [false, false, false, false];
  let dang = 0;
  function veBuoc() {
    nut.forEach((b, j) => {
      b.classList.toggle("on", j === dang); b.classList.toggle("done", xong[j] && j !== dang);
      j === dang ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current");
    });
    nut[3].disabled = !xong[2]; // trả lời hết câu hỏi mới vào màn Hoàn thành
  }
  function go(i) {
    if (i === 2) xong[1] = true;
    dang = i; secs.forEach((s, j) => s.classList.toggle("on", j === i)); veBuoc();
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (i === 3) ketQua();
  }
  document.addEventListener("click", e => { const b = e.target.closest("[data-go]"); if (b && !b.disabled) go(+b.dataset.go); });

  // bước 1: thẻ lật
  const daLat = new Set();
  const dem = () => $("#flipped").textContent = daLat.size < B.the.length ? `Đã lật ${daLat.size}/${B.the.length} thẻ` : `Đã lật đủ ${B.the.length} thẻ!`;
  B.the.forEach(([i, vi, en, nghia], k) => {
    const c = h("button", "card", `<span class="in"><span class="face front">${ic(i)}<span>${vi}</span></span><span class="face back"><small>${en}</small><span>${nghia}</span></span></span>`);
    const nhan = () => c.setAttribute("aria-label", c.classList.contains("flip") ? `${vi} (${en}): ${nghia.replace(/<.*?>/g, "")}` : vi + ": bấm để lật");
    c.onclick = () => { c.classList.toggle("flip"); nhan(); daLat.add(k); dem(); if (daLat.size === B.the.length) xong[0] = true; };
    nhan(); $("#cards").append(c);
  });
  dem();

  // bước 3: từng câu hỏi
  let so = 0, kq = [];
  const soDung = () => kq.filter(x => x === "ok").length;
  const dau = x => x ? ic(x === "ok" ? "check" : "pencil") : "";
  function lamLai() { so = 0; kq = []; xong[2] = false; boGui(); veCau(); veBuoc(); }
  function veCau() {
    const box = $("#cauHoi");
    box.replaceChildren(h("div", "dots", B.cau.map((_, i) => `<i class="${kq[i] || (i === so ? "cur" : "")}">${dau(kq[i])}</i>`).join("")));
    const c = B.cau[so];
    const trai = h("div", "", `<p class="so">Câu ${so + 1}/${N}. ${c.hoi}</p><p class="t"><span class="chon">${c.t}</span></p>`);
    const gop = h("div", "gop", may("nhac")), bao = h("div"), ds = h("div", c.o.length > 2 ? "opts dai" : "opts");
    bao.setAttribute("role", "status"); gop.append(bao);
    const os = c.o.map((t, i) => {
      const b = h("button", "opt", `<span class="o">${ic("check")}</span>${t}`);
      b.onclick = () => {
        const dung = i === c.d; kq[so] = dung ? "ok" : "bad";
        os.forEach(x => x.disabled = true); b.classList.add(kq[so]);
        if (!dung) { b.firstChild.innerHTML = ic("pencil"); os[c.d].classList.add("ok", "miss"); os[c.d].append(h("em", "", "Đáp án")); }
        const cham = box.firstChild.children[so]; cham.className = kq[so]; cham.innerHTML = dau(kq[so]);
        gop.querySelector(".may").remove();
        bao.innerHTML = `<div class="bao ${kq[so]}">${may(kq[so])}<p>${dung ? "<b>Đúng!</b>" : "<b>Chưa đúng.</b>"} ${c.g}</p></div>`;
        const cuoi = so === N - 1, nx = h("div", "go", `<button class="btn main">${cuoi ? "Xem kết quả" : "Câu tiếp"} ${ic("arrow")}</button>`);
        if (cuoi) { xong[2] = true; veBuoc(); }
        nx.firstChild.onclick = () => { if (cuoi) go(3); else { so++; veCau(); } };
        gop.append(nx); nx.firstChild.focus();
      };
      ds.append(b); return b;
    });
    trai.append(ds);
    const s = h("div", "scene"); s.append(trai, gop); box.append(s);
  }

  // bước 4: ngưỡng sao như trang ghi nhớ bài 28-29, từ 2 sao thì hiện ô nộp bài
  let khungGui = null;
  function boGui() { khungGui?.remove(); khungGui = null; }
  function ketQua() {
    const dung = soDung(), sao = dung / N >= .85 ? 3 : dung / N >= .6 ? 2 : 1;
    $("#diem").textContent = `${dung}/${N}`;
    $("#sao").innerHTML = [1, 2, 3].map(k => `<svg viewBox="0 0 24 24"${k <= sao ? ' class="co"' : ""}>${ICON.star}</svg>`).join("");
    $("#sao").setAttribute("aria-label", sao + " trên 3 sao");
    $("#loi").textContent = sao === 3 ? `Em đúng ${dung}/${N} câu, đạt 3 sao. Em nộp bài ở khung dưới đây nhé!`
      : sao === 2 ? `Em đúng ${dung}/${N} câu, đạt 2 sao. Em nộp bài ở khung dưới đây, hoặc học lại để đạt 3 sao nhé!`
      : `Em đúng ${dung}/${N} câu. Đúng từ ${Math.ceil(N * .6)} câu là đạt 2 sao và được nộp bài. Em học lại rồi thử tiếp nhé!`;
    if (sao >= 2 && !khungGui) khungGui = guiSao($("#loi"), B.ma, B.ten, sao, null, { dung, tong: N }); // xem lại bước khác rồi quay về: giữ khung đã nộp
  }
  $("#again").onclick = () => {
    document.querySelectorAll(".card.flip").forEach(c => c.click());
    daLat.clear(); dem(); xong.fill(false); lamLai(); go(0);
  };
  veCau(); go(0);
}
