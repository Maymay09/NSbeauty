/* =====================================================
   NS BEAUTY — SCRIPT
   Sections:
   1. Product Data
   2. Helpers (currency, rating, storage)
   3. State (cart, wishlist)
   4. Rendering (collections, product grid, spotlight, reviews, instagram)
   5. Filtering & Search
   6. Product Modal
   7. Cart Slide-out
   8. Wishlist Slide-out
   9. Navigation (sticky, mobile menu, search overlay)
   10. Forms (newsletter, contact)
   11. Scroll Animations & Ripple
   12. Init
   ===================================================== */

(function () {
  "use strict";

  /* ---------- 1. PRODUCT DATA ---------- */
  // In a future backend, this array would come from an API/admin panel.
  const PRODUCTS = [
    {
      id: "nova-crystal-glossy-glow",
      name: "Nova Crystal Glossy Glow",
      category: "lip-gloss",
      price: 12500,
      rating: 4.9,
      reviews: 128,
      inStock: true,
      isNew: true,
      isBestSeller: true,
      featured: true,
      visual: "tube--rosegold",
      description: "A weightless, mirror-shine gloss infused with vitamin E and crystal shimmer pigment. Non-sticky and deeply hydrating, built to hold its glass-like finish all day."
    },
    {
      id: "velvet-rose-matte-lipstick",
      name: "Velvet Rose Matte Lipstick",
      category: "lipstick",
      price: 9500,
      rating: 4.7,
      reviews: 84,
      inStock: true,
      isNew: false,
      isBestSeller: true,
      visual: "tube--wine",
      description: "A silky matte lipstick with full-coverage pigment in a romantic rose shade. Comfortable wear with zero cracking, all day."
    },
    {
      id: "honey-nectar-lip-oil",
      name: "Honey Nectar Lip Oil",
      category: "lip-oil",
      price: 8000,
      rating: 4.8,
      reviews: 61,
      inStock: true,
      isNew: true,
      isBestSeller: false,
      visual: "tube--gold",
      description: "A nourishing lip oil with honey extract and vitamin E, delivering a soft golden sheen and long-lasting hydration."
    },
    {
      id: "wine-kiss-lipstick",
      name: "Wine Kiss Lipstick",
      category: "lipstick",
      price: 9500,
      rating: 4.6,
      reviews: 47,
      inStock: false,
      isNew: false,
      isBestSeller: false,
      visual: "tube--crimson",
      description: "A rich, deep wine-toned lipstick with a satin finish — bold, elegant, unforgettable."
    },
    {
      id: "petal-shine-gloss",
      name: "Petal Shine Gloss",
      category: "lip-gloss",
      price: 11000,
      rating: 4.7,
      reviews: 39,
      inStock: true,
      isNew: true,
      isBestSeller: false,
      visual: "tube--blush",
      description: "A sheer blush-pink gloss with a soft floral scent and plumping complex for a fuller-looking pout."
    },
    {
      id: "rosewater-lip-balm",
      name: "Rosewater Hydrating Lip Balm",
      category: "beauty-essentials",
      price: 6000,
      rating: 4.9,
      reviews: 102,
      inStock: true,
      isNew: false,
      isBestSeller: true,
      visual: "tube--blush",
      description: "A soothing daily balm infused with rosewater and shea butter to repair and protect delicate lips."
    },
    {
      id: "champagne-shimmer-gloss",
      name: "Champagne Shimmer Gloss",
      category: "lip-gloss",
      price: 12000,
      rating: 4.5,
      reviews: 28,
      inStock: true,
      isNew: false,
      isBestSeller: false,
      visual: "tube--gold",
      description: "A celebratory gold-shimmer gloss with a fine glitter finish — perfect for evenings and special occasions."
    },
    {
      id: "nude-silk-lipstick",
      name: "Nude Silk Lipstick",
      category: "lipstick",
      price: 9500,
      rating: 4.6,
      reviews: 33,
      inStock: true,
      isNew: true,
      isBestSeller: false,
      visual: "tube--nude",
      description: "A universally flattering nude lipstick with a soft satin finish for everyday elegance."
    },
    {
      id: "bloom-lip-oil",
      name: "Bloom Lip Oil",
      category: "lip-oil",
      price: 8000,
      rating: 4.7,
      reviews: 22,
      inStock: true,
      isNew: false,
      isBestSeller: false,
      visual: "tube--rosegold",
      description: "A lightweight lip oil with a delicate floral tint that melts in for a natural glass-lip finish."
    },
    {
      id: "silk-setting-powder",
      name: "Silk Setting Powder",
      category: "beauty-essentials",
      price: 10000,
      rating: 4.5,
      reviews: 19,
      inStock: false,
      isNew: false,
      isBestSeller: false,
      visual: "tube--nude",
      description: "A featherweight translucent powder that blurs pores and locks makeup in place without caking."
    },
    {
      id: "crystal-highlighter-duo",
      name: "Crystal Highlighter Duo",
      category: "beauty-essentials",
      price: 13500,
      rating: 4.8,
      reviews: 41,
      inStock: true,
      isNew: true,
      isBestSeller: true,
      visual: "tube--rosegold",
      description: "A dual-tone cream highlighter duo for a lit-from-within glow on cheekbones and collarbones."
    }
  ];

  const CATEGORY_LABELS = {
    "lip-gloss": "Lip Gloss",
    "lipstick": "Lipstick",
    "lip-oil": "Lip Oil",
    "beauty-essentials": "Beauty Essentials"
  };

  const CATEGORY_ICONS = {
    "lip-gloss": "💋",
    "lipstick": "💄",
    "lip-oil": "✨",
    "beauty-essentials": "🌸"
  };

  const REVIEWS = [
    { name: "Amara O.", initials: "AO", rating: 5, text: "Nova Crystal Glossy Glow is unreal. Not sticky, smells amazing, and the shine lasts through lunch." },
    { name: "Chidinma E.", initials: "CE", rating: 5, text: "Finally a Nigerian brand that gets pigmentation right for deeper skin tones. Velvet Rose is my everyday shade now." },
    { name: "Fatima B.", initials: "FB", rating: 4, text: "The lip oil is so soothing on harmattan days. Wish it came in a bigger size, but the formula is worth it." },
    { name: "Ngozi A.", initials: "NA", rating: 5, text: "Packaging alone feels like a gift. The gloss doesn't feel cheap or thin like others I've tried." },
    { name: "Zainab K.", initials: "ZK", rating: 5, text: "Ordered on a Friday, had it in Lagos by Monday. Customer service on WhatsApp was so warm too." },
    { name: "Bisola T.", initials: "BT", rating: 4, text: "Wine Kiss is stunning for evenings out. Just needs a touch-up after meals, as most lipsticks do." }
  ];

  const INSTA_GRADIENTS = [
    "linear-gradient(135deg,#F7DDE2,#C88B9A)",
    "linear-gradient(135deg,#C88B9A,#5A2D3B)",
    "linear-gradient(135deg,#fff,#F7DDE2)",
    "linear-gradient(135deg,#5A2D3B,#C88B9A)",
    "linear-gradient(135deg,#F7DDE2,#fff)",
    "linear-gradient(135deg,#C88B9A,#F7DDE2)"
  ];

  /* ---------- 2. HELPERS ---------- */
  const formatNaira = (amount) => "₦" + amount.toLocaleString("en-NG");

  function renderStars(rating) {
    const full = Math.floor(rating);
    const half = rating - full >= 0.5;
    let out = "★".repeat(full);
    if (half) out += "½";
    return out;
  }

  function getProduct(id) {
    return PRODUCTS.find((p) => p.id === id);
  }

  function saveToStorage(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
      console.warn("Storage unavailable", e);
    }
  }

  function loadFromStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove("show"), 2400);
  }

  /* ---------- 3. STATE ---------- */
  let cart = loadFromStorage("nsbeauty_cart", []); // [{id, qty}]
  let wishlist = loadFromStorage("nsbeauty_wishlist", []); // [id, id, ...]
  let activeFilter = "all";
  let searchTerm = "";
  let currentModalProduct = null;
  let modalQty = 1;

  function persistCart() { saveToStorage("nsbeauty_cart", cart); }
  function persistWishlist() { saveToStorage("nsbeauty_wishlist", wishlist); }

  /* ---------- 4. RENDERING ---------- */

  function visualMarkup(visualClass, size) {
    const sizeClass = size ? " tube--" + size : "";
    return (
      '<div class="product-visual tube ' + visualClass + sizeClass + '">' +
      '<span class="cap"></span><span class="body"><span class="shine"></span></span>' +
      "</div>"
    );
  }

  function availabilityMarkup(inStock, tag) {
    const cls = inStock ? "available" : "out";
    const label = inStock ? "Available" : "Out of Stock";
    return '<span class="' + tag + " " + cls + '">' + label + "</span>";
  }

  function productCardMarkup(product) {
    const isWished = wishlist.includes(product.id);
    let badge = "";
    if (product.isNew) badge = '<span class="badge-tag">New</span>';
    else if (product.isBestSeller) badge = '<span class="badge-tag">Best Seller</span>';

    return (
      '<article class="product-card fade-in" data-id="' + product.id + '">' +
        '<div class="card-media">' +
          badge +
          '<button class="fav-btn' + (isWished ? " active" : "") + '" data-action="wishlist" data-id="' + product.id + '" aria-label="Add to wishlist">' +
            '<svg viewBox="0 0 24 24"><path d="M12 21s-6.7-4.35-9.3-8.2C1 10.2 1.4 6.9 3.9 5.1c2.2-1.6 4.9-1 6.4 1 .5.6.9 1.3 1.7 1.3.8 0 1.2-.7 1.7-1.3 1.5-2 4.2-2.6 6.4-1 2.5 1.8 2.9 5.1 1.2 7.7C18.7 16.65 12 21 12 21Z"/></svg>' +
          "</button>" +
          visualMarkup(product.visual) +
        "</div>" +
        '<div class="card-body">' +
          '<span class="card-cat">' + CATEGORY_LABELS[product.category] + "</span>" +
          '<h3 class="card-name">' + product.name + "</h3>" +
          '<div class="card-rating">' + renderStars(product.rating) + ' <span class="count">(' + product.reviews + ")</span></div>" +
          '<div class="card-price">' + formatNaira(product.price) + "</div>" +
          availabilityMarkup(product.inStock, "card-availability") +
          '<div class="card-actions">' +
            '<button class="btn btn-primary" data-action="add-cart" data-id="' + product.id + '"' + (product.inStock ? "" : " disabled") + ">Add to Cart</button>" +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function renderCollections() {
    const grid = document.getElementById("collectionGrid");
    grid.innerHTML = Object.keys(CATEGORY_LABELS)
      .map(
        (cat) =>
          '<div class="collection-card fade-in" data-filter-jump="' + cat + '">' +
            '<div class="col-icon">' + CATEGORY_ICONS[cat] + "</div>" +
            "<h3>" + CATEGORY_LABELS[cat] + "</h3>" +
            "<p>Shop the edit</p>" +
          "</div>"
      )
      .join("");

    grid.querySelectorAll("[data-filter-jump]").forEach((card) => {
      card.addEventListener("click", () => {
        document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
        setActiveFilter(card.dataset.filterJump);
      });
    });
  }

  function getFilteredProducts() {
    return PRODUCTS.filter((p) => {
      const matchesFilter = activeFilter === "all" || p.category === activeFilter;
      const matchesSearch =
        !searchTerm ||
        p.name.toLowerCase().includes(searchTerm) ||
        CATEGORY_LABELS[p.category].toLowerCase().includes(searchTerm);
      return matchesFilter && matchesSearch;
    });
  }

  function renderProductGrid() {
    const grid = document.getElementById("productGrid");
    const emptyState = document.getElementById("emptyState");
    const list = getFilteredProducts();

    grid.innerHTML = list.map(productCardMarkup).join("");
    emptyState.hidden = list.length !== 0;

    observeFadeIns();
    attachCardEvents(grid);
  }

  function renderNewArrivals() {
    const grid = document.getElementById("newArrivalsGrid");
    const list = PRODUCTS.filter((p) => p.isNew);
    grid.innerHTML = list.map(productCardMarkup).join("");
    observeFadeIns();
    attachCardEvents(grid);
  }

  function renderSpotlight() {
    const product = PRODUCTS.find((p) => p.featured);
    if (!product) return;
    document.getElementById("spotlightRating").innerHTML =
      renderStars(product.rating) + " (" + product.reviews + " reviews)";
    document.getElementById("spotlightPrice").textContent = formatNaira(product.price);

    document.getElementById("spotlightAddCart").onclick = () => {
      addToCart(product.id, 1);
    };
    document.getElementById("spotlightWishlist").onclick = () => {
      toggleWishlist(product.id);
    };
  }

  function renderReviews() {
    const grid = document.getElementById("reviewGrid");
    grid.innerHTML = REVIEWS.map(
      (r) =>
        '<div class="review-card fade-in">' +
          '<div class="review-stars">' + renderStars(r.rating) + "</div>" +
          '<p class="review-text">"' + r.text + '"</p>' +
          '<div class="review-author">' +
            '<div class="review-avatar">' + r.initials + "</div>" +
            "<div><strong>" + r.name + "</strong><span>Verified Buyer</span></div>" +
          "</div>" +
        "</div>"
    ).join("");
    observeFadeIns();
  }

  function renderInstagram() {
    const grid = document.getElementById("instaGrid");
    grid.innerHTML = INSTA_GRADIENTS.map(
      (gradient) =>
        '<div class="insta-item fade-in"><div class="insta-bg" style="width:100%;height:100%;background:' + gradient + '"></div></div>'
    ).join("");
    observeFadeIns();

    grid.querySelectorAll(".insta-item").forEach((item) => {
      item.addEventListener("click", () => window.open("https://instagram.com/nsbeauty", "_blank"));
    });
  }

  function attachCardEvents(container) {
    container.querySelectorAll(".product-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("[data-action]")) return; // let buttons handle themselves
        openProductModal(card.dataset.id);
      });
    });
    container.querySelectorAll('[data-action="add-cart"]').forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        addToCart(btn.dataset.id, 1);
      });
    });
    container.querySelectorAll('[data-action="wishlist"]').forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleWishlist(btn.dataset.id);
      });
    });
  }

  /* ---------- 5. FILTERING & SEARCH ---------- */
  function setActiveFilter(filter) {
    activeFilter = filter;
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.filter === filter);
    });
    renderProductGrid();
  }

  function initFilters() {
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => setActiveFilter(btn.dataset.filter));
    });
  }

  function initShopSearch() {
    const input = document.getElementById("shopSearchInput");
    input.addEventListener("input", () => {
      searchTerm = input.value.trim().toLowerCase();
      renderProductGrid();
    });
  }

  function initHeaderSearch() {
    const overlay = document.getElementById("searchOverlay");
    const input = document.getElementById("searchInput");
    const results = document.getElementById("searchResults");

    document.getElementById("searchToggle").addEventListener("click", () => {
      overlay.classList.add("open");
      setTimeout(() => input.focus(), 300);
    });
    document.getElementById("searchClose").addEventListener("click", () => overlay.classList.remove("open"));
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) overlay.classList.remove("open");
    });

    input.addEventListener("input", () => {
      const term = input.value.trim().toLowerCase();
      if (!term) {
        results.innerHTML = "";
        return;
      }
      const matches = PRODUCTS.filter((p) => p.name.toLowerCase().includes(term)).slice(0, 6);
      results.innerHTML = matches
        .map(
          (p) =>
            '<div class="search-result-item" data-id="' + p.id + '">' +
              '<div class="mini-visual"></div>' +
              "<div><strong>" + p.name + "</strong><span>" + formatNaira(p.price) + "</span></div>" +
            "</div>"
        )
        .join("") || '<p class="empty-state">No matches found.</p>';

      results.querySelectorAll(".search-result-item").forEach((item) => {
        item.addEventListener("click", () => {
          overlay.classList.remove("open");
          openProductModal(item.dataset.id);
        });
      });
    });
  }

  /* ---------- 6. PRODUCT MODAL ---------- */
  function openProductModal(id) {
    const product = getProduct(id);
    if (!product) return;
    currentModalProduct = product;
    modalQty = 1;

    document.getElementById("modalVisual").innerHTML = visualMarkup(product.visual, "xl");
    document.getElementById("modalCategory").textContent = CATEGORY_LABELS[product.category];
    document.getElementById("modalName").textContent = product.name;
    document.getElementById("modalRating").innerHTML = renderStars(product.rating) + " (" + product.reviews + " reviews)";
    document.getElementById("modalPrice").textContent = formatNaira(product.price);
    document.getElementById("modalDesc").textContent = product.description;

    const avail = document.getElementById("modalAvailability");
    avail.textContent = product.inStock ? "Available" : "Out of Stock";
    avail.className = "modal-availability " + (product.inStock ? "available" : "out");

    document.getElementById("modalQtyValue").textContent = modalQty;

    const addCartBtn = document.getElementById("modalAddCart");
    addCartBtn.disabled = !product.inStock;
    addCartBtn.textContent = product.inStock ? "Add to Cart" : "Out of Stock";

    updateModalWishlistBtn();

    document.getElementById("productModalOverlay").classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeProductModal() {
    document.getElementById("productModalOverlay").classList.remove("open");
    document.body.style.overflow = "";
  }

  function updateModalWishlistBtn() {
    const btn = document.getElementById("modalWishlist");
    if (!currentModalProduct) return;
    const wished = wishlist.includes(currentModalProduct.id);
    btn.textContent = wished ? "In Wishlist ♥" : "Add to Wishlist";
  }

  function initModal() {
    document.getElementById("modalClose").addEventListener("click", closeProductModal);
    document.getElementById("productModalOverlay").addEventListener("click", (e) => {
      if (e.target.id === "productModalOverlay") closeProductModal();
    });
    document.getElementById("modalQtyMinus").addEventListener("click", () => {
      modalQty = Math.max(1, modalQty - 1);
      document.getElementById("modalQtyValue").textContent = modalQty;
    });
    document.getElementById("modalQtyPlus").addEventListener("click", () => {
      modalQty += 1;
      document.getElementById("modalQtyValue").textContent = modalQty;
    });
    document.getElementById("modalAddCart").addEventListener("click", () => {
      if (!currentModalProduct || !currentModalProduct.inStock) return;
      addToCart(currentModalProduct.id, modalQty);
      closeProductModal();
    });
    document.getElementById("modalWishlist").addEventListener("click", () => {
      if (!currentModalProduct) return;
      toggleWishlist(currentModalProduct.id);
      updateModalWishlistBtn();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeProductModal();
    });
  }

  /* ---------- 7. CART SLIDE-OUT ---------- */
  function addToCart(id, qty) {
    const product = getProduct(id);
    if (!product || !product.inStock) {
      showToast("This product is currently out of stock.");
      return;
    }
    const existing = cart.find((item) => item.id === id);
    if (existing) existing.qty += qty;
    else cart.push({ id: id, qty: qty });
    persistCart();
    renderCart();
    updateCartCount();
    showToast(product.name + " added to your bag.");
  }

  function removeFromCart(id) {
    cart = cart.filter((item) => item.id !== id);
    persistCart();
    renderCart();
    updateCartCount();
  }

  function changeCartQty(id, delta) {
    const item = cart.find((i) => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      removeFromCart(id);
      return;
    }
    persistCart();
    renderCart();
    updateCartCount();
  }

  function clearCart() {
    cart = [];
    persistCart();
    renderCart();
    updateCartCount();
  }

  function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById("cartCount").textContent = count;
  }

  function renderCart() {
    const wrap = document.getElementById("cartItems");
    const emptyState = document.getElementById("cartEmptyState");

    if (cart.length === 0) {
      wrap.innerHTML = "";
      emptyState.hidden = false;
      document.getElementById("cartSubtotal").textContent = formatNaira(0);
      return;
    }
    emptyState.hidden = true;

    let subtotal = 0;
    wrap.innerHTML = cart
      .map((item) => {
        const product = getProduct(item.id);
        if (!product) return "";
        subtotal += product.price * item.qty;
        return (
          '<div class="cart-item" data-id="' + product.id + '">' +
            visualMarkup(product.visual, "sm").replace('class="product-visual tube', 'class="mini-visual product-visual tube') +
            '<div class="cart-item-info">' +
              "<strong>" + product.name + "</strong>" +
              '<span class="cat">' + CATEGORY_LABELS[product.category] + "</span>" +
              '<div class="cart-item-price">' + formatNaira(product.price) + "</div>" +
              '<div class="cart-item-qty">' +
                '<button data-action="dec">&minus;</button>' +
                '<span>' + item.qty + "</span>" +
                '<button data-action="inc">+</button>' +
              "</div>" +
            "</div>" +
            '<button class="cart-item-remove" data-action="remove">Remove</button>' +
          "</div>"
        );
      })
      .join("");

    document.getElementById("cartSubtotal").textContent = formatNaira(subtotal);

    wrap.querySelectorAll(".cart-item").forEach((row) => {
      const id = row.dataset.id;
      row.querySelector('[data-action="dec"]').addEventListener("click", () => changeCartQty(id, -1));
      row.querySelector('[data-action="inc"]').addEventListener("click", () => changeCartQty(id, 1));
      row.querySelector('[data-action="remove"]').addEventListener("click", () => removeFromCart(id));
    });
  }

  function openCart() {
    document.getElementById("cartPanel").classList.add("open");
    document.getElementById("cartBackdrop").classList.add("show");
  }
  function closeCart() {
    document.getElementById("cartPanel").classList.remove("open");
    document.getElementById("cartBackdrop").classList.remove("show");
  }

  function initCart() {
    document.getElementById("cartToggle").addEventListener("click", openCart);
    document.getElementById("cartClose").addEventListener("click", closeCart);
    document.getElementById("cartBackdrop").addEventListener("click", closeCart);
    document.getElementById("clearCartBtn").addEventListener("click", clearCart);
    document.getElementById("checkoutBtn").addEventListener("click", () => {
      if (cart.length === 0) {
        showToast("Your bag is empty.");
        return;
      }
      const lines = cart.map((item) => {
        const p = getProduct(item.id);
        return p ? p.name + " x" + item.qty : "";
      });
      const message = encodeURIComponent("Hi NS Beauty! I'd like to order:\n" + lines.join("\n"));
      window.open("https://wa.me/2348000000000?text=" + message, "_blank");
    });
  }

  /* ---------- 8. WISHLIST SLIDE-OUT ---------- */
  function toggleWishlist(id) {
    const product = getProduct(id);
    if (!product) return;
    const idx = wishlist.indexOf(id);
    if (idx > -1) {
      wishlist.splice(idx, 1);
      showToast(product.name + " removed from wishlist.");
    } else {
      wishlist.push(id);
      showToast(product.name + " added to wishlist.");
    }
    persistWishlist();
    updateWishlistCount();
    renderWishlist();
    renderProductGrid(); // refresh heart states
    renderNewArrivals();
  }

  function updateWishlistCount() {
    document.getElementById("wishlistCount").textContent = wishlist.length;
  }

  function renderWishlist() {
    const wrap = document.getElementById("wishlistItems");
    const emptyState = document.getElementById("wishlistEmptyState");

    if (wishlist.length === 0) {
      wrap.innerHTML = "";
      emptyState.hidden = false;
      return;
    }
    emptyState.hidden = true;

    wrap.innerHTML = wishlist
      .map((id) => {
        const product = getProduct(id);
        if (!product) return "";
        return (
          '<div class="cart-item" data-id="' + product.id + '">' +
            visualMarkup(product.visual, "sm").replace('class="product-visual tube', 'class="mini-visual product-visual tube') +
            '<div class="cart-item-info">' +
              "<strong>" + product.name + "</strong>" +
              '<span class="cat">' + CATEGORY_LABELS[product.category] + "</span>" +
              '<div class="cart-item-price">' + formatNaira(product.price) + "</div>" +
            "</div>" +
            '<button class="cart-item-remove" data-action="remove">Remove</button>' +
          "</div>"
        );
      })
      .join("");

    wrap.querySelectorAll(".cart-item").forEach((row) => {
      const id = row.dataset.id;
      row.querySelector('[data-action="remove"]').addEventListener("click", () => toggleWishlist(id));
    });
  }

  function openWishlist() {
    document.getElementById("wishlistPanel").classList.add("open");
    document.getElementById("wishlistBackdrop").classList.add("show");
  }
  function closeWishlist() {
    document.getElementById("wishlistPanel").classList.remove("open");
    document.getElementById("wishlistBackdrop").classList.remove("show");
  }

  function initWishlist() {
    document.getElementById("wishlistToggle").addEventListener("click", openWishlist);
    document.getElementById("wishlistClose").addEventListener("click", closeWishlist);
    document.getElementById("wishlistBackdrop").addEventListener("click", closeWishlist);
  }

  /* ---------- 9. NAVIGATION ---------- */
  function initStickyHeader() {
    const header = document.getElementById("siteHeader");
    window.addEventListener("scroll", () => {
      header.classList.toggle("scrolled", window.scrollY > 20);
    });
  }

  function initMobileNav() {
    const hamburger = document.getElementById("hamburgerBtn");
    const navLinks = document.getElementById("navLinks");
    const backdrop = document.getElementById("navBackdrop");

    navLinks.classList.add("open"); // enables mobile slide-in styles at small widths

    function toggleMenu(force) {
      const isOpen = typeof force === "boolean" ? force : !navLinks.classList.contains("show-menu");
      navLinks.classList.toggle("show-menu", isOpen);
      backdrop.classList.toggle("show", isOpen);
      hamburger.classList.toggle("open", isOpen);
      hamburger.setAttribute("aria-expanded", String(isOpen));
    }

    hamburger.addEventListener("click", () => toggleMenu());
    backdrop.addEventListener("click", () => toggleMenu(false));
    navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => toggleMenu(false)));
  }

  /* ---------- 10. FORMS ---------- */
  function initNewsletter() {
    const form = document.getElementById("newsletterForm");
    const msg = document.getElementById("newsletterMsg");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("newsletterEmail").value;
      msg.hidden = false;
      msg.textContent = "Thank you! " + email + " has been added to our VIP list.";
      form.reset();
    });
  }

  function initContactForm() {
    const form = document.getElementById("contactForm");
    const msg = document.getElementById("contactMsg");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      msg.hidden = false;
      msg.textContent = "Message sent! We'll get back to you within 24 hours.";
      form.reset();
    });
  }

  /* ---------- 11. SCROLL ANIMATIONS & RIPPLE ---------- */
  let fadeObserver;
  function observeFadeIns() {
    if (!fadeObserver) {
      fadeObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              fadeObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 }
      );
    }
    document.querySelectorAll(".fade-in:not(.is-visible)").forEach((el) => fadeObserver.observe(el));
  }

  function initRipple() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".ripple");
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const circle = document.createElement("span");
      const size = Math.max(rect.width, rect.height);
      circle.className = "ripple-circle";
      circle.style.width = circle.style.height = size + "px";
      circle.style.left = e.clientX - rect.left - size / 2 + "px";
      circle.style.top = e.clientY - rect.top - size / 2 + "px";
      btn.appendChild(circle);
      setTimeout(() => circle.remove(), 650);
    });
  }

  /* ---------- 12. INIT ---------- */
  function init() {
    document.getElementById("footerYear").textContent = new Date().getFullYear();

    renderCollections();
    renderProductGrid();
    renderNewArrivals();
    renderSpotlight();
    renderReviews();
    renderInstagram();

    initFilters();
    initShopSearch();
    initHeaderSearch();
    initModal();
    initCart();
    initWishlist();
    initStickyHeader();
    initMobileNav();
    initNewsletter();
    initContactForm();
    initRipple();

    updateCartCount();
    updateWishlistCount();
    renderCart();
    renderWishlist();

    observeFadeIns();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
