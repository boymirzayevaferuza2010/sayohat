// storage.js - LocalStorage helpers
const Storage = {
  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
      return defaultValue;
    }
  },
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },
  remove(key) {
    localStorage.removeItem(key);
  },
  // Favorites
  getFavorites() {
    return this.get('favorites', []);
  },
  addFavorite(item) {
    const favs = this.getFavorites();
    if (!favs.find(f => f.id === item.id && f.type === item.type)) {
      favs.push(item);
      this.set('favorites', favs);
    }
  },
  removeFavorite(id, type) {
    const favs = this.getFavorites().filter(f => !(f.id === id && f.type === type));
    this.set('favorites', favs);
  },
  // Plans
  getPlans() {
    return this.get('plans', []);
  },
  savePlan(plan) {
    const plans = this.getPlans();
    plan.id = Date.now();
    plans.push(plan);
    this.set('plans', plans);
    return plan;
  },
  // User
  getUser() {
    return this.get('user', null);
  },
  setUser(user) {
    this.set('user', user);
  },
  // Theme
  getTheme() {
    return this.get('theme', 'light');
  },
  setTheme(theme) {
    this.set('theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  },
  // Language
  getLang() {
    return this.get('lang', 'uz');
  },
  setLang(lang) {
    this.set('lang', lang);
  }
};
