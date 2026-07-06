/* render.home.js — Home page sections | J&M Muebles */

const HomeRenderer = {
  render() {
    const page = document.getElementById('page-home');
    page.innerHTML = `
      ${this._hero()}
      ${this._promoBand()}
      ${this._promoSection()}
      ${this._featuredProducts()}
      ${this._newsSection()}
      ${this._instagramSection()}
      ${this._contactSection()}
      ${this._footer()}
    `;
    this._bindFeaturedCards();
  },

  _hero() {
    return `<section id="hero">
      <div class="hero-content">
        <p class="hero-eyebrow anim-fade-up">Ambientes diseñados para ti</p>
        <h1 class="hero-title anim-fade-up d1">
          Muebles que<br><em>transforman</em><br>tu hogar
        </h1>
        <p class="hero-desc anim-fade-up d2">
          Colchones, sofás, sillas y más — diseñados con pasión en Bogotá para crear los espacios que siempre soñaste.
        </p>
        <div class="hero-ctas anim-fade-up d3">
          <button class="btn-primary" onclick="App.showPage('catalog')">Ver Catálogo</button>
          <button class="btn-outline" onclick="document.getElementById('promos-section').scrollIntoView({behavior:'smooth'})">Ver Promociones</button>
        </div>
        <div class="hero-stats anim-fade-up d4">
          <div><div class="hero-stat-num">500+</div><div class="hero-stat-label">Productos</div></div>
          <div><div class="hero-stat-num">3.2K</div><div class="hero-stat-label">Clientes felices</div></div>
          <div><div class="hero-stat-num">15+</div><div class="hero-stat-label">Años de experiencia</div></div>
        </div>
      </div>
      <div class="hero-image">
        <img class="hero-img-main"
          src="assets/img/hero-sala.jpg"
          alt="Sala amueblada J&M"
          onerror="this.parentElement.style.background='linear-gradient(145deg,#D9CEB8,#A8946C)';this.style.display='none'">
        <div class="hero-img-overlay"></div>
        <div class="hero-float hero-float-a">
          <div class="hf-icon">🏆</div>
          <div><div class="hf-num">4.9★</div><div class="hf-label">Rating promedio</div></div>
        </div>
        <div class="hero-float hero-float-b">
          <div class="hf-icon">🚚</div>
          <div><div class="hf-num">Gratis</div><div class="hf-label">Envío en Bogotá</div></div>
        </div>
      </div>
    </section>`;
  },

  _promoBand() {
    const promos = Store.getActivePromos();
    const items = promos.map(p =>
      `<div class="promo-item"><span class="promo-dot"></span><span>${p.title} — ${p.discount} OFF</span></div>`
    ).join('');
    return `<div id="promo-band">
      <div class="promo-track">${items + items + items}</div>
    </div>`;
  },

  _promoSection() {
    const promos = Store.getActivePromos();
    if (!promos.length) return '';

    const cards = promos.map((p, i) => {
      const overlayClass = p.color === 'dark' ? 'promo-overlay-dark' : 'promo-overlay-gold';
      const imgHTML = p.image
        ? `<img class="promo-bg-img" src="${p.image}" alt="${p.title}" onerror="this.style.display='none'">`
        : '';
      const solidBg = p.color === 'dark'
        ? 'background:linear-gradient(135deg,#1C1C1A,#3A3A36)'
        : p.color === 'gold'
        ? 'background:linear-gradient(135deg,#C4973A,#E8C87A)'
        : 'background:linear-gradient(135deg,#7A8B6F,#A8BFA0)';

      return `<div class="promo-card ${i === 0 ? 'promo-hero' : ''}">
        <div class="promo-card-inner" style="${!p.image ? solidBg : ''}">
          ${imgHTML}
          <div class="promo-overlay ${overlayClass}"></div>
          <div class="promo-text">
            <div class="promo-label">Promoción especial</div>
            <div class="promo-title-card">${p.title}</div>
            <div class="promo-sub">${p.subtitle}</div>
            <button class="promo-cta" onclick="App.showPage('catalog')">Ver ofertas →</button>
          </div>
          <div class="promo-big-num">${p.discount}</div>
        </div>
      </div>`;
    }).join('');

    return `<section class="section" id="promos-section">
      <div class="section-header">
        <span class="section-tag">Ofertas especiales</span>
        <h2 class="section-title">Promociones <em>del día</em></h2>
      </div>
      <div class="promos-grid">${cards}</div>
    </section>`;
  },

  _featuredProducts() {
    const products = Store.getProducts({ featured: true });
    const cards = products.slice(0, 6).map(p => ProductCard.render(p)).join('');
    return `<section class="section bg-cream">
      <div class="section-header">
        <span class="section-tag">Lo más popular</span>
        <h2 class="section-title">Artículos <em>destacados</em></h2>
      </div>
      <div class="products-grid">${cards}</div>
      <div style="text-align:center;margin-top:2.5rem">
        <button class="btn-outline" onclick="App.showPage('catalog')">Ver todo el catálogo →</button>
      </div>
    </section>`;
  },

  _newsSection() {
    const news = Store.getActiveNews();
    const cards = news.map((n, i) => {
      const imgHTML = n.image
        ? `<img src="${n.image}" alt="${n.title}" onerror="this.parentElement.innerHTML='<div class=news-img-emoji style=background:${n.bg.replace('#','%23')}>${n.emoji}</div>'">`
        : `<div class="news-img-emoji" style="background:${n.bg}">${n.emoji}</div>`;
      return `<div class="news-card">
        <div class="news-img-wrap">${imgHTML}</div>
        <div class="news-body">
          <div class="news-meta"><span>${n.tag}</span><span>·</span><span>${n.date}</span></div>
          <div class="news-title">${n.title}</div>
          <div class="news-excerpt">${n.excerpt}</div>
        </div>
      </div>`;
    }).join('');
    return `<section class="section" id="news-section">
      <div class="section-header">
        <span class="section-tag">Actualidad</span>
        <h2 class="section-title">Noticias <em>y novedades</em></h2>
      </div>
      <div class="news-grid">${cards}</div>
    </section>`;
  },

  _instagramSection() {
    const posts = [
      {emoji:'🛋️',bg:'#F5F0E8'},{emoji:'🛏️',bg:'#E8EEF5'},{emoji:'🪑',bg:'#E8F0E8'},
      {emoji:'🪵',bg:'#F0E8E8'},{emoji:'🏠',bg:'#EEE8F5'},{emoji:'💺',bg:'#F5F0E8'},
      {emoji:'📚',bg:'#EDF5E8'},{emoji:'🛌',bg:'#F5EBE8'},{emoji:'💤',bg:'#EAF0F5'},
      {emoji:'🖥️',bg:'#F0F5E8'},{emoji:'🎨',bg:'#F5F0F0'},{emoji:'🌿',bg:'#E8F5EC'}
    ];
    const grid = posts.map(p => `
      <div class="ig-post" style="background:${p.bg}">
        <div class="ig-post-emoji">${p.emoji}</div>
        <div class="ig-overlay"><span>♡ Ver</span></div>
      </div>
    `).join('');
    return `<section class="section" id="instagram">
      <div class="section-header">
        <span class="section-tag">@jym_muebles_</span>
        <h2 class="section-title">Síguenos en <em>Instagram</em></h2>
      </div>
      <div class="ig-grid">${grid}</div>
      <div style="text-align:center;margin-top:1.75rem">
        <a href="https://www.instagram.com/jym_muebles_/" target="_blank" class="btn-outline">
          📸 Ver Instagram →
        </a>
      </div>
    </section>`;
  },

  _contactSection() {
    return `<section class="section" id="contact">
      <div class="section-header">
        <span class="section-tag">Estamos aquí para ti</span>
        <h2 class="section-title">Contáctanos</h2>
      </div>
      <div class="contact-grid">
        <div>
          <h3 class="contact-info-title">Visítanos o escríbenos</h3>
          <div class="contact-item">
            <div class="c-icon">📍</div>
            <div class="c-text"><strong>Dirección</strong>Av. Primera de Mayo #38, Bogotá D.C.</div>
          </div>
          <div class="contact-item">
            <div class="c-icon">📱</div>
            <div class="c-text"><strong>WhatsApp</strong>+57 312 321 5408 / +57 314 384 4309</div>
          </div>
          <div class="contact-item">
            <div class="c-icon">📸</div>
            <div class="c-text"><strong>Instagram</strong>@jym_muebles_</div>
          </div>
          <div class="contact-item">
            <div class="c-icon">🕐</div>
            <div class="c-text"><strong>Horario</strong>Lun–Sáb: 8:00am – 7:00pm · Dom: 9:00am – 4:00pm</div>
          </div>
        </div>
        <form class="contact-form" onsubmit="HomeRenderer.sendContact(event)">
          <div class="cf-row">
            <div class="cf-field"><label>Nombre</label><input type="text" placeholder="Tu nombre" required></div>
            <div class="cf-field"><label>Email</label><input type="email" placeholder="tu@email.com"></div>
          </div>
          <div class="cf-field"><label>Teléfono</label><input type="tel" placeholder="+57 300 000 0000"></div>
          <div class="cf-field"><label>Interés</label>
            <select>
              <option>Seleccionar...</option>
              <option>Compra de muebles</option>
              <option>Pedido personalizado</option>
              <option>Soporte post-venta</option>
              <option>Información general</option>
            </select>
          </div>
          <div class="cf-field"><label>Mensaje</label><textarea placeholder="¿En qué podemos ayudarte?"></textarea></div>
          <button type="submit" class="btn-gold">Enviar mensaje</button>
        </form>
      </div>
    </section>`;
  },

  _footer() {
    return `<footer>
      <div class="footer-grid">
        <div>
          <div class="footer-brand">J<span>&</span>M</div>
          <p class="footer-tagline">Muebles y ambientes diseñados con pasión para tu hogar. Bogotá, Colombia.</p>
          <div class="footer-social">
            <a href="https://www.instagram.com/jym_muebles_/" target="_blank" class="f-social-btn" title="Instagram">📸</a>
            <a href="https://wa.me/573123215408" target="_blank" class="f-social-btn" title="WhatsApp">💬</a>
            <div class="f-social-btn" title="Facebook">📘</div>
          </div>
        </div>
        <div class="footer-col">
          <h4>Catálogo</h4>
          <ul>
            <li><a href="#" onclick="App.showPage('catalog')">Sofás</a></li>
            <li><a href="#" onclick="App.showPage('catalog')">Colchones</a></li>
            <li><a href="#" onclick="App.showPage('catalog')">Camas</a></li>
            <li><a href="#" onclick="App.showPage('catalog')">Mesas</a></li>
            <li><a href="#" onclick="App.showPage('catalog')">Sillas</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Atención</h4>
          <ul>
            <li><a href="#">Política de envíos</a></li>
            <li><a href="#">Devoluciones</a></li>
            <li><a href="#">Garantías</a></li>
            <li><a href="#">Preguntas frecuentes</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Empresa</h4>
          <ul>
            <li><a href="#">Sobre nosotros</a></li>
            <li><a href="#">Tiendas</a></li>
            <li><a href="#">Trabaja con nosotros</a></li>
            <li><a href="#">Blog</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2025 J&M Muebles y Ambientes. Bogotá, Colombia.</span>
        <div class="footer-legal">
          <a href="#">Privacidad</a>
          <a href="#">Términos</a>
          <a href="#">Cookies</a>
        </div>
      </div>
    </footer>`;
  },

  _bindFeaturedCards() {
    document.querySelectorAll('.product-card').forEach(card => {
      card.addEventListener('click', function(e) {
        if (!e.target.closest('.btn-add-cart') && !e.target.closest('.product-fav')) {
          Modal.openProduct(parseInt(this.dataset.id));
        }
      });
    });
  },

  sendContact(e) {
    e.preventDefault();
    Utils.toast('✓ Mensaje enviado. Te contactaremos pronto!', 'success');
    e.target.reset();
  }
};

