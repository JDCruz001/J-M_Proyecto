/* render.catalog.js — Catalog page | J&M Muebles */
const CatalogRenderer = {
  activeCategory: '',

  render() {
    const page = document.getElementById('page-catalog');
    page.innerHTML = `
      <div class="section">
        <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:2rem;flex-wrap:wrap;gap:1rem">
          <div>
            <span class="section-tag">Nuestra colección</span>
            <h1 class="section-title" style="font-size:36px">Catálogo <em>completo</em></h1>
          </div>
          <span id="catalog-count" style="font-size:13px;color:var(--olive)"></span>
        </div>
        <div class="filter-bar">
          <input id="search-input" type="text" class="filter-search" placeholder="🔍 Buscar muebles..." oninput="CatalogRenderer.filter()">
          <select id="sort-select" class="filter-select" onchange="CatalogRenderer.filter()">
            <option value="">Ordenar por</option>
            <option value="price-asc">Precio: menor a mayor</option>
            <option value="price-desc">Precio: mayor a menor</option>
            <option value="name">Nombre A–Z</option>
          </select>
          <select id="material-select" class="filter-select" onchange="CatalogRenderer.filter()">
            <option value="">Material</option>
            <option value="madera">Madera</option>
            <option value="tela">Tela</option>
            <option value="cuero">Cuero</option>
            <option value="metal">Metal</option>
            <option value="espuma">Espuma</option>
          </select>
          <div id="category-filters" style="display:flex;gap:8px;flex-wrap:wrap"></div>
        </div>
        <div class="products-grid" id="catalog-grid"></div>
      </div>
    `;
    this.buildCategoryFilters();
    this.filter();
    this._bindClicks();
  },

  buildCategoryFilters() {
    const cats = [...new Set(Store.products.map(p => p.category))];
    const container = document.getElementById('category-filters');
    if (!container) return;
    container.innerHTML =
      `<button class="filter-tag ${this.activeCategory===''?'active':''}" onclick="CatalogRenderer.setCategory('',this)">Todos</button>` +
      cats.map(c => `<button class="filter-tag ${this.activeCategory===c?'active':''}" onclick="CatalogRenderer.setCategory('${c}',this)">${c.charAt(0).toUpperCase()+c.slice(1)}</button>`).join('');
  },

  setCategory(cat, btn) {
    this.activeCategory = cat;
    document.querySelectorAll('.filter-tag').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    this.filter();
  },

  filter() {
    const search   = document.getElementById('search-input')?.value || '';
    const sort     = document.getElementById('sort-select')?.value || '';
    const material = document.getElementById('material-select')?.value || '';
    const prods = Store.getProducts({ category: this.activeCategory, search, sort, material });
    const grid = document.getElementById('catalog-grid');
    if (!grid) return;
    if (prods.length === 0) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><div class="es-icon">🔍</div><p>No encontramos productos con esos filtros</p></div>`;
    } else {
      grid.innerHTML = prods.map(p => ProductCard.render(p)).join('');
      this._bindClicks();
    }
    const cnt = document.getElementById('catalog-count');
    if (cnt) cnt.textContent = prods.length + ' producto' + (prods.length !== 1 ? 's' : '');
  },

  _bindClicks() {
    document.querySelectorAll('#catalog-grid .product-card').forEach(card => {
      card.onclick = function(e) {
        if (!e.target.closest('.btn-add-cart') && !e.target.closest('.product-fav'))
          Modal.openProduct(parseInt(this.dataset.id));
      };
    });
  }
};
