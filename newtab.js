// ============================================================
// WebTab — Cozy Cat New Tab
// Clock, search, quick links, and a little ambient life.
// ============================================================

// --- Clock ---
function updateClock() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  document.getElementById('clock').textContent = `${hours}:${minutes}`;

  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  document.getElementById('date').textContent = now.toLocaleDateString('zh-CN', options);
}

updateClock();
setInterval(updateClock, 1000);

// --- Search (cat perks up while you type) ---
const searchInput = document.getElementById('search-input');

searchInput.addEventListener('focus', () => document.body.classList.add('is-searching'));
searchInput.addEventListener('blur', () => document.body.classList.remove('is-searching'));

searchInput.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;
  const query = searchInput.value.trim();
  if (!query) return;

  if (/^https?:\/\//i.test(query) || /^[\w-]+\.\w{2,}/.test(query)) {
    window.location.href = query.startsWith('http') ? query : `https://${query}`;
  } else {
    window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
  }
});

// --- Quick links (favicon-first, paw fallback — no generic letter chips) ---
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

  const src = faviconUrl(site.url);
  if (src) {
    const img = document.createElement('img');
    img.src = src;
    img.alt = '';
    img.loading = 'lazy';
    // Fall back to a paw if the favicon can't load — never a bare letter.
    img.addEventListener('error', () => {
      icon.textContent = '🐾';
      img.remove();
    });
    icon.appendChild(img);
  } else {
    icon.textContent = '🐾';
  }

  const title = document.createElement('span');
  title.className = 'quick-link-title';
  try {
    title.textContent = site.title || new URL(site.url).hostname;
  } catch {
    title.textContent = site.title || site.url;
  }

  link.appendChild(icon);
  link.appendChild(title);
  return link;
}

async function loadQuickLinks() {
  const container = document.getElementById('quick-links');

  const fallback = [
    { title: 'GitHub', url: 'https://github.com' },
    { title: 'Google', url: 'https://google.com' },
    { title: 'YouTube', url: 'https://youtube.com' },
    { title: 'MDN', url: 'https://developer.mozilla.org' },
  ];

  let sites = fallback;
  try {
    const top = await chrome.topSites.get();
    if (Array.isArray(top) && top.length) sites = top.slice(0, 8);
  } catch (err) {
    console.warn('Failed to load top sites:', err);
  }

  sites.forEach((site, i) => {
    const link = buildQuickLink(site);
    link.style.animationDelay = `${i * 55}ms`;
    container.appendChild(link);
  });
}

loadQuickLinks();

// --- Ambient backdrop: stars + drifting dust motes ---
function seedScene() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const stars = document.getElementById('stars');
  const dust = document.getElementById('dust');
  if (!stars || !dust) return;

  const frag = document.createDocumentFragment();
  for (let i = 0; i < 26; i++) {
    const s = document.createElement('span');
    s.style.left = `${Math.random() * 100}%`;
    s.style.top = `${Math.random() * 62}%`;
    s.style.setProperty('--dur', `${2 + Math.random() * 3}s`);
    s.style.animationDelay = `${Math.random() * 3}s`;
    frag.appendChild(s);
  }
  stars.appendChild(frag);

  const dustFrag = document.createDocumentFragment();
  for (let i = 0; i < 14; i++) {
    const d = document.createElement('span');
    d.style.left = `${Math.random() * 100}%`;
    d.style.setProperty('--dur', `${11 + Math.random() * 9}s`);
    d.style.animationDelay = `${Math.random() * 12}s`;
    const scale = 0.5 + Math.random();
    d.style.transform = `scale(${scale})`;
    dustFrag.appendChild(d);
  }
  dust.appendChild(dustFrag);
}

seedScene();
