// ── Navbar scroll effect ──────────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  document.getElementById('backToTop').classList.toggle('visible', window.scrollY > 400);
});

// ── Hamburger menu ────────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  hamburger.classList.remove('open');
  navLinks.classList.remove('open');
}));

// ── Hero slideshow ────────────────────────────────────────────────
const slides = document.querySelectorAll('.hero-slide');
const dots   = document.querySelectorAll('.dot');
let current  = 0, heroTimer;

function goToSlide(n) {
  slides[current].classList.remove('active');
  dots[current].classList.remove('active');
  current = (n + slides.length) % slides.length;
  slides[current].classList.add('active');
  dots[current].classList.add('active');
}
function startHero() { heroTimer = setInterval(() => goToSlide(current + 1), 5000); }
dots.forEach(d => d.addEventListener('click', () => { clearInterval(heroTimer); goToSlide(+d.dataset.idx); startHero(); }));
startHero();

// ── Animated stat counters ────────────────────────────────────────
function animateCount(el) {
  const target = +el.dataset.target;
  const step   = Math.ceil(target / 80);
  let val = 0;
  const t = setInterval(() => {
    val = Math.min(val + step, target);
    el.textContent = val.toLocaleString();
    if (val >= target) clearInterval(t);
  }, 20);
}
const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { animateCount(e.target); statsObserver.unobserve(e.target); } });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-num').forEach(el => statsObserver.observe(el));

// ── Testimonials slider ───────────────────────────────────────────
const track  = document.getElementById('testiTrack');
const cards  = track ? track.querySelectorAll('.testi-card') : [];
const dotsEl = document.getElementById('testiDots');
let tCurrent = 0, tTimer;

function buildDots() {
  cards.forEach((_, i) => {
    const d = document.createElement('span');
    d.className = 'testi-dot' + (i === 0 ? ' active' : '');
    d.addEventListener('click', () => { clearInterval(tTimer); goTesti(i); startTesti(); });
    dotsEl.appendChild(d);
  });
}
function goTesti(n) {
  tCurrent = (n + cards.length) % cards.length;
  track.style.transform = `translateX(-${tCurrent * 100}%)`;
  dotsEl.querySelectorAll('.testi-dot').forEach((d, i) => d.classList.toggle('active', i === tCurrent));
}
function startTesti() { tTimer = setInterval(() => goTesti(tCurrent + 1), 4500); }

if (cards.length) {
  buildDots();
  document.getElementById('testiPrev').addEventListener('click', () => { clearInterval(tTimer); goTesti(tCurrent - 1); startTesti(); });
  document.getElementById('testiNext').addEventListener('click', () => { clearInterval(tTimer); goTesti(tCurrent + 1); startTesti(); });
  startTesti();
}

// ── Scroll-reveal ─────────────────────────────────────────────────
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObserver.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.col-card, .product-card, .tip-card, .why-item, .contact-card, .testi-card').forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// ── Back to top ───────────────────────────────────────────────────
document.getElementById('backToTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ── Contact form ──────────────────────────────────────────────────
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    document.getElementById('formSuccess').classList.add('show');
    form.reset();
    setTimeout(() => document.getElementById('formSuccess').classList.remove('show'), 4000);
  });
}
