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

const courseCards = document.querySelectorAll('.course-card');
const searchInput = document.querySelector('#course-search');
const noResults = document.querySelector('#no-results');

function updateCourses() {
  const query = searchInput.value.trim().toLocaleLowerCase('de');
  let visibleCount = 0;
  courseCards.forEach((card) => {
    const visible = card.dataset.search.toLocaleLowerCase('de').includes(query);
    card.hidden = !visible;
    if (visible) visibleCount += 1;
  });
  noResults.hidden = visibleCount !== 0;
}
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

// Duck Math is a full app with its own routes and API, so it cannot live behind a
// path prefix. It gets its own port: nginx proxies port 3004 to duckmath.org, and
// the page is served on port 3000 of the same domain, so the frame stays same-site.
// Duck Math, YouTube and Crazy Games need their own origin (absolute routes + their
// own API), so nginx proxies them on their own ports of the same host:
// 3004 -> duckmath.org, 3006 -> www.youtube.com, 3007 -> www.crazygames.com,
// 3008 -> www.google.com.
function proxyOrigin(port) {
  const url = new URL(window.location.href);
  if (url.hostname.startsWith('3000-')) {
    url.hostname = port + url.hostname.slice(4);
  } else {
    url.port = port;
  }
  url.search = '';
  url.hash = '';
  return url;
}

function resolveGameUrl(game) {
  if (game === 'duck') {
    const url = proxyOrigin('3004');
    url.pathname = '/';
    return url.toString();
  }
  if (game === 'youtube') {
    const url = proxyOrigin('3006');
    url.pathname = '/';
    return url.toString();
  }
  if (game === 'crazygames') {
    const url = proxyOrigin('3007');
    url.pathname = '/';
    return url.toString();
  }
  if (game === 'google') {
    const url = proxyOrigin('3008');
    url.pathname = '/';
    return url.toString();
  }
  return game;
}

function openGame(button) {
  playerTrigger = button;
  playerName.textContent = button.dataset.gameTitle;
  playerFrame.title = button.dataset.gameTitle;
  playerFrame.src = resolveGameUrl(button.dataset.game);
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
