// ═══════════════════════════════════════
// work.js — gallery page only
// ═══════════════════════════════════════

// ── GALLERY FILTER ──────────────────────
// Filters gallery items by category when filter buttons are clicked
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const cat = btn.dataset.cat;
    document.querySelectorAll('.g-item').forEach(item => {
      const show = cat === 'all' || item.dataset.cat === cat;
      item.style.transition = 'opacity 0.35s, transform 0.35s';
      if (show) {
        item.style.display = 'block';
        setTimeout(() => { item.style.opacity = '1'; item.style.transform = 'scale(1)'; }, 10);
      } else {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.95)';
        setTimeout(() => { item.style.display = 'none'; }, 360);
      }
    });
  });
});

// ── LIGHTBOX ────────────────────────────
// Click a gallery image to view it enlarged
const lightbox     = document.querySelector('.lightbox');
const lightboxImg  = document.querySelector('.lightbox img');
const lightboxCap  = document.querySelector('.lightbox-caption');
const lightboxClose = document.querySelector('.lightbox-close');

document.querySelectorAll('.g-item').forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    const cap = item.querySelector('.g-item-over span');
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    if (lightboxCap && cap) lightboxCap.textContent = cap.textContent;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

if (lightboxClose) {
  lightboxClose.addEventListener('click', closeLightbox);
}
if (lightbox) {
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
});

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

// ── CURSOR EXPAND on gallery items ──────
document.querySelectorAll('.g-item').forEach(el => {
  el.addEventListener('mouseenter', () => document.querySelector('.cursor-ring').classList.add('expand'));
  el.addEventListener('mouseleave', () => document.querySelector('.cursor-ring').classList.remove('expand'));
});
