/* Hộp thư tập của bài 34-35: chạy trong trang, không gửi gì ra ngoài.
   hopThu({thu, buoc}) trả về hàm sim(khung, xong) cho bước {lam, sim} của chat.js.
   thu: {den, gui, nhap, rac}, mỗi mục là [{ai, td, nd, moi, dc}] (moi: chưa đọc; dc: địa chỉ người gửi)
   buoc: làm lần lượt, mỗi lúc chỉ một việc được bấm:
     {n, a}          bấm nút có mã a (hoặc bấm đủ các mã trong mảng a, thứ tự nào cũng được)
     {n, go, goiY}   gõ địa chỉ người nhận, phải đúng như go
     {n, td}         gõ tiêu đề; td là tiêu đề gợi ý
     {n, chon}       chọn câu đưa vào thư: [[câu, lời nhắc nếu sai]]
     {n, gap}        chọn chỗ đặt chữ KHẨN CẤP, gửi, xem cô có thấy không; gap: các thư tới sau thư của em
   co: thư có sẵn trên máy cô Thương; có co thì bày hai màn hình cạnh nhau (màn hẹp: gửi xong mới chuyển sang máy cô) */
function hopThu({thu,buoc,soan,co}){
  const MUC={den:['📥','Hộp thư đến','(Inbox) chứa thư em nhận được từ người khác.'],gui:['📤','Đã gửi','(Sent) chứa thư em đã gửi đi.'],nhap:['📝','Thư nháp','(Drafts) chứa thư em viết dở, chưa gửi.'],rac:['🗑️','Thùng rác','(Trash) chứa thư đã bị xóa.']};
  const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,doi=ms=>new Promise(r=>setTimeout(r,calm?200:ms));
  return (khung,xong)=>{
    const ds={den:[],gui:[],nhap:[],rac:[],...JSON.parse(JSON.stringify(thu||{}))};
    const s={muc:'den',mo:-1,th:soan?{...soan}:null,co:co?.map(t=>({...t})),toi:false,nhin:-1};
    let k=0,con=null,loi='',tin='',sai=0,ban=false;
    khung.className='ht';
    const b=()=>buoc[k]||{};
    const duoc=()=>b().gap?['dat:to','dat:td','dat:nd',...(s.th?.the?['gui']:[])]:b().a?con||(con=[].concat(b().a)):[];
    const sang=a=>duoc().includes(a)?' sang':'';
    const nut=(a,html,cls='')=>`<button type="button" class="${cls}${sang(a)}" data-a="${a}">${html}</button>`;

    const docLai=a=>{const [v,i]=(a||'').split(':'),t=v==='mo'&&ds[s.muc][i];return !!t&&!t.moi&&!!t.nd;}; // thư đã đọc thì mở lại lúc nào cũng được
    const dong=(t,i,may)=>`<div class="ht-thu${t.moi?' moi':''}${may&&s.nhin===i?' nhin':''}">`+
      (may?`<div class="ht-dong"><b>${esc(t.ai)}</b><span>${esc(t.td)}</span></div>`:nut('mo:'+i,`<b>${esc(t.ai)}</b><span>${esc(t.td)}</span>`,'ht-dong'))+
      ((may?s.coMo:s.mo)===i?`<div class="ht-nd"><small>💌 ${!may&&s.muc==='gui'?'Em':esc(t.ai)} viết:</small>${esc(t.nd)}${!may&&t.dc?`<div class="ht-tl">${nut('traloi','↩️ Trả lời','ht-nut')}${nut('chuyen','↪️ Chuyển tiếp','ht-nut')}</div>`:''}</div>`:'')+'</div>';

    // Gõ vài chữ đầu thì hiện địa chỉ để chọn, như hộp thư thật; bộ gõ tiếng Việt lỡ thêm dấu vẫn nhận ra
    const goiDc=v=>{v=v.trim().toLowerCase();return v&&[v.replace(/ô/g,'oo'),v.normalize('NFD').replace(/[\u0300-\u036f]/g,'')].some(x=>b().go.startsWith(x))?`<button type="button" class="ht-nut sang" data-giup>📧 ${b().go}</button>`:'';};
    const CHO={to:'ô Đến',td:'ô Tiêu đề',nd:'nội dung thư'},THE='<button type="button" class="ht-the sang" data-the>KHẨN CẤP</button>';
    function thuMoi(){
      const t=s.th,o=b(),tha=m=>!o.gap?'':t.the===m?THE:`<button type="button" class="o-tha" data-a="dat:${m}" aria-label="Đặt KHẨN CẤP vào ${CHO[m]}"></button>`;
      const nhap=(ma,mau)=>`<form data-go="${ma}"><input class="sang" aria-label="${ma==='go'?'Địa chỉ người nhận':'Tiêu đề thư'}" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="60" value="${esc(t.dang||'')}" placeholder="${mau}"><button class="ht-nut chinh">Xong</button></form>`;
      const o1=o.go?nhap('go','Gõ địa chỉ thư')+`<div class="ht-goi" role="status">${goiDc(t.dang||'')}</div>`+(sai>1?`<button type="button" class="ht-nut" data-giup>Điền giúp em</button>`:''):`<span>${esc(t.to||'')}</span>`;
      const o2=o.td?nhap('td','Gõ tiêu đề')+`<button type="button" class="ht-nut" data-goiy>💡 ${esc(o.td)}</button>`:`${tha('td')}<span>${esc(t.td||'')}</span>`;
      return `<div class="ht-soan"><div class="ht-o" data-tha="to"><small>Đến (To)</small>${o1}${tha('to')}</div><div class="ht-o cc"><small>Cc</small><small>Bcc</small></div>
        <div class="ht-o" data-tha="td"><small>Tiêu đề (Subject)</small>${o2}</div>
        <div data-tha="nd"><div class="ht-nd">${t.nd.map(esc).join('\n')}</div>${tha('nd')}</div>
        ${o.chon?`<div class="ht-chon">${o.chon.map(([c],i)=>`<button type="button" class="ht-nut sang" data-chon="${i}">${esc(c)}</button>`).join('')}</div>`:''}
        ${nut('gui','Gửi ➤','ht-nut gui')}</div>`;
    }
    function ve(giuTay=true){
      const chua=ds.den.filter(t=>t.moi).length;
      const viec=`<div class="ht-viec" role="status"><b>${ban?tin:b().n||'🎉 Em làm xong rồi!'}</b>${tin&&!ban?`<p>${tin}</p>`:''}${loi?`<p class="loi">${loi}</p>`:''}</div>`;
      const mayCo=s.co
        &&`<div class="ht-man may-co"><section><h4>👩‍🏫 Máy của cô Thương · 📥 Hộp thư đến</h4>${s.co.map((t,i)=>dong(t,i,true)).join('')}${s.lai?'<button type="button" class="ht-nut chinh sang" data-lai>Thử chỗ khác</button>':''}</section></div>`;
      const mayEm=`<div class="ht-man${s.th?' dang-soan':''}">${s.co?'<h4>🧒 Máy của em</h4>':''}<nav aria-label="Hộp thư">${nut('soan','✏️ Soạn thư','ht-nut')}${Object.entries(MUC).map(([m,[ic,ten]])=>nut('muc:'+m,`${ic} ${ten}${m==='den'&&chua?` <em>${chua}</em>`:''}`,'ht-muc'+(!s.th&&s.muc===m?' on':''))).join('')}</nav>
          <section>${s.th?`<h4>Thư mới (New Message)</h4>${thuMoi()}`:`<h4>${MUC[s.muc][0]} ${MUC[s.muc][1]}</h4>${ds[s.muc].map((t,i)=>dong(t,i)).join('')||'<p class="ht-trong">Chưa có thư nào.</p>'}`}</section></div>`;
      khung.innerHTML=viec+(b().gap&&s.th?`<div class="khay">${s.th.the?`✓ Thẻ đang nằm ở ${CHO[s.th.the]}. Em bấm Gửi nhé!`:THE}</div>`:'')+(s.co?`<div class="hai${s.toi?' toi':''}">${mayEm}${mayCo}</div>`:mayEm);
      if(k>=buoc.length)khung.querySelectorAll('button').forEach(x=>x.disabled=!docLai(x.dataset.a));
      const the=khung.querySelector('.ht-the');
      if(the)choKeo(the,[...khung.querySelectorAll('[data-tha]')],q=>{s.th.the=q.dataset.tha;loi='';ve();});
      if(!giuTay)return;
      const e=khung.querySelector('input')||khung.querySelector('button.sang');
      e?.focus({preventScroll:true});e?.scrollIntoView({block:'nearest'}); // điện thoại: chỗ cần bấm luôn nằm trong màn
    }
    function tiep(){k++;con=null;loi='';sai=0;if(s.th)s.th.dang='';if(k>=buoc.length){ve(false);xong();}else ve();}
    const nhac=t=>{loi=t;ve();};

    function gui(){
      const t=s.th;
      ds.gui.unshift({ai:'Đến: '+t.to,td:t.td,nd:t.nd.join('\n')});s.th=null;tin='✅ Thư đã gửi.';
      if(s.co){s.muc='gui';s.mo=-1;s.toi=true;s.co.unshift({ai:'Minh, lớp 3A',td:t.td,nd:t.nd.join('\n'),moi:1});}
    }
    // Thư tới máy cô: in đậm, rồi cô tự mở ra đọc
    async function guiCo(){
      ban=true;gui();tin='Thư tới máy cô rồi! Chữ in đậm vì cô chưa đọc.';ve(false);await doi(2500);if(!khung.isConnected)return;
      s.nhin=0;tin='Cô thấy thư của em rồi…';ve(false);await doi(1300);if(!khung.isConnected)return;
      s.nhin=-1;s.coMo=0;s.co[0].moi=0;ban=false;tin='Cô đang đọc thư của em. Đọc rồi nên chữ hết in đậm.';tiep();
    }
    // Cảnh thư gấp: cô đọc hộp thư từ trên xuống; thư của em vừa tới thì có thêm mấy thư khác nên bị đẩy xuống
    async function guiGap(){
      const t=s.th,cho=t.the;
      if(cho==='to'){t.the='';return nhac('Thư không gửi được! Ô Đến chỉ để địa chỉ thư thôi.');}
      ban=true;loi='';
      gui();Object.assign(s.co[0],{td:(cho==='td'?'KHẨN CẤP: ':'')+t.td,nd:t.nd.join('\n')+(cho==='nd'?'\nKHẨN CẤP':'')});
      Object.assign(ds.gui[0],{td:s.co[0].td,nd:s.co[0].nd});s.cu=t;
      tin='Thư của em tới máy cô rồi!';ve(false);await doi(1500);if(!khung.isConnected)return;
      s.co.unshift(...b().gap.map(x=>({...x,moi:1})));
      tin='Có thêm thư khác vừa tới. Xem cô đọc tới đâu nhé…';ve(false);await doi(1500);
      const xem=async i=>{s.nhin=i;ve(false);await doi(1100);return khung.isConnected;};
      if(!await xem(0))return;
      if(cho==='td'){
        const n=b().gap.length;if(!await xem(n))return;
        s.coMo=n;s.co[n].moi=0;ban=false;tin='👩‍🏫 “Khẩn cấp à? Cô mở ngay!” Chưa mở thư, cô đã thấy tiêu đề rồi.';return tiep();
      }
      if(!await xem(1))return;
      ban=false;s.lai=true;tin='';nhac('Cô còn đang đọc các thư ở trên. Chữ KHẨN CẤP nằm bên trong, phải mở thư ra mới thấy.');
    }
    const LAM={
      soan(){s.th={to:'',td:'',nd:[]};tin='';},
      muc(m){s.muc=m;s.mo=-1;s.th=null;tin=`<b>${MUC[m][1]}</b> ${MUC[m][2]}`;},
      mo(i){s.mo=+i;ds[s.muc][i].moi=0;tin='';},
      traloi(){const t=ds.den[s.mo];s.th={to:t.dc,td:'Re: '+t.td,nd:[]};tin='Địa chỉ người gửi tự hiện ở ô Đến.';},
      chuyen(){const t=ds.den[s.mo];s.th={to:'',td:'Fwd: '+t.td,nd:['Thư của '+t.ai+':',t.nd]};tin='Nội dung thư có sẵn rồi. Ô Đến còn trống.';},
      gui
    };
    khung.onclick=e=>{
      const n=e.target.closest('button');if(!n||ban)return;
      const d=n.dataset;
      if('lai' in d){s.co=co.map(t=>({...t}));s.toi=false;s.nhin=-1;s.lai=false;s.th={...s.cu,the:''};ds.gui=[];s.muc='den';loi='';return ve();}
      if('goiy' in d){s.th.td=b().td;return tiep();}
      if('giup' in d){s.th.to=b().go;return tiep();}
      if(d.chon){const [c,l]=b().chon[d.chon];if(l)return nhac(l);s.th.nd.push(c);tin='';return tiep();}
      if('the' in d)return nhac('Em kéo thẻ thả vào lá thư, hoặc chạm vào một ô nét đứt nhé!');
      if(!d.a)return;
      if(!duoc().includes(d.a)&&docLai(d.a)){s.mo=+d.a.split(':')[1];loi='';return ve();}
      if(!duoc().includes(d.a))return nhac('Chưa phải chỗ này. Em bấm vào chỗ đang sáng nhé!');
      const [viec,x]=d.a.split(':');loi='';
      if(viec==='dat'){s.th.the=x;return ve();}
      if(b().gap)return guiGap();
      if(viec==='gui'&&s.co)return guiCo();
      LAM[viec](x);con=con.filter(v=>v!==d.a);
      con.length?ve():tiep();
    };
    khung.oninput=()=>{const g=khung.querySelector('.ht-goi');if(!g)return;g.innerHTML=goiDc(khung.querySelector('input').value);g.firstChild?.scrollIntoView({block:'nearest'});};
    khung.onsubmit=e=>{
      e.preventDefault();
      const v=e.target.querySelector('input').value.trim();s.th.dang=v;
      if(e.target.dataset.go==='td'){if(v.length<4)return nhac('Tiêu đề nên nói rõ thư về chuyện gì. Em gõ lại hoặc bấm 💡 nhé.');s.th.td=v;return tiep();}
      // Bộ gõ Telex đổi "school" thành "schôl": vẫn tính là đúng
      const dc=v.toLowerCase().replace(/ô/g,'oo');
      if(dc!==b().go){sai++;return nhac(!v?'Ô Đến còn trống. Em gõ địa chỉ vào nhé.':!v.includes('@')?'Địa chỉ thư phải có kí hiệu @. Em xem lại nhé.':'Chưa đúng địa chỉ. Sai một chữ là thư không tới được đâu!');}
      s.th.to=dc;tiep();
    };
    ve(false);
  };
}

