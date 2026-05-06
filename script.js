// ── NAVBAR SCROLL EFFECT ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 30) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

// ── HAMBURGER MENU ──
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
});
// Close on link click
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.textContent = '☰';
  });
});

// ── FADE-UP INTERSECTION OBSERVER ──
const fadeEls = document.querySelectorAll(
  '.level-card, .why-card, .gal-item, .testi-card, .feature, .cdetail, .stat'
);
fadeEls.forEach(el => el.classList.add('fade-up'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger each sibling group
      const siblings = [...entry.target.parentElement.children];
      const idx = siblings.indexOf(entry.target);
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, idx * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach(el => observer.observe(el));

// ── SMOOTH ACTIVE NAV HIGHLIGHT ──
const sections = document.querySelectorAll('section[id]');
const navAs    = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
  });
  navAs.forEach(a => {
    a.style.background = '';
    a.style.color = '';
    if (a.getAttribute('href') === '#' + current) {
      a.style.background = 'rgba(26,58,143,0.1)';
      a.style.color = '#1a3a8f';
    }
  });
});

// ── GOOGLE FORM IFRAME FALLBACK ──
// If the iframe fails to load (e.g. placeholder URL), show the fallback div
const gIframe = document.getElementById('googleForm');
const gFallback = document.getElementById('formFallback');

if (gIframe) {
  // Show fallback if src contains "PLACEHOLDER"
  if (gIframe.src.includes('PLACEHOLDER')) {
    gIframe.style.display = 'none';
    if (gFallback) gFallback.style.display = 'block';
  } else {
    gIframe.addEventListener('error', () => {
      gIframe.style.display = 'none';
      if (gFallback) gFallback.style.display = 'block';
    });
  }
}

// ── COUNTER ANIMATION ──
function animateCounter(el) {
  const target = parseInt(el.textContent.replace(/[^\d]/g, ''));
  const suffix = el.textContent.replace(/[\d]/g, '');
  let current = 0;
  const step = Math.ceil(target / 50);
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current + suffix;
    if (current >= target) clearInterval(timer);
  }, 30);
}

const statNums = document.querySelectorAll('.stat-num');
let countersStarted = false;
const statObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting && !countersStarted) {
    countersStarted = true;
    statNums.forEach(el => animateCounter(el));
  }
}, { threshold: 0.5 });

if (statNums.length) statObserver.observe(statNums[0].closest('.hero-stats'));

// ── GALLERY LIGHTBOX (simple) ──
const galItems = document.querySelectorAll('.gal-item');
galItems.forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    const label = item.querySelector('.gal-hover span')?.textContent || '';
    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position:fixed;inset:0;background:rgba(13,27,75,0.95);
      display:flex;flex-direction:column;align-items:center;justify-content:center;
      z-index:9999;cursor:zoom-out;padding:24px;
    `;
    overlay.innerHTML = `
      <img src="${img.src}" alt="${label}" style="max-height:80vh;max-width:90vw;border-radius:12px;object-fit:contain;box-shadow:0 20px 60px rgba(0,0,0,0.5);">
      <p style="color:rgba(255,255,255,0.8);margin-top:16px;font-family:Raleway;font-size:1.1rem;font-weight:600;">${label}</p>
      <button style="position:absolute;top:24px;right:32px;background:none;border:none;color:#fff;font-size:2rem;cursor:pointer;opacity:0.8;">✕</button>
    `;
    overlay.addEventListener('click', () => document.body.removeChild(overlay));
    document.body.appendChild(overlay);
  });
});
