/* app.js — Main application entry point | J&M Muebles */
const App = {
  async init() {
    await Store.init();
    NavRenderer.render();
    HomeRenderer.render();
    CatalogRenderer.render();
    CheckoutRenderer.render();
    console.log('[App] J&M Muebles ready');
  },

  showPage(name) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const page = document.getElementById('page-' + name);
    if (!page) return;
    page.classList.add('active');
    window.scrollTo(0, 0);
    if (name === 'catalog')  CatalogRenderer.render();
    if (name === 'checkout') CheckoutRenderer.render();
    if (name === 'admin') {
      if (!Auth.isAdmin()) { Modal.openLogin(); return; }
      AdminRenderer.render();
    }
  }
};

document.addEventListener('DOMContentLoaded', () => App.init());
