/* ==========================================================================
   EEMAN AZIM — PORTFOLIO SCRIPT
   Vanilla JS only. Handles: nav state, scroll progress, active-section
   highlighting, mobile menu, scroll-reveal animations, role rotator,
   and the contact form's front-end behaviour.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. Footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- 2. Navbar background + scroll progress ---------- */
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scrollProgress');

  function onScroll() {
    // Navbar elevation
    navbar.classList.toggle('scrolled', window.scrollY > 12);

    // Scroll progress bar
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = progress + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 3. Mobile menu toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close mobile menu after clicking a link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* ---------- 4. Active section highlighting ---------- */
  const sections = document.querySelectorAll('main section[id], header.hero[id]');
  const navLinkEls = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinkEls.forEach(link => {
          link.classList.toggle('active', link.dataset.section === id);
        });
      }
    });
  }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });

  sections.forEach(section => sectionObserver.observe(section));

  /* ---------- 5. Scroll-reveal animations ---------- */
  // Automatically tag key elements as "reveal" targets, then observe them.
  const revealSelectors = [
    '.section-eyebrow', '.section-title',
    '.about-copy p', '.stat-card',
    '.skill-card', '.project-card',
    '.timeline-item', '.leadership-card',
    '.contact-info, .contact-form'
  ];

  revealSelectors.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${Math.min(i * 60, 300)}ms`;
    });
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ---------- 6. Hero role rotator ---------- */
  const roles = ['React.js', 'JavaScript', 'Python', 'Clean Code'];
  const rotatorEl = document.getElementById('roleRotator');
  let roleIndex = 0;

  setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    rotatorEl.style.opacity = '0';
    rotatorEl.style.transform = 'translateY(6px)';

    setTimeout(() => {
      rotatorEl.textContent = roles[roleIndex];
      rotatorEl.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
      rotatorEl.style.opacity = '1';
      rotatorEl.style.transform = 'translateY(0)';
    }, 200);
  }, 2400);

  /* ---------- 7. Back to top button ---------- */
  const backToTop = document.getElementById('backToTop');
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- 8. Contact form (front-end only) ----------
     No backend is wired up. This validates input and gives the user
     visible feedback. Replace with a real submit handler (e.g. an API
     call or a service like Formspree) when ready to go live. */
  const contactForm = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();

    if (!name || !email || !message) {
      formNote.textContent = 'Please fill in every field before sending.';
      formNote.style.color = '#DC2626';
      return;
    }

    // Simulate a successful send. Swap this block for a real request
    // (fetch to your backend, or a form service) when you have one set up.
    formNote.textContent = `Thanks, ${name.split(' ')[0]}! Your message is ready — connect a form service to make sending live.`;
    formNote.style.color = '#2563EB';
    contactForm.reset();
  });

});
