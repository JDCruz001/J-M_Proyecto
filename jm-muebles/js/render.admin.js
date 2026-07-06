/* render.admin.js — Admin panel | J&M Muebles */
const AdminRenderer = {
  activeTab: 'dashboard',

  render() {
    const page = document.getElementById('page-admin');
    page.innerHTML = `
      <div class="admin-layout">
        <aside class="admin-sidebar">
          <div class="admin-brand">
            <h2>J&M Admin</h2>
            <p id="admin-email-label">${Auth.currentUser?.email || 'Panel de control'}</p>
          </div>
          ${this._navItems()}
          <div class="admin-sidebar-footer">
            <div class="admin-logout" onclick="Auth.logout()">🚪 Cerrar sesión</div>
          </div>
        </aside>
        <main class="admin-content" id="admin-main"></main>
      </div>
    `;
    this.showTab('dashboard');
  },

  _navItems() {
    const tabs = [
      { id:'dashboard',  icon:'📊', label:'Dashboard'  },
      { id:'products',   icon:'🛋️', label:'Productos'  },
      { id:'promotions', icon:'🏷️', label:'Promociones' },
      { id:'news',       icon:'📰', label:'Noticias'    },
      { id:'orders',     icon:'📦', label:'Pedidos'     },
      { id:'users',      icon:'👥', label:'Usuarios'    },
    ];
    return tabs.map(t => `
      <div class="admin-nav-item ${t.id===this.activeTab?'active':''}" id="anav-${t.id}" onclick="AdminRenderer.showTab('${t.id}')">
        <span class="a-icon">${t.icon}</span>${t.label}
      </div>`).join('');
  },

  showTab(tab) {
    this.activeTab = tab;
    document.querySelectorAll('.admin-nav-item').forEach(el => el.classList.remove('active'));
    const el = document.getElementById('anav-' + tab);
    if (el) el.classList.add('active');
    const main = document.getElementById('admin-main');
    if (!main) return;
    if (tab === 'dashboard')  main.innerHTML = this._tabDashboard();
    if (tab === 'products')   main.innerHTML = this._tabProducts();
    if (tab === 'promotions') main.innerHTML = this._tabPromotions();
    if (tab === 'news')       main.innerHTML = this._tabNews();
    if (tab === 'orders')     main.innerHTML = this._tabOrders();
    if (tab === 'users')      main.innerHTML = this._tabUsers();
  },

  /* ── Dashboard ── */
  _tabDashboard() {
    const s = Store.getStats();
    return `
      <div class="admin-topbar"><h1>Dashboard</h1><span style="font-size:13px;color:var(--olive)">Junio 2025</span></div>
      <div class="stats-grid">
        <div class="stat-card"><div class="stat-icon" style="background:#FFF8E1">💰</div><div class="stat-num">${Utils.formatPrice(s.revenue)}</div><div class="stat-label">Ingresos del mes</div><div class="stat-change stat-up">↑ 12% vs mes anterior</div></div>
        <div class="stat-card"><div class="stat-icon" style="background:#E8F5E9">📦</div><div class="stat-num">${s.orders}</div><div class="stat-label">Pedidos totales</div><div class="stat-change stat-up">↑ 8% vs mes anterior</div></div>
        <div class="stat-card"><div class="stat-icon" style="background:#E3F2FD">👥</div><div class="stat-num">${s.users}</div><div class="stat-label">Usuarios activos</div><div class="stat-change stat-up">↑ 25% nuevos</div></div>
        <div class="stat-card"><div class="stat-icon" style="background:#FCE4EC">🛋️</div><div class="stat-num">${s.products}</div><div class="stat-label">Productos activos</div><div class="stat-change stat-up">↑ 2 nuevos</div></div>
      </div>
      <div class="admin-card">
        <div class="admin-card-header"><h3>Pedidos recientes</h3></div>
        <table class="admin-table">
          <thead><tr><th>ID</th><th>Cliente</th><th>Fecha</th><th>Total</th><th>Estado</th></tr></thead>
          <tbody>${Store.orders.slice(0,5).map(o=>`
            <tr>
              <td><strong>#${o.id}</strong></td>
              <td>${o.client}</td>
              <td style="color:var(--olive)">${o.date}</td>
              <td style="font-family:var(--font-display);font-size:16px">${Utils.formatPrice(o.total)}</td>
              <td>${this._orderBadge(o.status)}</td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
      <div class="admin-card">
        <div class="admin-card-header"><h3>Productos con bajo stock</h3></div>
        <table class="admin-table">
          <thead><tr><th></th><th>Producto</th><th>Categoría</th><th>Precio</th><th>Stock</th></tr></thead>
          <tbody>${Store.products.filter(p=>p.stock<=5).map(p=>`
            <tr>
              <td><div class="tbl-thumb">${p.emoji}</div></td>
              <td><strong>${p.name}</strong></td>
              <td style="color:var(--olive)">${p.category}</td>
              <td style="font-family:var(--font-display)">${Utils.formatPrice(p.price)}</td>
              <td><span style="color:${p.stock<=3?'var(--terracotta)':'var(--gold)'};font-weight:600">${p.stock} uds</span></td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>`;
  },

  /* ── Products ── */
  _tabProducts() {
    return `
      <div class="admin-topbar">
        <h1>Productos</h1>
        <button class="btn-add" onclick="AdminRenderer.openEditProduct(null)">+ Nuevo producto</button>
      </div>
      <div class="admin-card">
        <div class="admin-card-header">
          <h3>Catálogo completo (${Store.products.length})</h3>
          <input class="admin-search-input" type="text" placeholder="Buscar..." oninput="AdminRenderer.filterTable('prod-tbody',this.value)">
        </div>
        <table class="admin-table">
          <thead><tr><th></th><th>Nombre</th><th>Categoría</th><th>Precio</th><th>Stock</th><th>Estado</th><th>Acciones</th></tr></thead>
          <tbody id="prod-tbody">${Store.products.map(p=>`
            <tr>
              <td><div class="tbl-thumb">${p.emoji}</div></td>
              <td><strong>${p.name}</strong></td>
              <td style="color:var(--olive)">${p.category}</td>
              <td style="font-family:var(--font-display)">${Utils.formatPrice(p.price)}</td>
              <td>${p.stock}</td>
              <td><span class="status-badge ${p.active?'status-active':'status-inactive'}">${p.active?'Activo':'Inactivo'}</span></td>
              <td><div class="tbl-actions">
                <button class="tbl-btn edit" onclick="AdminRenderer.openEditProduct(${p.id})">Editar</button>
                <button class="tbl-btn del"  onclick="AdminRenderer.deleteProduct(${p.id})">Eliminar</button>
              </div></td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>`;
  },

  /* ── Promotions ── */
  _tabPromotions() {
    return `
      <div class="admin-topbar">
        <h1>Promociones</h1>
        <button class="btn-add" onclick="AdminRenderer.openEditPromo(null)">+ Nueva promoción</button>
      </div>
      <div class="admin-card">
        <div class="admin-card-header"><h3>Promociones (${Store.promotions.length})</h3></div>
        <table class="admin-table">
          <thead><tr><th>Título</th><th>Subtítulo</th><th>Descuento</th><th>Estado</th><th>Acciones</th></tr></thead>
          <tbody>${Store.promotions.map(p=>`
            <tr>
              <td><strong>${p.title}</strong></td>
              <td style="color:var(--olive)">${p.subtitle}</td>
              <td><span class="status-badge status-promo">${p.discount}</span></td>
              <td><span class="status-badge ${p.active?'status-active':'status-inactive'}">${p.active?'Activa':'Inactiva'}</span></td>
              <td><div class="tbl-actions">
                <button class="tbl-btn edit" onclick="AdminRenderer.openEditPromo(${p.id})">Editar</button>
                <button class="tbl-btn del"  onclick="AdminRenderer.deletePromo(${p.id})">Eliminar</button>
              </div></td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>`;
  },

  /* ── News ── */
  _tabNews() {
    return `
      <div class="admin-topbar">
        <h1>Noticias</h1>
        <button class="btn-add" onclick="AdminRenderer.openEditNews(null)">+ Nueva noticia</button>
      </div>
      <div class="admin-card">
        <div class="admin-card-header"><h3>Noticias (${Store.news.length})</h3></div>
        <table class="admin-table">
          <thead><tr><th></th><th>Título</th><th>Tag</th><th>Fecha</th><th>Destacada</th><th>Acciones</th></tr></thead>
          <tbody>${Store.news.map(n=>`
            <tr>
              <td style="font-size:22px">${n.emoji}</td>
              <td><strong>${n.title}</strong></td>
              <td><span class="tag-pill">${n.tag}</span></td>
              <td style="color:var(--olive)">${n.date}</td>
              <td><span class="status-badge ${n.featured?'status-active':'status-inactive'}">${n.featured?'Sí':'No'}</span></td>
              <td><div class="tbl-actions">
                <button class="tbl-btn edit" onclick="AdminRenderer.openEditNews(${n.id})">Editar</button>
                <button class="tbl-btn del"  onclick="AdminRenderer.deleteNews(${n.id})">Eliminar</button>
              </div></td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>`;
  },

  /* ── Orders ── */
  _tabOrders() {
    const statusOpts = ['pendiente','preparando','en camino','entregado'];
    return `
      <div class="admin-topbar"><h1>Pedidos</h1></div>
      <div class="admin-card">
        <div class="admin-card-header"><h3>Todos los pedidos (${Store.orders.length})</h3></div>
        <table class="admin-table">
          <thead><tr><th>ID</th><th>Cliente</th><th>Fecha</th><th>Artículos</th><th>Total</th><th>Estado</th></tr></thead>
          <tbody>${Store.orders.map(o=>`
            <tr>
              <td><strong>#${o.id}</strong></td>
              <td>${o.client}</td>
              <td style="color:var(--olive)">${o.date}</td>
              <td style="text-align:center">${o.items}</td>
              <td style="font-family:var(--font-display)">${Utils.formatPrice(o.total)}</td>
              <td>
                <select style="padding:4px 8px;border:1px solid var(--border);border-radius:var(--r);font-size:12px" onchange="Store.updateOrderStatus('${o.id}',this.value);Utils.toast('Estado actualizado','success')">
                  ${statusOpts.map(s=>`<option ${o.status===s?'selected':''}>${s}</option>`).join('')}
                </select>
              </td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>`;
  },

  /* ── Users ── */
  _tabUsers() {
    const total = Store.users.reduce((s,u)=>s+u.totalSpent,0);
    return `
      <div class="admin-topbar"><h1>Usuarios</h1></div>
      <div class="stats-grid" style="grid-template-columns:repeat(3,1fr);margin-bottom:1.5rem">
        <div class="stat-card"><div class="stat-num">${Store.users.filter(u=>u.active).length}</div><div class="stat-label">Usuarios activos</div></div>
        <div class="stat-card"><div class="stat-num">${Store.users.filter(u=>u.role==='vip').length}</div><div class="stat-label">Clientes VIP</div></div>
        <div class="stat-card"><div class="stat-num">${Utils.formatPrice(total)}</div><div class="stat-label">Revenue total</div></div>
      </div>
      <div class="admin-card">
        <div class="admin-card-header">
          <h3>Base de datos (${Store.users.length})</h3>
          <input class="admin-search-input" type="text" placeholder="Buscar..." oninput="AdminRenderer.filterTable('users-tbody',this.value)">
        </div>
        <table class="admin-table">
          <thead><tr><th></th><th>Nombre</th><th>Email</th><th>Rol</th><th>Pedidos</th><th>Total gastado</th><th>Estado</th></tr></thead>
          <tbody id="users-tbody">${Store.users.map(u=>`
            <tr>
              <td><div class="user-avatar">${Utils.initials(u.name)}</div></td>
              <td><strong>${u.name}</strong></td>
              <td style="color:var(--olive)">${u.email}</td>
              <td><span class="tag-pill" style="${u.role==='vip'?'background:var(--gold);color:#fff;border:none':''}">${u.role}</span></td>
              <td style="text-align:center">${u.orders}</td>
              <td style="font-family:var(--font-display)">${Utils.formatPrice(u.totalSpent)}</td>
              <td><span class="status-badge ${u.active?'status-active':'status-inactive'}">${u.active?'Activo':'Inactivo'}</span></td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>`;
  },

  /* ── CRUD modals ── */
  openEditProduct(id) {
    const p = id ? Store.getProduct(id) : {};
    const cats = ['sofas','colchones','mesas','sillas','camas','escritorios','estanterias','closets'];
    const mats = ['madera','tela','cuero','metal','espuma'];
    Modal.open(`
      ${Modal.header(id ? 'Editar producto' : 'Nuevo producto')}
      <div class="modal-body">
        <div class="edit-form">
          <div class="ef-row">
            <div class="ef-field"><label>Nombre</label><input id="ef-name" value="${p.name||''}"></div>
            <div class="ef-field"><label>Emoji</label><input id="ef-emoji" value="${p.emoji||'🛋️'}"></div>
          </div>
          <div class="ef-row">
            <div class="ef-field"><label>Categoría</label><select id="ef-cat">${cats.map(c=>`<option ${p.category===c?'selected':''}>${c}</option>`).join('')}</select></div>
            <div class="ef-field"><label>Material</label><select id="ef-mat">${mats.map(m=>`<option ${p.material===m?'selected':''}>${m}</option>`).join('')}</select></div>
          </div>
          <div class="ef-row">
            <div class="ef-field"><label>Precio (COP)</label><input id="ef-price" type="number" value="${p.price||''}"></div>
            <div class="ef-field"><label>Precio original</label><input id="ef-oldprice" type="number" value="${p.oldPrice||''}"></div>
          </div>
          <div class="ef-row">
            <div class="ef-field"><label>Stock</label><input id="ef-stock" type="number" value="${p.stock||0}"></div>
            <div class="ef-field"><label>Badge</label>
              <select id="ef-badge">
                <option value="">Ninguno</option>
                <option ${p.badge==='new'?'selected':''} value="new">Nuevo</option>
                <option ${p.badge==='promo'?'selected':''} value="promo">Promo</option>
                <option ${p.badge==='bestseller'?'selected':''} value="bestseller">Popular</option>
              </select>
            </div>
          </div>
          <div class="ef-field"><label>Descripción</label><textarea id="ef-desc">${p.desc||''}</textarea></div>
          <div class="ef-row">
            <div class="ef-field"><label>¿Destacado?</label>
              <select id="ef-featured"><option ${p.featured?'selected':''} value="1">Sí</option><option ${!p.featured?'selected':''} value="0">No</option></select>
            </div>
            <div class="ef-field"><label>¿Activo?</label>
              <select id="ef-active"><option ${p.active!==false?'selected':''} value="1">Sí</option><option ${p.active===false?'selected':''} value="0">No</option></select>
            </div>
          </div>
        </div>
        <div class="modal-form-actions">
          <button class="btn-primary" onclick="AdminRenderer.saveProduct(${id||'null'})">Guardar</button>
          <button class="btn-outline" onclick="Modal.close()">Cancelar</button>
        </div>
      </div>`);
  },

  saveProduct(id) {
    const data = {
      id: id || Date.now(),
      name:     document.getElementById('ef-name').value,
      emoji:    document.getElementById('ef-emoji').value,
      category: document.getElementById('ef-cat').value,
      material: document.getElementById('ef-mat').value,
      price:    parseInt(document.getElementById('ef-price').value)||0,
      oldPrice: parseInt(document.getElementById('ef-oldprice').value)||null,
      stock:    parseInt(document.getElementById('ef-stock').value)||0,
      badge:    document.getElementById('ef-badge').value||null,
      desc:     document.getElementById('ef-desc').value,
      featured: document.getElementById('ef-featured').value==='1',
      active:   document.getElementById('ef-active').value==='1',
      specs:    id ? (Store.getProduct(id)?.specs || {}) : {}
    };
    Store.saveProduct(data);
    Modal.close();
    Utils.toast('✓ Producto guardado', 'success');
    this.showTab('products');
  },

  deleteProduct(id) {
    if (!confirm('¿Eliminar este producto?')) return;
    Store.deleteProduct(id);
    Utils.toast('Producto eliminado');
    this.showTab('products');
  },

  openEditPromo(id) {
    const p = id ? Store.promotions.find(x=>x.id===id) : {};
    Modal.open(`
      ${Modal.header(id ? 'Editar promoción' : 'Nueva promoción')}
      <div class="modal-body">
        <div class="edit-form">
          <div class="ef-field"><label>Título</label><input id="ef-title" value="${p.title||''}"></div>
          <div class="ef-field"><label>Subtítulo</label><input id="ef-sub" value="${p.subtitle||''}"></div>
          <div class="ef-row">
            <div class="ef-field"><label>Descuento</label><input id="ef-disc" value="${p.discount||''}"></div>
            <div class="ef-field"><label>Categoría</label><input id="ef-cat2" value="${p.category||'todos'}"></div>
          </div>
          <div class="ef-field"><label>Estado</label>
            <select id="ef-active2"><option ${p.active?'selected':''} value="1">Activa</option><option ${!p.active?'selected':''} value="0">Inactiva</option></select>
          </div>
        </div>
        <div class="modal-form-actions">
          <button class="btn-primary" onclick="AdminRenderer.savePromo(${id||'null'})">Guardar</button>
          <button class="btn-outline" onclick="Modal.close()">Cancelar</button>
        </div>
      </div>`);
  },

  savePromo(id) {
    Store.savePromo({
      id: id||Date.now(),
      title:    document.getElementById('ef-title').value,
      subtitle: document.getElementById('ef-sub').value,
      discount: document.getElementById('ef-disc').value,
      category: document.getElementById('ef-cat2').value,
      active:   document.getElementById('ef-active2').value==='1',
      color: 'dark'
    });
    Modal.close(); Utils.toast('✓ Promoción guardada','success');
    this.showTab('promotions');
  },

  deletePromo(id) {
    if (!confirm('¿Eliminar esta promoción?')) return;
    Store.deletePromo(id); Utils.toast('Promoción eliminada');
    this.showTab('promotions');
  },

  openEditNews(id) {
    const n = id ? Store.news.find(x=>x.id===id) : {};
    Modal.open(`
      ${Modal.header(id ? 'Editar noticia' : 'Nueva noticia')}
      <div class="modal-body">
        <div class="edit-form">
          <div class="ef-field"><label>Título</label><input id="ef-title" value="${n.title||''}"></div>
          <div class="ef-row">
            <div class="ef-field"><label>Tag</label><input id="ef-tag" value="${n.tag||'Noticias'}"></div>
            <div class="ef-field"><label>Emoji</label><input id="ef-emoji" value="${n.emoji||'📰'}"></div>
          </div>
          <div class="ef-field"><label>Extracto</label><textarea id="ef-excerpt">${n.excerpt||''}</textarea></div>
          <div class="ef-field"><label>¿Destacada?</label>
            <select id="ef-featured"><option ${n.featured?'selected':''} value="1">Sí</option><option ${!n.featured?'selected':''} value="0">No</option></select>
          </div>
        </div>
        <div class="modal-form-actions">
          <button class="btn-primary" onclick="AdminRenderer.saveNews(${id||'null'})">Guardar</button>
          <button class="btn-outline" onclick="Modal.close()">Cancelar</button>
        </div>
      </div>`);
  },

  saveNews(id) {
    Store.saveNews({
      id: id||Date.now(),
      title:    document.getElementById('ef-title').value,
      tag:      document.getElementById('ef-tag').value,
      emoji:    document.getElementById('ef-emoji').value,
      excerpt:  document.getElementById('ef-excerpt').value,
      featured: document.getElementById('ef-featured').value==='1',
      date: new Date().toLocaleDateString('es-CO',{day:'2-digit',month:'short',year:'numeric'}),
      bg:'#F5F0E8', active:true
    });
    Modal.close(); Utils.toast('✓ Noticia guardada','success');
    this.showTab('news');
  },

  deleteNews(id) {
    if (!confirm('¿Eliminar esta noticia?')) return;
    Store.deleteNews(id); Utils.toast('Noticia eliminada');
    this.showTab('news');
  },

  /* ── Helpers ── */
  _orderBadge(status) {
    const map = { pendiente:'status-inactive', preparando:'status-prep', 'en camino':'status-transit', entregado:'status-active' };
    return `<span class="status-badge ${map[status]||''}">${status}</span>`;
  },

  filterTable(tbodyId, q) {
    document.querySelectorAll('#'+tbodyId+' tr').forEach(row => {
      row.style.display = row.textContent.toLowerCase().includes(q.toLowerCase()) ? '' : 'none';
    });
  }
};
