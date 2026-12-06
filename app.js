// Klumbaland Storefront State, Quick Configurator, Tula Delivery & Cart Logic

(function () {
  const DATA = window.KLUMBA_DATA;
  if (!DATA) return;

  const state = {
    category: 'all',
    only247: false,
    district: 'Все районы',
    cart: [],
    selectedUpsells: ['card', 'aquapack'],
    deliveryId: 'standard-day',
    orderSubmitted: false
  };

  const els = {
    categoryFilters: document.getElementById('categoryFilters'),
    catalogGrid: document.getElementById('catalogGrid'),
    only247Toggle: document.getElementById('only247Toggle'),
    districtFilters: document.getElementById('districtFilters'),
    branchesGrid: document.getElementById('branchesGrid'),
    reviewsGrid: document.getElementById('reviewsGrid'),
    headerCartBtn: document.getElementById('headerCartBtn'),
    dockCartBtn: document.getElementById('dockCartBtn'),
    headerCartCount: document.getElementById('headerCartCount'),
    dockCartCount: document.getElementById('dockCartCount'),
    heroQuickOrderBtn: document.getElementById('heroQuickOrderBtn'),
    heroExpressBtn: document.getElementById('heroExpressBtn'),
    dockExpressBtn: document.getElementById('dockExpressBtn'),
    sheetBackdrop: document.getElementById('sheetBackdrop'),
    productModal: document.getElementById('productModal'),
    productModalBody: document.getElementById('productModalBody'),
    modalTitle: document.getElementById('modalTitle'),
    closeProductModal: document.getElementById('closeProductModal'),
    cartDrawer: document.getElementById('cartDrawer'),
    cartBody: document.getElementById('cartBody'),
    cartFooter: document.getElementById('cartFooter'),
    closeCartDrawer: document.getElementById('closeCartDrawer'),
    toast: document.getElementById('toast')
  };

  const formatPrice = (num) => `${Math.round(num).toLocaleString('ru-RU')} ₽`;

  let toastTimer = null;
  function showToast(msg) {
    if (!els.toast) return;
    els.toast.textContent = msg;
    els.toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove('is-visible'), 2400);
  }

  const CAT_ICONS = {
    all: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"></rect><rect x="14" y="3" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect><rect x="14" y="14" width="7" height="7" rx="1.5"></rect></svg>',
    express: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>',
    roses: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22v-9"></path><path d="M12 13a5 5 0 0 0 5-5c0-2-1.5-4-5-6-3.5 2-5 4-5 6a5 5 0 0 0 5 5Z"></path></svg>',
    hydrangeas: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="9" r="3"></circle><circle cx="8" cy="13" r="3"></circle><circle cx="16" cy="13" r="3"></circle><path d="M12 16v6"></path></svg>',
    '101': '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path></svg>',
    sets: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="20 12 20 22 4 22 4 12"></polyline><rect x="2" y="7" width="20" height="5"></rect><path d="M12 22V7"></path></svg>'
  };

  function renderCategoryFilters() {
    els.categoryFilters.innerHTML = DATA.categories
      .map((cat) => {
        const active = state.category === cat.id ? 'is-active' : '';
        const tag = cat.badge ? `<span class="filter-pill__tag">${cat.badge}</span>` : '';
        const icon = CAT_ICONS[cat.id] || '';
        return `
          <button type="button" class="filter-pill icon-interactive ${active}" data-cat="${cat.id}" role="tab" aria-selected="${state.category === cat.id}">
            ${icon}<span>${cat.label}</span>${tag}
          </button>
        `;
      })
      .join('');
  }

  function getFilteredProducts() {
    return DATA.products.filter((p) => {
      if (state.only247 && !p.is247) return false;
      if (state.category === 'all') return true;
      if (state.category === 'express') return p.tags.includes('express');
      return p.category === state.category;
    });
  }

  function renderCatalog() {
    const items = getFilteredProducts();
    if (!items.length) {
      els.catalogGrid.innerHTML = `
        <div class="glass-panel crystal-frame" style="padding: 28px; grid-column: 1 / -1; text-align: center;">
          <p style="margin:0 0 12px; font-weight:700;">По выбранным условиям готовых букетов сейчас нет</p>
          <button type="button" class="btn btn-emerald" id="resetCatalogFilters">Показать всю коллекцию</button>
        </div>
      `;
      const resetBtn = document.getElementById('resetCatalogFilters');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          state.category = 'all';
          state.only247 = false;
          els.only247Toggle.checked = false;
          renderCategoryFilters();
          renderCatalog();
        });
      }
      return;
    }

    els.catalogGrid.innerHTML = items
      .map((item) => {
        const inCart = state.cart.find((c) => c.productId === item.id);
        const oldHtml = item.oldPrice ? `<span class="price-old tabular">${formatPrice(item.oldPrice)}</span>` : '';
        return `
          <article class="product-card glass-card-interactive crystal-frame" data-reveal>
            <div class="product-media" data-open-product="${item.id}">
              <img src="${item.image}" alt="${item.title}" loading="lazy">
              <div class="product-badges">
                <span class="badge-glass">${item.badge}</span>
                <span class="badge-glass ${item.is247 ? 'badge-glass--dark' : ''}">
                  ${item.is247 ? '24/7' : '★ ' + item.rating}
                </span>
              </div>
              <span class="media-zoom-pill" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.3-4.3"></path>
                  <path d="M11 8v6"></path>
                  <path d="M8 11h6"></path>
                </svg>
              </span>
              <div class="product-branch-bar">
                <span>${item.branch}</span>
                <span>${item.deliveryMinutes}</span>
              </div>
            </div>
            <div class="product-body">
              <h3 class="product-title">${item.title}</h3>
              <p class="product-sub">${item.subtitle}</p>
              <div class="product-footer">
                <div class="price-box">
                  ${oldHtml}
                  <span class="price-now tabular">${formatPrice(item.price)}</span>
                </div>
                <button type="button" class="add-btn icon-interactive ${inCart ? 'is-added' : ''}" data-quick-add="${item.id}">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px; margin-right:5px;" aria-hidden="true">
                    ${inCart ? '<polyline points="20 6 9 17 4 12"></polyline>' : '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path>'}
                  </svg>
                  <span>${inCart ? `В корзине (${inCart.qty})` : 'В корзину'}</span>
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    if (window.KLUMBA_MOTION) {
      window.KLUMBA_MOTION.refreshCards();
    }
  }

  function renderBranches() {
    const districts = ['Все районы', ...new Set(DATA.branches.map((b) => b.district))];
    els.districtFilters.innerHTML = districts
      .map((d) => `<button type="button" class="filter-pill ${state.district === d ? 'is-active' : ''}" data-district="${d}">${d}</button>`)
      .join('');

    const visible = state.district === 'Все районы'
      ? DATA.branches
      : DATA.branches.filter((b) => b.district === state.district);

    els.branchesGrid.innerHTML = visible
      .map((b) => `
        <div class="branch-item icon-interactive">
          <div class="branch-top">
            <span class="branch-district">${b.district}</span>
            <span class="branch-hours ${b.is247 ? 'is-247' : ''}">${b.hours}</span>
          </div>
          <div class="branch-address-row">
            <span class="branch-pin" aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
            </span>
            <div class="branch-address">${b.address}</div>
          </div>
          <div class="branch-note">${b.note}</div>
        </div>
      `)
      .join('');
  }

  function renderReviews() {
    els.reviewsGrid.innerHTML = DATA.reviews
      .map((r) => `
        <article class="review-card glass-panel crystal-frame" data-reveal>
          <div class="review-stars" aria-label="Оценка 5 из 5">★★★★★</div>
          <p class="review-quote">«${r.text}»</p>
          <div class="review-meta">
            <strong>${r.author} · ${r.branch}</strong>
            <span>${r.source}</span>
          </div>
        </article>
      `)
      .join('');
  }

  function updateCartBadges() {
    const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    els.headerCartCount.textContent = totalCount;
    els.dockCartCount.textContent = totalCount;
  }

  function addToCart(productId, sizeLabel, customPrice) {
    const product = DATA.products.find((p) => p.id === productId);
    if (!product) return;

    const chosenSize = sizeLabel || product.sizes[0].label;
    const unitPrice = customPrice || product.price;
    const key = `${productId}__${chosenSize}`;

    const existing = state.cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        key,
        productId: product.id,
        title: product.title,
        sizeLabel: chosenSize,
        price: unitPrice,
        image: product.image,
        branch: product.branch,
        qty: 1
      });
    }
    state.orderSubmitted = false;
    updateCartBadges();
    renderCatalog();
    showToast(`Добавлено: ${product.title}`);
  }

  function openBackdrop() {
    els.sheetBackdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeAllSheets() {
    els.sheetBackdrop.classList.remove('is-open');
    els.productModal.classList.remove('is-open');
    els.cartDrawer.classList.remove('is-open');
    els.productModal.setAttribute('aria-hidden', 'true');
    els.cartDrawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function openProductModal(productId) {
    const product = DATA.products.find((p) => p.id === productId);
    if (!product) return;

    let selectedSizeIndex = Math.min(1, product.sizes.length - 1);
    const getPriceForIndex = (idx) => Math.round((product.price * product.sizes[idx].multiplier) / 10) * 10;

    els.modalTitle.textContent = product.title;

    const renderModalContent = () => {
      const currentSize = product.sizes[selectedSizeIndex];
      const currentPrice = getPriceForIndex(selectedSizeIndex);

      els.productModalBody.innerHTML = `
        <div style="display:grid; gap:18px;">
          <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap:18px; align-items:start;">
            <div class="heirloom-frame__inner" style="aspect-ratio:4/5;">
              <img src="${product.image}" alt="${product.title}" style="width:100%; height:100%; object-fit:cover;">
            </div>
            <div style="display:flex; flex-direction:column; gap:14px;">
              <div style="display:flex; flex-wrap:wrap; gap:6px;">
                <span class="glass-pill">${product.deliveryMinutes}</span>
                <span class="glass-pill">${product.branch}</span>
              </div>
              <p style="margin:0; font-size:14px; color:var(--ink-secondary);">${product.subtitle}</p>
              <div>
                <div style="font-size:12px; font-weight:700; text-transform:uppercase; letter-spacing:0.06em; color:var(--ink-muted); margin-bottom:8px;">
                  Выберите формат букета
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:8px;" id="modalSizeButtons">
                  ${product.sizes
                    .map(
                      (s, idx) => `
                        <button type="button" class="filter-pill ${idx === selectedSizeIndex ? 'is-active' : ''}" data-size-idx="${idx}">
                          ${s.label}
                        </button>
                      `
                    )
                    .join('')}
                </div>
              </div>
              <div class="glass-panel" style="padding:12px 14px; border-radius:16px; font-size:13px;">
                <strong>В комплекте бесплатно:</strong> фото готового букета в мессенджер перед выездом курьера, аквапак для дороги и подкормка Chrysal.
              </div>
              <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; margin-top:6px; flex-wrap:wrap;">
                <div>
                  <div style="font-size:12px; color:var(--ink-muted);">Стоимость</div>
                  <div class="tabular" style="font-size:26px; font-weight:800; white-space:nowrap;">${formatPrice(currentPrice)}</div>
                </div>
                <button type="button" class="btn btn-primary" id="modalAddBtn" style="white-space:nowrap; flex-shrink:0;">Добавить в корзину</button>
              </div>
            </div>
          </div>
        </div>
      `;

      els.productModalBody.querySelectorAll('[data-size-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedSizeIndex = Number(btn.dataset.sizeIdx);
          renderModalContent();
        });
      });

      const addBtn = document.getElementById('modalAddBtn');
      if (addBtn) {
        addBtn.addEventListener('click', () => {
          addToCart(product.id, currentSize.label, currentPrice);
          closeAllSheets();
          openCartDrawer();
        });
      }
    };

    renderModalContent();
    closeAllSheets();
    openBackdrop();
    els.productModal.classList.add('is-open');
    els.productModal.setAttribute('aria-hidden', 'false');
  }

  function calculateTotals() {
    const itemsTotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const upsellTotal = state.selectedUpsells.reduce((sum, id) => {
      const u = DATA.upsells.find((x) => x.id === id);
      return sum + (u ? u.price : 0);
    }, 0);
    const subtotal = itemsTotal + upsellTotal;
    const delivery = DATA.deliveryOptions.find((d) => d.id === state.deliveryId) || DATA.deliveryOptions[0];
    const deliveryFee = subtotal === 0 ? 0 : subtotal < 2000 ? delivery.smallOrderPrice : delivery.price;
    return {
      itemsTotal,
      upsellTotal,
      subtotal,
      deliveryFee,
      grandTotal: subtotal + deliveryFee
    };
  }

  function renderCart() {
    if (state.orderSubmitted) {
      els.cartBody.innerHTML = `
        <div class="glass-panel crystal-frame" style="padding:26px; text-align:center;">
          <div style="font-size:36px; margin-bottom:10px;">💐</div>
          <h3 style="margin:0 0 8px; font-family:var(--font-display); font-size:28px;">Заявка принята!</h3>
          <p style="margin:0 0 18px; font-size:14px; color:var(--ink-secondary);">
            Флорист выбранного салона в Туле уже проверяет наличие и скоро пришлёт живое фото композиции в ваш мессенджер перед отправкой.
          </p>
          <a href="${DATA.brand.socials.telegram}" target="_blank" rel="noopener noreferrer" class="btn btn-emerald" style="width:100%;">
            Перейти в Telegram-бот Клумбалэнд
          </a>
        </div>
      `;
      els.cartFooter.innerHTML = `
        <button type="button" class="btn btn-glass" style="width:100%;" id="newOrderResetBtn">Вернуться в каталог</button>
      `;
      document.getElementById('newOrderResetBtn').addEventListener('click', () => {
        state.orderSubmitted = false;
        closeAllSheets();
      });
      return;
    }

    if (!state.cart.length) {
      els.cartBody.innerHTML = `
        <div style="padding:36px 12px; text-align:center;">
          <p style="margin:0 0 8px; font-family:var(--font-display); font-size:24px; font-weight:700;">Корзина пока пуста</p>
          <p style="margin:0 0 18px; font-size:14px; color:var(--ink-secondary);">Добавьте букет из витрины — мы доставим его по Туле от 20 минут с аквапаком и фото до выезда.</p>
          <button type="button" class="btn btn-primary" id="emptyCartToCatalog">Выбрать букет</button>
        </div>
      `;
      els.cartFooter.innerHTML = '';
      document.getElementById('emptyCartToCatalog').addEventListener('click', closeAllSheets);
      return;
    }

    const totals = calculateTotals();

    els.cartBody.innerHTML = `
      <div>
        ${state.cart
          .map(
            (item) => `
              <div class="cart-row">
                <img class="cart-thumb" src="${item.image}" alt="${item.title}">
                <div style="min-width:0;">
                  <div style="font-weight:700; font-size:14px; line-height:1.25;">${item.title}</div>
                  <div style="font-size:12px; color:var(--ink-secondary); margin:2px 0 4px;">${item.sizeLabel} · ${item.branch}</div>
                  <div class="tabular" style="font-weight:800; font-size:14px;">${formatPrice(item.price * item.qty)}</div>
                </div>
                <div class="qty-control">
                  <button type="button" class="qty-btn" data-qty="-1" data-key="${item.key}" aria-label="Уменьшить">−</button>
                  <span class="tabular" style="font-size:13px; font-weight:700; min-width:16px; text-align:center;">${item.qty}</span>
                  <button type="button" class="qty-btn" data-qty="1" data-key="${item.key}" aria-label="Увеличить">+</button>
                </div>
              </div>
            `
          )
          .join('')}
      </div>

      <div style="margin-top:18px;">
        <div style="font-size:12px; font-weight:700; text-transform:uppercase; letter-spacing:0.06em; color:var(--ink-muted); margin-bottom:8px;">
          Дополнить заказ
        </div>
        <div style="display:grid; gap:8px;">
          ${DATA.upsells
            .map((u) => {
              const checked = state.selectedUpsells.includes(u.id);
              return `
                <label class="glass-panel" style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:10px 12px; border-radius:14px; cursor:pointer; font-size:13px;">
                  <span style="display:flex; align-items:center; gap:8px;">
                    <input type="checkbox" data-upsell="${u.id}" ${checked ? 'checked' : ''} style="accent-color:var(--accent-peony); width:16px; height:16px;">
                    <span>${u.title}</span>
                  </span>
                  <strong class="tabular" style="color:${u.price === 0 ? '#177843' : 'var(--ink-primary)'};">${u.note}</strong>
                </label>
              `;
            })
            .join('')}
        </div>
      </div>

      <div style="margin-top:18px;">
        <div style="font-size:12px; font-weight:700; text-transform:uppercase; letter-spacing:0.06em; color:var(--ink-muted); margin-bottom:8px;">
          Способ получения в Туле
        </div>
        <div style="display:grid; gap:8px;">
          ${DATA.deliveryOptions
            .map((d) => {
              const active = state.deliveryId === d.id;
              const fee = totals.subtotal < 2000 ? d.smallOrderPrice : d.price;
              return `
                <label class="glass-panel" style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:10px 12px; border-radius:14px; cursor:pointer; border-color:${active ? 'var(--accent-peony)' : 'rgba(255,255,255,0.72)'};">
                  <span style="display:flex; align-items:flex-start; gap:8px;">
                    <input type="radio" name="deliveryOpt" value="${d.id}" ${active ? 'checked' : ''} style="accent-color:var(--accent-peony); margin-top:3px;">
                    <span>
                      <strong style="display:block; font-size:13px;">${d.title}</strong>
                      <span style="font-size:12px; color:var(--ink-secondary);">${d.desc}</span>
                    </span>
                  </span>
                  <strong class="tabular" style="font-size:13px; white-space:nowrap;">${fee === 0 ? '0 ₽' : formatPrice(fee)}</strong>
                </label>
              `;
            })
            .join('')}
        </div>
      </div>

      <form id="checkoutForm" style="margin-top:18px; display:grid; gap:10px;">
        <input class="field-input" type="tel" required placeholder="Ваш телефон для фото букета (+7 ...)" autocomplete="tel">
        <input class="field-input" type="text" placeholder="Адрес в Туле и время (или «уточнить у получателя»)">
      </form>
    `;

    els.cartFooter.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:baseline; margin-bottom:10px;">
        <span style="font-size:14px; color:var(--ink-secondary);">Итого с доставкой:</span>
        <strong class="tabular" style="font-size:22px;">${formatPrice(totals.grandTotal)}</strong>
      </div>
      <button type="submit" form="checkoutForm" class="btn btn-primary" style="width:100%;">
        Оформить заказ и получить фото
      </button>
    `;

    els.cartBody.querySelectorAll('[data-qty]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const delta = Number(btn.dataset.qty);
        const target = state.cart.find((c) => c.key === btn.dataset.key);
        if (!target) return;
        target.qty += delta;
        if (target.qty <= 0) {
          state.cart = state.cart.filter((c) => c.key !== btn.dataset.key);
        }
        updateCartBadges();
        renderCatalog();
        renderCart();
      });
    });

    els.cartBody.querySelectorAll('[data-upsell]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const id = cb.dataset.upsell;
        if (cb.checked && !state.selectedUpsells.includes(id)) {
          state.selectedUpsells.push(id);
        } else if (!cb.checked) {
          state.selectedUpsells = state.selectedUpsells.filter((x) => x !== id);
        }
        renderCart();
      });
    });

    els.cartBody.querySelectorAll('input[name="deliveryOpt"]').forEach((radio) => {
      radio.addEventListener('change', () => {
        state.deliveryId = radio.value;
        renderCart();
      });
    });

    const form = document.getElementById('checkoutForm');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        state.cart = [];
        state.orderSubmitted = true;
        updateCartBadges();
        renderCatalog();
        renderCart();
      });
    }
  }

  function openCartDrawer() {
    renderCart();
    closeAllSheets();
    openBackdrop();
    els.cartDrawer.classList.add('is-open');
    els.cartDrawer.setAttribute('aria-hidden', 'false');
  }

  function activateExpressFilter() {
    state.category = 'express';
    renderCategoryFilters();
    renderCatalog();
    const catSec = document.getElementById('catalog');
    if (catSec) catSec.scrollIntoView({ behavior: 'smooth' });
  }

  function bindEvents() {
    els.categoryFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      state.category = btn.dataset.cat;
      renderCategoryFilters();
      renderCatalog();
    });

    els.only247Toggle.addEventListener('change', () => {
      state.only247 = els.only247Toggle.checked;
      renderCatalog();
    });

    els.catalogGrid.addEventListener('click', (e) => {
      const addBtn = e.target.closest('[data-quick-add]');
      if (addBtn) {
        addToCart(addBtn.dataset.quickAdd);
        return;
      }
      const media = e.target.closest('[data-open-product]');
      if (media) {
        openProductModal(media.dataset.openProduct);
      }
    });

    els.districtFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-district]');
      if (!btn) return;
      state.district = btn.dataset.district;
      renderBranches();
    });

    els.headerCartBtn.addEventListener('click', openCartDrawer);
    els.dockCartBtn.addEventListener('click', openCartDrawer);
    els.closeCartDrawer.addEventListener('click', closeAllSheets);
    els.closeProductModal.addEventListener('click', closeAllSheets);
    els.sheetBackdrop.addEventListener('click', closeAllSheets);

    els.heroQuickOrderBtn.addEventListener('click', () => {
      addToCart('kenya-101-white', '101 роза · 40 см', 7590);
      openCartDrawer();
    });

    els.heroExpressBtn.addEventListener('click', activateExpressFilter);
    els.dockExpressBtn.addEventListener('click', activateExpressFilter);

    document.querySelectorAll('[data-scroll]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.querySelector(btn.dataset.scroll);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllSheets();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderCategoryFilters();
    renderCatalog();
    renderBranches();
    renderReviews();
    updateCartBadges();
    bindEvents();
    if (window.KLUMBA_MOTION) {
      window.KLUMBA_MOTION.refreshCards();
    }
  });
})();
