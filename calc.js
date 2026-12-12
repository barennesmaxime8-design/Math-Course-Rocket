/* Rechner — normale Arithmetik, ausser dem geheimen Code. */
const ACCESS_KEY = 'rocket-unblocked:access';
const SECRET_CODE = '0309';

const display = document.querySelector('#calc-display');
const keys = document.querySelector('#calc-keys');

const OPERATORS = ['+', '−', '×', '÷'];

let expression = '';
let result = '';
let finished = false;

function paint() {
  if (display) display.textContent = expression || result || '0';
}

function clearAll() {
  expression = '';
  result = '';
  finished = false;
  paint();
}

function pressDigit(digit) {
  if (finished) {
    expression = '';
    result = '';
    finished = false;
  }
  expression += digit;
  paint();
}

function pressOperator(operator) {
  finished = false;
  if (!expression) {
    if (result) {
      expression = result;
    } else if (operator !== '−') {
      return;
    }
  }
  if (OPERATORS.includes(expression.slice(-1))) {
    expression = expression.slice(0, -1) + operator;
  } else {
    expression += operator;
  }
  paint();
}

function pressDot() {
  if (finished) {
    expression = '';
    result = '';
    finished = false;
  }
  const tail = expression.split(/[+−×÷]/).pop();
  if (tail.includes('.')) return;
  expression += tail === '' ? '0.' : '.';
  paint();
}

function pressBack() {
  if (finished) {
    clearAll();
    return;
  }
  expression = expression.slice(0, -1);
  paint();
}

function unlock() {
  try {
    sessionStorage.setItem(ACCESS_KEY, SECRET_CODE);
  } catch (error) {
    /* Ohne Speicher fragt die Seite selbst nach dem Code. */
  }
  window.location.href = 'kabinett.html';
}

function evaluate() {
  const raw = expression.trim();
  if (!raw) return;

  if (raw === SECRET_CODE) {
    unlock();
    return;
  }

  const parsed = raw.replace(/÷/g, '/').replace(/×/g, '*').replace(/−/g, '-');
  if (!/^[0-9+\-*/.]+$/.test(parsed)) return;

  let value;
  try {
    value = Function('"use strict"; return (' + parsed + ')')();
  } catch (error) {
    if (display) display.textContent = 'Fehler';
    return;
  }

  if (typeof value !== 'number' || !Number.isFinite(value)) {
    if (display) display.textContent = 'Fehler';
    return;
  }

  result = Number.isInteger(value) ? String(value) : String(parseFloat(value.toFixed(10)));
  expression = '';
  finished = true;
  paint();
}

function pressKey(key) {
  if (/^[0-9]$/.test(key)) return pressDigit(key);
  if (OPERATORS.includes(key)) return pressOperator(key);
  if (key === '.') return pressDot();
  if (key === '=') return evaluate();
  if (key === 'C') return clearAll();
  if (key === 'back') return pressBack();
  return undefined;
}

keys?.addEventListener('click', (event) => {
  const key = event.target.closest('[data-key]');
  if (key) pressKey(key.dataset.key);
});

/* Die Tastatur rechnet mit, ausser in Suchfeld und Notiz. */
document.addEventListener('keydown', (event) => {
  if (!display || event.ctrlKey || event.metaKey || event.altKey) return;
  const tag = event.target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

  const key = event.key;
  if (/^[0-9]$/.test(key)) pressKey(key);
  else if (key === '+' || key === '-') pressKey(key === '-' ? '−' : '+');
  else if (key === '*' || key === 'x' || key === 'X') pressKey('×');
  else if (key === '/') {
    event.preventDefault();
    pressKey('÷');
  } else if (key === '.' || key === ',') pressKey('.');
  else if (key === 'Enter' || key === '=') {
    event.preventDefault();
    pressKey('=');
  } else if (key === 'Backspace') pressKey('back');
  else if (key === 'Escape' || key === 'c' || key === 'C') pressKey('C');
});

paint();
