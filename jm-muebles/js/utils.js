/* utils.js — Shared utilities | J&M Muebles */

const Utils = {
  formatPrice(n) {
    return '$' + Number(n).toLocaleString('es-CO');
  },

  toast(msg, type = '') {
    const c = document.getElementById('toast-container');
    const t = document.createElement('div');
    t.className = 'toast' + (type ? ' ' + type : '');
    t.textContent = msg;
    c.appendChild(t);
    requestAnimationFrame(() => setTimeout(() => t.classList.add('show'), 10));
    setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 350); }, 3200);
  },

  async loadJSON(path) {
    try {
      const r = await fetch(path);
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return await r.json();
    } catch (e) {
      console.warn('loadJSON failed for', path, e);
      return null;
    }
  },

  slugify(str) {
    return str.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
  },

  initials(name) {
    return name.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();
  },

  debounce(fn, ms = 250) {
    let t;
    return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
  },

  imgWithFallback(src, emoji, cls = '') {
    if (!src) return `<span class="product-emoji-fallback">${emoji}</span>`;
    return `<img src="${src}" alt="" class="${cls}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
            <span class="product-emoji-fallback" style="display:none">${emoji}</span>`;
  }
};
