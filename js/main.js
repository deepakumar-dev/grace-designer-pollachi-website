/* ==========================================================================
   Grace Designer Pollachi — Global & Page Script
   --------------------------------------------------------------------------
   Reads window.SITE_DATA from js/site-data.js and populates every shared
   component, contact detail, service card, class view, gallery, FAQ,
   hours table, and enquiry form across the multi-page site.
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.SITE_DATA;
  if (!DATA) return;

  const NAV_ITEMS = [
    { label: "Home", href: "index.html", page: "home" },
    { label: "About", href: "about.html", page: "about" },
    { label: "Services", href: "services.html", page: "services" },
    { label: "Shop", href: "shop.html", page: "shop" },
    { label: "Classes", href: "classes.html", page: "classes" },
    { label: "Gallery", href: "gallery.html", page: "gallery" },
    { label: "Custom Orders", href: "custom-orders.html", page: "custom-orders" },
    { label: "Offers", href: "offers.html", page: "offers" },
    { label: "Reviews", href: "reviews.html", page: "reviews" },
    { label: "Contact", href: "contact.html", page: "contact" }
  ];

  // Shared Inline SVG Icons (Decorative SVGs use aria-hidden="true")
  const ICONS = {
    lotus:
      '<svg width="28" height="20" viewBox="0 0 28 20" fill="none" aria-hidden="true"><path d="M14 2C16.2 6.2 16.5 11.2 14 15.5C11.5 11.2 11.8 6.2 14 2Z" stroke="currentColor" stroke-width="1.35"/><path d="M14 15.5C10.5 13 7.5 10.5 6 5.8C9.8 6.8 12.2 9.8 14 15.5Z" stroke="currentColor" stroke-width="1.35"/><path d="M14 15.5C17.5 13 20.5 10.5 22 5.8C18.2 6.8 15.8 9.8 14 15.5Z" stroke="currentColor" stroke-width="1.35"/><path d="M4 15.5C8 16.5 11 17 14 17C17 17 20 16.5 24 15.5" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/></svg>',
    needle:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19.5 4.5L4.5 19.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><ellipse cx="17.8" cy="6.2" rx="1.2" ry="2.2" transform="rotate(45 17.8 6.2)" stroke="currentColor" stroke-width="1.3"/><path d="M4 15C6 13.5 9 16.5 11.5 14" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="2 2"/></svg>',
    scissors:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="6.5" cy="7" r="2.5" stroke="currentColor" stroke-width="1.5"/><circle cx="6.5" cy="17" r="2.5" stroke="currentColor" stroke-width="1.5"/><path d="M8.7 8.4L19.5 16.5M8.7 15.6L19.5 7.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    tape:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10" cy="11" r="6" stroke="currentColor" stroke-width="1.5"/><circle cx="10" cy="11" r="2" stroke="currentColor" stroke-width="1.4"/><path d="M10 17H21V13H15.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 17V15.2" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>',
    dress:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 3.5L10.2 6.5H13.8L15 3.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M9 3.5L7.5 8L9.5 10.5L6.5 20.5H17.5L14.5 10.5L16.5 8L15 3.5" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M9.5 10.5H14.5" stroke="currentColor" stroke-width="1.2"/></svg>',
    whatsapp:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3.2C7.14 3.2 3.2 7.14 3.2 12C3.2 13.72 3.7 15.32 4.55 16.68L3.4 20.6L7.45 19.48C8.76 20.22 10.33 20.8 12 20.8C16.86 20.8 20.8 16.86 20.8 12C20.8 7.14 16.86 3.2 12 3.2Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M9.2 8.9C9.4 8.5 9.65 8.5 9.9 8.5C10.1 8.5 10.3 8.52 10.48 8.94C10.68 9.42 11.15 10.58 11.2 10.7C11.26 10.82 11.28 10.95 11.18 11.12C11.08 11.3 10.85 11.55 10.68 11.74C10.54 11.9 10.4 12.06 10.56 12.34C10.72 12.62 11.3 13.56 12.16 14.32C13.26 15.29 14.16 15.6 14.48 15.74C14.74 15.86 14.92 15.82 15.08 15.64C15.25 15.46 15.76 14.84 15.96 14.56C16.16 14.28 16.36 14.32 16.62 14.42C16.88 14.52 18.02 15.08 18.28 15.2C18.54 15.32 18.7 15.38 18.76 15.5C18.82 15.62 18.82 16.22 18.56 16.92C18.3 17.62 17.08 18.26 16.46 18.34C15.88 18.42 15.16 18.46 13.38 17.74C10.95 16.75 9.38 14.3 9.25 14.12C9.12 13.94 8.24 12.78 8.24 11.56C8.24 10.34 8.86 9.38 9.2 8.9Z" fill="currentColor"/></svg>',
    phone:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5.5 4.5H9.2L10.8 8.6L8.6 10.2C9.7 12.4 11.6 14.3 13.8 15.4L15.4 13.2L19.5 14.8V18.5C19.5 19.3 18.8 20 18 20C10.8 19.6 4.4 13.2 4 6C4 5.2 4.7 4.5 5.5 4.5Z" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"/></svg>',
    pin:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21C15.5 17 18.5 13.6 18.5 9.8C18.5 6.2 15.6 3.5 12 3.5C8.4 3.5 5.5 6.2 5.5 9.8C5.5 13.6 8.5 17 12 21Z" stroke="currentColor" stroke-width="1.65"/><circle cx="12" cy="9.8" r="2.3" stroke="currentColor" stroke-width="1.5"/></svg>',
    instagram:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4.5" stroke="currentColor" stroke-width="1.65"/><circle cx="12" cy="12" r="3.8" stroke="currentColor" stroke-width="1.65"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor"/></svg>',
    youtube:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="2.8" y="5.5" width="18.4" height="13" rx="3.5" stroke="currentColor" stroke-width="1.65"/><path d="M10 9.4L15.5 12L10 14.6V9.4Z" fill="currentColor"/></svg>',
    menu:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7H20M4 12H20M4 17H20" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    close:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    chevronDown:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 9L12 15L18 9" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    check:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12.5L9.5 17L19 7.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    sprig:
      '<svg width="46" height="46" viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M6 40C10 26 20 14 38 8" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/><path d="M15 24C12 19 13 13 18 11C20 16 19 21 15 24Z" stroke="currentColor" stroke-width="1.25"/><path d="M23 17C26 11 31 9 36 11C33 16 28 18 23 17Z" stroke="currentColor" stroke-width="1.25"/><path d="M12 31C17 30 22 31 24 35C19 37 14 36 12 31Z" stroke="currentColor" stroke-width="1.25"/></svg>'
  };

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function buildWhatsAppUrl(message, waNumber) {
    const text = message || DATA.defaultWhatsAppMessage;
    const phone = waNumber || DATA.phones.main.wa;
    return (
      "https://wa.me/" +
      phone +
      "?text=" +
      encodeURIComponent(text)
    );
  }

  function getServiceIcon(iconKey) {
    return ICONS[iconKey] || ICONS.needle;
  }

  // Build resilient photo slot markup (automatically switches to <img> when file is provided)
  function renderPhotoSlotMarkup(opts) {
    const file = opts.file || "";
    const alt = opts.alt || DATA.businessName;
    const width = opts.width || 800;
    const height = opts.height || 1000;
    const aspectClass = opts.aspectClass || "photo-slot--portrait";
    const iconKey = opts.icon || "dress";
    const title = opts.title || "";
    const eager = Boolean(opts.eager);
    const labelHtml = DATA.showPlaceholderLabels
      ? '<span class="photo-placeholder__label">Photo to be added</span>'
      : "";

    const placeholderHtml =
      '<div class="photo-placeholder">' +
      '<span class="photo-placeholder__icon">' +
      getServiceIcon(iconKey) +
      "</span>" +
      (title ? '<span class="photo-placeholder__title">' + escapeHtml(title) + "</span>" : "") +
      labelHtml +
      "</div>";

    if (!file) {
      return '<div class="photo-slot ' + aspectClass + '">' + placeholderHtml + "</div>";
    }

    const loadingAttr = eager ? ' fetchpriority="high"' : ' loading="lazy"';
    return (
      '<div class="photo-slot ' +
      aspectClass +
      '">' +
      '<img src="' +
      escapeHtml(file) +
      '" alt="' +
      escapeHtml(alt) +
      '" width="' +
      width +
      '" height="' +
      height +
      '"' +
      loadingAttr +
      ' decoding="async" referrerpolicy="no-referrer" data-fallback-slot="1">' +
      "</div>"
    );
  }

  // Attach graceful image error fallback in case a file path is entered before the image is copied
  function attachImageFallbacks(root) {
    const imgs = (root || document).querySelectorAll("img[data-fallback-slot]");
    imgs.forEach(function (img) {
      img.addEventListener("error", function () {
        const parent = img.parentElement;
        if (!parent) return;
        const label = DATA.showPlaceholderLabels
          ? '<span class="photo-placeholder__label">Photo to be added</span>'
          : "";
        parent.innerHTML =
          '<div class="photo-placeholder">' +
          '<span class="photo-placeholder__icon">' +
          ICONS.dress +
          "</span>" +
          label +
          "</div>";
      });
    });
  }

  // Update canonical URL from siteUrl if present
  function syncCanonicalAndSeoUrls() {
    const canonical = document.querySelector('link[rel="canonical"]');
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (!DATA.siteUrl) return;
    const pathName = window.location.pathname.split("/").pop() || "index.html";
    const normalized = pathName === "index.html" ? "/" : "/" + pathName;
    const fullUrl = DATA.siteUrl.replace(/\/$/, "") + normalized;
    if (canonical) canonical.setAttribute("href", fullUrl);
    if (ogUrl) ogUrl.setAttribute("content", fullUrl);
  }

  // Inject JSON-LD LocalBusiness ONLY on Home page and ONLY when address fields are filled
  function injectLocalBusinessSchema() {
    if (document.body.dataset.page !== "home") return;
    const addr = DATA.address || {};
    const hasAddress =
      DATA.showAddress && addr.street && addr.city && addr.postalCode;
    if (!hasAddress) return;

    const hoursSchema =
      DATA.hours && Array.isArray(DATA.hours.schema) ? DATA.hours.schema.filter(Boolean) : [];

    const schema = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: DATA.businessName,
      telephone: DATA.phones.main.tel,
      email: DATA.email || undefined,
      address: {
        "@type": "PostalAddress",
        streetAddress: addr.street,
        addressLocality: addr.city,
        addressRegion: addr.state || "Tamil Nadu",
        postalCode: addr.postalCode,
        addressCountry: addr.country || "IN"
      },
      openingHours: hoursSchema,
      sameAs: [DATA.social.instagram, DATA.social.youtube].filter(Boolean),
      url: DATA.siteUrl
    };

    if (document.getElementById("local-business-jsonld")) return;
    const script = document.createElement("script");
    script.id = "local-business-jsonld";
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }

  function formatAddressLinesHtml() {
    const addr = DATA.address || {};
    if (Array.isArray(addr.lines) && addr.lines.length > 0) {
      return addr.lines.map(escapeHtml).join("<br>");
    }
    return escapeHtml(
      [addr.street, addr.locality, addr.city, addr.state, addr.postalCode]
        .filter(Boolean)
        .join(", ")
    );
  }

  let updateThreadProgressFn = null;

  // Render Thread Progress Bar (Design Signature 2)
  function initThreadProgress() {
    const bar = document.createElement("div");
    bar.className = "thread-progress";
    bar.setAttribute("aria-hidden", "true");
    bar.innerHTML =
      '<div class="thread-progress__line">' +
      '<span class="thread-progress__needle">' +
      '<svg width="18" height="16" viewBox="0 0 24 24" fill="none"><path d="M2 12H20" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M18 9.5L22 12L18 14.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
      "</span>" +
      "</div>";
    document.body.prepend(bar);

    const line = bar.querySelector(".thread-progress__line");
    function updateProgress() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      line.style.width = pct.toFixed(2) + "%";
      if (pct > 1 && pct < 99.5) {
        bar.classList.add("thread-progress--active");
      } else {
        bar.classList.remove("thread-progress--active");
      }
    }

    updateThreadProgressFn = updateProgress;
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
  }

  let closeMobileDrawerFn = null;

  function updateNavActiveState(currentPage) {
    const page = currentPage || document.body.dataset.page || "";
    const pageMap = {};
    NAV_ITEMS.forEach(function (item) {
      pageMap[item.href] = item.page;
    });
    document
      .querySelectorAll(".site-nav__link, .mobile-drawer__link")
      .forEach(function (link) {
        const href = link.getAttribute("href") || "";
        if (pageMap[href] === page) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      });
  }

  // Render Sticky Header + Accessible Mobile Drawer
  function renderHeader() {
    const headerHost = document.getElementById("site-header");
    if (!headerHost) return;

    const currentPage = document.body.dataset.page || "";
    const navLinksHtml = NAV_ITEMS.map(function (item, idx) {
      const isCurrent = item.page === currentPage ? ' aria-current="page"' : "";
      const ctaClass = idx === NAV_ITEMS.length - 1 ? " site-nav__link--cta" : "";
      return (
        '<a class="site-nav__link' +
        ctaClass +
        '" href="' +
        item.href +
        '"' +
        isCurrent +
        ">" +
        escapeHtml(item.label) +
        "</a>"
      );
    }).join("");

    const mobileLinksHtml = NAV_ITEMS.map(function (item) {
      const isCurrent = item.page === currentPage ? ' aria-current="page"' : "";
      return (
        '<a class="mobile-drawer__link" href="' +
        item.href +
        '"' +
        isCurrent +
        ">" +
        escapeHtml(item.label) +
        "</a>"
      );
    }).join("");

    headerHost.className = "site-header";
    headerHost.innerHTML =
      '<div class="container site-header__inner">' +
      '  <a class="brand-link" href="index.html" aria-label="' +
      escapeHtml(DATA.businessName) +
      ' home">' +
      '    <img class="brand-link__img" src="' +
      escapeHtml(DATA.logo.header) +
      '" alt="' +
      escapeHtml(DATA.logo.alt) +
      '" width="48" height="48" data-header-logo="1">' +
      '    <span class="brand-link__text" data-header-wordmark="1">' +
      '      <span class="brand-link__wordmark">Grace Designer</span>' +
      '      <span class="brand-link__sub">Pollachi</span>' +
      "    </span>" +
      "  </a>" +
      '  <nav class="site-nav" aria-label="Primary navigation">' +
      navLinksHtml +
      "  </nav>" +
      '  <div class="site-header__actions">' +
      '    <button type="button" class="menu-toggle" id="menu-toggle-btn" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-drawer">' +
      ICONS.menu +
      "    </button>" +
      "  </div>" +
      "</div>";

    // Header logo graceful fallback (hide broken img, keep business name visible on all screens)
    const headerImg = headerHost.querySelector("[data-header-logo]");
    const brandLink = headerHost.querySelector(".brand-link");
    if (headerImg) {
      headerImg.addEventListener("error", function () {
        headerImg.classList.add("is-hidden");
        if (brandLink) brandLink.classList.add("brand-link--text-only");
      });
    }

    // Mobile drawer element
    let drawer = document.getElementById("mobile-drawer");
    if (!drawer) {
      drawer = document.createElement("div");
      drawer.id = "mobile-drawer";
      drawer.className = "mobile-drawer";
      drawer.setAttribute("role", "dialog");
      drawer.setAttribute("aria-modal", "true");
      drawer.setAttribute("aria-label", "Navigation menu");
      drawer.setAttribute("aria-hidden", "true");
      drawer.inert = true;
      document.body.appendChild(drawer);
    } else if (!drawer.classList.contains("is-open")) {
      drawer.setAttribute("aria-hidden", "true");
      drawer.inert = true;
    }

    drawer.innerHTML =
      '<div class="mobile-drawer__backdrop" data-drawer-close="1"></div>' +
      '<div class="mobile-drawer__panel">' +
      '  <div class="mobile-drawer__head">' +
      '    <span class="mobile-drawer__brand">' +
      '      <img class="brand-link__img brand-link__img--sm" src="' +
      escapeHtml(DATA.logo.header) +
      '" alt="' +
      escapeHtml(DATA.logo.alt) +
      '" width="40" height="40">' +
      '      <span class="brand-link__wordmark">' +
      escapeHtml(DATA.businessName) +
      "</span>" +
      "    </span>" +
      '    <button type="button" class="mobile-drawer__close" data-drawer-close="1" aria-label="Close navigation menu">' +
      ICONS.close +
      "    </button>" +
      "  </div>" +
      '  <nav class="mobile-drawer__nav" aria-label="Mobile navigation">' +
      mobileLinksHtml +
      "  </nav>" +
      '  <div class="mobile-drawer__footer">' +
      '    <button type="button" class="btn btn--primary" data-open-enquiry-modal="1">' +
      "      <span>Send Email Enquiry</span>" +
      "    </button>" +
      '    <a class="btn btn--secondary" href="tel:' +
      DATA.phones.main.tel +
      '">' +
      ICONS.phone +
      "      <span>Call " +
      escapeHtml(DATA.phones.main.display) +
      "</span>" +
      "    </a>" +
      '    <a class="btn btn--secondary" href="tel:' +
      DATA.phones.secondary.tel +
      '">' +
      ICONS.phone +
      "      <span>Call " +
      escapeHtml(DATA.phones.secondary.display) +
      "</span>" +
      "    </a>" +
      "  </div>" +
      "</div>";

    const openBtn = document.getElementById("menu-toggle-btn");
    const closeBtns = drawer.querySelectorAll("[data-drawer-close]");
    const drawerNavLinks = drawer.querySelectorAll(".mobile-drawer__link");

    function openDrawer() {
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      drawer.inert = false;
      document.body.style.overflow = "hidden";
      openBtn.setAttribute("aria-expanded", "true");
      const firstClose = drawer.querySelector(".mobile-drawer__close");
      if (firstClose) firstClose.focus();
    }

    function closeDrawer(restoreFocus) {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      drawer.inert = true;
      document.body.style.overflow = "";
      openBtn.setAttribute("aria-expanded", "false");
      if (restoreFocus !== false && openBtn) {
        openBtn.focus();
      }
    }

    closeMobileDrawerFn = closeDrawer;
    openBtn.addEventListener("click", openDrawer);
    closeBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        closeDrawer(true);
      });
    });
    drawerNavLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        closeDrawer(false);
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer(true);
      }
    });
  }

  // Render Global Footer
  function renderFooter() {
    const footerHost = document.getElementById("site-footer");
    if (!footerHost) return;

    const year = new Date().getFullYear();
    const addressLinesHtml = formatAddressLinesHtml();
    const otherBranchesText = DATA.otherBranchesLine || "";

    const hoursHtml = DATA.hours.rows
      .map(function (r) {
        return (
          "<li><strong>" +
          escapeHtml(r.label) +
          ":</strong> " +
          escapeHtml(r.time) +
          "</li>"
        );
      })
      .join("");

    const quickLinksHtml = NAV_ITEMS.map(function (item) {
      return '<a href="' + item.href + '">' + escapeHtml(item.label) + "</a>";
    }).join("");

    footerHost.className = "site-footer";
    footerHost.innerHTML =
      '<div class="site-footer__pattern" aria-hidden="true"></div>' +
      '<div class="container site-footer__inner">' +
      '  <div class="footer-lotus" aria-hidden="true">' +
      ICONS.lotus +
      "  </div>" +
      '  <div class="footer-grid">' +
      "    <div>" +
      '      <div class="footer-brand">' +
      '        <img class="footer-brand__logo" src="' +
      escapeHtml(DATA.logo.header) +
      '" alt="' +
      escapeHtml(DATA.logo.alt) +
      '" width="64" height="64" loading="lazy" decoding="async" data-footer-logo="1">' +
      '        <h2 class="footer-col__title">' +
      escapeHtml(DATA.businessName) +
      "</h2>" +
      "      </div>" +
      "      <p>" +
      escapeHtml(DATA.tagline) +
      " Women's tailoring, Aari work, machine embroidery, and hands-on tailoring classes in Pollachi.</p>" +
      "    </div>" +
      "    <div>" +
      '      <h2 class="footer-col__title">Visit us</h2>' +
      '      <p class="footer-address">' +
      addressLinesHtml +
      "</p>" +
      (otherBranchesText
        ? '<p class="footer-branches-note">' + escapeHtml(otherBranchesText) + "</p>"
        : "") +
      "    </div>" +
      "    <div>" +
      '      <h2 class="footer-col__title">Contact</h2>' +
      '      <ul class="footer-list">' +
      '        <li class="phone-inline-row">Main: <a class="tabular-nums" href="tel:' +
      DATA.phones.main.tel +
      '">' +
      escapeHtml(DATA.phones.main.display) +
      '</a> <a class="phone-wa-icon phone-wa-icon--light" href="' +
      buildWhatsAppUrl(undefined, DATA.phones.main.wa) +
      '" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp with main number ' +
      escapeHtml(DATA.phones.main.display) +
      '" title="WhatsApp">' +
      ICONS.whatsapp +
      "</a></li>" +
      '        <li class="phone-inline-row">Secondary: <a class="tabular-nums" href="tel:' +
      DATA.phones.secondary.tel +
      '">' +
      escapeHtml(DATA.phones.secondary.display) +
      '</a> <a class="phone-wa-icon phone-wa-icon--light" href="' +
      buildWhatsAppUrl(undefined, DATA.phones.secondary.wa) +
      '" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp with secondary number ' +
      escapeHtml(DATA.phones.secondary.display) +
      '" title="WhatsApp">' +
      ICONS.whatsapp +
      "</a></li>" +
      (DATA.email
        ? '        <li>Email: <a href="mailto:' +
          escapeHtml(DATA.email) +
          '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(DATA.email) +
          "</a></li>"
        : "") +
      "      </ul>" +
      "    </div>" +
      "    <div>" +
      '      <h2 class="footer-col__title">Opening hours</h2>' +
      '      <ul class="footer-list">' +
      hoursHtml +
      "        <li>" +
      escapeHtml(DATA.hours.holidayPolicy) +
      "</li>" +
      "      </ul>" +
      "    </div>" +
      "  </div>" +
      '  <div class="footer-quick-row">' +
      '    <nav class="footer-quick-links" aria-label="Footer quick links">' +
      quickLinksHtml +
      "    </nav>" +
      '    <div class="btn-group">' +
      '      <a class="btn btn--ghost-light btn--sm" href="' +
      escapeHtml(DATA.social.instagram) +
      '" target="_blank" rel="noopener noreferrer">' +
      ICONS.instagram +
      "        <span>Instagram</span>" +
      "      </a>" +
      '      <a class="btn btn--ghost-light btn--sm" href="' +
      escapeHtml(DATA.social.youtube) +
      '" target="_blank" rel="noopener noreferrer">' +
      ICONS.youtube +
      "        <span>YouTube</span>" +
      "      </a>" +
      "    </div>" +
      "  </div>" +
      '  <div class="footer-bottom">' +
      "    <span>&copy; " +
      year +
      " " +
      escapeHtml(DATA.businessName) +
      ". All rights reserved.</span>" +
      "    <span>" +
      escapeHtml(DATA.credit) +
      "</span>" +
      "  </div>" +
      "</div>";

    const footerLogo = footerHost.querySelector("[data-footer-logo]");
    if (footerLogo) {
      footerLogo.addEventListener("error", function () {
        footerLogo.classList.add("is-hidden");
      });
    }
  }

  // Render Floating WhatsApp, Mobile Call Button & Accessible Call Chooser Modal
  function renderFloatingActions() {
    const waFab = document.createElement("a");
    waFab.className = "fab-wa";
    waFab.href = buildWhatsAppUrl();
    waFab.target = "_blank";
    waFab.rel = "noopener noreferrer";
    waFab.setAttribute("aria-label", "Enquire on WhatsApp");
    waFab.innerHTML = ICONS.whatsapp + "<span>WhatsApp</span>";
    document.body.appendChild(waFab);

    const callFab = document.createElement("button");
    callFab.type = "button";
    callFab.className = "fab-call";
    callFab.setAttribute("aria-label", "Call Grace Designer Pollachi");
    callFab.setAttribute("data-open-call-modal", "1");
    callFab.innerHTML = ICONS.phone + "<span>Call</span>";
    document.body.appendChild(callFab);

    const modal = document.createElement("div");
    modal.id = "call-chooser-modal";
    modal.className = "call-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-hidden", "true");
    modal.setAttribute("aria-labelledby", "call-modal-title");
    modal.innerHTML =
      '<div class="call-modal__card">' +
      '  <div class="call-modal__head">' +
      '    <h2 id="call-modal-title" style="margin:0;font-size:1.3rem;">Call ' +
      escapeHtml(DATA.businessName) +
      "</h2>" +
      '    <button type="button" class="lightbox__close" data-close-call-modal="1" aria-label="Close call options">' +
      ICONS.close +
      "    </button>" +
      "  </div>" +
      '  <p style="font-size:0.94rem;color:var(--color-text-muted);margin-bottom:1rem;">Choose a studio phone number to call:</p>' +
      '  <div class="call-modal__options">' +
      '    <a class="call-option tabular-nums" href="tel:' +
      DATA.phones.main.tel +
      '"><span>Main: ' +
      escapeHtml(DATA.phones.main.display) +
      "</span>" +
      ICONS.phone +
      "</a>" +
      '    <a class="call-option tabular-nums" href="tel:' +
      DATA.phones.secondary.tel +
      '"><span>Secondary: ' +
      escapeHtml(DATA.phones.secondary.display) +
      "</span>" +
      ICONS.phone +
      "</a>" +
      "  </div>" +
      "</div>";
    document.body.appendChild(modal);

    let lastTrigger = null;

    function getCallFocusables() {
      return Array.prototype.slice.call(
        modal.querySelectorAll('button:not([disabled]), a[href]')
      );
    }

    function openCallModal(trigger) {
      lastTrigger = trigger || null;
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      const firstLink = modal.querySelector("a.call-option");
      if (firstLink) firstLink.focus();
    }

    function closeCallModal() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
      lastTrigger = null;
    }

    document.addEventListener("click", function (e) {
      const target = e.target && e.target.closest ? e.target : null;
      if (!target && e.target !== modal) return;
      const opener = target ? target.closest("[data-open-call-modal]") : null;
      if (opener) {
        e.preventDefault();
        openCallModal(opener);
        return;
      }
      if ((target && target.closest("[data-close-call-modal]")) || e.target === modal) {
        if (modal.classList.contains("is-open")) {
          closeCallModal();
        }
      }
    });

    document.addEventListener("keydown", function (e) {
      if (!modal.classList.contains("is-open")) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeCallModal();
        return;
      }
      if (e.key === "Tab") {
        const focusables = getCallFocusables();
        if (!focusables.length) return;
        const firstEl = focusables[0];
        const lastEl = focusables[focusables.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === firstEl || !modal.contains(document.activeElement)) {
            e.preventDefault();
            lastEl.focus();
          }
        } else if (document.activeElement === lastEl || !modal.contains(document.activeElement)) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    });
  }

  // Fill Reusable Dynamic Slots Across Pages
  function populateCommonBindings() {
    // WhatsApp links with optional custom message via data-wa-message
    document.querySelectorAll("[data-wa-link]").forEach(function (el) {
      const msg = el.getAttribute("data-wa-message") || DATA.defaultWhatsAppMessage;
      el.setAttribute("href", buildWhatsAppUrl(msg));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    });

    // Simple text tokens
    document.querySelectorAll("[data-bind]").forEach(function (el) {
      const key = el.getAttribute("data-bind");
      const map = {
        businessName: DATA.businessName,
        tagline: DATA.tagline,
        ownerName: DATA.ownerName,
        ownerRole: DATA.ownerRole,
        speciality: DATA.speciality,
        customersServed: DATA.customersServed,
        priceNote: DATA.priceNote,
        serviceArea: DATA.serviceArea,
        mainPhone: DATA.phones.main.display,
        secondaryPhone: DATA.phones.secondary.display,
        email: DATA.email || "",
        holidayPolicy: DATA.hours.holidayPolicy,
        festivalNote: DATA.hours.festivalNote,
        classesIntro: DATA.classes.intro,
        classesContactMessage: DATA.classes.contactMessage,
        instagramHandle: DATA.social.instagramHandle,
        youtubeHandle: DATA.social.youtubeHandle
      };
      if (Object.prototype.hasOwnProperty.call(map, key)) {
        el.textContent = map[key];
      }
    });

    // Email links
    document.querySelectorAll("[data-email-link]").forEach(function (el) {
      if (!DATA.email) return;
      el.setAttribute("href", "mailto:" + DATA.email);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
      if (!el.dataset.keepLabel) el.textContent = DATA.email;
    });

    // Phone links
    document.querySelectorAll("[data-phone-main]").forEach(function (el) {
      el.setAttribute("href", "tel:" + DATA.phones.main.tel);
      if (!el.dataset.keepLabel) el.textContent = DATA.phones.main.display;
    });
    document.querySelectorAll("[data-phone-secondary]").forEach(function (el) {
      el.setAttribute("href", "tel:" + DATA.phones.secondary.tel);
      if (!el.dataset.keepLabel) el.textContent = DATA.phones.secondary.display;
    });

    // Small WhatsApp icon links next to phone numbers (Contact page)
    document.querySelectorAll("[data-wa-main]").forEach(function (el) {
      el.setAttribute("href", buildWhatsAppUrl(undefined, DATA.phones.main.wa));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
      el.innerHTML = ICONS.whatsapp;
    });
    document.querySelectorAll("[data-wa-secondary]").forEach(function (el) {
      el.setAttribute("href", buildWhatsAppUrl(undefined, DATA.phones.secondary.wa));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
      el.innerHTML = ICONS.whatsapp;
    });

    // Social links
    document.querySelectorAll("[data-social-instagram]").forEach(function (el) {
      el.setAttribute("href", DATA.social.instagram);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    });
    document.querySelectorAll("[data-social-youtube]").forEach(function (el) {
      el.setAttribute("href", DATA.social.youtube);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    });

    // Short address line on Home page
    document.querySelectorAll("[data-short-address-wrap]").forEach(function (wrap) {
      const addr = DATA.address || {};
      const textNode = wrap.querySelector("[data-short-address]");
      if (DATA.showAddress && addr.shortLine && textNode) {
        textNode.textContent = addr.shortLine;
        wrap.classList.remove("is-hidden");
      } else {
        wrap.classList.add("is-hidden");
      }
    });

    // Locations strip: main shop full address ("Visit us") + smaller muted other branches line
    const addressLinesHtml = formatAddressLinesHtml();
    const otherBranchesText = DATA.otherBranchesLine || "";
    document.querySelectorAll("[data-locations-strip]").forEach(function (host) {
      host.classList.add("locations-strip--single");
      host.innerHTML =
        '<div class="location-pill-card location-pill-card--main">' +
        '  <span class="location-pill-card__icon">' +
        ICONS.pin +
        "</span>" +
        "  <div>" +
        '    <div class="location-pill-card__name">Visit us</div>' +
        '    <div class="location-pill-card__address">' +
        addressLinesHtml +
        "</div>" +
        "  </div>" +
        "</div>" +
        (otherBranchesText
          ? '<p class="location-other-branches">' + escapeHtml(otherBranchesText) + "</p>"
          : "");
    });

    // Stitch dividers
    document.querySelectorAll("[data-stitch-divider]").forEach(function (host) {
      host.className = "stitch-divider";
      host.setAttribute("aria-hidden", "true");
      host.innerHTML =
        '<span class="stitch-divider__line"></span>' +
        '<span class="stitch-divider__icon">' +
        ICONS.needle +
        "</span>" +
        '<span class="stitch-divider__line"></span>';
    });

    // Lotus ornaments above section heads
    document.querySelectorAll("[data-lotus-ornament]").forEach(function (host) {
      host.className = "section-head__lotus";
      host.setAttribute("aria-hidden", "true");
      host.innerHTML = ICONS.lotus;
    });
  }

  // Render Service Cards
  function renderServiceCards(host, items) {
    host.innerHTML = items
      .map(function (service, idx) {
        const mediaHtml = service.photo
          ? '<div class="service-card__media">' +
            renderPhotoSlotMarkup({
              file: service.photo,
              alt: service.name + " at " + DATA.businessName,
              width: 600,
              height: 450,
              aspectClass: "photo-slot--landscape",
              eager: idx < 4
            }) +
            "</div>"
          : "";

        return (
          '<article class="service-card reveal">' +
          mediaHtml +
          '  <div class="service-card__top">' +
          '    <span class="service-card__icon">' +
          getServiceIcon(service.icon) +
          "</span>" +
          '    <span class="swatch-tag" aria-label="Starting from ' +
          escapeHtml(service.priceDisplay) +
          '"><span class="swatch-tag__hole" aria-hidden="true"></span>From ' +
          escapeHtml(service.priceDisplay) +
          "</span>" +
          "  </div>" +
          '  <h3 class="service-card__title">' +
          escapeHtml(service.name) +
          "</h3>" +
          '  <p class="service-card__desc">' +
          escapeHtml(service.description) +
          "</p>" +
          '  <div class="service-card__foot">' +
          '    <button type="button" class="btn btn--secondary btn--sm" data-open-enquiry-modal="1" data-enquiry-type="Stitching order" data-enquiry-service="' +
          escapeHtml(service.name) +
          '">' +
          "      <span>Enquire about this</span>" +
          "    </button>" +
          "  </div>" +
          "</article>"
        );
      })
      .join("");
    attachImageFallbacks(host);
  }

  // Render Shop Collection Cards
  function renderShopCollection(host) {
    host.innerHTML = DATA.shopCollection
      .map(function (item, idx) {
        const selectValue = "Shop: " + item.name;
        const mediaHtml = item.photo
          ? '<div class="service-card__media">' +
            renderPhotoSlotMarkup({
              file: item.photo,
              alt: item.name + " available at " + DATA.businessName,
              width: 800,
              height: 1000,
              aspectClass: "photo-slot--portrait",
              eager: idx < 5
            }) +
            "</div>"
          : "";
        const priceTagHtml = item.priceDisplay
          ? '<span class="swatch-tag" aria-label="Starting from ' +
            escapeHtml(item.priceDisplay) +
            '"><span class="swatch-tag__hole" aria-hidden="true"></span>From ' +
            escapeHtml(item.priceDisplay) +
            "</span>"
          : '<span class="swatch-tag"><span class="swatch-tag__hole" aria-hidden="true"></span>In Store</span>';

        return (
          '<article class="service-card reveal">' +
          mediaHtml +
          '  <div class="service-card__top">' +
          '    <span class="service-card__icon">' +
          ICONS.dress +
          "</span>" +
          "    " +
          priceTagHtml +
          "  </div>" +
          '  <h3 class="service-card__title">' +
          escapeHtml(item.name) +
          "</h3>" +
          '  <p class="service-card__desc">' +
          escapeHtml(item.description) +
          "</p>" +
          '  <div class="service-card__foot">' +
          '    <button type="button" class="btn btn--secondary btn--sm" data-open-enquiry-modal="1" data-enquiry-type="Shop / boutique purchase" data-enquiry-service="' +
          escapeHtml(selectValue) +
          '">' +
          "      <span>Enquire to buy</span>" +
          "    </button>" +
          "  </div>" +
          "</article>"
        );
      })
      .join("");
    attachImageFallbacks(host);
  }

  // Render Tape-Measure Process Steps
  function renderProcessSteps() {
    document.querySelectorAll("[data-process-steps]").forEach(function (host) {
      host.innerHTML = DATA.processSteps
        .map(function (step) {
          return (
            '<div class="tape-step reveal">' +
            '  <div class="tape-step__marker tabular-nums">' +
            escapeHtml(step.number) +
            "</div>" +
            '  <h3 class="tape-step__title">' +
            escapeHtml(step.title) +
            "</h3>" +
            '  <p class="tape-step__desc">' +
            escapeHtml(step.description) +
            "</p>" +
            "</div>"
          );
        })
        .join("");
    });
  }

  // Render Hero Media Frame & Overlapping Circular Logo
  function initHero() {
    const heroPhotoHost = document.getElementById("hero-photo-slot");
    const frameWrap = heroPhotoHost
      ? heroPhotoHost.closest(".hero__frame-wrap")
      : document.querySelector(".hero__frame-wrap");
    const hasHeroPhoto = Boolean(
      DATA.heroPhoto && typeof DATA.heroPhoto.file === "string" && DATA.heroPhoto.file.trim()
    );

    if (frameWrap) {
      frameWrap.classList.toggle("is-hidden", !hasHeroPhoto);
    }

    if (heroPhotoHost) {
      if (hasHeroPhoto) {
        heroPhotoHost.innerHTML = renderPhotoSlotMarkup({
          file: DATA.heroPhoto.file,
          alt: DATA.heroPhoto.alt,
          width: DATA.heroPhoto.width,
          height: DATA.heroPhoto.height,
          aspectClass: "photo-slot--hero",
          icon: "dress",
          title: "Studio Craftsmanship",
          eager: true
        });
        attachImageFallbacks(heroPhotoHost);
      } else {
        heroPhotoHost.innerHTML = "";
      }
    }

    const sprigTop = document.getElementById("hero-sprig-top");
    const sprigBottom = document.getElementById("hero-sprig-bottom");
    if (sprigTop) sprigTop.innerHTML = ICONS.sprig;
    if (sprigBottom) sprigBottom.innerHTML = ICONS.sprig;
  }

  // Global Site-Wide Page Video Background Controller (Inner Pages)
  let siteVideoController = null;
  let cleanupSiteVideoBg = null;

  function initSiteVideoBackground() {
    if (cleanupSiteVideoBg) {
      cleanupSiteVideoBg();
      cleanupSiteVideoBg = null;
    }

    const page = document.body.dataset.page || "home";
    // Home renders a dedicated playing video inside every section band.
    if (page === "home") return;

    const servicesBgImg =
      typeof DATA.servicesBackgroundImage === "string"
        ? DATA.servicesBackgroundImage.trim()
        : "";
    const reviewsBgImg =
      typeof DATA.reviewsBackgroundImage === "string"
        ? DATA.reviewsBackgroundImage.trim()
        : "";
    const shopBgImg =
      typeof DATA.shopBackgroundImage === "string"
        ? DATA.shopBackgroundImage.trim()
        : "";
    const classesBgImg =
      typeof DATA.classesBackgroundImage === "string"
        ? DATA.classesBackgroundImage.trim()
        : "";
    const customOrdersBgImg =
      typeof DATA.customOrdersBackgroundImage === "string"
        ? DATA.customOrdersBackgroundImage.trim()
        : "";
    const galleryBgImg =
      typeof DATA.galleryBackgroundImage === "string" ? DATA.galleryBackgroundImage.trim() : "";
    const aboutBgImg =
      typeof DATA.aboutBackgroundImage === "string" ? DATA.aboutBackgroundImage.trim() : "";

    const PAGE_MEDIA_MAP = {
      services: servicesBgImg
        ? { video: "", poster: servicesBgImg }
        : { video: DATA.craftVideo, poster: DATA.craftPoster },
      shop: shopBgImg
        ? { video: "", poster: shopBgImg }
        : { video: DATA.heroVideo, poster: DATA.heroVideoPoster },
      reviews: reviewsBgImg
        ? { video: "", poster: reviewsBgImg }
        : { video: DATA.heroVideo, poster: DATA.heroVideoPoster },
      "custom-orders": customOrdersBgImg
        ? { video: "", poster: customOrdersBgImg }
        : { video: DATA.craftVideo, poster: DATA.craftPoster },
      gallery: galleryBgImg
        ? { video: "", poster: galleryBgImg }
        : { video: DATA.classesVideo, poster: DATA.classesPoster },
      classes: classesBgImg
        ? { video: "", poster: classesBgImg }
        : { video: DATA.classesVideo, poster: DATA.classesPoster },
      about: aboutBgImg
        ? { video: "", poster: aboutBgImg }
        : { video: DATA.ctaVideo, poster: DATA.ctaPoster },
      contact: { video: DATA.ctaVideo, poster: DATA.ctaPoster }
    };

    const chosen = PAGE_MEDIA_MAP[page] || {
      video: DATA.heroVideo,
      poster: DATA.heroVideoPoster
    };
    const videoSrc = typeof chosen.video === "string" ? chosen.video.trim() : "";
    const posterSrc = typeof chosen.poster === "string" ? chosen.poster.trim() : "";

    if (!videoSrc && !posterSrc) return;

    const reducedMotionQuery = window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;

    function isPosterOnly() {
      const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      const saveData = Boolean(connection && connection.saveData);
      const slowNet = Boolean(
        connection &&
          (connection.effectiveType === "slow-2g" || connection.effectiveType === "2g")
      );
      const prefersReduced = reducedMotionQuery ? reducedMotionQuery.matches : false;
      return prefersReduced || saveData || slowNet;
    }

    const host = document.createElement("div");
    host.className = "site-video-bg";
    host.setAttribute("aria-hidden", "true");
    document.body.prepend(host);

    if (posterSrc) {
      const posterImg = document.createElement("img");
      posterImg.className = "site-video-bg__poster";
      posterImg.alt = "";
      posterImg.setAttribute("aria-hidden", "true");
      posterImg.decoding = "async";
      posterImg.setAttribute("fetchpriority", "high");
      posterImg.addEventListener("error", function () {
        if (posterImg.parentNode) posterImg.parentNode.removeChild(posterImg);
      });
      posterImg.src = posterSrc;
      host.appendChild(posterImg);
    }

    let video = null;
    let bandActive = false;
    let destroyed = false;
    let videoDelayTimer = null;

    function syncPlayback() {
      if (!video || destroyed) return;
      if (document.hidden || isPosterOnly() || bandActive) {
        if (!video.paused) video.pause();
      } else if (video.paused) {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(function () {});
        }
      }
    }

    function ensureVideo() {
      if (destroyed || video || !videoSrc || isPosterOnly()) return;
      video = document.createElement("video");
      video.className = "site-video-bg__media";
      video.muted = true;
      video.defaultMuted = true;
      video.loop = true;
      video.autoplay = true;
      video.playsInline = true;
      video.setAttribute("muted", "");
      video.setAttribute("loop", "");
      video.setAttribute("autoplay", "");
      video.setAttribute("playsinline", "");
      video.setAttribute("preload", "metadata");
      video.setAttribute("aria-hidden", "true");

      video.addEventListener("canplay", syncPlayback);
      video.addEventListener("playing", function () {
        host.classList.add("is-video-playing");
      });
      video.addEventListener("pause", function () {
        if (document.hidden || isPosterOnly()) {
          host.classList.remove("is-video-playing");
        }
      });
      video.addEventListener("error", function () {
        host.classList.remove("is-video-playing");
        if (video && video.parentNode) video.parentNode.removeChild(video);
        video = null;
      });

      video.src = videoSrc;
      host.appendChild(video);
      syncPlayback();
    }

    // Show instant poster immediately and defer heavy MP4 download until after paint
    if (videoSrc && !isPosterOnly()) {
      videoDelayTimer = window.setTimeout(ensureVideo, 450);
    }

    document.addEventListener("visibilitychange", syncPlayback);
    function handleEnvChange() {
      ensureVideo();
      syncPlayback();
    }
    if (reducedMotionQuery && typeof reducedMotionQuery.addEventListener === "function") {
      reducedMotionQuery.addEventListener("change", handleEnvChange);
    }

    siteVideoController = {
      setBandActive: function (active) {
        bandActive = Boolean(active);
        syncPlayback();
      }
    };

    cleanupSiteVideoBg = function () {
      destroyed = true;
      if (videoDelayTimer) {
        window.clearTimeout(videoDelayTimer);
        videoDelayTimer = null;
      }
      document.removeEventListener("visibilitychange", syncPlayback);
      if (reducedMotionQuery && typeof reducedMotionQuery.removeEventListener === "function") {
        reducedMotionQuery.removeEventListener("change", handleEnvChange);
      }
      if (video) {
        try {
          video.pause();
          video.removeAttribute("src");
          video.load();
        } catch (_err) {}
        video = null;
      }
      if (host.parentNode) host.parentNode.removeChild(host);
      siteVideoController = null;
    };
  }

  let cleanupVideoBands = null;

  // Full-Width Decorative Video Bands (All Home Sections Cycling the 4 Studio Videos)
  function initVideoBands() {
    if (cleanupVideoBands) {
      cleanupVideoBands();
      cleanupVideoBands = null;
    }

    const bandEls = Array.prototype.slice.call(document.querySelectorAll("[data-video-band]"));
    if (!bandEls.length) return;

    const reducedMotionQuery = window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;

    function isPosterOnlyMode() {
      const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      const saveData = Boolean(connection && connection.saveData);
      const slowNet = Boolean(
        connection &&
          (connection.effectiveType === "slow-2g" || connection.effectiveType === "2g")
      );
      const prefersReduced = reducedMotionQuery ? reducedMotionQuery.matches : false;
      return prefersReduced || saveData || slowNet;
    }

    const heroBgImg =
      typeof DATA.heroBackgroundImage === "string" ? DATA.heroBackgroundImage.trim() : "";
    const shopBgImg =
      typeof DATA.shopBackgroundImage === "string" ? DATA.shopBackgroundImage.trim() : "";
    const classesBgImg =
      typeof DATA.classesBackgroundImage === "string" ? DATA.classesBackgroundImage.trim() : "";
    const customOrdersBgImg =
      typeof DATA.customOrdersBackgroundImage === "string" ? DATA.customOrdersBackgroundImage.trim() : "";
    const galleryBgImg =
      typeof DATA.galleryBackgroundImage === "string" ? DATA.galleryBackgroundImage.trim() : "";
    const heroV = typeof DATA.heroVideo === "string" ? DATA.heroVideo.trim() : "";
    const heroP = typeof DATA.heroVideoPoster === "string" ? DATA.heroVideoPoster.trim() : "";
    const craftV = typeof DATA.craftVideo === "string" ? DATA.craftVideo.trim() : "";
    const craftP = typeof DATA.craftPoster === "string" ? DATA.craftPoster.trim() : "";
    const classesV = typeof DATA.classesVideo === "string" ? DATA.classesVideo.trim() : "";
    const classesP = typeof DATA.classesPoster === "string" ? DATA.classesPoster.trim() : "";
    const ctaV = typeof DATA.ctaVideo === "string" ? DATA.ctaVideo.trim() : "";
    const ctaP = typeof DATA.ctaPoster === "string" ? DATA.ctaPoster.trim() : "";

    const BAND_CONFIG = {
      hero: heroBgImg ? { video: "", poster: heroBgImg } : { video: heroV, poster: heroP },
      services: { video: craftV, poster: craftP },
      process: customOrdersBgImg ? { video: "", poster: customOrdersBgImg } : { video: ctaV, poster: ctaP },
      craft: { video: craftV, poster: craftP },
      lookbook: galleryBgImg ? { video: "", poster: galleryBgImg } : { video: classesV, poster: classesP },
      classes: classesBgImg ? { video: "", poster: classesBgImg } : { video: classesV, poster: classesP },
      shop: shopBgImg ? { video: "", poster: shopBgImg } : { video: heroV, poster: heroP },
      social: { video: craftV, poster: craftP },
      reviews: { video: classesV, poster: classesP },
      cta: { video: ctaV, poster: ctaP }
    };

    const entries = [];

    function updateBandFallbackState(entry) {
      const posterOnly = isPosterOnlyMode();
      let useFallback = false;

      if (posterOnly) {
        useFallback = entry.posterState === "none" || entry.posterState === "error";
      } else if (entry.videoState === "error") {
        useFallback = true;
      } else if (entry.videoState === "none") {
        useFallback = entry.posterState === "none" || entry.posterState === "error";
      } else if (entry.posterState === "error" && entry.videoState !== "ready") {
        useFallback = true;
      }

      entry.section.classList.toggle("video-band--fallback", useFallback);
    }

    function ensureVideoElement(entry) {
      if (entry.video || !entry.videoSrc || entry.videoState === "error" || isPosterOnlyMode()) {
        return;
      }

      const video = document.createElement("video");
      video.className = "video-band__media";
      video.muted = true;
      video.defaultMuted = true;
      video.loop = true;
      video.autoplay = true;
      video.playsInline = true;
      video.setAttribute("muted", "");
      video.setAttribute("loop", "");
      video.setAttribute("autoplay", "");
      video.setAttribute("playsinline", "");
      video.setAttribute("preload", entry.key === "hero" ? "auto" : "metadata");
      video.setAttribute("aria-hidden", "true");

      video.addEventListener("loadeddata", function () {
        entry.videoState = "ready";
        entry.section.classList.add("is-video-playing");
        updateBandFallbackState(entry);
      });

      video.addEventListener("canplay", function () {
        entry.videoState = "ready";
        entry.section.classList.add("is-video-playing");
        updateBandFallbackState(entry);
        reconcileActiveVideo();
      });

      video.addEventListener("playing", function () {
        entry.section.classList.add("is-video-playing");
      });

      video.addEventListener("pause", function () {
        if (document.hidden || isPosterOnlyMode()) {
          entry.section.classList.remove("is-video-playing");
        }
      });

      video.addEventListener("error", function () {
        entry.videoState = "error";
        entry.inView = false;
        entry.section.classList.remove("is-video-playing");
        if (video.parentNode) video.parentNode.removeChild(video);
        entry.video = null;
        updateBandFallbackState(entry);
        reconcileActiveVideo();
      });

      entry.video = video;
      entry.bgHost.insertBefore(video, entry.overlayEl);
    }

    function loadVideoSourceIfNear(entry) {
      if (!entry.videoSrc || entry.videoState === "error" || isPosterOnlyMode()) return;
      ensureVideoElement(entry);
      if (!entry.video || entry.videoLoaded) return;
      entry.videoLoaded = true;
      entry.video.setAttribute("preload", entry.key === "hero" ? "auto" : "metadata");
      entry.video.src = entry.videoSrc;
      if (typeof entry.video.load === "function") {
        entry.video.load();
      }
    }

    function pauseEntry(entry) {
      if (entry.video && !entry.video.paused) {
        entry.video.pause();
      }
    }

    function playEntry(entry) {
      if (!entry.video || entry.videoState === "error") return;
      if (!entry.videoLoaded) {
        loadVideoSourceIfNear(entry);
      }
      if (entry.video.paused) {
        const playPromise = entry.video.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(function () {});
        }
      }
    }

    function reconcileActiveVideo() {
      const posterOnly = isPosterOnlyMode();
      const hidden = Boolean(document.hidden);

      if (posterOnly || hidden) {
        entries.forEach(pauseEntry);
        if (siteVideoController) siteVideoController.setBandActive(false);
        return;
      }

      let anyPlaying = false;
      entries.forEach(function (entry) {
        if (entry.inView && entry.videoSrc && entry.videoState !== "error") {
          anyPlaying = true;
          playEntry(entry);
        } else {
          pauseEntry(entry);
        }
      });

      if (siteVideoController) siteVideoController.setBandActive(anyPlaying);
    }

    bandEls.forEach(function (section) {
      const key = section.getAttribute("data-video-band") || "";
      const config = BAND_CONFIG[key] || { video: "", poster: "" };
      const bgHost = section.querySelector(".video-band__bg");
      const fallbackIcon = section.querySelector(".video-band__fallback-icon");
      if (!bgHost) return;

      if (fallbackIcon) {
        fallbackIcon.innerHTML = ICONS.needle;
      }

      const overlayEl = document.createElement("div");
      overlayEl.className = "video-band__overlay";
      bgHost.appendChild(overlayEl);

      const entry = {
        key: key,
        section: section,
        bgHost: bgHost,
        overlayEl: overlayEl,
        videoSrc: config.video,
        posterSrc: config.poster,
        posterEl: null,
        posterState: config.poster ? "loading" : "none",
        video: null,
        videoLoaded: false,
        videoState: config.video ? "idle" : "none",
        nearViewport: key === "hero",
        inView: key === "hero",
        ratio: 0
      };

      if (config.poster) {
        const posterImg = document.createElement("img");
        posterImg.className = "video-band__poster";
        posterImg.alt = "";
        posterImg.setAttribute("aria-hidden", "true");
        posterImg.loading = key === "hero" ? "eager" : "lazy";
        posterImg.decoding = "async";
        posterImg.addEventListener("load", function () {
          entry.posterState = "ok";
          updateBandFallbackState(entry);
        });
        posterImg.addEventListener("error", function () {
          entry.posterState = "error";
          if (posterImg.parentNode) posterImg.parentNode.removeChild(posterImg);
          entry.posterEl = null;
          updateBandFallbackState(entry);
        });
        posterImg.src = config.poster;
        entry.posterEl = posterImg;
        bgHost.insertBefore(posterImg, overlayEl);
      }

      if (!isPosterOnlyMode() && entry.videoSrc) {
        ensureVideoElement(entry);
        if (key === "hero") {
          loadVideoSourceIfNear(entry);
        }
      }

      updateBandFallbackState(entry);
      entries.push(entry);
    });

    let preloadObserver = null;
    let playbackObserver = null;

    if ("IntersectionObserver" in window) {
      preloadObserver = new IntersectionObserver(
        function (ioEntries) {
          ioEntries.forEach(function (ioEntry) {
            if (!ioEntry.isIntersecting) return;
            const match = entries.find(function (e) {
              return e.section === ioEntry.target;
            });
            if (match) {
              match.nearViewport = true;
              loadVideoSourceIfNear(match);
              preloadObserver.unobserve(match.section);
            }
          });
        },
        { rootMargin: "220px 0px", threshold: 0 }
      );

      playbackObserver = new IntersectionObserver(
        function (ioEntries) {
          ioEntries.forEach(function (ioEntry) {
            const match = entries.find(function (e) {
              return e.section === ioEntry.target;
            });
            if (!match) return;
            match.inView = ioEntry.isIntersecting;
            match.ratio = ioEntry.intersectionRatio;
            if (match.inView) {
              match.nearViewport = true;
              loadVideoSourceIfNear(match);
            }
          });
          reconcileActiveVideo();
        },
        { threshold: [0, 0.05, 0.25] }
      );

      entries.forEach(function (entry) {
        preloadObserver.observe(entry.section);
        playbackObserver.observe(entry.section);
      });
    } else {
      entries.forEach(function (entry) {
        entry.nearViewport = true;
        entry.inView = true;
        loadVideoSourceIfNear(entry);
      });
    }

    reconcileActiveVideo();
    document.addEventListener("visibilitychange", reconcileActiveVideo);

    function handleEnvironmentChange() {
      entries.forEach(function (entry) {
        if (!isPosterOnlyMode() && entry.nearViewport) {
          loadVideoSourceIfNear(entry);
        }
        updateBandFallbackState(entry);
      });
      reconcileActiveVideo();
    }

    if (reducedMotionQuery && typeof reducedMotionQuery.addEventListener === "function") {
      reducedMotionQuery.addEventListener("change", handleEnvironmentChange);
    }

    cleanupVideoBands = function () {
      if (preloadObserver) preloadObserver.disconnect();
      if (playbackObserver) playbackObserver.disconnect();
      document.removeEventListener("visibilitychange", reconcileActiveVideo);
      if (reducedMotionQuery && typeof reducedMotionQuery.removeEventListener === "function") {
        reducedMotionQuery.removeEventListener("change", handleEnvironmentChange);
      }
      entries.forEach(function (entry) {
        if (entry.video) {
          try {
            entry.video.pause();
            entry.video.removeAttribute("src");
            entry.video.load();
          } catch (_err) {}
          entry.video = null;
        }
      });
    };
  }

  // Render About Page Photo Slots & Conditional Experience
  function initAboutPage() {
    const ownerSlot = document.getElementById("owner-photo-slot");
    if (ownerSlot) {
      ownerSlot.innerHTML =
        renderPhotoSlotMarkup({
          file: DATA.ownerPhoto.file,
          alt: DATA.ownerPhoto.alt,
          width: DATA.ownerPhoto.width,
          height: DATA.ownerPhoto.height,
          aspectClass: "photo-slot--owner",
          icon: "needle",
          title: DATA.ownerName
        }) +
        '<figcaption style="margin-top:0.75rem;font-size:0.94rem;font-weight:600;color:var(--color-heading);text-align:center;">' +
        escapeHtml(DATA.ownerPhoto.caption) +
        "</figcaption>";
      attachImageFallbacks(ownerSlot);
    }

    const aboutLogoHost = document.getElementById("about-logo-lockup");
    if (aboutLogoHost) {
      aboutLogoHost.innerHTML =
        '<img class="about-logo-lockup__img" src="' +
        escapeHtml(DATA.logo.full) +
        '" alt="' +
        escapeHtml(DATA.logo.alt) +
        '" width="108" height="108" loading="lazy" decoding="async">' +
        '<div class="about-logo-lockup__meta">' +
        '  <span class="about-logo-lockup__title">' +
        escapeHtml(DATA.businessName) +
        "</span>" +
        '  <span class="about-logo-lockup__tag">' +
        escapeHtml(DATA.tagline) +
        "</span>" +
        "</div>";
      const aboutLogoImg = aboutLogoHost.querySelector("img");
      if (aboutLogoImg) {
        aboutLogoImg.addEventListener("error", function () {
          aboutLogoHost.innerHTML =
            '<span class="about-logo-lockup__fallback">' +
            escapeHtml(DATA.businessName) +
            "</span>";
        });
      }
    }

    const expEl = document.getElementById("owner-experience-slot");
    if (expEl && DATA.ownerExperienceYears) {
      expEl.textContent = DATA.ownerExperienceYears + " experience in tailoring and embroidery.";
      expEl.classList.remove("is-hidden");
    }

    const shopSection = document.getElementById("our-shop-section");
    const shopGrid = document.getElementById("our-shop-grid");
    if (shopSection && shopGrid) {
      const filledShop = DATA.shopPhotos.filter(function (p) {
        return Boolean(p.file);
      });
      if (filledShop.length === 0) {
        shopSection.classList.add("is-hidden");
      } else {
        shopGrid.innerHTML = filledShop
          .map(function (p) {
            return renderPhotoSlotMarkup({
              file: p.file,
              alt: p.alt,
              width: p.width,
              height: p.height,
              aspectClass: "photo-slot--shop"
            });
          })
          .join("");
        attachImageFallbacks(shopGrid);
      }
    }
  }

  // Render Classes Page Dynamic Data & Optional Photo
  function initClassesPage() {
    const tracksHost = document.getElementById("classes-tracks");
    if (tracksHost) {
      tracksHost.innerHTML = DATA.classes.highlights
        .map(function (item) {
          return (
            '<li class="info-list__item"><span class="info-list__icon">' +
            ICONS.check +
            '</span><div class="class-track-item"><span>' +
            escapeHtml(item) +
            '</span><button type="button" class="btn btn--secondary btn--sm" data-open-enquiry-modal="1" data-enquiry-type="Tailoring class" data-enquiry-service="' +
            escapeHtml(item) +
            '">Join a class</button></div></li>'
          );
        })
        .join("");
    }

    const factsHost = document.getElementById("classes-facts");
    if (factsHost) {
      const optionalFields = [
        { label: "Class fee", value: DATA.classes.classFee },
        { label: "Duration", value: DATA.classes.classDuration },
        { label: "Batch timings", value: DATA.classes.classTimings },
        { label: "Note", value: DATA.classes.certificateNote }
      ].filter(function (f) {
        return Boolean(f.value);
      });

      const allFacts = DATA.classes.facts.concat(optionalFields);
      factsHost.innerHTML = allFacts
        .map(function (f) {
          return (
            '<li class="info-list__item"><span class="info-list__icon">' +
            ICONS.needle +
            "</span><div><strong>" +
            escapeHtml(f.label) +
            ":</strong> " +
            escapeHtml(f.value) +
            "</div></li>"
          );
        })
        .join("");
    }

    const classesPhotoWrap = document.getElementById("classes-photo-wrap");
    if (classesPhotoWrap && DATA.classesPhoto && DATA.classesPhoto.file) {
      classesPhotoWrap.classList.remove("is-hidden");
      classesPhotoWrap.innerHTML = renderPhotoSlotMarkup({
        file: DATA.classesPhoto.file,
        alt: DATA.classesPhoto.alt,
        width: DATA.classesPhoto.width,
        height: DATA.classesPhoto.height,
        aspectClass: "photo-slot--shop"
      });
      attachImageFallbacks(classesPhotoWrap);
    }
  }

  // Render Lookbook Grid + Accessible Lightbox (Home Preview & Gallery Page)
  function initLookbook() {
    const previewHost = document.getElementById("home-lookbook-preview");
    const galleryHost = document.getElementById("gallery-grid");
    const filterHost = document.getElementById("gallery-filters");

    const realItems = DATA.gallery.filter(function (item) {
      return Boolean(item.file);
    });

    // Home Page: 6 tiles (real items first, placeholders only while fewer than 6 real photos exist)
    if (previewHost) {
      const previewItems =
        realItems.length >= 6
          ? realItems.slice(0, 6)
          : realItems.concat(
              DATA.gallery
                .filter(function (item) {
                  return !item.file;
                })
                .slice(0, 6 - realItems.length)
            );
      renderLookbookTiles(previewHost, previewItems);
    }

    // Gallery Page: Category filters + all tiles + accessible lightbox
    if (galleryHost) {
      const categories = ["All"].concat(
        Array.from(
          new Set(
            DATA.gallery.map(function (g) {
              return g.category;
            })
          )
        )
      );

      let activeCategory = "All";

      function getFilteredItems() {
        const base =
          realItems.length >= 6
            ? realItems
            : DATA.gallery; // With <6 real photos, show category placeholders alongside any real ones
        if (activeCategory === "All") return base;
        return base.filter(function (item) {
          return item.category === activeCategory;
        });
      }

      if (filterHost) {
        filterHost.innerHTML = categories
          .map(function (cat) {
            const pressed = cat === activeCategory ? "true" : "false";
            return (
              '<button type="button" class="filter-btn" data-filter-cat="' +
              escapeHtml(cat) +
              '" aria-pressed="' +
              pressed +
              '">' +
              escapeHtml(cat) +
              "</button>"
            );
          })
          .join("");

        filterHost.addEventListener("click", function (e) {
          const btn = e.target && e.target.closest ? e.target.closest("[data-filter-cat]") : null;
          if (!btn) return;
          activeCategory = btn.getAttribute("data-filter-cat");
          filterHost.querySelectorAll(".filter-btn").forEach(function (b) {
            b.setAttribute(
              "aria-pressed",
              b.getAttribute("data-filter-cat") === activeCategory ? "true" : "false"
            );
          });
          renderLookbookTiles(galleryHost, getFilteredItems());
        });
      }

      renderLookbookTiles(galleryHost, getFilteredItems());
    }
  }

  let currentLightboxItems = [];
  let currentLightboxIndex = 0;
  let lightboxTriggerEl = null;

  function renderLookbookTiles(host, items) {
    if (!items.length) {
      host.innerHTML =
        '<div class="info-card prose-center"><p>No items in this category yet. Please check back soon or message us on WhatsApp to see recent work.</p></div>';
      return;
    }

    host.innerHTML = items
      .map(function (item, idx) {
        const aspectClass =
          item.aspect === "landscape" ? "photo-slot--landscape" : "photo-slot--portrait";
        const mediaHtml = renderPhotoSlotMarkup({
          file: item.file,
          alt: item.alt,
          width: item.width,
          height: item.height,
          aspectClass: aspectClass,
          icon: item.category === "Aari work" ? "needle" : "dress",
          title: item.title
        });

        return (
          '<button type="button" class="lookbook-tile reveal is-visible" data-lightbox-index="' +
          idx +
          '" aria-label="View ' +
          escapeHtml(item.title) +
          " in " +
          escapeHtml(item.category) +
          '">' +
          '<div class="lookbook-tile__media">' +
          mediaHtml +
          "</div>" +
          '<div class="lookbook-tile__overlay">' +
          '  <span class="lookbook-tile__title">' +
          escapeHtml(item.title) +
          "</span>" +
          "</div>" +
          "</button>"
        );
      })
      .join("");

    attachImageFallbacks(host);

    host.querySelectorAll("[data-lightbox-index]").forEach(function (tile) {
      tile.addEventListener("click", function () {
        const idx = parseInt(tile.getAttribute("data-lightbox-index"), 10) || 0;
        openLightbox(items, idx, tile);
      });
    });
  }

  function getGalleryServiceName(category) {
    const map = {
      "Bridal blouse": "Bridal blouse",
      "Aari work": "Aari / maggam handwork",
      Blouses: "Blouse stitching",
      "Kurti and chudidhar": "Chudidhar / salwar / kurti stitching",
      "Lehenga and half saree": "Lehenga / half saree",
      Kidswear: "Kidswear"
    };
    return map[category] || "";
  }

  function ensureLightboxModal() {
    let lb = document.getElementById("lookbook-lightbox");
    if (lb) return lb;

    lb = document.createElement("div");
    lb.id = "lookbook-lightbox";
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-hidden", "true");
    lb.setAttribute("aria-labelledby", "lightbox-title");
    lb.innerHTML =
      '<div class="lightbox__dialog">' +
      '  <div class="lightbox__header">' +
      '    <div>' +
      '      <h2 id="lightbox-title" style="margin:0;font-size:1.35rem;"></h2>' +
      "    </div>" +
      '    <button type="button" class="lightbox__close" id="lightbox-close-btn" aria-label="Close lightbox">' +
      ICONS.close +
      "    </button>" +
      "  </div>" +
      '  <div class="lightbox__stage" id="lightbox-stage"></div>' +
      '  <div class="lightbox__controls">' +
      '    <button type="button" class="btn btn--secondary btn--sm" id="lightbox-prev-btn">Previous</button>' +
      '    <span id="lightbox-counter" class="tabular-nums" style="font-size:0.9rem;font-weight:600;color:var(--color-heading);"></span>' +
      '    <button type="button" class="btn btn--secondary btn--sm" id="lightbox-next-btn">Next</button>' +
      "  </div>" +
      '  <div class="lightbox__footer">' +
      '    <button type="button" class="btn btn--primary btn--sm" id="lightbox-enquire-btn" data-enquiry-type="Stitching order">Enquire About This Design</button>' +
      "  </div>" +
      "</div>";
    document.body.appendChild(lb);

    lb.querySelector("#lightbox-close-btn").addEventListener("click", closeLightbox);
    lb.querySelector("#lightbox-prev-btn").addEventListener("click", function () {
      stepLightbox(-1);
    });
    lb.querySelector("#lightbox-next-btn").addEventListener("click", function () {
      stepLightbox(1);
    });
    lb.querySelector("#lightbox-enquire-btn").addEventListener("click", function () {
      const item = currentLightboxItems[currentLightboxIndex];
      const returnTrigger = lightboxTriggerEl;
      const serviceName = item ? getGalleryServiceName(item.category) : "";
      const note = item
        ? "Hi, I would like to enquire about " + item.title + " (" + item.category + ")."
        : "";
      closeLightbox(true);
      if (typeof window.__openGraceEnquiryModal === "function") {
        window.__openGraceEnquiryModal({
          trigger: returnTrigger,
          enquiryType: "Stitching order",
          enquiryService: serviceName,
          enquiryMessage: note
        });
      }
    });
    lb.addEventListener("click", function (e) {
      if (e.target === lb) closeLightbox();
    });

    let touchStartX = null;
    const stageEl = lb.querySelector("#lightbox-stage");
    if (stageEl) {
      stageEl.addEventListener(
        "touchstart",
        function (e) {
          if (e.touches && e.touches.length === 1) {
            touchStartX = e.touches[0].clientX;
          }
        },
        { passive: true }
      );
      stageEl.addEventListener(
        "touchend",
        function (e) {
          if (touchStartX === null || !e.changedTouches || !e.changedTouches.length) return;
          const dx = e.changedTouches[0].clientX - touchStartX;
          touchStartX = null;
          if (Math.abs(dx) > 45) {
            stepLightbox(dx < 0 ? 1 : -1);
          }
        },
        { passive: true }
      );
    }

    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepLightbox(-1);
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        stepLightbox(1);
        return;
      }
      if (e.key === "Tab") {
        const focusables = Array.prototype.slice.call(
          lb.querySelectorAll("button:not([disabled])")
        );
        if (!focusables.length) return;
        const firstEl = focusables[0];
        const lastEl = focusables[focusables.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === firstEl || !lb.contains(document.activeElement)) {
            e.preventDefault();
            lastEl.focus();
          }
        } else if (document.activeElement === lastEl || !lb.contains(document.activeElement)) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    });

    return lb;
  }

  function updateLightboxContent() {
    const lb = ensureLightboxModal();
    const item = currentLightboxItems[currentLightboxIndex];
    if (!item) return;

    lb.querySelector("#lightbox-title").textContent = item.title;
    lb.querySelector("#lightbox-counter").textContent =
      currentLightboxIndex + 1 + " / " + currentLightboxItems.length;

    const prevBtn = lb.querySelector("#lightbox-prev-btn");
    const nextBtn = lb.querySelector("#lightbox-next-btn");
    const hasMultiple = currentLightboxItems.length > 1;
    if (prevBtn) prevBtn.disabled = !hasMultiple;
    if (nextBtn) nextBtn.disabled = !hasMultiple;

    const stage = lb.querySelector("#lightbox-stage");
    if (item.file) {
      stage.innerHTML =
        '<img src="' +
        escapeHtml(item.file) +
        '" alt="' +
        escapeHtml(item.alt) +
        '" width="' +
        item.width +
        '" height="' +
        item.height +
        '" data-fallback-slot="1">';
      attachImageFallbacks(stage);
    } else {
      stage.innerHTML = renderPhotoSlotMarkup({
        file: "",
        alt: item.alt,
        width: item.width,
        height: item.height,
        aspectClass: item.aspect === "landscape" ? "photo-slot--landscape" : "photo-slot--portrait",
        icon: item.category === "Aari work" ? "needle" : "dress",
        title: item.title + " (" + item.category + ")"
      });
    }
  }

  function openLightbox(items, index, trigger) {
    currentLightboxItems = items;
    currentLightboxIndex = index;
    lightboxTriggerEl = trigger || null;
    const lb = ensureLightboxModal();
    updateLightboxContent();
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lb.querySelector("#lightbox-close-btn").focus();
  }

  function stepLightbox(delta) {
    if (currentLightboxItems.length <= 1) return;
    currentLightboxIndex =
      (currentLightboxIndex + delta + currentLightboxItems.length) %
      currentLightboxItems.length;
    updateLightboxContent();
  }

  function closeLightbox(skipRestoreFocus) {
    const lb = document.getElementById("lookbook-lightbox");
    if (!lb) return;
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (!skipRestoreFocus && lightboxTriggerEl && typeof lightboxTriggerEl.focus === "function") {
      lightboxTriggerEl.focus();
    }
  }

  // Render Policies & Accessible FAQ Accordion (Custom Orders page)
  function initCustomOrdersPage() {
    const policiesHost = document.getElementById("policies-grid");
    if (policiesHost) {
      policiesHost.innerHTML = DATA.policies
        .map(function (policy) {
          return (
            '<article class="info-card reveal">' +
            '  <h3 style="margin-bottom:0.5rem;">' +
            escapeHtml(policy.title) +
            "</h3>" +
            '  <p style="color:var(--color-text-muted);font-size:0.95rem;">' +
            escapeHtml(policy.text) +
            "</p>" +
            "</article>"
          );
        })
        .join("");
    }

    const faqHost = document.getElementById("faq-accordion");
    if (faqHost) {
      faqHost.innerHTML = DATA.faq
        .map(function (item, idx) {
          const panelId = "faq-panel-" + idx;
          const btnId = "faq-btn-" + idx;
          return (
            '<div class="faq-item reveal">' +
            '  <button type="button" class="faq-item__btn" id="' +
            btnId +
            '" aria-expanded="false" aria-controls="' +
            panelId +
            '">' +
            "    <span>" +
            escapeHtml(item.question) +
            "</span>" +
            '    <span class="faq-item__chevron">' +
            ICONS.chevronDown +
            "</span>" +
            "  </button>" +
            '  <div class="faq-item__panel" id="' +
            panelId +
            '" role="region" aria-labelledby="' +
            btnId +
            '" hidden>' +
            "    <p>" +
            escapeHtml(item.answer) +
            "</p>" +
            "  </div>" +
            "</div>"
          );
        })
        .join("");

      faqHost.addEventListener("click", function (e) {
        const btn = e.target && e.target.closest ? e.target.closest(".faq-item__btn") : null;
        if (!btn) return;
        const expanded = btn.getAttribute("aria-expanded") === "true";
        const panel = document.getElementById(btn.getAttribute("aria-controls"));
        btn.setAttribute("aria-expanded", expanded ? "false" : "true");
        if (panel) panel.hidden = expanded;
      });
    }
  }

  // Render Reviews Links (Hide while empty), Testimonials & Send Feedback Form
  function renderTestimonialsSection() {
    const rawList = Array.isArray(DATA.testimonials) ? DATA.testimonials : [];
    const items = rawList.filter(function (item) {
      return (
        item &&
        typeof item.name === "string" &&
        item.name.trim() &&
        typeof item.message === "string" &&
        item.message.trim()
      );
    });

    function buildCardHtml(entry, compact) {
      const serviceTag =
        entry.service && typeof entry.service === "string" && entry.service.trim()
          ? '<span class="testimonial-card__service">' + escapeHtml(entry.service.trim()) + "</span>"
          : "";
      return (
        '<article class="testimonial-card' +
        (compact ? " testimonial-card--compact" : "") +
        '">' +
        serviceTag +
        '  <blockquote class="testimonial-card__quote">“' +
        escapeHtml(entry.message.trim()) +
        '”</blockquote>' +
        '  <div class="testimonial-card__author">— ' +
        escapeHtml(entry.name.trim()) +
        "</div>" +
        "</article>"
      );
    }

    const reviewsSection = document.getElementById("reviews-testimonials-section");
    const reviewsGrid = document.getElementById("reviews-testimonials-grid");
    if (reviewsSection && reviewsGrid) {
      if (items.length === 0) {
        reviewsSection.classList.add("is-hidden");
        reviewsGrid.innerHTML = "";
      } else {
        reviewsSection.classList.remove("is-hidden");
        reviewsGrid.innerHTML = items
          .map(function (entry) {
            return buildCardHtml(entry, false);
          })
          .join("");
      }
    }

    const homeStrip = document.getElementById("home-testimonials-strip");
    if (homeStrip) {
      if (items.length === 0) {
        homeStrip.classList.add("is-hidden");
        homeStrip.innerHTML = "";
      } else {
        homeStrip.classList.remove("is-hidden");
        homeStrip.innerHTML = items
          .slice(0, 3)
          .map(function (entry) {
            return buildCardHtml(entry, true);
          })
          .join("");
      }
    }
  }

  function buildMailtoUrl(email, subject, body) {
    const addr = String(email || "").trim();
    if (!addr) return "";
    const params = [];
    if (subject) params.push("subject=" + encodeURIComponent(subject));
    if (body) params.push("body=" + encodeURIComponent(body));
    return "mailto:" + addr + (params.length ? "?" + params.join("&") : "");
  }

  function buildGmailComposeUrl(email, subject, body) {
    const addr = String(email || "").trim();
    if (!addr) return "";
    const params = ["view=cm", "fs=1", "to=" + encodeURIComponent(addr)];
    if (subject) params.push("su=" + encodeURIComponent(subject));
    if (body) params.push("body=" + encodeURIComponent(body));
    return "https://mail.google.com/mail/?" + params.join("&");
  }

  function buildFormDataFromObject(fields) {
    const fd = new FormData();
    Object.keys(fields || {}).forEach(function (key) {
      const val = fields[key];
      if (val !== undefined && val !== null && val !== "") {
        fd.append(key, String(val));
      }
    });
    return fd;
  }

  function isDeliverySuccess(data) {
    return Boolean(data && (data.success === true || data.success === "true"));
  }

  function postFormEndpoint(url, fields, useAcceptHeader) {
    const fetchOpts = {
      method: "POST",
      body: buildFormDataFromObject(fields)
    };
    if (useAcceptHeader !== false) {
      fetchOpts.headers = { Accept: "application/json" };
    }
    return fetch(url, fetchOpts).then(function (res) {
      return res.text().then(function (text) {
        let data = null;
        try {
          data = JSON.parse(text);
        } catch (_err) {
          data = null;
        }
        return { ok: res.ok, status: res.status, data: data };
      });
    });
  }

  function submitMailWithFailover(opts) {
    const web3Fields = opts.web3Fields || null;
    const formSubmitFields = opts.formSubmitFields || null;
    const hasWeb3Key = Boolean(
      DATA.formEndpoint &&
        DATA.formAccessKey &&
        DATA.formAccessKey !== "TO_CONFIRM_FORM_KEY" &&
        web3Fields
    );

    function tryFormSubmit() {
      if (!DATA.email || !formSubmitFields) {
        return Promise.resolve({ delivered: false, needsActivation: false });
      }
      const fsEndpoint =
        "https://formsubmit.co/ajax/" + encodeURIComponent(String(DATA.email).trim());
      return postFormEndpoint(fsEndpoint, formSubmitFields, true)
        .then(function (resp) {
          if (resp.ok && isDeliverySuccess(resp.data)) {
            return { delivered: true, provider: "formsubmit" };
          }
          const msg = (resp.data && resp.data.message) || "";
          return {
            delivered: false,
            needsActivation: /activation|activate/i.test(msg),
            message: msg
          };
        })
        .catch(function () {
          return { delivered: false, needsActivation: false };
        });
    }

    if (hasWeb3Key) {
      return postFormEndpoint(DATA.formEndpoint, web3Fields, true)
        .then(function (resp) {
          if (resp.ok && isDeliverySuccess(resp.data)) {
            return { delivered: true, provider: "web3forms" };
          }
          return tryFormSubmit();
        })
        .catch(function () {
          return tryFormSubmit();
        });
    }

    return tryFormSubmit();
  }

  function setupFeedbackForm(form) {
    if (!form || form.dataset.bound === "1") return;
    form.dataset.bound = "1";

    const nameInput = form.querySelector('input[name="name"]');
    const phoneInput = form.querySelector('input[name="phone"]');
    const messageInput = form.querySelector('textarea[name="message"]');
    const consentInput = form.querySelector('input[name="consent_publish"]');
    const nameError = form.querySelector('[data-error-for="name"]');
    const phoneError = form.querySelector('[data-error-for="phone"]');
    const messageError = form.querySelector('[data-error-for="message"]');
    const consentError = form.querySelector('[data-error-for="consent_publish"]');
    const statusBox = form.querySelector("[data-form-status]");
    const submitBtn = form.querySelector('button[type="submit"]');
    const waBtn = form.querySelector("[data-feedback-whatsapp-backup]");

    function normalizePhone(raw) {
      let digits = String(raw || "").replace(/\D/g, "");
      if (digits.length === 14 && digits.startsWith("0091")) digits = digits.slice(4);
      if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
      if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
      return digits;
    }

    function validateFeedbackForm() {
      let valid = true;
      let firstInvalid = null;

      if (nameError) nameError.textContent = "";
      if (phoneError) phoneError.textContent = "";
      if (messageError) messageError.textContent = "";
      if (consentError) consentError.textContent = "";

      const nameVal = nameInput ? nameInput.value.trim() : "";
      if (!nameVal) {
        if (nameError) nameError.textContent = "Please enter your name.";
        if (!firstInvalid && nameInput) firstInvalid = nameInput;
        valid = false;
      }

      const rawPhone = phoneInput ? phoneInput.value.trim() : "";
      if (rawPhone) {
        const phoneDigits = normalizePhone(rawPhone);
        if (!/^\d{10}$/.test(phoneDigits)) {
          if (phoneError) {
            phoneError.textContent = "Please enter a valid 10-digit phone number, or leave this blank.";
          }
          if (!firstInvalid && phoneInput) firstInvalid = phoneInput;
          valid = false;
        }
      }

      const messageVal = messageInput ? messageInput.value.trim() : "";
      if (messageVal.length < 5) {
        if (messageError) messageError.textContent = "Please enter your feedback message.";
        if (!firstInvalid && messageInput) firstInvalid = messageInput;
        valid = false;
      }

      if (!consentInput || !consentInput.checked) {
        if (consentError) {
          consentError.textContent = "Please tick this box so we know we may display your feedback.";
        }
        if (!firstInvalid && consentInput) firstInvalid = consentInput;
        valid = false;
      }

      if (firstInvalid && typeof firstInvalid.focus === "function") {
        firstInvalid.focus();
      }
      return valid;
    }

    function buildFeedbackWhatsAppMessage() {
      const name = (nameInput && nameInput.value.trim()) || "Not provided";
      const phone = (phoneInput && phoneInput.value.trim()) || "Not provided";
      const msg = (messageInput && messageInput.value.trim()) || "Sharing my feedback.";
      const consentText = consentInput && consentInput.checked ? "Yes" : "No";

      return (
        "Hello " +
        DATA.businessName +
        ",\n" +
        "Enquiry type: Review or feedback\n" +
        "Name: " +
        name +
        "\n" +
        "Phone: " +
        phone +
        "\n" +
        "Message: " +
        msg +
        "\n" +
        "You may show my feedback on the website: " +
        consentText
      );
    }

    function renderFeedbackError(leadMessage) {
      if (!statusBox) return;
      statusBox.className = "form-status form-status--error";
      const subjectText = "Customer Feedback - " + DATA.businessName;
      const bodyText = buildFeedbackWhatsAppMessage();
      const gmailHref = buildGmailComposeUrl(DATA.email, subjectText, bodyText);
      const mailtoHref = buildMailtoUrl(DATA.email, subjectText, bodyText);
      const waHref = buildWhatsAppUrl(bodyText);
      const actions = [];
      if (gmailHref) {
        actions.push(
          '<a class="btn btn--primary btn--sm" href="' +
            escapeHtml(gmailHref) +
            '" target="_blank" rel="noopener noreferrer">Send via Gmail</a>'
        );
      }
      if (mailtoHref) {
        actions.push(
          '<a class="btn btn--secondary btn--sm" href="' +
            escapeHtml(mailtoHref) +
            '" target="_blank" rel="noopener noreferrer">Open Email App</a>'
        );
      }
      actions.push(
        '<a class="btn btn--secondary btn--sm" href="' +
          escapeHtml(waHref) +
          '" target="_blank" rel="noopener noreferrer">Send on WhatsApp</a>'
      );
      statusBox.innerHTML =
        '<p class="form-status__text">' +
        escapeHtml(leadMessage) +
        "</p>" +
        '<div class="form-status__actions">' +
        actions.join("") +
        "</div>";
      if (typeof statusBox.scrollIntoView === "function") {
        statusBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }

    if (nameInput && nameError) {
      nameInput.addEventListener("input", function () {
        if (nameInput.value.trim()) nameError.textContent = "";
      });
    }
    if (phoneInput && phoneError) {
      phoneInput.addEventListener("input", function () {
        const raw = phoneInput.value.trim();
        if (!raw || /^\d{10}$/.test(normalizePhone(raw))) phoneError.textContent = "";
      });
    }
    if (messageInput && messageError) {
      messageInput.addEventListener("input", function () {
        if (messageInput.value.trim().length >= 5) messageError.textContent = "";
      });
    }
    if (consentInput && consentError) {
      consentInput.addEventListener("change", function () {
        if (consentInput.checked) consentError.textContent = "";
      });
    }

    function syncFeedbackWaHref() {
      if (!waBtn) return "";
      const url = buildWhatsAppUrl(buildFeedbackWhatsAppMessage());
      if (waBtn.tagName === "A") {
        waBtn.setAttribute("href", url);
        waBtn.setAttribute("target", "_blank");
        waBtn.setAttribute("rel", "noopener noreferrer");
      }
      return url;
    }

    if (waBtn) {
      syncFeedbackWaHref();
      ["input", "change"].forEach(function (evt) {
        form.addEventListener(evt, syncFeedbackWaHref);
      });
      waBtn.addEventListener("click", function (e) {
        const url = syncFeedbackWaHref();
        if (waBtn.tagName !== "A") {
          e.preventDefault();
          const link = document.createElement("a");
          link.href = url;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.click();
        }
      });
    }

    let isFeedbackSubmitting = false;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (isFeedbackSubmitting) return;
      if (statusBox) {
        statusBox.className = "form-status is-hidden";
        statusBox.textContent = "";
      }

      const honeypot = form.querySelector('input[name="botcheck"]');
      if (honeypot && honeypot.value) return;

      if (!validateFeedbackForm()) return;

      if (!DATA.email && (!DATA.formAccessKey || DATA.formAccessKey === "TO_CONFIRM_FORM_KEY")) {
        renderFeedbackError(
          "Online feedback forwarding is not activated yet. Send your feedback directly via Email App or WhatsApp below:"
        );
        return;
      }

      isFeedbackSubmitting = true;
      const originalBtnHtml = submitBtn ? submitBtn.innerHTML : "Send Feedback";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.setAttribute("aria-busy", "true");
        submitBtn.innerHTML = '<span class="btn-spinner" aria-hidden="true"></span>Sending...';
      }

      const customerName = nameInput.value.trim();
      const rawPhone = phoneInput ? phoneInput.value.trim() : "";
      const phoneVal = rawPhone ? normalizePhone(rawPhone) : "Not provided";
      const feedbackMsg = messageInput.value.trim();
      const subjectLine = "Customer Feedback - " + customerName + " (" + DATA.businessName + ")";

      submitMailWithFailover({
        web3Fields: {
          access_key: DATA.formAccessKey,
          subject: subjectLine,
          from_name: DATA.businessName,
          name: customerName,
          phone: phoneVal,
          enquiry_type: "Review or feedback",
          message: feedbackMsg,
          consent_to_show_on_website: "Yes"
        },
        formSubmitFields: {
          _subject: subjectLine,
          _template: "table",
          _captcha: "false",
          name: customerName,
          phone: phoneVal,
          enquiry_type: "Review or feedback",
          message: feedbackMsg,
          consent_to_show_on_website: "Yes"
        }
      })
        .then(function (result) {
          if (result && result.delivered) {
            if (statusBox) {
              statusBox.className = "form-status form-status--success";
              statusBox.textContent =
                "Thank you for your feedback! We appreciate you taking the time to share your experience.";
              if (typeof statusBox.scrollIntoView === "function") {
                statusBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
              }
            }
            form.reset();
            syncFeedbackWaHref();
          } else if (result && result.needsActivation && DATA.email) {
            renderFeedbackError(
              "One-time email activation required: please check " +
                DATA.email +
                " (Inbox or Spam) and click the 'Activate Form' link, then submit again. Meanwhile, send directly below:"
            );
          } else {
            renderFeedbackError(
              "Online feedback forwarding is temporarily unavailable here. Use Email App or WhatsApp below to send your message right away:"
            );
          }
        })
        .catch(function () {
          renderFeedbackError(
            "Online feedback forwarding is temporarily unavailable here. Use Email App or WhatsApp below to send your message right away:"
          );
        })
        .finally(function () {
          isFeedbackSubmitting = false;
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.removeAttribute("aria-busy");
            submitBtn.innerHTML = originalBtnHtml;
          }
        });
    });
  }

  function initReviewsPage() {
    renderTestimonialsSection();

    document.querySelectorAll("[data-feedback-form]").forEach(function (form) {
      setupFeedbackForm(form);
    });

    const host = document.getElementById("review-links-container");
    if (!host) return;

    const links = [];
    if (DATA.reviewLinks.googleReviewUrl) {
      links.push(
        '<a class="btn btn--primary" href="' +
          escapeHtml(DATA.reviewLinks.googleReviewUrl) +
          '" target="_blank" rel="noopener noreferrer">Review on Google</a>'
      );
    }
    if (DATA.reviewLinks.justdialReviewUrl) {
      links.push(
        '<a class="btn btn--secondary" href="' +
          escapeHtml(DATA.reviewLinks.justdialReviewUrl) +
          '" target="_blank" rel="noopener noreferrer">Review on Justdial</a>'
      );
    }

    if (links.length === 0) {
      host.innerHTML = "";
      host.classList.add("is-hidden");
    } else {
      host.classList.remove("is-hidden");
      host.innerHTML = '<div class="btn-group" style="justify-content:center;">' + links.join("") + "</div>";
    }
  }

  // Render Opening Hours Table (Highlight Today) + Conditional Address Block
  function initContactHoursAndAddress() {
    const tbody = document.getElementById("hours-table-body");
    if (tbody) {
      const todayDay = new Date().getDay(); // 0 = Sunday, 1..6 = Mon..Sat
      tbody.innerHTML = DATA.hours.rows
        .map(function (row) {
          const isToday = row.days.indexOf(todayDay) !== -1;
          const badge = isToday ? '<span class="hours-table__badge">Today</span>' : "";
          return (
            '<tr class="' +
            (isToday ? "is-today" : "") +
            '">' +
            "<td>" +
            escapeHtml(row.label) +
            badge +
            "</td>" +
            '<td class="tabular-nums">' +
            escapeHtml(row.time) +
            "</td>" +
            "</tr>"
          );
        })
        .join("");
    }

    const addressCard = document.getElementById("address-map-card");
    if (addressCard) {
      const addr = DATA.address || {};
      const hasAddress = Boolean(DATA.showAddress && (addr.street || addr.locality));
      if (!hasAddress) {
        addressCard.classList.add("is-hidden");
      } else {
        addressCard.classList.remove("is-hidden");
        const textNode = addressCard.querySelector("[data-address-text]");
        if (textNode) textNode.innerHTML = formatAddressLinesHtml();
        const mapBtn = addressCard.querySelector("[data-map-link]");
        if (mapBtn) {
          if (DATA.mapLink) {
            mapBtn.setAttribute("href", DATA.mapLink);
          } else {
            mapBtn.classList.add("is-hidden");
          }
        }
      }
    }
  }

  // Populate reusable Service/Class dropdown options
  function populateServiceSelectOptions(serviceSelect) {
    if (!serviceSelect) return;
    const serviceOptions = DATA.services
      .map(function (s) {
        return (
          '<option value="' +
          escapeHtml(s.name) +
          '">' +
          escapeHtml(s.name) +
          " (from " +
          escapeHtml(s.priceDisplay) +
          ")</option>"
        );
      })
      .join("");
    const classOptions = DATA.classes.highlights
      .map(function (c) {
        return '<option value="' + escapeHtml(c) + '">' + escapeHtml(c) + "</option>";
      })
      .join("");
    const shopOptions = DATA.shopCollection
      .map(function (item) {
        const priceSuffix = item.priceDisplay
          ? " (from " + escapeHtml(item.priceDisplay) + ")"
          : "";
        return (
          '<option value="Shop: ' +
          escapeHtml(item.name) +
          '">Shop: ' +
          escapeHtml(item.name) +
          priceSuffix +
          "</option>"
        );
      })
      .join("");

    serviceSelect.innerHTML =
      '<option value="">Select a service or class (optional)</option>' +
      '<optgroup label="Tailoring & Design Services">' +
      serviceOptions +
      "</optgroup>" +
      '<optgroup label="Tailoring Classes">' +
      classOptions +
      "</optgroup>" +
      '<optgroup label="Shop Collection">' +
      shopOptions +
      "</optgroup>" +
      '<option value="Other">Other</option>';
  }

  // Bind Validation, Honeypot & Submission to Any Enquiry Form
  function setupEnquiryForm(form) {
    if (!form || form.dataset.bound === "1") return;
    form.dataset.bound = "1";

    const serviceSelect = form.querySelector('select[name="service"]');
    const typeSelect = form.querySelector('select[name="enquiry_type"]');
    const defaultService = form.getAttribute("data-default-service") || "";
    const defaultType = form.getAttribute("data-default-type") || "";

    const serviceNames = DATA.services.map(function (s) {
      return s.name;
    });
    const classNames = DATA.classes.highlights.slice();
    const shopNames = DATA.shopCollection.map(function (item) {
      return "Shop: " + item.name;
    });

    if (serviceSelect) {
      populateServiceSelectOptions(serviceSelect);
      if (defaultService) serviceSelect.value = defaultService;
    }

    if (typeSelect && defaultType) {
      typeSelect.value = defaultType;
    }

    if (typeSelect && serviceSelect) {
      serviceSelect.addEventListener("change", function () {
        const val = serviceSelect.value;
        if (!val || val === "Other") return;
        if (classNames.indexOf(val) !== -1) {
          typeSelect.value = "Tailoring class";
        } else if (shopNames.indexOf(val) !== -1) {
          typeSelect.value = "Shop / boutique purchase";
        } else if (serviceNames.indexOf(val) !== -1) {
          typeSelect.value = "Stitching order";
        }
      });

      typeSelect.addEventListener("change", function () {
        const chosenType = typeSelect.value;
        const curService = serviceSelect.value;
        if (chosenType === "Tailoring class") {
          if (classNames.indexOf(curService) === -1 && classNames.length) {
            serviceSelect.value = classNames[0];
          }
        } else if (chosenType === "Shop / boutique purchase") {
          if (shopNames.indexOf(curService) === -1 && shopNames.length) {
            serviceSelect.value = shopNames[0];
          }
        } else if (chosenType === "Stitching order") {
          if (
            curService &&
            serviceNames.indexOf(curService) === -1 &&
            curService !== "Other"
          ) {
            serviceSelect.value = "";
          }
        } else if (chosenType === "Other") {
          if (curService && curService !== "Other") {
            serviceSelect.value = "Other";
          }
        }
      });
    }

    const nameInput = form.querySelector('input[name="name"]');
    const emailInput = form.querySelector('input[name="email"]');
    const phoneInput = form.querySelector('input[name="phone"]');
    const messageInput = form.querySelector('textarea[name="message"]');
    const nameError = form.querySelector('[data-error-for="name"]');
    const emailError = form.querySelector('[data-error-for="email"]');
    const phoneError = form.querySelector('[data-error-for="phone"]');
    const messageError = form.querySelector('[data-error-for="message"]');
    const statusBox = form.querySelector("[data-form-status]");
    const submitBtn = form.querySelector('button[type="submit"]');
    const waBackupBtn = form.querySelector("[data-form-whatsapp-backup]");

    function normalizePhone(raw) {
      let digits = String(raw || "").replace(/\D/g, "");
      if (digits.length === 14 && digits.startsWith("0091")) digits = digits.slice(4);
      if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
      if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
      return digits;
    }

    function isValidEmail(val) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(val || "").trim());
    }

    if (nameInput && nameError) {
      nameInput.addEventListener("input", function () {
        if (nameInput.value.trim().length >= 2) nameError.textContent = "";
      });
    }
    if (emailInput && emailError) {
      emailInput.addEventListener("input", function () {
        if (isValidEmail(emailInput.value)) emailError.textContent = "";
      });
    }
    if (phoneInput && phoneError) {
      phoneInput.addEventListener("input", function () {
        if (/^\d{10}$/.test(normalizePhone(phoneInput.value))) phoneError.textContent = "";
      });
    }
    if (messageInput && messageError) {
      messageInput.addEventListener("input", function () {
        if (messageInput.value.trim().length >= 3) messageError.textContent = "";
      });
    }

    function validateForm() {
      let valid = true;
      let firstInvalid = null;
      if (nameError) nameError.textContent = "";
      if (emailError) emailError.textContent = "";
      if (phoneError) phoneError.textContent = "";
      if (messageError) messageError.textContent = "";

      const nameVal = nameInput ? nameInput.value.trim() : "";
      if (nameVal.length < 2) {
        if (nameError) nameError.textContent = "Please enter your name.";
        if (!firstInvalid && nameInput) firstInvalid = nameInput;
        valid = false;
      }

      const emailVal = emailInput ? emailInput.value.trim() : "";
      if (emailInput && !isValidEmail(emailVal)) {
        if (emailError) emailError.textContent = "Please enter a valid email address.";
        if (!firstInvalid) firstInvalid = emailInput;
        valid = false;
      }

      const phoneDigits = normalizePhone(phoneInput ? phoneInput.value : "");
      if (!/^\d{10}$/.test(phoneDigits)) {
        if (phoneError) {
          phoneError.textContent = "Please enter a valid 10-digit phone number.";
        }
        if (!firstInvalid && phoneInput) firstInvalid = phoneInput;
        valid = false;
      }

      const messageVal = messageInput ? messageInput.value.trim() : "";
      if (messageInput && messageVal.length < 3) {
        if (messageError) messageError.textContent = "Please enter a short message or enquiry detail.";
        if (!firstInvalid) firstInvalid = messageInput;
        valid = false;
      }

      if (firstInvalid) {
        if (typeof firstInvalid.scrollIntoView === "function") {
          firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        if (typeof firstInvalid.focus === "function") {
          firstInvalid.focus();
        }
      }
      return valid;
    }

    function buildFormWhatsAppMessage() {
      const name = (nameInput && nameInput.value.trim()) || "Not provided";
      const email = (emailInput && emailInput.value.trim()) || "Not provided";
      const phone = (phoneInput && phoneInput.value.trim()) || "Not provided";
      const type = (typeSelect && typeSelect.value) || "General enquiry";
      const service = (serviceSelect && serviceSelect.value) || "Not specified";
      const timeEl = form.querySelector('select[name="preferred_time"]');
      const preferredTime = (timeEl && timeEl.value) || "Anytime";
      const msg = (messageInput && messageInput.value.trim()) || "Please share more details.";

      return (
        "Hello " +
        DATA.businessName +
        ",\n" +
        "Name: " +
        name +
        "\n" +
        "Email: " +
        email +
        "\n" +
        "Phone: " +
        phone +
        "\n" +
        "Enquiry type: " +
        type +
        "\n" +
        "Service / Class: " +
        service +
        "\n" +
        "Preferred time to call: " +
        preferredTime +
        "\n" +
        "Message: " +
        msg
      );
    }

    function getEnquiryEmailSubject() {
      const selectedType = (typeSelect && typeSelect.value) || "Customer Enquiry";
      const selectedService = serviceSelect && serviceSelect.value ? serviceSelect.value : "";
      const subjectParts = ["Enquiry - " + DATA.businessName, selectedType];
      if (selectedService && selectedService !== "Other") subjectParts.push(selectedService);
      return subjectParts.join(" | ");
    }

    function renderEnquiryError(leadMessage) {
      if (!statusBox) return;
      statusBox.className = "form-status form-status--error";
      const subjectText = getEnquiryEmailSubject();
      const bodyText = buildFormWhatsAppMessage();
      const gmailHref = buildGmailComposeUrl(DATA.email, subjectText, bodyText);
      const mailtoHref = buildMailtoUrl(DATA.email, subjectText, bodyText);
      const waHref = buildWhatsAppUrl(bodyText);
      const actions = [];
      if (gmailHref) {
        actions.push(
          '<a class="btn btn--primary btn--sm" href="' +
            escapeHtml(gmailHref) +
            '" target="_blank" rel="noopener noreferrer">Send via Gmail</a>'
        );
      }
      if (mailtoHref) {
        actions.push(
          '<a class="btn btn--secondary btn--sm" href="' +
            escapeHtml(mailtoHref) +
            '" target="_blank" rel="noopener noreferrer">Open Email App</a>'
        );
      }
      actions.push(
        '<a class="btn btn--secondary btn--sm" href="' +
          escapeHtml(waHref) +
          '" target="_blank" rel="noopener noreferrer">Send on WhatsApp</a>'
      );
      statusBox.innerHTML =
        '<p class="form-status__text">' +
        escapeHtml(leadMessage) +
        "</p>" +
        '<div class="form-status__actions">' +
        actions.join("") +
        "</div>";
      if (typeof statusBox.scrollIntoView === "function") {
        statusBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }

    function syncEnquiryWaHref() {
      if (!waBackupBtn) return "";
      const url = buildWhatsAppUrl(buildFormWhatsAppMessage());
      if (waBackupBtn.tagName === "A") {
        waBackupBtn.setAttribute("href", url);
        waBackupBtn.setAttribute("target", "_blank");
        waBackupBtn.setAttribute("rel", "noopener noreferrer");
      }
      return url;
    }

    if (waBackupBtn) {
      syncEnquiryWaHref();
      ["input", "change"].forEach(function (evt) {
        form.addEventListener(evt, syncEnquiryWaHref);
      });
      waBackupBtn.addEventListener("click", function (e) {
        const url = syncEnquiryWaHref();
        if (waBackupBtn.tagName !== "A") {
          e.preventDefault();
          const link = document.createElement("a");
          link.href = url;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.click();
        }
      });
    }

    let isSubmitting = false;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (isSubmitting) return;

      if (statusBox) {
        statusBox.className = "form-status is-hidden";
        statusBox.textContent = "";
      }

      const honeypot = form.querySelector('input[name="botcheck"]');
      if (honeypot && honeypot.value) return;

      if (!validateForm()) return;

      if (!DATA.email && (!DATA.formAccessKey || DATA.formAccessKey === "TO_CONFIRM_FORM_KEY")) {
        renderEnquiryError(
          "Online email forwarding is not activated yet. Send your enquiry directly using Email App or WhatsApp below:"
        );
        return;
      }

      isSubmitting = true;
      const originalBtnHtml = submitBtn ? submitBtn.innerHTML : "Send Email Enquiry";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.setAttribute("aria-busy", "true");
        submitBtn.innerHTML = '<span class="btn-spinner" aria-hidden="true"></span>Sending...';
      }

      const customerName = nameInput ? nameInput.value.trim() : "";
      const customerEmail = emailInput ? emailInput.value.trim() : "";
      const customerPhone = normalizePhone(phoneInput ? phoneInput.value : "");
      const selectedType = typeSelect ? typeSelect.value : "";
      const selectedService =
        serviceSelect && serviceSelect.value ? serviceSelect.value : selectedType || "General Enquiry";
      const preferredTime = (form.querySelector('select[name="preferred_time"]') || {}).value || "";
      const customerMessage = messageInput ? messageInput.value.trim() : "";
      const subjectLine = "New Enquiry: " + selectedService + " - " + customerName;

      submitMailWithFailover({
        web3Fields: {
          access_key: DATA.formAccessKey,
          subject: subjectLine,
          from_name: DATA.businessName,
          replyto: customerEmail,
          name: customerName,
          email: customerEmail,
          phone: customerPhone,
          enquiry_type: selectedType,
          service_required: selectedService,
          preferred_time: preferredTime,
          message: customerMessage
        },
        formSubmitFields: {
          _subject: subjectLine,
          _replyto: customerEmail,
          _template: "table",
          _captcha: "false",
          name: customerName,
          email: customerEmail,
          phone: customerPhone,
          enquiry_type: selectedType,
          service_required: selectedService,
          preferred_time: preferredTime,
          message: customerMessage
        }
      })
        .then(function (result) {
          if (result && result.delivered) {
            if (statusBox) {
              statusBox.className = "form-status form-status--success";
              statusBox.textContent =
                "Thank you! Your enquiry has been sent to Grace Designer Pollachi. We will contact you shortly.";
              if (typeof statusBox.scrollIntoView === "function") {
                statusBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
              }
            }
            form.reset();
            if (typeSelect && defaultType) typeSelect.value = defaultType;
            if (serviceSelect && defaultService) serviceSelect.value = defaultService;
            syncEnquiryWaHref();
          } else if (result && result.needsActivation && DATA.email) {
            renderEnquiryError(
              "One-time email activation required: please check " +
                DATA.email +
                " (Inbox or Spam) and click the 'Activate Form' link, then submit again. Meanwhile, send directly below:"
            );
          } else {
            renderEnquiryError(
              "Online email forwarding is temporarily unavailable here. Use Email App or WhatsApp below to send your enquiry with your details filled in:"
            );
          }
        })
        .catch(function () {
          renderEnquiryError(
            "Online email forwarding is temporarily unavailable here. Use Email App or WhatsApp below to send your enquiry with your details filled in:"
          );
        })
        .finally(function () {
          isSubmitting = false;
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.removeAttribute("aria-busy");
            submitBtn.innerHTML = originalBtnHtml;
          }
        });
    });
  }

  // Global Accessible Enquiry Popup Modal (Used by hero, services, classes & CTA buttons)
  function initEnquiryModal() {
    let modal = document.getElementById("enquiry-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "enquiry-modal";
      modal.className = "enquiry-modal";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-hidden", "true");
      modal.setAttribute("aria-labelledby", "enquiry-modal-title");
      modal.innerHTML =
        '<div class="enquiry-modal__card">' +
        '  <div class="enquiry-modal__head">' +
        '    <h2 id="enquiry-modal-title" style="margin:0;font-size:1.45rem;">Send an <em>Email Enquiry</em></h2>' +
        '    <button type="button" class="lightbox__close" data-close-enquiry-modal="1" aria-label="Close enquiry popup">' +
        ICONS.close +
        "    </button>" +
        "  </div>" +
        '  <p class="enquiry-modal__subtitle">Share your stitching or class details below and our Pollachi studio will call you back shortly.</p>' +
        '  <form class="enquiry-form" data-enquiry-form data-enquiry-modal-form novalidate>' +
        '    <input type="text" name="botcheck" class="form-honeypot" tabindex="-1" autocomplete="off" aria-hidden="true">' +
        '    <div class="form-field">' +
        '      <label class="form-label" for="modal-enquiry-name">Your Name *</label>' +
        '      <input class="form-control" id="modal-enquiry-name" name="name" type="text" required autocomplete="name" placeholder="Enter your full name">' +
        '      <span class="form-error" data-error-for="name" role="alert"></span>' +
        "    </div>" +
        '    <div class="form-grid form-grid--2">' +
        '      <div class="form-field">' +
        '        <label class="form-label" for="modal-enquiry-email">Email Address *</label>' +
        '        <input class="form-control" id="modal-enquiry-email" name="email" type="email" required autocomplete="email" placeholder="you@example.com">' +
        '        <span class="form-error" data-error-for="email" role="alert"></span>' +
        "      </div>" +
        '      <div class="form-field">' +
        '        <label class="form-label" for="modal-enquiry-phone">Mobile Number (10 digits) *</label>' +
        '        <input class="form-control tabular-nums" id="modal-enquiry-phone" name="phone" type="tel" inputmode="numeric" required autocomplete="tel" placeholder="10-digit mobile number">' +
        '        <span class="form-error" data-error-for="phone" role="alert"></span>' +
        "      </div>" +
        "    </div>" +
        '    <div class="form-grid form-grid--2">' +
        '      <div class="form-field">' +
        '        <label class="form-label" for="modal-enquiry-type">Enquiry Type</label>' +
        '        <select class="form-control" id="modal-enquiry-type" name="enquiry_type">' +
        '          <option value="Stitching order">Stitching order</option>' +
        '          <option value="Shop / boutique purchase">Shop / boutique purchase</option>' +
        '          <option value="Tailoring class">Tailoring class</option>' +
        '          <option value="Other">Other</option>' +
        "        </select>" +
        "      </div>" +
        '      <div class="form-field">' +
        '        <label class="form-label" for="modal-enquiry-service">Service or Class</label>' +
        '        <select class="form-control" id="modal-enquiry-service" name="service"></select>' +
        "      </div>" +
        "    </div>" +
        '    <div class="form-field">' +
        '      <label class="form-label" for="modal-enquiry-time">Preferred Time to Call</label>' +
        '      <select class="form-control" id="modal-enquiry-time" name="preferred_time">' +
        '        <option value="Anytime (8:30 AM – 8:00 PM)">Anytime (8:30 AM – 8:00 PM)</option>' +
        '        <option value="Morning (8:30 AM – 12:30 PM)">Morning (8:30 AM – 12:30 PM)</option>' +
        '        <option value="Afternoon (12:30 PM – 4:30 PM)">Afternoon (12:30 PM – 4:30 PM)</option>' +
        '        <option value="Evening (4:30 PM – 8:00 PM)">Evening (4:30 PM – 8:00 PM)</option>' +
        "      </select>" +
        "    </div>" +
        '    <div class="form-field">' +
        '      <label class="form-label" for="modal-enquiry-message">Message *</label>' +
        '      <textarea class="form-control" id="modal-enquiry-message" name="message" required placeholder="Tell us about your blouse, bridal order, dress design, or class question."></textarea>' +
        '      <span class="form-error" data-error-for="message" role="alert"></span>' +
        "    </div>" +
        '    <div class="form-status is-hidden" data-form-status aria-live="polite"></div>' +
        '    <div class="btn-group">' +
        '      <button type="submit" class="btn btn--primary">Send Email Enquiry</button>' +
        '      <a href="#" class="btn btn--secondary" target="_blank" rel="noopener noreferrer" data-form-whatsapp-backup>Send this on WhatsApp instead</a>' +
        "    </div>" +
        "  </form>" +
        "</div>";
      document.body.appendChild(modal);
    }

    const modalForm = modal.querySelector("[data-enquiry-modal-form]");
    if (modalForm) {
      setupEnquiryForm(modalForm);
    }
    const typeSelect = modal.querySelector('select[name="enquiry_type"]');
    const serviceSelect = modal.querySelector('select[name="service"]');
    const nameInput = modal.querySelector('input[name="name"]');
    const messageInput = modal.querySelector('textarea[name="message"]');
    const statusBox = modal.querySelector("[data-form-status]");
    const nameError = modal.querySelector('[data-error-for="name"]');
    const emailError = modal.querySelector('[data-error-for="email"]');
    const phoneError = modal.querySelector('[data-error-for="phone"]');
    const messageError = modal.querySelector('[data-error-for="message"]');
    let lastTrigger = null;

    function getFocusableModalElements() {
      return Array.prototype.slice
        .call(
          modal.querySelectorAll(
            'button:not([disabled]), [href], input:not([disabled]):not(.form-honeypot):not([tabindex="-1"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        )
        .filter(function (el) {
          return el.offsetParent !== null;
        });
    }

    function openEnquiryModal(triggerOrOpts) {
      const opts =
        triggerOrOpts && triggerOrOpts.nodeType !== 1 && typeof triggerOrOpts === "object"
          ? triggerOrOpts
          : { trigger: triggerOrOpts };
      const trigger = opts.trigger || null;

      // Close mobile drawer if trigger originated from inside it and restore focus to menu button
      const drawer = document.getElementById("mobile-drawer");
      const menuBtn = document.getElementById("menu-toggle-btn");
      const fromDrawer = Boolean(drawer && trigger && drawer.contains(trigger));
      if (drawer && drawer.classList.contains("is-open")) {
        drawer.classList.remove("is-open");
        drawer.setAttribute("aria-hidden", "true");
        drawer.inert = true;
        if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
      }
      lastTrigger = fromDrawer ? menuBtn || null : trigger || document.activeElement;

      if (modalForm) {
        modalForm.reset();
      }
      if (statusBox) {
        statusBox.className = "form-status is-hidden";
        statusBox.textContent = "";
      }
      if (nameError) nameError.textContent = "";
      if (emailError) emailError.textContent = "";
      if (phoneError) phoneError.textContent = "";
      if (messageError) messageError.textContent = "";

      const requestedType =
        opts.enquiryType ||
        (trigger && trigger.getAttribute("data-enquiry-type")) ||
        "Stitching order";
      const requestedService =
        opts.enquiryService !== undefined
          ? opts.enquiryService
          : (trigger && trigger.getAttribute("data-enquiry-service")) || "";
      const requestedMessage =
        opts.enquiryMessage ||
        (trigger && trigger.getAttribute("data-enquiry-message")) ||
        "";

      if (typeSelect) {
        typeSelect.value = requestedType;
        if (typeSelect.value !== requestedType) typeSelect.value = "Stitching order";
      }
      if (serviceSelect) {
        if (!serviceSelect.options.length) {
          populateServiceSelectOptions(serviceSelect);
        }
        serviceSelect.value = requestedService;
        if (requestedService && serviceSelect.value !== requestedService) {
          serviceSelect.value = "";
        }
      }
      if (messageInput && requestedMessage) {
        messageInput.value = requestedMessage;
      }
      if (modalForm) {
        modalForm.dispatchEvent(new Event("change"));
      }

      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      const modalCard = modal.querySelector(".enquiry-modal__card");
      if (modalCard) modalCard.scrollTop = 0;
      if (nameInput) {
        nameInput.focus();
      } else {
        const focusables = getFocusableModalElements();
        if (focusables[0]) focusables[0].focus();
      }
    }

    window.__openGraceEnquiryModal = openEnquiryModal;

    function closeEnquiryModal() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
      lastTrigger = null;
    }

    document.addEventListener("click", function (e) {
      const target = e.target && e.target.closest ? e.target : null;
      if (!target && e.target !== modal) return;
      const opener = target ? target.closest("[data-open-enquiry-modal]") : null;
      if (opener) {
        e.preventDefault();
        openEnquiryModal(opener);
        return;
      }
      if ((target && target.closest("[data-close-enquiry-modal]")) || e.target === modal) {
        if (modal.classList.contains("is-open")) {
          closeEnquiryModal();
        }
      }
    });

    document.addEventListener("keydown", function (e) {
      if (!modal.classList.contains("is-open")) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeEnquiryModal();
        return;
      }
      if (e.key === "Tab") {
        const focusables = getFocusableModalElements();
        if (!focusables.length) return;
        const firstEl = focusables[0];
        const lastEl = focusables[focusables.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === firstEl || !modal.contains(document.activeElement)) {
            e.preventDefault();
            lastEl.focus();
          }
        } else if (document.activeElement === lastEl || !modal.contains(document.activeElement)) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    });
  }

  // Initialize Enquiry Forms (Popup Modal once + inline forms inside main content)
  function initEnquiryForms() {
    initEnquiryModal();
    initPageEnquiryForms();
  }

  function initPageEnquiryForms() {
    const scope = document.getElementById("main-content") || document;
    scope.querySelectorAll("[data-enquiry-form]").forEach(function (form) {
      setupEnquiryForm(form);
    });
  }

  let activeRevealObserver = null;
  let activeRevealScrollFn = null;

  // Subtle Fade-Up Scroll Reveals (Respecting prefers-reduced-motion)
  function initScrollReveal() {
    if (activeRevealObserver) {
      activeRevealObserver.disconnect();
      activeRevealObserver = null;
    }
    if (activeRevealScrollFn) {
      window.removeEventListener("scroll", activeRevealScrollFn);
      activeRevealScrollFn = null;
    }

    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      items.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    function revealVisibleItems() {
      const viewportLimit = (window.innerHeight || 800) * 1.15;
      let anyRemaining = false;
      items.forEach(function (el) {
        if (el.classList.contains("is-visible")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportLimit) {
          el.classList.add("is-visible");
          if (activeRevealObserver) activeRevealObserver.unobserve(el);
        } else {
          anyRemaining = true;
        }
      });
      if (!anyRemaining && activeRevealScrollFn) {
        window.removeEventListener("scroll", activeRevealScrollFn);
        activeRevealScrollFn = null;
      }
    }

    activeRevealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            if (activeRevealObserver) activeRevealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "80px 0px 80px 0px" }
    );

    items.forEach(function (el) {
      if (!el.classList.contains("is-visible") && activeRevealObserver) {
        activeRevealObserver.observe(el);
      }
    });
    revealVisibleItems();

    activeRevealScrollFn = revealVisibleItems;
    window.addEventListener("scroll", activeRevealScrollFn, { passive: true });
  }

  function initOffersCartoon() {
    const stage = document.getElementById("offer-cartoon-stage");
    if (!stage || stage.dataset.bound === "1") return;
    stage.dataset.bound = "1";

    const trigger = document.getElementById("offer-cartoon-trigger");
    const emojiEl = document.getElementById("offer-cartoon-emoji");
    const textEl = document.getElementById("offer-cartoon-text");
    const sparklesHost = document.getElementById("offer-cartoon-sparkles");
    const moodBtns = stage.querySelectorAll("[data-offer-mood]");

    const MOOD_CONTENT = {
      festival: {
        emoji: "🪔",
        text: "Diwali, Pongal, or family celebrations coming up? Book early — normal stitching takes ~2 days and custom festive work about 1 week!"
      },
      bridal: {
        emoji: "👰",
        text: "Bridal trousseau planning! Ask about custom bridal blouses, silk tassels, and full Aari embroidery tailored right in Pollachi."
      },
      aari: {
        emoji: "🪡",
        text: "Handcrafted Aari & machine embroidery finished with neat lining, beadwork, and comfortable fit — tap Send Email Enquiry below to check slots!"
      },
      surprise: {
        emoji: "🎉",
        text: "Yay! Walk-ins are welcome daily (Mon–Sat 8:30 AM–8:00 PM, Sun 2:00–7:00 PM) with no appointment needed — come say hello!"
      }
    };

    const TAP_SPARKLES = ["✨", "🌸", "🪡", "🪔", "💛", "🎉"];
    const moodKeys = ["festival", "bridal", "aari", "surprise"];
    let tapIdx = 0;

    function burstSparkles() {
      if (!sparklesHost) return;
      sparklesHost.innerHTML = "";
      for (let i = 0; i < 6; i += 1) {
        const span = document.createElement("span");
        span.className = "offer-cartoon-sparkle";
        span.textContent = TAP_SPARKLES[(tapIdx + i) % TAP_SPARKLES.length];
        const angle = (Math.PI * 2 * i) / 6;
        const dist = 46 + (i % 2) * 14;
        span.style.setProperty("--sx", Math.round(Math.cos(angle) * dist) + "px");
        span.style.setProperty("--sy", Math.round(Math.sin(angle) * dist - 14) + "px");
        sparklesHost.appendChild(span);
      }
      if (trigger) {
        trigger.classList.remove("is-bouncing");
        void trigger.offsetWidth;
        trigger.classList.add("is-bouncing");
      }
    }

    function applyMood(moodKey) {
      const data = MOOD_CONTENT[moodKey] || MOOD_CONTENT.festival;
      stage.setAttribute("data-mood", moodKey);
      if (emojiEl) emojiEl.textContent = data.emoji;
      if (textEl) textEl.textContent = data.text;
      moodBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-offer-mood") === moodKey ? "true" : "false");
      });
      burstSparkles();
    }

    if (trigger) {
      trigger.addEventListener("click", function () {
        tapIdx = (tapIdx + 1) % moodKeys.length;
        applyMood(moodKeys[tapIdx]);
      });
    }

    moodBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const mood = btn.getAttribute("data-offer-mood") || "festival";
        tapIdx = Math.max(0, moodKeys.indexOf(mood));
        applyMood(mood);
      });
    });
  }

  function renderPageContent() {
    syncCanonicalAndSeoUrls();
    injectLocalBusinessSchema();
    populateCommonBindings();
    renderProcessSteps();

    const featuredServicesHost = document.getElementById("featured-services-grid");
    if (featuredServicesHost) {
      renderServiceCards(
        featuredServicesHost,
        DATA.services.filter(function (s) {
          return s.featured;
        })
      );
    }

    const allServicesHost = document.getElementById("all-services-grid");
    if (allServicesHost) {
      renderServiceCards(allServicesHost, DATA.services);
    }

    const shopCollectionHost = document.getElementById("shop-collection-grid");
    if (shopCollectionHost) {
      renderShopCollection(shopCollectionHost);
    }

    initSiteVideoBackground();
    initHero();
    initVideoBands();
    initAboutPage();
    initClassesPage();
    initLookbook();
    initCustomOrdersPage();
    initReviewsPage();
    initOffersCartoon();
    initContactHoursAndAddress();
    initPageEnquiryForms();
    initScrollReveal();

    if (updateThreadProgressFn) updateThreadProgressFn();
  }

  function cleanupPageMedia() {
    if (cleanupSiteVideoBg) {
      cleanupSiteVideoBg();
      cleanupSiteVideoBg = null;
    }
    if (cleanupVideoBands) {
      cleanupVideoBands();
      cleanupVideoBands = null;
    }
    if (activeRevealObserver) {
      activeRevealObserver.disconnect();
      activeRevealObserver = null;
    }
    if (activeRevealScrollFn) {
      window.removeEventListener("scroll", activeRevealScrollFn);
      activeRevealScrollFn = null;
    }
  }

  // Instant Client-Side Page Transitions & Smart Hover/Idle Prefetching
  function initFastNavigation() {
    if (!window.history || typeof window.history.pushState !== "function" || typeof window.DOMParser !== "function") {
      return;
    }

    const pageCache = new Map();
    const pendingPrefetches = new Map();
    let activeNavAbort = null;

    function canonicalUrlKey(urlObj) {
      let p = urlObj.pathname || "/";
      if (p === "/" || p === "") p = "/index.html";
      return urlObj.origin + p;
    }

    function parsePageHtml(htmlText) {
      const doc = new DOMParser().parseFromString(htmlText, "text/html");
      const newMain = doc.getElementById("main-content");
      if (!newMain || !doc.body) return null;
      return {
        title: doc.title || DATA.businessName,
        page: doc.body.getAttribute("data-page") || "home",
        mainHtml: newMain.innerHTML
      };
    }

    function seedCurrentPageInCache() {
      const mainEl = document.getElementById("main-content");
      if (!mainEl) return;
      try {
        const key = canonicalUrlKey(new URL(window.location.href));
        pageCache.set(key, {
          title: document.title,
          page: document.body.getAttribute("data-page") || "home",
          mainHtml: mainEl.innerHTML
        });
      } catch (_err) {}
    }

    function resolveInternalUrl(anchor) {
      if (!anchor || anchor.tagName !== "A") return null;
      if (anchor.hasAttribute("download")) return null;
      const targetAttr = anchor.getAttribute("target");
      if (targetAttr && targetAttr !== "_self") return null;
      const rawHref = anchor.getAttribute("href") || "";
      if (!rawHref || rawHref.charAt(0) === "#" || /^(mailto:|tel:|javascript:)/i.test(rawHref)) {
        return null;
      }

      let parsed;
      try {
        parsed = new URL(anchor.href, window.location.href);
      } catch (_err) {
        return null;
      }
      if (parsed.origin !== window.location.origin) return null;
      const path = parsed.pathname || "/";
      if (path !== "/" && !/\.html$/i.test(path)) return null;
      return parsed;
    }

    function prefetchUrl(urlObj) {
      const key = canonicalUrlKey(urlObj);
      if (pageCache.has(key) || pendingPrefetches.has(key)) return;

      const req = fetch(urlObj.pathname + urlObj.search, {
        credentials: "same-origin"
      })
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          return res.text();
        })
        .then(function (html) {
          const parsed = parsePageHtml(html);
          if (parsed) pageCache.set(key, parsed);
          return parsed;
        })
        .catch(function () {
          return null;
        })
        .finally(function () {
          pendingPrefetches.delete(key);
        });

      pendingPrefetches.set(key, req);
    }

    function closeOpenOverlays() {
      if (closeMobileDrawerFn) closeMobileDrawerFn(false);
      const enquiryModal = document.getElementById("enquiry-modal");
      if (enquiryModal && enquiryModal.classList.contains("is-open")) {
        enquiryModal.classList.remove("is-open");
        enquiryModal.setAttribute("aria-hidden", "true");
      }
      const callModal = document.getElementById("call-chooser-modal");
      if (callModal && callModal.classList.contains("is-open")) {
        callModal.classList.remove("is-open");
        callModal.setAttribute("aria-hidden", "true");
      }
      const lb = document.getElementById("lookbook-lightbox");
      if (lb && lb.classList.contains("is-open")) {
        lb.classList.remove("is-open");
        lb.setAttribute("aria-hidden", "true");
      }
      document.body.style.overflow = "";
    }

    function applyPageData(pageData, targetUrlObj, pushHistory) {
      const mainEl = document.getElementById("main-content");
      if (!mainEl || !pageData) {
        window.location.href = targetUrlObj.href;
        return;
      }

      closeOpenOverlays();
      cleanupPageMedia();

      document.title = pageData.title;
      document.body.setAttribute("data-page", pageData.page);
      mainEl.innerHTML = pageData.mainHtml;

      if (pushHistory) {
        window.history.pushState({ href: targetUrlObj.href }, "", targetUrlObj.href);
      }

      updateNavActiveState(pageData.page);

      if (targetUrlObj.hash) {
        const targetId = targetUrlObj.hash.slice(1);
        const targetEl = targetId ? document.getElementById(targetId) : null;
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: "auto" });
        } else {
          window.scrollTo(0, 0);
        }
      } else {
        window.scrollTo(0, 0);
      }

      renderPageContent();
    }

    function navigateTo(targetUrlObj, pushHistory) {
      const key = canonicalUrlKey(targetUrlObj);
      const cached = pageCache.get(key);
      if (cached) {
        applyPageData(cached, targetUrlObj, pushHistory);
        return;
      }

      if (activeNavAbort) {
        activeNavAbort.abort();
      }
      const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
      activeNavAbort = controller;

      const existingPromise = pendingPrefetches.get(key);
      const fetchPromise = existingPromise
        ? existingPromise
        : fetch(targetUrlObj.pathname + targetUrlObj.search, {
            credentials: "same-origin",
            signal: controller ? controller.signal : undefined
          })
            .then(function (res) {
              if (!res.ok) throw new Error("HTTP " + res.status);
              return res.text();
            })
            .then(function (html) {
              const parsed = parsePageHtml(html);
              if (parsed) pageCache.set(key, parsed);
              return parsed;
            });

      fetchPromise
        .then(function (pageData) {
          if (controller && controller.signal.aborted) return;
          if (!pageData) {
            window.location.href = targetUrlObj.href;
            return;
          }
          applyPageData(pageData, targetUrlObj, pushHistory);
        })
        .catch(function (err) {
          if (err && err.name === "AbortError") return;
          window.location.href = targetUrlObj.href;
        });
    }

    seedCurrentPageInCache();

    // Prefetch immediately on hover, focus, or touch start
    ["pointerenter", "focusin", "touchstart"].forEach(function (evtName) {
      document.addEventListener(
        evtName,
        function (e) {
          const anchor = e.target && e.target.closest ? e.target.closest("a") : null;
          const urlObj = resolveInternalUrl(anchor);
          if (urlObj) prefetchUrl(urlObj);
        },
        { capture: true, passive: true }
      );
    });

    // Intercept clicks on internal site links for instant 0ms swaps
    document.addEventListener("click", function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const anchor = e.target && e.target.closest ? e.target.closest("a") : null;
      const urlObj = resolveInternalUrl(anchor);
      if (!urlObj) return;

      const currentUrl = new URL(window.location.href);
      if (canonicalUrlKey(urlObj) === canonicalUrlKey(currentUrl)) {
        if (urlObj.hash) {
          return;
        }
        e.preventDefault();
        closeOpenOverlays();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      e.preventDefault();
      navigateTo(urlObj, true);
    });

    window.addEventListener("popstate", function () {
      try {
        const target = new URL(window.location.href);
        navigateTo(target, false);
      } catch (_err) {
        window.location.reload();
      }
    });

    window.addEventListener("pagehide", cleanupPageMedia);

    // Quietly pre-warm primary nav pages during browser idle time
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const saveData = Boolean(conn && conn.saveData);
    const slowNet = Boolean(conn && (conn.effectiveType === "slow-2g" || conn.effectiveType === "2g"));
    if (!saveData && !slowNet) {
      const scheduleIdle = window.requestIdleCallback || function (cb) {
        return window.setTimeout(cb, 650);
      };
      scheduleIdle(function () {
        const queue = NAV_ITEMS.map(function (item) {
          return item.href;
        });
        function pumpNext() {
          if (!queue.length) return;
          const nextHref = queue.shift();
          try {
            const urlObj = new URL(nextHref, window.location.href);
            prefetchUrl(urlObj);
          } catch (_err) {}
          if (queue.length) {
            window.setTimeout(pumpNext, 120);
          }
        }
        pumpNext();
      });
    }
  }

  // Initialize on DOM Ready
  function bootstrapSite() {
    initThreadProgress();
    renderHeader();
    renderFooter();
    renderFloatingActions();
    initEnquiryModal();
    renderPageContent();
    initFastNavigation();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrapSite);
  } else {
    bootstrapSite();
  }
})();
