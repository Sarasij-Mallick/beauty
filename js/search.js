/* Velvetique Beauty — Header Search Bar (Simple) */
(function () {
  function init() {
    const header = document.querySelector("header");
    const box = header?.querySelector(".header_content");
    const toggleBtn = header?.querySelector(".fa-magnifying-glass")?.closest("a");
    if (!header || !box || !toggleBtn) return;

    const form = document.createElement("form");
    form.className = "vb-search-overlay";
    form.role = "search";
    form.action = "shop.html";
    form.innerHTML = `
      <div class="vb-search-field">
        <button type="submit" class="vb-search-submit" aria-label="Search">
          <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
        </button>
        <input type="search" name="q" class="vb-search-input" placeholder="Search products..." autocomplete="off" />
        <button type="button" class="vb-search-close" aria-label="Close search">
          <i class="fa-solid fa-xmark" aria-hidden="true"></i>
        </button>
      </div>`;
    box.appendChild(form);

    const input = form.querySelector(".vb-search-input");
    const close = () => { header.classList.remove("is-search-open"); input.blur(); };
    const open = () => { header.classList.add("is-search-open"); setTimeout(() => input.focus(), 150); };

    toggleBtn.addEventListener("click", (e) => {
      e.preventDefault();
      header.classList.contains("is-search-open") ? close() : open();
    });
    form.querySelector(".vb-search-close").addEventListener("click", close);
    document.addEventListener("keydown", (e) => e.key === "Escape" && close());
    document.addEventListener("click", (e) => !header.contains(e.target) && close());
    form.addEventListener("submit", (e) => {
      if (!input.value.trim()) { e.preventDefault(); input.focus(); }
    });
  }

  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", init) : init();
})();
