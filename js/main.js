// =====================
// I18N
// =====================

let t = {};
let currentLang = 'pt';

function getKey(obj, path) {
  return path.split('.').reduce((o, k) => o?.[k], obj);
}

function detectLang() {
  const saved = localStorage.getItem('lang');
  if (saved === 'pt' || saved === 'en') return saved;
  return navigator.language?.toLowerCase().startsWith('pt') ? 'pt' : 'en';
}

async function loadLang(lang) {
  try {
    const res = await fetch(`./i18n/${lang}.json`);
    t = await res.json();
    currentLang = lang;
    applyTranslations(lang);
    localStorage.setItem('lang', lang);
  } catch (e) {
    console.warn('i18n: falha ao carregar', lang, e);
  }
}

function applyTranslations(lang) {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const text = getKey(t, el.dataset.i18n);
    if (text !== undefined) el.textContent = text;
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const html = getKey(t, el.dataset.i18nHtml);
    if (html !== undefined) el.innerHTML = html;
  });

  document.querySelectorAll('a[href*="wa.me"]').forEach(a => {
    const base = a.href.split('?text=')[0];
    a.href = base + '?text=' + t.whatsapp.message;
  });

  document.title = t.page.title;
  document.documentElement.lang = t.page.lang;

  document.getElementById('langPT').classList.toggle('active', lang === 'pt');
  document.getElementById('langEN').classList.toggle('active', lang === 'en');

  const anoEl = document.getElementById('ano');
  if (anoEl) anoEl.textContent = new Date().getFullYear();
}

document.getElementById('langToggle').addEventListener('click', () => {
  loadLang(currentLang === 'pt' ? 'en' : 'pt');
});

loadLang(detectLang());


// =====================
// FADE-IN COM SCROLL
// =====================

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 120);
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

// =====================
// NAVBAR
// =====================

const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

const hamburger = document.getElementById('hamburger');
const navMobile = document.getElementById('nav-mobile');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navMobile.classList.toggle('open');
});

navMobile.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navMobile.classList.remove('open');
  });
});


// =====================
// TYPING ANIMATION
// =====================

const typingWords = ['games', 'mobile', 'web'];
const typingEl = document.getElementById('typingWord');
let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const word = typingWords[wordIndex];

  if (!deleting) {
    typingEl.textContent = word.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === word.length) {
      deleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
  } else {
    typingEl.textContent = word.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % typingWords.length;
    }
  }

  setTimeout(typeLoop, deleting ? 80 : 120);
}

typeLoop();


// =====================
// PARTÍCULAS NO CANVAS
// =====================

const canvas = document.getElementById('heroParticles');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width  = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}

function createParticles() {
  particles = [];
  const count = Math.floor((canvas.width * canvas.height) / 18000);
  for (let i = 0; i < count; i++) {
    particles.push({
      x:  Math.random() * canvas.width,
      y:  Math.random() * canvas.height,
      r:  Math.random() * 1.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.5 + 0.1,
    });
  }
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(124, 58, 237, ${p.alpha})`;
    ctx.fill();

    p.x += p.vx;
    p.y += p.vy;

    if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
  });
  requestAnimationFrame(drawParticles);
}

resizeCanvas();
createParticles();
drawParticles();

window.addEventListener('resize', () => {
  resizeCanvas();
  createParticles();
});


// =====================
// CONTADOR ANIMADO
// =====================

function animateCounter(el) {
  const target = +el.dataset.target;
  const duration = 1800;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(ease * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  }

  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.counter-number').forEach(animateCounter);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const countersEl = document.querySelector('.why-counters');
if (countersEl) counterObserver.observe(countersEl);


// =====================
// WHATSAPP FLUTUANTE
// =====================

setTimeout(() => {
  const wpp = document.getElementById('whatsappFloat');
  if (wpp) wpp.classList.add('visible');
}, 2000);


// =====================
// FAQ ACCORDION
// =====================

document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');

    document.querySelectorAll('.faq-item.open').forEach(el => {
      el.classList.remove('open');
      el.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
    });

    if (!isOpen) {
      item.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});
