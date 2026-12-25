/**
 * ============================================================
 *  XYZ STUDIO — CART, WISHLIST, PRICING & WHATSAPP/ETSY HELPERS
 * ============================================================
 */

window.XYZStore = (function () {
  const CART_KEY = "xyzstudio_cart_v1";
  const WISHLIST_KEY = "xyzstudio_wishlist_v1";
  const PROMO_KEY = "xyzstudio_promo_v1";

  function getConfig() {
    return window.STORE_CONFIG;
  }

  function formatPrice(amount) {
    const sym = getConfig().currencySymbol || "$";
    const num = Number(amount || 0);
    return sym + (Number.isInteger(num) ? num.toFixed(0) : num.toFixed(2));
  }

  function getProducts() {
    return window.PRODUCTS || [];
  }

  function getProductById(id) {
    return getProducts().find((p) => p.id === id);
  }

  function getCart() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    window.dispatchEvent(new CustomEvent("xyz:cart-updated", { detail: cart }));
  }

  function addToCart(productId, size, qty = 1) {
    const product = getProductById(productId);
    if (!product) return;
    const chosenSize = size || product.sizes[0] || "Free Size";
    const cart = getCart();
    const existing = cart.find((item) => item.id === productId && item.size === chosenSize);
    if (existing) {
      existing.qty += Number(qty);
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        size: chosenSize,
        qty: Number(qty),
        image: product.image,
        etsyUrl: product.etsyUrl,
        categoryLabel: product.categoryLabel
      });
    }
    saveCart(cart);
    showToast(`Added to Bag — ${product.name} (${chosenSize})`);
  }

  function updateQty(productId, size, qty) {
    let cart = getCart();
    if (qty <= 0) {
      cart = cart.filter((item) => !(item.id === productId && item.size === size));
    } else {
      cart = cart.map((item) =>
        item.id === productId && item.size === size ? { ...item, qty: Number(qty) } : item
      );
    }
    saveCart(cart);
  }

  function removeItem(productId, size) {
    const cart = getCart().filter((item) => !(item.id === productId && item.size === size));
    saveCart(cart);
  }

  function clearCart() {
    saveCart([]);
  }

  function getCartCount() {
    return getCart().reduce((sum, item) => sum + item.qty, 0);
  }

  function getPromoCode() {
    return localStorage.getItem(PROMO_KEY) || "";
  }

  function applyPromoCode(code) {
    const clean = (code || "").trim().toUpperCase();
    const valid = getConfig().firstOrderDiscountCode.toUpperCase();
    if (clean === valid) {
      localStorage.setItem(PROMO_KEY, clean);
      window.dispatchEvent(new CustomEvent("xyz:cart-updated"));
      return { ok: true, message: `Code ${clean} applied (${getConfig().firstOrderDiscountPercent}% off)!` };
    }
    if (!clean) {
      localStorage.removeItem(PROMO_KEY);
      window.dispatchEvent(new CustomEvent("xyz:cart-updated"));
      return { ok: true, message: "Promo code removed." };
    }
    return { ok: false, message: `Invalid code. Try ${valid} for ${getConfig().firstOrderDiscountPercent}% off.` };
  }

  function getTotals() {
    const cfg = getConfig();
    const cart = getCart();
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const promo = getPromoCode();
    const discount =
      promo && promo === cfg.firstOrderDiscountCode.toUpperCase()
        ? Math.round(subtotal * (cfg.firstOrderDiscountPercent / 100) * 100) / 100
        : 0;
    const afterDiscount = Math.max(0, subtotal - discount);
    const shipping =
      cart.length === 0 ? 0 : afterDiscount >= cfg.freeShippingThreshold ? 0 : cfg.flatShippingUsd;
    const total = afterDiscount + shipping;
    const remainingForFreeShipping = Math.max(0, cfg.freeShippingThreshold - afterDiscount);

    return {
      subtotal,
      discount,
      promo,
      shipping,
      total,
      remainingForFreeShipping,
      freeShippingThreshold: cfg.freeShippingThreshold
    };
  }

  // Wishlist
  function getWishlist() {
    try {
      return JSON.parse(localStorage.getItem(WISHLIST_KEY)) || [];
    } catch {
      return [];
    }
  }

  function toggleWishlist(productId) {
    const list = getWishlist();
    const idx = list.indexOf(productId);
    let added = false;
    if (idx >= 0) {
      list.splice(idx, 1);
    } else {
      list.push(productId);
      added = true;
    }
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
    window.dispatchEvent(new CustomEvent("xyz:wishlist-updated", { detail: list }));
    showToast(added ? "Saved to Wishlist" : "Removed from Wishlist");
    return added;
  }

  function isWishlisted(productId) {
    return getWishlist().includes(productId);
  }

  // WhatsApp Builders
  function buildWhatsAppUrl(message) {
    const num = (getConfig().whatsappNumber || "").replace(/[^\d]/g, "");
    return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
  }

  function buildProductWhatsAppMessage(product, size, qty = 1) {
    return [
      `Hello XYZ Studio! I would like to order:`,
      ``,
      `• ${product.name}`,
      `• Size: ${size}`,
      `• Qty: ${qty}`,
      `• Price: ${formatPrice(product.price * qty)} USD`,
      ``,
      `Please confirm availability and share payment details (PayPal/Card link or UPI/COD). Thank you!`
    ].join("\n");
  }

  function buildCartWhatsAppMessage(customer = {}) {
    const cart = getCart();
    const totals = getTotals();
    const lines = [
      `Hello XYZ Studio! I would like to place an order:`,
      ``
    ];
    cart.forEach((item, i) => {
      lines.push(
        `${i + 1}. ${item.name} — Size: ${item.size} × ${item.qty} (${formatPrice(item.price * item.qty)})`
      );
    });
    lines.push(``);
    lines.push(`Subtotal: ${formatPrice(totals.subtotal)} USD`);
    if (totals.discount > 0) {
      lines.push(`Discount (${totals.promo}): -${formatPrice(totals.discount)} USD`);
    }
    lines.push(`Shipping: ${totals.shipping === 0 ? "FREE" : formatPrice(totals.shipping) + " USD"}`);
    lines.push(`Estimated Total: ${formatPrice(totals.total)} USD`);

    if (customer.name || customer.phone || customer.address || customer.payment) {
      lines.push(``);
      lines.push(`--- Shipping & Payment Details ---`);
      if (customer.name) lines.push(`Name: ${customer.name}`);
      if (customer.phone) lines.push(`Phone / WhatsApp: ${customer.phone}`);
      if (customer.email) lines.push(`Email: ${customer.email}`);
      if (customer.country) lines.push(`Country: ${customer.country}`);
      if (customer.address) lines.push(`Address: ${customer.address}`);
      if (customer.payment) lines.push(`Preferred Payment: ${customer.payment}`);
      if (customer.notes) lines.push(`Notes: ${customer.notes}`);
    }
    lines.push(``);
    lines.push(`Please confirm my order and send the next step for payment. Thank you!`);
    return lines.join("\n");
  }

  function renderProductCard(product) {
    const liked = isWishlisted(product.id);
    const badgeClass =
      product.badge && (product.badge.includes("Royal") || product.badge.includes("Festive"))
        ? "product-badge royal"
        : "product-badge";

    return `
      <article class="product-card" data-product-id="${product.id}">
        <div class="product-media">
          <a href="product.html?id=${encodeURIComponent(product.id)}" aria-label="${product.name}">
            <img src="${product.image}" alt="${product.name}" loading="lazy" />
          </a>
          ${product.badge ? `<span class="${badgeClass}">${product.badge}</span>` : ""}
          <button type="button" class="wishlist-btn ${liked ? "active" : ""}" data-wishlist="${product.id}" aria-label="Save to wishlist">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
          <div class="product-quick-actions">
            <button type="button" class="quick-add-btn" data-quick-add="${product.id}">
              + Quick Add (${product.sizes[0] === "Free Size" ? "Free Size" : "Size " + (product.sizes.includes("M") ? "M" : product.sizes[0])})
            </button>
          </div>
        </div>
        <div class="product-info">
          <span class="product-cat">${product.categoryLabel} • ${product.fabric}</span>
          <a class="product-title" href="product.html?id=${encodeURIComponent(product.id)}">${product.name}</a>
          <div class="product-price-row">
            <span class="price-current">${formatPrice(product.price)}</span>
            ${product.compareAtPrice ? `<span class="price-compare">${formatPrice(product.compareAtPrice)}</span>` : ""}
          </div>
          <div class="product-stars">
            <span class="stars">★★★★★</span>
            <span>${product.rating.toFixed(1)} (${product.reviewCount})</span>
          </div>
        </div>
      </article>
    `;
  }

  // Toast notification
  let toastTimer;
  function showToast(msg) {
    let el = document.getElementById("xyz-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "xyz-toast";
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  return {
    getConfig,
    formatPrice,
    getProducts,
    getProductById,
    getCart,
    addToCart,
    updateQty,
    removeItem,
    clearCart,
    getCartCount,
    getPromoCode,
    applyPromoCode,
    getTotals,
    getWishlist,
    toggleWishlist,
    isWishlisted,
    buildWhatsAppUrl,
    buildProductWhatsAppMessage,
    buildCartWhatsAppMessage,
    renderProductCard,
    showToast
  };
})();
