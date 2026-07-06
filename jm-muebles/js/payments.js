/* payments.js — Payment gateway simulation | J&M Muebles */

const Payments = {
  stripe() {
    if (Cart.count() === 0) { Utils.toast('Tu carrito está vacío', 'error'); return; }
    Cart.close();
    Utils.toast('Redirigiendo a Stripe…');
    /* 
      PRODUCCIÓN: reemplazar con:
      const stripe = Stripe('pk_live_XXXX');
      stripe.redirectToCheckout({ sessionId: await createStripeSession(Cart.items) });
    */
    setTimeout(() => this._confirmOrder('Stripe'), 1200);
  },

  paypal() {
    if (Cart.count() === 0) { Utils.toast('Tu carrito está vacío', 'error'); return; }
    Cart.close();
    Utils.toast('Redirigiendo a PayPal…');
    /*
      PRODUCCIÓN: reemplazar con:
      window.location.href = await createPayPalOrder(Cart.items);
    */
    setTimeout(() => this._confirmOrder('PayPal'), 1200);
  },

  processCheckout() {
    if (Cart.count() === 0) { Utils.toast('Tu carrito está vacío', 'error'); return; }
    const method = document.querySelector('.payment-opt.selected label')?.textContent || 'tarjeta';
    this._confirmOrder(method);
  },

  _confirmOrder(method) {
    const newOrder = {
      id: 'JM-' + String(Store.orders.length + 1).padStart(3, '0'),
      client: Auth.currentUser?.email || 'Cliente',
      email:  Auth.currentUser?.email || '',
      date:   new Date().toISOString().split('T')[0],
      total:  Cart.total(),
      items:  Cart.count(),
      status: 'pendiente',
      address: 'Por confirmar',
      method
    };
    Store.orders.unshift(newOrder);
    Cart.clear();
    App.showPage('home');
    Utils.toast('✓ ¡Pedido #' + newOrder.id + ' confirmado! Te contactaremos pronto.', 'success');
  }
};
