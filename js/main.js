const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)],G=document.documentElement,kep=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
/* mục đang xem ở cột trái */
const L=$$('aside nav a'),PH=L.map(a=>$(a.getAttribute('href')));let ch=0;const vet=$('.vet'),vong=$('.vong circle');
function theo(){ch=0;vong.style.strokeDashoffset=1-kep(scrollY/(G.scrollHeight-innerHeight||1));let k=-1;PH.forEach((e,i)=>{if(e.getBoundingClientRect().top<innerHeight*.4)k=i});if(innerHeight+scrollY>=G.scrollHeight-4)k=L.length-1;L.forEach((a,i)=>i===k?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));vet.style.opacity=+(k>=0);if(k>=0)vet.style.transform=`translateY(${L[k].offsetTop}px)`}
addEventListener('scroll',()=>{ch||(ch=requestAnimationFrame(theo))},{passive:true});addEventListener('resize',theo);theo();
/* lọc bài tập */
const Lo=$$('[data-loc]'),T=$$('.the'),TINH=matchMedia('(prefers-reduced-motion:reduce)').matches;
Lo.forEach(b=>b.onclick=()=>{const k=b.dataset.loc;Lo.forEach(x=>x.setAttribute('aria-pressed',x===b));const truoc=new Map(T.filter(t=>!t.hidden).map(t=>[t,t.getBoundingClientRect()]));T.forEach(t=>t.hidden=k!=='tat-ca'&&t.dataset.nhom!==k);const con=T.filter(t=>!t.hidden);$('#bao').textContent=`Đang hiện ${con.length} bài`;
  T.forEach(t=>t.classList.add('vao','xong'));if(!TINH)con.forEach((t,i)=>{const a=truoc.get(t),r=t.getBoundingClientRect();t.animate(a?[{transform:`translate(${a.left-r.left}px,${a.top-r.top}px)`},{transform:'none'}]:[{opacity:0,transform:'scale(.86)'},{opacity:1,transform:'none'}],{duration:480,delay:a?0:i*60,fill:'backwards',easing:'cubic-bezier(.16,1,.3,1)'})})});
/* bấm chỗ nào trên thẻ cũng mở bài */
T.forEach(t=>t.addEventListener('click',e=>{if(!e.target.closest('button')&&!getSelection().toString())$('h3 button',t).click()}));
/* hiện dần khi cuộn tới */
const CHUOT=matchMedia('(hover:hover) and (pointer:fine)').matches&&!TINH;
if(!TINH){$$('.so div,.ke,.chan-dung,.hang>div,.dau-muc,.the,.ba div,.ket').forEach(e=>{e.dataset.r='';e.style.setProperty('--i',e.matches('.the')?[...e.parentNode.children].indexOf(e)%2:e.matches('.so div,.hang>div,.ba div')?[...e.parentNode.children].indexOf(e):0)});
  const dem=e=>{const n=+e.textContent,t0=performance.now();(function f(t){const k=kep((t-t0)/1100);e.textContent=Math.round(n*(1-(1-k)**3));k<1&&requestAnimationFrame(f)})(t0)};
  const io=new IntersectionObserver(E=>E.forEach(x=>{if(!x.isIntersecting)return;const e=x.target;io.unobserve(e);e.classList.add('vao');const s=$('dd',e);if(e.matches('.so div'))dem(s)}),{rootMargin:'0px 0px -8% 0px'});$$('[data-r]').forEach(e=>io.observe(e))}
/* sóng âm: gợn theo con trỏ, ngủ khi khuất màn hình */
const ngu=new IntersectionObserver(E=>E.forEach(x=>x.target.classList.toggle('ngu',!x.isIntersecting)));
$$('.song-am').forEach(s=>{ngu.observe(s);if(TINH||s.matches('.nho-hon'))return;const V=[...s.children];let x=-1,cho=0,r;
  const ve=()=>{cho=0;V.forEach((v,i)=>{if(x<0){v.style.transform='';return}const d=(i+.5)/V.length-x,g=Math.exp(-d*d*150);v.style.transform=g>.02?`scaleY(${1+g*.75})`:''})};
  s.addEventListener('pointerenter',()=>r=s.getBoundingClientRect());s.addEventListener('pointermove',e=>{r=r||s.getBoundingClientRect();x=(e.clientX-r.left)/r.width;cho||(cho=requestAnimationFrame(ve))});s.addEventListener('pointerleave',()=>{x=-1;cho||(cho=requestAnimationFrame(ve))});
  s.addEventListener('click',e=>{const c=(e.clientX-s.getBoundingClientRect().left)/s.clientWidth*V.length;V.forEach((v,i)=>v.animate([{},{transform:'scaleY(1.7)',offset:.35},{}],{duration:620,delay:Math.abs(i-c)*14,easing:'ease-out'}))})});
