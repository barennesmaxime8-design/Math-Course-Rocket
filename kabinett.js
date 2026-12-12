/* Kabinett — die Resonanz hinter dem Code. */
const ACCESS_KEY = 'rocket-unblocked:access';
const SECRET_CODE = '0309';
const VIDEO_ID = 'yLyPzaTjnMw';

const lock = document.querySelector('#kabinett-lock');
const player = document.querySelector('#kabinett-player');
const stage = document.querySelector('#kabinett-cinema');
const form = document.querySelector('#kabinett-form');
const input = document.querySelector('#kabinett-code');
const error = document.querySelector('#kabinett-error');

function hasAccess() {
  try {
    return sessionStorage.getItem(ACCESS_KEY) === SECRET_CODE;
  } catch (error) {
    return false;
  }
}

function grant() {
  try {
    sessionStorage.setItem(ACCESS_KEY, SECRET_CODE);
  } catch (error) {
    /* Der Zugang gilt dann nur für diesen Aufruf. */
  }

  if (lock) lock.hidden = true;
  if (player) player.hidden = false;

  if (stage && !stage.querySelector('iframe')) {
    const frame = document.createElement('iframe');
    frame.src = 'https://www.youtube-nocookie.com/embed/' + VIDEO_ID + '?rel=0&modestbranding=1';
    frame.title = 'UNI PAR PEACE MAN — PEACE MAN';
    frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allowFullscreen = true;
    stage.append(frame);
  }
}

if (hasAccess()) {
  grant();
} else if (lock) {
  lock.hidden = false;
  input?.focus();
}

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (input && input.value.trim() === SECRET_CODE) {
    if (error) error.hidden = true;
    grant();
  } else {
    if (error) error.hidden = false;
    input?.select();
  }
});
