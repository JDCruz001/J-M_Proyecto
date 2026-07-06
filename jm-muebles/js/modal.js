/* modal.js — Modal system | J&M Muebles */

const Modal = {
  open(contentHTML, sizeCls = '') {
    const overlay = document.getElementById('modal-overlay');
    const content = document.getElementById('modal-content');
    content.className = 'modal ' + sizeCls;
    content.innerHTML = contentHTML;
    overlay.classList.add('open');
  },

  close() {
    document.getElementById('modal-overlay').classList.remove('open');
  },

  closeOnOverlay(e) {
    if (e.target === document.getElementById('modal-overlay')) this.close();
  },

  header(title) {
    return `<div class="modal-header">
      <h3>${title}</h3>
      <button class="modal-close" onclick="Modal.close()">✕</button>
    </div>`;
  },

  /* Product detail modal */
  openProduct(id) {
    const p = Store.getProduct(id);
    if (!p) return;
    const bgMap = { sofas:'#F5F0E8', colchones:'#E8EEF5', mesas:'#E8F0E8', sillas:'#F0E8E8', camas:'#EEE8F5', escritorios:'#F5F0E8', estanterias:'#EDF5E8' };
    const bg = bgMap[p.category] || '#F5F0E8';
    const imgHTML = p.image
      ? `<img src="${p.image}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover" onerror="this.replaceWith(Object.assign(document.createElement('span'),{textContent:'${p.emoji}',style:'font-size:110px'}))">` 
      : `<span style="font-size:110px">${p.emoji}</span>`;

    const specsHTML = Object.entries(p.specs || {}).map(([k, v]) =>
      `<div class="spec-row"><span class="spec-label">${k}</span><span>${v}</span></div>`
    ).join('');

    this.open(`
      ${this.header(p.name)}
      <div class="modal-body">
        <div class="modal-product-grid">
          <div class="modal-product-img" style="background:${bg}">${imgHTML}</div>
          <div>
            <div class="mpi-category">${p.category}</div>
            <h2 class="mpi-name">${p.name}</h2>
            <div class="mpi-price">
              ${Utils.formatPrice(p.price)}
              ${p.oldPrice ? `<span class="mpi-price-old">${Utils.formatPrice(p.oldPrice)}</span>` : ''}
            </div>
            <p class="mpi-desc">${p.desc}</p>
            <div class="modal-specs">
              <h4>Especificaciones</h4>
              ${specsHTML}
            </div>
            <p class="mpi-stock">✓ En stock: ${p.stock} unidades</p>
            <div class="mpi-actions">
              <button class="btn-primary" style="flex:1" onclick="Cart.add(${p.id}); Modal.close()">Agregar al carrito</button>
              <button class="btn-outline" onclick="Modal.close()">Cerrar</button>
            </div>
          </div>
        </div>
      </div>
    `);
  },

  /* Login modal */
  openLogin() {
    this.open(`
      ${this.header('')}
      <div class="modal-body" style="padding-top:0">
        <div class="login-logo">
          <h2>J<span>&</span>M</h2>
          <p>Bienvenido de vuelta</p>
        </div>
        <div class="login-tabs">
          <div class="login-tab active" onclick="Modal.switchLoginTab('user', this)">Cliente</div>
          <div class="login-tab"        onclick="Modal.switchLoginTab('admin', this)">Administrador</div>
        </div>
        <div id="login-tab-body">${this._userLoginForm()}</div>
      </div>
    `, 'modal-sm');
  },

  switchLoginTab(type, btn) {
    document.querySelectorAll('.login-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('login-tab-body').innerHTML =
      type === 'admin' ? this._adminLoginForm() : this._userLoginForm();
  },

  _userLoginForm() {
    return `<div class="login-form">
      <div class="lf-field">
        <label>Email (opcional)</label>
        <input id="user-email" type="email" placeholder="tu@email.com">
        <p class="login-hint">Opcional — para recibir confirmación de pedidos</p>
      </div>
      <button class="btn-login-full" onclick="Auth.loginUser()">Entrar como cliente</button>
      <p class="login-or">— o —</p>
      <button class="btn-guest" onclick="Auth.loginGuest()">Continuar sin registro</button>
    </div>`;
  },

  _adminLoginForm() {
    return `<div class="login-form">
      <div class="lf-field">
        <label>Usuario</label>
        <input id="admin-user" type="text" value="admin" placeholder="admin">
      </div>
      <div class="lf-field">
        <label>Contraseña</label>
        <input id="admin-pass" type="password" placeholder="••••••••" onkeydown="if(event.key==='Enter')Auth.loginAdmin()">
      </div>
      <button class="btn-login-full" onclick="Auth.loginAdmin()">Ingresar al panel</button>
      <p class="login-demo">Demo: usuario <b>admin</b> / contraseña <b>admin123</b></p>
    </div>`;
  }
};