/* nút loang màu từ chỗ con trỏ */
$$('.nut,.nho').forEach(b=>b.addEventListener('pointerenter',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--x',e.clientX-r.left+'px');b.style.setProperty('--y',e.clientY-r.top+'px')}));
if(CHUOT){
  /* thẻ nghiêng, đốm sáng và nhãn đi theo con trỏ */
  const tro=$('#tro');let tx=0,ty=0,x=0,y=0,chay=0;const di=()=>{x+=(tx-x)*.22;y+=(ty-y)*.22;tro.style.transform=`translate(${x}px,${y}px)`;chay=Math.abs(tx-x)+Math.abs(ty-y)>.3?requestAnimationFrame(di):0};
  T.forEach(t=>{const den=document.createElement('i');den.className='den';t.prepend(den);let r,cho=0,e;
    const ve=()=>{cho=0;r=r||t.getBoundingClientRect();const px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;t.style.transform=`rotateX(${(.5-py)*5}deg) rotateY(${(px-.5)*7}deg) translateZ(14px)`;den.style.transform=`translate(${e.clientX-r.left}px,${e.clientY-r.top}px)`};
    t.addEventListener('pointerenter',v=>{r=t.getBoundingClientRect();t.classList.add('nghieng');x=tx=v.clientX;y=ty=v.clientY;tro.style.transform=`translate(${x}px,${y}px)`});
    t.addEventListener('pointermove',v=>{e=v;t.classList.add('nghieng');tx=v.clientX;ty=v.clientY;tro.classList.toggle('hien',!v.target.closest('.nho'));cho||(cho=requestAnimationFrame(ve));chay||(chay=requestAnimationFrame(di))});
    t.addEventListener('pointerleave',()=>{cancelAnimationFrame(cho);cho=0;t.classList.remove('nghieng');t.style.transform='';tro.classList.remove('hien')});
    addEventListener('scroll',()=>{if(t.classList.contains('nghieng')){t.classList.remove('nghieng');t.style.transform='';tro.classList.remove('hien');r=null;cancelAnimationFrame(cho);cho=0}},{passive:true})});
  /* ảnh chân dung trôi nhẹ ngược hướng con trỏ */
  const cd=$('.chan-dung'),an=$('img',cd);cd.addEventListener('pointermove',e=>{const r=cd.getBoundingClientRect();an.style.translate=`${(.5-(e.clientX-r.left)/r.width)*5}% ${(.5-(e.clientY-r.top)/r.height)*4}%`});cd.addEventListener('pointerleave',()=>an.style.translate='')}
/* đọc bài ngay trên trang */
const BC=[0, [15, "Bài 1. Thao tác với tệp và thư mục", 1812], [3, "Bài 2. Đánh giá độ tin cậy của nguồn học thuật", 1812], [6, "Bài 3. Thử ba cấp độ câu lệnh với ChatGPT", 1812], [5, "Bài 4. Làm việc nhóm trực tuyến", 1979], [6, "Bài 5. Sáng tạo nội dung với AI tạo sinh", 1812], [5, "Bài 6. Sử dụng AI có trách nhiệm", 1812]];
const doc=$('#doc'),kh=$('.cuon-trang',doc),CO=[.6,.8,1,1.25,1.5,2],zb=$$('[data-co]',doc);let m=2,cho=0;
const dem=()=>{cho=0;const g=kh.getBoundingClientRect(),y=g.top+g.height*.4,T=[...kh.children];let n=1;T.forEach((t,i)=>{if(t.getBoundingClientRect().top<=y)n=i+1});$('.thanh b',doc).textContent=kh.scrollTop+kh.clientHeight>=kh.scrollHeight-4?T.length:n};
kh.addEventListener('scroll',()=>{cho||(cho=requestAnimationFrame(dem))},{passive:true});
const phong=c=>{const cu=CO[m];m=kep(c,0,CO.length-1);const y=kh.scrollTop+kh.clientHeight/2;kh.style.setProperty('--co',CO[m]);kh.scrollTop=y*CO[m]/cu-kh.clientHeight/2;kh.scrollLeft=(kh.scrollWidth-kh.clientWidth)/2;zb[0].disabled=!m;zb[1].disabled=m===CO.length-1};
zb.forEach(b=>b.onclick=()=>phong(m+ +b.dataset.co));
const AI={5:['Infographic: AI trong thiết kế kiến trúc',413,1031],6:['Infographic: Sử dụng AI có trách nhiệm',535,714]};
const tao=(src,alt,w,h,gap)=>{const e=new Image(w,h);e.loading=gap?'eager':'lazy';e.alt=alt;e.src=src;return e};
function mo(k,anh){const[n,t,h]=BC[k],a=anh&&AI[k];$('h2',doc).textContent=a?a[0]:t;$('.thanh span',doc).textContent=a?1:n;$('.nut-thanh a',doc).href=`assets/pdf/bai-${k}.pdf`;
  kh.replaceChildren(...(a?[tao(`assets/infographic-${k}.webp`,a[0],a[1],a[2],1)]:Array.from({length:n},(_,i)=>tao(`assets/trang/b${k}-${i+1}.webp`,`${t}, trang ${i+1}`,1400,h,i<2))));a&&kh.firstChild.classList.add('rieng');
  doc.showModal();G.style.overflow='hidden';phong(2);kh.scrollTop=0;kh.focus({preventScroll:true});dem()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-doc]');b&&mo(+b.dataset.doc,'anh' in b.dataset)});
doc.addEventListener('click',e=>{if(e.target===doc||e.target.closest('[data-dong]'))doc.close()});
doc.addEventListener('close',()=>{if(doc.open)return;G.style.overflow='';kh.replaceChildren()});
/* báo cáo mở bung ra từ thẻ vừa bấm */
document.addEventListener('click',e=>{const b=e.target.closest('[data-doc]'),d=$('#doc');if(!b||TINH||!d.open)return;$('#tro').classList.remove('hien');const a=$('.anh',b.closest('.the')).getBoundingClientRect(),r=d.getBoundingClientRect(),k=v=>Math.max(0,v)+'px';
  d.animate([{clipPath:`inset(${k(a.top-r.top)} ${k(r.right-a.right)} ${k(r.bottom-a.bottom)} ${k(a.left-r.left)} round 8px)`,opacity:.3},{opacity:1,offset:.3},{clipPath:'inset(0px 0px 0px 0px round 12px)',opacity:1}],{duration:620,easing:'cubic-bezier(.7,0,.15,1)'})});
