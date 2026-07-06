/* auth.js — Authentication & session | J&M Muebles */

const Auth = {
  currentUser: null,

  loginUser() {
    const email = (document.getElementById('user-email')?.value || '').trim();
    this.currentUser = { role: 'user', email: email || 'Invitado' };
    this._updateNav();
    Modal.close();
    Utils.toast('✓ Bienvenido' + (email ? ', ' + email : '') + '!', 'success');
  },

  loginGuest() {
    this.currentUser = { role: 'guest', email: 'Invitado' };
    this._updateNav();
    Modal.close();
    Utils.toast('Navegando como invitado');
  },

  loginAdmin() {
    const user = document.getElementById('admin-user')?.value;
    const pass = document.getElementById('admin-pass')?.value;
    if (user === 'admin' && pass === 'admin123') {
      this.currentUser = { role: 'admin', email: 'admin@jmmuebles.co' };
      this._updateNav();
      Modal.close();
      App.showPage('admin');
      Utils.toast('✓ Bienvenido al panel de administración', 'success');
    } else {
      Utils.toast('Credenciales incorrectas', 'error');
    }
  },

  logout() {
    this.currentUser = null;
    this._updateNav();
    App.showPage('home');
    Utils.toast('Sesión cerrada');
  },

  isAdmin() { return this.currentUser?.role === 'admin'; },

  _updateNav() {
    const btn = document.getElementById('nav-user-btn');
    if (!btn) return;
    if (!this.currentUser) {
      btn.textContent = 'Ingresar';
      btn.className = 'btn-nav-login';
      btn.onclick = () => Modal.openLogin();
    } else if (this.currentUser.role === 'admin') {
      btn.textContent = '⚙️ Admin';
      btn.className = 'btn-nav-admin';
      btn.onclick = () => App.showPage('admin');
    } else {
      const label = this.currentUser.email.length > 18
        ? this.currentUser.email.substring(0, 15) + '...'
        : this.currentUser.email;
      btn.textContent = '👤 ' + label;
      btn.className = 'btn-nav-login';
      btn.onclick = () => Auth.logout();
    }
  }
};
