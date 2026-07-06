/* render.nav.js — Navigation renderer (reads menu.json) | J&M Muebles */

const NavRenderer = {
  render() {
    const menu = Store.menu;
    const nav = document.createElement('nav');
    nav.id = 'main-nav';
    nav.innerHTML = `
      <div class="nav-logo" onclick="App.showPage('home')">J<span>&</span>M <span style="font-weight:300;font-size:20px">Muebles</span></div>
      <div class="nav-links" id="nav-links">${this._buildLinks(menu.items)}</div>
      <div class="nav-actions">
        <button class="nav-icon-btn" onclick="App.showPage('catalog')" title="Buscar">🔍</button>
        <button class="nav-icon-btn" onclick="Cart.open()" title="Carrito">
          🛒<span class="cart-badge" id="cart-badge">0</span>
        </button>
        <button id="nav-user-btn" class="btn-nav-login" onclick="Modal.openLogin()">Ingresar</button>
      </div>
      <button class="nav-hamburger" id="hamburger" onclick="NavRenderer.toggleMobile()">
        <span></span><span></span><span></span>
      </button>
    `;
    document.getElementById('nav-container').appendChild(nav);

    // Mobile nav
    const mobileNav = document.createElement('div');
    mobileNav.id = 'mobile-nav';
    mobileNav.innerHTML = this._buildMobileLinks(menu.items);
    document.body.appendChild(mobileNav);

    // Scroll shadow
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 20);
    });

    // Close menus on outside click
    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target)) this._closeAll();
    });
  },

  _buildLinks(items) {
    return items.map(item => {
      if (item.type === 'mega') return this._megaItem(item);
      if (item.type === 'dropdown') return this._dropdownItem(item);
      return this._plainLink(item);
    }).join('');
  },

  _plainLink(item) {
    const action = item.action === 'scrollTo'
      ? `NavRenderer._scrollTo('${item.target}')`
      : `App.showPage('${item.target || item.id}')`;
    return `<div class="nav-item">
      <button class="nav-link" onclick="${action}">${item.label}</button>
    </div>`;
  },

  _megaItem(item) {
    const cols = item.columns.map(col => `
      <div class="mega-col">
        <h4>${col.heading}</h4>
        ${col.links.map(link => `
          <div class="mega-link" onclick="NavRenderer._megaAction('${link.page}','${link.filter || ''}'); NavRenderer._closeAll()">
            <span class="ml-icon">${link.icon}</span>
            <div class="ml-text">
              ${link.label}
              <small>${link.sub || ''}</small>
            </div>
          </div>
        `).join('')}
      </div>
    `).join('');

    const banner = item.banner ? `
      <div class="mega-banner mega-menu-grid" style="grid-column:1/-1">
        <span>${item.banner.text}</span>
        <button class="mega-banner-btn" onclick="NavRenderer._scrollTo('promos-section'); NavRenderer._closeAll()">${item.banner.cta}</button>
      </div>
    ` : '';

    return `<div class="nav-item" id="nav-item-${item.id}">
      <button class="nav-link" onclick="NavRenderer._toggle('${item.id}')">
        ${item.label} <span class="nav-chevron">▾</span>
      </button>
      <div class="mega-menu">
        <div class="mega-menu-grid">${cols}</div>
        ${banner}
      </div>
    </div>`;
  },

  _dropdownItem(item) {
    const links = item.links.map(link => {
      const action = link.action === 'scrollTo'
        ? `NavRenderer._scrollTo('${link.target}'); NavRenderer._closeAll()`
        : `App.showPage('${link.page || link.id}'); NavRenderer._closeAll()`;
      return `<div class="drop-link" onclick="${action}">
        <span>${link.icon}</span>${link.label}
      </div>`;
    }).join('');

    return `<div class="nav-item" id="nav-item-${item.id}">
      <button class="nav-link" onclick="NavRenderer._toggle('${item.id}')">
        ${item.label} <span class="nav-chevron">▾</span>
      </button>
      <div class="drop-menu">${links}</div>
    </div>`;
  },

  _buildMobileLinks(items) {
    return items.map(item => {
      let action = '';
      if (item.type === 'link' && item.action === 'scrollTo')
        action = `NavRenderer._scrollTo('${item.target}'); NavRenderer.toggleMobile()`;
      else if (item.type === 'mega')
        action = `App.showPage('catalog'); NavRenderer.toggleMobile()`;
      else
        action = `NavRenderer.toggleMobile()`;
      return `<div class="mobile-nav-link" onclick="${action}">${item.label}</div>`;
    }).join('');
  },

  _toggle(id) {
    const el = document.getElementById('nav-item-' + id);
    const wasOpen = el.classList.contains('open');
    this._closeAll();
    if (!wasOpen) el.classList.add('open');
  },

  _closeAll() {
    document.querySelectorAll('.nav-item.open').forEach(el => el.classList.remove('open'));
  },

  _megaAction(page, filter) {
    App.showPage(page);
    if (filter) {
      setTimeout(() => {
        CatalogRenderer.activeCategory = filter;
        CatalogRenderer.buildCategoryFilters();
        CatalogRenderer.filter();
      }, 50);
    }
  },

  _scrollTo(id) {
    if (document.getElementById('page-home')?.classList.contains('active')) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      App.showPage('home');
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 300);
    }
  },

  toggleMobile() {
    document.getElementById('mobile-nav').classList.toggle('open');
  }
};
