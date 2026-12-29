// planner.js
const Planner = {
  currentPlan: {
    destination: null,
    days: 3,
    places: [],
    dailyPlans: {},
    expenses: [],
    budget: 0
  },

  init() {
    const container = document.getElementById('planner-container');
    if (!container) return;
    this.render();
  },

  render() {
    const container = document.getElementById('planner-container');
    if (!container) return;

    container.innerHTML = `
      <div class="planner-form">
        <h2 data-i18n="planner">Sayohat rejalashtirish</h2>
        <div class="form-group">
          <label>Yo'nalish</label>
          <select id="plan-destination">
            ${destinations.map(d => `<option value="${d.id}">${d.name.uz}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label>Davomiyligi (kun)</label>
          <input type="number" id="plan-days" value="3" min="1" max="14">
        </div>
        <button onclick="Planner.addPlace()" class="btn">Joy qo'shish</button>
        <div id="places-list"></div>
        <div class="budget-calc">
          <h3>Xarajatlar</h3>
          <input type="number" id="expense-amount" placeholder="Summa">
          <input type="text" id="expense-desc" placeholder="Tavsif">
          <button onclick="Planner.addExpense()">Qo'shish</button>
          <div id="expenses-list"></div>
          <p><strong>Jami budjet: <span id="total-budget">0</span> so'm</strong></p>
        </div>
        <button onclick="Planner.save()" class="btn primary">Rejani saqlash</button>
      </div>
    `;
    this.updatePlaces();
    this.updateBudget();
  },

  addPlace() {
    const destId = document.getElementById('plan-destination').value;
    const dest = destinations.find(d => d.id == destId);
    if (dest && !this.currentPlan.places.find(p => p.id == destId)) {
      this.currentPlan.places.push({ id: dest.id, name: dest.name.uz });
      this.updatePlaces();
    }
  },

  updatePlaces() {
    const list = document.getElementById('places-list');
    if (list) {
      list.innerHTML = this.currentPlan.places.map(p => `<div class="place-item">${p.name} <button onclick="Planner.removePlace(${p.id})">×</button></div>`).join('');
    }
  },

  removePlace(id) {
    this.currentPlan.places = this.currentPlan.places.filter(p => p.id != id);
    this.updatePlaces();
  },

  addExpense() {
    const amount = parseInt(document.getElementById('expense-amount').value) || 0;
    const desc = document.getElementById('expense-desc').value;
    if (amount > 0) {
      this.currentPlan.expenses.push({ amount, desc });
      this.updateBudget();
    }
  },

  updateBudget() {
    const total = this.currentPlan.expenses.reduce((sum, e) => sum + e.amount, 0);
    this.currentPlan.budget = total;
    const el = document.getElementById('total-budget');
    if (el) el.textContent = formatPrice(total);
    const list = document.getElementById('expenses-list');
    if (list) {
      list.innerHTML = this.currentPlan.expenses.map(e => `<div>${e.desc}: ${formatPrice(e.amount)}</div>`).join('');
    }
  },

  save() {
    const plan = { ...this.currentPlan, date: new Date().toISOString() };
    Storage.savePlan(plan);
    alert('Reja saqlandi!');
    this.currentPlan = { destination: null, days: 3, places: [], dailyPlans: {}, expenses: [], budget: 0 };
    this.render();
  }
};

// Auto init if on planner page
if (document.getElementById('planner-container')) {
  document.addEventListener('DOMContentLoaded', () => Planner.init());
}
