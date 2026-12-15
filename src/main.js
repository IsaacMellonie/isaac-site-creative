document.querySelectorAll('#year').forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const contactForm = document.getElementById('contact-form');
contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  const fields = new FormData(contactForm);
  const name = String(fields.get('name') || '').trim();
  const email = String(fields.get('email') || '').trim();
  const message = String(fields.get('message') || '').trim();
  const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
  window.location.href = `mailto:isaaceveans@gmail.com?subject=${subject}&body=${body}`;
});

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('.folio-series').forEach((series) => {
  const cover = series.querySelector('.folio-cover');
  const panel = series.querySelector('.folio-gallery-panel');
  if (!cover || !panel) return;
  cover.addEventListener('click', () => {
    panel.hidden = false;
    cover.setAttribute('aria-expanded', 'true');
    panel.querySelector('.folio-collapse').focus();
    panel.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
  });
  panel.addEventListener('click', (event) => {
    if (!event.target.closest('.folio-collapse')) return;
    panel.hidden = true;
    cover.setAttribute('aria-expanded', 'false');
    cover.focus();
  });
});
const viewer = document.getElementById('photo-viewer');
const viewerImage = viewer?.querySelector('.photo-viewer-image');
const closeButton = viewer?.querySelector('.photo-viewer-close');
let activeLink = null;
let closing = false;

function positionImage(rect) {
  Object.assign(viewerImage.style, {
    left: `${rect.left}px`, top: `${rect.top}px`,
    width: `${rect.width}px`, height: `${rect.height}px`,
  });
}

function expandedRect(image) {
  const ratio = image.naturalWidth / image.naturalHeight;
  const width = Math.min(window.innerWidth * .9, window.innerHeight * .9 * ratio);
  const height = width / ratio;
  return { left: (window.innerWidth - width) / 2, top: (window.innerHeight - height) / 2, width, height };
}

function closeViewer() {
  if (!viewer.open || closing) return;
  closing = true;
  viewer.classList.remove('is-expanded');
  positionImage(activeLink.querySelector('img').getBoundingClientRect());
  window.setTimeout(() => {
    viewer.close();
    viewerImage.removeAttribute('src');
    viewerImage.removeAttribute('style');
    activeLink.focus();
    activeLink = null;
    closing = false;
  }, reducedMotion.matches ? 0 : 350);
}

document.querySelectorAll('.photo-gallery').forEach((gallery) => gallery.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link || viewer.open) return;
  event.preventDefault();
  activeLink = link;
  const image = link.querySelector('img');
  viewer.classList.add('is-preparing');
  viewerImage.src = image.currentSrc || image.src;
  viewerImage.alt = image.alt;
  viewer.showModal();
  positionImage(image.getBoundingClientRect());
  // Commit the starting geometry without a transition before expanding.
  void viewerImage.offsetWidth;
  viewer.classList.remove('is-preparing');
  requestAnimationFrame(() => requestAnimationFrame(() => {
    positionImage(expandedRect(image));
    viewer.classList.add('is-expanded');
    closeButton.focus();
  }));
}));

closeButton?.addEventListener('click', closeViewer);
viewer?.addEventListener('cancel', (event) => { event.preventDefault(); closeViewer(); });
viewer?.addEventListener('click', (event) => { if (event.target === viewer) closeViewer(); });
window.addEventListener('resize', () => {
  if (viewer?.open && !closing && activeLink) positionImage(expandedRect(activeLink.querySelector('img')));
});
