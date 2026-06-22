// Smooth scrolling for anchor links (adjusted for scroll container)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    const scrollContainer = document.querySelector('.scroll-container');
    if (target && scrollContainer) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Intersection Observer for Reveal Animations
const revealElements = document.querySelectorAll('.reveal');
const staggerContainers = document.querySelectorAll('.stagger-container');
const scrollContainer = document.querySelector('.scroll-container');

const revealOptions = {
  root: scrollContainer,
  threshold: 0.15,
  rootMargin: "0px 0px 0px 0px"
};

const revealObserver = new IntersectionObserver(function(entries, observer) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      // Don't unobserve, so we can re-trigger animations when scrolling back up? 
      // Actually, unobserving is better for performance. Let's stick to unobserve.
      observer.unobserve(entry.target);
    }
  });
}, revealOptions);

revealElements.forEach(el => {
  revealObserver.observe(el);
});

// Observer for Staggered children
const staggerObserver = new IntersectionObserver(function(entries, observer) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const children = entry.target.querySelectorAll('.reveal-stagger');
      children.forEach((child, index) => {
        setTimeout(() => {
          child.classList.add('active');
        }, index * 150); // 150ms stagger delay
      });
      observer.unobserve(entry.target);
    }
  });
}, revealOptions);

staggerContainers.forEach(container => {
  staggerObserver.observe(container);
});

// Trigger initial reveals on load
window.addEventListener('load', () => {
  setTimeout(() => {
    document.querySelectorAll('.hero-slide .reveal').forEach(el => {
      el.classList.add('active');
    });
  }, 100);
});
