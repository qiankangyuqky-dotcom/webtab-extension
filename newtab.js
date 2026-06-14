// ============================================================
// WebTab — Custom New Tab Page
// Clock, greeting, search (multi-engine), quick links.
// ============================================================

// --- Greeting + Clock ---
function greetingFor(hour) {
  if (hour < 5) return '夜深了';
  if (hour < 9) return '早上好';
  if (hour < 12) return '上午好';
  if (hour < 14) return '中午好';
  if (hour < 18) return '下午好';
  if (hour < 23) return '晚上好';
  return '夜深了';
}

const clockTimeEl = document.getElementById('clock-time');
const clockSecondsEl = document.getElementById('clock-seconds');
const dateEl = document.getElementById('date');
const greetingEl = document.getElementById('greeting');

function updateClock() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');

  clockTimeEl.textContent = `${hours}:${minutes}`;
  clockSecondsEl.textContent = seconds;
  greetingEl.textContent = greetingFor(now.getHours());

  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  dateEl.textContent = now.toLocaleDateString('zh-CN', options);
}

updateClock();
setInterval(updateClock, 1000);

// --- Search (with switchable engine) ---
const SEARCH_ENGINES = [
  { id: 'google', label: 'G', url: 'https://www.google.com/search?q=' },
  { id: 'bing', label: 'b', url: 'https://www.bing.com/search?q=' },
  { id: 'duckduckgo', label: 'D', url: 'https://duckduckgo.com/?q=' },
];
const ENGINE_KEY = 'webtab_search_engine';

const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const engineBtn = document.getElementById('search-engine');
const engineIcon = document.getElementById('search-engine-icon');

function currentEngineIndex() {
  const saved = localStorage.getItem(ENGINE_KEY);
  const idx = SEARCH_ENGINES.findIndex((e) => e.id === saved);
  return idx >= 0 ? idx : 0;
}

let engineIndex = currentEngineIndex();

function renderEngine() {
  const engine = SEARCH_ENGINES[engineIndex];
  engineIcon.textContent = engine.label;
  engineBtn.title = `搜索引擎：${engine.id}（点击切换）`;
}

renderEngine();

engineBtn.addEventListener('click', () => {
  engineIndex = (engineIndex + 1) % SEARCH_ENGINES.length;
  try {
    localStorage.setItem(ENGINE_KEY, SEARCH_ENGINES[engineIndex].id);
  } catch {
    // Non-fatal if storage is unavailable.
  }
  renderEngine();
  searchInput.focus();
});

function looksLikeUrl(value) {
  return /^https?:\/\//i.test(value) || /^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(value);
}

searchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const query = searchInput.value.trim();
  if (!query) return;

  if (looksLikeUrl(query)) {
    window.location.href = query.startsWith('http') ? query : `https://${query}`;
  } else {
    window.location.href = SEARCH_ENGINES[engineIndex].url + encodeURIComponent(query);
  }
});

// Focus the search box on load for fast typing.
searchInput.focus();

// --- Quick Links (Top Sites) ---
const FALLBACK_SITES = [
  { title: 'GitHub', url: 'https://github.com' },
  { title: 'Google', url: 'https://google.com' },
  { title: 'YouTube', url: 'https://youtube.com' },
  { title: 'MDN', url: 'https://developer.mozilla.org' },
];

function faviconUrl(siteUrl) {
  try {
    const { hostname } = new URL(siteUrl);
    return `https://www.google.com/s2/favicons?domain=${hostname}&sz=64`;
  } catch {
    return null;
  }
}

function buildQuickLink(site) {
  const link = document.createElement('a');
  link.className = 'quick-link';
  link.href = site.url;
  link.title = site.title || site.url;

  const icon = document.createElement('div');
  icon.className = 'quick-link-icon';

  const favicon = faviconUrl(site.url);
  if (favicon) {
    const img = document.createElement('img');
    img.src = favicon;
    img.alt = '';
    img.loading = 'lazy';
    // Fall back to a letter tile if the favicon fails to load.
    img.addEventListener('error', () => {
      icon.textContent = (site.title || site.url)[0].toUpperCase();
    });
    icon.appendChild(img);
  } else {
    icon.textContent = (site.title || site.url)[0].toUpperCase();
  }

  const title = document.createElement('span');
  title.className = 'quick-link-title';
  let label = site.title;
  if (!label) {
    try {
      label = new URL(site.url).hostname;
    } catch {
      label = site.url;
    }
  }
  title.textContent = label;

  link.appendChild(icon);
  link.appendChild(title);
  return link;
}

async function loadQuickLinks() {
  const container = document.getElementById('quick-links');

  let sites = FALLBACK_SITES;
  try {
    if (typeof chrome !== 'undefined' && chrome.topSites) {
      const top = await chrome.topSites.get();
      if (Array.isArray(top) && top.length) {
        sites = top.slice(0, 10);
      }
    }
  } catch (err) {
    console.warn('Failed to load top sites:', err);
  }

  const fragment = document.createDocumentFragment();
  sites.forEach((site) => fragment.appendChild(buildQuickLink(site)));
  container.appendChild(fragment);
}

loadQuickLinks();
