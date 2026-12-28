// ===========================
// 7CodeArena Interactions
// ===========================

const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navRight = document.getElementById('navRight');

// Modal elements
const modalBackdrop = document.getElementById('modalBackdrop');
const modalClose = document.getElementById('modalClose');
const modalBadge = document.getElementById('modalBadge');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalForm = document.getElementById('modalForm');
const nameGroup = document.getElementById('nameGroup');
const modalSubmitBtn = document.getElementById('modalSubmitBtn');
const modalInfoActions = document.getElementById('modalInfoActions');
const modalActionBtn = document.getElementById('modalActionBtn');
const modalStatus = document.getElementById('modalStatus');

// Restore saved theme
const savedTheme = localStorage.getItem('7ca-theme');
if (savedTheme === 'dark' || savedTheme === 'light') {
  root.setAttribute('data-theme', savedTheme);
}

themeToggle.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  localStorage.setItem('7ca-theme', next);
});

// Mobile menu toggle
mobileMenuBtn.addEventListener('click', () => {
  const isOpen = navRight.classList.toggle('open');
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
});

// Modal helpers
function openModal({ badge = '7CODEARENA', title, desc, mode = 'info', ctaText = 'Join Free' }) {
  modalBadge.textContent = badge;
  modalTitle.textContent = title;
  modalDesc.textContent = desc;
  modalStatus.hidden = true;
  modalStatus.textContent = '';

  if (mode === 'login' || mode === 'signup') {
    modalForm.hidden = false;
    modalInfoActions.hidden = true;
    nameGroup.hidden = mode !== 'signup';
    modalSubmitBtn.textContent = mode === 'signup' ? 'Create Free Account' : 'Log In to Arena';
    modalForm.dataset.mode = mode;
    modalForm.reset();
  } else {
    modalForm.hidden = true;
    modalInfoActions.hidden = false;
    modalActionBtn.textContent = ctaText;
  }

  modalBackdrop.classList.add('open');
  modalBackdrop.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  modalBackdrop.classList.remove('open');
  modalBackdrop.setAttribute('aria-hidden', 'true');
}

modalClose.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// Header buttons
document.getElementById('loginBtn').addEventListener('click', () => {
  openModal({
    badge: 'WELCOME BACK',
    title: 'Log In to 7CodeArena',
    desc: 'Pick up right where you left off in the 7-Universe.',
    mode: 'login',
  });
});

document.getElementById('createAccountBtn').addEventListener('click', () => {
  openModal({
    badge: 'START FREE',
    title: 'Create Your Account',
    desc: 'Join developers battling today and getting hired tomorrow.',
    mode: 'signup',
  });
});

document.getElementById('premiumBtn').addEventListener('click', () => {
  openModal({
    badge: 'PREMIUM PLAN',
    title: 'Unlock 7CodeArena Pro',
    desc: 'Get unlimited arena battles, AI interview feedback, priority job referrals, and exclusive premium courses.',
    mode: 'info',
    ctaText: 'Start Pro Trial',
  });
});

// Feature cards & nav links
document.querySelectorAll('[data-modal-trigger]').forEach((el) => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    navRight.classList.remove('open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    openModal({
      badge: '7-UNIVERSE',
      title: el.dataset.modalTrigger,
      desc: el.dataset.modalDesc || '',
      mode: 'info',
      ctaText: 'Get Started Free',
    });
  });
});

modalActionBtn.addEventListener('click', () => {
  openModal({
    badge: 'START FREE',
    title: 'Create Your Account',
    desc: 'Create a free profile to unlock every corner of 7CodeArena.',
    mode: 'signup',
  });
});

modalForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const mode = modalForm.dataset.mode;
  const email = document.getElementById('emailInput').value.trim();
  modalStatus.hidden = false;
  modalStatus.textContent =
    mode === 'signup'
      ? `Demo account ready for ${email}! Welcome to the 7-Universe.`
      : `Signed in as ${email} (demo mode).`;
});

// Subtle parallax tilt on hero visual cards with mouse movement
const heroVisual = document.querySelector('.hero-visual');
const laptopStage = document.querySelector('.laptop-stage');
if (heroVisual && laptopStage && window.matchMedia('(pointer: fine)').matches) {
  heroVisual.addEventListener('mousemove', (e) => {
    const rect = heroVisual.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    laptopStage.style.transform = `translate3d(${x * 8}px, ${y * 6}px, 0)`;
  });
  heroVisual.addEventListener('mouseleave', () => {
    laptopStage.style.transform = 'translate3d(0, 0, 0)';
    laptopStage.style.transition = 'transform 0.45s ease';
    setTimeout(() => (laptopStage.style.transition = ''), 460);
  });
}

