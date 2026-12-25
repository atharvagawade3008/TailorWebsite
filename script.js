// ===== WHATSAPP LINK (EDIT THIS) =====
// Replace the URL below with your actual WhatsApp link, e.g.
// "https://wa.me/919819032584?text=Hi%20Arya!%20I'd%20like%20to%20enquire%20about..."
const WHATSAPP_LINK = "https://wa.me/919819032584"; // <-- paste your wa.me link here

document.querySelectorAll(
  '#navWhatsapp, #heroWhatsapp, #contactWhatsapp, #footerWhatsapp, #floatWhatsapp'
).forEach(el => el.setAttribute('href', WHATSAPP_LINK));

// ===== LOADER =====
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => loader.classList.add('hide'), 500);
});

// ===== NAVBAR SCROLL STATE =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ===== MOBILE MENU =====
const burger = document.getElementById('navBurger');
const navLinks = document.getElementById('navLinks');
burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  navLinks.classList.toggle('open');
  const expanded = burger.classList.contains('open');
  burger.setAttribute('aria-expanded', String(expanded));
  document.body.classList.toggle('menu-open', expanded);
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('open');
    navLinks.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  });
});

burger.setAttribute('aria-expanded', 'false');
burger.setAttribute('aria-controls', 'navLinks');

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navLinks.classList.contains('open')) {
    burger.classList.remove('open');
    navLinks.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
    burger.focus();
  }
});

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll('[data-aos]');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => revealObserver.observe(el));

// ===== COUNTER ANIMATION =====
const counters = document.querySelectorAll('.stat-num');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-count'), 10);
      let current = 0;
      const duration = 1400;
      const startTime = performance.now();
      function tick(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        current = Math.floor(progress * target);
        el.textContent = current + (progress >= 1 ? '+' : '');
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
counters.forEach(el => counterObserver.observe(el));

// ===== THREAD CURSOR TRAIL (desktop only) =====
if (window.matchMedia('(pointer: fine)').matches) {
  const cursor = document.getElementById('threadCursor');
  let mouseX = 0, mouseY = 0, curX = 0, curY = 0;
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    cursor.style.opacity = '0.7';
  });
  document.addEventListener('mouseleave', () => cursor.style.opacity = '0');
  function animateCursor() {
    curX += (mouseX - curX) * 0.18;
    curY += (mouseY - curY) * 0.18;
    cursor.style.transform = `translate(${curX - 4}px, ${curY - 4}px)`;
    requestAnimationFrame(animateCursor);
  }
  animateCursor();
}
