const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Ghost menu: visible at the top, on hover of the top edge, and on focus. */
const header = document.querySelector('#site-header');
const topEdge = document.querySelector('.top-edge');

function setHeader(visible) {
  header.classList.toggle('is-visible', visible);
}

setHeader(true);

topEdge?.addEventListener('mouseenter', () => setHeader(true));
header?.addEventListener('mouseleave', () => {
  if (window.scrollY > 160) setHeader(false);
});
document.addEventListener('focusin', (event) => {
  if (header?.contains(event.target)) setHeader(true);
});

/* Scroll: hairline progress + the KURSE monolith compressing upwards. */
const progressRule = document.querySelector('.progress-rule');
const heroWord = document.querySelector('.hero-word');
let lastScroll = window.scrollY;
let scrollQueued = false;

function paintScroll() {
  scrollQueued = false;
  const y = window.scrollY;

  if (progressRule) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressRule.style.transform = `scaleY(${max > 0 ? Math.min(y / max, 1) : 0})`;
  }

  if (heroWord && !reducedMotion) {
    const progress = Math.min(y / 760, 1);
    heroWord.style.transform = `translate(-50%, ${-progress * 96}px) scale(${1 - progress * 0.38})`;
    heroWord.style.opacity = String(1 - progress * 0.9);
  }

  if (y < 40 || y < lastScroll - 4) {
    setHeader(true);
  } else if (y > lastScroll + 4 && y > 160 && !header?.matches(':hover') && !header?.contains(document.activeElement)) {
    setHeader(false);
  }

  lastScroll = y;
}

window.addEventListener(
  'scroll',
  () => {
    if (!scrollQueued) {
      scrollQueued = true;
      requestAnimationFrame(paintScroll);
    }
  },
  { passive: true }
);
paintScroll();

/* Curriculum matrix: filters + search. */
const cards = Array.from(document.querySelectorAll('.course-card'));
const chips = Array.from(document.querySelectorAll('[data-filter]'));
const searchInput = document.querySelector('#course-search');
const emptyState = document.querySelector('#empty-state');
const grid = document.querySelector('#course-grid');
let activeFilter = 'all';

function applyCourses() {
  const query = (searchInput?.value || '').trim().toLocaleLowerCase('de');
  let visible = 0;

  cards.forEach((card) => {
    const matchesFilter = activeFilter === 'all' || card.dataset.category === activeFilter;
    const matchesSearch = !query || card.dataset.search.toLocaleLowerCase('de').includes(query);
    const show = matchesFilter && matchesSearch;
    card.hidden = !show;
    if (show) visible += 1;
  });

  if (emptyState) emptyState.hidden = visible !== 0;
}

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    activeFilter = chip.dataset.filter;
    chips.forEach((item) => {
      const selected = item === chip;
      item.classList.toggle('is-active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    applyCourses();
    if (chip.dataset.hero === 'true') {
      grid?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  });
});

searchInput?.addEventListener('input', applyCourses);
applyCourses();

/* Cinema mode: dim everything but the resonance. */
const cinemaToggle = document.querySelector('#cinema-toggle');

function setCinema(on) {
  document.body.classList.toggle('cinema', on);
  cinemaToggle?.setAttribute('aria-pressed', String(on));
  if (cinemaToggle) cinemaToggle.textContent = on ? 'Kinomodus beenden' : 'Kinomodus';
}

cinemaToggle?.addEventListener('click', () => {
  const on = !document.body.classList.contains('cinema');
  setCinema(on);
  if (on) {
    document.querySelector('#cinema')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && document.body.classList.contains('cinema')) setCinema(false);
});

/* Sync-note: local only, printable as a clean sheet. */
const NOTE_KEY = 'rocket-unblocked:sync-note';
const note = document.querySelector('#sync-note');
const noteStatus = document.querySelector('#note-status');
const notePrint = document.querySelector('.note-print');

if (note) {
  try {
    const saved = localStorage.getItem(NOTE_KEY);
    if (saved) note.value = saved;
  } catch (error) {
    /* Storage can be unavailable; the note still works in memory. */
  }

  note.addEventListener('input', () => {
    try {
      localStorage.setItem(NOTE_KEY, note.value);
      if (noteStatus) noteStatus.textContent = 'Lokal gespeichert — nur in diesem Browser.';
    } catch (error) {
      if (noteStatus) noteStatus.textContent = 'Speichern nicht möglich — die Notiz bleibt offen.';
    }
  });
}

document.querySelector('#note-print')?.addEventListener('click', () => {
  if (notePrint) {
    notePrint.textContent = note?.value.trim() || 'Noch keine Notiz — die Seite bleibt still.';
  }
  window.print();
});

/* Reveal on scroll. */
const revealItems = document.querySelectorAll('.reveal');
if (!reducedMotion && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-in'));
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
