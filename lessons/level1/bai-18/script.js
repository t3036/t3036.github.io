const $ = (s, el = document) => el.querySelector(s);
const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);

/* Mọi dạng câu hỏi quy về: tiêu đề + các hàng, mỗi hàng là một nhóm radio/checkbox. */
function toRows(s) {
  const pick = (texts, ok) => texts.map((t, i) => ({ t, ok: ok.includes(i) }));
  if (s.type === 'quiz_single')
    return { title: s.question, rows: [{ choices: shuffle(pick(s.options, [s.correctAnswer])) }] };
  if (s.type === 'quiz_multiple')
    return { title: s.question, rows: [{ multi: true, choices: shuffle(pick(s.options, s.correctAnswers)) }] };
  if (s.type === 'quiz_matching') {
    const lefts = shuffle(s.pairs.map((p, i) => i));
    return { title: s.question, rows: shuffle(s.pairs.map((p, i) => ({
      label: p.right, choices: lefts.map(j => ({ t: s.pairs[j].left, ok: i === j })) }))) };
  }
  const parts = s.question.split('___');
  const cut = parts[0].indexOf(':') + 1;
  const labels = [parts[0].slice(cut), ...parts.slice(1)];
  return { title: parts[0].slice(0, cut), rows: s.blanks.map((b, i) => ({
    label: labels[i].trim(), choices: pick(b.options, [b.correctAnswer]) })) };
}

const channels = LESSON.sections.map((sec, i) => ({ sec, i }));
let cur = channels[0], uid = 0, ready = false;
const KEY = 'bai18-progress-v3';

function el(cls, html) {
  const d = document.createElement('div');
  d.className = cls;
  d.innerHTML = html;
  return d;
}

function post(ch, node) {
  ch.thread.append(node);
  node.scrollIntoView({ block: 'start', behavior: 'smooth' });
}

const message = (cls, ava, who, body) =>
  el('msg ' + cls, `<div class="ava" aria-hidden="true">${ava}</div><div><div class="who">${who}</div><div class="bubble">${body}</div></div>`);

/* Đăng tin tiếp theo của kênh. */
function advance(ch) {
  const s = ch.sec.slides[++ch.pos];
  if (s.type === 'info') {
    let b = `<h3>${s.title}</h3>` + (s.content ? `<p>${s.content}</p>` : '');
    if (s.imageUrl) b += `<img src="${s.imageUrl}" alt="Hình minh họa: ${s.title}">`;
    if (s.things) b += '<div class="tiles">' + s.things.map(t => `<div class="tile"><em aria-hidden="true">${t.icon}</em>${t.name}<small>${t.en}</small></div>`).join('') + '</div>';
    if (s.cards) b += '<div class="tiles">' + s.cards.map(c => `<button class="tile flip" aria-expanded="false"><em aria-hidden="true">${c.icon}</em><b>${c.front}</b><span class="face"><small>Bấm để mở 👆</small><span class="back">${c.back}</span></span></button>`).join('') + '</div>';
    if (s.fill) {
      const words = [...s.fill.matchAll(/\[\*?(.+?)\]/g)].map(m => m[1]);
      b += '<p class="fill">' + s.fill.replace(/\[(\*?)(.+?)\]/g, (m, any, w) => `<button class="slot" data-a="${w}"${any ? ' data-any' : ''} aria-label="Ô trống">?</button>`) + '</p>' +
        '<div class="bank"><span>🧩 Kéo từ vào ô trống (hoặc bấm từ rồi bấm ô):</span>' +
        shuffle([...words, ...(s.decoys || [])]).map(w => `<button class="word" draggable="true" aria-pressed="false">${w}</button>`).join('') + '</div>';
    }
    if (s.remember) b += `<p class="note">💡 ${s.remember}</p>`;
    if (s.final && !unlockAll) {
      const total = ch.sec.slides.filter(x => x.type !== 'info').length;
      b += `<div class="score">${ch.firstTry} / ${total}</div><p>câu đúng ngay lần đầu.</p>`;
    }
    ch.quiz = null;
    const node = message('', '🤖', 'Robot', b);
    ch.task = s.cards || s.fill ? node : null;
    if (ch.task) bind(ch, node);
    post(ch, node);
  } else {
    const q = toRows(s);
    /* Nội dung ngắn thì chia cột: đáp án (câu một hàng) hoặc các ý (câu nhiều hàng). */
    const single = q.rows.length === 1;
    const short = single ? q.rows[0].choices.every(c => c.t.length <= 55)
                         : q.rows.every(r => r.label.length <= 60 && r.choices.reduce((n, c) => n + c.t.length, 0) <= 40);
    /* Đúng/Sai, Có/Không: ý bên trái, lựa chọn thành cột bên phải. */
    const table = !single && q.rows.every(r => r.choices.map(c => c.t).join('').length <= 8);
    const body = `<h3>${q.title}</h3><div class="${short && !single && !table ? 'rows' : ''}">` + q.rows.map(r => {
      const name = 'q' + ++uid;
      return `<fieldset class="${single ? (short ? 'stack short' : 'stack') : table ? 'tf' : ''}">${r.label ? `<legend>${r.label}</legend>` : ''}<div class="choices">` +
        r.choices.map(c => `<label><input type="${r.multi ? 'checkbox' : 'radio'}" name="${name}"${c.ok ? ' data-ok' : ''}><span>${c.t}</span></label>`).join('') +
        '</div></fieldset>';
    }).join('') + '</div>';
    const node = message('quiz', '📊', s.topic + ' · Phiếu hỏi', body);
    if (s.board) bindBoard(node);
    ch.quiz = { s, node, tries: 0 };
    post(ch, node);
  }
  refresh();
}

