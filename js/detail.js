/* Velvetique Beauty — Product Detail Logic (Simple & Reusable) */
(function () {
  const CART_KEY = "velvetique_cart_v1";
  const WISH_KEY = "velvetique_wishlist_v1";
  const MAX_QTY = 20;

  const $ = (sel) => document.querySelector(sel);
  const read = (key) => { try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; } };
  const save = (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} };
  const money = (n) => `$${Number(n || 0).toFixed(2)}`;

  function getProduct() {
    const name = $(".vb-title")?.textContent.trim() || "Product";
    const id = $("#productView")?.dataset.productId || name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    return {
      id,
      name,
      subtitle: $(".vb-subtitle")?.textContent.trim() || "",
      price: Number($(".vb-price")?.textContent.replace(/[^0-9.]/g, "")) || 0,
      option: $(".vb-chip")?.textContent.trim() || ""
    };
  }

  function getQty(id) {
    return parseInt(read(CART_KEY).find((item) => item.id === id)?.qty, 10) || 0;
  }

  function setQty(product, qty) {
    const next = Math.min(MAX_QTY, Math.max(0, parseInt(qty, 10) || 0));
    const cart = read(CART_KEY).filter((item) => item.id !== product.id);
    if (next > 0) cart.push({ ...product, qty: next });
    save(CART_KEY, cart);
    return next;
  }

  function syncCart(product) {
    const qty = getQty(product.id);
    const addBtn = $("#addToCartBtn"), qtyBox = $("#qtyBox");
    if (addBtn) addBtn.hidden = qty >= 1;
    if (qtyBox) qtyBox.hidden = qty < 1;
    if ($("#qtyInput")) $("#qtyInput").value = String(qty || 1);
    if ($("#qtyPlus")) $("#qtyPlus").disabled = qty >= MAX_QTY;
  }

  function syncWish(product) {
    const btn = $("#wishBtn");
    if (!btn) return;
    const saved = read(WISH_KEY).includes(product.id);
    btn.classList.toggle("is-active", saved);
    btn.setAttribute("aria-pressed", String(saved));
    btn.querySelector("i").className = `${saved ? "fa-solid" : "fa-regular"} fa-heart`;
  }

  function showBag() {
    const cart = read(CART_KEY);
    if (!cart.length) return alert("Your shopping bag is empty.");
    let total = 0;
    const lines = cart.map((i) => { const s = i.price * i.qty; total += s; return `${i.qty} x ${i.name} (${money(s)})`; });
    alert(`Your Bag:\n\n${lines.join("\n")}\n\nTotal: ${money(total)}`);
  }

  function init() {
    if (!$("#productView")) return;
    syncWish(getProduct());
    syncCart(getProduct());

    // Gallery view switcher
    document.querySelectorAll(".vb-thumb").forEach((btn) => {
      btn.addEventListener("click", () => {
        const view = btn.dataset.view;
        const stage = $("#productStage");
        stage.classList.remove("is-closeup", "is-blush");
        if (view === "closeup") stage.classList.add("is-closeup");
        if (view === "blush") stage.classList.add("is-blush");
        document.querySelectorAll(".vb-thumb").forEach((b) => b.classList.toggle("is-active", b === btn));
      });
    });

    // Lightbox popup
    const toggleBox = (open) => $("#lightbox")?.classList.toggle("is-open", open);
    ["#zoomBtn", "#stageClick"].forEach((s) => $(s)?.addEventListener("click", () => toggleBox(true)));
    ["#lightboxBg", "#lightboxClose"].forEach((s) => $(s)?.addEventListener("click", () => toggleBox(false)));
    document.addEventListener("keydown", (e) => e.key === "Escape" && toggleBox(false));

    // Product info tabs
    document.querySelectorAll(".vb-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.tab;
        document.querySelectorAll(".vb-tab").forEach((b) => {
          b.classList.toggle("is-active", b.dataset.tab === key);
          b.setAttribute("aria-selected", String(b.dataset.tab === key));
        });
        document.querySelectorAll(".vb-panel").forEach((p) => p.classList.toggle("is-active", p.dataset.panel === key));
      });
    });

    // Wishlist toggle
    $("#wishBtn")?.addEventListener("click", () => {
      const p = getProduct();
      const list = read(WISH_KEY);
      const next = list.includes(p.id) ? list.filter((x) => x !== p.id) : [...list, p.id];
      save(WISH_KEY, next);
      syncWish(p);
    });

    // Cart icon, +/- stepper & Buy Now
    $("#addToCartBtn")?.addEventListener("click", () => { const p = getProduct(); setQty(p, 1); syncCart(p); });
    $("#qtyMinus")?.addEventListener("click", () => { const p = getProduct(); setQty(p, getQty(p.id) - 1); syncCart(p); });
    $("#qtyPlus")?.addEventListener("click", () => { const p = getProduct(); setQty(p, getQty(p.id) + 1); syncCart(p); });
    $("#buyNowBtn")?.addEventListener("click", () => {
      const p = getProduct();
      const qty = getQty(p.id) || setQty(p, 1);
      syncCart(p);
      alert(`Proceeding to checkout:\n\n${p.name}${p.option ? ` (${p.option})` : ""} x ${qty}\nTotal: ${money(p.price * qty)}`);
    });

    // Manual quantity edit
    const qtyInput = $("#qtyInput");
    const onManual = () => {
      const p = getProduct();
      if (qtyInput.value.trim() !== "") setQty(p, qtyInput.value);
      syncCart(p);
    };
    qtyInput?.addEventListener("change", onManual);
    qtyInput?.addEventListener("blur", onManual);

    // Header bag summary
    $("header .fa-bag-shopping")?.closest("a")?.addEventListener("click", (e) => { e.preventDefault(); showBag(); });
  }

  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", init) : init();
})();
