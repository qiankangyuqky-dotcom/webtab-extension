// ============================================================
// WebTab - Custom New Tab Page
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

// --- Search ---
const searchInput = document.getElementById('search-input');

searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const query = searchInput.value.trim();
    if (!query) return;

    // If it looks like a URL, navigate directly
    if (/^https?:\/\//i.test(query) || /^[\w-]+\.\w{2,}/.test(query)) {
      const url = query.startsWith('http') ? query : `https://${query}`;
      window.location.href = url;
    } else {
      // Otherwise search Google
      window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
    }
  }
});

// --- Quick Links (Top Sites) ---
async function loadQuickLinks() {
  const container = document.getElementById('quick-links');

  try {
    const sites = await chrome.topSites.get();
    const topSites = sites.slice(0, 8);

    topSites.forEach((site) => {
      const link = document.createElement('a');
      link.className = 'quick-link';
      link.href = site.url;
      link.title = site.title;

      const icon = document.createElement('div');
      icon.className = 'quick-link-icon';
      icon.textContent = (site.title || site.url)[0].toUpperCase();

      const title = document.createElement('span');
      title.className = 'quick-link-title';
      title.textContent = site.title || new URL(site.url).hostname;

      link.appendChild(icon);
      link.appendChild(title);
      container.appendChild(link);
    });
  } catch (err) {
    console.warn('Failed to load top sites:', err);
    // Fallback: show some default links
    const defaults = [
      { title: 'GitHub', url: 'https://github.com' },
      { title: 'Google', url: 'https://google.com' },
      { title: 'YouTube', url: 'https://youtube.com' },
      { title: 'MDN', url: 'https://developer.mozilla.org' },
    ];

    defaults.forEach((site) => {
      const link = document.createElement('a');
      link.className = 'quick-link';
      link.href = site.url;

      const icon = document.createElement('div');
      icon.className = 'quick-link-icon';
      icon.textContent = site.title[0];

      const title = document.createElement('span');
      title.className = 'quick-link-title';
      title.textContent = site.title;

      link.appendChild(icon);
      link.appendChild(title);
      container.appendChild(link);
    });
  }
}

loadQuickLinks();
