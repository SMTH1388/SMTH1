
const menu=document.querySelector('.menu-toggle'), links=document.querySelector('.navlinks');
if(menu) menu.addEventListener('click',()=>links.classList.toggle('open'));
const io=new IntersectionObserver(items=>items.forEach(x=>{if(x.isIntersecting){x.target.classList.add('visible');io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach((el,i)=>{el.style.transitionDelay=(i%3)*90+'ms';io.observe(el)});
const counters=document.querySelectorAll('[data-count]');
if(counters.length){const co=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){counters.forEach(el=>{let end=+el.dataset.count,t=performance.now();function run(now){let p=Math.min((now-t)/1300,1);el.textContent=new Intl.NumberFormat('fa-IR').format(Math.floor(end*(1-Math.pow(1-p,3))))+(el.dataset.suffix||'');if(p<1)requestAnimationFrame(run)}requestAnimationFrame(run)});co.disconnect()}},{threshold:.3});co.observe(document.querySelector('.stats'))}
const categoryButtons=[...document.querySelectorAll('.category-chip[data-filter]')];
const subButtons=[...document.querySelectorAll('.sub-chip[data-subfilter]')];
const productCards=[...document.querySelectorAll('.product-grid [data-category]')];
let activeCategory='all',activeSubcategory='all';
function filterProducts(){let visible=0;productCards.forEach(card=>{const categoryMatch=activeCategory==='all'||card.dataset.category===activeCategory;const sub=card.dataset.subcategory||'all';const subMatch=activeSubcategory==='all'||sub===activeSubcategory;card.hidden=!(categoryMatch&&subMatch);if(!card.hidden)visible++});const empty=document.querySelector('.empty-products');if(empty)empty.hidden=visible!==0;}
categoryButtons.forEach(btn=>btn.addEventListener('click',()=>{categoryButtons.forEach(b=>b.classList.remove('active'));btn.classList.add('active');activeCategory=btn.dataset.filter;filterProducts()}));
subButtons.forEach(btn=>btn.addEventListener('click',()=>{subButtons.forEach(b=>b.classList.remove('active'));btn.classList.add('active');activeSubcategory=btn.dataset.subfilter;filterProducts()}));
const form=document.querySelector('#contactForm');if(form)form.addEventListener('submit',e=>{e.preventDefault();document.querySelector('#formMessage').textContent='پیام شما در این نسخه نمایشی ثبت نمی‌شود؛ برای نسخه واقعی باید فرم به سرور متصل شود.';});

// Smooth reading progress indicator
const updateScrollProgress=()=>{const max=document.documentElement.scrollHeight-innerHeight;document.documentElement.style.setProperty('--scroll-progress',max>0?(scrollY/max):0)};
addEventListener('scroll',updateScrollProgress,{passive:true});updateScrollProgress();
// Subtle pointer tilt on larger screens
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
 document.querySelectorAll('.visual .scene,.card').forEach(el=>{
  el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.setProperty('--px',x.toFixed(3));el.style.setProperty('--py',y.toFixed(3));if(el.classList.contains('card'))el.style.transform=`translateY(-7px) rotateX(${(-y*2.5).toFixed(2)}deg) rotateY(${(x*2.5).toFixed(2)}deg)`});
  el.addEventListener('pointerleave',()=>{if(el.classList.contains('card'))el.style.transform=''});
 });
}


// Enhanced motion: staggered card reveals, pointer spotlight and parallax ambience.
const motionCards=document.querySelectorAll('.card,.value,.stat,.step');
motionCards.forEach((el,i)=>{el.style.transitionDelay=(i%4)*65+'ms';});
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
 const spotlight=document.createElement('div');spotlight.className='pointer-glow';document.body.appendChild(spotlight);
 document.addEventListener('pointermove',e=>{spotlight.style.setProperty('--mx',e.clientX+'px');spotlight.style.setProperty('--my',e.clientY+'px');spotlight.classList.add('active')},{passive:true});
 document.addEventListener('pointerleave',()=>spotlight.classList.remove('active'));
}
// Gentle parallax on the photographic hero, disabled for reduced-motion users.
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const hero=document.querySelector('.hero-photo');
 if(hero && matchMedia('(hover:hover) and (pointer:fine)').matches){addEventListener('scroll',()=>{const y=Math.min(scrollY,500);hero.style.backgroundPosition=`center ${50+y*.035}%`},{passive:true});}
}
