// ============================================================
// WebTab - Weather Widget
// Current-city weather via IP geolocation (ipapi.co) +
// Open-Meteo forecast API. Both are free and need no API key.
// ============================================================

const WEATHER_CACHE_KEY = 'webtab_weather_cache';
const WEATHER_CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes

// WMO weather interpretation codes → emoji + 中文描述
// https://open-meteo.com/en/docs (Weather variable documentation)
const WEATHER_CODES = {
  0: { icon: '☀️', text: '晴' },
  1: { icon: '🌤️', text: '晴间多云' },
  2: { icon: '⛅', text: '多云' },
  3: { icon: '☁️', text: '阴' },
  45: { icon: '🌫️', text: '雾' },
  48: { icon: '🌫️', text: '雾凇' },
  51: { icon: '🌦️', text: '毛毛雨' },
  53: { icon: '🌦️', text: '毛毛雨' },
  55: { icon: '🌧️', text: '毛毛雨' },
  56: { icon: '🌧️', text: '冻毛毛雨' },
  57: { icon: '🌧️', text: '冻毛毛雨' },
  61: { icon: '🌦️', text: '小雨' },
  63: { icon: '🌧️', text: '中雨' },
  65: { icon: '🌧️', text: '大雨' },
  66: { icon: '🌧️', text: '冻雨' },
  67: { icon: '🌧️', text: '冻雨' },
  71: { icon: '🌨️', text: '小雪' },
  73: { icon: '🌨️', text: '中雪' },
  75: { icon: '❄️', text: '大雪' },
  77: { icon: '🌨️', text: '雪粒' },
  80: { icon: '🌦️', text: '阵雨' },
  81: { icon: '🌧️', text: '阵雨' },
  82: { icon: '⛈️', text: '强阵雨' },
  85: { icon: '🌨️', text: '阵雪' },
  86: { icon: '❄️', text: '强阵雪' },
  95: { icon: '⛈️', text: '雷阵雨' },
  96: { icon: '⛈️', text: '雷阵雨伴冰雹' },
  99: { icon: '⛈️', text: '雷阵雨伴冰雹' },
};

function describeWeather(code) {
  return WEATHER_CODES[code] || { icon: '🌡️', text: '未知' };
}

function readCache() {
  try {
    const raw = localStorage.getItem(WEATHER_CACHE_KEY);
    if (!raw) return null;
    const cached = JSON.parse(raw);
    if (Date.now() - cached.timestamp > WEATHER_CACHE_TTL_MS) return null;
    return cached.data;
  } catch {
    return null;
  }
}

function writeCache(data) {
  try {
    localStorage.setItem(
      WEATHER_CACHE_KEY,
      JSON.stringify({ timestamp: Date.now(), data })
    );
  } catch {
    // Storage may be unavailable; non-fatal.
  }
}

// Resolve the visitor's current city + coordinates from their IP.
async function fetchLocation() {
  const res = await fetch('https://ipapi.co/json/');
  if (!res.ok) throw new Error(`Location lookup failed: ${res.status}`);
  const data = await res.json();
  if (!data || typeof data.latitude !== 'number') {
    throw new Error('Location lookup returned no coordinates');
  }
  return {
    city: data.city || data.region || '当前位置',
    latitude: data.latitude,
    longitude: data.longitude,
  };
}

async function fetchForecast(latitude, longitude) {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}` +
    `&longitude=${longitude}` +
    `&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code` +
    `&timezone=auto`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Forecast lookup failed: ${res.status}`);
  const data = await res.json();
  if (!data || !data.current) throw new Error('Forecast returned no data');
  return data.current;
}

function renderWeather(container, weather) {
  const { icon, text } = describeWeather(weather.code);
  container.classList.remove('weather--loading', 'weather--error');
  container.innerHTML = `
    <div class="weather-icon" aria-hidden="true">${icon}</div>
    <div class="weather-info">
      <div class="weather-temp">${Math.round(weather.temperature)}°</div>
      <div class="weather-meta">
        <span class="weather-city">${weather.city}</span>
        <span class="weather-desc">${text} · 体感 ${Math.round(weather.feelsLike)}° · 湿度 ${weather.humidity}%</span>
      </div>
    </div>
  `;
}

function renderError(container) {
  container.classList.remove('weather--loading');
  container.classList.add('weather--error');
  container.innerHTML = `
    <div class="weather-icon" aria-hidden="true">😿</div>
    <div class="weather-info">
      <div class="weather-meta">
        <span class="weather-desc">天气加载失败</span>
      </div>
    </div>
  `;
}

async function loadWeather() {
  const container = document.getElementById('weather');
  if (!container) return;

  const cached = readCache();
  if (cached) {
    renderWeather(container, cached);
    return;
  }

  try {
    const { city, latitude, longitude } = await fetchLocation();
    const current = await fetchForecast(latitude, longitude);
    const weather = {
      city,
      temperature: current.temperature_2m,
      feelsLike: current.apparent_temperature,
      humidity: current.relative_humidity_2m,
      code: current.weather_code,
    };
    writeCache(weather);
    renderWeather(container, weather);
  } catch (err) {
    console.warn('Failed to load weather:', err);
    renderError(container);
  }
}

loadWeather();
