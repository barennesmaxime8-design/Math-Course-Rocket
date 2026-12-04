const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.primary-nav');

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Menü öffnen' : 'Menü schließen');
  nav.classList.toggle('open', !isOpen);
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Menü öffnen');
  });
});

const filterButtons = document.querySelectorAll('.filter-button');
const courseCards = document.querySelectorAll('.course-card');
const searchInput = document.querySelector('#course-search');
const noResults = document.querySelector('#no-results');
let activeFilter = 'all';

function updateCourses() {
  const query = searchInput.value.trim().toLocaleLowerCase('de');
  let visibleCount = 0;
  courseCards.forEach((card) => {
    const matchesFilter = activeFilter === 'all' || card.dataset.category === activeFilter;
    const matchesSearch = card.dataset.search.toLocaleLowerCase('de').includes(query);
    const visible = matchesFilter && matchesSearch;
    card.hidden = !visible;
    if (visible) visibleCount += 1;
  });
  noResults.hidden = visibleCount !== 0;
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    updateCourses();
  });
});
searchInput?.addEventListener('input', updateCourses);

const feedback = document.querySelector('#quiz-feedback');
document.querySelectorAll('.answer-button').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.answer-button').forEach((answer) => {
      answer.classList.remove('selected', 'correct', 'incorrect');
    });
    button.classList.add('selected');
    if (button.dataset.answer === 'correct') {
      button.classList.add('correct');
      feedback.textContent = 'Richtig! 25 % von 40 € sind 10 €. Stark gerechnet!';
    } else {
      button.classList.add('incorrect');
      feedback.textContent = 'Noch nicht ganz. 25 % ist ein Viertel — teile 40 € durch 4.';
    }
  });
});

const player = document.querySelector('#game-player');
const playerFrame = document.querySelector('#game-player-iframe');
const playerName = document.querySelector('#game-player-name');
const playerClose = document.querySelector('#game-player-close');
let playerTrigger = null;

function openGame(button) {
  playerTrigger = button;
  playerName.textContent = button.dataset.gameTitle;
  playerFrame.title = button.dataset.gameTitle;
  playerFrame.src = button.dataset.game;
  player.hidden = false;
  document.body.classList.add('player-open');
  playerClose.focus();
}

function closeGame() {
  if (player.hidden) return;
  player.hidden = true;
  playerFrame.src = 'about:blank';
  document.body.classList.remove('player-open');
  playerTrigger?.focus();
}

document.querySelectorAll('[data-game]').forEach((button) => {
  button.addEventListener('click', () => openGame(button));
});
playerClose.addEventListener('click', closeGame);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeGame();
});

document.querySelector('#year').textContent = new Date().getFullYear();
