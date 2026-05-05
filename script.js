// Mobile menu toggle
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
}

// Scroll-triggered reveal animations
const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealElements.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Stagger reveals slightly when multiple are in view at once
        const delay = Array.from(revealElements).indexOf(entry.target) % 4 * 80;
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  revealElements.forEach((el) => observer.observe(el));
} else {
  // Fallback: just show everything
  revealElements.forEach((el) => el.classList.add('visible'));
}

// Smooth-scroll for in-page anchors
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// FAQ accordion (used on contact page)
document.querySelectorAll('[data-faq]').forEach((item) => {
  const trigger = item.querySelector('[data-faq-trigger]');
  const content = item.querySelector('[data-faq-content]');
  const icon = item.querySelector('[data-faq-icon]');
  if (!trigger || !content) return;
  trigger.addEventListener('click', () => {
    const isOpen = !content.classList.contains('hidden');
    content.classList.toggle('hidden');
    if (icon) icon.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(45deg)';
  });
});
