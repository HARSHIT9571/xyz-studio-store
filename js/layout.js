/**
 * ============================================================
 *  XYZ STUDIO — SHARED HEADER, FOOTER, BAG DRAWER & SIZE CHART
 * ============================================================
 */

(function () {
  const S = window.XYZStore;
  const CFG = S.getConfig();
  const page = document.body.dataset.page || "home";

  const WA_SVG = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .11 5.36.11 11.95c0 2.11.55 4.17 1.6 5.99L0 24l6.23-1.63a11.93 11.93 0 0 0 5.83 1.49h.01c6.59 0 11.95-5.36 11.95-11.95 0-3.19-1.24-6.19-3.5-8.43ZM12.06 21.84h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.21-3.7.97.99-3.6-.23-.37a9.88 9.88 0 0 1-1.52-5.3c0-5.46 4.44-9.9 9.91-9.9 2.65 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.89-9.94 9.89Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"/></svg>`;

  function active(key) {
    return page === key ? 'class="active"' : "";
  }

  function renderAnnouncement() {
    const bar = document.getElementById("announcement-slot");
    if (!bar) return;
    bar.innerHTML = `<div class="announcement-bar"><span id="announcement-text">${CFG.announcements[0]}</span></div>`;
    let idx = 0;
    setInterval(() => {
      const el = document.getElementById("announcement-text");
      if (!el) return;
      el.style.opacity = "0";
      setTimeout(() => {
        idx = (idx + 1) % CFG.announcements.length;
        el.textContent = CFG.announcements[idx];
        el.style.opacity = "1";
      }, 300);
    }, 4800);
  }

  function renderHeader() {
    const slot = document.getElementById("header-slot");
    if (!slot) return;
    slot.innerHTML = `
      <header class="site-header">
        <div class="container header-inner">
          <div class="header-left">
            <button type="button" class="icon-btn mobile-menu-btn" id="open-mobile-nav" aria-label="Open menu">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            </button>
            <ul class="nav-links">
              <li><a href="shop.html" ${active("shop")}>Shop All</a></li>
              <li><a href="shop.html?category=kurtis">Kurtis</a></li>
              <li><a href="shop.html?category=sarees">Sarees</a></li>
              <li><a href="shop.html?category=suits">Suits</a></li>
              <li><a href="shop.html?category=festive">Festive Edit</a></li>
            </ul>
          </div>

          <a href="index.html" class="brand-logo" aria-label="${CFG.brandName} Home">
            <span class="brand-logo-main">${CFG.brandName}</span>
            <span class="brand-logo-sub">Modern Heritage</span>
          </a>

          <div class="header-right">
            <div class="header-secondary-links">
              <a href="about.html" ${active("about")}>About</a>
              <a href="contact.html" ${active("contact")}>Contact</a>
            </div>
            <button type="button" class="icon-btn" id="toggle-search" aria-label="Search">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </button>
            <a href="shop.html?wishlist=1" class="icon-btn" aria-label="Wishlist">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              <span class="badge-count empty" id="header-wishlist-count">0</span>
            </a>
            <button type="button" class="icon-btn" id="open-bag-drawer" aria-label="Shopping bag">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
              <span class="badge-count empty" id="header-cart-count">0</span>
            </button>
          </div>
        </div>

        <div class="search-bar-panel" id="search-panel">
          <div class="container">
            <form class="search-form" action="shop.html" method="get">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input type="text" name="q" placeholder="Search kurtis, sarees, suits, lehengas, Chanderi, Banarasi..." aria-label="Search products" />
              <button type="submit" class="btn btn-primary btn-sm">Search</button>
            </form>
          </div>
        </div>
      </header>

      <div class="mobile-nav-overlay" id="mobile-nav-overlay"></div>
      <nav class="mobile-nav-drawer" id="mobile-nav-drawer" aria-label="Mobile menu">
        <div class="mobile-nav-head">
          <span class="font-serif" style="font-size:24px;letter-spacing:0.12em;text-transform:uppercase;">${CFG.brandName}</span>
          <button type="button" class="icon-btn" id="close-mobile-nav" aria-label="Close menu" style="font-size:24px;">×</button>
        </div>
        <ul class="mobile-nav-links">
          <li><a href="index.html">Home</a></li>
          <li><a href="shop.html">Shop All</a></li>
          <li><a href="shop.html?category=kurtis">Kurtis</a></li>
          <li><a href="shop.html?category=sarees">Sarees</a></li>
          <li><a href="shop.html?category=suits">Suits &amp; Sets</a></li>
          <li><a href="shop.html?category=festive">Festive Edit</a></li>
          <li><a href="about.html">About Us</a></li>
          <li><a href="contact.html">Contact &amp; FAQ</a></li>
          <li><a href="cart.html">My Bag</a></li>
        </ul>
        <div class="mobile-nav-foot">
          <a class="btn btn-whatsapp btn-block" href="${S.buildWhatsAppUrl("Hello XYZ Studio! I’d love help choosing an outfit.")}" target="_blank" rel="noopener">Order on WhatsApp</a>
          <a class="btn btn-etsy btn-block" href="${CFG.etsyShopUrl}" target="_blank" rel="noopener">Visit Etsy Shop</a>
        </div>
      </nav>
    `;
  }

  function renderFooter() {
    const slot = document.getElementById("footer-slot");
    if (!slot) return;
    slot.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <p class="footer-brand">${CFG.brandName}</p>
              <p class="footer-about">
                Contemporary Indian ethnic wear rooted in royal craftsmanship. Designed for effortless draping and shipped worldwide directly from Jaipur, India.
              </p>
              <div style="display:flex;gap:10px;flex-wrap:wrap;">
                <a href="${S.buildWhatsAppUrl("Hello XYZ Studio! I have a question about your collection.")}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">WhatsApp</a>
                <a href="${CFG.etsyShopUrl}" target="_blank" rel="noopener" class="btn btn-light-outline btn-sm">Etsy Shop</a>
              </div>
            </div>

            <div class="footer-col">
              <h4>Collections</h4>
              <ul class="footer-links">
                <li><a href="shop.html">Shop All Pieces</a></li>
                <li><a href="shop.html?category=kurtis">Kurtis</a></li>
                <li><a href="shop.html?category=sarees">Sarees</a></li>
                <li><a href="shop.html?category=suits">Suits &amp; Sets</a></li>
                <li><a href="shop.html?category=festive">Festive Edit</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Customer Care</h4>
              <ul class="footer-links">
                <li><a href="about.html">Our Story</a></li>
                <li><a href="#" data-open-size-chart>Size Chart</a></li>
                <li><a href="contact.html#shipping">Shipping &amp; Exchanges</a></li>
                <li><a href="contact.html#faq">FAQs</a></li>
                <li><a href="cart.html">View Bag</a></li>
                <li><a href="checkout.html">Checkout</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Concierge &amp; Contact</h4>
              <ul class="footer-links">
                <li><a href="${S.buildWhatsAppUrl("Hello XYZ Studio!")}" target="_blank" rel="noopener">WhatsApp: ${CFG.whatsappDisplay}</a></li>
                <li><a href="${CFG.phoneHref}">Phone: ${CFG.phoneDisplay}</a></li>
                <li><a href="mailto:${CFG.email}">${CFG.email}</a></li>
                <li style="color:#9A948C;">${CFG.hours}</li>
                <li style="color:#9A948C;">${CFG.location}</li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© 2026 ${CFG.brandName}. All rights reserved. Prices in USD ($).</span>
            <span>Order via WhatsApp (PayPal / Card / UPI / COD) or Etsy</span>
          </div>
        </div>
      </footer>
    `;
  }

  function renderBagDrawerAndModals() {
    const holder = document.createElement("div");
    holder.innerHTML = `
      <div class="drawer-overlay" id="bag-overlay"></div>
      <aside class="bag-drawer" id="bag-drawer" aria-label="Shopping Bag">
        <div class="drawer-head">
          <h3>Your Bag</h3>
          <button type="button" class="icon-btn" id="close-bag-drawer" aria-label="Close bag" style="font-size:24px;">×</button>
        </div>
        <div class="drawer-body" id="bag-drawer-body"></div>
        <div class="drawer-foot" id="bag-drawer-foot"></div>
      </aside>

      <div class="modal-overlay" id="size-chart-modal" aria-hidden="true">
        <div class="modal-card" role="dialog" aria-labelledby="size-chart-title">
          <button type="button" class="modal-close" id="close-size-chart" aria-label="Close size chart">×</button>
          <p class="eyebrow">Fit Guide</p>
          <h3 id="size-chart-title" class="font-serif" style="font-size:32px;font-weight:500;margin:0;">Size Chart</h3>
          <p style="font-size:13px;color:var(--muted);margin:6px 0 0;">Standard body measurements for Kurtis, Suits &amp; Lehenga Cholis. Sarees are free size (5.5m + 0.9m blouse fabric).</p>
          <div class="unit-toggle">
            <button type="button" class="active" data-unit="in">Inches</button>
            <button type="button" data-unit="cm">CM</button>
          </div>
          <div id="size-chart-table-wrap"></div>
          <p style="font-size:12px;color:var(--muted);margin-top:16px;">Between sizes or need custom blouse stitching? <a href="${S.buildWhatsAppUrl("Hi XYZ Studio! Can you help me pick my size?")}" target="_blank" rel="noopener" style="color:var(--whatsapp);text-decoration:underline;">Chat with our stylist on WhatsApp</a>.</p>
        </div>
      </div>

      <a href="${S.buildWhatsAppUrl("Hello XYZ Studio! I’d love help with sizing or placing an order.")}" target="_blank" rel="noopener" class="wa-float" aria-label="Order or chat on WhatsApp">
        ${WA_SVG}
        <span>WhatsApp</span>
      </a>
    `;
    document.body.appendChild(holder);
  }

  function renderSizeTable(unit = "in") {
    const wrap = document.getElementById("size-chart-table-wrap");
    if (!wrap) return;
    const rows = [
      ["XS", 32, 26, 35, 13.5],
      ["S", 34, 28, 37, 14],
      ["M", 36, 30, 39, 14.5],
      ["L", 38, 32, 41, 15],
      ["XL", 40, 34, 43, 15.5],
      ["XXL", 42, 36, 45, 16]
    ];
    const fmt = (v) => (unit === "cm" ? (v * 2.54).toFixed(1) : v);
    wrap.innerHTML = `
      <table class="size-table">
        <thead>
          <tr><th>Size</th><th>Bust (${unit})</th><th>Waist (${unit})</th><th>Hip (${unit})</th><th>Shoulder (${unit})</th></tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (r) =>
                `<tr><td><strong>${r[0]}</strong></td><td>${fmt(r[1])}</td><td>${fmt(r[2])}</td><td>${fmt(r[3])}</td><td>${fmt(r[4])}</td></tr>`
            )
            .join("")}
        </tbody>
      </table>
    `;
  }

  function updateHeaderCounts() {
    const cartCount = S.getCartCount();
    const cartEl = document.getElementById("header-cart-count");
    if (cartEl) {
      cartEl.textContent = cartCount;
      cartEl.classList.toggle("empty", cartCount === 0);
    }
    const wishCount = S.getWishlist().length;
    const wishEl = document.getElementById("header-wishlist-count");
    if (wishEl) {
      wishEl.textContent = wishCount;
      wishEl.classList.toggle("empty", wishCount === 0);
    }
  }

  function renderBagDrawer() {
    const body = document.getElementById("bag-drawer-body");
    const foot = document.getElementById("bag-drawer-foot");
    if (!body || !foot) return;

    const cart = S.getCart();
    const totals = S.getTotals();

    if (cart.length === 0) {
      body.innerHTML = `
        <div style="text-align:center;padding:56px 12px;">
          <p class="font-serif" style="font-size:26px;margin:0 0 8px;">Your bag is empty</p>
          <p style="font-size:13px;color:var(--muted);margin:0 0 22px;">Explore our handpicked kurtis, sarees, suits, and festive lehengas.</p>
          <a href="shop.html" class="btn btn-primary btn-sm">Shop Collection</a>
        </div>
      `;
      foot.innerHTML = "";
      return;
    }

    const pct = Math.min(100, Math.round((totals.subtotal / totals.freeShippingThreshold) * 100));
    body.innerHTML = `
      <div class="shipping-progress">
        ${
          totals.remainingForFreeShipping === 0
            ? `You’ve unlocked <strong>FREE worldwide shipping!</strong>`
            : `Add <strong>${S.formatPrice(totals.remainingForFreeShipping)}</strong> more for free worldwide shipping`
        }
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      </div>
      ${cart
        .map(
          (item) => `
        <div class="drawer-item">
          <img src="${item.image}" alt="${item.name}" />
          <div class="drawer-item-info">
            <a href="product.html?id=${encodeURIComponent(item.id)}" style="font-size:13px;font-weight:500;">${item.name}</a>
            <span style="font-size:11px;color:var(--muted);">Size: ${item.size}</span>
            <div class="drawer-item-bottom">
              <div class="drawer-qty">
                <button type="button" data-d-dec="${item.id}" data-d-size="${item.size}">−</button>
                <span>${item.qty}</span>
                <button type="button" data-d-inc="${item.id}" data-d-size="${item.size}">+</button>
              </div>
              <span style="font-size:13px;font-weight:500;">${S.formatPrice(item.price * item.qty)}</span>
            </div>
          </div>
          <button type="button" class="cart-remove-btn" data-d-rem="${item.id}" data-d-size="${item.size}" aria-label="Remove item">×</button>
        </div>
      `
        )
        .join("")}
    `;

    foot.innerHTML = `
      <div class="summary-row" style="padding:2px 0;">
        <span>Subtotal (USD)</span>
        <strong>${S.formatPrice(totals.subtotal)}</strong>
      </div>
      <a href="checkout.html" class="btn btn-primary btn-block">Proceed to Checkout</a>
      <a href="${S.buildWhatsAppUrl(S.buildCartWhatsAppMessage())}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-block">Order via WhatsApp</a>
      <a href="cart.html" class="link-underline" style="text-align:center;align-self:center;margin-top:4px;">View Full Bag</a>
    `;
  }

  function openBag() {
    renderBagDrawer();
    document.getElementById("bag-drawer").classList.add("open");
    document.getElementById("bag-overlay").classList.add("open");
  }

  function closeBag() {
    document.getElementById("bag-drawer").classList.remove("open");
    document.getElementById("bag-overlay").classList.remove("open");
  }

  function openSizeChart() {
    renderSizeTable("in");
    const modal = document.getElementById("size-chart-modal");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeSizeChart() {
    const modal = document.getElementById("size-chart-modal");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  function bindGlobalEvents() {
    document.addEventListener("click", (e) => {
      // Quick add on product cards
      const quickAdd = e.target.closest("[data-quick-add]");
      if (quickAdd) {
        const id = quickAdd.dataset.quickAdd;
        const p = S.getProductById(id);
        if (p) {
          const defaultSize = p.sizes.includes("M") ? "M" : p.sizes[0];
          S.addToCart(p.id, defaultSize, 1);
          openBag();
        }
        return;
      }

      // Wishlist toggle
      const wishBtn = e.target.closest("[data-wishlist]");
      if (wishBtn) {
        const added = S.toggleWishlist(wishBtn.dataset.wishlist);
        wishBtn.classList.toggle("active", added);
        return;
      }

      // Open / close bag drawer
      if (e.target.closest("#open-bag-drawer")) {
        openBag();
        return;
      }
      if (e.target.closest("#close-bag-drawer") || e.target.id === "bag-overlay") {
        closeBag();
        return;
      }

      // Bag drawer item controls
      const inc = e.target.closest("[data-d-inc]");
      if (inc) {
        const cur = S.getCart().find((i) => i.id === inc.dataset.dInc && i.size === inc.dataset.dSize);
        if (cur) S.updateQty(cur.id, cur.size, cur.qty + 1);
        return;
      }
      const dec = e.target.closest("[data-d-dec]");
      if (dec) {
        const cur = S.getCart().find((i) => i.id === dec.dataset.dDec && i.size === dec.dataset.dSize);
        if (cur) S.updateQty(cur.id, cur.size, cur.qty - 1);
        return;
      }
      const rem = e.target.closest("[data-d-rem]");
      if (rem) {
        S.removeItem(rem.dataset.dRem, rem.dataset.dSize);
        return;
      }

      // Search panel toggle
      if (e.target.closest("#toggle-search")) {
        const panel = document.getElementById("search-panel");
        panel.classList.toggle("open");
        if (panel.classList.contains("open")) {
          const input = panel.querySelector("input");
          if (input) input.focus();
        }
        return;
      }

      // Mobile menu
      if (e.target.closest("#open-mobile-nav")) {
        document.getElementById("mobile-nav-drawer").classList.add("open");
        document.getElementById("mobile-nav-overlay").classList.add("open");
        return;
      }
      if (e.target.closest("#close-mobile-nav") || e.target.id === "mobile-nav-overlay") {
        document.getElementById("mobile-nav-drawer").classList.remove("open");
        document.getElementById("mobile-nav-overlay").classList.remove("open");
        return;
      }

      // Size chart modal
      if (e.target.closest("[data-open-size-chart]")) {
        e.preventDefault();
        openSizeChart();
        return;
      }
      if (e.target.closest("#close-size-chart") || e.target.id === "size-chart-modal") {
        closeSizeChart();
        return;
      }
      const unitBtn = e.target.closest(".unit-toggle button");
      if (unitBtn) {
        document.querySelectorAll(".unit-toggle button").forEach((b) => b.classList.remove("active"));
        unitBtn.classList.add("active");
        renderSizeTable(unitBtn.dataset.unit);
        return;
      }

      // FAQ accordion
      const faqQ = e.target.closest(".faq-q");
      if (faqQ) {
        const item = faqQ.closest(".faq-item");
        const answer = item.querySelector(".faq-a");
        const isOpen = item.classList.contains("open");
        item.classList.toggle("open", !isOpen);
        answer.style.maxHeight = !isOpen ? answer.scrollHeight + "px" : "0px";
      }
    });

    window.addEventListener("xyz:cart-updated", () => {
      updateHeaderCounts();
      renderBagDrawer();
    });
    window.addEventListener("xyz:wishlist-updated", updateHeaderCounts);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeBag();
        closeSizeChart();
      }
    });
  }

  // Expose helper
  window.XYZUI = { openBag, openSizeChart };

  renderAnnouncement();
  renderHeader();
  renderFooter();
  renderBagDrawerAndModals();
  updateHeaderCounts();
  renderBagDrawer();
  bindGlobalEvents();
})();