/* ── Shared product card ── */
const ProductCard = {
  render(p) {
    const bgMap = {sofas:'#F5F0E8',colchones:'#E8EEF5',mesas:'#E8F0E8',sillas:'#F0E8E8',camas:'#EEE8F5',escritorios:'#F5F0E8',estanterias:'#EDF5E8'};
    const bg = bgMap[p.category] || '#F5F0E8';
    const badgeMap = { new: 'badge-new', promo: 'badge-promo', bestseller: 'badge-bestseller' };
    const badgeLabel = { new: 'Nuevo', promo: 'Oferta', bestseller: 'Popular' };
    const imgHTML = p.image
      ? `<img src="${p.image}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover" onerror="this.style.display='none';this.nextSibling.style.display='flex'"><span class="product-emoji-fallback" style="display:none">${p.emoji}</span>`
      : `<span class="product-emoji-fallback">${p.emoji}</span>`;

    return `<div class="product-card" data-id="${p.id}">
      <div class="product-img-wrap" style="background:${bg}">
        ${imgHTML}
        ${p.badge ? `<span class="product-badge ${badgeMap[p.badge]}">${badgeLabel[p.badge]}</span>` : ''}
        <button class="product-fav" onclick="event.stopPropagation();this.classList.toggle('active')" title="Favorito">♡</button>
      </div>
      <div class="product-info">
        <div class="product-category">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-desc-short">${p.desc.substring(0, 72)}…</div>
        <div class="product-footer">
          <div>
            <span class="product-price">${Utils.formatPrice(p.price)}</span>
            ${p.oldPrice ? `<span class="product-price-old">${Utils.formatPrice(p.oldPrice)}</span>` : ''}
          </div>
          <button class="btn-add-cart" onclick="event.stopPropagation();Cart.add(${p.id})" title="Agregar al carrito">+</button>
        </div>
      </div>
    </div>`;
  }
};