const pending = node => node.querySelector('.flip:not(.seen), .slot:not(.filled)');

function progressTask(ch) {
  if (pending(ch.task)) return;
  const bank = $('.bank', ch.task);
  if (bank) bank.remove();
  ch.task = null;
  refresh();
}

function openCard(card) {
  card.classList.add('seen');
  card.setAttribute('aria-expanded', 'true');
}

function fillSlot(slot) {
  slot.textContent = slot.dataset.a;
  slot.classList.add('filled');
  slot.disabled = true;
}

/* Gắn thao tác mở thẻ và kéo thả / bấm chọn từ. */
function bind(ch, node) {
  let held = null;
  const hold = w => {
    held = w;
    node.querySelectorAll('.word').forEach(x => x.setAttribute('aria-pressed', x === w));
  };
  const drop = slot => {
    if (!held) { $('#status').textContent = '👉 Em hãy chọn một từ trước.'; return; }
    /* Các ô đánh dấu * trong cùng một trang đổi chỗ được cho nhau. */
    const twin = slot.hasAttribute('data-any') && [...node.querySelectorAll('.slot[data-any]:not(.filled)')].find(x => x.dataset.a === held.textContent);
    if (twin) [twin.dataset.a, slot.dataset.a] = [slot.dataset.a, twin.dataset.a];
    if (held.textContent !== slot.dataset.a) {
      $('#status').textContent = '🤔 Từ này chưa hợp, em thử lại nhé.';
      hold(null);
      return;
    }
    fillSlot(slot);
    held.remove();
    hold(null);
    $('#status').textContent = '✨ Đúng rồi!';
    progressTask(ch);
  };
  node.querySelectorAll('.flip').forEach(x => x.onclick = () => {
    openCard(x);
    if (ch.task) progressTask(ch);
  });
  node.querySelectorAll('.word').forEach(w => {
    w.onclick = () => hold(held === w ? null : w);
    w.ondragstart = e => { e.dataTransfer.setData('text/plain', w.textContent); hold(w); };
  });
  node.querySelectorAll('.slot').forEach(x => {
    x.onclick = () => drop(x);
    x.ondragover = e => e.preventDefault();
    x.ondrop = e => { e.preventDefault(); drop(x); };
  });
}

function finishTask(ch) {
  ch.task.querySelectorAll('.flip').forEach(openCard);
  ch.task.querySelectorAll('.slot').forEach(fillSlot);
  progressTask(ch);
}

