// admin.js
const Admin = {
  init() {
    if (!Auth.isAdmin()) {
      alert('Admin huquqi kerak');
      window.location.href = '../user/login.html';
      return;
    }
    this.renderDashboard();
  },

  renderDashboard() {
    const container = document.getElementById('admin-dashboard');
    if (!container) return;

    const stats = {
      destinations: destinations.length,
      hotels: hotels.length,
      tours: tours.length,
      users: Auth.users.length,
      plans: Storage.getPlans().length
    };

    container.innerHTML = `
      <h1>Admin Dashboard</h1>
      <div class="stats-grid">
        <div class="stat-card"><h3>${stats.destinations}</h3><p>Yo'nalishlar</p></div>
        <div class="stat-card"><h3>${stats.hotels}</h3><p>Mehmonxonalar</p></div>
        <div class="stat-card"><h3>${stats.tours}</h3><p>Turlar</p></div>
        <div class="stat-card"><h3>${stats.users}</h3><p>Foydalanuvchilar</p></div>
        <div class="stat-card"><h3>${stats.plans}</h3><p>Rejalar</p></div>
      </div>
      <div class="admin-actions">
        <a href="destinations.html" class="btn">Yo'nalishlarni boshqarish</a>
        <a href="hotels.html" class="btn">Mehmonxonalarni boshqarish</a>
        <a href="tours.html" class="btn">Turlarni boshqarish</a>
        <a href="users.html" class="btn">Foydalanuvchilar</a>
      </div>
    `;
  }
};

if (document.getElementById('admin-dashboard')) {
  document.addEventListener('DOMContentLoaded', () => Admin.init());
}
