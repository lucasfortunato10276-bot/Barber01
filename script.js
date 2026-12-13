// Altere o número abaixo (apenas DDI + DDD + número) para o WhatsApp da barbearia
const WHATSAPP_NUMBER = '5521999999999';

function openWhatsApp(serviceName) {
  const text = encodeURIComponent(
    `Olá! Vim pelo site da Imperial Barber Club e gostaria de agendar: ${serviceName}.`
  );
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank', 'noopener,noreferrer');
}

document.querySelectorAll('[data-service]').forEach((el) => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    const service = el.getAttribute('data-service') || 'Atendimento';
    openWhatsApp(service);
  });
});

// Menu hambúrguer no mobile
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

menuToggle.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  menuToggle.classList.toggle('active', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

mobileMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Animação leve ao rolar
const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach((el) => observer.observe(el));