/* Dạng nối cặp: hai cột; radio ẩn vẫn giữ câu trả lời nên chấm và lưu tiến độ dùng chung. */
function bindBoard(node) {
  const sets = [...node.querySelectorAll('fieldset')];
  const terms = [...sets[0].querySelectorAll('span')].map(x => x.textContent);
  const inputs = f => [...f.querySelectorAll('input')];
  const wrap = el('board', '<div class="terms"></div>');
  const list = sets[0].parentElement;
  list.before(wrap);
  list.classList.add('targets');
  wrap.append(list);
  let held = null;

  const buttons = terms.map((t, k) => {
    const b = document.createElement('button');
    b.className = 'term';
    b.dataset.k = k;
    b.textContent = t;
    b.draggable = true;
    b.onclick = () => { held = held === k ? null : k; node.sync(); };
    b.ondragstart = e => { e.dataTransfer.setData('text/plain', t); held = k; };
    $('.terms', wrap).append(b);
    return b;
  });

  sets.forEach(f => {
    const target = document.createElement('button');
    target.className = 'drop';
    f.append(target);
    const place = () => {
      if (inputs(f)[0].disabled) return;
      if (held !== null) sets.forEach(g => inputs(g)[held].checked = false);
      inputs(f).forEach((i, k) => i.checked = k === held);
      held = null;
      sets.forEach(g => g.classList.remove('good', 'bad'));
      node.sync();
    };
    f.onclick = place;
    f.ondragover = e => e.preventDefault();
    f.ondrop = e => { e.preventDefault(); place(); };
  });

  node.sync = () => {
    const locked = inputs(sets[0])[0].disabled;
    sets.forEach(f => {
      const k = inputs(f).findIndex(i => i.checked);
      const target = $('.drop', f);
      target.textContent = k < 0 ? 'Thả vào đây' : terms[k];
      target.dataset.k = k;
      target.disabled = locked;
    });
    buttons.forEach((b, k) => {
      b.disabled = locked;
      b.setAttribute('aria-pressed', held === k);
      b.classList.toggle('used', sets.some(f => inputs(f)[k].checked));
    });
  };
  node.sync();
}

function check(ch) {
  const { s, node } = ch.quiz;
  const sets = [...node.querySelectorAll('fieldset')];
  if (sets.some(f => !$('input:checked', f))) {
    $('#status').textContent = '✋ Em hãy chọn đủ các câu trả lời nhé.';
    return;
  }
  ch.quiz.tries++;
  let right = true;
  sets.forEach(f => {
    const ok = [...f.querySelectorAll('input')].every(i => i.checked === i.hasAttribute('data-ok'));
    if (sets.length > 1) { f.classList.toggle('good', ok); f.classList.toggle('bad', !ok); }
    right = right && ok;
  });
  if (right) {
    if (ch.quiz.tries === 1) ch.firstTry++;
    solve(ch);
  } else {
    post(ch, el('reply no', '🤔 Chưa đúng. ' + s.hint + ' Em sửa lại rồi gửi nhé.'));
  }
  refresh();
}

/* Khóa phiếu đang mở với đáp án đúng. */
function solve(ch) {
  const { s, node } = ch.quiz;
  const sets = node.querySelectorAll('fieldset');
  if (sets.length > 1) sets.forEach(f => { f.classList.add('good'); f.classList.remove('bad'); });
  node.querySelectorAll('input').forEach(i => { i.checked = i.hasAttribute('data-ok'); i.disabled = true; });
  node.sync?.();
  ch.quiz = null;
  post(ch, el('reply', '🎉 Chính xác! ' + s.explain));
}

function save() {
  if (!ready) return;
  try {
    localStorage.setItem(KEY, JSON.stringify({ cur: cur.i, channels: channels.map(c =>
      ({ pos: c.pos, firstTry: c.firstTry, tries: c.quiz ? c.quiz.tries : null, task: !!c.task })) }));
  } catch (e) { /* trình duyệt chặn lưu trữ: vẫn học được, chỉ không nhớ tiến độ */ }
}

