const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)],TINH=matchMedia('(prefers-reduced-motion:reduce)').matches,G=document.documentElement,kep=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),em=t=>t*t*(3-2*t);
/* bốt điện thoại: cuộn thì xoay thẳng lại, mở cửa, rồi đi vào trong */
const dau=$('#dau'),san=$('.san'),canh=$('.canh'),bot=$('.bot'),cua=$('.canh-cua.mo'),ten=$('.ten'),mando=$('.man-do'),nen=$('.nen'),bong=$('.bong'),P=1500;
let vw=1,vh=1,W=1,X=0,Y=0,D=1,qx=0,qy=0,mx=0,my=0,xin=0;
function do1(){vw=G.clientWidth;vh=san.offsetHeight;W=canh.offsetWidth;const doc=vw<=900||vw/vh<1;X=doc?(vw-W)/2:vw*.72-W/2;Y=doc?vh*.985-W*2.35-vh*.02:(vh-W*2.35)*.5;D=Math.max(1,dau.offsetHeight-vh);ve()}
function ve(){xin=0;const p=TINH?0:kep(scrollY/D),v=em(kep((p-.3)/.62)),x=em(kep(p/.34)),m=em(kep((p-.06)/.36));
  mx+=(qx-mx)*.12;my+=(qy-my)*.12;
  /* đích: khuôn mặt trong ảnh nằm giữa màn hình */
  const phong=Math.max(vw/W*.98,1.6),z=(P+W-P/phong)*v,tx=X+((vw-W)/2-X)*v,ty=Y+(vh/2-W*2.35*.46-Y)*v;
  canh.style.transform=`translate3d(${tx}px,${ty}px,${z}px) rotateX(${-my*2*(1-v)}deg) rotateY(${(-27+mx*9)*(1-x)}deg)`;
  cua.style.transform=`rotateY(${(TINH?0:m*112)+(1-m)*2}deg)`;
  ten.style.opacity=1-kep((p-.05)/.2);ten.style.visibility=p>.26?'hidden':'';ten.style.translate=`${-p*160}px 0`;bong.style.opacity=1-kep(p/.35);
  nen.style.transform=`translate3d(${-mx*14}px,${-my*8}px,0)`;mando.style.opacity=em(kep((p-.86)/.13));
  if(p<1&&(Math.abs(qx-mx)>.004||Math.abs(qy-my)>.004))hen()}
const hen=()=>{xin||(xin=requestAnimationFrame(ve))};
if(!TINH&&matchMedia('(hover:hover)').matches)san.addEventListener('pointermove',e=>{qx=e.clientX/vw*2-1;qy=e.clientY/vh*2-1;hen()});
$('#goi').onclick=()=>{const a=scrollY,b=$('#gioi-thieu').offsetTop-50,t0=performance.now(),d=TINH?1:3000;let dung=0;const thoi=()=>{dung=1};['wheel','touchstart','keydown'].forEach(k=>addEventListener(k,thoi,{once:true,passive:true}));
  (function f(t){if(dung)return;const k=kep((t-t0)/d);scrollTo({top:a+(b-a)*em(k),behavior:'instant'});k<1&&requestAnimationFrame(f)})(t0)};
/* thanh số và hiệu ứng khi tới từng phần */
const muc=$('#muc'),L=$$('#muc a:not(.ve)'),PH=L.map(a=>$(a.getAttribute('href')));
function theo(){muc.classList.toggle('hien',scrollY>dau.offsetHeight-vh*.6);let k=-1;PH.forEach((e,i)=>{if(e.getBoundingClientRect().top<vh*.45)k=i});L.forEach((a,i)=>{a.classList.toggle('dang',i===k);i===k?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')})}
let ch=0;addEventListener('scroll',()=>{if(scrollY<D+vh)hen();ch||(ch=requestAnimationFrame(()=>{ch=0;theo()}))},{passive:true});addEventListener('resize',()=>{do1();theo()});
const io=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vao');io.unobserve(e.target)}}),{threshold:.18});$$('section').forEach(s=>io.observe(s));
/* quay số */
const may=$('.may'),dia=$('.dia');let ban=0;
$$('[data-so]').forEach(a=>a.addEventListener('click',e=>{if(TINH||e.ctrlKey||e.metaKey)return;e.preventDefault();if(ban)return;const n=+a.dataset.so,g=90+45*(n-1),toi=()=>{ban=0;may.classList.remove('dang-quay');history.replaceState(null,'','#bai-'+n);$('#bai-'+n).scrollIntoView()};
  const r=may.getBoundingClientRect();if(r.bottom<80||r.top>innerHeight-80)return toi();ban=1;may.classList.add('dang-quay');const t=260+g*1.5;
  dia.animate([{transform:'none',easing:'cubic-bezier(.4,0,.3,1)'},{transform:`rotate(${g}deg)`,offset:.52,easing:'linear'},{transform:'none'}],{duration:t*1.9}).finished.then(toi)}));
/* ba việc ở Bài 3 */
const TB=$$('.chon button');TB.forEach((b,i)=>{b.tabIndex=i?-1:0;b.onclick=()=>TB.forEach((x,k)=>{const c=k===i;x.setAttribute('aria-selected',c);x.tabIndex=c?0:-1;$('#c'+k).hidden=!c});b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=TB[(i+d+3)%3];n.click();n.focus()}}});
do1();theo();document.fonts.ready.then(()=>{do1();theo()});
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
