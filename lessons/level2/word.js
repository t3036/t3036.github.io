/* Level 2 – bài 19–21: điều khiển trình chiếu + câu hỏi / phân loại / sắp xếp dùng chung.
   Mỗi bài đăng ký mô phỏng bằng W.sim('id-slide', fn); nút "Làm lại" dựng lại slide từ HTML gốc rồi gọi lại fn. */
(function () {
  var W = window.W = { inits: {}, k: 1 };
  var stage, slides, cur = 0, dots, cnt;
  W.sim = function (id, fn) { W.inits[id] = fn; };
  W.$$ = function (root, s) { return Array.prototype.slice.call(root.querySelectorAll(s)); };

  /* âm thanh đúng/sai đã bỏ; giữ W.ok / W.no rỗng vì các bài 19–21 vẫn gọi */
  W.ok = function () {};
  W.no = function () {};
  W.shake = function (el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); };
  W.pop = function (el) { el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); };
  W.say = function (root, t, kind) {
    var s = root.querySelector('.say') || root.closest('.slide').querySelector('.say');
    if (s) { s.textContent = t; s.className = 'say ' + (kind || ''); }
  };
  /* đánh dấu xong 1 nhiệm vụ trong thẻ .task */
  W.done = function (root, key) {
    var li = root.querySelector('.task li[data-k="' + key + '"]');
    if (!li || li.classList.contains('done')) return false;
    li.classList.add('done'); W.ok();
    var t = li.closest('.task');
    if (!t.querySelector('li:not(.done)')) t.classList.add('all');
    return true;
  };
  W.isDone = function (root, key) { var li = root.querySelector('.task li[data-k="' + key + '"]'); return !!(li && li.classList.contains('done')); };

  /* ribbon */
  W.tab = function (w, name) {
    w.dataset.tab = name;
    W.$$(w, '.w-tabs button').forEach(function (b) { b.classList.toggle('on', b.dataset.tab === name); });
    W.$$(w, '.pane').forEach(function (p) { p.classList.toggle('on', p.dataset.pane === name); });
    W.closeMenus();
    w.dispatchEvent(new CustomEvent('tab', { detail: name }));
  };
  /* menu thả xuống, đặt dưới (hoặc tại vị trí chuột) trong khung .word */
  W.menu = function (anchor, html, ev) {
    W.closeMenus();
    var w = anchor.closest('.word'), m = document.createElement('div'), wr = w.getBoundingClientRect(), r = anchor.getBoundingClientRect();
    m.className = 'menu'; m.innerHTML = html;
    m.style.left = ((ev ? ev.clientX : r.left) - wr.left) / W.k + 'px';
    m.style.top = ((ev ? ev.clientY : r.bottom) - wr.top) / W.k + 6 + 'px';
    w.appendChild(m);
    if (m.offsetLeft + m.offsetWidth > w.clientWidth - 8) m.style.left = Math.max(8, w.clientWidth - m.offsetWidth - 8) + 'px';
    return m;
  };
  W.closeMenus = function () { W.$$(document, '.menu').forEach(function (m) { m.remove(); }); };
  document.addEventListener('click', function (e) { if (!e.target.closest('.menu,[data-menu]')) W.closeMenus(); }, true);

  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* câu hỏi: <div class="quiz" data-ans="0,2"> … <button class="opt">…</button> */
  function quiz(q) {
    var ans = q.dataset.ans.split(',').map(Number), opts = W.$$(q, '.opt'), locked = false;
    var fb = document.createElement('p'); fb.className = 'fb'; q.appendChild(fb);
    opts.forEach(function (o, i) {
      o.insertAdjacentHTML('afterbegin', '<b>' + 'ABCD'[i] + '</b>');
      o.onclick = function () {
        if (locked) return;
        if (ans.length === 1) return check([i]);
        o.classList.toggle('sel');
        var sel = opts.filter(function (x) { return x.classList.contains('sel'); }).map(function (x) { return opts.indexOf(x); });
        if (sel.length === ans.length) check(sel);
      };
    });
    function check(sel) {
      locked = true;
      var good = sel.length === ans.length && sel.every(function (i) { return ans.indexOf(i) > -1; });
      opts.forEach(function (o, i) {
        o.classList.remove('sel');
        if (ans.indexOf(i) > -1) o.classList.add(sel.indexOf(i) > -1 ? 'right' : 'miss');
        else if (sel.indexOf(i) > -1) o.classList.add('wrong');
      });
      fb.textContent = good ? (q.dataset.ok || 'Chính xác!') : 'Chưa đúng. Đáp án đúng có viền xanh.';
      fb.className = 'fb ' + (good ? 'ok' : 'bad');
      if (good) W.ok(); else W.no();
    }
  }

  /* phân loại: .pool .chip[data-bin] → .bin[data-bin]; bấm thẻ rồi bấm ô, hoặc kéo thả */
  function sort(s) {
    var pick = null, pool = s.querySelector('.pool');
    shuffle(W.$$(s, '.pool .chip')).forEach(function (c) {
      pool.appendChild(c);
      c.draggable = true;
      c.onclick = c.ondragstart = function () { W.$$(s, '.chip').forEach(function (x) { x.classList.remove('cur'); }); pick = c; c.classList.add('cur'); };
    });
    W.$$(s, '.bin').forEach(function (b) {
      b.ondragover = function (e) { e.preventDefault(); };
      b.onclick = b.ondrop = function (e) {
        if (e.preventDefault) e.preventDefault();
        if (!pick) return W.say(s, 'Bấm chọn một thẻ trước nhé!', 'bad');
        if (pick.dataset.bin !== b.dataset.bin) { W.no(); W.shake(pick); return W.say(s, 'Chưa đúng ô, thử lại!', 'bad'); }
        pick.classList.remove('cur'); pick.onclick = pick.ondragstart = null; pick.draggable = false;
        b.appendChild(pick); W.pop(pick); pick = null; W.ok();
        W.say(s, pool.children.length ? 'Đúng rồi!' : 'Xuất sắc! Xếp đúng hết rồi 🎉', 'ok');
      };
    });
  }

  /* sắp xếp: .order .st[data-i=1..n], bấm lần lượt theo đúng thứ tự */
  function order(o) {
    var items = W.$$(o, '.st'), next = 1;
    do { shuffle(items); } while (items.every(function (it, i) { return +it.dataset.i === i + 1; }));
    items.forEach(function (it) {
      o.querySelector('.steps').appendChild(it);
      it.onclick = function () {
        if (it.dataset.n) return;
        if (+it.dataset.i !== next) { W.no(); W.shake(it); return W.say(o, 'Chưa phải bước ' + next + ', thử lại!', 'bad'); }
        it.dataset.n = next++; W.pop(it); W.ok();
        W.say(o, next > items.length ? 'Đúng thứ tự rồi 🎉' : 'Đúng! Tiếp bước ' + next, 'ok');
      };
    });
  }

  function mount(sl) {
    W.$$(sl, '.word').forEach(function (w) {
      // thanh tiêu đề + thanh trạng thái như cửa sổ Word thật
      if (!w.querySelector('.w-title')) {
        var fn = w.querySelector('.w-tabs .fn'), n = Math.max(1, W.$$(w, '.page,.pg,.np,.tp,.dp').length);
        w.insertAdjacentHTML('afterbegin', '<div class="w-title"><b class="lg">W</b><span class="qa">↶ ↷</span><span class="tt">' + (fn ? fn.textContent + ' - ' : '') + 'Word</span><span class="wb"><span>—</span><span>▢</span><span>✕</span></span></div>');
        w.insertAdjacentHTML('beforeend', '<div class="w-status"><span>Page 1 of ' + n + '</span><span>Vietnamese</span><span class="zm">− <i></i> + 100%</span></div>');
      }
      W.$$(w, '.w-tabs button').forEach(function (b) {
        if (!w.querySelector('.pane[data-pane="' + b.dataset.tab + '"]'))
          w.querySelector('.w-rib').insertAdjacentHTML('beforeend', '<div class="pane" data-pane="' + b.dataset.tab + '"><span class="empty">Lệnh cần tìm không ở thẻ này.</span></div>');
        b.onclick = function () { W.tab(w, b.dataset.tab); };
      });
      W.tab(w, (w.querySelector('.w-tabs .on') || w.querySelector('.w-tabs button')).dataset.tab);
    });
    W.$$(sl, '.quiz').forEach(quiz);
    W.$$(sl, '.sort').forEach(sort);
    W.$$(sl, '.order').forEach(order);
    if (W.inits[sl.dataset.id]) W.inits[sl.dataset.id](sl);
  }

  function go(i) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    W.closeMenus();
    slides[cur].classList.remove('on');
    cur = i;
    slides[cur].classList.add('on');
    dots.children[cur].classList.add('seen');
    W.$$(dots, 'i').forEach(function (d, j) { d.classList.toggle('cur', j === cur); });
    cnt.textContent = (cur + 1) + ' / ' + slides.length;
    history.replaceState(null, '', '#' + (cur + 1));
  }
  function reset(i) {
    var old = slides[i], f = old.cloneNode(false);
    f.innerHTML = old._html; f._html = old._html;
    old.parentNode.replaceChild(f, old); slides[i] = f;
    mount(f);
  }
  // học lại từ đầu: trả mọi trang về như lúc mở, xóa dấu đã xem, về trang 1
  function restart() {
    slides.forEach(function (s, i) { reset(i); });
    W.$$(dots, 'i').forEach(function (d) { d.classList.remove('seen'); });
    go(0);
  }
  function fit() {
    W.k = Math.min(innerWidth / 1920, innerHeight / 1080);
    stage.style.transform = 'translate(' + (innerWidth - 1920 * W.k) / 2 + 'px,' + (innerHeight - 1080 * W.k) / 2 + 'px) scale(' + W.k + ')';
  }
  function full() {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen();
  }

  document.addEventListener('DOMContentLoaded', function () {
    stage = document.getElementById('stage');
    slides = W.$$(stage, '.slide');
    stage.insertAdjacentHTML('beforeend', '<nav class="bar"><span class="lb">' + document.body.dataset.label + '</span>' +
      '<button class="pv" aria-label="Trang trước">◀</button><div class="dots"></div><span class="cnt"></span>' +
      '<button class="ag" title="Xóa mọi bài làm, quay về trang 1">⏮\uFE0E Học lại từ đầu</button><button class="rs" title="Làm lại trang này">↺ Làm lại</button><button class="fs" title="Toàn màn hình (phím F)" aria-label="Toàn màn hình">⛶</button>' +
      '<button class="nx" aria-label="Trang sau">▶</button></nav>');
    dots = stage.querySelector('.dots'); cnt = stage.querySelector('.cnt');
    slides.forEach(function (sl, i) {
      sl._html = sl.innerHTML;
      var d = document.createElement('i'), h = sl.querySelector('h1,h2');
      d.title = h ? h.textContent : ''; d.onclick = function () { go(i); };
      dots.appendChild(d);
      mount(sl);
    });
    stage.querySelector('.pv').onclick = function () { go(cur - 1); };
    stage.querySelector('.nx').onclick = function () { go(cur + 1); };
    stage.querySelector('.rs').onclick = function () { reset(cur); };
    stage.addEventListener('click', function (e) { if (e.target.closest('[data-restart]')) restart(); });
    // nút trên thanh dưới dễ bấm nhầm: bấm lần 1 để hỏi, lần 2 (trong 3 giây) mới xóa
    var ag = stage.querySelector('.ag'), agText = ag.textContent, agT;
    ag.onclick = function () {
      clearTimeout(agT);
      var armed = ag.classList.toggle('arm');
      ag.textContent = armed ? 'Bấm lần nữa để xóa hết' : agText;
      if (armed) agT = setTimeout(function () { ag.classList.remove('arm'); ag.textContent = agText; }, 3000);
      else restart();
    };
    stage.querySelector('.fs').onclick = full;
    addEventListener('resize', fit); fit();
    addEventListener('keydown', function (e) {
      if (e.target.closest && e.target.closest('input,textarea,select,[contenteditable]')) return;
      var k = e.key;
      if (k === 'ArrowRight' || k === 'PageDown') go(cur + 1);
      else if (k === 'ArrowLeft' || k === 'PageUp') go(cur - 1);
      else if (k === 'Home') go(0);
      else if (k === 'End') go(slides.length - 1);
      else if (k === 'f' || k === 'F') full();
      else return;
      e.preventDefault();
    });
    go((parseInt(location.hash.slice(1), 10) || 1) - 1);
  });
})();
