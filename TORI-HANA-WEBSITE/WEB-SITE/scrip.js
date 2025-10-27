// 🌀 PRELOADER
document.addEventListener('DOMContentLoaded', () => {
  const preloader = document.getElementById('preloader');
  setTimeout(() => {
    preloader.classList.add('hidden');
    document.body.style.overflow = 'auto';
  }, 1500);
});

// 👁️ ANIMACIONES AL HACER SCROLL
const scrollRevealElements = document.querySelectorAll('.scroll-reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -30px 0px'
});

scrollRevealElements.forEach(el => {
  observer.observe(el);
});

// 📱 MENÚ HAMBURGUESA
const menuToggle = document.getElementById('menu-toggle');
const menu = document.getElementById('main-menu');

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    menu.classList.toggle('active');
  });

  document.querySelectorAll('.menu a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('active');
    });
  });
}

// 📑 MENÚ TABS
document.querySelectorAll('.tab-btn').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    
    document.querySelectorAll('.menu-tab-content').forEach(content => {
      content.classList.remove('active');
    });
    
    const tabId = button.getAttribute('data-tab') + '-content';
    document.getElementById(tabId).classList.add('active');
  });
});

// 🌊 SCROLL SUAVE
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      window.scrollTo({
        top: target.offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// 📩 FORMULARIO
const reservationForm = document.getElementById('reservationForm');
if (reservationForm) {
  reservationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('¡Reserva confirmada! Pronto nos pondremos en contacto.');
    reservationForm.reset();
  });
};