/* Chạm để học: bấm lần lượt từng phần đang sáng để nghe giảng, rồi trả lời ngay trên chính các phần đó.
   phan: [[tên, nội dung hiện sẵn, lời giảng]]; hoi: [[câu hỏi, số thứ tự phần đúng]]; kieu: cách bày các phần, 'ngang' | 'hop' (màn hình hộp thư) | 'soan' (cửa sổ Thư mới).
   Lúc giảng thẻ màu xanh lá, lúc đố thẻ màu tím như câu hỏi, để học sinh không lẫn hai việc. */
function chamHoc({phan,hoi,kieu=''}){
  return (khung,xong)=>{
    let i=0,h=-1,loi='',cuoi=-1,dung=-1; // i: phần đang chờ bấm; h: câu đang hỏi (-1: còn đang giảng); dung: phần vừa trả lời đúng, dừng lại khen rồi mới sang câu sau
    khung.className='ht';
    // nhãn giảng nằm ngoài hình, nối vào từng phần: [các nhãn phía trên, các nhãn phía dưới]; kiểu khác thì một cột bên phải
    const [tren,duoi]={ngang:[[],[0,1,2]],hop:[[2,0,1],[3,4]]}[kieu]||[[],phan.map((_,k)=>k)];
    // đường nối từ nhãn tới phần của nó; màn hẹp không đủ chỗ thì nhãn ẩn, lời giảng hiện ở khung vàng
    function keo(){
      const g=khung.querySelector('.so-do'),o=g.getBoundingClientRect();
      g.querySelector('svg').innerHTML=[...g.querySelectorAll('.nhan.hien')].map(n=>{
        const a=n.getBoundingClientRect(),b=g.querySelector(`[data-k="${n.dataset.n}"]`).getBoundingClientRect();if(!a.width)return'';
        let p,q;
        if(a.left>=b.right){p=[a.left,a.top+a.height/2];q=[b.right,b.top+b.height/2];}
        else{const c=a.left+a.width/2,xuong=a.top>=b.bottom-1;p=[c,xuong?a.top:a.bottom];q=[Math.max(b.left+14,Math.min(b.right-14,c)),xuong?b.bottom:b.top];}
        const [x1,y1,x2,y2]=[p[0]-o.left,p[1]-o.top,q[0]-o.left,q[1]-o.top];
        return `<path d="M${x1} ${y1}L${x2} ${y2}"/><circle cx="${x2}" cy="${y2}" r="5"/>`;}).join('');
    }
    const the=khung.closest('.poll'),nhan=the.querySelector('.tag'),nhanHoc=nhan.textContent;
    function ve(tay=true){
      const het=h>=hoi.length,giang=h<0,khen=dung>=0;
      the.classList.toggle('hoc',giang);nhan.textContent=giang?nhanHoc:`❔ Bông đố em · câu ${Math.min(h+1,hoi.length)}/${hoi.length}`;
      const dau=!giang?`❓ ${hoi[Math.min(h,hoi.length-1)][0]}`:cuoi<0?'👀 Phần đang sáng dùng để làm gì? Em chạm vào để xem nhé!':`${phan[cuoi][0]}: ${phan[cuoi][2]}`;
      const hien=k=>giang?k<i:het||k===dung,nhan1=k=>`<p class="nhan${hien(k)?' hien':''}${giang&&k===cuoi?' vua':''}" data-n="${k}"><b>${phan[k][0]}</b>${khen&&!het?'':': '+phan[k][2]}</p>`;
      khung.innerHTML=`<div class="ht-viec" role="status"><b${giang&&cuoi>=0?' class="hep"':''}>${dau}</b>${giang&&cuoi>=0&&!loi?`<p>${i<phan.length?'👆 Em chạm tiếp vào phần đang sáng nhé!':'👏 Em xem hết rồi. Em nhớ được bao nhiêu?'}</p>`:''}${!giang&&!khen&&!loi?'<p>👆 Em chạm vào phần đó trong hình nhé!</p>':''}${loi?`<p class="loi">${loi}</p>`:''}</div><div class="so-do ${kieu||'dong'}"><svg aria-hidden="true"></svg>${tren.length?`<div class="nhans tren">${tren.map(nhan1).join('')}</div>`:''}<div class="cham ${kieu}">${kieu==='soan'?'<p class="ht-cua">Thư mới (New Message)<i aria-hidden="true">— ⤢ ✕</i></p>':''}`+
        phan.map(([,nd],k)=>`<button type="button" data-k="${k}"${!giang&&!khen&&k===hoi[h][1]?' data-ok':''} class="${giang&&k===i?'sang':''}${giang&&k===cuoi?' vua':''}${k===dung?' dung':''}"${khen?' disabled':''}><span>${nd}</span></button>`).join('')+
        `</div><div class="nhans">${duoi.map(nhan1).join('')}</div></div>${giang&&i===phan.length?'<button type="button" class="ht-nut chinh sang" data-do>Bông đố em nhé! ➜</button>':''}`+
        (khen?`<div class="ht-khen" role="status"><b>🎉 Đúng rồi! Đây là “${phan[dung][0]}”: ${phan[dung][2]}</b>${het?'':'<button type="button" class="ht-nut chinh sang" data-sau>Câu tiếp theo ➜</button>'}</div>`:'');
      keo();
      const goi=document.querySelector('.dock .hint');if(goi&&!het)goi.textContent=giang?i<phan.length?'☝️ Em hãy chạm vào phần đang sáng nhé!':'☝️ Em bấm “Bông đố em nhé!” để trả lời câu hỏi.':khen?'☝️ Em bấm “Câu tiếp theo” nhé!':'☝️ Em hãy chạm vào phần em chọn ở hình trên nhé!';
      if(tay){const e=khung.querySelector('.sang')||khung.querySelector('button');e?.focus({preventScroll:true});(e?.closest('.ht-khen')||e)?.scrollIntoView({block:'nearest'});}
    }
    khung.onclick=e=>{
      const n=e.target.closest('button');if(!n)return;
      loi='';
      if('do' in n.dataset){h=0;return ve();}
      if('sau' in n.dataset){h++;dung=-1;return ve();}
      const k=+n.dataset.k;
      if(h<0){ // đang giảng: phần đã học thì xem lại được, phần chưa tới thì chỉ về chỗ đang sáng
        if(k<=i){cuoi=k;if(k===i)i++;}else loi='Em chạm vào chỗ đang sáng trước nhé!';
        return ve();
      }
      if(k!==hoi[h][1]){loi=`Đây là “${phan[k][0]}”: ${phan[k][2]} Em tìm lại nhé!`;return ve();}
      dung=k;
      if(h<hoi.length-1)return ve();
      h++;ve(false);xong();
    };
    ve(false);new ResizeObserver(keo).observe(khung);
  };
}

