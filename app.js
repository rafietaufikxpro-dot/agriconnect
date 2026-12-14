(() => {
  "use strict";

  const STORAGE_KEY = "agriconnect_demo_state_v1";
  const DATA = window.AGRI_DATA || {
    products: [],
    tools: [],
    warehouses: [],
    articles: [],
    defaultOrders: []
  };

  const ROLES = [
    { id: "Petani", label: "Petani", icon: "sprout" },
    { id: "Pembeli", label: "Pembeli", icon: "cart" },
    { id: "Penyedia Alat & Gudang", label: "Penyedia Alat & Gudang", icon: "tractor" },
    { id: "Admin", label: "Admin", icon: "shield" }
  ];

  const CATEGORIES = ["Semua", "Padi", "Jagung", "Sayur", "Buah", "Kopi & Rempah"];

  const defaultState = () => ({
    user: {
      name: "Budi Santoso",
      email: "budi.pembeli@agriconnect.id",
      role: "Pembeli",
      loggedIn: true
    },
    orders: JSON.parse(JSON.stringify(DATA.defaultOrders)),
    customProducts: [],
    bookings: [],
    soldQty: {}
  });

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        ...defaultState(),
        ...parsed,
        orders: Array.isArray(parsed.orders) && parsed.orders.length ? parsed.orders : JSON.parse(JSON.stringify(DATA.defaultOrders)),
        customProducts: Array.isArray(parsed.customProducts) ? parsed.customProducts : [],
        bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
        soldQty: parsed.soldQty && typeof parsed.soldQty === "object" ? parsed.soldQty : {}
      };
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  let lastRouteKey = "";

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }

  const ui = {
    searchQuery: "",
    category: "Semua",
    sortBy: "recommended",
    onboardingStep: 1,
    registerRole: "Petani",
    sidebarOpen: false,
    detail: {
      productId: null,
      qtyKg: 25,
      scheduleMode: "Pengiriman Langsung",
      scheduleDate: "2026-12-20",
      paymentType: "Escrow DP 30%"
    }
  };

  function allProducts() {
    return [...state.customProducts, ...DATA.products].map((p) => {
      const used = Number(state.soldQty?.[p.id] || 0);
      return { ...p, stockKg: Math.max(0, p.stockKg - used) };
    });
  }

  function smartSearchRoute(q) {
    if (/traktor|harvester|drone|pompa|alat|alsintan/i.test(q)) return "#sewa-alat";
    if (/gudang|cold|storage|silo|pendingin/i.test(q)) return "#gudang";
    return "#marketplace";
  }

  function formatRp(num) {
    return "Rp " + Number(num || 0).toLocaleString("id-ID");
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function iconSvg(name, size = 18) {
    const common = `width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`;
    const map = {
      logo: `<svg class="brand-icon" viewBox="0 0 64 64" fill="none" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#E8F3EA"/><rect x="1.5" y="1.5" width="61" height="61" rx="14.5" stroke="#C5DFCC" stroke-width="2"/><path d="M32 49C32 31.5 21 20 9.5 20C9.5 36.5 18.5 49 32 49Z" fill="#276749"/><path d="M32 49C32 26.5 43.5 13.5 54.5 13.5C54.5 33.5 45.5 49 32 49Z" fill="#489E68"/><path d="M32 49V25" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/><circle cx="48" cy="17" r="3.5" fill="#F2C14E"/></svg>`,
      home: `<svg ${common}><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9 21v-6h6v6"/></svg>`,
      bag: `<svg ${common}><path d="M6 7h12l1 14H5L6 7Z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>`,
      tractor: `<svg ${common}><path d="M3 16V9h9l2 4h5a2 2 0 0 1 2 2v1"/><circle cx="7" cy="17" r="3"/><circle cx="18" cy="17.5" r="2.5"/><path d="M10 17h5"/></svg>`,
      warehouse: `<svg ${common}><path d="M3 21V9l9-5 9 5v12"/><path d="M7 21v-7h10v7"/><path d="M9 17h6"/></svg>`,
      book: `<svg ${common}><path d="M4 5a2 2 0 0 1 2-2h6v17H6a2 2 0 0 0-2 2V5Z"/><path d="M20 5a2 2 0 0 0-2-2h-6v17h6a2 2 0 0 1 2 2V5Z"/></svg>`,
      clipboard: `<svg ${common}><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2"/><path d="M9 11h6"/><path d="M9 15h4"/></svg>`,
      sprout: `<svg ${common}><path d="M12 21V9"/><path d="M12 13c0-4 3-7 7-7 0 4-3 7-7 7Z"/><path d="M12 15c0-3.5-3-6-7-6 0 3.5 3 6 7 6Z"/></svg>`,
      cart: `<svg ${common}><circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/><path d="M3 4h2l2.4 11h10.8l2-8H6.5"/></svg>`,
      shield: `<svg ${common}><path d="M12 3 4 6v6c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V6l-8-3Z"/><path d="m9 12 2 2 4-4"/></svg>`,
      search: `<svg ${common}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
      menu: `<svg ${common}><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/></svg>`,
      logout: `<svg ${common}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></svg>`,
      phone: `<svg ${common}><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg>`,
      check: `<svg ${common}><path d="m5 12 5 5L20 7"/></svg>`,
      plus: `<svg ${common}><path d="M12 5v14"/><path d="M5 12h14"/></svg>`,
      calendar: `<svg ${common}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4"/><path d="M8 3v4"/><path d="M3 10h18"/></svg>`
    };
    return map[name] || "";
  }

  function showToast(message) {
    const root = document.getElementById("toast-root");
    if (!root) return;
    const item = document.createElement("div");
    item.className = "toast-item";
    item.textContent = message;
    root.appendChild(item);
    setTimeout(() => {
      item.remove();
    }, 3400);
  }

  function closeModal() {
    const root = document.getElementById("modal-root");
    if (root) root.innerHTML = "";
  }

  function openModal(title, bodyHtml) {
    const root = document.getElementById("modal-root");
    if (!root) return;
    root.innerHTML = `
      <div class="modal-backdrop" data-modal-backdrop>
        <div class="modal-box" role="dialog" aria-modal="true" aria-label="${esc(title)}" tabindex="-1">
          <div class="modal-head">
            <h3>${esc(title)}</h3>
            <button type="button" class="btn btn-ghost btn-sm" data-modal-close aria-label="Tutup">Tutup</button>
          </div>
          <div>${bodyHtml}</div>
        </div>
      </div>
    `;
    root.querySelector("[data-modal-close]")?.addEventListener("click", closeModal);
    root.querySelector("[data-modal-backdrop]")?.addEventListener("click", (e) => {
      if (e.target.hasAttribute("data-modal-backdrop")) closeModal();
    });
    root.querySelector(".modal-box")?.focus();
  }

  function navigate(hash) {
    const target = hash.startsWith("#") ? hash : "#" + hash;
    ui.sidebarOpen = false;
    if (window.location.hash === target) {
      render();
    } else {
      window.location.hash = target;
    }
  }

  function parseRoute() {
    const raw = (window.location.hash || "#home").replace(/^#/, "");
    const parts = raw.split("/");
    return {
      page: parts[0] || "home",
      param: parts[1] ? decodeURIComponent(parts[1]) : null
    };
  }

  function totalActivityCount() {
    return state.orders.length + state.bookings.length;
  }

  function userBadgeHtml() {
    if (!state.user || !state.user.loggedIn) {
      return `
        <a href="#login" class="btn btn-secondary btn-sm">Masuk</a>
        <a href="#register" class="btn btn-primary btn-sm">Daftar</a>
      `;
    }
    const initials = (state.user.name || "U").trim().slice(0, 1).toUpperCase();
    const count = totalActivityCount();
    return `
      <a href="#pesanan" class="btn btn-secondary btn-sm" aria-label="Pesanan dan Reservasi (${count})">
        ${iconSvg("clipboard", 15)}
        <span><span class="btn-order-label">Pesanan </span>(${count})</span>
      </a>
      <button type="button" class="user-pill" data-open-profile title="${esc(state.user.email)} — Klik untuk profil &amp; ganti peran">
        <span class="user-avatar">${esc(initials)}</span>
        <span>${esc(state.user.name.split(" ")[0])}<span class="user-pill-role"> • ${esc(state.user.role)}</span></span>
      </button>
    `;
  }

  function flowGuideHtml(activeStep) {
    const steps = [
      { num: 1, label: "Pilih Komoditas", href: "#marketplace" },
      { num: 2, label: "Atur Jumlah & Escrow", href: "#detail/" + esc(ui.detail.productId || allProducts()[0]?.id || "beras-premium-ciherang") },
      { num: 3, label: "Pantau & Konfirmasi Terima", href: "#pesanan" }
    ];
    return `
      <div class="flow-guide" aria-label="Panduan Alur Transaksi">
        ${steps
          .map((s) => {
            const cls = s.num === activeStep ? "active" : s.num < activeStep ? "done" : "";
            return `
              <a href="${s.href}" class="flow-step ${cls}">
                <span class="flow-step-num">${s.num < activeStep ? "✓" : s.num}</span>
                <span>${esc(s.label)}</span>
              </a>`;
          })
          .join("")}
      </div>
    `;
  }

  function renderSidebarHtml(activeKey, extraClass = "") {
    const navItems = [
      { key: "home", href: "#home", label: "Beranda", icon: "home" },
      { key: "marketplace", href: "#marketplace", label: "Marketplace", icon: "bag" },
      { key: "sewa-alat", href: "#sewa-alat", label: "Sewa Alat", icon: "tractor" },
      { key: "gudang", href: "#gudang", label: "Gudang", icon: "warehouse" },
      { key: "edukasi", href: "#edukasi", label: "Edukasi", icon: "book" },
      { key: "pesanan", href: "#pesanan", label: "Pesanan Escrow", icon: "clipboard", count: totalActivityCount() },
      { key: "dashboard-petani", href: "#dashboard-petani", label: "Dashboard Petani", icon: "sprout" }
    ];

    return `
      <div class="sidebar-backdrop ${ui.sidebarOpen ? "open" : ""}" data-close-sidebar></div>
      <aside class="sidebar ${extraClass} ${ui.sidebarOpen ? "open" : ""}" aria-label="Menu samping">
        <div class="sidebar-header-row">
          <div class="brand">
            ${iconSvg("logo")}
            <span>AgriConnect</span>
          </div>
          <button type="button" class="sidebar-close-btn" data-close-sidebar aria-label="Tutup menu">✕</button>
        </div>

        <div class="sidebar-nav">
          <div class="sidebar-label">Navigasi Aplikasi</div>
          ${navItems
            .map(
              (item) => `
            <button type="button" class="side-item ${activeKey === item.key ? "active" : ""}" ${activeKey === item.key ? 'aria-current="page"' : ""} data-nav="${item.href}">
              <span class="side-item-left">
                ${iconSvg(item.icon, 18)}
                <span>${item.label}</span>
              </span>
              ${typeof item.count === "number" ? `<span class="side-count">${item.count}</span>` : ""}
            </button>`
            )
            .join("")}
        </div>

        <div class="sidebar-footer">
          <button type="button" class="side-item" data-nav="#onboarding">
            <span class="side-item-left">${iconSvg("phone", 18)}<span>Preview Mobile</span></span>
          </button>
          <button type="button" class="side-item" data-logout>
            <span class="side-item-left">${iconSvg("logout", 18)}<span>${state.user?.loggedIn ? "Ganti Akun / Keluar" : "Masuk Akun"}</span></span>
          </button>
        </div>
      </aside>
    `;
  }

  function productCardHtml(p) {
    const savePct = Math.round(((p.marketRefPrice - p.price) / p.marketRefPrice) * 100);
    return `
      <article class="product-card" data-product-id="${esc(p.id)}">
        <div class="product-thumb-wrap" data-go-detail="${esc(p.id)}">
          <img src="${esc(p.image)}" alt="${esc(p.name)}" />
          <span class="product-cat-pill">${esc(p.category)}</span>
        </div>
        <div class="product-body">
          <h3 class="product-title" data-go-detail="${esc(p.id)}">${esc(p.name)}</h3>
          <div class="product-meta">${esc(p.farmerName)} • ${esc(p.location)}</div>
          <div class="product-price-row">
            <span class="product-price">${formatRp(p.price)}/kg</span>
            <span class="product-ref-strike">${formatRp(p.marketRefPrice)}</span>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:2px;">
            <span class="badge badge-green">Tersedia (${p.stockKg} kg)</span>
            ${savePct > 0 ? `<span class="badge badge-yellow">Hemat ${savePct}%</span>` : ""}
          </div>
          <div class="product-footer">
            <span style="font-size:12px;color:var(--muted-text);">Min. ${p.minOrderKg} kg</span>
            <button type="button" class="btn btn-primary btn-sm" data-go-detail="${esc(p.id)}">Pesan / Detail</button>
          </div>
        </div>
      </article>
    `;
  }

  function renderHome() {
    const featured = allProducts().slice(0, 4);
    return `
      ${renderSidebarHtml("home", "sidebar-mobile-only")}
      <header class="topbar-public">
        <div class="container topbar-inner">
          <div style="display:flex;align-items:center;gap:10px;">
            <button type="button" class="mobile-menu-btn" data-toggle-sidebar aria-label="Buka menu">
              ${iconSvg("menu", 20)}
            </button>
            <a href="#home" class="brand" title="AgriConnect — Beranda">
              ${iconSvg("logo")}
              <span>AgriConnect</span>
            </a>
          </div>

          <nav class="nav-links" aria-label="Navigasi utama">
            <a href="#marketplace" class="nav-link">Marketplace</a>
            <a href="#sewa-alat" class="nav-link">Sewa Alat</a>
            <a href="#gudang" class="nav-link">Cari Gudang</a>
            <a href="#edukasi" class="nav-link">Edukasi</a>
          </nav>

          <form class="search-box" data-home-search>
            ${iconSvg("search", 16)}
            <input id="home-search-input" type="search" name="q" aria-label="Cari beras, jagung, alat, atau gudang" placeholder="Cari beras, jagung, alat, atau gudang..." value="${esc(ui.searchQuery)}" />
            ${ui.searchQuery ? `<button type="button" class="search-clear-btn" data-clear-search aria-label="Hapus pencarian">✕</button>` : ""}
          </form>

          <div class="topbar-actions">
            <a href="#onboarding" class="btn btn-ghost btn-sm hide-xs" title="Lihat tampilan Onboarding Mobile">
              ${iconSvg("phone", 15)}
              <span>Versi Mobile</span>
            </a>
            ${userBadgeHtml()}
          </div>
        </div>
        <div class="mobile-home-search">
          <form class="search-box" data-home-search>
            ${iconSvg("search", 16)}
            <input id="mobile-home-search-input" type="search" name="q" aria-label="Cari komoditas, alat, atau gudang" placeholder="Cari beras, traktor, atau gudang..." value="${esc(ui.searchQuery)}" />
            ${ui.searchQuery ? `<button type="button" class="search-clear-btn" data-clear-search aria-label="Hapus pencarian">✕</button>` : ""}
          </form>
        </div>
      </header>

      <main>
        <section class="hero-section">
          <div class="container">
            <div class="hero-card">
              <div class="hero-content">
                <span class="hero-eyebrow">
                  ${iconSvg("shield", 15)}
                  <span>Harga Acuan Pasar &amp; Rekening Escrow Aman</span>
                </span>
                <h1 class="hero-title">Pertanian Lebih Mudah<br />Bersama AgriConnect</h1>
                <p class="hero-subtitle">
                  Menghubungkan petani, pembeli, penyedia alat pertanian, dan pengelola gudang secara transparan dalam satu ekosistem digital terintegrasi.
                </p>
                <div class="hero-cta-row">
                  <a href="#marketplace" class="btn btn-primary btn-lg">Jelajahi Marketplace →</a>
                  <a href="#dashboard-petani" class="btn btn-secondary btn-lg">Mode Petani</a>
                </div>
              </div>
              <div class="hero-visual">
                <img src="./assets/hero_farmer.jpg" alt="Petani Indonesia menggunakan aplikasi AgriConnect di lahan sawah" />
              </div>
            </div>
          </div>
        </section>

        <section class="home-section">
          <div class="container">
            <div class="section-header">
              <div>
                <h2 class="section-title">Layanan Utama</h2>
                <p class="section-desc">Empat layanan inti untuk mendukung rantai pasok pertanian dari hulu ke hilir</p>
              </div>
            </div>
            <div class="services-grid">
              <button type="button" class="service-card" data-nav="#marketplace">
                <div class="service-icon">${iconSvg("bag", 24)}</div>
                <h3>Marketplace Hasil Panen</h3>
                <p>Beli komoditas langsung dari kelompok tani dengan perbandingan harga acuan pasar.</p>
              </button>
              <button type="button" class="service-card" data-nav="#sewa-alat">
                <div class="service-icon">${iconSvg("tractor", 24)}</div>
                <h3>Sewa Alat Pertanian</h3>
                <p>Pesan traktor, combine harvester, hingga drone penyemprot lengkap dengan operator.</p>
              </button>
              <button type="button" class="service-card" data-nav="#gudang">
                <div class="service-icon">${iconSvg("warehouse", 24)}</div>
                <h3>Cari Gudang</h3>
                <p>Temukan cold storage dan silo pengering terdekat untuk menjaga kualitas pascapanen.</p>
              </button>
              <button type="button" class="service-card" data-nav="#edukasi">
                <div class="service-icon">${iconSvg("book", 24)}</div>
                <h3>Edukasi Pertanian</h3>
                <p>Panduan budidaya modern, pascapanen, dan tata cara transaksi aman berbasis Escrow.</p>
              </button>
            </div>
          </div>
        </section>

        <section class="home-section">
          <div class="container">
            <div class="section-header">
              <div>
                <h2 class="section-title">Produk Unggulan Panen Terbaru</h2>
                <p class="section-desc">Klik salah satu komoditas untuk melihat harga acuan pasar &amp; kalkulator Escrow DP</p>
              </div>
              <a href="#marketplace" class="btn btn-secondary btn-sm">Lihat Semua →</a>
            </div>
            <div class="products-grid">
              ${featured.map(productCardHtml).join("")}
            </div>
          </div>
        </section>

        <section class="home-section">
          <div class="container">
            <div class="value-strip">
              <div class="value-card">
                <div class="value-icon">${iconSvg("sprout", 20)}</div>
                <div>
                  <h4>Transparansi Harga Acuan</h4>
                  <p>Setiap produk menampilkan perbandingan harga petani dengan rata-rata pasar regional secara terbuka.</p>
                </div>
              </div>
              <div class="value-card">
                <div class="value-icon">${iconSvg("shield", 20)}</div>
                <div>
                  <h4>Keamanan Dana Escrow DP</h4>
                  <p>Pembeli cukup bayar DP 30% atau penuh ke rekening netral; dana cair setelah barang dikonfirmasi tiba.</p>
                </div>
              </div>
              <div class="value-card">
                <div class="value-icon">${iconSvg("calendar", 20)}</div>
                <div>
                  <h4>Dukungan Pesanan Terjadwal</h4>
                  <p>Restoran dan pengepul bisa menjadwalkan pasokan panen berkala agar stok dan harga selalu terjamin.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer class="site-footer">
        <div class="container footer-inner">
          <div style="display:flex;align-items:center;gap:8px;font-weight:600;color:var(--dark-gray);">
            ${iconSvg("logo")}
            <span>AgriConnect Prototype Web — Siap Demo &amp; GitHub Pages</span>
          </div>
          <div style="display:flex;gap:16px;flex-wrap:wrap;">
            <a href="#onboarding">Onboarding</a>
            <a href="#login">Login</a>
            <a href="#register">Daftar Akun</a>
            <a href="#marketplace">Marketplace</a>
            <a href="#pesanan">Lacak Pesanan</a>
          </div>
        </div>
      </footer>
    `;
  }

  function renderAppShell(activeKey, title, subtitle, innerHtml) {
    const mobileLabels = {
      marketplace: "Marketplace",
      "sewa-alat": "Sewa Alat",
      gudang: "Cari Gudang",
      edukasi: "Edukasi",
      pesanan: "Pesanan",
      "dashboard-petani": "Mode Petani"
    };
    const searchPlaceholders = {
      "sewa-alat": "Cari traktor, drone, pompa, atau lokasi...",
      gudang: "Cari gudang kering, cold storage, atau silo...",
      edukasi: "Cari panduan budidaya atau Escrow...",
      marketplace: "Cari hasil panen, lokasi, atau petani..."
    };
    const placeholder = searchPlaceholders[activeKey] || "Cari hasil panen, lokasi, atau petani...";

    return `
      <div class="app-shell">
        ${renderSidebarHtml(activeKey)}

        <div class="shell-main">
          <header class="shell-topbar">
            <div class="shell-topbar-left">
              <button type="button" class="mobile-menu-btn" data-toggle-sidebar aria-label="Buka menu">
                ${iconSvg("menu", 20)}
              </button>
              <span class="mobile-shell-title">${esc(mobileLabels[activeKey] || "AgriConnect")}</span>
              <form class="search-box" data-shell-search>
                ${iconSvg("search", 16)}
                <input id="shell-search-input" type="search" name="q" aria-label="${esc(placeholder)}" placeholder="${esc(placeholder)}" value="${esc(ui.searchQuery)}" />
                ${ui.searchQuery ? `<button type="button" class="search-clear-btn" data-clear-search aria-label="Hapus pencarian">✕</button>` : ""}
              </form>
            </div>
            <div class="topbar-actions">
              ${userBadgeHtml()}
            </div>
          </header>

          <main class="shell-content">
            ${
              title
                ? `<div style="margin-bottom:18px;">
                    <h1 style="font-size:26px;">${esc(title)}</h1>
                    ${subtitle ? `<p style="color:var(--muted-text);font-size:14px;margin-top:3px;">${esc(subtitle)}</p>` : ""}
                  </div>`
                : ""
            }
            ${innerHtml}
          </main>
        </div>
      </div>
    `;
  }

  function renderMarketplace() {
    const q = ui.searchQuery.trim().toLowerCase();
    let list = allProducts().filter((p) => {
      const catOk = ui.category === "Semua" || p.category === ui.category;
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.farmerName.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catOk && qOk;
    });

    if (ui.sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (ui.sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (ui.sortBy === "stock-desc") list.sort((a, b) => b.stockKg - a.stockKg);

    const body = `
      ${flowGuideHtml(1)}
      <div class="filter-row">
        <div class="chip-group" role="tablist" aria-label="Filter kategori">
          ${CATEGORIES.map(
            (cat) => `
            <button type="button" class="chip-btn ${ui.category === cat ? "active" : ""}" data-cat="${esc(cat)}">${esc(cat)}</button>`
          ).join("")}
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <span style="font-size:13px;color:var(--muted-text);">${list.length} komoditas</span>
          <select id="marketplace-sort" name="sort" class="select-control" data-sort-select aria-label="Urutkan produk">
            <option value="recommended" ${ui.sortBy === "recommended" ? "selected" : ""}>Urutan: Rekomendasi</option>
            <option value="price-asc" ${ui.sortBy === "price-asc" ? "selected" : ""}>Harga: Termurah</option>
            <option value="price-desc" ${ui.sortBy === "price-desc" ? "selected" : ""}>Harga: Termahal</option>
            <option value="stock-desc" ${ui.sortBy === "stock-desc" ? "selected" : ""}>Stok Terbanyak</option>
          </select>
        </div>
      </div>

      ${
        list.length
          ? `<div class="products-grid" style="grid-template-columns:repeat(auto-fill,minmax(240px,1fr));">${list.map(productCardHtml).join("")}</div>`
          : `<div class="panel-card" style="text-align:center;padding:42px 24px;">
              <h3 style="margin-bottom:8px;">Komoditas tidak ditemukan</h3>
              <p style="color:var(--muted-text);font-size:14px;margin-bottom:18px;">Tidak ada hasil panen yang cocok dengan kata kunci atau kategori yang dipilih.</p>
              <button type="button" class="btn btn-primary" data-reset-filter>Reset Filter Pencarian</button>
            </div>`
      }
    `;

    return renderAppShell(
      "marketplace",
      "Marketplace Hasil Panen",
      "Temukan hasil pertanian berkualitas langsung dari petani lokal dengan perbandingan harga acuan pasar",
      body
    );
  }

  function calcDetailNumbers(product) {
    const qty = Math.max(product.minOrderKg, Math.min(product.stockKg, Number(ui.detail.qtyKg) || product.minOrderKg));
    const total = qty * product.price;
    const marketTotal = qty * product.marketRefPrice;
    const savings = Math.max(0, marketTotal - total);
    const isDp = ui.detail.paymentType === "Escrow DP 30%";
    const payNow = isDp ? Math.round(total * 0.3) : total;
    const remaining = total - payNow;
    return { qty, total, savings, payNow, remaining, isDp };
  }

  function renderDetail(productId) {
    const products = allProducts();
    const product = products.find((p) => p.id === productId) || products[0];
    if (!product) {
      return renderAppShell("marketplace", "Produk Tidak Ditemukan", "", `<a href="#marketplace" class="btn btn-primary">Kembali ke Marketplace</a>`);
    }

    if (ui.detail.productId !== product.id) {
      ui.detail.productId = product.id;
      ui.detail.qtyKg = Math.max(product.minOrderKg, 25);
    }

    const calc = calcDetailNumbers(product);
    const savePct = Math.round(((product.marketRefPrice - product.price) / product.marketRefPrice) * 100);

    const body = `
      ${flowGuideHtml(2)}
      <div class="detail-header-row">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="#home">Beranda</a>
          <span>/</span>
          <a href="#marketplace">Marketplace</a>
          <span>/</span>
          <span>${esc(product.name)}</span>
        </nav>
        <a href="#marketplace" class="btn btn-secondary btn-sm">← Kembali ke Marketplace</a>
      </div>

      <div class="detail-grid">
        <div class="panel-card">
          <img class="detail-photo" src="${esc(product.image)}" alt="${esc(product.name)}" />
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
            <span class="badge badge-green">${esc(product.category)}</span>
            <span class="badge badge-neutral">${esc(product.grade)}</span>
            <span class="badge badge-yellow">★ ${product.rating} (${product.reviews} ulasan)</span>
          </div>
          <h1 style="font-size:24px;margin-bottom:6px;">${esc(product.name)}</h1>
          <p style="font-size:13.5px;color:var(--muted-text);margin-bottom:14px;">
            ${esc(product.farmerName)} • ${esc(product.location)} • ${esc(product.harvestDate)}
          </p>
          <p style="font-size:14.5px;line-height:1.65;color:var(--dark-gray);margin-bottom:16px;">
            ${esc(product.description)}
          </p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;padding-top:14px;border-top:1px solid var(--border);font-size:13px;">
            <div><span style="color:var(--muted-text);">Stok Tersedia:</span> <strong>${product.stockKg} kg</strong></div>
            <div><span style="color:var(--muted-text);">Minimal Pesan:</span> <strong>${product.minOrderKg} kg</strong></div>
          </div>
        </div>

        <div class="panel-card">
          <div style="display:flex;align-items:baseline;justify-content:space-between;gap:10px;">
            <div>
              <span style="font-size:12.5px;color:var(--muted-text);">Harga Petani Langsung</span>
              <div style="font-family:var(--font-heading);font-size:28px;font-weight:700;color:var(--primary-green);">
                ${formatRp(product.price)} <span style="font-size:14px;font-weight:500;color:var(--muted-text);">/ kg</span>
              </div>
            </div>
            <span class="badge badge-green">Terverifikasi Escrow</span>
          </div>

          <div class="ref-price-box">
            <div>
              <div style="font-size:12px;font-weight:600;color:var(--primary-green);">Perbandingan Harga Acuan Pasar</div>
              <div style="font-size:13px;color:var(--dark-gray);margin-top:2px;">
                Rata-rata pasar: <strong>${formatRp(product.marketRefPrice)}/kg</strong>
              </div>
            </div>
            <span class="badge badge-yellow" style="font-size:12.5px;">Lebih Hemat ${savePct}%</span>
          </div>

          <div class="calc-group">
            <label class="calc-label" for="detail-qty">Jumlah Pembelian (kg)</label>
            <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
              <div class="qty-control">
                <button type="button" data-qty-step="-5" aria-label="Kurangi jumlah">−</button>
                <input id="detail-qty" type="number" min="${product.minOrderKg}" max="${product.stockKg}" value="${calc.qty}" data-qty-input />
                <button type="button" data-qty-step="5" aria-label="Tambah jumlah">+</button>
              </div>
              <span style="font-size:12.5px;color:var(--muted-text);">Min. ${product.minOrderKg} kg • Maks. ${product.stockKg} kg</span>
            </div>
          </div>

          <div class="calc-group">
            <span class="calc-label">Jadwal Pengiriman</span>
            <div class="seg-grid" role="radiogroup" aria-label="Jadwal pengiriman">
              <button type="button" role="radio" aria-checked="${ui.detail.scheduleMode === "Pengiriman Langsung"}" class="seg-option ${ui.detail.scheduleMode === "Pengiriman Langsung" ? "active" : ""}" data-schedule-mode="Pengiriman Langsung">
                <strong>Pengiriman Langsung</strong>
                <span>Diproses dalam 24 jam</span>
              </button>
              <button type="button" role="radio" aria-checked="${ui.detail.scheduleMode === "Pesanan Terjadwal"}" class="seg-option ${ui.detail.scheduleMode === "Pesanan Terjadwal" ? "active" : ""}" data-schedule-mode="Pesanan Terjadwal">
                <strong>Pesanan Terjadwal</strong>
                <span>Pilih tanggal kirim panen</span>
              </button>
            </div>
            ${
              ui.detail.scheduleMode === "Pesanan Terjadwal"
                ? `<div style="margin-top:10px;">
                    <label class="calc-label" for="schedule-date-input">Tanggal Pengiriman Diinginkan</label>
                    <input id="schedule-date-input" type="date" min="2026-12-14" class="input-control" value="${esc(ui.detail.scheduleDate)}" data-schedule-date />
                  </div>`
                : ""
            }
          </div>

          <div class="calc-group">
            <span class="calc-label">Skema Rekening Escrow</span>
            <div class="seg-grid" role="radiogroup" aria-label="Skema Rekening Escrow">
              <button type="button" role="radio" aria-checked="${ui.detail.paymentType === "Escrow DP 30%"}" class="seg-option ${ui.detail.paymentType === "Escrow DP 30%" ? "active" : ""}" data-pay-type="Escrow DP 30%">
                <strong>Escrow DP 30%</strong>
                <span>Bayar 30% di muka, 70% saat tiba</span>
              </button>
              <button type="button" role="radio" aria-checked="${ui.detail.paymentType === "Escrow Penuh 100%"}" class="seg-option ${ui.detail.paymentType === "Escrow Penuh 100%" ? "active" : ""}" data-pay-type="Escrow Penuh 100%">
                <strong>Escrow Penuh 100%</strong>
                <span>Ditahan aman hingga konfirmasi</span>
              </button>
            </div>
          </div>

          <div class="summary-box">
            <div class="summary-row">
              <span>Total Nilai Komoditas (<span id="sum-qty">${calc.qty}</span> kg)</span>
              <strong id="sum-total">${formatRp(calc.total)}</strong>
            </div>
            <div class="summary-row">
              <span>Hemat dibanding Harga Acuan Pasar</span>
              <strong id="sum-savings" style="color:var(--primary-green);">${formatRp(calc.savings)}</strong>
            </div>
            <div class="summary-row">
              <span>Sisa Pelunasan Saat Barang Tiba</span>
              <strong id="sum-remaining">${formatRp(calc.remaining)}</strong>
            </div>
            <div class="summary-row highlight">
              <span>Nominal Escrow Dibayar Sekarang</span>
              <span id="sum-pay-now">${formatRp(calc.payNow)}</span>
            </div>
          </div>

          <button type="button" class="btn btn-primary btn-lg btn-block" data-submit-escrow="${esc(product.id)}" ${product.stockKg < product.minOrderKg ? "disabled" : ""}>
            ${product.stockKg < product.minOrderKg ? "Stok Tidak Mencukupi" : `Buat Pesanan Escrow (${formatRp(calc.payNow)})`}
          </button>
          <button type="button" class="btn btn-secondary btn-lg btn-block" style="margin-top:10px;" data-chat-farmer="${esc(product.id)}">
            Chat / Hubungi Petani
          </button>
        </div>
      </div>
    `;

    return renderAppShell("marketplace", "", "", body);
  }

  function renderSewaAlat() {
    const q = ui.searchQuery.trim().toLowerCase();
    const list = DATA.tools.filter(
      (t) =>
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.type.toLowerCase().includes(q) ||
        t.location.toLowerCase().includes(q) ||
        t.owner.toLowerCase().includes(q)
    );
    const body = list.length
      ? `
      <div class="cards-2col">
        ${list
          .map(
            (t) => `
          <div class="panel-card" style="display:flex;flex-direction:column;gap:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span class="badge badge-green">${esc(t.type)}</span>
              <span class="badge badge-neutral">${esc(t.status)}</span>
            </div>
            <h3 style="font-size:18px;">${esc(t.name)}</h3>
            <p style="font-size:13px;color:var(--muted-text);">${esc(t.owner)} • ${esc(t.location)}</p>
            <p style="font-size:13.5px;color:var(--dark-gray);">${esc(t.description)}</p>
            <div style="background:var(--light-gray);padding:10px 12px;border-radius:10px;font-size:12.5px;color:var(--muted-text);">
              ${esc(t.specs)}
            </div>
            <div style="margin-top:auto;padding-top:12px;border-top:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;">
              <div>
                <div style="font-family:var(--font-heading);font-weight:700;font-size:18px;color:var(--primary-green);">${formatRp(t.dailyPrice)}</div>
                <span style="font-size:12px;color:var(--muted-text);">per hari</span>
              </div>
              <button type="button" class="btn btn-primary" data-book-tool="${esc(t.id)}">Ajukan Sewa</button>
            </div>
          </div>`
          )
          .join("")}
      </div>
    `
      : `<div class="panel-card" style="text-align:center;padding:36px 24px;">
          <h3 style="margin-bottom:8px;">Alat pertanian tidak ditemukan</h3>
          <p style="color:var(--muted-text);font-size:14px;margin-bottom:16px;">Coba kata kunci lain seperti traktor, drone, atau pompa.</p>
          <button type="button" class="btn btn-primary" data-reset-filter>Tampilkan Semua Alat</button>
        </div>`;
    return renderAppShell("sewa-alat", "Sewa Alat Pertanian (Alsintan)", "Pilih alat pertanian siap pakai beserta operator terlatih di sekitar lahan Anda", body);
  }

  function renderGudang() {
    const q = ui.searchQuery.trim().toLowerCase();
    const list = DATA.warehouses.filter(
      (w) =>
        !q ||
        w.name.toLowerCase().includes(q) ||
        w.type.toLowerCase().includes(q) ||
        w.location.toLowerCase().includes(q) ||
        w.owner.toLowerCase().includes(q)
    );
    const body = list.length
      ? `
      <div class="cards-3col">
        ${list
          .map(
            (w) => `
          <div class="panel-card" style="display:flex;flex-direction:column;gap:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="badge badge-green">${esc(w.type)}</span>
            </div>
            <h3 style="font-size:17.5px;">${esc(w.name)}</h3>
            <p style="font-size:13px;color:var(--muted-text);">${esc(w.owner)} • ${esc(w.location)}</p>
            <div style="font-size:13px;background:var(--soft-green);color:var(--primary-green);padding:8px 12px;border-radius:10px;font-weight:600;">
              ${esc(w.temperature)}
            </div>
            <div style="font-size:13px;color:var(--dark-gray);">
              Kapasitas Kosong: <strong>${w.availableTon} Ton</strong> dari ${w.capacityTon} Ton
            </div>
            <ul style="margin:4px 0 8px;padding-left:18px;font-size:12.5px;color:var(--muted-text);">
              ${w.features.map((f) => `<li>${esc(f)}</li>`).join("")}
            </ul>
            <div style="margin-top:auto;padding-top:12px;border-top:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <div>
                <div style="font-family:var(--font-heading);font-weight:700;font-size:16px;color:var(--primary-green);">${formatRp(w.ratePerTonMonth)}</div>
                <span style="font-size:11.5px;color:var(--muted-text);">per ton / bulan</span>
              </div>
              <button type="button" class="btn btn-primary btn-sm" data-book-warehouse="${esc(w.id)}">Pesan Ruang</button>
            </div>
          </div>`
          )
          .join("")}
      </div>
    `
      : `<div class="panel-card" style="text-align:center;padding:36px 24px;">
          <h3 style="margin-bottom:8px;">Gudang tidak ditemukan</h3>
          <p style="color:var(--muted-text);font-size:14px;margin-bottom:16px;">Coba kata kunci lain seperti cold storage, Karawang, atau silo.</p>
          <button type="button" class="btn btn-primary" data-reset-filter>Tampilkan Semua Gudang</button>
        </div>`;
    return renderAppShell("gudang", "Cari Gudang & Cold Storage", "Jaga kesegaran dan mutu komoditas panen melalui fasilitas penyimpanan mitra terverifikasi", body);
  }

  function renderEdukasi() {
    const q = ui.searchQuery.trim().toLowerCase();
    const list = DATA.articles.filter(
      (a) =>
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q)
    );
    const body = list.length
      ? `
      <div class="cards-2col">
        ${list
          .map(
            (a) => `
          <article class="panel-card" style="display:flex;flex-direction:column;gap:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="badge badge-green">${esc(a.category)}</span>
              <span style="font-size:12px;color:var(--muted-text);">${esc(a.readTime)}</span>
            </div>
            <h3 style="font-size:18px;line-height:1.35;">${esc(a.title)}</h3>
            <p style="font-size:13.5px;color:var(--muted-text);">${esc(a.summary)}</p>
            <div style="margin-top:auto;padding-top:10px;">
              <button type="button" class="btn btn-secondary btn-sm" data-read-article="${esc(a.id)}">Baca Selengkapnya →</button>
            </div>
          </article>`
          )
          .join("")}
      </div>
    `
      : `<div class="panel-card" style="text-align:center;padding:36px 24px;">
          <h3 style="margin-bottom:8px;">Artikel tidak ditemukan</h3>
          <button type="button" class="btn btn-primary" data-reset-filter>Tampilkan Semua Artikel</button>
        </div>`;
    return renderAppShell("edukasi", "Edukasi Pertanian & Panduan Transaksi", "Materi singkat bagi petani dan pembeli untuk memaksimalkan keuntungan dan keamanan transaksi", body);
  }

  function renderPesanan() {
    const bookingsHtml = state.bookings.length
      ? `
        <div style="display:flex;flex-direction:column;gap:12px;">
          ${state.bookings
            .map(
              (b, idx) => `
            <div class="panel-card">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;">
                <div>
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
                    <strong>${esc(b.id || "BKG-" + (idx + 1))}</strong>
                    <span class="badge badge-green">${esc(b.type)}</span>
                    <span class="badge ${b.status === "Selesai" ? "badge-green" : "badge-yellow"}">${esc(b.status || "Menunggu Konfirmasi Mitra")}</span>
                  </div>
                  <h3 style="font-size:17px;">${esc(b.name)}</h3>
                  <p style="font-size:13px;color:var(--muted-text);margin-top:2px;">
                    ${esc(b.partner || "Mitra Terverifikasi")} • ${esc(b.detailText || "")}
                  </p>
                </div>
                <div style="text-align:right;">
                  <div style="font-family:var(--font-heading);font-weight:700;font-size:18px;color:var(--primary-green);">${formatRp(b.total || b.totalPrice || 0)}</div>
                  ${
                    b.status !== "Selesai"
                      ? `<button type="button" class="btn btn-secondary btn-sm" style="margin-top:8px;" data-cancel-booking="${idx}">Batalkan</button>`
                      : ""
                  }
                </div>
              </div>
            </div>`
            )
            .join("")}
        </div>
      `
      : `<div class="panel-card" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
          <div>
            <strong>Belum ada reservasi alat atau gudang</strong>
            <p style="font-size:13px;color:var(--muted-text);margin-top:2px;">Anda dapat menyewa traktor, combine harvester, atau memesan cold storage kapan saja.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <a href="#sewa-alat" class="btn btn-secondary btn-sm">Sewa Alat</a>
            <a href="#gudang" class="btn btn-primary btn-sm">Cari Gudang</a>
          </div>
        </div>`;

    const body = `
      ${flowGuideHtml(3)}
      <h2 style="font-size:18px;margin-bottom:12px;">Pesanan Komoditas (Rekening Escrow)</h2>
      <div style="display:flex;flex-direction:column;gap:16px;margin-bottom:28px;">
        ${state.orders
          .map(
            (o) => `
          <div class="panel-card">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;">
              <div>
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
                  <strong>${esc(o.id)}</strong>
                  <span class="badge ${o.stepIndex >= 3 ? "badge-green" : "badge-yellow"}">${esc(o.status)}</span>
                </div>
                <h3 style="font-size:18px;">${esc(o.productName)} (${o.qtyKg} kg)</h3>
                <p style="font-size:13px;color:var(--muted-text);margin-top:2px;">
                  Penjual: ${esc(o.farmerName)} • ${esc(o.scheduleMode)} (${esc(o.scheduleDate)})
                </p>
              </div>
              <div style="text-align:right;">
                <div style="font-size:12px;color:var(--muted-text);">${esc(o.paymentType)}</div>
                <div style="font-family:var(--font-heading);font-weight:700;font-size:19px;color:var(--primary-green);">${formatRp(o.totalPrice)}</div>
                <div style="font-size:12px;color:var(--muted-text);">Terbayar di Escrow: ${formatRp(o.paidAmount)}</div>
              </div>
            </div>

            <div class="stepper">
              <div class="step-pill ${o.stepIndex >= 1 ? "done" : ""}">1. Dana Ditahan Escrow</div>
              <div class="step-pill ${o.stepIndex >= 2 ? "done" : ""}">2. Dikirim / Siap Terima</div>
              <div class="step-pill ${o.stepIndex >= 3 ? "done" : ""}">3. Dana Cair ke Petani</div>
            </div>

            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
              <span style="font-size:12.5px;color:var(--muted-text);">Tanggal buat: ${esc(o.createdAt)}</span>
              ${
                o.stepIndex < 3
                  ? `<button type="button" class="btn btn-primary btn-sm" data-confirm-order="${esc(o.id)}">Konfirmasi Barang Diterima (Cairkan Escrow)</button>`
                  : `<span class="badge badge-green">${iconSvg("check", 14)} Transaksi Selesai</span>`
              }
            </div>
          </div>`
          )
          .join("")}
      </div>

      <h2 style="font-size:18px;margin-bottom:12px;">Reservasi Sewa Alat &amp; Gudang (${state.bookings.length})</h2>
      ${bookingsHtml}
    `;
    return renderAppShell("pesanan", "Pesanan & Status Rekening Escrow", "Pantau pembayaran DP, jadwal pengiriman, reservasi alsintan/gudang, dan konfirmasi penerimaan hasil panen", body);
  }

  function renderDashboardPetani() {
    const products = allProducts();
    const body = `
      <div class="kpi-grid">
        <div class="kpi-card"><span>Etalase Panen Aktif</span><strong>${products.length} Komoditas</strong></div>
        <div class="kpi-card"><span>Pesanan Escrow Masuk</span><strong>${state.orders.length} Transaksi</strong></div>
        <div class="kpi-card"><span>Saldo Escrow Tertahan</span><strong>${formatRp(state.orders.filter((o) => o.stepIndex < 3).reduce((s, o) => s + o.paidAmount, 0))}</strong></div>
        <div class="kpi-card"><span>Peran Aktif</span><strong style="font-size:17px;">${esc(state.user?.role || "Petani")}</strong></div>
      </div>

      <div class="panel-card">
        <div class="section-header" style="margin-bottom:14px;">
          <div>
            <h3>Daftar Stok Panen Saya</h3>
            <p class="section-desc">Tambahkan hasil panen baru dan produk akan langsung muncul di Marketplace</p>
          </div>
          <button type="button" class="btn btn-primary" data-open-add-product>
            ${iconSvg("plus", 16)}
            <span>Tambah Hasil Panen</span>
          </button>
        </div>

        <div style="display:grid;gap:10px;">
          ${products
            .slice(0, 6)
            .map(
              (p) => `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px;border:1px solid var(--border);border-radius:12px;flex-wrap:wrap;">
              <div style="display:flex;align-items:center;gap:12px;">
                <img src="${esc(p.image)}" alt="${esc(p.name)}" style="width:56px;height:44px;object-fit:cover;border-radius:8px;" />
                <div>
                  <div style="font-weight:600;font-size:14.5px;">${esc(p.name)}</div>
                  <div style="font-size:12.5px;color:var(--muted-text);">${esc(p.category)} • Stok ${p.stockKg} kg • Acuan Pasar ${formatRp(p.marketRefPrice)}</div>
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <strong style="color:var(--primary-green);">${formatRp(p.price)}/kg</strong>
                <a href="#detail/${esc(p.id)}" class="btn btn-secondary btn-sm">Lihat</a>
              </div>
            </div>`
            )
            .join("")}
        </div>
      </div>
    `;
    return renderAppShell("dashboard-petani", "Dashboard Petani", "Kelola etalase hasil panen, pantau stok, dan terima pesanan berbasis Escrow", body);
  }

  function renderLogin() {
    return `
      <div class="auth-page">
        <div class="auth-card">
          <div class="auth-header">
            <a href="#home" class="brand">${iconSvg("logo")}<span>AgriConnect</span></a>
            <h1>Selamat Datang!</h1>
            <p>Masuk untuk melanjutkan ke ekosistem AgriConnect</p>
          </div>

          <form data-login-form>
            <div class="form-field">
              <label for="login-email">Email atau Username</label>
              <input id="login-email" name="email" type="text" class="input-control" placeholder="contoh: budi@agriconnect.id" required value="${esc(state.user?.email || "")}" />
            </div>

            <div class="form-field">
              <label for="login-pass">Password</label>
              <div class="input-wrap">
                <input id="login-pass" name="password" type="password" class="input-control" placeholder="Masukkan password" required value="agriconnect123" />
                <button type="button" class="toggle-pass-btn" data-toggle-pass="login-pass">Lihat</button>
              </div>
            </div>

            <div style="display:flex;justify-content:space-between;align-items:center;font-size:12.5px;margin-bottom:16px;">
              <label for="login-remember" style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;">
                <input id="login-remember" name="remember" type="checkbox" checked /> Ingat saya
              </label>
              <button type="button" class="btn-ghost" style="border:none;font-size:12.5px;font-weight:600;color:var(--primary-green);" data-forgot-pass>Lupa password?</button>
            </div>

            <button type="submit" class="btn btn-primary btn-lg btn-block">Masuk</button>
          </form>

          <div class="demo-box">
            <div class="demo-box-title">Demo Cepat Penguji (Masuk 1 Klik sesuai 4 Peran):</div>
            <div class="demo-pills">
              ${ROLES.map(
                (r) => `<button type="button" class="btn btn-secondary btn-sm" data-quick-role="${esc(r.id)}">${esc(r.label)}</button>`
              ).join("")}
            </div>
          </div>

          <p style="text-align:center;font-size:13.5px;color:var(--muted-text);margin-top:18px;">
            Belum punya akun? <a href="#register" style="color:var(--primary-green);font-weight:600;">Daftar di sini</a>
          </p>
        </div>
      </div>
    `;
  }

  function renderRegister() {
    return `
      <div class="auth-page">
        <div class="auth-card wide">
          <div style="margin-bottom:10px;">
            <a href="#home" class="btn btn-ghost btn-sm">← Beranda</a>
          </div>
          <div class="auth-header">
            <a href="#home" class="brand">${iconSvg("logo")}<span>AgriConnect</span></a>
            <h1>Daftar Akun</h1>
            <p>Pilih peran Anda untuk bergabung bersama ekosistem AgriConnect</p>
          </div>

          <form data-register-form>
            <div class="role-grid" role="radiogroup" aria-label="Pilih peran akun">
              ${ROLES.map(
                (r) => `
                <button type="button" role="radio" aria-checked="${ui.registerRole === r.id}" class="role-card ${ui.registerRole === r.id ? "active" : ""}" data-select-role="${esc(r.id)}">
                  ${iconSvg(r.icon, 20)}
                  <span>${esc(r.label)}</span>
                </button>`
              ).join("")}
            </div>

            <div class="form-field">
              <label for="reg-name">Nama Lengkap</label>
              <input id="reg-name" name="name" type="text" class="input-control" placeholder="Masukkan nama lengkap" required />
            </div>

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
              <div class="form-field">
                <label for="reg-email">Email</label>
                <input id="reg-email" name="email" type="email" class="input-control" placeholder="nama@email.com" required />
              </div>
              <div class="form-field">
                <label for="reg-phone">Nomor WhatsApp / Telepon</label>
                <input id="reg-phone" name="phone" type="tel" class="input-control" placeholder="0812xxxxxxxx" required />
              </div>
            </div>

            <div class="form-field">
              <label for="reg-pass">Password</label>
              <div class="input-wrap">
                <input id="reg-pass" name="password" type="password" class="input-control" placeholder="Minimal 6 karakter" minlength="6" required />
                <button type="button" class="toggle-pass-btn" data-toggle-pass="reg-pass">Lihat</button>
              </div>
            </div>

            ${
              ui.registerRole === "Petani" || ui.registerRole === "Penyedia Alat & Gudang"
                ? `<div class="upload-box">
                    <label for="reg-doc" style="display:block;font-size:12.5px;font-weight:600;color:var(--primary-green);">
                      Dokumen Verifikasi (${ui.registerRole === "Petani" ? "KTP / Kartu Kelompok Tani" : "KTP / Bukti Kepemilikan Alat atau Gudang"})
                    </label>
                    <p style="font-size:11.5px;color:var(--muted-text);margin-top:2px;">Format JPG, PNG, atau PDF (maks. 5 MB) untuk validasi Admin.</p>
                    <input id="reg-doc" name="doc" type="file" accept=".jpg,.jpeg,.png,.pdf" />
                  </div>`
                : ""
            }

            <label style="display:flex;align-items:flex-start;gap:8px;font-size:12.5px;color:var(--muted-text);margin-bottom:16px;cursor:pointer;">
              <input id="reg-terms" type="checkbox" required style="margin-top:3px;" />
              <span>Saya menyetujui <strong>Syarat &amp; Ketentuan AgriConnect</strong> serta mekanisme transaksi aman berbasis Rekening Escrow.</span>
            </label>

            <button type="submit" class="btn btn-primary btn-lg btn-block">Daftar sebagai ${esc(ui.registerRole)}</button>
          </form>

          <p style="text-align:center;font-size:13.5px;color:var(--muted-text);margin-top:16px;">
            Sudah punya akun? <a href="#login" style="color:var(--primary-green);font-weight:600;">Masuk</a>
          </p>
        </div>
      </div>
    `;
  }

  function renderOnboarding() {
    const isSplash = ui.onboardingStep === 1;
    return `
      <div class="onboarding-stage">
        <div class="onboarding-toolbar">
          <a href="#home" class="btn btn-secondary btn-sm">← Kembali ke Versi Web</a>
          <button type="button" class="chip-btn ${isSplash ? "active" : ""}" data-ob-step="1">1. Splash Screen</button>
          <button type="button" class="chip-btn ${!isSplash ? "active" : ""}" data-ob-step="2">2. Onboarding</button>
        </div>

        <div class="phone-frame" aria-label="Simulasi tampilan mobile AgriConnect">
          <div class="phone-status">
            <span>9:41</span>
            <span>5G • 100%</span>
          </div>

          ${
            isSplash
              ? `
            <div class="splash-top">
              ${iconSvg("logo")}
              <h1 style="font-size:28px;margin-top:6px;">AgriConnect</h1>
              <p style="font-size:14.5px;color:var(--muted-text);">Bersama Membangun<br />Pertanian Indonesia</p>
            </div>
            <div class="splash-farm-wrap" data-ob-step="2" role="button" tabindex="0">
              <img src="./assets/hero_farm.jpg" alt="Pemandangan sawah Indonesia" />
              <div class="splash-fade"></div>
              <div class="splash-overlay-cta">
                <div class="dots-row">
                  <span class="dot active"></span>
                  <span class="dot"></span>
                  <span class="dot"></span>
                </div>
                <span class="badge" style="background:rgba(20,40,28,0.72);color:#fff;padding:7px 14px;">Ketuk untuk lanjut →</span>
              </div>
            </div>
          `
              : `
            <div class="onboard-body">
              <img class="onboard-photo" src="./assets/hero_farmer.jpg" alt="Petani modern Indonesia" />
              <div style="text-align:center;padding:0 8px;">
                <h2 style="font-size:22px;line-height:1.3;margin-bottom:8px;">Akses Mudah<br />untuk Pertanian Modern</h2>
                <p style="font-size:13.5px;color:var(--muted-text);">Kelola hasil panen, sewa alat, dan temukan gudang dalam satu platform.</p>
              </div>
              <div class="dots-row">
                <span class="dot dot-green"></span>
                <span class="dot dot-green active"></span>
                <span class="dot dot-green"></span>
              </div>
              <div style="width:100%;display:flex;flex-direction:column;gap:10px;margin-top:auto;">
                <a href="#login" class="btn btn-primary btn-lg btn-block">Lanjut →</a>
                <a href="#home" class="btn btn-ghost btn-block">Lewati</a>
              </div>
            </div>
          `
          }
        </div>
      </div>
    `;
  }

  function updateDetailSummaryDOM(product) {
    const calc = calcDetailNumbers(product);
    const qtyEl = document.getElementById("sum-qty");
    const totalEl = document.getElementById("sum-total");
    const savEl = document.getElementById("sum-savings");
    const remEl = document.getElementById("sum-remaining");
    const payEl = document.getElementById("sum-pay-now");
    const btnEl = document.querySelector("[data-submit-escrow]");
    if (qtyEl) qtyEl.textContent = String(calc.qty);
    if (totalEl) totalEl.textContent = formatRp(calc.total);
    if (savEl) savEl.textContent = formatRp(calc.savings);
    if (remEl) remEl.textContent = formatRp(calc.remaining);
    if (payEl) payEl.textContent = formatRp(calc.payNow);
    if (btnEl) btnEl.textContent = `Buat Pesanan Escrow (${formatRp(calc.payNow)})`;
  }

  function render() {
    const app = document.getElementById("app");
    if (!app) return;
    const { page, param } = parseRoute();
    const routeKey = page + "/" + (param || "");
    const routeChanged = routeKey !== lastRouteKey;
    lastRouteKey = routeKey;

    let html = "";
    if (page === "marketplace") html = renderMarketplace();
    else if (page === "detail") html = renderDetail(param);
    else if (page === "sewa-alat") html = renderSewaAlat();
    else if (page === "gudang") html = renderGudang();
    else if (page === "edukasi") html = renderEdukasi();
    else if (page === "pesanan") html = renderPesanan();
    else if (page === "dashboard-petani") html = renderDashboardPetani();
    else if (page === "login") html = renderLogin();
    else if (page === "register") html = renderRegister();
    else if (page === "onboarding") html = renderOnboarding();
    else html = renderHome();

    app.innerHTML = html;
    if (routeChanged) window.scrollTo(0, 0);
    bindDynamicEvents(page, param);
  }

  function bindDynamicEvents(page, param) {
    // Generic navigation buttons
    document.querySelectorAll("[data-nav]").forEach((el) => {
      el.addEventListener("click", () => navigate(el.getAttribute("data-nav")));
    });

    document.querySelectorAll("[data-go-detail]").forEach((el) => {
      el.addEventListener("click", () => navigate("#detail/" + el.getAttribute("data-go-detail")));
    });

    // Sidebar mobile toggle & close
    document.querySelector("[data-toggle-sidebar]")?.addEventListener("click", () => {
      ui.sidebarOpen = !ui.sidebarOpen;
      document.querySelector(".sidebar")?.classList.toggle("open", ui.sidebarOpen);
      document.querySelector(".sidebar-backdrop")?.classList.toggle("open", ui.sidebarOpen);
    });

    document.querySelectorAll("[data-close-sidebar]").forEach((el) => {
      el.addEventListener("click", () => {
        ui.sidebarOpen = false;
        document.querySelector(".sidebar")?.classList.remove("open");
        document.querySelector(".sidebar-backdrop")?.classList.remove("open");
      });
    });

    // Profile & Demo Settings Modal
    document.querySelector("[data-open-profile]")?.addEventListener("click", () => {
      openModal(
        "Profil Akun & Pengaturan Demo",
        `
          <div class="summary-box" style="margin:0 0 16px;">
            <div class="summary-row"><span>Nama Pengguna</span><strong>${esc(state.user?.name || "-")}</strong></div>
            <div class="summary-row"><span>Email</span><strong>${esc(state.user?.email || "-")}</strong></div>
            <div class="summary-row highlight"><span>Peran Aktif</span><span>${esc(state.user?.role || "Pembeli")}</span></div>
          </div>
          <div style="margin-bottom:16px;">
            <div style="font-size:12.5px;font-weight:600;margin-bottom:8px;color:var(--muted-text);">Ganti Peran Demo Instan:</div>
            <div class="demo-pills">
              ${ROLES.map(
                (r) => `<button type="button" class="btn ${state.user?.role === r.id ? "btn-primary" : "btn-secondary"} btn-sm" data-modal-switch-role="${esc(r.id)}">${esc(r.label)}</button>`
              ).join("")}
            </div>
          </div>
          <div style="display:flex;gap:10px;justify-content:space-between;flex-wrap:wrap;padding-top:12px;border-top:1px solid var(--border);">
            <button type="button" class="btn btn-secondary btn-sm" data-reset-demo>Reset Data Demo ke Awal</button>
            <button type="button" class="btn btn-primary btn-sm" data-modal-logout>Keluar Akun</button>
          </div>
        `
      );
      document.querySelectorAll("[data-modal-switch-role]").forEach((b) => {
        b.addEventListener("click", () => {
          const role = b.getAttribute("data-modal-switch-role");
          state.user.role = role;
          state.user.loggedIn = true;
          saveState();
          closeModal();
          showToast(`Peran aktif diganti menjadi ${role}.`);
          if (role === "Petani") navigate("#dashboard-petani");
          else if (role === "Penyedia Alat & Gudang") navigate("#sewa-alat");
          else render();
        });
      });
      document.querySelector("[data-reset-demo]")?.addEventListener("click", () => {
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch {}
        state = defaultState();
        ui.searchQuery = "";
        ui.category = "Semua";
        closeModal();
        showToast("Seluruh data simulasi berhasil direset ke kondisi awal.");
        render();
      });
      document.querySelector("[data-modal-logout]")?.addEventListener("click", () => {
        state.user.loggedIn = false;
        saveState();
        closeModal();
        showToast("Anda telah keluar dari akun.");
        navigate("#login");
      });
    });

    // Real Logout / Login switch
    document.querySelector("[data-logout]")?.addEventListener("click", () => {
      ui.sidebarOpen = false;
      if (state.user?.loggedIn) {
        state.user.loggedIn = false;
        saveState();
        showToast("Anda telah keluar dari akun.");
      }
      navigate("#login");
    });

    // Clear search buttons
    document.querySelectorAll("[data-clear-search]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.searchQuery = "";
        render();
      });
    });

    // Search forms (smart routing from Homepage + live filtering on all shell modules)
    document.querySelectorAll("[data-home-search]").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        ui.searchQuery = e.target.q.value || "";
        ui.category = "Semua";
        navigate(smartSearchRoute(ui.searchQuery));
      });
    });

    const shellSearchForm = document.querySelector("[data-shell-search]");
    if (shellSearchForm) {
      const input = shellSearchForm.querySelector("input");
      const searchablePages = ["marketplace", "sewa-alat", "gudang", "edukasi"];
      input?.addEventListener("input", (e) => {
        ui.searchQuery = e.target.value;
        if (searchablePages.includes(page)) {
          const val = input.value;
          render();
          const newInput = document.querySelector("[data-shell-search] input");
          if (newInput) {
            newInput.focus();
            newInput.setSelectionRange(val.length, val.length);
          }
        }
      });
      shellSearchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        ui.searchQuery = input?.value || "";
        if (searchablePages.includes(page)) render();
        else navigate(smartSearchRoute(ui.searchQuery));
      });
    }

    // Marketplace filters
    document.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.category = btn.getAttribute("data-cat");
        render();
      });
    });

    document.querySelector("[data-sort-select]")?.addEventListener("change", (e) => {
      ui.sortBy = e.target.value;
      render();
    });

    document.querySelector("[data-reset-filter]")?.addEventListener("click", () => {
      ui.searchQuery = "";
      ui.category = "Semua";
      ui.sortBy = "recommended";
      render();
    });

    // Detail product calculator
    if (page === "detail") {
      const products = allProducts();
      const product = products.find((p) => p.id === param) || products[0];
      const qtyInput = document.querySelector("[data-qty-input]");

      document.querySelectorAll("[data-qty-step]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const step = Number(btn.getAttribute("data-qty-step"));
          const next = Math.max(product.minOrderKg, Math.min(product.stockKg, Number(ui.detail.qtyKg) + step));
          ui.detail.qtyKg = next;
          if (qtyInput) qtyInput.value = String(next);
          updateDetailSummaryDOM(product);
        });
      });

      qtyInput?.addEventListener("input", () => {
        ui.detail.qtyKg = Number(qtyInput.value) || product.minOrderKg;
        updateDetailSummaryDOM(product);
      });

      qtyInput?.addEventListener("change", () => {
        const raw = Number(qtyInput.value) || product.minOrderKg;
        const clamped = Math.max(product.minOrderKg, Math.min(product.stockKg, raw));
        if (clamped !== raw) {
          showToast(`Jumlah disesuaikan ke rentang tersedia (${product.minOrderKg}–${product.stockKg} kg).`);
        }
        ui.detail.qtyKg = clamped;
        qtyInput.value = String(clamped);
        updateDetailSummaryDOM(product);
      });

      document.querySelector("[data-chat-farmer]")?.addEventListener("click", () => {
        openModal(
          `Chat dengan ${product.farmerName}`,
          `
            <p style="font-size:12.5px;color:var(--muted-text);margin-bottom:10px;">${esc(product.location)} • Komoditas: <strong>${esc(product.name)}</strong></p>
            <div class="chat-thread" id="farmer-chat-thread">
              <div class="chat-bubble farmer">
                Halo! Kami dari <strong>${esc(product.farmerName)}</strong> (${esc(product.location)}). Stok ${esc(product.name)} saat ini tersedia ${product.stockKg} kg (${esc(product.harvestDate)}). Silakan tanyakan kebutuhan Anda.
              </div>
            </div>
            <div class="quick-chips-row">
              <button type="button" class="chip-btn" data-quick-msg="Apakah stok siap kirim minggu ini?">Stok siap kirim?</button>
              <button type="button" class="chip-btn" data-quick-msg="Bisa kirim foto hasil panen terbaru?">Minta foto panen</button>
              <button type="button" class="chip-btn" data-quick-msg="Apakah bisa pesan rutin mingguan dengan DP Escrow?">Tanya kontrak rutin</button>
            </div>
            <form data-farmer-chat-form style="display:flex;gap:8px;">
              <input id="farmer-chat-input" name="msg" type="text" class="input-control" placeholder="Tulis pesan untuk petani..." required />
              <button type="submit" class="btn btn-primary">Kirim</button>
            </form>
          `
        );
        const sendChat = (text) => {
          const clean = text.trim();
          if (!clean) return;
          const thread = document.getElementById("farmer-chat-thread");
          if (!thread) return;
          const u = document.createElement("div");
          u.className = "chat-bubble user";
          u.textContent = clean;
          thread.appendChild(u);
          thread.scrollTop = thread.scrollHeight;
          setTimeout(() => {
            const r = document.createElement("div");
            r.className = "chat-bubble farmer";
            r.textContent = `Terima kasih! Terkait "${clean}", ${product.farmerName} siap melayani pengiriman atau penjadwalan via Rekening Escrow AgriConnect.`;
            thread.appendChild(r);
            thread.scrollTop = thread.scrollHeight;
          }, 300);
        };
        document.querySelectorAll("[data-quick-msg]").forEach((chip) => {
          chip.addEventListener("click", () => sendChat(chip.getAttribute("data-quick-msg") || ""));
        });
        document.querySelector("[data-farmer-chat-form]")?.addEventListener("submit", (e) => {
          e.preventDefault();
          sendChat(e.target.msg.value);
          e.target.msg.value = "";
        });
      });

      document.querySelectorAll("[data-schedule-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          ui.detail.scheduleMode = btn.getAttribute("data-schedule-mode");
          render();
        });
      });

      document.querySelector("[data-schedule-date]")?.addEventListener("change", (e) => {
        ui.detail.scheduleDate = e.target.value;
      });

      document.querySelectorAll("[data-pay-type]").forEach((btn) => {
        btn.addEventListener("click", () => {
          ui.detail.paymentType = btn.getAttribute("data-pay-type");
          render();
        });
      });

      document.querySelector("[data-submit-escrow]")?.addEventListener("click", () => {
        const calc = calcDetailNumbers(product);
        const scheduleText =
          ui.detail.scheduleMode === "Pesanan Terjadwal"
            ? ui.detail.scheduleDate
            : "Kirim Segera (24 Jam)";

        openModal(
          "Konfirmasi Pemesanan Escrow",
          `
            <div class="alert-callout" role="alert">
              ${iconSvg("shield", 19)}
              <div>
                <strong>Periksa kembali rincian pesanan Anda</strong> sebelum dana ditahan di Rekening Escrow AgriConnect. Dana hanya akan dicairkan kepada petani setelah Anda mengonfirmasi penerimaan barang.
              </div>
            </div>
            <div class="summary-box" style="margin:0 0 18px;">
              <div class="summary-row"><span>Komoditas</span><strong>${esc(product.name)}</strong></div>
              <div class="summary-row"><span>Petani / Penjual</span><strong>${esc(product.farmerName)}</strong></div>
              <div class="summary-row"><span>Jumlah Pembelian</span><strong>${calc.qty} kg (${formatRp(product.price)}/kg)</strong></div>
              <div class="summary-row"><span>Jadwal Pengiriman</span><strong>${esc(ui.detail.scheduleMode)} — ${esc(scheduleText)}</strong></div>
              <div class="summary-row"><span>Skema Escrow</span><strong>${esc(ui.detail.paymentType)}</strong></div>
              <div class="summary-row"><span>Sisa Pelunasan Saat Tiba</span><strong>${formatRp(calc.remaining)}</strong></div>
              <div class="summary-row highlight"><span>Nominal Dibayar Sekarang</span><span>${formatRp(calc.payNow)}</span></div>
            </div>
            <div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;">
              <button type="button" class="btn btn-secondary" data-review-again>Periksa Lagi</button>
              <button type="button" class="btn btn-primary" data-confirm-create-order>Ya, Konfirmasi &amp; Buat Pesanan</button>
            </div>
          `
        );

        document.querySelector("[data-review-again]")?.addEventListener("click", closeModal);
        document.querySelector("[data-confirm-create-order]")?.addEventListener("click", () => {
          const orderId = "ORD-" + String(Date.now()).slice(-6);
          const newOrder = {
            id: orderId,
            productId: product.id,
            productName: product.name,
            farmerName: product.farmerName,
            qtyKg: calc.qty,
            unitPrice: product.price,
            totalPrice: calc.total,
            paymentType: ui.detail.paymentType,
            paidAmount: calc.payNow,
            remainingAmount: calc.remaining,
            scheduleMode: ui.detail.scheduleMode,
            scheduleDate: scheduleText,
            status: "Dana Ditahan di Escrow (Menunggu Pengiriman)",
            stepIndex: 1,
            createdAt: "Hari Ini"
          };
          state.orders.unshift(newOrder);
          state.soldQty[product.id] = (state.soldQty[product.id] || 0) + calc.qty;
          saveState();
          showToast(`Pesanan ${orderId} berhasil dibuat dan dicatat ke Rekening Escrow.`);
          closeModal();
          navigate("#pesanan");
        });
      });
    }

    // Login & Register
    document.querySelectorAll("[data-toggle-pass]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const input = document.getElementById(btn.getAttribute("data-toggle-pass"));
        if (!input) return;
        const hidden = input.type === "password";
        input.type = hidden ? "text" : "password";
        btn.textContent = hidden ? "Sembunyikan" : "Lihat";
      });
    });

    document.querySelector("[data-forgot-pass]")?.addEventListener("click", () => {
      showToast("Simulasi reset password telah dikirim ke email Anda.");
    });

    document.querySelector("[data-login-form]")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = e.target.email.value.trim();
      const nameGuess = email.split("@")[0].replace(/[._]/g, " ") || "Pengguna AgriConnect";
      state.user = {
        name: nameGuess.charAt(0).toUpperCase() + nameGuess.slice(1),
        email,
        role: state.user?.role || "Pembeli",
        loggedIn: true
      };
      saveState();
      showToast(`Berhasil masuk sebagai ${state.user.role}`);
      navigate(state.user.role === "Petani" ? "#dashboard-petani" : "#home");
    });

    document.querySelectorAll("[data-quick-role]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const role = btn.getAttribute("data-quick-role");
        const demoNames = {
          Petani: "Bpk. Slamet Riyadi",
          Pembeli: "Budi Santoso",
          "Penyedia Alat & Gudang": "Mitra Alsintan Jaya",
          Admin: "Admin AgriConnect"
        };
        state.user = {
          name: demoNames[role] || "Pengguna Demo",
          email: `${role.toLowerCase().replace(/[^a-z]/g, "")}@agriconnect.id`,
          role,
          loggedIn: true
        };
        saveState();
        showToast(`Mode demo aktif: ${role}`);
        if (role === "Petani") navigate("#dashboard-petani");
        else if (role === "Penyedia Alat & Gudang") navigate("#sewa-alat");
        else navigate("#marketplace");
      });
    });

    document.querySelectorAll("[data-select-role]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.registerRole = btn.getAttribute("data-select-role");
        render();
      });
    });

    document.querySelector("[data-register-form]")?.addEventListener("submit", (e) => {
      e.preventDefault();
      state.user = {
        name: e.target.name.value.trim(),
        email: e.target.email.value.trim(),
        role: ui.registerRole,
        loggedIn: true
      };
      saveState();
      showToast(`Akun ${ui.registerRole} berhasil didaftarkan!`);
      navigate(ui.registerRole === "Petani" ? "#dashboard-petani" : "#marketplace");
    });

    // Onboarding (also support Enter/Space on Splash card)
    document.querySelectorAll("[data-ob-step]").forEach((el) => {
      el.addEventListener("click", () => {
        ui.onboardingStep = Number(el.getAttribute("data-ob-step"));
        render();
      });
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          ui.onboardingStep = Number(el.getAttribute("data-ob-step"));
          render();
        }
      });
    });

    // Cancel Tool/Warehouse Booking
    document.querySelectorAll("[data-cancel-booking]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-cancel-booking"));
        const removed = state.bookings.splice(idx, 1)[0];
        saveState();
        if (removed) showToast(`Reservasi ${removed.name} dibatalkan.`);
        render();
      });
    });

    // Orders confirm Escrow release
    document.querySelectorAll("[data-confirm-order]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-confirm-order");
        const ord = state.orders.find((o) => o.id === id);
        if (ord) {
          ord.stepIndex = 3;
          ord.status = "Selesai • Dana Escrow Dicairkan ke Petani";
          saveState();
          showToast(`Pesanan ${id} dikonfirmasi. Dana Escrow cair ke ${ord.farmerName}.`);
          render();
        }
      });
    });

    // Book Tool
    document.querySelectorAll("[data-book-tool]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tool = DATA.tools.find((t) => t.id === btn.getAttribute("data-book-tool"));
        if (!tool) return;
        openModal(
          `Ajukan Sewa: ${tool.name}`,
          `
            <form data-tool-booking-form>
              <p style="font-size:13.5px;color:var(--muted-text);margin-bottom:14px;">${esc(tool.owner)} • ${esc(tool.location)} (${formatRp(tool.dailyPrice)}/hari)</p>
              <div class="form-field">
                <label for="tool-date">Tanggal Mulai Sewa</label>
                <input id="tool-date" name="date" type="date" min="2026-12-14" class="input-control" value="2026-12-18" required />
              </div>
              <div class="form-field">
                <label for="tool-days">Durasi Sewa (hari)</label>
                <input id="tool-days" name="days" type="number" min="1" max="30" value="2" class="input-control" required />
              </div>
              <div class="summary-box" style="margin:12px 0 18px;">
                <div class="summary-row highlight">
                  <span>Estimasi Biaya Sewa</span>
                  <span id="tool-est-cost">${formatRp(tool.dailyPrice * 2)}</span>
                </div>
              </div>
              <button type="submit" class="btn btn-primary btn-block">Konfirmasi Pengajuan Sewa</button>
            </form>
          `
        );
        const daysInput = document.getElementById("tool-days");
        const estEl = document.getElementById("tool-est-cost");
        daysInput?.addEventListener("input", () => {
          const d = Math.max(1, Number(daysInput.value) || 1);
          if (estEl) estEl.textContent = formatRp(tool.dailyPrice * d);
        });
        document.querySelector("[data-tool-booking-form]")?.addEventListener("submit", (e) => {
          e.preventDefault();
          const days = Math.max(1, Number(e.target.days.value) || 1);
          const total = tool.dailyPrice * days;
          state.bookings.unshift({
            id: "BKG-" + String(Date.now()).slice(-6),
            type: "Sewa Alat",
            name: tool.name,
            partner: `${tool.owner} • ${tool.location}`,
            detailText: `Mulai ${e.target.date.value} • Durasi ${days} hari`,
            scheduleDate: e.target.date.value,
            total,
            status: "Menunggu Konfirmasi Mitra"
          });
          saveState();
          closeModal();
          showToast(`Pengajuan sewa ${tool.name} (${days} hari) tercatat di Pesanan!`);
          navigate("#pesanan");
        });
      });
    });

    // Book Warehouse
    document.querySelectorAll("[data-book-warehouse]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const w = DATA.warehouses.find((item) => item.id === btn.getAttribute("data-book-warehouse"));
        if (!w) return;
        openModal(
          `Pesan Ruang: ${w.name}`,
          `
            <form data-wh-booking-form>
              <p style="font-size:13.5px;color:var(--muted-text);margin-bottom:14px;">Tersedia ${w.availableTon} Ton • Tarif ${formatRp(w.ratePerTonMonth)} / ton / bulan</p>
              <div class="form-field">
                <label for="wh-ton">Kapasitas Dibutuhkan (Ton)</label>
                <input id="wh-ton" name="ton" type="number" min="1" max="${w.availableTon}" value="2" class="input-control" required />
              </div>
              <div class="form-field">
                <label for="wh-months">Lama Penyimpanan (Bulan)</label>
                <input id="wh-months" name="months" type="number" min="1" max="12" value="1" class="input-control" required />
              </div>
              <div class="summary-box" style="margin:12px 0 18px;">
                <div class="summary-row highlight">
                  <span>Estimasi Biaya Simpan</span>
                  <span id="wh-est-cost">${formatRp(w.ratePerTonMonth * 2)}</span>
                </div>
              </div>
              <button type="submit" class="btn btn-primary btn-block">Pesan Ruang Gudang</button>
            </form>
          `
        );
        const updateWhEst = () => {
          const t = Math.max(1, Number(document.getElementById("wh-ton")?.value) || 1);
          const m = Math.max(1, Number(document.getElementById("wh-months")?.value) || 1);
          const el = document.getElementById("wh-est-cost");
          if (el) el.textContent = formatRp(w.ratePerTonMonth * t * m);
        };
        document.getElementById("wh-ton")?.addEventListener("input", updateWhEst);
        document.getElementById("wh-months")?.addEventListener("input", updateWhEst);
        document.querySelector("[data-wh-booking-form]")?.addEventListener("submit", (e) => {
          e.preventDefault();
          const ton = Math.max(1, Number(e.target.ton.value) || 1);
          const months = Math.max(1, Number(e.target.months.value) || 1);
          const total = w.ratePerTonMonth * ton * months;
          state.bookings.unshift({
            id: "BKG-" + String(Date.now()).slice(-6),
            type: "Gudang",
            name: w.name,
            partner: `${w.owner} • ${w.location}`,
            detailText: `Kapasitas ${ton} Ton • Durasi ${months} bulan`,
            total,
            status: "Menunggu Konfirmasi Mitra"
          });
          saveState();
          closeModal();
          showToast(`Reservasi ${ton} Ton di ${w.name} tercatat di Pesanan!`);
          navigate("#pesanan");
        });
      });
    });

    // Read Article
    document.querySelectorAll("[data-read-article]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const art = DATA.articles.find((a) => a.id === btn.getAttribute("data-read-article"));
        if (!art) return;
        openModal(
          art.title,
          `
            <div style="display:flex;gap:8px;margin-bottom:14px;">
              <span class="badge badge-green">${esc(art.category)}</span>
              <span class="badge badge-neutral">${esc(art.readTime)}</span>
            </div>
            <div style="display:grid;gap:12px;font-size:14.5px;line-height:1.7;color:var(--dark-gray);">
              ${art.body.map((p) => `<p>${esc(p)}</p>`).join("")}
            </div>
          `
        );
      });
    });

    // Add Harvest Product (Dashboard Petani)
    document.querySelector("[data-open-add-product]")?.addEventListener("click", () => {
      openModal(
        "Tambah Hasil Panen ke Marketplace",
        `
          <form data-add-product-form>
            <div class="form-field">
              <label for="new-name">Nama Komoditas</label>
              <input id="new-name" name="name" type="text" class="input-control" placeholder="contoh: Bawang Merah Brebes" required />
            </div>
            <div class="form-field">
              <label for="new-cat">Kategori</label>
              <select id="new-cat" name="category" class="input-control">
                <option value="Sayur">Sayur</option>
                <option value="Padi">Padi</option>
                <option value="Jagung">Jagung</option>
                <option value="Buah">Buah</option>
                <option value="Kopi & Rempah">Kopi &amp; Rempah</option>
              </select>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
              <div class="form-field">
                <label for="new-price">Harga Jual (Rp/kg)</label>
                <input id="new-price" name="price" type="number" min="1000" value="28000" class="input-control" required />
              </div>
              <div class="form-field">
                <label for="new-stock">Stok Panen (kg)</label>
                <input id="new-stock" name="stockKg" type="number" min="5" value="250" class="input-control" required />
              </div>
            </div>
            <div class="form-field">
              <label for="new-loc">Lokasi Lahan</label>
              <input id="new-loc" name="location" type="text" value="Brebes, Jawa Tengah" class="input-control" required />
            </div>
            <button type="submit" class="btn btn-primary btn-block">Terbitkan ke Marketplace</button>
          </form>
        `
      );

      document.querySelector("[data-add-product-form]")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const price = Math.max(1000, Number(e.target.price.value) || 15000);
        const category = e.target.category.value;
        const imgMap = {
          Padi: "./assets/beras_premium.jpg",
          Jagung: "./assets/jagung_pipil.jpg",
          Sayur: "./assets/sawi_hijau.jpg",
          Buah: "./assets/tomat_segar.jpg",
          "Kopi & Rempah": "./assets/kopi_arabika.jpg"
        };
        const item = {
          id: "panen-" + String(Date.now()).slice(-6),
          name: e.target.name.value.trim(),
          category,
          price,
          marketRefPrice: Math.round(price * 1.15),
          stockKg: Math.max(5, Number(e.target.stockKg.value) || 50),
          minOrderKg: 5,
          harvestDate: "Panen Baru • Hari Ini",
          grade: "Grade A (Terverifikasi Petani)",
          farmerName: state.user?.name || "Kelompok Tani Mitra",
          location: e.target.location.value.trim(),
          rating: 5.0,
          reviews: 1,
          image: imgMap[category] || "./assets/kentang.jpg",
          description: "Hasil panen segar yang baru saja dipublikasikan langsung oleh petani mitra melalui Dashboard Petani AgriConnect."
        };
        state.customProducts.unshift(item);
        saveState();
        closeModal();
        showToast(`${item.name} berhasil diterbitkan ke Marketplace!`);
        render();
      });
    });
  }

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      if (ui.sidebarOpen) {
        ui.sidebarOpen = false;
        document.querySelector(".sidebar")?.classList.remove("open");
        document.querySelector(".sidebar-backdrop")?.classList.remove("open");
      }
    }
  });
  window.addEventListener("hashchange", render);
  window.addEventListener("DOMContentLoaded", render);
})();
