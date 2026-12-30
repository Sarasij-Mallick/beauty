/* Velvetique Beauty — Shop Filters, Sort, Wishlist & Cart (Simple) */
(function () {
  const CART_KEY = "velvetique_cart_v1";
  const WISH_KEY = "velvetique_wishlist_v1";
  const MAX_QTY = 20;

  // Product list — easy to add or edit products here
  const PRODUCTS = [
    { id: "facewash", name: "Face Wash", subtitle: "Oil Control Face Wash with Salicylic Acid", category: "skincare", categoryLabel: "Skincare", price: 29.99, rating: 4.8, reviews: 128, skinTypes: ["oily", "normal"], inStock: true, badge: "Best Seller", badgeType: "best", image: "images/facewash.jpg", option: "100 ml / 3.4 fl. oz.", url: "detail.html#facewash" },
    { id: "serum", name: "Serum", subtitle: "10% Niacinamide Face Serum", category: "skincare", categoryLabel: "Skincare", price: 29.99, rating: 4.9, reviews: 214, skinTypes: ["oily", "dry", "sensitive", "normal"], inStock: true, badge: "Best Seller", badgeType: "best", image: "images/serum.jpg", option: "30 ml / 1.0 fl. oz.", url: "detail.html#serum" },
    { id: "moisturizer", name: "Moisturizer", subtitle: "Hydra Intense Gel Moisturizer", category: "skincare", categoryLabel: "Skincare", price: 29.99, rating: 4.7, reviews: 96, skinTypes: ["dry", "sensitive", "normal"], inStock: true, badge: "Best Seller", badgeType: "best", image: "images/moisturizer.jpg", option: "50 ml / 1.7 fl. oz.", url: "detail.html#moisturizer" },
    { id: "lipstick", name: "Lipstick", subtitle: "Velvet Matte Lipstick", category: "makeup", categoryLabel: "Makeup", price: 29.99, rating: 4.6, reviews: 83, skinTypes: ["normal", "dry", "sensitive"], inStock: true, badge: "Best Seller", badgeType: "best", image: "images/lipstick.jpg", option: "Rose Velvet", url: "detail.html#lipstick" },
    { id: "glow-essentials", name: "Glow Skincare Kit", subtitle: "Daily Hydrating Ritual Duo", category: "skincare", categoryLabel: "Skincare", price: 44.00, rating: 4.8, reviews: 64, skinTypes: ["dry", "normal"], inStock: true, badge: "New", badgeType: "new", image: "images/skincare.jpg", option: "2-Piece Set", url: "detail.html#serum" },
    { id: "silk-makeup-edit", name: "Silk Finish Edit", subtitle: "Soft Radiance Makeup Collection", category: "makeup", categoryLabel: "Makeup", price: 38.50, rating: 4.5, reviews: 51, skinTypes: ["normal", "oily"], inStock: true, badge: "New", badgeType: "new", image: "images/makeup.jpg", option: "Warm Nude", url: "detail.html#lipstick" },
    { id: "botanical-hair-elixir", name: "Botanical Hair Oil", subtitle: "Nourishing Shine & Repair Treatment", category: "haircare", categoryLabel: "Haircare", price: 34.00, rating: 4.4, reviews: 47, skinTypes: ["dry", "normal"], inStock: true, badge: "", badgeType: "", image: "images/haircare.jpg", option: "100 ml", url: "detail.html#serum" },
    { id: "velvet-body-lotion", name: "Velvet Body Lotion", subtitle: "Shea Butter & Rose Milk Moisture", category: "bodycare", categoryLabel: "Bodycare", price: 24.00, rating: 4.3, reviews: 39, skinTypes: ["dry", "sensitive", "normal"], inStock: true, badge: "", badgeType: "", image: "images/bodycare.jpg", option: "200 ml", url: "detail.html#moisturizer" },
    { id: "sheer-sun-fluid", name: "Sheer Sun Fluid", subtitle: "Broad Spectrum SPF 50+ Invisible Veil", category: "suncare", categoryLabel: "Sun Care", price: 27.50, rating: 4.6, reviews: 72, skinTypes: ["oily", "sensitive", "normal"], inStock: false, badge: "Out of Stock", badgeType: "out", image: "images/suncare.jpg", option: "50 ml", url: "detail.html#moisturizer" },
    { id: "velvetique-gift-box", name: "Signature Gift Set", subtitle: "Curated Luxury Skincare & Lip Box", category: "giftsets", categoryLabel: "Gift Sets", price: 55.00, rating: 4.9, reviews: 58, skinTypes: ["dry", "oily", "sensitive", "normal"], inStock: true, badge: "Limited", badgeType: "new", image: "images/giftsetes.jpg", option: "4-Piece Box", url: "detail.html#facewash" }
  ];

  const CAT_NAMES = { all: "All Products", skincare: "Skincare", makeup: "Makeup", haircare: "Haircare", bodycare: "Bodycare", suncare: "Sun Care", giftsets: "Gift Sets" };
  const SKIN_NAMES = { oily: "Oily", dry: "Dry", sensitive: "Sensitive", normal: "Normal" };
  const state = { category: "all", badge: "", search: "", maxPrice: 60, skin: [], inStock: false, minRating: 0, sort: "featured" };

  // Small helper functions
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);
  const read = (key) => { try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; } };
  const save = (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} };
  const money = (n) => `$${Number(n || 0).toFixed(2)}`;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const getQty = (id) => parseInt(read(CART_KEY).find((i) => i.id === id)?.qty, 10) || 0;
  function setQty(p, qty) {
    const next = Math.min(MAX_QTY, Math.max(0, parseInt(qty, 10) || 0));
    const cart = read(CART_KEY).filter((i) => i.id !== p.id);
    if (next > 0) cart.push({ id: p.id, name: p.name, subtitle: p.subtitle, price: p.price, option: p.option, qty: next });
    save(CART_KEY, cart);
    return next;
  }

  function scrollToProducts() {
    const sec = $(".vb-shop-section");
    if (!sec) return;
    const top = Math.max(0, sec.getBoundingClientRect().top + scrollY - 134);
    if (scrollY > top + 40) scrollTo({ top, behavior: "smooth" });
  }

  // Filter & sort products
  function getItems() {
    const q = state.search.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (state.category !== "all" && p.category !== state.category) return false;
      if (state.badge && p.badgeType !== state.badge) return false;
      if (p.price > state.maxPrice) return false;
      if (state.inStock && !p.inStock) return false;
      if (state.minRating && p.rating < state.minRating) return false;
      if (state.skin.length && !state.skin.some((s) => p.skinTypes.includes(s))) return false;
      if (q && !`${p.name} ${p.subtitle} ${p.categoryLabel}`.toLowerCase().includes(q)) return false;
      return true;
    });

    const sorts = {
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
      "name-asc": (a, b) => a.name.localeCompare(b.name),
      "rating-desc": (a, b) => b.rating - a.rating
    };
    if (sorts[state.sort]) list.sort(sorts[state.sort]);
    return list;
  }

  // Build one product card HTML
  function cardHtml(p, wishList) {
    const saved = wishList.includes(p.id);
    const qty = getQty(p.id);
    const badgeCls = p.badgeType === "new" ? "is-new" : p.badgeType === "out" ? "is-out" : "";
    const actions = !p.inStock
      ? `<button type="button" class="vb-card-btn" disabled>OUT OF STOCK</button>`
      : `<button type="button" class="vb-card-btn" data-action="add" data-id="${p.id}" aria-label="Add ${esc(p.name)} to cart" title="Add to cart"${qty ? " hidden" : ""}><i class="fa-solid fa-cart-shopping"></i></button>
         <div class="vb-card-qty" data-qty-box="${p.id}"${qty ? "" : " hidden"}>
           <button type="button" data-action="dec" data-id="${p.id}">&minus;</button>
           <span data-qty-val="${p.id}">${qty}</span>
           <button type="button" data-action="inc" data-id="${p.id}"${qty >= MAX_QTY ? " disabled" : ""}>+</button>
         </div>
         <button type="button" class="vb-buy-btn" data-action="buy" data-id="${p.id}">BUY NOW</button>`;

    return `
      <article class="vb-shop-card" data-id="${p.id}">
        ${p.badge ? `<span class="vb-card-badge ${badgeCls}">${esc(p.badge)}</span>` : ""}
        <button type="button" class="vb-card-wish${saved ? " is-active" : ""}" data-action="wish" data-id="${p.id}" aria-pressed="${saved}" aria-label="Wishlist">
          <i class="${saved ? "fa-solid" : "fa-regular"} fa-heart"></i>
        </button>
        <a class="vb-card-link" href="${p.url}">
          <div class="vb-card-media"><img src="${p.image}" alt="${esc(p.name)}" loading="lazy" decoding="async" /></div>
          <div class="vb-card-body">
            <span class="vb-card-cat">${esc(p.categoryLabel)}</span>
            <h3 class="vb-card-title">${esc(p.name)}</h3>
            <p class="vb-card-desc">${esc(p.subtitle)}</p>
            <div class="vb-card-rating"><i class="fa-solid fa-star"></i><span>${p.rating.toFixed(1)} (${p.reviews})</span></div>
            <span class="vb-card-price">${money(p.price)}</span>
          </div>
        </a>
        <div class="vb-card-action">${actions}</div>
      </article>`;
  }

  // Keep sidebar inputs, pills & price bar in sync
  function syncUI() {
    const isAll = state.category === "all" && !state.badge && state.maxPrice >= 60 && !state.skin.length && !state.inStock && !state.minRating;
    $$(".vb-cat-pill").forEach((b) => {
      const k = b.dataset.pill, v = b.dataset.val || "";
      const active = k === "all" ? isAll : k === "category" ? state.category === v : k === "badge" ? state.badge === v
        : k === "price" ? state.maxPrice <= +v : k === "rating" ? state.minRating >= +v
        : k === "skin" ? state.skin.includes(v) : state.inStock;
      b.classList.toggle("is-active", active);
    });

    $$('input[name="categoryFilter"]').forEach((r) => (r.checked = r.value === state.category));
    $$('input[name="skinFilter"]').forEach((c) => (c.checked = state.skin.includes(c.value)));
    $$('input[name="ratingFilter"]').forEach((r) => (r.checked = +r.value === state.minRating));
    if ($("#shopSearch") && $("#shopSearch").value !== state.search) $("#shopSearch").value = state.search;
    if ($("#searchCategory")) $("#searchCategory").value = state.category;
    if ($("#shopSearchClear")) $("#shopSearchClear").hidden = !state.search.trim();
    if ($("#inStockOnly")) $("#inStockOnly").checked = state.inStock;
    if ($("#shopSort")) $("#shopSort").value = state.sort;
    if ($("#priceRange")) {
      $("#priceRange").value = state.maxPrice;
      $("#priceRange").style.setProperty("--range-pct", `${((state.maxPrice - 10) / 50) * 100}%`);
    }
    if ($("#priceValue")) $("#priceValue").textContent = `Up to $${state.maxPrice}`;
  }

  // Render active filter chips above product grid
  function renderChips() {
    const wrap = $("#activeFilters");
    const chips = [];
    if (state.category !== "all") chips.push(["category", "", `Category: ${CAT_NAMES[state.category]}`]);
    if (state.badge) chips.push(["badge", "", state.badge === "best" ? "Best Sellers" : "New Arrivals"]);
    if (state.search.trim()) chips.push(["search", "", `Search: "${state.search.trim()}"`]);
    if (state.maxPrice < 60) chips.push(["price", "", `Under $${state.maxPrice}`]);
    state.skin.forEach((s) => chips.push(["skin", s, `Skin: ${SKIN_NAMES[s]}`]));
    if (state.inStock) chips.push(["stock", "", "In Stock Only"]);
    if (state.minRating) chips.push(["rating", "", `${state.minRating}+ Stars`]);

    wrap.hidden = !chips.length;
    wrap.innerHTML = chips.length
      ? chips.map(([k, v, label]) => `<span class="vb-active-chip">${esc(label)}<button type="button" data-rm="${k}" data-val="${v}" aria-label="Remove"><i class="fa-solid fa-xmark"></i></button></span>`).join("") +
        `<button type="button" class="vb-clear-all-chip" id="clearAllChips">Clear All</button>`
      : "";
  }

  function render() {
    const grid = $("#shopGrid"), empty = $("#shopEmpty"), items = getItems();
    $("#resultCount").innerHTML = `Showing <strong>${items.length}</strong> of <strong>${PRODUCTS.length}</strong> products`;
    grid.hidden = !items.length;
    empty.hidden = !!items.length;
    if (items.length) grid.innerHTML = items.map((p) => cardHtml(p, read(WISH_KEY))).join("");
    syncUI();
    renderChips();
  }

  function resetAll() {
    Object.assign(state, { category: "all", badge: "", search: "", maxPrice: 60, skin: [], inStock: false, minRating: 0, sort: "featured" });
    render();
  }

  function syncCardCart(id) {
    const qty = getQty(id);
    const addBtn = $(`.vb-card-btn[data-action="add"][data-id="${id}"]`);
    const qtyBox = $(`[data-qty-box="${id}"]`);
    if (addBtn) addBtn.hidden = qty >= 1;
    if (qtyBox) qtyBox.hidden = qty < 1;
    if ($(`[data-qty-val="${id}"]`)) $(`[data-qty-val="${id}"]`).textContent = qty;
    if ($(`[data-action="inc"][data-id="${id}"]`)) $(`[data-action="inc"][data-id="${id}"]`).disabled = qty >= MAX_QTY;
  }

  function init() {
    if (!$("#shopGrid")) return;

    // Read URL query (?category=skincare&q=serum)
    const params = new URLSearchParams(location.search);
    const cat = params.get("category")?.toLowerCase();
    if (cat && CAT_NAMES[cat]) state.category = cat;
    if (params.get("q")) state.search = params.get("q");

    // Category counts & initial render
    $$("[data-count-for]").forEach((el) => {
      const c = el.dataset.countFor;
      el.textContent = c === "all" ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === c).length;
    });
    render();

    // Auto-scrolling category bar (no duplicates)
    const marquee = $("#catMarquee"), track = $("#catTrack");
    const updateShift = () => track && marquee && track.style.setProperty("--cat-shift-end", `${marquee.clientWidth - track.scrollWidth}px`);
    updateShift();
    addEventListener("resize", updateShift, { passive: true });
    track?.addEventListener("click", (e) => {
      const b = e.target.closest(".vb-cat-pill");
      if (!b) return;
      const k = b.dataset.pill, v = b.dataset.val || "";
      if (k === "all") resetAll();
      else if (k === "category") { state.category = state.category === v ? "all" : v; state.badge = ""; render(); }
      else if (k === "badge") { state.badge = state.badge === v ? "" : v; state.category = "all"; render(); }
      else if (k === "price") { state.maxPrice = state.maxPrice === +v ? 60 : +v; render(); }
      else if (k === "rating") { state.minRating = state.minRating === +v ? 0 : +v; render(); }
      else if (k === "skin") { state.skin = state.skin.includes(v) ? state.skin.filter((x) => x !== v) : [...state.skin, v]; render(); }
      else if (k === "stock") { state.inStock = !state.inStock; render(); }
      scrollToProducts();
    });

    // Sidebar filter listeners
    $$('input[name="categoryFilter"]').forEach((r) => r.addEventListener("change", () => { state.category = r.value; render(); }));
    $$('input[name="skinFilter"]').forEach((c) => c.addEventListener("change", () => {
      state.skin = [...$$('input[name="skinFilter"]:checked')].map((el) => el.value);
      render();
    }));
    $$('input[name="ratingFilter"]').forEach((r) => r.addEventListener("change", () => { state.minRating = +r.value; render(); }));
    $("#shopSearchForm")?.addEventListener("submit", (e) => { e.preventDefault(); render(); });
    $("#searchCategory")?.addEventListener("change", (e) => { state.category = e.target.value; state.badge = ""; render(); });
    $("#shopSearch")?.addEventListener("input", (e) => { state.search = e.target.value; render(); });
    $("#shopSearchClear")?.addEventListener("click", () => { state.search = ""; render(); $("#shopSearch").focus(); });
    $("#priceRange")?.addEventListener("input", (e) => { state.maxPrice = +e.target.value; render(); });
    $("#inStockOnly")?.addEventListener("change", (e) => { state.inStock = e.target.checked; render(); });
    $("#shopSort")?.addEventListener("change", (e) => { state.sort = e.target.value; render(); });
    ["#resetFiltersBtn", "#emptyResetBtn"].forEach((s) => $(s)?.addEventListener("click", resetAll));

    // Active chip removal
    $("#activeFilters")?.addEventListener("click", (e) => {
      if (e.target.closest("#clearAllChips")) return resetAll();
      const btn = e.target.closest("[data-rm]");
      if (!btn) return;
      const k = btn.dataset.rm, v = btn.dataset.val;
      if (k === "category") state.category = "all";
      if (k === "badge") state.badge = "";
      if (k === "search") state.search = "";
      if (k === "price") state.maxPrice = 60;
      if (k === "stock") state.inStock = false;
      if (k === "rating") state.minRating = 0;
      if (k === "skin") state.skin = state.skin.filter((x) => x !== v);
      render();
    });

    // Product card actions (Cart icon, +/-, Buy Now, Wishlist)
    $("#shopGrid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const p = PRODUCTS.find((item) => item.id === btn.dataset.id);
      if (!p) return;
      const act = btn.dataset.action;

      if (act === "wish") {
        const list = read(WISH_KEY);
        const saved = !list.includes(p.id);
        save(WISH_KEY, saved ? [...list, p.id] : list.filter((x) => x !== p.id));
        btn.classList.toggle("is-active", saved);
        btn.setAttribute("aria-pressed", String(saved));
        btn.querySelector("i").className = `${saved ? "fa-solid" : "fa-regular"} fa-heart`;
      } else if (act === "add") { setQty(p, 1); syncCardCart(p.id); }
      else if (act === "inc") { setQty(p, getQty(p.id) + 1); syncCardCart(p.id); }
      else if (act === "dec") { setQty(p, getQty(p.id) - 1); syncCardCart(p.id); }
      else if (act === "buy") {
        const qty = getQty(p.id) || setQty(p, 1);
        syncCardCart(p.id);
        alert(`Proceeding to checkout:\n\n${p.name} (${p.option}) x ${qty}\nTotal: ${money(p.price * qty)}`);
      }
    });

    // Header bag summary
    $(".social_links .fa-bag-shopping")?.closest("a")?.addEventListener("click", (e) => {
      e.preventDefault();
      const cart = read(CART_KEY);
      if (!cart.length) return alert("Your shopping bag is currently empty.");
      let total = 0;
      const lines = cart.map((i) => { const s = i.price * i.qty; total += s; return `${i.name} x ${i.qty} = ${money(s)}`; });
      alert(`Your Bag:\n\n${lines.join("\n")}\n\nTotal: ${money(total)}`);
    });
  }

  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", init) : init();
})();