/* Trả lời lần lượt từng câu, hình phía trên đổi theo câu vừa chọn.
   cau: [[câu hỏi, [[lựa chọn, lời nhắc nếu sai, thêm]], lời giải thích khi đúng]]
   man({n, khen, chon}): HTML của hình; n: câu đang hỏi, khen: vừa trả lời đúng, chon: lựa chọn vừa bấm */
function tungCau(cau,man,cls=''){
  return (khung,xong)=>{
    let n=0,chon=null,khen=false;khung.className='ht';
    const ve=(tay=true)=>{
      const [hoi,o,sao]=cau[n],loi=chon&&!khen?chon[1]:'',het=khen&&n===cau.length-1;
      khung.innerHTML=`<div class="ht-viec" role="status"><b>❓ ${hoi}</b>${loi?`<p class="loi">${loi}</p>`:''}</div>${man({n,khen,chon})}
        ${khen?`<div class="ht-khen" role="status"><b>🎉 Đúng rồi! ${sao}</b>${het?'':'<button type="button" class="ht-nut chinh sang" data-sau>Câu tiếp theo ➜</button>'}</div>`
          :`<div class="mk-nut ${cls}">${o.map(([t],i)=>`<button type="button" class="ht-nut sang" data-chon="${i}">${t}</button>`).join('')}</div>`}`;
      if(tay){const e=khung.querySelector('.sang');e?.focus({preventScroll:true});(e?.closest('.ht-khen')||e)?.scrollIntoView({block:'nearest'});}
    };
    khung.onclick=e=>{
      const b=e.target.closest('button');if(!b)return;
      if('sau' in b.dataset){n++;khen=false;chon=null;return ve();}
      chon=cau[n][1][b.dataset.chon];khen=!chon[1];
      if(!khen||n<cau.length-1)return ve();
      ve(false);xong();
    };
    ve(false);
  };
}

