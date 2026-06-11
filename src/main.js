// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ===== SMOOTH SCROLL (polyfill for older browsers) =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.service-card, .about-grid, .contact-grid, .section-header, .testimonial-card').forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// Process steps with staggered delay
document.querySelectorAll('.process-step').forEach((step, i) => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(() => step.classList.add('visible'), i * 150);
        observer.unobserve(step);
      }
    });
  }, { threshold: 0.2 });
  observer.observe(step);
});

// ===== TESTIMONIALS SLIDER =====
const track = document.getElementById('testimonialsTrack');
const cards = track.querySelectorAll('.testimonial-card');
const dotsContainer = document.getElementById('sliderDots');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let current = 0;
const isMobile = () => window.innerWidth <= 768;
const visibleCount = () => isMobile() ? 1 : 2;

// Create dots
cards.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.classList.add('dot');
  dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
  dot.addEventListener('click', () => goTo(i));
  dotsContainer.appendChild(dot);
});

const dots = dotsContainer.querySelectorAll('.dot');

function goTo(index) {
  const maxIndex = cards.length - visibleCount();
  current = Math.max(0, Math.min(index, maxIndex));
  const cardWidth = cards[0].offsetWidth + 32; // 32 = gap
  track.style.transform = `translateX(-${current * cardWidth}px)`;
  dots.forEach((d, i) => d.classList.toggle('active', i === current));
}

prevBtn.addEventListener('click', () => goTo(current - 1));
nextBtn.addEventListener('click', () => goTo(current + 1));

// Auto-play
let autoPlay = setInterval(() => {
  const max = cards.length - visibleCount();
  goTo(current < max ? current + 1 : 0);
}, 5000);

track.parentElement.addEventListener('mouseenter', () => clearInterval(autoPlay));
track.parentElement.addEventListener('mouseleave', () => {
  autoPlay = setInterval(() => {
    const max = cards.length - visibleCount();
    goTo(current < max ? current + 1 : 0);
  }, 5000);
});

// Init slider
goTo(0);
window.addEventListener('resize', () => goTo(0));

// ===== CONTACT FORM =====
const form = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = document.getElementById('submitBtn');
  btn.disabled = true;
  btn.textContent = 'Sending...';

  // Simulate submission (connect to Formspree, EmailJS, etc.)
  await new Promise(r => setTimeout(r, 1500));

  btn.textContent = 'SENT ✓';
  formSuccess.hidden = false;
  form.reset();

  setTimeout(() => {
    btn.disabled = false;
    btn.textContent = 'SEND YOUR MESSAGE';
    formSuccess.hidden = true;
  }, 5000);
});