(() => {
  const display = document.getElementById('display');
  const keys = document.getElementById('keys');
  const kabinett = document.getElementById('kabinett');
  const kabinettClose = document.getElementById('kabinett-close');
  const gameFrame = document.getElementById('game-frame');
  const videoFrame = document.getElementById('video-frame');
  const SECRET = '0309';

  const state = { expr: '', justEvaluated: false, error: false };

  /* ---------- expression parser (no free-text eval) ---------- */
  function evaluate(src) {
    let i = 0;
    const skip = () => { while (src[i] === ' ') i++; };

    function factor() {
      skip();
      if (src[i] === '-') { i++; return -factor(); }
      if (src[i] === '+') { i++; return factor(); }
      if (src[i] === '(') {
        i++;
        const value = sum();
        skip();
        if (src[i] === ')') i++;
        return value;
      }
      const start = i;
      while (i < src.length && /[0-9.]/.test(src[i])) i++;
      if (start === i) throw new Error('bad');
      const value = parseFloat(src.slice(start, i));
      if (!Number.isFinite(value)) throw new Error('bad');
      return value;
    }

    function product() {
      let value = factor();
      for (;;) {
        skip();
        const op = src[i];
        if (op !== '*' && op !== '/') return value;
        i++;
        const right = factor();
        value = op === '*' ? value * right : value / right;
      }
    }

    function sum() {
      let value = product();
      for (;;) {
        skip();
        const op = src[i];
        if (op !== '+' && op !== '-') return value;
        i++;
        const right = product();
        value = op === '+' ? value + right : value - right;
      }
    }

    const result = sum();
    skip();
    if (i < src.length) throw new Error('bad');
    return result;
  }

  /* ---------- display ---------- */
  function render() {
    if (state.error) {
      display.textContent = 'Erreur';
      return;
    }
    const pretty = state.expr
      .replace(/\*/g, '×')
      .replace(/\//g, '÷')
      .replace(/-/g, '−');
    display.textContent = pretty === '' ? '0' : pretty;
    display.scrollLeft = display.scrollWidth;
  }

  function resetError() {
    state.error = false;
  }

  /* ---------- input ---------- */
  function inputDigit(digit) {
    resetError();
    if (state.justEvaluated) {
      state.expr = '';
      state.justEvaluated = false;
    }
    state.expr += digit;
    render();
  }

  function inputDecimal() {
    resetError();
    if (state.justEvaluated) {
      state.expr = '';
      state.justEvaluated = false;
    }
    const tail = /(\d+\.?\d*)$/.exec(state.expr);
    if (tail && tail[1].includes('.')) return;
    state.expr += tail ? '.' : '0.';
    render();
  }

  function inputOperator(op) {
    resetError();
    state.justEvaluated = false;
    if (state.expr === '' || state.expr === '-') {
      if (op === '-') {
        state.expr = '-';
        render();
      }
      return;
    }
    if (/[+\-*/]$/.test(state.expr)) state.expr = state.expr.slice(0, -1);
    state.expr += op;
    render();
  }

  function applyPercent() {
    resetError();
    const tail = /(\d+\.?\d*)$/.exec(state.expr);
    if (!tail) return;
    const value = Math.round((parseFloat(tail[1]) / 100) * 1e10) / 1e10;
    state.expr = state.expr.slice(0, tail.index) + String(value);
    state.justEvaluated = false;
    render();
  }

  function clearAll() {
    state.expr = '';
    state.justEvaluated = false;
    resetError();
    render();
  }

  function backspace() {
    resetError();
    if (state.justEvaluated) {
      clearAll();
      return;
    }
    state.expr = state.expr.slice(0, -1);
    render();
  }

  function equals() {
    resetError();
    const raw = state.expr.replace(/[+\-*/]+$/, '');
    if (raw === SECRET) {
      unlock();
      return;
    }
    if (raw === '' || raw === '-') return;
    try {
      const value = evaluate(raw);
      if (!Number.isFinite(value)) throw new Error('infinite');
      state.expr = String(Math.round(value * 1e10) / 1e10);
      state.justEvaluated = true;
    } catch {
      state.expr = '';
      state.error = true;
    }
    render();
  }

  /* ---------- easter egg ---------- */
  function loadFrame(frame) {
    if (frame && !frame.getAttribute('src')) frame.src = frame.dataset.src;
  }

  function unlock() {
    clearAll();
    loadFrame(gameFrame);
    loadFrame(videoFrame);
    kabinett.hidden = false;
    document.body.classList.add('unlocked');
    kabinett.scrollIntoView({ behavior: 'smooth', block: 'start' });
    kabinettClose.focus({ preventScroll: true });
  }

  function closeKabinett() {
    kabinett.hidden = true;
    document.body.classList.remove('unlocked');
    gameFrame.removeAttribute('src');
    videoFrame.removeAttribute('src');
    document.querySelector('.calculator').scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  /* ---------- wiring ---------- */
  keys.addEventListener('click', (event) => {
    const key = event.target.closest('button');
    if (!key) return;
    if (key.dataset.digit !== undefined) return inputDigit(key.dataset.digit);
    if (key.dataset.op !== undefined) return inputOperator(key.dataset.op);
    switch (key.dataset.action) {
      case 'clear': return clearAll();
      case 'back': return backspace();
      case 'percent': return applyPercent();
      case 'decimal': return inputDecimal();
      case 'equals': return equals();
      default: return undefined;
    }
  });

  kabinettClose.addEventListener('click', closeKabinett);

  document.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const key = event.key;
    if (/^[0-9]$/.test(key)) { event.preventDefault(); inputDigit(key); return; }
    if (key === '.' || key === ',') { event.preventDefault(); inputDecimal(); return; }
    if (key === '+' || key === '-') { event.preventDefault(); inputOperator(key); return; }
    if (key === '*' || key === 'x' || key === 'X') { event.preventDefault(); inputOperator('*'); return; }
    if (key === '/') { event.preventDefault(); inputOperator('/'); return; }
    if (key === 'Enter' || key === '=') { event.preventDefault(); equals(); return; }
    if (key === 'Backspace') { event.preventDefault(); backspace(); return; }
    if (key === 'Escape' || key === 'c' || key === 'C') {
      event.preventDefault();
      if (!kabinett.hidden) closeKabinett();
      else clearAll();
    }
  });

  render();
})();
