// app.js - Main application logic
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initLang();
  updateUI();
  setupSearch();
});

function initTheme() {
  const theme = Storage.getTheme();
  document.documentElement.setAttribute('data-theme', theme);
  const toggle = document.getElementById('theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const newTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      Storage.setTheme(newTheme);
    });
  }
}

function initLang() {
  const lang = Storage.getLang();
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-lang]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      Storage.setLang(el.dataset.lang);
      location.reload();
    });
  });
}

function updateUI() {
  // Update all text with data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
}

function setupSearch() {
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase();
      // Simple filter demo - in real, redirect to search page
      console.log('Searching:', query);
    });
  }
}

// Favorites
function toggleFavorite(item) {
  const favs = Storage.getFavorites();
  const exists = favs.find(f => f.id === item.id && f.type === item.type);
  if (exists) {
    Storage.removeFavorite(item.id, item.type);
  } else {
    Storage.addFavorite(item);
  }
  updateFavoriteButtons();
}

function updateFavoriteButtons() {
  document.querySelectorAll('.fav-btn').forEach(btn => {
    const id = parseInt(btn.dataset.id);
    const type = btn.dataset.type;
    const isFav = Storage.getFavorites().some(f => f.id === id && f.type === type);
    btn.classList.toggle('active', isFav);
    btn.innerHTML = isFav ? '❤️' : '🤍';
  });
}

// Format currency
function formatPrice(price) {
  return new Intl.NumberFormat('uz-UZ').format(price) + ' so\'m';
}
