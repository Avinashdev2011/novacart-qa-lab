// NovaCart QA Sandbox — Core Storefront + Difficulty-Based Bug Engine

(function () {
  'use strict';

  const STORAGE_KEYS = {
    LEVEL: 'novacart_diff_level',
    ORDERS: 'novacart_orders'
  };

  // Inline SVG product artwork (zero external asset dependencies)
  const PRODUCT_ART = {
    headphones: (color = '#4f46e5') => `
      <svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="140" height="140" rx="20" fill="${color}" fill-opacity="0.08"/>
        <path d="M34 76c0-20 16-36 36-36s36 16 36 36" stroke="${color}" stroke-width="8" stroke-linecap="round"/>
        <rect x="24" y="68" width="18" height="34" rx="9" fill="${color}"/>
        <rect x="98" y="68" width="18" height="34" rx="9" fill="${color}"/>
        <circle cx="70" cy="76" r="14" stroke="${color}" stroke-width="3" stroke-dasharray="4 4" opacity="0.5"/>
      </svg>`,
    earbuds: (color = '#06b6d4') => `
      <svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="140" height="140" rx="20" fill="${color}" fill-opacity="0.08"/>
        <rect x="36" y="40" width="68" height="62" rx="22" stroke="${color}" stroke-width="6"/>
        <line x1="36" y1="64" x2="104" y2="64" stroke="${color}" stroke-width="4"/>
        <circle cx="70" cy="80" r="5" fill="${color}"/>
      </svg>`,
    watch: (color = '#0f172a') => `
      <svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="140" height="140" rx="20" fill="${color}" fill-opacity="0.07"/>
        <rect x="54" y="20" width="32" height="22" rx="6" fill="${color}" opacity="0.75"/>
        <rect x="54" y="98" width="32" height="22" rx="6" fill="${color}" opacity="0.75"/>
        <rect x="42" y="38" width="56" height="64" rx="16" fill="${color}"/>
        <circle cx="70" cy="70" r="16" stroke="#38bdf8" stroke-width="4"/>
        <path d="M70 60v10l7 5" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      </svg>`,
    hub: (color = '#6366f1') => `
      <svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="140" height="140" rx="20" fill="${color}" fill-opacity="0.08"/>
        <rect x="26" y="52" width="88" height="36" rx="10" fill="${color}"/>
        <rect x="38" y="65" width="14" height="10" rx="2" fill="#fff"/>
        <rect x="58" y="65" width="14" height="10" rx="2" fill="#fff"/>
        <circle cx="90" cy="70" r="5" fill="#22d3ee"/>
        <circle cx="102" cy="70" r="3" fill="#a5f3fc"/>
      </svg>`,
    lamp: (color = '#f59e0b') => `
      <svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="140" height="140" rx="20" fill="${color}" fill-opacity="0.1"/>
        <path d="M44 108h52" stroke="#334155" stroke-width="7" stroke-linecap="round"/>
        <path d="M70 108V54l24-16" stroke="#334155" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M84 30l24 14-10 14-24-14z" fill="${color}"/>
      </svg>`,
    stand: (color = '#10b981') => `
      <svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="140" height="140" rx="20" fill="${color}" fill-opacity="0.08"/>
        <path d="M32 48l56 32" stroke="#334155" stroke-width="8" stroke-linecap="round"/>
        <path d="M60 66v38M40 104h56" stroke="${color}" stroke-width="7" stroke-linecap="round"/>
      </svg>`,
    keyboard: (color = '#8b5cf6') => `
      <svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="140" height="140" rx="20" fill="${color}" fill-opacity="0.08"/>
        <rect x="20" y="48" width="100" height="46" rx="10" fill="#1e293b"/>
        <rect x="28" y="56" width="12" height="10" rx="2" fill="#e2e8f0"/>
        <rect x="44" y="56" width="12" height="10" rx="2" fill="#e2e8f0"/>
        <rect x="60" y="56" width="12" height="10" rx="2" fill="#e2e8f0"/>
        <rect x="76" y="56" width="12" height="10" rx="2" fill="#e2e8f0"/>
        <rect x="92" y="56" width="20" height="10" rx="2" fill="${color}"/>
        <rect x="38" y="72" width="64" height="10" rx="2" fill="#94a3b8"/>
      </svg>`,
    cable: (color = '#ec4899') => `
      <svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="140" height="140" rx="20" fill="${color}" fill-opacity="0.08"/>
        <path d="M40 94c0-26 60-26 60-52" stroke="${color}" stroke-width="7" stroke-linecap="round"/>
        <rect x="32" y="92" width="16" height="18" rx="4" fill="#334155"/>
        <rect x="92" y="28" width="16" height="18" rx="4" fill="#334155"/>
      </svg>`
  };

  const PRODUCTS = [
    {
      id: 1,
      name: 'AeroBuds Pro',
      category: 'Audio',
      price: 129.00,
      rating: 4.8,
      stock: 12,
      deal: true,
      image: 'assets/earbuds.webp',
      swatchColors: ['#e2e8f0', '#0f172a', '#2563eb'],
      variants: ['Glacier White', 'Obsidian', 'Cobalt'],
      desc: 'Active noise-canceling wireless earbuds with 32-hour battery case and spatial audio.',
      reviews: [
        { author: 'Maya K.', text: 'Crisp highs and great ANC on flights!' }
      ]
    },
    {
      id: 2,
      name: 'StudioPulse ANC',
      category: 'Audio',
      price: 189.99,
      rating: 4.9,
      stock: 3,
      deal: true,
      image: 'assets/headphones.webp',
      swatchColors: ['#1e293b', '#cbd5e1', '#6b7280'],
      variants: ['Midnight', 'Silver', 'Sage'],
      desc: 'Over-ear studio headphones with hybrid ANC, plush memory foam, and USB-C lossless audio.',
      reviews: [
        { author: 'Devon R.', text: 'Super comfortable for 8-hour editing sessions.' }
      ]
    },
    {
      id: 3,
      name: 'ChronoFit Band 4',
      category: 'Wearables',
      price: 79.99,
      rating: 4.6,
      stock: 8,
      deal: false,
      image: 'assets/watch.webp',
      swatchColors: ['#334155', '#fb7185', '#d6d3d1'],
      variants: ['Graphite', 'Coral', 'Sand'],
      desc: 'AMOLED fitness & sleep tracker with 14-day battery life and 5ATM water resistance.',
      reviews: []
    },
    {
      id: 4,
      name: 'VoltPack MagBattery',
      category: 'Accessories',
      price: 49.00,
      rating: 4.7,
      stock: 15,
      deal: true,
      image: 'assets/hub.webp',
      swatchColors: ['#475569', '#e2e8f0'],
      variants: ['Space Gray', 'Silver'],
      desc: 'Magnetic wireless battery pack with 100W USB-C PD pass-through and smart thermal control.',
      reviews: []
    },
    {
      id: 5,
      name: 'PulseMini Smart Speaker',
      category: 'Audio',
      price: 59.99,
      rating: 4.5,
      stock: 3,
      deal: false,
      image: 'assets/speaker.webp',
      swatchColors: ['#18181b', '#d97706'],
      variants: ['Cosmic Grey', 'Warm Gold'],
      desc: '360-degree computational room audio speaker with far-field microphones and woven mesh.',
      reviews: []
    },
    {
      id: 6,
      name: 'AirCharge Dual Pad',
      category: 'Workspace',
      price: 39.50,
      rating: 4.4,
      stock: 20,
      deal: false,
      image: 'assets/charger.webp',
      swatchColors: ['#cbd5e1', '#475569'],
      variants: ['Anodized Silver', 'Slate'],
      desc: 'Multi-coil fast wireless charging mat for phones, earbuds, and wearables simultaneously.',
      reviews: []
    },
    {
      id: 7,
      name: 'ProBook 14 Studio',
      category: 'Workspace',
      price: 349.99,
      rating: 4.9,
      stock: 6,
      deal: true,
      image: 'assets/laptop.webp',
      swatchColors: ['#7c3aed', '#475569'],
      variants: ['Space Grey', 'Silver'],
      desc: 'Ultra-thin aluminum workstation with Retina XDR display and all-day battery life.',
      reviews: [
        { author: 'Liam T.', text: 'Whisper quiet even under heavy builds.' }
      ]
    },
    {
      id: 8,
      name: 'Braided MagLink Charger',
      category: 'Accessories',
      price: 19.99,
      rating: 4.3,
      stock: 40,
      deal: false,
      image: 'assets/cable.webp',
      swatchColors: ['#db2777', '#1f2937'],
      variants: ['White', 'Charcoal'],
      desc: '240W USB-C fast charger and braided cable with compact GaN power adapter.',
      reviews: []
    }
  ];

  // Application State
  const state = {
    level: localStorage.getItem(STORAGE_KEYS.LEVEL) || 'easy',
    category: 'All',
    dealsOnly: false,
    searchQuery: '',
    maxPrice: 400,
    sort: 'featured',
    page: 1,
    perPage: 4,
    cart: [],
    discountRate: 0,
    appliedPromo: '',
    user: null,
    orders: JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]'),
    activeProduct: null,
    selectedVariant: null,
    searchRequestId: 0
  };

  function isBugActive(bugId) {
    const levelBugs = window.BUG_CATALOG[state.level] || [];
    return levelBugs.some((b) => b.id === bugId);
  }

  // DOM References
  const el = {
    diffBtns: document.querySelectorAll('.diff-btn'),

    heroPromoBadge: document.getElementById('heroPromoBadge'),
    heroCtaBtn: document.getElementById('heroCtaBtn'),
    heroExploreBtn: document.getElementById('heroExploreBtn'),

    searchInput: document.getElementById('searchInput'),
    mobileSearchInput: document.getElementById('mobileSearchInput'),
    searchClearBtn: document.getElementById('searchClearBtn'),
    categoryPills: document.getElementById('categoryPills'),
    maxPriceRange: document.getElementById('maxPriceRange'),
    maxPriceLabel: document.getElementById('maxPriceLabel'),
    sortSelect: document.getElementById('sortSelect'),
    resultsCount: document.getElementById('resultsCount'),
    activeSearchTag: document.getElementById('activeSearchTag'),
    productGrid: document.getElementById('productGrid'),
    prevPageBtn: document.getElementById('prevPageBtn'),
    nextPageBtn: document.getElementById('nextPageBtn'),
    pageIndicator: document.getElementById('pageIndicator'),

    cartBtn: document.getElementById('cartBtn'),
    cartBadge: document.getElementById('cartBadge'),
    cartDrawer: document.getElementById('cartDrawer'),
    cartBackdrop: document.getElementById('cartBackdrop'),
    closeCartBtn: document.getElementById('closeCartBtn'),
    clearCartBtn: document.getElementById('clearCartBtn'),
    cartItemsContainer: document.getElementById('cartItemsContainer'),
    promoInput: document.getElementById('promoInput'),
    applyPromoBtn: document.getElementById('applyPromoBtn'),
    promoMsg: document.getElementById('promoMsg'),
    cartSubtotal: document.getElementById('cartSubtotal'),
    discountRow: document.getElementById('discountRow'),
    cartDiscount: document.getElementById('cartDiscount'),
    cartTax: document.getElementById('cartTax'),
    cartShipping: document.getElementById('cartShipping'),
    cartTotal: document.getElementById('cartTotal'),
    checkoutBtn: document.getElementById('checkoutBtn'),

    productModalBackdrop: document.getElementById('productModalBackdrop'),
    closeProductModal: document.getElementById('closeProductModal'),
    pmMedia: document.getElementById('pmMedia'),
    pmCategory: document.getElementById('pmCategory'),
    pmTitle: document.getElementById('pmTitle'),
    pmRating: document.getElementById('pmRating'),
    pmPrice: document.getElementById('pmPrice'),
    pmStock: document.getElementById('pmStock'),
    pmDesc: document.getElementById('pmDesc'),
    pmVariants: document.getElementById('pmVariants'),
    pmQtyMinus: document.getElementById('pmQtyMinus'),
    pmQtyInput: document.getElementById('pmQtyInput'),
    pmQtyPlus: document.getElementById('pmQtyPlus'),
    pmAddToCartBtn: document.getElementById('pmAddToCartBtn'),
    pmReviewsList: document.getElementById('pmReviewsList'),
    reviewForm: document.getElementById('reviewForm'),
    reviewAuthor: document.getElementById('reviewAuthor'),
    reviewText: document.getElementById('reviewText'),

    checkoutModalBackdrop: document.getElementById('checkoutModalBackdrop'),
    closeCheckoutModal: document.getElementById('closeCheckoutModal'),
    checkoutForm: document.getElementById('checkoutForm'),
    checkoutError: document.getElementById('checkoutError'),
    checkoutTotalDisplay: document.getElementById('checkoutTotalDisplay'),
    placeOrderBtn: document.getElementById('placeOrderBtn'),

    authBtn: document.getElementById('authBtn'),
    authBtnLabel: document.getElementById('authBtnLabel'),
    authModalBackdrop: document.getElementById('authModalBackdrop'),
    closeAuthModal: document.getElementById('closeAuthModal'),
    authForm: document.getElementById('authForm'),
    authEmail: document.getElementById('authEmail'),
    authPassword: document.getElementById('authPassword'),
    authError: document.getElementById('authError'),

    infoModalBackdrop: document.getElementById('infoModalBackdrop'),
    closeInfoModal: document.getElementById('closeInfoModal'),
    infoModalTitle: document.getElementById('infoModalTitle'),
    infoModalBody: document.getElementById('infoModalBody'),

    ordersNavLink: document.getElementById('ordersNavLink'),
    mobileOrdersLink: document.getElementById('mobileOrdersLink'),
    ordersSection: document.getElementById('ordersSection'),
    catalogSection: document.getElementById('catalog'),
    ordersList: document.getElementById('ordersList'),
    backToStoreBtn: document.getElementById('backToStoreBtn'),

    newsletterForm: document.getElementById('newsletterForm'),
    newsletterEmail: document.getElementById('newsletterEmail'),
    newsletterFeedback: document.getElementById('newsletterFeedback'),
    returnsLink: document.getElementById('returnsLink'),

    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    mobileNavDrawer: document.getElementById('mobileNavDrawer'),
    editorialShopBtn: document.getElementById('editorialShopBtn'),
    toastContainer: document.getElementById('toastContainer')
  };

  // ================= Utilities =================
  function formatMoney(amount) {
    if (isBugActive('hard-float-precision')) {
      // Intentional Hard Bug: Raw IEEE-754 float without toFixed(2)
      return '$' + String(amount);
    }
    return '$' + Number(amount).toFixed(2);
  }

  function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    el.toastContainer.appendChild(toast);
    setTimeout(() => toast.remove(), 3200);
  }

  function injectUnsafeHtml(container, rawHtml) {
    container.innerHTML = '';
    const fragment = document.createRange().createContextualFragment(String(rawHtml));
    container.appendChild(fragment);
  }
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // ================= Level & Difficulty Sync =================
  function applyLevelBugsToDOM() {
    el.diffBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.level === state.level);
    });

    // Easy Bug: Typo in Hero CTA
    el.heroCtaBtn.textContent = isBugActive('easy-cta-typo')
      ? 'Shop Flsah Deals'
      : 'Shop Flash Deals';

    // Easy Bug: Mobile horizontal overflow on Hero promo badge
    el.heroPromoBadge.classList.toggle('bug-mobile-overflow', isBugActive('easy-mobile-overflow'));

    // Easy Bug: Plain-text password input
    el.authPassword.type = isBugActive('easy-password-visible') ? 'text' : 'password';

    renderProducts();
    renderCart();
  }

  function setDifficulty(level) {
    state.level = level;
    localStorage.setItem(STORAGE_KEYS.LEVEL, level);
    state.page = 1;
    applyLevelBugsToDOM();
  }

  // ================= Filtering, Sorting & Rendering Products =================
  function getFilteredProducts() {
    const q = state.searchQuery.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      // Medium Bug: Search ignores active category filter
      const ignoreCategory = isBugActive('med-filter-desync') && q.length > 0;
      const catMatch = ignoreCategory || state.category === 'All' || p.category === state.category;
      const dealMatch = !state.dealsOnly || p.deal;
      const priceMatch = p.price <= state.maxPrice;
      const searchMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q);
      return catMatch && dealMatch && priceMatch && searchMatch;
    });

    if (state.sort === 'price-asc') {
      list = [...list].sort((a, b) => {
        // Medium Bug: Lexicographical string sort
        if (isBugActive('med-price-sort')) {
          return String(a.price).localeCompare(String(b.price));
        }
        return a.price - b.price;
      });
    } else if (state.sort === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (state.sort === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }

    return list;
  }

  function renderProducts(overrideList = null) {
    const list = overrideList || getFilteredProducts();
    const totalPages = Math.max(1, Math.ceil(list.length / state.perPage));
    if (state.page > totalPages) state.page = totalPages;

    let start = (state.page - 1) * state.perPage;
    // Hard Bug: Off-by-one pagination on Page 2+
    if (isBugActive('hard-off-by-one') && state.page > 1 && start > 0) {
      start = start - 1;
    }
    const pageItems = list.slice(start, start + state.perPage);

    el.resultsCount.textContent = `Showing ${list.length} product${list.length === 1 ? '' : 's'}`;
    if (state.searchQuery.trim()) {
      el.activeSearchTag.hidden = false;
      // Intentional DOM XSS vulnerability in search reflection
      injectUnsafeHtml(el.activeSearchTag, `Search: "${state.searchQuery.trim()}"`);
    } else {
      el.activeSearchTag.hidden = true;
    }

    el.pageIndicator.textContent = `Page ${state.page} of ${totalPages}`;
    el.prevPageBtn.disabled = state.page <= 1;
    el.nextPageBtn.disabled = state.page >= totalPages;

    if (pageItems.length === 0) {
      el.productGrid.innerHTML = `
        <div class="cart-empty" style="grid-column: 1 / -1;">
          <h3>No products match your filters</h3>
          <p>Try clearing your search or raising the max price slider.</p>
        </div>`;
      return;
    }

    el.productGrid.innerHTML = pageItems
      .map((p) => {
        const useBrokenImg = isBugActive('easy-broken-img') && p.id === 1;
        const mediaHtml = useBrokenImg
          ? `<img src="assets/missing-aerobuds.png" alt="${escapeHtml(p.name)}" class="broken-img" />`
          : `<img src="${p.image}" alt="${escapeHtml(p.name)}" class="product-photo" />`;

        const badgeHtml = p.deal
          ? `<span class="product-badge deal">FLASH DEAL</span>`
          : p.stock <= 3
          ? `<span class="product-badge">Only ${p.stock} left</span>`
          : '';

        const swatchesHtml = (p.swatchColors || [])
          .map((c) => `<span class="swatch-dot" style="background:${c}"></span>`)
          .join('');

        return `
          <article class="product-card" data-id="${p.id}">
            <div class="product-media" data-action="quickview" data-id="${p.id}">
              ${badgeHtml}
              ${mediaHtml}
            </div>
            <div class="product-body">
              <div class="product-top-row">
                <span class="product-cat">${escapeHtml(p.category)}</span>
                <div class="product-rating">
                  <span class="star">&#9733;</span>
                  <strong>${p.rating.toFixed(1)}</strong>
                </div>
              </div>
              <h3 class="product-title" data-action="quickview" data-id="${p.id}">${escapeHtml(p.name)}</h3>
              <div class="product-swatches">${swatchesHtml}</div>
              <div class="product-footer">
                <span class="product-price">$${p.price.toFixed(2)}</span>
                <button type="button" class="btn btn-primary btn-sm" data-action="add" data-id="${p.id}">
                  Add to Bag
                </button>
              </div>
            </div>
          </article>`;
      })
      .join('');
  }

  // ================= Cart Logic =================
  function addToCart(productId, qty = 1, variant = null) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const chosenVariant = variant || product.variants[0];
    const existing = state.cart.find(
      (item) => item.id === productId && item.variant === chosenVariant
    );

    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        variant: chosenVariant,
        qty
      });
    }

    renderCart();
    showToast(`Added ${qty} × ${product.name} to cart`, 'success');
  }

  function updateCartBadge() {
    const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
    el.cartBadge.textContent = count;
  }

  function computeCartTotals() {
    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const discount = subtotal * state.discountRate;
    const discountedSubtotal = subtotal - discount;

    // Easy Bug: Tax calculates 50% instead of 8%
    const taxRate = isBugActive('easy-tax-math') ? 0.5 : 0.08;
    const tax = discountedSubtotal * taxRate;
    const shipping = state.cart.length === 0 || discountedSubtotal >= 100 ? 0 : 9.99;
    const total = discountedSubtotal + tax + shipping;

    return { subtotal, discount, tax, shipping, total };
  }

  function renderCart(skipBadge = false) {
    if (!skipBadge) {
      updateCartBadge();
    }

    if (state.cart.length === 0) {
      el.cartItemsContainer.innerHTML = `
        <div class="cart-empty">
          <p>Your cart is empty.</p>
          <p>Add some gear from the store to begin testing checkout.</p>
        </div>`;
    } else {
      el.cartItemsContainer.innerHTML = state.cart
        .map(
          (item, idx) => `
        <div class="cart-item" data-idx="${idx}">
          <div class="cart-thumb"><img src="${item.image}" alt="${escapeHtml(item.name)}" /></div>
          <div>
            <div class="cart-item-title">${escapeHtml(item.name)}</div>
            <div class="cart-item-meta">${escapeHtml(item.variant)} &bull; $${item.price.toFixed(2)}</div>
            <div class="cart-item-controls">
              <div class="qty-mini">
                <button type="button" data-cart-action="dec" data-idx="${idx}" aria-label="Decrease quantity">-</button>
                <input type="number" value="${item.qty}" data-cart-action="input" data-idx="${idx}" aria-label="Item quantity" />
                <button type="button" data-cart-action="inc" data-idx="${idx}" aria-label="Increase quantity">+</button>
              </div>
              <button type="button" class="btn-text danger" data-cart-action="remove" data-idx="${idx}">Remove</button>
            </div>
          </div>
          <strong>${formatMoney(item.price * item.qty)}</strong>
        </div>`
        )
        .join('');
    }

    const { subtotal, discount, tax, shipping, total } = computeCartTotals();
    el.cartSubtotal.textContent = formatMoney(subtotal);
    if (discount > 0) {
      el.discountRow.hidden = false;
      el.cartDiscount.textContent = '-' + formatMoney(discount);
    } else {
      el.discountRow.hidden = true;
    }
    el.cartTax.textContent = formatMoney(tax);
    el.cartShipping.textContent = shipping === 0 ? 'FREE' : formatMoney(shipping);
    el.cartTotal.textContent = formatMoney(total);
    el.checkoutTotalDisplay.textContent = formatMoney(total);
  }

  // ================= Quick View Modal =================
  function openQuickView(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    state.activeProduct = product;
    // Hard Bug: Stale variant leaks across different product modals
    if (!isBugActive('hard-stale-variant')) {
      state.selectedVariant = product.variants[0];
    } else if (!state.selectedVariant) {
      state.selectedVariant = product.variants[0];
    }

    el.pmMedia.innerHTML = `<img src="${product.image}" alt="${escapeHtml(product.name)}" />`;
    el.pmCategory.textContent = product.category;
    el.pmTitle.textContent = product.name;
    el.pmRating.innerHTML = `<span class="star">&#9733;</span> <strong>${product.rating.toFixed(1)}</strong>`;
    el.pmPrice.textContent = `$${product.price.toFixed(2)}`;
    el.pmStock.textContent = product.stock <= 3 ? `Only ${product.stock} left` : `${product.stock} in stock`;
    el.pmDesc.textContent = product.desc;
    el.pmQtyInput.value = '1';

    renderVariantPills(product);
    renderReviews(product);

    // Hard Bug: Duplicate click listener attached on every open
    if (isBugActive('hard-console-leak')) {
      el.pmAddToCartBtn.addEventListener('click', handleQuickViewAdd);
    }

    el.productModalBackdrop.hidden = false;
  }

  function renderVariantPills(product) {
    el.pmVariants.innerHTML = product.variants
      .map(
        (v) => `
      <button type="button" class="variant-pill ${state.selectedVariant === v ? 'active' : ''}" data-variant="${escapeHtml(v)}">
        ${escapeHtml(v)}
      </button>`
      )
      .join('');
  }

  function renderReviews(product) {
    if (product.reviews.length === 0) {
      el.pmReviewsList.innerHTML = '<p class="cart-item-meta">No reviews yet. Be the first!</p>';
      return;
    }
    el.pmReviewsList.innerHTML = '';
    product.reviews.forEach((r) => {
      const div = document.createElement('div');
      div.className = 'review-item';
      // Intentional Stored/DOM XSS vulnerability in product reviews
      injectUnsafeHtml(div, `<strong>${escapeHtml(r.author)}:</strong> ${String(r.text)}`);
      el.pmReviewsList.appendChild(div);
    });
  }

  function handleQuickViewAdd() {
    if (!state.activeProduct) return;
    let qty = parseInt(el.pmQtyInput.value, 10) || 1;
    if (!isBugActive('med-stock-bypass') && qty > state.activeProduct.stock) {
      qty = state.activeProduct.stock;
      el.pmQtyInput.value = String(qty);
      showToast(`Adjusted to max available stock (${qty})`, 'info');
    }
    if (qty < 1) qty = 1;
    addToCart(state.activeProduct.id, qty, state.selectedVariant);
  }

  function closeAllModals() {
    if (!el.productModalBackdrop.hidden && isBugActive('hard-console-leak')) {
      // Hard Bug: Console TypeError on Quick View close
      setTimeout(() => {
        const brokenRef = undefined;
        brokenRef.cleanup();
      }, 0);
    }
    el.productModalBackdrop.hidden = true;
    el.checkoutModalBackdrop.hidden = true;
    el.authModalBackdrop.hidden = true;
    el.infoModalBackdrop.hidden = true;
  }

  // ================= Orders & Info =================
  function renderOrders() {
    if (state.orders.length === 0) {
      el.ordersList.innerHTML = '<div class="order-card"><p>You have not placed any orders yet.</p></div>';
      return;
    }
    el.ordersList.innerHTML = state.orders
      .map(
        (o) => `
      <div class="order-card">
        <div>
          <strong>Order #${escapeHtml(o.id)}</strong>
          <div class="cart-item-meta">${escapeHtml(o.date)} &bull; ${o.items.length} item(s)</div>
        </div>
        <div>
          <strong>${escapeHtml(o.totalDisplay)}</strong>
        </div>
      </div>`
      )
      .join('');
  }

  function openInfoModal(kind) {
    const map = {
      shipping: {
        title: 'Shipping Information',
        body: '<p>Orders over $100 qualify for free standard shipping. Orders under $100 ship for a flat $9.99 rate.</p>'
      },
      returns: {
        title: 'Returns & Warranty',
        body: '<p>All NovaCart electronics include a 30-day no-questions-asked return policy and a 1-year limited hardware warranty.</p>'
      },
      contact: {
        title: 'Contact Support',
        body: '<p>Need help with an order? Reach our support team at <code>support@novacart.com</code>.</p>'
      }
    };
    const info = map[kind] || map.shipping;
    el.infoModalTitle.textContent = info.title;
    el.infoModalBody.innerHTML = info.body;
    el.infoModalBackdrop.hidden = false;
  }

  // ================= Event Listeners =================
  el.diffBtns.forEach((btn) => {
    btn.addEventListener('click', () => setDifficulty(btn.dataset.level));
  });

  // Search (with Hard-level async race condition)
  function handleSearchInput(value) {
    state.searchQuery = value;
    state.page = 1;
    el.searchClearBtn.hidden = value.length === 0;

    if (isBugActive('hard-search-race')) {
      const reqId = ++state.searchRequestId;
      const snapshot = getFilteredProducts();
      // Shorter queries take longer, causing stale overwrite!
      const delay = value.trim().length <= 2 ? 650 : 120;
      setTimeout(() => {
        // Intentional bug: does NOT check if reqId === state.searchRequestId
        void reqId;
        renderProducts(snapshot);
      }, delay);
    } else {
      renderProducts();
    }
  }

  el.searchInput.addEventListener('input', (e) => {
    el.mobileSearchInput.value = e.target.value;
    handleSearchInput(e.target.value);
  });

  el.mobileSearchInput.addEventListener('input', (e) => {
    el.searchInput.value = e.target.value;
    handleSearchInput(e.target.value);
  });

  el.searchClearBtn.addEventListener('click', () => {
    el.searchInput.value = '';
    el.mobileSearchInput.value = '';
    handleSearchInput('');
  });

  // Category Pills
  el.categoryPills.addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-pill');
    if (!btn) return;
    document.querySelectorAll('.cat-pill').forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    state.category = btn.dataset.category;
    state.dealsOnly = false;
    state.page = 1;
    renderProducts();
  });

  // Price & Sort
  el.maxPriceRange.addEventListener('input', (e) => {
    state.maxPrice = Number(e.target.value);
    el.maxPriceLabel.textContent = `$${state.maxPrice}`;
    state.page = 1;
    renderProducts();
  });

  el.sortSelect.addEventListener('change', (e) => {
    state.sort = e.target.value;
    state.page = 1;
    renderProducts();
  });

  // Pagination
  el.prevPageBtn.addEventListener('click', () => {
    if (state.page > 1) {
      state.page -= 1;
      renderProducts();
    }
  });
  el.nextPageBtn.addEventListener('click', () => {
    state.page += 1;
    renderProducts();
  });

  // Product Grid Actions
  el.productGrid.addEventListener('click', (e) => {
    const target = e.target.closest('[data-action]');
    if (!target) return;
    const id = Number(target.dataset.id);
    if (target.dataset.action === 'add') {
      addToCart(id, 1);
    } else if (target.dataset.action === 'quickview') {
      openQuickView(id);
    }
  });

  // Quick View Controls
  el.pmVariants.addEventListener('click', (e) => {
    const pill = e.target.closest('.variant-pill');
    if (!pill || !state.activeProduct) return;
    state.selectedVariant = pill.dataset.variant;
    renderVariantPills(state.activeProduct);
  });

  el.pmQtyMinus.addEventListener('click', () => {
    const cur = parseInt(el.pmQtyInput.value, 10) || 1;
    if (cur > 1) el.pmQtyInput.value = String(cur - 1);
  });

  el.pmQtyPlus.addEventListener('click', () => {
    if (!state.activeProduct) return;
    const cur = parseInt(el.pmQtyInput.value, 10) || 1;
    if (cur < state.activeProduct.stock) {
      el.pmQtyInput.value = String(cur + 1);
    }
  });

  el.pmAddToCartBtn.addEventListener('click', handleQuickViewAdd);

  el.reviewForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!state.activeProduct) return;
    const author = el.reviewAuthor.value.trim();
    const text = el.reviewText.value.trim();
    if (!author || !text) return;
    state.activeProduct.reviews.push({ author, text });
    el.reviewAuthor.value = '';
    el.reviewText.value = '';
    renderReviews(state.activeProduct);
    renderProducts();
    showToast('Review posted!', 'success');
  });

  // Cart Drawer Open/Close & Actions
  function openCart() {
    el.cartBackdrop.hidden = false;
    el.cartDrawer.hidden = false;
  }
  function closeCart() {
    el.cartBackdrop.hidden = true;
    el.cartDrawer.hidden = true;
  }

  el.cartBtn.addEventListener('click', openCart);
  el.closeCartBtn.addEventListener('click', closeCart);
  el.cartBackdrop.addEventListener('click', closeCart);

  el.clearCartBtn.addEventListener('click', () => {
    state.cart = [];
    state.discountRate = 0;
    state.appliedPromo = '';
    el.promoMsg.textContent = '';
    // Medium Bug: Stale header badge after Clear Cart
    renderCart(isBugActive('med-stale-badge'));
  });

  el.cartItemsContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cart-action]');
    if (!btn) return;
    const idx = Number(btn.dataset.idx);
    const action = btn.dataset.cartAction;
    const item = state.cart[idx];
    if (!item) return;

    if (action === 'inc') {
      item.qty += 1;
    } else if (action === 'dec') {
      if (isBugActive('med-negative-qty')) {
        item.qty -= 1;
      } else if (item.qty > 1) {
        item.qty -= 1;
      } else {
        state.cart.splice(idx, 1);
      }
    } else if (action === 'remove') {
      state.cart.splice(idx, 1);
    }
    renderCart();
  });

  el.cartItemsContainer.addEventListener('change', (e) => {
    const input = e.target.closest('input[data-cart-action="input"]');
    if (!input) return;
    const idx = Number(input.dataset.idx);
    const val = parseInt(input.value, 10);
    if (Number.isNaN(val)) return;
    if (isBugActive('med-negative-qty')) {
      state.cart[idx].qty = val;
    } else {
      state.cart[idx].qty = Math.max(1, val);
    }
    renderCart();
  });

  el.applyPromoBtn.addEventListener('click', () => {
    const raw = el.promoInput.value.trim();
    const isValid = isBugActive('med-coupon-case')
      ? raw === 'SAVE20'
      : raw.toUpperCase() === 'SAVE20';

    if (isValid) {
      if (isBugActive('med-coupon-stack')) {
        state.discountRate += 0.2;
      } else {
        state.discountRate = 0.2;
      }
      state.appliedPromo = raw;
      el.promoMsg.className = 'promo-msg ok';
      el.promoMsg.textContent = `Applied ${Math.round(state.discountRate * 100)}% discount!`;
    } else {
      el.promoMsg.className = 'promo-msg err';
      el.promoMsg.textContent = 'Invalid promo code.';
    }
    renderCart();
  });

  // Checkout Flow
  el.checkoutBtn.addEventListener('click', () => {
    if (state.cart.length === 0) {
      showToast('Add an item to your cart first.', 'error');
      return;
    }
    closeCart();
    el.checkoutError.textContent = '';
    el.checkoutModalBackdrop.hidden = false;
  });

  function processOrderAsync(zip) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (isBugActive('hard-silent-fail') && zip.endsWith('00')) {
          reject(new Error('500 Internal Server Error: Payment gateway timeout'));
        } else {
          resolve({ id: 'NC-' + Math.floor(100000 + Math.random() * 900000) });
        }
      }, 320);
    });
  }

  el.checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('coName').value.trim();
    const email = document.getElementById('coEmail').value.trim();
    const address = document.getElementById('coAddress').value.trim();
    const city = document.getElementById('coCity').value.trim();
    const zip = document.getElementById('coZip').value.trim();
    const card = document.getElementById('coCard').value.trim();

    if (!isBugActive('easy-empty-checkout')) {
      if (!name || !email || !address || !city || !zip || !card) {
        el.checkoutError.textContent = 'Please complete all required shipping and payment fields.';
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        el.checkoutError.textContent = 'Please enter a valid email address.';
        return;
      }
    }

    el.checkoutError.textContent = '';

    // Hard Bug: Double-click creates duplicate orders
    if (!isBugActive('hard-double-submit')) {
      el.placeOrderBtn.disabled = true;
      el.placeOrderBtn.textContent = 'Processing...';
    }

    const totalDisplay = el.checkoutTotalDisplay.textContent;
    const itemsSnapshot = [...state.cart];

    const promise = processOrderAsync(zip).then((res) => {
      state.orders.unshift({
        id: res.id,
        date: new Date().toLocaleString(),
        items: itemsSnapshot,
        totalDisplay
      });
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(state.orders));
      state.cart = [];
      state.discountRate = 0;
      renderCart();
      el.checkoutModalBackdrop.hidden = true;
      el.checkoutForm.reset();
      el.placeOrderBtn.disabled = false;
      el.placeOrderBtn.textContent = 'Place Order';
      showToast(`Order ${res.id} confirmed!`, 'success');
    });

    if (!isBugActive('hard-silent-fail')) {
      promise.catch((err) => {
        el.checkoutError.textContent = err.message;
        el.placeOrderBtn.disabled = false;
        el.placeOrderBtn.textContent = 'Place Order';
      });
    }
    // When hard-silent-fail is active, no .catch() is attached -> unhandled promise rejection + silent hang!
  });

  // Auth Modal
  el.authBtn.addEventListener('click', () => {
    if (state.user) {
      state.user = null;
      el.authBtnLabel.textContent = 'Sign In';
      showToast('Signed out', 'info');
      return;
    }
    el.authError.textContent = '';
    el.authModalBackdrop.hidden = false;
  });

  el.authForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = el.authEmail.value.trim();
    const pass = el.authPassword.value;
    if (email === 'learner@novacart.test' && pass === 'Test1234!') {
      state.user = { email };
      el.authBtnLabel.textContent = 'Account';
      el.authModalBackdrop.hidden = true;
      showToast('Signed in successfully', 'success');
    } else {
      el.authError.textContent = 'Invalid email or password.';
    }
  });

  // Newsletter
  el.newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = el.newsletterEmail.value.trim();
    if (!val) {
      el.newsletterFeedback.className = 'form-feedback error';
      el.newsletterFeedback.textContent = 'Please enter an email address.';
      return;
    }
    if (!isBugActive('easy-invalid-email') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      el.newsletterFeedback.className = 'form-feedback error';
      el.newsletterFeedback.textContent = 'Please enter a valid email (e.g. name@domain.com).';
      return;
    }
    el.newsletterFeedback.className = 'form-feedback success';
    el.newsletterFeedback.textContent = 'Subscribed! Check your inbox for drops.';
    el.newsletterEmail.value = '';
  });

  // Footer & Hero Navigation
  document.querySelectorAll('.footer-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      if (link.id === 'returnsLink' && isBugActive('easy-dead-link')) {
        // Easy Bug: Dead link does nothing
        return;
      }
      openInfoModal(link.dataset.info);
    });
  });

  el.heroCtaBtn.addEventListener('click', () => {
    state.dealsOnly = true;
    state.category = 'All';
    state.page = 1;
    document.querySelectorAll('.cat-pill').forEach((p) => p.classList.toggle('active', p.dataset.category === 'All'));
    renderProducts();
    el.catalogSection.scrollIntoView({ behavior: 'smooth' });
  });

  el.heroExploreBtn.addEventListener('click', () => {
    state.dealsOnly = false;
    state.category = 'All';
    state.page = 1;
    document.querySelectorAll('.cat-pill').forEach((p) => p.classList.toggle('active', p.dataset.category === 'All'));
    renderProducts();
    el.catalogSection.scrollIntoView({ behavior: 'smooth' });
  });

  el.editorialShopBtn.addEventListener('click', () => {
    state.category = 'Workspace';
    state.dealsOnly = false;
    state.page = 1;
    document.querySelectorAll('.cat-pill').forEach((p) => p.classList.toggle('active', p.dataset.category === 'Workspace'));
    renderProducts();
    el.catalogSection.scrollIntoView({ behavior: 'smooth' });
  });

  document.querySelectorAll('.footer-nav-cat').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const cat = link.dataset.cat;
      state.category = cat;
      state.dealsOnly = false;
      state.page = 1;
      document.querySelectorAll('.cat-pill').forEach((p) => p.classList.toggle('active', p.dataset.category === cat));
      renderProducts();
      el.catalogSection.scrollIntoView({ behavior: 'smooth' });
    });
  });

  document.querySelectorAll('[data-nav]').forEach((nav) => {
    nav.addEventListener('click', (e) => {
      e.preventDefault();
      el.ordersSection.hidden = true;
      el.catalogSection.hidden = false;
      state.dealsOnly = nav.dataset.nav === 'deals';
      state.page = 1;
      el.mobileNavDrawer.hidden = true;
      renderProducts();
    });
  });

  function showOrdersView(e) {
    e.preventDefault();
    el.catalogSection.hidden = true;
    el.ordersSection.hidden = false;
    el.mobileNavDrawer.hidden = true;
    renderOrders();
  }
  el.ordersNavLink.addEventListener('click', showOrdersView);
  el.mobileOrdersLink.addEventListener('click', showOrdersView);
  el.backToStoreBtn.addEventListener('click', () => {
    el.ordersSection.hidden = true;
    el.catalogSection.hidden = false;
  });

  el.mobileMenuBtn.addEventListener('click', () => {
    el.mobileNavDrawer.hidden = !el.mobileNavDrawer.hidden;
  });

  // Modal Close Handlers
  el.closeProductModal.addEventListener('click', closeAllModals);
  el.closeCheckoutModal.addEventListener('click', closeAllModals);
  el.closeAuthModal.addEventListener('click', closeAllModals);
  el.closeInfoModal.addEventListener('click', closeAllModals);

  [el.productModalBackdrop, el.checkoutModalBackdrop, el.authModalBackdrop, el.infoModalBackdrop].forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      // Hard Bug: Escape fails to close modals
      if (isBugActive('hard-a11y-trap')) return;
      closeAllModals();
      closeCart();
    }
  });

  // Initialize App (also support ?q= reflected search XSS)
  const urlQ = new URLSearchParams(window.location.search).get('q');
  if (urlQ) {
    state.searchQuery = urlQ;
    el.searchInput.value = urlQ;
  }
  applyLevelBugsToDOM();
})();