/* Đổi mật khẩu cho khó đoán: Cáo đoán thử nên thấy ngay vì sao đúng, vì sao sai */
const luyenMatKhau=(()=>{
  const SAI='Cáo vẫn đoán ra. Em thử lại nhé!',CU=['meo','Meo7','Meo7#'],MOI=[[0,3],[4],[5,6,7]];
  return tungCau([
    ['Mật khẩu nào khó đoán hơn “meo”?',[['meomeo',SAI,'“Lại meo à? Mình đoán ra ngay!”'],['Meo7','','“Ơ, có cả chữ HOA với số!”']],'“Meo7” có thêm chữ HOA và số.'],
    ['Cáo sắp đoán ra “Meo7” rồi! Đổi thành mật khẩu nào thì khó hơn?',[['Meo7#','','“Dấu gì lạ vậy?”'],['Meo77',SAI,'“Thêm một số 7 nữa thôi à? Dễ!”']],'# là kí tự đặc biệt. Các kí tự đặc biệt khác: @ ! ?'],
    ['Mật khẩu càng dài càng khó đoán. Mật khẩu nào đủ 8 kí tự?',[['Meo7#b',SAI,'“Mới có 6 kí tự, mình đoán một lúc là ra!”'],['Meo7#bay','','“Mình chịu thua rồi!”']],'“Meo7#bay” có đủ 8 kí tự.']
  ],({n,khen,chon})=>{
    const mk=chon?chon[0]:CU[n],cao=chon?chon[2]:n?'“Mình đang đoán tiếp đây…”':'“Mình đoán là meo. Đúng luôn!”';
    return `<div class="mk${khen&&n===2?' chac':''}"><div class="mk-o" role="img" aria-label="Mật khẩu ${mk}">${[...mk.padEnd(8)].map((c,i)=>`<b class="${khen&&MOI[n].includes(i)?'moi':''}">${c.trim()}</b>`).join('')}</div><p role="status">🦊 ${cao}</p></div>`;
  });
})();