/* Dựng lại các tin đã xem; lựa chọn đang chọn dở không được lưu. */
function restore() {
  let data;
  try { data = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  channels.forEach(ch => {
    const old = data?.channels?.[ch.i];
    if (!old) return;
    const last = Math.min(old.pos, ch.sec.slides.length - 1);
    ch.firstTry = old.firstTry;
    while (ch.pos < last) {
      advance(ch);
      if (ch.task && !(ch.pos === last && old.task)) finishTask(ch);
      if (!ch.quiz) continue;
      if (ch.pos === last && old.tries !== null) ch.quiz.tries = old.tries;
      else solve(ch);
    }
  });
  const saved = channels[data?.cur];
  cur = saved && unlocked(saved) ? saved : channels[0];
  ready = true;
  open(cur);
  cur.thread.lastElementChild.scrollIntoView({ block: 'start' });
}

const done = ch => ch.pos === ch.sec.slides.length - 1 && !ch.quiz && !ch.task;

let unlockAll = false; // chế độ giáo viên, không lưu: tải lại trang là trở về tiến độ cũ
const unlocked = ch => unlockAll || channels.slice(0, ch.i).every(done);

function refresh() {
  channels.forEach(ch => {
    ch.tab.toggleAttribute('aria-current', ch === cur);
    ch.thread.hidden = ch !== cur;
    $('progress', ch.tab).value = ch.pos + (ch.quiz || ch.task ? 0 : 1);
    ch.tab.disabled = !unlocked(ch);
    ch.tab.title = ch.tab.disabled ? 'Học xong phần trước để mở khóa' : '';
    $('b', ch.tab).textContent = ch.tab.disabled ? '🔒' : done(ch) ? '✓' : '';
  });
  $('#roomName').textContent = '# ' + cur.sec.title;
  $('#status').textContent = done(cur) ? 'Em đã xong phần này.' : '';
  const next = channels[cur.i + 1];
  $('#action').hidden = done(cur) && !next;
  $('#action').disabled = !!cur.task;
  $('#action').textContent = cur.quiz ? 'Gửi trả lời ➤' : cur.task ? ($('.slot', cur.task) ? '🧩 Điền đủ từ để tiếp tục' : '🃏 Mở hết thẻ để tiếp tục') : done(cur) ? 'Sang phần tiếp theo →' : 'Tiếp tục ↓';
  save();
}

function open(ch) {
  if (!unlocked(ch)) return;
  cur = ch;
  if (ch.pos < 0) advance(ch); else refresh();
}

function reset(ch) {
  ch.pos = -1;
  ch.firstTry = 0;
  ch.quiz = null;
  ch.task = null;
  ch.thread.replaceChildren();
}

channels.forEach(ch => {
  ch.thread = el('thread', '');
  ch.tab = document.createElement('button');
  ch.tab.innerHTML = `<span># ${ch.sec.title}</span><b></b><progress max="${ch.sec.slides.length}" value="0" aria-label="Tiến độ"></progress>`;
  ch.tab.onclick = () => open(ch);
  $('#threads').append(ch.thread);
  $('#channels').append(ch.tab);
  reset(ch);
});

$('#action').onclick = () => cur.quiz ? check(cur) : done(cur) ? open(channels[cur.i + 1]) : advance(cur);
/* Hiện toàn bộ nội dung mọi phần, kèm đáp án; không ghi đè tiến độ đã lưu. */
function showAll() {
  unlockAll = true;
  ready = false;
  channels.forEach(ch => {
    if (ch.pos < 0) advance(ch);
    for (;;) {
      if (ch.task) finishTask(ch);
      if (ch.quiz) solve(ch);
      if (ch.pos === ch.sec.slides.length - 1) break;
      advance(ch);
    }
  });
  refresh();
  cur.thread.firstElementChild.scrollIntoView({ block: 'start' });
  $('#status').textContent = '🔓 Đã mở toàn bộ nội dung. Tải lại trang để trở về bài đang học.';
}

/* Giáo viên: nhấp chuột phải 3 lần liên tiếp vào nút "Làm lại". */
let rights = [];
$('#reset').oncontextmenu = e => {
  e.preventDefault();
  rights = [...rights.filter(t => e.timeStamp - t < 2000), e.timeStamp];
  if (rights.length < 3) return;
  rights = [];
  showAll();
};

$('#reset').onclick = () => {
  if (!confirm('Xóa tiến độ của phần này và làm lại? Các phần sau sẽ khóa đến khi em học xong lại.')) return;
  reset(cur);
  open(cur);
};
restore();
