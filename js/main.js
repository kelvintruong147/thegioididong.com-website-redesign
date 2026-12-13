// Hero carousel: arrows, dots and autoplay
(function heroCarousel() {
  const root = document.querySelector('[data-carousel]');
  if (!root) return;
  const track = root.querySelector('[data-track]');
  const slides = track.children;
  const dotsWrap = root.querySelector('[data-dots]');
  let index = 0;
  let timer;

  const dots = Array.from(slides, (_, i) => {
    const dot = document.createElement('button');
    dot.className = 'hero__dot';
    dot.setAttribute('aria-label', `Banner ${i + 1}`);
    dot.addEventListener('click', () => go(i));
    dotsWrap.appendChild(dot);
    return dot;
  });

  function go(i) {
    index = (i + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d, n) => d.setAttribute('aria-current', String(n === index)));
    restart();
  }

  function restart() {
    clearInterval(timer);
    timer = setInterval(() => go(index + 1), 5000);
  }

  root.querySelector('[data-prev]').addEventListener('click', () => go(index - 1));
  root.querySelector('[data-next]').addEventListener('click', () => go(index + 1));
  root.addEventListener('mouseenter', () => clearInterval(timer));
  root.addEventListener('mouseleave', restart);
  go(0);
})();

// Promotions row: arrow scrolls by one card, loops back at the end
(function promoScroller() {
  const row = document.querySelector('[data-scroller]');
  const next = document.querySelector('[data-scroll-next]');
  if (!row || !next) return;
  next.addEventListener('click', () => {
    const step = row.firstElementChild.getBoundingClientRect().width + 25;
    const atEnd = row.scrollLeft + row.clientWidth >= row.scrollWidth - 2;
    row.scrollTo({ left: atEnd ? 0 : row.scrollLeft + step });
  });
})();

// Support cards: custom progress scrollbar synced with the row
(function supportScrollbar() {
  const row = document.querySelector('[data-support-row]');
  const bar = document.querySelector('[data-scrollbar]');
  if (!row || !bar) return;
  const thumb = bar.querySelector('[data-thumb]');

  function sync() {
    const max = row.scrollWidth - row.clientWidth;
    const thumbPct = 12.5; // fixed thumb width from the design
    thumb.style.left = max > 0 ? `${(row.scrollLeft / max) * (100 - thumbPct)}%` : '0';
    bar.style.visibility = max > 0 ? 'visible' : 'hidden';
  }

  bar.addEventListener('click', (e) => {
    const rect = bar.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    row.scrollTo({ left: pct * (row.scrollWidth - row.clientWidth) });
  });

  row.addEventListener('scroll', sync, { passive: true });
  window.addEventListener('resize', sync);
  sync();
})();

// Promo popup: opens 12s after load, once per browser session
(function promoPopup() {
  const popup = document.querySelector('[data-popup]');
  if (!popup || sessionStorage.getItem('promoSeen')) return;
  const close = () => { popup.hidden = true; };
  setTimeout(() => {
    popup.hidden = false;
    sessionStorage.setItem('promoSeen', '1');
    popup.querySelector('[data-popup-close]').focus();
  }, 12000);
  popup.querySelector('[data-popup-close]').addEventListener('click', close);
  popup.addEventListener('click', (e) => { if (e.target === popup) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
})();
