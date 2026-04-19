// ═══════════════════════════════════════
// index.js — home page only
// ═══════════════════════════════════════

// ── MARQUEE CLONE ───────────────────────
// Duplicates marquee items so the scroll loops seamlessly
const mt = document.querySelector('.marquee-track');
if (mt) mt.innerHTML += mt.innerHTML;

// ── ANIMATED STAT COUNTERS ──────────────
// Counts up the numbers (7+, 300+, 100%) when they scroll into view
function runCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const end = +el.dataset.count;
    const suf = el.dataset.suffix || '';
    let cur = 0;
    const step = end / 55;
    const t = setInterval(() => {
      cur += step;
      if (cur >= end) { cur = end; clearInterval(t); }
      el.textContent = Math.floor(cur) + suf;
    }, 22);
  });
}
const statsEl = document.querySelector('.about-stats');
if (statsEl) {
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) runCounters();
  }).observe(statsEl);
}

// ── HOVER EXPAND CURSOR on cards ────────
document.querySelectorAll('.w-card, .spec-row').forEach(el => {
  el.addEventListener('mouseenter', () => document.querySelector('.cursor-ring').classList.add('expand'));
  el.addEventListener('mouseleave', () => document.querySelector('.cursor-ring').classList.remove('expand'));
});
