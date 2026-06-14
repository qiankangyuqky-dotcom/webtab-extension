// ============================================================
// WebTab — Widgets
// Focus timer (Pomodoro), daily quote (hitokoto), local notes.
// All state is kept in localStorage; no external keys required.
// ============================================================

// ------------------------------------------------------------
// Focus timer — a lightweight 25-minute Pomodoro with a
// conic-gradient progress ring.
// ------------------------------------------------------------
(function initFocusTimer() {
  const FOCUS_MINUTES = 25;
  const TOTAL = FOCUS_MINUTES * 60;

  const root = document.getElementById('focus');
  const ring = document.getElementById('focus-ring');
  const timeEl = document.getElementById('focus-time');
  const labelEl = document.getElementById('focus-label');
  const toggleBtn = document.getElementById('focus-toggle');
  const resetBtn = document.getElementById('focus-reset');
  if (!root || !ring || !timeEl || !toggleBtn || !resetBtn) return;

  let remaining = TOTAL;
  let running = false;
  let intervalId = null;

  function format(totalSeconds) {
    const m = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
    const s = String(totalSeconds % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function render() {
    timeEl.textContent = format(remaining);
    const progress = ((TOTAL - remaining) / TOTAL) * 100;
    ring.style.setProperty('--progress', progress.toFixed(1));
    root.classList.toggle('focus--running', running);
    toggleBtn.textContent = running ? '暂停' : remaining === TOTAL ? '开始' : '继续';
  }

  function tick() {
    if (remaining > 0) {
      remaining -= 1;
      render();
      return;
    }
    stop();
    labelEl.textContent = '完成 🎉';
    // A gentle two-beep chime; ignored if audio is blocked.
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [0, 0.2].forEach((offset) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.value = 660;
        gain.gain.setValueAtTime(0.0001, ctx.currentTime + offset);
        gain.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + offset + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + offset + 0.18);
        osc.connect(gain).connect(ctx.destination);
        osc.start(ctx.currentTime + offset);
        osc.stop(ctx.currentTime + offset + 0.2);
      });
    } catch {
      // Audio is best-effort.
    }
  }

  function start() {
    if (running) return;
    running = true;
    labelEl.textContent = '专注中';
    intervalId = setInterval(tick, 1000);
    render();
  }

  function stop() {
    running = false;
    if (intervalId) clearInterval(intervalId);
    intervalId = null;
    if (remaining > 0) labelEl.textContent = '已暂停';
    render();
  }

  function reset() {
    stop();
    remaining = TOTAL;
    labelEl.textContent = '专注';
    render();
  }

  toggleBtn.addEventListener('click', () => (running ? stop() : start()));
  resetBtn.addEventListener('click', reset);

  render();
})();

// ------------------------------------------------------------
// Daily quote — hitokoto (一言), a free, key-less quote API.
// Falls back silently to a built-in line on failure.
// ------------------------------------------------------------
(function initHitokoto() {
  const root = document.getElementById('hitokoto');
  const textEl = document.getElementById('hitokoto-text');
  const fromEl = document.getElementById('hitokoto-from');
  if (!root || !textEl) return;

  const FALLBACK = { text: '种一棵树最好的时间是十年前，其次是现在。', from: '谚语' };

  function show({ text, from }) {
    textEl.textContent = text;
    fromEl.textContent = from || '';
    root.classList.add('hitokoto--ready');
  }

  async function load() {
    try {
      const res = await fetch('https://v1.hitokoto.cn/?c=d&c=i&c=k&encode=json');
      if (!res.ok) throw new Error(`hitokoto ${res.status}`);
      const data = await res.json();
      if (!data || !data.hitokoto) throw new Error('hitokoto empty');
      show({ text: data.hitokoto, from: data.from });
    } catch (err) {
      console.warn('Failed to load hitokoto:', err);
      show(FALLBACK);
    }
  }

  load();
})();

// ------------------------------------------------------------
// Notes — a tiny auto-saving scratchpad backed by localStorage.
// ------------------------------------------------------------
(function initNotes() {
  const NOTES_KEY = 'webtab_notes';
  const SAVE_DELAY = 500;

  const area = document.getElementById('notes-area');
  const status = document.getElementById('notes-status');
  if (!area) return;

  try {
    area.value = localStorage.getItem(NOTES_KEY) || '';
  } catch {
    // Storage may be unavailable; start empty.
  }

  let saveTimer = null;

  area.addEventListener('input', () => {
    if (status) {
      status.textContent = '保存中…';
      status.classList.add('notes-status--saving');
    }
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try {
        localStorage.setItem(NOTES_KEY, area.value);
        if (status) {
          status.textContent = '已保存';
          status.classList.remove('notes-status--saving');
        }
      } catch {
        if (status) status.textContent = '无法保存';
      }
    }, SAVE_DELAY);
  });
})();
