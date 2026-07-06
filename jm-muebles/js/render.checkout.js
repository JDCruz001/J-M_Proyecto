/* render.checkout.js — Checkout page | J&M Muebles */
const CheckoutRenderer = {
  render() {
    const page = document.getElementById('page-checkout');
    page.innerHTML = `
      <div class="checkout-wrap">
        <div>
          <div class="checkout-section">
            <h2>Información de envío</h2>
            <div class="checkout-form">
              <div class="chk-row">
                <div class="chk-field"><label>Nombre</label><input type="text" placeholder="Tu nombre"></div>
                <div class="chk-field"><label>Apellido</label><input type="text" placeholder="Tu apellido"></div>
              </div>
              <div class="chk-field"><label>Email</label><input type="email" placeholder="tu@email.com"></div>
              <div class="chk-field"><label>Teléfono</label><input type="tel" placeholder="+57 300 000 0000"></div>
              <div class="chk-field"><label>Dirección</label><input type="text" placeholder="Calle, número, apartamento"></div>
              <div class="chk-row">
                <div class="chk-field"><label>Ciudad</label><input type="text" placeholder="Bogotá" value="Bogotá"></div>
                <div class="chk-field"><label>Departamento</label>
                  <select>
                    <option>Cundinamarca</option><option>Antioquia</option>
                    <option>Valle del Cauca</option><option>Santander</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div class="divider"></div>

          <div class="checkout-section">
            <h2>Método de pago</h2>
            <div class="payment-list">
              <div class="payment-opt selected" onclick="CheckoutRenderer.selectPayment(this)">
                <input type="radio" name="pay" checked>
                <label>💳 Tarjeta crédito/débito (Stripe)</label>
              </div>
              <div class="payment-opt" onclick="CheckoutRenderer.selectPayment(this)">
                <input type="radio" name="pay">
                <label>💙 PayPal</label>
              </div>
              <div class="payment-opt" onclick="CheckoutRenderer.selectPayment(this)">
                <input type="radio" name="pay">
                <label>🏦 Transferencia bancaria</label>
              </div>
              <div class="payment-opt" onclick="CheckoutRenderer.selectPayment(this)">
                <input type="radio" name="pay">
                <label>💵 Efectivo contra entrega</label>
              </div>
            </div>
            <div class="stripe-fields" id="stripe-fields">
              <div class="sf-field"><label>Número de tarjeta</label><input type="text" placeholder="1234 5678 9012 3456" maxlength="19"></div>
              <div class="sf-row">
                <div class="sf-field"><label>Vencimiento</label><input type="text" placeholder="MM/AA" maxlength="5"></div>
                <div class="sf-field"><label>CVV</label><input type="text" placeholder="123" maxlength="4"></div>
              </div>
            </div>
          </div>

          <button class="btn-primary" onclick="Payments.processCheckout()" style="margin-top:1.5rem;padding:15px 44px">
            Confirmar pedido
          </button>
        </div>

        <div>
          <div class="order-summary-box">
            <h3>Resumen del pedido</h3>
            <div id="order-items-list"></div>
            <div class="divider"></div>
            <div class="summary-line"><span>Subtotal</span><span id="chk-subtotal">$0</span></div>
            <div class="summary-line"><span>Envío</span><span style="color:var(--sage)">Gratis</span></div>
            <div class="summary-total"><span>Total</span><span id="chk-total">$0</span></div>
            <p class="checkout-trust">🔒 Tu información está protegida con SSL.<br>Devoluciones aceptadas dentro de 30 días.</p>
          </div>
        </div>
      </div>
    `;
    this._renderOrderItems();
  },

  _renderOrderItems() {
    const list = document.getElementById('order-items-list');
    if (!list) return;
    if (Cart.items.length === 0) {
      list.innerHTML = '<p style="font-size:14px;color:var(--olive)">Carrito vacío</p>';
    } else {
      list.innerHTML = Cart.items.map(i => `
        <div class="order-item">
          <div class="oi-img">
            ${i.image ? `<img src="${i.image}" alt="${i.name}" onerror="this.replaceWith(Object.assign(document.createElement('span'),{textContent:'${i.emoji}'}))">` : `<span>${i.emoji}</span>`}
          </div>
          <div><div class="oi-name">${i.name}</div><div class="oi-qty">× ${i.qty}</div></div>
          <div class="oi-price">${Utils.formatPrice(i.price * i.qty)}</div>
        </div>
      `).join('');
    }
    const t = Cart.total();
    const s = document.getElementById('chk-subtotal');
    const tt = document.getElementById('chk-total');
    if (s) s.textContent = Utils.formatPrice(t);
    if (tt) tt.textContent = Utils.formatPrice(t);
  },

  selectPayment(el) {
    document.querySelectorAll('.payment-opt').forEach(o => o.classList.remove('selected'));
    el.classList.add('selected');
    el.querySelector('input[type=radio]').checked = true;
    const sf = document.getElementById('stripe-fields');
    if (sf) sf.style.display = el.querySelector('label').textContent.includes('Stripe') ? 'flex' : 'none';
  }
};
