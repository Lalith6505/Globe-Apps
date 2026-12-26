/* ==========================================================================
   GLOBE LP SERVICES — Official Google Play Showcase Engine (76 Live Apps)
   Static, zero-dependency, GitHub Pages ready.
   ========================================================================== */
(function () {
  "use strict";

  const CATEGORY_META = [
    {
      name: "Engineering & Marine",
      icon: "&#9875;",
      color: "#38bdf8",
      gradient: "linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)",
      desc: "Offline mechanical, automotive, electrical, civil BOQ, marine diesel, ECDIS navigation, bunker, draft survey, drydock, NDT, SDR & drone suites."
    },
    {
      name: "AI & Media Studios",
      icon: "&#127916;",
      color: "#a78bfa",
      gradient: "linear-gradient(135deg, #8b5cf6 0%, #5b21b6 100%)",
      desc: "Local LLM/GGUF agents, multi-AI copilots, mobile IDEs, APK reverse engineering, C++ Oboe vocal DSP, haptics, video editing & AI portraits."
    },
    {
      name: "Finance & Trade",
      icon: "&#128200;",
      color: "#f0c449",
      gradient: "linear-gradient(135deg, #d4af37 0%, #997318 100%)",
      desc: "Offline invoicing, double-entry ledgers, private budgeting, forex terminals, biometric & stego vaults, forensic verification, gem & tea labs."
    },
    {
      name: "Productivity & Wellness",
      icon: "&#10024;",
      color: "#34d399",
      gradient: "linear-gradient(135deg, #10b981 0%, #047857 100%)",
      desc: "Unit matrices, lifelogging, habit trackers, student & teacher planners, translators, ASL accessibility, off-grid mesh chat, breathwork & focus."
    },
    {
      name: "Hospitality & Business",
      icon: "&#127976;",
      color: "#fb923c",
      gradient: "linear-gradient(135deg, #f97316 0%, #c2410c 100%)",
      desc: "Boutique villa & hotel PMS, multilingual shift scheduling, project desks, travel planners, home inventory & LP Residence guest companion."
    },
    {
      name: "Games & Interactive",
      icon: "&#127918;",
      color: "#f472b6",
      gradient: "linear-gradient(135deg, #ec4899 0%, #9d174d 100%)",
      desc: "100% ad-free offline strategy & action games: 3-tier AI chess, strategic block puzzles, tactical matrix roguelikes & 3D temple runners."
    }
  ];

  const PLAY_TRIANGLE_SVG =
    '<svg class="play-icon-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
    '<path d="M3.6 2.3a1 1 0 0 0-.6.9v17.6a1 1 0 0 0 .6.9l.1.1 9.9-9.9v-.2L3.7 2.2l-.1.1zm13.2 13.2-3.3-3.3v-.2l3.3-3.3.1.1 3.9 2.2c1.1.6 1.1 1.7 0 2.3l-3.9 2.2-.1-.0zM16.9 15.4 13.5 12 3.6 21.9c.4.4 1 .4 1.7 0l11.6-6.5zm0-6.8L5.3 2.1c-.7-.4-1.3-.4-1.7 0L13.5 12l3.4-3.4z"/>' +
    "</svg>";

  const data = window.GLOBE_LP_CATALOG || { site: {}, apps: [] };
  const APPS = Array.isArray(data.apps) ? data.apps : [];

  const state = {
    filterCategory: "All",
    filterPrice: "all",
    searchQuery: "",
    sortBy: "featured",
    viewMode: "grid",
    activeIndex: null
  };

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(url) {
    const raw = String(url || "").trim();
    if (!raw) return "";
    if (/^(https?:|mailto:|tel:)/i.test(raw)) return raw;
    if (/^assets\/[a-zA-Z0-9._\-\/]+$/.test(raw)) return raw;
    return "";
  }

  function catMeta(name) {
    return CATEGORY_META.find((c) => c.name === name) || CATEGORY_META[0];
  }

  function getInitials(name) {
    const words = String(name || "LP")
      .replace(/[:\-&()]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 0 && !["the", "pro", "app"].includes(w.toLowerCase()));
    if (!words.length) return "LP";
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[1][0]).toUpperCase();
  }

  function priceBadgeHtml(app) {
    const isFree = Number(app.priceValue) === 0 || String(app.price).toLowerCase() === "free";
    return (
      '<span class="price-badge ' + (isFree ? "price-free" : "price-paid") + '">' +
      esc(isFree ? "FREE" : app.price || app.pricing || "PAID") +
      "</span>"
    );
  }

  function renderIconHtml(app, sizeClass) {
    const cm = catMeta(app.category);
    const url = safeUrl(app.icon);
    const cls = "app-icon " + (sizeClass || "");
    const fontSize = sizeClass === "app-icon-lg" ? "1.7rem" : sizeClass === "app-icon-sm" ? "0.95rem" : "1.1rem";
    const initials = esc(getInitials(app.name));
    if (url) {
      return (
        '<img src="' + esc(url) + '" alt="' + esc(app.name) + ' icon" class="' + cls + '" ' +
        'data-fallback-initials="' + initials + '" data-fallback-bg="' + esc(cm.gradient) + '" ' +
        'data-fallback-fs="' + fontSize + '" loading="lazy" />'
      );
    }
    return (
      '<div class="' + cls + ' app-monogram" style="background:' + cm.gradient + ';font-size:' + fontSize + '">' +
      initials + "</div>"
    );
  }

  function attachIconFallbacks(container) {
    container.querySelectorAll("img[data-fallback-initials]").forEach((img) => {
      img.addEventListener(
        "error",
        function () {
          const div = document.createElement("div");
          div.className = img.className + " app-monogram";
          div.style.background = img.dataset.fallbackBg || "#1e293b";
          div.style.fontSize = img.dataset.fallbackFs || "1rem";
          div.textContent = img.dataset.fallbackInitials || "LP";
          img.replaceWith(div);
        },
        { once: true }
      );
    });
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2800);
  }

  function computeCounts() {
    const byCat = {};
    CATEGORY_META.forEach((c) => (byCat[c.name] = 0));
    let free = 0;
    APPS.forEach((a) => {
      byCat[a.category] = (byCat[a.category] || 0) + 1;
      if (Number(a.priceValue) === 0) free++;
    });
    return { total: APPS.length, free, paid: APPS.length - free, byCat };
  }

  function renderKPIs() {
    const { total, free, paid } = computeCounts();
    document.getElementById("kpiTotal").textContent = total;
    document.getElementById("kpiDomains").textContent = CATEGORY_META.length;
    document.getElementById("kpiPaid").textContent = paid;
    document.getElementById("kpiFree").textContent = free;
  }

  function renderFeatured() {
    const grid = document.getElementById("featuredGrid");
    const featured = APPS.filter((a) => a.featured).slice(0, 6);
    grid.innerHTML = featured
      .map((app) => {
        const cm = catMeta(app.category);
        const topFeats = (app.features || []).slice(0, 2);
        const playUrl = safeUrl(app.playUrl);
        return (
          '<article class="feat-card" style="--accent:' + cm.color + '">' +
          '  <div class="feat-top" data-open-detail="' + esc(app.packageId) + '" role="button" tabindex="0" aria-label="View details for ' + esc(app.name) + '">' +
          renderIconHtml(app, "") +
          '    <div class="feat-meta">' +
          '      <h3>' + esc(app.name) + '</h3>' +
          '      <div class="feat-cat">' + esc(app.category) + '</div>' +
          '    </div>' +
          '  </div>' +
          '  <p class="feat-tagline">' + esc(app.tagline) + '</p>' +
          '  <ul class="mini-features">' +
          topFeats.map((f) => '<li>' + esc(f) + '</li>').join("") +
          '  </ul>' +
          '  <div class="card-foot">' +
          priceBadgeHtml(app) +
          '    <div class="btn-group-inline">' +
          '      <button type="button" class="btn btn-outline btn-sm" data-open-detail="' + esc(app.packageId) + '">Details</button>' +
          (playUrl
            ? '<a href="' + esc(playUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm">' + PLAY_TRIANGLE_SVG + ' Play Store</a>'
            : "") +
          '    </div>' +
          '  </div>' +
          '</article>'
        );
      })
      .join("");
    attachIconFallbacks(grid);
  }

  function renderCategoryGrid() {
    const { byCat } = computeCounts();
    const grid = document.getElementById("categoryGrid");
    grid.innerHTML = CATEGORY_META.map((c) => {
      const n = byCat[c.name] || 0;
      return (
        '<button type="button" class="cat-card" style="--accent:' + c.color + '" data-pick-category="' + esc(c.name) + '">' +
        '  <div class="cat-head">' +
        '    <div class="cat-icon">' + c.icon + '</div>' +
        '    <span class="cat-count">' + n + (n === 1 ? " app" : " apps") + '</span>' +
        '  </div>' +
        '  <h3>' + esc(c.name) + '</h3>' +
        '  <p>' + esc(c.desc) + '</p>' +
        '</button>'
      );
    }).join("");
  }

  function renderCategoryPills() {
    const { byCat, total } = computeCounts();
    const wrap = document.getElementById("categoryPills");
    const items = [{ name: "All", count: total }];
    CATEGORY_META.forEach((c) => items.push({ name: c.name, count: byCat[c.name] || 0 }));
    wrap.innerHTML = items
      .map((it) => {
        const active = state.filterCategory === it.name ? "active" : "";
        return (
          '<button type="button" class="filter-pill ' + active + '" data-cat-pill="' + esc(it.name) + '">' +
          '  <span>' + esc(it.name) + '</span>' +
          '  <span class="pill-count">' + it.count + '</span>' +
          '</button>'
        );
      })
      .join("");
  }

  function getFilteredApps() {
    const q = state.searchQuery.trim().toLowerCase();
    const list = APPS.filter((app) => {
      if (state.filterCategory !== "All" && app.category !== state.filterCategory) return false;
      if (state.filterPrice === "free" && Number(app.priceValue) !== 0) return false;
      if (state.filterPrice === "paid" && Number(app.priceValue) === 0) return false;
      if (q) {
        const hay = [
          app.name,
          app.tagline,
          app.description,
          app.category,
          app.packageId,
          app.price,
          (app.features || []).join(" "),
          (app.applications || []).join(" "),
          (app.tags || []).join(" ")
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    list.sort((a, b) => {
      if (state.sortBy === "name") return a.name.localeCompare(b.name);
      if (state.sortBy === "price-asc") return (Number(a.priceValue) - Number(b.priceValue)) || a.name.localeCompare(b.name);
      if (state.sortBy === "price-desc") return (Number(b.priceValue) - Number(a.priceValue)) || a.name.localeCompare(b.name);
      if (state.sortBy === "category") return a.category.localeCompare(b.category) || a.name.localeCompare(b.name);
      return Number(a.index || 0) - Number(b.index || 0);
    });
    return list;
  }

  function renderCatalog() {
    const grid = document.getElementById("appsGrid");
    grid.classList.toggle("list-view", state.viewMode === "list");
    const list = getFilteredApps();

    const hasFilters =
      state.filterCategory !== "All" || state.filterPrice !== "all" || state.searchQuery.trim() !== "";
    document.getElementById("clearFiltersBtn").hidden = !hasFilters;
    document.getElementById("resultsSummary").textContent =
      "Showing " + list.length + " of " + APPS.length + " live apps" +
      (state.filterCategory !== "All" ? " in " + state.filterCategory : "") +
      (state.searchQuery.trim() ? ' matching "' + state.searchQuery.trim() + '"' : "");

    if (!list.length) {
      grid.innerHTML =
        '<div class="empty-state">' +
        '  <h3>No matching apps found</h3>' +
        '  <p>Try a different keyword or click <strong>Reset filters</strong> to see all 76 live apps.</p>' +
        '</div>';
      return;
    }

    grid.innerHTML = list
      .map((app) => {
        const cm = catMeta(app.category);
        const firstApp = (app.applications && app.applications[0]) || "";
        const playUrl = safeUrl(app.playUrl);
        const tags = (app.tags || []).slice(0, 3);

        if (state.viewMode === "list") {
          return (
            '<article class="app-card" style="--accent:' + cm.color + '">' +
            '  <div class="app-card-head" data-open-detail="' + esc(app.packageId) + '" style="flex:1;min-width:0">' +
            renderIconHtml(app, "app-icon-sm") +
            '    <div class="app-title-wrap">' +
            '      <div class="app-title-row" style="justify-content:flex-start;flex-wrap:wrap;gap:8px">' +
            '        <h3>' + esc(app.name) + '</h3>' +
            priceBadgeHtml(app) +
            '        <span class="app-cat-mini">' + esc(app.category) + '</span>' +
            '      </div>' +
            '      <p class="app-tagline">' + esc(app.tagline) + '</p>' +
            '    </div>' +
            '  </div>' +
            '  <div class="app-card-actions">' +
            '    <div class="btn-group-inline">' +
            '      <button type="button" class="btn btn-outline btn-sm" data-open-detail="' + esc(app.packageId) + '">Details</button>' +
            (playUrl ? '<a href="' + esc(playUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm">' + PLAY_TRIANGLE_SVG + ' Get App</a>' : "") +
            '    </div>' +
            '  </div>' +
            '</article>'
          );
        }

        return (
          '<article class="app-card" style="--accent:' + cm.color + '">' +
          '  <div class="app-card-head" data-open-detail="' + esc(app.packageId) + '">' +
          renderIconHtml(app, "app-icon-sm") +
          '    <div class="app-title-wrap">' +
          '      <div class="app-title-row">' +
          '        <span class="app-cat-mini">' + esc(app.category) + '</span>' +
          priceBadgeHtml(app) +
          '      </div>' +
          '      <h3 style="margin-top:4px">' + esc(app.name) + '</h3>' +
          '    </div>' +
          '  </div>' +
          '  <p class="app-tagline">' + esc(app.tagline) + '</p>' +
          (firstApp ? '<div class="app-usecase"><strong>Use case:</strong> ' + esc(firstApp) + '</div>' : "") +
          '  <div class="tag-row">' +
          tags.map((t) => '<span class="tag">' + esc(t) + '</span>').join("") +
          '  </div>' +
          '  <div class="app-card-actions">' +
          '    <button type="button" class="btn btn-outline btn-sm" data-open-detail="' + esc(app.packageId) + '">Features &amp; Uses</button>' +
          (playUrl
            ? '<a href="' + esc(playUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm">' + PLAY_TRIANGLE_SVG + ' Play Store</a>'
            : "") +
          '  </div>' +
          '</article>'
        );
      })
      .join("");
    attachIconFallbacks(grid);
  }

  function openDetail(pkgId, pushHash) {
    const idx = APPS.findIndex((a) => a.packageId === pkgId);
    if (idx === -1) return;
    state.activeIndex = idx;
    const app = APPS[idx];
    const cm = catMeta(app.category);
    const playUrl = safeUrl(app.playUrl);
    const privUrl = safeUrl(app.privacyUrl);

    if (pushHash !== false) {
      history.replaceState(null, "", "#app=" + encodeURIComponent(app.packageId));
    }

    document.getElementById("detailSlotHeader").textContent =
      "APP " + String(idx + 1).padStart(2, "0") + " OF " + APPS.length + "  •  " + app.category.toUpperCase();

    const body = document.getElementById("detailBody");
    body.innerHTML =
      '<div class="detail-hero">' +
      renderIconHtml(app, "app-icon-lg") +
      '  <div class="detail-title-area">' +
      '    <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;flex-wrap:wrap">' +
      priceBadgeHtml(app) +
      '      <span class="tag" style="color:#6ee7b7;border-color:rgba(16,185,129,0.34)">LIVE ON GOOGLE PLAY</span>' +
      '    </div>' +
      '    <h2 id="detailTitle">' + esc(app.name) + '</h2>' +
      '    <p class="detail-tagline">' + esc(app.tagline) + '</p>' +
      '  </div>' +
      '</div>' +
      '<div class="meta-grid">' +
      '  <div class="meta-cell"><span>Platform</span><strong>Android</strong></div>' +
      '  <div class="meta-cell"><span>Version</span><strong>' + esc(app.version || "1.0.0") + '</strong></div>' +
      '  <div class="meta-cell"><span>Pricing</span><strong>' + esc(app.pricing || app.price) + '</strong></div>' +
      '  <div class="meta-cell"><span>Package ID</span><strong>' + esc(app.packageId) + '</strong></div>' +
      '</div>' +
      '<div class="detail-section">' +
      '  <h4>Overview</h4>' +
      '  <p style="font-size:0.94rem;color:var(--text-sec);line-height:1.68">' + esc(app.description) + '</p>' +
      '</div>' +
      '<div class="detail-section">' +
      '  <h4>Key Features &amp; Capabilities</h4>' +
      '  <ul class="detail-list">' +
      (app.features || []).map((f) => '<li><span class="bullet">&#10003;</span><span>' + esc(f) + '</span></li>').join("") +
      '  </ul>' +
      '</div>' +
      '<div class="detail-section">' +
      '  <h4>Real-World Applications &amp; Users</h4>' +
      '  <ul class="detail-list">' +
      (app.applications || []).map((u) => '<li><span class="bullet" style="color:' + cm.color + '">&#9656;</span><span>' + esc(u) + '</span></li>').join("") +
      '  </ul>' +
      '</div>' +
      '<div class="tag-row">' +
      (app.tags || []).map((t) => '<span class="tag">' + esc(t) + '</span>').join("") +
      '</div>';

    attachIconFallbacks(body);

    const prevApp = APPS[(idx - 1 + APPS.length) % APPS.length];
    const nextApp = APPS[(idx + 1) % APPS.length];
    const footer = document.getElementById("detailFooter");
    footer.innerHTML =
      '<div class="btn-group-inline">' +
      '  <button type="button" class="btn btn-outline btn-sm" data-open-detail="' + esc(prevApp.packageId) + '">&larr; Prev</button>' +
      '  <button type="button" class="btn btn-outline btn-sm" data-open-detail="' + esc(nextApp.packageId) + '">Next &rarr;</button>' +
      '  <button type="button" class="btn btn-ghost btn-sm" id="copyAppLinkBtn">Copy Share Link</button>' +
      '</div>' +
      '<div class="btn-group-inline">' +
      (privUrl ? '<a href="' + esc(privUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Privacy</a>' : "") +
      (playUrl
        ? '<a href="' + esc(playUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm">' + PLAY_TRIANGLE_SVG + ' Get on Google Play &#8599;</a>'
        : "") +
      '</div>';

    const copyBtn = document.getElementById("copyAppLinkBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const shareUrl = location.origin + location.pathname + "#app=" + encodeURIComponent(app.packageId);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(shareUrl).then(() => showToast("Share link copied!"));
        } else {
          showToast(shareUrl);
        }
      });
    }

    document.getElementById("detailModal").classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeDetail() {
    document.getElementById("detailModal").classList.remove("open");
    state.activeIndex = null;
    document.body.style.overflow = "";
    if (location.hash.startsWith("#app=")) {
      history.replaceState(null, "", location.pathname + location.search);
    }
  }

  function checkDeepLink() {
    const h = location.hash || "";
    if (h.startsWith("#app=")) {
      const pkg = decodeURIComponent(h.slice(5));
      openDetail(pkg, false);
    }
  }

  function bindEvents() {
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const navLinks = document.getElementById("navLinks");
    mobileBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        mobileBtn.setAttribute("aria-expanded", "false");
      })
    );

    document.getElementById("closeDetailBtn").addEventListener("click", closeDetail);
    document.getElementById("detailModal").addEventListener("click", (e) => {
      if (e.target.id === "detailModal") closeDetail();
    });

    document.addEventListener("click", (e) => {
      const detailTrigger = e.target.closest("[data-open-detail]");
      if (detailTrigger) {
        openDetail(detailTrigger.dataset.openDetail);
        return;
      }
      const pickCat = e.target.closest("[data-pick-category]");
      if (pickCat) {
        state.filterCategory = pickCat.dataset.pickCategory;
        renderCategoryPills();
        renderCatalog();
        document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
        return;
      }
      const catPill = e.target.closest("[data-cat-pill]");
      if (catPill) {
        state.filterCategory = catPill.dataset.catPill;
        renderCategoryPills();
        renderCatalog();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (state.activeIndex === null) {
        if (e.key === "Enter" && e.target.matches(".feat-top[data-open-detail]")) {
          openDetail(e.target.dataset.openDetail);
        }
        return;
      }
      if (e.key === "Escape") closeDetail();
      else if (e.key === "ArrowRight") openDetail(APPS[(state.activeIndex + 1) % APPS.length].packageId);
      else if (e.key === "ArrowLeft") openDetail(APPS[(state.activeIndex - 1 + APPS.length) % APPS.length].packageId);
    });

    document.getElementById("searchInput").addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderCatalog();
    });
    document.getElementById("priceSelect").addEventListener("change", (e) => {
      state.filterPrice = e.target.value;
      renderCatalog();
    });
    document.getElementById("sortSelect").addEventListener("change", (e) => {
      state.sortBy = e.target.value;
      renderCatalog();
    });
    document.getElementById("clearFiltersBtn").addEventListener("click", () => {
      state.filterCategory = "All";
      state.filterPrice = "all";
      state.searchQuery = "";
      document.getElementById("searchInput").value = "";
      document.getElementById("priceSelect").value = "all";
      renderCategoryPills();
      renderCatalog();
    });

    const gridBtn = document.getElementById("gridViewBtn");
    const listBtn = document.getElementById("listViewBtn");
    gridBtn.addEventListener("click", () => {
      state.viewMode = "grid";
      gridBtn.classList.add("active");
      listBtn.classList.remove("active");
      renderCatalog();
    });
    listBtn.addEventListener("click", () => {
      state.viewMode = "list";
      listBtn.classList.add("active");
      gridBtn.classList.remove("active");
      renderCatalog();
    });

    window.addEventListener("hashchange", checkDeepLink);
  }

  renderKPIs();
  renderFeatured();
  renderCategoryGrid();
  renderCategoryPills();
  renderCatalog();
  bindEvents();
  checkDeepLink();
})();
