/* Spark 1 · "Trò chuyện cùng Bông" (bài 30–31).
   chatLesson({key, ma, ten, title, end, convs:[{icon, name, score, steps}]}); score:true → cuối phần báo số câu đúng ngay lần đầu.
   Trang phải nạp ../../gui-sao.js; ma, ten: mã và tên bài để gửi số sao (của phần score) ở cuối bài.
   Mỗi step là:
   'chữ'                        tin nhắn của Bông
   {say, img, alt}              tin nhắn kèm ảnh (img trong thư mục img/ của bài); Bông chờ em bấm "Tiếp" mới nhắn tiếp
   {box, cls}                   thẻ nội dung (cls: memo, …); cũng chờ em bấm "Tiếp"
   {me}                         nút trả lời của em; bấm mới đi tiếp
   {pick, o, a, why}            câu hỏi chọn đáp án (a: số hoặc mảng số)
   {pick, hinh, alt, o, a, why} câu hỏi bấm vào vị trí trên hình: o [[tên vị trí, trái, trên, rộng, cao]] tính theo % hình
   {rows, labels, items, why}   xếp từng câu vào một nhãn: items [[câu, số thứ tự nhãn đúng]]
   {rows, …, xo:true}           như trên nhưng mỗi câu một ô xổ xuống, dùng khi nhãn dài
   {noi, items, why}            nối hai cột: items [[ô trái, ô phải ghép với nó]], tự xáo thứ tự
   tag: chữ trên nhãn của thẻ, thay cho nhãn có sẵn (không bắt buộc); có tag là thẻ giảng, xem xong bấm "Tiếp" mới sang bước sau
   goi: gợi ý hiện ra khi em chọn sai (pick và rows, không bắt buộc)
   {tap, items, why}            bấm từng nút để xem: items [[nút, nội dung hiện ra]]
   {lam, sim, why}              làm thử: sim(khung, xong) tự dựng nội dung trong khung, làm xong thì gọi xong() */
