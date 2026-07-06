/* cart.js — Cart state & rendering | J&M Muebles */

const Cart = {
  items: [],

  add(productId) {
    const p = Store.getProduct(productId);
    if (!p) return;
    const existing = this.items.find(i => i.id === productId);
    if (existing) existing.qty++;
    else this.items.push({ ...p, qty: 1 });
    this.updateBadge();
    this.render();
    Utils.toast('✓ ' + p.name + ' agregado', 'success');
  },

  remove(productId) {
    this.items = this.items.filter(i => i.id !== productId);
    this.updateBadge();
    this.render();
  },

  changeQty(productId, delta) {
    const item = this.items.find(i => i.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) this.remove(productId);
    else { this.updateBadge(); this.render(); }
  },

  clear() {
    this.items = [];
    this.updateBadge();
    this.render();
  },

  total() { return this.items.reduce((s, i) => s + i.price * i.qty, 0); },
  count() { return this.items.reduce((s, i) => s + i.qty, 0); },

  updateBadge() {
    const b = document.getElementById('cart-badge');
    if (b) b.textContent = this.count();
  },

  open() {
    this.render();
    document.getElementById('cart-drawer').classList.add('open');
    const ov = document.getElementById('cart-overlay');
    ov.style.display = 'block';
    requestAnimationFrame(() => ov.classList.add('visible'));
  },

  close() {
    document.getElementById('cart-drawer').classList.remove('open');
    const ov = document.getElementById('cart-overlay');
    ov.classList.remove('visible');
    setTimeout(() => { ov.style.display = 'none'; }, 350);
  },

  render() {
    const list   = document.getElementById('cart-items-list');
    const footer = document.getElementById('cart-footer');
    if (!list) return;

    if (this.items.length === 0) {
      list.innerHTML = `<div class="cart-empty-msg"><div class="ce-icon">🛒</div><p>Tu carrito está vacío</p></div>`;
      if (footer) footer.style.display = 'none';
      return;
    }

    if (footer) footer.style.display = 'block';

    list.innerHTML = this.items.map(item => `
      <div class="cart-item">
        <div class="ci-img">
          ${item.image
            ? `<img src="${item.image}" alt="${item.name}" onerror="this.style.display='none';this.nextSibling.style.display='flex'"><span style="display:none;font-size:28px">${item.emoji}</span>`
            : `<span style="font-size:30px">${item.emoji}</span>`}
        </div>
        <div class="ci-info">
          <div class="ci-name">${item.name}</div>
          <div class="ci-sub">${item.category}</div>
          <div class="ci-qty">
            <button class="qty-btn" onclick="Cart.changeQty(${item.id}, -1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="Cart.changeQty(${item.id}, 1)">+</button>
          </div>
        </div>
        <div>
          <div class="ci-price">${Utils.formatPrice(item.price * item.qty)}</div>
          <button class="ci-remove" onclick="Cart.remove(${item.id})">🗑️</button>
        </div>
      </div>
    `).join('');

    const t = this.total();
    const sub = document.getElementById('cart-subtotal');
    const tot = document.getElementById('cart-total');
    if (sub) sub.textContent = Utils.formatPrice(t);
    if (tot) tot.textContent = Utils.formatPrice(t);
  }
};
