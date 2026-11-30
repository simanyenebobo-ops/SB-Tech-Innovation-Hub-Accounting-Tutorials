/* SB Tech Innovation Hub — site behaviour */

// Set the official enquiry address here before publishing (e.g. 'ms.b@example.com').
const CONTACT_EMAIL = '';

document.addEventListener('DOMContentLoaded', () => {
  // Footer year
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Mobile navigation
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');
  const setNav = open => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  };
  toggle.addEventListener('click', () => setNav(!nav.classList.contains('open')));
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setNav(false)));

  // Package details modal
  const modal = document.getElementById('packageModal');
  const modalTitle = document.getElementById('modalTitle');
  const closeButton = modal.querySelector('.modal-close');
  let lastFocus = null;

  const openModal = packageName => {
    lastFocus = document.activeElement;
    modalTitle.textContent = packageName;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    closeButton.focus();
  };
  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    if (lastFocus) lastFocus.focus();
  };

  document.querySelectorAll('.choose-package').forEach(button => {
    button.addEventListener('click', () => openModal(button.dataset.package));
  });
  closeButton.addEventListener('click', closeModal);
  modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && modal.classList.contains('open')) closeModal(); });
  modal.querySelector('.modal-apply').addEventListener('click', closeModal);

  // Enquiry form → prepares an email (no backend yet)
  document.getElementById('contactForm').addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Tutoring enquiry — ${data.get('interest')}`);
    const body = encodeURIComponent(
      `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nInterest: ${data.get('interest')}\n\nMessage:\n${data.get('message')}`
    );
    document.getElementById('formNote').textContent = 'Your email app should open with the enquiry ready to send.';
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  });
});
