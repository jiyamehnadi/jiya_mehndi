const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
document.body.classList.add('loading');
window.addEventListener('load',()=>{setTimeout(()=>{$('.loader')?.classList.add('hide');document.body.classList.remove('loading')},500)});
$('#year').textContent=new Date().getFullYear();

// Smooth reveal on scroll
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});
$$('.reveal').forEach(el=>observer.observe(el));

// Custom cursor: trailing ring + dot, with hover response
const dot=$('.cursor-dot'), ring=$('.cursor-ring');
let mx=-100,my=-100,rx=-100,ry=-100;
window.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;dot.style.opacity=ring.style.opacity=1;dot.style.left=mx+'px';dot.style.top=my+'px'});
function cursorLoop(){rx+=(mx-rx)*.16;ry+=(my-ry)*.16;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(cursorLoop)}cursorLoop();
$$('a,button,input,select,textarea,.gallery-card,.service-card').forEach(el=>{el.addEventListener('mouseenter',()=>ring.classList.add('hover'));el.addEventListener('mouseleave',()=>ring.classList.remove('hover'))});

// Mobile navigation
$('.menu-toggle').addEventListener('click',()=>$('.nav').classList.toggle('open'));
$$('.nav a').forEach(a=>a.addEventListener('click',()=>$('.nav').classList.remove('open')));

// Back to top
const topBtn=$('.top-button');window.addEventListener('scroll',()=>topBtn.classList.toggle('show',scrollY>500));topBtn.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));

// Floating decorative petals
function makePetal(){const p=document.createElement('span');p.className='petal';p.textContent=['✦','✧','❀','·'][Math.floor(Math.random()*4)];p.style.left=Math.random()*100+'vw';p.style.fontSize=(9+Math.random()*15)+'px';p.style.animationDuration=(8+Math.random()*8)+'s';p.style.setProperty('--drift',(Math.random()*160-80)+'px');document.body.appendChild(p);setTimeout(()=>p.remove(),17000)}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){setInterval(makePetal,1300)}

// Booking opens WhatsApp with submitted details
$('#bookingForm').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget);const msg=`Hello Jiya Khan! I would like to enquire about a mehndi booking.%0AName: ${encodeURIComponent(f.get('name'))}%0APhone: ${encodeURIComponent(f.get('phone'))}%0AEvent date: ${encodeURIComponent(f.get('date')||'Not specified')}%0AService: ${encodeURIComponent(f.get('service'))}%0AVenue: ${encodeURIComponent(f.get('venue')||'Not specified')}%0AMessage: ${encodeURIComponent(f.get('message')||'Not specified')}`;window.open('https://wa.me/919116514732?text='+msg,'_blank','noopener')});

// Subtle 3D tilt on hero image
const frame=$('.hero-frame');if(frame&&matchMedia('(pointer:fine)').matches){$('.hero-art').addEventListener('mousemove',e=>{const r=e.currentTarget.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;frame.style.transform=`rotateY(${-x*12}deg) rotateX(${y*8}deg) translateY(-5px)`});$('.hero-art').addEventListener('mouseleave',()=>frame.style.transform='rotateY(-8deg) rotateZ(2deg)')}
