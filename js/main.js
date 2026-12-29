// ====================================
// Zuhoor website
// ====================================

const WHATSAPP_NUMBER = '970566992162';

// ---------- Mobile menu ----------
const menu = document.querySelector('.navbar-menu');
const menuToggle = document.querySelector('.menu-toggle');

function setMenu(open) {
  menu.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
}

menuToggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => {
  if (e.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    menuToggle.focus();
  }
});

// ---------- Highlight the section on screen ----------
const navLinks = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  });
}, { rootMargin: '-45% 0px -50% 0px' });

document.querySelectorAll('section[id]').forEach((section) => sectionObserver.observe(section));

// ---------- Portfolio lightbox ----------
const works = [...document.querySelectorAll('.work-item')];
const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox.querySelector('img');
const lightboxCaption = lightbox.querySelector('figcaption');
let currentWork = 0;

function showWork(index) {
  currentWork = (index + works.length) % works.length;
  const work = works[currentWork];
  lightboxImage.src = work.href;
  lightboxImage.alt = work.querySelector('img').alt;
  lightboxCaption.textContent = work.dataset.title;
}

works.forEach((work, index) => {
  work.addEventListener('click', (e) => {
    e.preventDefault();
    showWork(index);
    lightbox.showModal();
  });
});

lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.querySelector('.lightbox-prev').addEventListener('click', () => showWork(currentWork - 1));
lightbox.querySelector('.lightbox-next').addEventListener('click', () => showWork(currentWork + 1));
lightbox.addEventListener('click', (e) => {
  if (!e.target.closest('button, img')) lightbox.close();
});
lightbox.addEventListener('keydown', (e) => {
  // The page is right to left, so the left arrow moves forward
  if (e.key === 'ArrowLeft') showWork(currentWork + 1);
  if (e.key === 'ArrowRight') showWork(currentWork - 1);
});

// ---------- Reviews slider ----------
const track = document.querySelector('.reviews-track');
const prevReview = document.querySelector('[data-dir="prev"]');
const nextReview = document.querySelector('[data-dir="next"]');

function moveReviews(direction) {
  const [first, second] = track.children;
  const step = Math.abs(first.offsetLeft - second.offsetLeft);
  // In a right-to-left page scrollLeft goes from 0 to a negative number
  track.scrollBy({ left: -direction * step, behavior: 'smooth' });
}

function updateReviewButtons() {
  const position = Math.abs(track.scrollLeft);
  prevReview.disabled = position < 8;
  nextReview.disabled = position > track.scrollWidth - track.clientWidth - 8;
}

prevReview.addEventListener('click', () => moveReviews(-1));
nextReview.addEventListener('click', () => moveReviews(1));
track.addEventListener('scroll', updateReviewButtons, { passive: true });
window.addEventListener('resize', updateReviewButtons);
updateReviewButtons();

// ---------- Contact form: opens WhatsApp with the message ready ----------
const form = document.querySelector('.contact-form');

function checkField(field) {
  const valid = field.value.trim() !== '';
  field.setAttribute('aria-invalid', String(!valid));
  document.getElementById(`${field.id}-error`).hidden = valid;
  return valid;
}

const requiredFields = [...form.querySelectorAll('[required]')];
requiredFields.forEach((field) => {
  field.addEventListener('input', () => {
    if (field.getAttribute('aria-invalid') === 'true') checkField(field);
  });
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const invalid = requiredFields.filter((field) => !checkField(field));
  if (invalid.length > 0) {
    invalid[0].focus();
    return;
  }
  const text = [
    `مرحبًا، أنا ${form.elements.name.value.trim()}`,
    `الخدمة: ${form.elements.service.value}`,
    form.elements.message.value.trim(),
  ].join('\n');
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
});
