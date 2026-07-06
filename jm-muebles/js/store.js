/* store.js — In-memory data store + JSON loader | J&M Muebles */

const Store = {
  products:   [],
  promotions: [],
  news:       [],
  users:      [],
  orders:     [],
  menu:       null,

  async init() {
    const [products, promotions, news, users, orders, menu] = await Promise.all([
      Utils.loadJSON('data/products.json'),
      Utils.loadJSON('data/promotions.json'),
      Utils.loadJSON('data/news.json'),
      Utils.loadJSON('data/users.json'),
      Utils.loadJSON('data/orders.json'),
      Utils.loadJSON('data/menu.json')
    ]);
    this.products   = products   || [];
    this.promotions = promotions || [];
    this.news       = news       || [];
    this.users      = users      || [];
    this.orders     = orders     || [];
    this.menu       = menu       || { items: [] };
    console.log('[Store] loaded:', this.products.length, 'products,', this.promotions.length, 'promos,', this.news.length, 'news');
  },

  /* ── Products ── */
  getProducts(filter = {}) {
    let list = this.products.filter(p => p.active);
    if (filter.category)  list = list.filter(p => p.category === filter.category);
    if (filter.material)  list = list.filter(p => p.material  === filter.material);
    if (filter.search) {
      const q = filter.search.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q));
    }
    if (filter.featured)  list = list.filter(p => p.featured);
    if (filter.sort === 'price-asc')  list.sort((a, b) => a.price - b.price);
    if (filter.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (filter.sort === 'name')       list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  },

  getProduct(id) { return this.products.find(p => p.id === id); },

  saveProduct(data) {
    const idx = this.products.findIndex(p => p.id === data.id);
    if (idx >= 0) this.products[idx] = { ...this.products[idx], ...data };
    else          this.products.push({ ...data, id: Date.now(), active: true });
  },

  deleteProduct(id) { this.products = this.products.filter(p => p.id !== id); },

  /* ── Promotions ── */
  getActivePromos() { return this.promotions.filter(p => p.active); },
  savePromo(data) {
    const idx = this.promotions.findIndex(p => p.id === data.id);
    if (idx >= 0) this.promotions[idx] = { ...this.promotions[idx], ...data };
    else          this.promotions.push({ ...data, id: Date.now() });
  },
  deletePromo(id) { this.promotions = this.promotions.filter(p => p.id !== id); },

  /* ── News ── */
  getActiveNews() { return this.news.filter(n => n.active); },
  saveNews(data) {
    const idx = this.news.findIndex(n => n.id === data.id);
    if (idx >= 0) this.news[idx] = { ...this.news[idx], ...data };
    else          this.news.push({ ...data, id: Date.now(), active: true });
  },
  deleteNews(id) { this.news = this.news.filter(n => n.id !== id); },

  /* ── Orders ── */
  updateOrderStatus(id, status) {
    const o = this.orders.find(x => x.id === id);
    if (o) o.status = status;
  },

  /* ── Stats ── */
  getStats() {
    return {
      revenue:  this.orders.reduce((s, o) => s + o.total, 0),
      orders:   this.orders.length,
      users:    this.users.filter(u => u.active).length,
      products: this.products.filter(p => p.active).length
    };
  }
};
