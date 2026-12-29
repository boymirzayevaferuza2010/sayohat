// auth.js - Demo authentication (LocalStorage based)
const Auth = {
  users: Storage.get('users', [
    { id: 1, email: 'admin@sayohat.uz', password: 'admin123', name: 'Admin', role: 'admin' },
    { id: 2, email: 'user@sayohat.uz', password: 'user123', name: 'User', role: 'user' }
  ]),

  login(email, password) {
    const user = this.users.find(u => u.email === email && u.password === password);
    if (user) {
      const { password, ...safeUser } = user;
      Storage.setUser(safeUser);
      return true;
    }
    return false;
  },

  register(name, email, password) {
    if (this.users.find(u => u.email === email)) return false;
    const newUser = { id: Date.now(), name, email, password, role: 'user' };
    this.users.push(newUser);
    Storage.set('users', this.users);
    return true;
  },

  logout() {
    Storage.remove('user');
    window.location.href = '../index.html';
  },

  getCurrentUser() {
    return Storage.getUser();
  },

  isAdmin() {
    const user = this.getCurrentUser();
    return user && user.role === 'admin';
  }
};

function setupAuthForms() {
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value;
      const pass = document.getElementById('login-password').value;
      if (Auth.login(email, pass)) {
        window.location.href = Auth.isAdmin() ? '../admin/dashboard.html' : '../user/profile.html';
      } else {
        alert('Noto\'g\'ri email yoki parol');
      }
    });
  }

  const regForm = document.getElementById('register-form');
  if (regForm) {
    regForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('reg-name').value;
      const email = document.getElementById('reg-email').value;
      const pass = document.getElementById('reg-password').value;
      if (Auth.register(name, email, pass)) {
        alert('Muvaffaqiyatli ro\'yxatdan o\'tdingiz!');
        window.location.href = 'login.html';
      } else {
        alert('Bu email allaqachon mavjud');
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', setupAuthForms);
