const config = window.CRESCE_FICA_CONFIG || {};

document.querySelectorAll('[data-price="basic"]').forEach((el) => {
  el.textContent = config.basicPrice || 'R$ 19,90';
});
document.querySelectorAll('[data-price="complete"]').forEach((el) => {
  el.textContent = config.completePrice || 'R$ 29,90';
});

const toast = document.querySelector('.checkout-toast');
let toastTimer;
document.querySelectorAll('.checkout-button').forEach((button) => {
  const plan = button.dataset.checkout;
  const url = plan === 'basic' ? config.basicCheckoutUrl : config.completeCheckoutUrl;
  if (url) {
    button.href = url;
    button.rel = 'noopener';
  } else {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
    });
  }
});

const carouselToggle = document.querySelector('.carousel-toggle');
const tickerTrack = document.querySelector('.ticker-track');
carouselToggle?.addEventListener('click', () => {
  const paused = tickerTrack.classList.toggle('paused');
  carouselToggle.textContent = paused ? 'Continuar' : 'Pausar';
  carouselToggle.setAttribute('aria-pressed', String(paused));
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
