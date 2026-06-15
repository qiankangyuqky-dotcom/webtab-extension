// ============================================================
// WebTab · Cat Theme — new tab logic
// Clock, search, quick links and ambient paw-print animation.
// ============================================================

const PAW_FALLBACK = '🐾';

// --- Clock ---
function updateClock() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  document.getElementById('clock').innerHTML =
    `${hours}<span class="colon">:</span>${minutes}`;

  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  document.getElementById('date').textContent = now.toLocaleDateString('zh-CN', options);
}

updateClock();
setInterval(updateClock, 1000);

// --- Search ---
const searchInput = document.getElementById('search-input');

searchInput.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;
  const query = searchInput.value.trim();
  if (!query) return;

  // If it looks like a URL, navigate directly; otherwise search Google.
  if (/^https?:\/\//i.test(query) || /^[\w-]+\.\w{2,}/.test(query)) {
    window.location.href = query.startsWith('http') ? query : `https://${query}`;
  } else {
    window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
  }
});

// --- Quick links ---------------------------------------------------------

// Build a single quick-link tile. Uses the site's real favicon (warm and
// recognisable, not a generic letter badge); a paw print covers any miss.
function createQuickLink(site, index) {
  const link = document.createElement('a');
  link.className = 'quick-link';
  link.href = site.url;
  link.title = site.title || site.url;
  link.style.setProperty('--i', String(index));

  const icon = document.createElement('div');
  icon.className = 'quick-link-icon';

  let host = '';
  try {
    host = new URL(site.url).hostname;
  } catch {
    host = '';
  }

  if (host) {
    const img = document.createElement('img');
    img.alt = '';
    img.loading = 'lazy';
    img.width = 26;
    img.height = 26;
    img.src = `https://www.google.com/s2/favicons?domain=${host}&sz=64`;
    img.addEventListener('error', () => {
      icon.textContent = PAW_FALLBACK;
    });
    icon.appendChild(img);
  } else {
    icon.textContent = PAW_FALLBACK;
  }

  const title = document.createElement('span');
  title.className = 'quick-link-title';
  title.textContent = site.title || host || site.url;

  link.appendChild(icon);
  link.appendChild(title);
  return link;
}

const DEFAULT_SITES = [
  { title: 'GitHub', url: 'https://github.com' },
  { title: 'Google', url: 'https://google.com' },
  { title: 'YouTube', url: 'https://youtube.com' },
  { title: 'MDN', url: 'https://developer.mozilla.org' },
];

async function loadQuickLinks() {
  const container = document.getElementById('quick-links');
  let sites = DEFAULT_SITES;

  try {
    const top = await chrome.topSites.get();
    if (Array.isArray(top) && top.length) {
      sites = top.slice(0, 8);
    }
  } catch (err) {
    console.warn('Failed to load top sites, using defaults:', err);
  }

  const fragment = document.createDocumentFragment();
  sites.forEach((site, index) => fragment.appendChild(createQuickLink(site, index)));
  container.appendChild(fragment);
}

loadQuickLinks();

// --- Ambient drifting paw prints ----------------------------------------

function seedPaws() {
  const field = document.getElementById('paw-field');
  if (!field) return;

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;
  if (prefersReducedMotion) return;

  const PAW_COUNT = 9;
  for (let i = 0; i < PAW_COUNT; i += 1) {
    const paw = document.createElement('span');
    paw.className = 'paw-drift';
    paw.textContent = PAW_FALLBACK;

    const size = 14 + Math.random() * 22;
    const duration = 14 + Math.random() * 14;
    const delay = Math.random() * duration;

    paw.style.left = `${Math.random() * 100}vw`;
    paw.style.fontSize = `${size}px`;
    paw.style.animationDuration = `${duration}s`;
    paw.style.animationDelay = `-${delay}s`;

    field.appendChild(paw);
  }
}

seedPaws();

// --- Cat interaction: a little purr-squint on click ----------------------

const catStage = document.getElementById('cat-stage');
if (catStage) {
  catStage.addEventListener('click', () => {
    catStage.classList.remove('cat-stage--purr');
    // Force reflow so the animation can restart on rapid clicks.
    void catStage.offsetWidth;
    catStage.classList.add('cat-stage--purr');
  });
  catStage.addEventListener('animationend', () => {
    catStage.classList.remove('cat-stage--purr');
  });
}
