/* Velvetique Beauty — Scroll Animations & Back to Top (Simple) */
(function () {
  const GROUPS = [
    [".heading, .vb-related-head", "vb-reveal-heading", 0],
    [".offer_content", "vb-reveal-left", 0],
    [".off_img", "vb-reveal-right", 110],
    [".product_catagory ul li", "vb-reveal-bloom", 85],
    [".product_card, .vb-rel-card", "vb-reveal-card", 95],
    [".vb-tabs-card", "vb-reveal-lift", 0],
    [".coustomer_care, .vb-care-item", "vb-reveal-soft", 70],
    [".footer_cnt > div", "vb-reveal-soft", 80]
  ];

  function makeEl(tag, className, html = "") {
    const el = document.createElement(tag);
    el.className = className;
    if (html) el.innerHTML = html;
    document.body.appendChild(el);
    return el;
  }

  function init() {
    const reduce = matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const header = document.querySelector("header");
    const hero = document.querySelector(".hero");
    const bar = reduce ? null : (document.querySelector(".vb-scroll-progress") || makeEl("div", "vb-scroll-progress"));
    const topBtn = document.querySelector(".vb-back-to-top") ||
      makeEl("button", "vb-back-to-top", '<i class="fa-solid fa-arrow-up" aria-hidden="true"></i>');

    topBtn.type = "button";
    topBtn.setAttribute("aria-label", "Back to top");
    topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }));

    let ticking = false;
    function update() {
      ticking = false;
      const y = window.scrollY || 0;
      header?.classList.toggle("is-scrolled", y > 24);
      topBtn.classList.toggle("is-visible", y > 300);

      if (bar) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max).toFixed(4) : 0})`;
      }
      if (hero && !reduce && y <= 850) {
        hero.style.backgroundPosition = `center calc(50% + ${Math.round(y * 0.14)}px)`;
      }
    }

    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll, { passive: true });

    // Staggered scroll reveals
    const targets = [];
    GROUPS.forEach(([selector, variant, step]) => {
      document.querySelectorAll(selector).forEach((el, i) => {
        if (targets.includes(el)) return;
        el.classList.add("vb-reveal", variant);
        if (step) el.style.setProperty("--reveal-delay", `${Math.min(i, 6) * step}ms`);
        targets.push(el);
      });
    });

    if (reduce || !window.IntersectionObserver) {
      targets.forEach((el) => el.classList.add("is-visible", "is-settled"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        target.classList.add("is-visible");
        setTimeout(() => { target.classList.add("is-settled"); target.style.removeProperty("--reveal-delay"); }, 900);
        observer.unobserve(target);
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });

    targets.forEach((el) => observer.observe(el));
  }

  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", init) : init();
})();