/* Màn hình đăng nhập tập: chỉ chọn đáp án, không có ô gõ để học sinh khỏi lỡ gõ mật khẩu thật */
const dangNhap=tungCau([
  ['Hộp thư cần biết em là ai. Ô Email điền gì?',[['Meo7#bay','Đây là mật khẩu. Để ở ô Email thì ai đứng cạnh cũng đọc được!'],['minh@school.com']],'Ô Email điền địa chỉ thư của mình.'],
  ['Ai cũng có thể biết địa chỉ thư của Minh. Ô Mật khẩu điền gì để hộp thư tin đúng là Minh?',[['Meo7#bay'],['minh@school.com','Địa chỉ thư thì ai cũng biết. Cần điều chỉ mình Minh biết.']],'Chỉ mình Minh biết mật khẩu này.'],
  ['Vì sao mật khẩu hiện thành dấu chấm ●●●?',[['Vì Minh điền sai','Minh điền đúng rồi. Em nghĩ xem, nếu có người đứng cạnh thì sao?'],['Để người đứng cạnh không đọc được']],'Dấu chấm giúp giữ bí mật mật khẩu.'],
  ['Điền xong cả hai ô rồi. Minh dùng nút nào để vào hộp thư?',[['Đăng nhập (Sign in)'],['Đăng ký (Sign up)','Đăng ký là tạo tài khoản mới. Minh có tài khoản rồi mà.']],'Đăng nhập là mở hộp thư mình đã có.']
],({n,khen})=>{
  const xong=k=>n>k||n===k&&khen,o=(ten,k,nd)=>`<p class="dn-o${n===k?' dang':''}"><small>${ten}</small><b>${xong(k)?nd:''}</b></p>`;
  return `<div class="dn">${xong(3)?'<h4>📬 Chào Minh!</h4><p>Hộp thư của em mở rồi.</p>'
    :`<h4>🔐 Đăng nhập hộp thư</h4>${o('Email',0,'minh@school.com')}${o('Mật khẩu (Password)',1,'<span aria-label="Mật khẩu đã che">●●●●●●●●</span>')}<p class="dn-nut">${n===3?'<button type="button" class="sang" data-chon="1">Đăng ký</button><button type="button" class="sang chinh" data-chon="0">Đăng nhập</button>':'<span>Đăng ký</span><span class="chinh">Đăng nhập</span>'}</p>`}</div>`;
},'chu');

