/* ====== Init AOS ====== */
AOS.init({ duration: 900, once: true });

/* ====== Typed.js for subtitle ====== */
new Typed('#typed', {
  strings: ['Full Stack Developer', 'Problem Solver', 'AI & Web Enthusiast', 'Lifelong Learner'],
  typeSpeed: 60,
  backSpeed: 35,
  backDelay: 1400,
  loop: true
});

/* ====== VanillaTilt applied in HTML with data-tilt; init fallback ====== */
if (window.VanillaTilt) {
  VanillaTilt.init(document.querySelectorAll('[data-tilt]'), {
    max: 12, speed: 400, glare: true, "max-glare": 0.18
  });
}

/* ====== Smooth scroll + active nav observer ====== */
const navLinks = document.querySelectorAll('.nav-link');
const sections = Array.from(navLinks).map(l => document.querySelector(l.getAttribute('href')));

function setActiveLink() {
  const offset = window.scrollY + window.innerHeight / 3;
  sections.forEach((sec, idx) => {
    if (!sec) return;
    const top = sec.offsetTop;
    const bottom = top + sec.offsetHeight;
    navLinks[idx].classList.toggle('active', offset >= top && offset < bottom);
  });
}
window.addEventListener('scroll', setActiveLink);
setActiveLink();

/* Hamburger toggle for mobile */
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('nav-links').classList.toggle('show');
});

/* ====== Photo upload live preview ====== */
const photoInput = document.getElementById('photo-input');
const profilePhoto = document.getElementById('profile-photo');
photoInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const url = URL.createObjectURL(file);
  profilePhoto.src = url;
});

/* ====== Modal open/close ====== */
document.querySelectorAll('.open-modal').forEach(btn => {
  btn.addEventListener('click', e => {
    const id = btn.getAttribute('data-target');
    document.getElementById(id).classList.add('show');
  });
});
document.querySelectorAll('.modal-close').forEach(b => b.addEventListener('click', () => {
  b.closest('.modal').classList.remove('show');
}));
document.querySelectorAll('.modal').forEach(m => {
  m.addEventListener('click', (ev) => {
    if (ev.target === m) m.classList.remove('show');
  });
});

/* ====== Particle background (canvas) - lightweight ====== */
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let w = canvas.width = innerWidth;
let h = canvas.height = innerHeight;
const particles = [];
const PARTICLE_COUNT = Math.floor((w*h)/90000);

function rand(min,max){return Math.random()*(max-min)+min}
function createParticles(){
  particles.length = 0;
  for(let i=0;i<PARTICLE_COUNT;i++){
    particles.push({
      x: rand(0,w),
      y: rand(0,h),
      vx: rand(-0.2,0.2),
      vy: rand(-0.2,0.2),
      r: rand(0.6,1.8),
      alpha: rand(0.05,0.25)
    });
  }
}
function resize(){ w=canvas.width=innerWidth; h=canvas.height=innerHeight; createParticles(); }
addEventListener('resize', resize, {passive:true});
createParticles();

function draw(){
  ctx.clearRect(0,0,w,h);
  // gradient glow on top-left
  const g = ctx.createLinearGradient(0,0,w*0.6,h*0.6);
  g.addColorStop(0, 'rgba(124,58,237,0.06)');
  g.addColorStop(1, 'transparent');
  ctx.fillStyle = g;
  ctx.fillRect(0,0,w,h);

  for(let p of particles){
    p.x += p.vx; p.y += p.vy;
    if(p.x < -10) p.x = w+10;
    if(p.x > w+10) p.x = -10;
    if(p.y < -10) p.y = h+10;
    if(p.y > h+10) p.y = -10;

    ctx.beginPath();
    ctx.fillStyle = `rgba(167,85,247,${p.alpha})`;
    ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fill();
  }

  // connecting lines
  for(let i=0;i<particles.length;i++){
    for(let j=i+1;j<particles.length;j++){
      const a=particles[i], b=particles[j];
      const dx=a.x-b.x, dy=a.y-b.y;
      const d = Math.sqrt(dx*dx+dy*dy);
      if(d<120){
        ctx.beginPath();
        ctx.strokeStyle = `rgba(6,182,212,${(0.12 - d/300).toFixed(3)})`;
        ctx.lineWidth = 0.6;
        ctx.moveTo(a.x,a.y);
        ctx.lineTo(b.x,b.y);
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(draw);
}
draw();

/* ====== Animate circular progress on scroll into view ====== */
const skillSvgs = document.querySelectorAll('.progress .meter');
function animateSkills(){
  const trigger = document.getElementById('skills').getBoundingClientRect().top;
  if(trigger < window.innerHeight - 100){
    skillSvgs.forEach((p) => {
      // value already provided in stroke-dasharray in HTML; leave as is to show
      p.style.transition = 'stroke-dasharray 1.2s ease';
    });
    window.removeEventListener('scroll', animateSkills);
  }
}
window.addEventListener('scroll', animateSkills);
animateSkills();

/* ====== small helper to ensure active nav on load ====== */
window.addEventListener('load', setTimeout(setActiveLink, 300));