function chatLesson(L){
  const el=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(tag==='button')e.type='button';return e;};
  const mix=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait=ms=>new Promise(r=>setTimeout(r,calm?150:ms));
  const N=L.convs.length;
  const ASK='Học lại từ đầu? Tiến độ đã học sẽ bị xóa.';
  let prog=[],cur=0,ticket=0,an=false,truoc=null,hit={}; // truoc: tiến độ trước khi giáo viên mở khóa; hit["phần.bước"]: câu hỏi đó em trả lời đúng ngay lần đầu không
  try{const s=JSON.parse(localStorage.getItem(L.key));if(s){prog=Array.isArray(s.prog)?s.prog:[];cur=s.cur||0;hit=s.hit||{};truoc=s.truoc||null;}}catch(e){}
  // Bài thêm bước sau khi em đã học: phần đứng trước phần xa nhất em từng tới vẫn tính là xong, không khóa lại
  for(let i=Math.min(Math.max(cur,prog.reduce((m,v,i)=>v>0?i:m,0)),N-1)-1;i>=0;i--)prog[i]=Math.max(prog[i]||0,L.convs[i].steps.length);
  const save=()=>{try{localStorage.setItem(L.key,JSON.stringify({prog,cur,hit,truoc}));}catch(e){}};
  const done=i=>(prog[i]||0)>=L.convs[i].steps.length;
  const open=i=>i===0||done(i-1);

  document.body.innerHTML=`<div class="app">
  <aside class="side"><a class="back" href="../../../spark-lv1.html">⬅ Danh sách bài học</a><h1>${L.title}</h1>
    <div class="meter"><i></i></div><p class="count"></p><nav class="convs" aria-label="Các phần của bài"></nav>
    <button class="again">↺ Học lại từ đầu</button></aside>
  <main class="chat"><header class="top"><span class="ic"></span><div><h2></h2><small>● Bông đang trò chuyện với em</small></div><button type="button" class="an" hidden></button></header>
    <div class="feed" role="log" aria-live="polite"></div><footer class="dock"></footer></main></div>`;
  const $=s=>document.querySelector(s),feed=$('.feed'),dock=$('.dock');

  let top=false; // phần đã xong (hoặc đã mở khóa) thì xem từ đầu, không tự cuộn xuống cuối
  // Cuộn tới tin mới nhất; tin cao hơn khung (câu hỏi dài) thì dừng ở đầu tin để em thấy đề bài
  // (dùng offsetTop vì hiệu ứng "pop" của tin mới làm lệch getBoundingClientRect)
  const down=()=>{const m=feed.lastElementChild;if(top||!m)return;feed.scrollTop=Math.min(m.offsetTop+m.offsetHeight+40-feed.clientHeight,m.offsetTop-12);};
  const near=e=>{if(!top)e.scrollIntoView({block:'nearest'});};
  const say=(html,cls='',who='bot')=>{
    html=html.replace(/(<b class="term">[^<(]*)(\([^<]*\))/g,'$1<small>$2</small>'); // tên tiếng Anh: chữ phụ
    const m=el('div','msg '+who,(who!=='me'?'<img class="ava" src="../chat/bong.webp" alt="">':'')+`<div class="bubble ${cls}">${html}</div>`);
    feed.append(m);m.querySelectorAll('img').forEach(i=>i.addEventListener('load',down));down();return m;
  };
  const chip=t=>new Promise(r=>{const b=el('button','chip',t);b.onclick=()=>{dock.replaceChildren();r();};dock.replaceChildren(b);b.focus({preventScroll:true});});
  const burst=b=>{if(calm)return;for(let i=0;i<9;i++){const f=el('span','fx',['⭐','💖','👏','🎉','✨'][i%5]);f.style.cssText=`--x:${10+Math.random()*80}%;--dx:${Math.random()*80-40}px;animation-delay:${i*60}ms`;f.onanimationend=()=>f.remove();b.append(f);}};

  function side(){
    const n=L.convs.filter((c,i)=>done(i)).length;
    $('.an').hidden=!truoc;$('.an').textContent=an?'👀 Hiện đáp án':'🙈 Ẩn đáp án';
    $('.count').textContent=`Đã xong ${n}/${N} phần`;
    $('.meter i').style.width=n/N*100+'%';
    $('.convs').replaceChildren(...L.convs.map((c,i)=>{
      const st=done(i)?'<small>✓ Đã xong</small>':!open(i)?'<small>🔒 Chưa mở</small>':prog[i]?'<small>Đang học…</small>':'<small class="new">● Tin nhắn mới</small>';
      const b=el('button','conv'+(i===cur?' on':''),`<span class="ic">${c.icon}</span><span><b>${c.name}</b>${st}</span>`);
      b.disabled=!open(i);b.onclick=()=>go(i);if(i===cur)b.setAttribute('aria-current','true');return b;
    }));
    $('.convs').scrollLeft=$('.conv.on').offsetLeft-12; // điện thoại: danh sách cuộn ngang, đưa phần đang học vào tầm nhìn
  }

  /* Câu hỏi: bấm đúng thì xanh, sai thì rung đỏ để thử lại; tìm đủ đáp án đúng là xong. */
  function quiz(s,old){return new Promise(res=>{
    const ans=[].concat(s.a??[]);
    const tag=s.tag?s.tag:s.tap?'👆 Bấm từng nút để xem':s.lam?'💻 Em làm thử nhé':'❔ Câu hỏi'+(ans.length>1?` · chọn ${ans.length} đáp án`:'');
    const box=say(`<p class="tag">${tag}</p><p class="q">${s.pick||s.rows||s.noi||s.tap||s.lam}</p>`,'poll').lastChild;
    const tryMsg=el('p','try');tryMsg.setAttribute('role','status');
    let left=0,miss=0;
    const good=(b,after)=>{left++;b.dataset.ok=1;b.onclick=()=>{b.classList.add('ok');b.disabled=true;tryMsg.textContent='';after&&after();if(--left===0)fin();};};
    const chuaDung='Chưa đúng rồi, em thử lại nhé! 💪'+(s.goi?' Gợi ý: '+s.goi:'');
    const rung=b=>{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');};
    const bad=b=>{b.onclick=()=>{miss++;rung(b);tryMsg.textContent=chuaDung;};};
    if(s.lam){
      const g=el('div');box.append(g);s.sim(g,fin);
    }else if(s.noi){
      const g=el('div','noi','<svg aria-hidden="true"></svg><div></div><div></div>'),svg=g.firstChild,cot=[...g.querySelectorAll('div')],mau=['#6c4cf5','#e8590c','#0b7a55','#c2255c'],xong=[];
      let chon=null;left=s.items.length;box.append(g);
      const dai=ben=>Math.max(...s.items.map(x=>x[ben].replace(/<[^>]*>/g,'').length)),trai=Math.min(.63,Math.max(.4,dai(0)/(dai(0)+dai(1)))); // bên chữ dài được cột rộng hơn
      g.style.setProperty('--cot',`minmax(0,${trai}fr) minmax(0,${1-trai}fr)`);
      const ve=()=>{const o=g.getBoundingClientRect();svg.innerHTML=xong.map(([a,b],i)=>{const p=a.getBoundingClientRect(),q=b.getBoundingClientRect(),x=p.right-o.left,y=p.top+p.height/2-o.top,u=q.left-o.left,v=q.top+q.height/2-o.top,m=(x+u)/2;return `<path d="M${x} ${y}C${m} ${y} ${m} ${v} ${u} ${v}" stroke="${mau[i%4]}"/>`;}).join('');};
      const noiCach='☝️ Em hãy bấm một ô bên trái, rồi bấm ô ghép với nó ở bên phải nhé!';
      const nhac=t=>{const h=dock.querySelector('.hint');if(h){h.textContent=t||noiCach;h.classList.toggle('sai',!!t);}}; // nhắc ở thanh dưới: khung nối dài, dòng .try dễ khuất
      const bo=()=>{chon?.classList.remove('chon');chon?.setAttribute('aria-pressed','false');chon=null;g.removeAttribute('data-cho');};
      const ghep=(a,b)=>{const m=mau[xong.length%4];xong.push([a,b]);[a,b].forEach(x=>{x.classList.remove('no');x.classList.add('ok');x.style.borderColor=m;x.disabled=true;});ve();};
      cot.forEach((c,ben)=>mix(s.items.map((x,i)=>[x[ben],i])).forEach(([t,i])=>{
        const b=el('button','opt',`<span>${t}</span>`);b.dataset.cap=i;b.dataset.ben=ben;b.setAttribute('aria-pressed','false');c.append(b);
        b.querySelectorAll('img').forEach(x=>x.addEventListener('load',ve));
        b.onclick=()=>{
          nhac('');
          if(!chon||chon.dataset.ben===b.dataset.ben){const cu=chon;bo();if(cu===b)return;chon=b;b.classList.remove('no');b.classList.add('chon');b.setAttribute('aria-pressed','true');g.dataset.cho=1-ben;return;}
          const a=chon;bo();
          if(a.dataset.cap!==b.dataset.cap){miss++;rung(a);rung(b);nhac(chuaDung);return;}
          ben?ghep(a,b):ghep(b,a);if(--left===0)fin();
        };
      }));
      new ResizeObserver(ve).observe(g);
      if(old&&!an)s.items.forEach((_,i)=>ghep(...g.querySelectorAll(`[data-cap="${i}"]`)));
    }else if(s.hinh){
      const g=el('div','hinh',`<img src="img/${s.hinh}" alt="${s.alt||''}">`);box.append(g);g.firstChild.onload=down;
      s.o.forEach(([t,x,y,w,h],i)=>{const b=el('button','opt');b.setAttribute('aria-label',t);b.style.cssText=`left:${x}%;top:${y}%;width:${w}%;height:${h}%`;g.append(b);ans.includes(i)?good(b):bad(b);});
    }else if(s.pick){
      const g=el('div','opts');box.append(g);
      mix(s.o.map((t,i)=>[t,ans.includes(i)])).forEach(([t,ok],j)=>{const b=el('button','opt',`<span class="k">${'ABCDE'[j]}</span><span>${t}</span>`);g.append(b);ok?good(b):bad(b);});
    }else if(s.rows){
      mix(s.items).forEach(([t,k])=>{const r=el('div','row',`<p>${t}</p>`);box.append(r);
        if(s.xo){
          const c=el('select','xo','<option value="">Chọn đáp án</option>'+s.labels.map((l,i)=>`<option value="${i}">${l}</option>`).join(''));
          c.setAttribute('aria-label',r.textContent);c.dataset.dung=k;left++;r.append(c);
          c.onchange=()=>{
            if(c.value==='')return;
            if(+c.value!==k){miss++;c.value='';rung(c);tryMsg.textContent=chuaDung;near(tryMsg);return;}
            c.classList.remove('no');c.classList.add('ok');c.disabled=true;r.classList.add('ok');tryMsg.textContent='';near(r.nextElementSibling);if(--left===0)fin();
          };
          return;
        }
        s.labels.forEach((l,i)=>{const b=el('button','opt',l);r.append(b);i===k?good(b,()=>{r.classList.add('ok');r.querySelectorAll('.opt').forEach(x=>x.disabled=true);near(r.nextElementSibling);}):bad(b);});});
    }else{
      const g=el('div','opts tap');box.append(g);
      s.items.forEach(([t,r])=>{const b=el('button','opt',`<span>${t}</span>`);g.append(b);good(b,()=>{const v=el('span','rv',r);b.append(v);near(v);});});
    }
    box.append(tryMsg);
    function fin(){
      box.classList.add('done');box.querySelectorAll('.opt').forEach(x=>x.disabled=true);
      if(s.why)box.append(el('p','why','🎉 '+s.why));
      if(!old){burst(box);dock.replaceChildren();}
      near(box.lastChild);res(!miss);
    }
    if(old&&an)res(true); // ẩn đáp án: câu để trống, vẫn bấm thử được, không chặn bài
    else if(old&&s.noi)fin();
    else if(old&&s.lam)res(true); // xem lại: hộp thư vẫn làm thử lại được, không chặn bài
    else if(old&&s.xo)box.querySelectorAll('.xo').forEach(c=>{c.value=c.dataset.dung;c.onchange();});
    else if(old)box.querySelectorAll('[data-ok]').forEach(b=>b.click());
    else dock.innerHTML=`<p class="hint" role="status">☝️ Em hãy ${s.tap?s.tag?'lật hết các thẻ ở trên':'bấm hết các nút ở trên':s.lam?'đọc khung vàng ở trên rồi làm theo':s.noi?'bấm một ô bên trái, rồi bấm ô ghép với nó ở bên phải':s.xo?'bấm ô “Chọn đáp án” ở mỗi câu, rồi chọn câu đúng':'trả lời câu hỏi của Bông'} nhé!</p>`;
  });}

  function show(s,old){
    if(typeof s==='string')return say(s);
    if(s.img)return say(`<img src="img/${s.img}" alt="${s.alt||''}">${s.say?`<p>${s.say}</p>`:''}`,'pic');
    if(s.box)return say(s.box,'box '+(s.cls||''));
    if(s.me)return old?say(s.me,'','me'):chip(s.me).then(()=>say(s.me,'','me'));
    return quiz(s,old);
  }

  async function run(i){
    top=done(i);
    if(top)feed.scrollTo({top:0,behavior:'instant'});
    const my=++ticket,c=L.convs[i];
    for(let k=0;k<c.steps.length;k++){
      const s=c.steps[k],old=k<(prog[i]||0);
      if(!old&&!s.me){
        const t=say('<span class="dots"><i></i><i></i><i></i></span>','','bot typing');
        await wait(500+Math.min(String(typeof s==='string'?s:s.say||s.pick||s.rows||s.noi||s.tap||s.lam||'').length*10,900));
        t.remove();if(my!==ticket)return;
      }
      const r=await show(s,old);
      if(my!==ticket)return;
      if(!old){
        if(c.score&&(s.pick||s.rows||s.noi))hit[i+'.'+k]=r;
        prog[i]=k+1;save();side();
        // Thẻ kiến thức: chờ em đọc xong (trừ khi ngay sau là nút trả lời hoặc đã hết phần)
        const nx=c.steps[k+1];
        if((s.img||s.box||s.lam||s.tag)&&nx&&!nx.me){await chip('Tiếp ➜');if(my!==ticket)return;}
      }
    }
    let kq; // [số sao, đúng, tổng] của phần chấm điểm
    if(c.score){
      const ks=c.steps.flatMap((s,k)=>s.pick||s.rows||s.noi?[i+'.'+k]:[]),g=ks.filter(x=>hit[x]).length,n=ks.length;
      const sao=g>=n*.9?3:g>=n*.6?2:1;
      if(ks.every(x=>x in hit))kq=[sao,g,n],say(`<h3>${'⭐'.repeat(sao)}</h3><p>Em trả lời đúng ngay lần đầu <mark>${g}/${n} câu</mark>!${g<n?' Câu nào chưa chắc, em hãy xem lại phần học nhé.':' Tuyệt vời!'}</p>`,'box win');
    }
    if(i+1<N){await chip(`Sang phần tiếp: ${L.convs[i+1].icon} ${L.convs[i+1].name} ➜`);if(my===ticket)go(i+1);}
    else{
      const m=say(L.end,'box win');burst(m.lastChild);
      if(kq)guiSao(m,L.ma,L.ten,kq[0],undefined,{dung:kq[1],tong:kq[2]});
      // Máy chủ giữ lần gửi cao nhất, nên làm lại không sợ mất sao
      if(c.score)chip(`↺ Làm lại ${c.name}`).then(()=>redo(i));
      const b=el('button','again','Học từ đầu');b.onclick=askAgain;dock.prepend(b);
    }
  }

  function go(i){
    cur=i;save();side();
    $('.top .ic').textContent=L.convs[i].icon;$('.top h2').textContent=L.convs[i].name;
    feed.replaceChildren();dock.replaceChildren();run(i);
  }
  function again(){prog=[];hit={};truoc=null;an=false;go(0);}
  function redo(i){prog[i]=0;for(const k in hit)if(k.startsWith(i+'.'))delete hit[k];go(i);} // chỉ làm lại phần i
  const askAgain=()=>{if(confirm(ASK))again();};
  $('.again').onclick=askAgain;
  // Vẽ lại phần đang xem rồi trả về đúng chỗ đang cuộn (các bước cũ vẽ xong trước setTimeout)
  $('.an').onclick=()=>{const y=feed.scrollTop;an=!an;go(cur);setTimeout(()=>feed.scrollTo({top:y,behavior:'instant'}));};
  // Nút ẩn cho giáo viên: nhấp chuột phải 2 lần liền vào tựa bài (hoặc "Học lại từ đầu") để mở sẵn mọi phần và mọi nội dung; làm lần nữa thì về lại tiến độ đang học.
  let rc=-1e9;
  $('.side h1').oncontextmenu=$('.again').oncontextmenu=e=>{
    e.preventDefault();
    if(e.timeStamp-rc>=500){rc=e.timeStamp;return;}
    rc=-1e9;
    if(truoc){({prog,cur,hit}=truoc);truoc=null;an=false;}
    else{truoc={prog:[...prog],cur,hit:{...hit}};prog=L.convs.map(c=>c.steps.length);}
    go(cur);
  };
  while(cur>0&&!open(cur))cur--;
  go(Math.min(cur,N-1));
}