/* Kéo từng mảnh thả vào ô của nó; bấm mảnh rồi bấm ô cũng được (bàn phím, bé chưa quen kéo).
   o: [[tên ô, mảnh đúng, lời giảng về mảnh]] */
function keoTha(o){
  return (khung,xong)=>{
    let chon=null,con=o.length;
    const thuTu=o.map((_,i)=>[Math.random(),i]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
    if(thuTu.every((v,i)=>v===i))thuTu.reverse(); // đừng bày sẵn đúng thứ tự
    khung.className='ht';
    khung.innerHTML=`<div class="ht-viec" role="status"><b>🧩 Em kéo từng mảnh thả vào ô đúng nhé!</b><p class="loi"></p></div><div class="ghep"><div class="ghep-o">${o.map(([ten],i)=>`<div><small>${ten}</small><button type="button" data-o="${i}" aria-label="Ô ${ten}"></button></div>`).join('')}</div><div class="ghep-m">${thuTu.map(i=>`<button type="button" data-m="${i}" aria-pressed="false">${o[i][1]}</button>`).join('')}</div></div>`;
    const loi=khung.querySelector('.loi'),cacO=[...khung.querySelectorAll('[data-o]')];
    const lay=m=>{chon?.setAttribute('aria-pressed','false');chon=m;m?.setAttribute('aria-pressed','true');};
    function tha(m,q){
      lay(null);const i=+m.dataset.m;
      if(+q.dataset.o!==i){loi.textContent=`“${o[i][1]}” ${o[i][2]} Em thử ô khác nhé!`;return;}
      loi.textContent='';q.textContent=o[i][1];q.disabled=true;q.setAttribute('aria-label',`Ô ${o[i][0]}: ${o[i][1]}`);q.classList.add('dung');
      m.disabled=true;m.classList.add('het');
      if(--con===0)xong();
    }
    khung.querySelectorAll('[data-m]').forEach(m=>choKeo(m,cacO,q=>tha(m,q),()=>lay(chon===m?null:m)));
    cacO.forEach(q=>q.onclick=()=>{if(chon)tha(chon,q);else loi.textContent='Em chọn một mảnh ở dưới trước nhé!';});
  };
}
/* Cho kéo m thả vào một trong các ô cacO: thả trúng thì gọi tha(ô); bấm mà không kéo thì gọi bam() */
function choKeo(m,cacO,tha,bam){
  let x=0,y=0,giu=false,daKeo=false;
  const buong=()=>{giu=false;m.classList.remove('bay');m.style.transform='';cacO.forEach(q=>q.classList.remove('tren'));};
  const trong=(e,them)=>cacO.find(q=>{const b=q.getBoundingClientRect();return !q.disabled&&e.clientX>=b.left&&e.clientX<=b.right&&e.clientY>=b.top-them&&e.clientY<=b.bottom+them;});
  const duoi=e=>trong(e,0)||trong(e,20); // nới 20px cho bé thả lệch
  m.onpointerdown=e=>{if(e.button)return;x=e.clientX;y=e.clientY;giu=true;daKeo=false;m.setPointerCapture(e.pointerId);};
  m.onpointermove=e=>{
    if(!giu||!daKeo&&Math.hypot(e.clientX-x,e.clientY-y)<6)return;
    daKeo=true;m.classList.add('bay');m.style.transform=`translate(${e.clientX-x}px,${e.clientY-y}px)`;
    const q=duoi(e);cacO.forEach(v=>v.classList.toggle('tren',v===q));
  };
  m.onpointerup=e=>{if(!giu)return;const q=daKeo&&duoi(e);buong();if(q)tha(q);};
  m.onpointercancel=buong;
  m.onclick=e=>{if(daKeo){daKeo=false;e.stopPropagation();return;}bam?.();};
}
