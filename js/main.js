/* =============================================
   MUTHRI | Main JS v2
   ============================================= */

// LOADER
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('out');
    initHeroReveal();
  }, 2100);
});

function initHeroReveal() {
  document.querySelectorAll('.hero .hero-eyebrow, .hero .hero-title, .hero .hero-sub, .hero .hero-actions, .hero .hero-kpis')
    .forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(32px)';
      el.style.transition = 'opacity .6s ease, transform .6s ease';
      el.style.transitionDelay = `${i * 0.1}s`;
      requestAnimationFrame(() => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
    });
}

// CURSOR
const cur = document.getElementById('cursor');
const curF = document.getElementById('cursorFollower');
let mx = 0, my = 0, fx = 0, fy = 0;
document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cur.style.left = mx + 'px'; cur.style.top = my + 'px';
});
(function tickF() {
  fx += (mx - fx) * 0.1; fy += (my - fy) * 0.1;
  curF.style.left = fx + 'px'; curF.style.top = fy + 'px';
  requestAnimationFrame(tickF);
})();
document.querySelectorAll('a, button, .svc-link, .pkg-opt, .store-btn').forEach(el => {
  el.addEventListener('mouseenter', () => {
    curF.style.width = '52px'; curF.style.height = '52px';
    curF.style.borderColor = 'rgba(0,200,150,.7)';
  });
  el.addEventListener('mouseleave', () => {
    curF.style.width = '32px'; curF.style.height = '32px';
    curF.style.borderColor = 'rgba(0,200,150,.4)';
  });
});

// PARTICLES
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
function sizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
sizeCanvas();
window.addEventListener('resize', sizeCanvas);
const pts = Array.from({length: 70}, () => ({
  x: Math.random() * window.innerWidth,
  y: Math.random() * window.innerHeight,
  vx: (Math.random() - .5) * .35,
  vy: (Math.random() - .5) * .35,
  r: Math.random() * 1.4 + .4,
  a: Math.random() * .35 + .08,
  c: Math.random() > .72 ? '#FFD700' : '#00C896'
}));
(function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  pts.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
    ctx.fillStyle = p.c; ctx.globalAlpha = p.a; ctx.fill(); ctx.globalAlpha = 1;
  });
  for (let i = 0; i < pts.length; i++) {
    for (let j = i+1; j < pts.length; j++) {
      const d = Math.hypot(pts[i].x-pts[j].x, pts[i].y-pts[j].y);
      if (d < 110) {
        ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y);
        ctx.strokeStyle = '#00C896'; ctx.globalAlpha = (1-d/110)*0.07;
        ctx.lineWidth = .5; ctx.stroke(); ctx.globalAlpha = 1;
      }
    }
  }
  requestAnimationFrame(draw);
})();

// NAVBAR SCROLL
const nav = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  nav.classList.toggle('stuck', window.scrollY > 50);
});

// HAMBURGER
const hbg = document.getElementById('hamburger');
const mobn = document.getElementById('mobileNav');
hbg.addEventListener('click', () => {
  hbg.classList.toggle('open');
  mobn.classList.toggle('show');
});
mobn.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  hbg.classList.remove('open'); mobn.classList.remove('show');
}));

// MODAL
function openModal() {
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal(e) {
  if (!e || e.target === document.getElementById('modalOverlay') || e.target === document.querySelector('.modal-close')) {
    document.getElementById('modalOverlay').classList.remove('open');
    document.body.style.overflow = '';
  }
}
window.openModal = openModal;
window.closeModal = closeModal;
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal({}); });

// FORM SUBMIT
window.submitForm = function(e) {
  e.preventDefault();
  const btn = document.getElementById('submitText');
  btn.textContent = 'جارٍ الإرسال...';
  setTimeout(() => {
    document.getElementById('modalForm').style.display = 'none';
    document.getElementById('formSuccess').style.display = 'block';
  }, 1400);
};

// SCROLL REVEAL
const ro = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); ro.unobserve(en.target); }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal, .reveal-r').forEach(el => ro.observe(el));

// COUNT UP
const co = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target;
    const target = +el.dataset.count;
    const pre = el.dataset.prefix || '';
    const suf = el.dataset.suffix || '';
    let cur2 = 0;
    const step = target / 55;
    const t = setInterval(() => {
      cur2 += step;
      if (cur2 >= target) { cur2 = target; clearInterval(t); }
      el.textContent = pre + Math.floor(cur2) + (target >= 100 && !suf.includes('أيام') ? '+' : '') + suf;
    }, 18);
    co.unobserve(el);
  });
}, { threshold: 0.6 });
document.querySelectorAll('[data-count]').forEach(el => co.observe(el));

// TESTIMONIALS SLIDER
const track = document.getElementById('ttrack');
if (track) {
  const cards = track.querySelectorAll('.tcard');
  const dotsEl = document.getElementById('tDots');
  let slide = 0;
  const getVis = () => window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;

  // build dots
  const dotsCount = () => Math.max(1, cards.length - getVis() + 1);
  function buildDots() {
    dotsEl.innerHTML = '';
    for (let i = 0; i < dotsCount(); i++) {
      const d = document.createElement('div');
      d.className = 't-dot' + (i === slide ? ' active' : '');
      d.addEventListener('click', () => { slide = i; updateSlider(); });
      dotsEl.appendChild(d);
    }
  }
  function updateSlider() {
    slide = Math.max(0, Math.min(slide, dotsCount()-1));
    const w = cards[0].offsetWidth + 20;
    track.style.transform = `translateX(${slide * w}px)`;
    dotsEl.querySelectorAll('.t-dot').forEach((d, i) => d.classList.toggle('active', i === slide));
  }
  document.getElementById('tPrev').addEventListener('click', () => { slide = Math.max(0, slide-1); updateSlider(); });
  document.getElementById('tNext').addEventListener('click', () => { slide = (slide + 1) % dotsCount(); updateSlider(); });
  buildDots();
  window.addEventListener('resize', () => { buildDots(); updateSlider(); });
  setInterval(() => { slide = (slide + 1) % dotsCount(); updateSlider(); }, 5000);
}

// SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
  });
});

// CARD TILT
document.querySelectorAll('.svc-card, .p-card, .tcard, .stat').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    card.style.transform = `perspective(800px) rotateX(${y*-4}deg) rotateY(${x*4}deg) translateY(-5px)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

console.log('%c مثري 🚀 ابنِ متجرك وانطلق ', 'background:linear-gradient(135deg,#00C896,#00875A);color:#fff;padding:10px 20px;border-radius:8px;font-size:15px;font-weight:900');
