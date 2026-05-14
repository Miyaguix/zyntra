/* ===== AWWWARDS-STYLE INTERACTIONS (LIGHT) ===== */

/* CUSTOM CURSOR */
const cursor = document.getElementById('cursor');
const links = document.querySelectorAll('a, button, .portfolio-card, .service-item');

document.addEventListener('mousemove', (e) => {
  const x = e.clientX;
  const y = e.clientY;
  cursor.style.left = `${x}px`;
  cursor.style.top = `${y}px`;
});

links.forEach(link => {
  link.addEventListener('mouseenter', () => {
    cursor.classList.add('hover');
  });
  link.addEventListener('mouseleave', () => {
    cursor.classList.remove('hover');
  });
});

/* NAVBAR SCROLL */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

/* PROJECT MODAL LOGIC */
const modal = document.getElementById('projectModal');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalClose = document.getElementById('modalClose');
const modalBackdrop = document.querySelector('.modal-backdrop');

const openModal = (card) => {
  const img = card.getAttribute('data-image');
  const title = card.getAttribute('data-title');
  const desc = card.getAttribute('data-desc');

  modalImg.src = img;
  modalImg.alt = title;
  modalTitle.textContent = title;
  modalDesc.textContent = desc;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
};

const closeModal = () => {
  modal.classList.remove('active');
  document.body.style.overflow = 'auto';
};

document.querySelectorAll('.portfolio-card').forEach(card => {
  card.addEventListener('click', () => openModal(card));
});

modalClose.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', closeModal);

/* REFINED SCROLL REVEAL */
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -80px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => {
  observer.observe(el);
});

/* SMOOTH ANCHOR LINKS */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* CLICK FEEDBACK */
document.addEventListener('mousedown', () => {
  cursor.style.transform = 'translate(-50%, -50%) scale(0.7)';
});
document.addEventListener('mouseup', () => {
  cursor.style.transform = 'translate(-50%, -50%) scale(1)';
});

/* BACK TO TOP */
const backToTop = document.querySelector('.footer-bottom p:last-child');
if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
