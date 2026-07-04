const loader = document.getElementById('loader');
const header = document.querySelector('.header');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const revealItems = document.querySelectorAll('.reveal');
const counters = document.querySelectorAll('[data-count]');
const year = document.getElementById('year');

if (year) year.textContent = new Date().getFullYear();

window.addEventListener('load', () => {
  if (loader) {
    loader.classList.add('hidden');
    setTimeout(() => loader.remove(), 500);
  }
});

window.addEventListener('scroll', () => {
  if (header) {
    header.classList.toggle('scrolled', window.scrollY > 20);
  }
});

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open);
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      if (entry.target.classList.contains('stat-card')) {
        animateCounter(entry.target.querySelector('strong'));
      }
    }
  });
}, { threshold: 0.2 });

revealItems.forEach((item) => observer.observe(item));

function animateCounter(el) {
  if (!el || el.dataset.animated === 'true') return;
  const target = Number(el.dataset.count || 0);
  el.dataset.animated = 'true';
  let start = 0;
  const duration = 1200;
  const stepTime = 16;
  const totalSteps = Math.ceil(duration / stepTime);
  const increment = target / totalSteps;

  const tick = () => {
    start += increment;
    if (start >= target) {
      el.textContent = target.toLocaleString();
      return;
    }
    el.textContent = Math.floor(start).toLocaleString();
    requestAnimationFrame(tick);
  };
  tick();
}

const canvas = document.getElementById('routeCanvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  const resize = () => {
    const ratio = window.devicePixelRatio || 1;
    canvas.width = canvas.clientWidth * ratio;
    canvas.height = canvas.clientHeight * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw();
  };

  const draw = () => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = 'rgba(255,255,255,0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(40, 120);
    ctx.quadraticCurveTo(140, 70, 220, 100);
    ctx.quadraticCurveTo(320, 130, 380, 70);
    ctx.quadraticCurveTo(450, 20, 520, 70);
    ctx.quadraticCurveTo(590, 120, 650, 110);
    ctx.stroke();

    ctx.fillStyle = '#f4a024';
    [40, 220, 380, 520, 650].forEach((x, index) => {
      const y = index % 2 === 0 ? 120 : 90;
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.fill();
    });
  };

  window.addEventListener('resize', resize);
  resize();
}
