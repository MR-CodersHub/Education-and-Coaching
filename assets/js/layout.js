/* ============================================================================
   ANTIXOR ACADEMY — SHARED LAYOUT RENDERER
   Phase 1: Project Setup & Design System
   Injects consistent Header, Mobile Offcanvas, Quick Search Modal,
   Pre-Footer CTA Banner, Footer, Legal Modal & Scroll-Top across all pages.
   Uses <body data-root="" data-page="home"> for safe relative paths.
   ============================================================================ */

(function (window, document) {
  "use strict";

  const AX = (window.AX = window.AX || {});
  const cfg = AX.config;
  const esc = AX.escapeHtml;

  function getRootPrefix() {
    return document.body.getAttribute("data-root") || "";
  }

  function withRoot(path) {
    if (!path || /^(https?:|#|mailto:|tel:)/.test(path)) return path;
    return getRootPrefix() + path;
  }

  function renderBrandLockup(inverse) {
    const isDark = !inverse && document.documentElement.getAttribute("data-theme") === "dark";
    const logo = withRoot(inverse || isDark ? cfg.brand.logoInverse : cfg.brand.logoLight);
    const modClass = inverse ? "brand-lockup brand-lockup--inverse" : "brand-lockup";
    const themeLogoAttr = inverse ? "" : ' data-theme-logo="true"';
    return (
      '<a class="' + modClass + '" href="' + withRoot("index.html") + '" aria-label="' + esc(cfg.brand.fullName) + ' Home">' +
        '<img src="' + logo + '" alt="' + esc(cfg.brand.fullName) + ' Crest" class="brand-lockup__mark" width="36" height="40"' + themeLogoAttr + '>' +
        '<span class="brand-lockup__text">' +
          '<span class="brand-lockup__name">' + esc(cfg.brand.name) + '</span>' +
          '<span class="brand-lockup__sub">' + esc(cfg.brand.subtitle) + '</span>' +
        '</span>' +
      '</a>'
    );
  }

  function renderDesktopNav(activePageId) {
    return cfg.navMenu.map(function (item) {
      if (item.children) {
        const isActiveGroup = (item.match || []).indexOf(activePageId) !== -1;
        const dropItems = item.children.map(function (child) {
          const activeClass = child.id === activePageId ? " active" : "";
          return (
            '<li><a class="dropdown-item' + activeClass + '" href="' + withRoot(child.href) + '">' +
              '<i class="bi ' + esc(child.icon) + '" aria-hidden="true"></i>' +
              '<span>' + esc(child.label) + '</span>' +
            '</a></li>'
          );
        }).join("");
        return (
          '<li class="nav-item dropdown">' +
            '<a class="nav-link dropdown-toggle' + (isActiveGroup ? " active" : "") + '" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">' +
              esc(item.label) + ' <i class="bi bi-chevron-down nav-chevron" aria-hidden="true"></i>' +
            '</a>' +
            '<ul class="dropdown-menu">' + dropItems + '</ul>' +
          '</li>'
        );
      }

      const activeClass = item.id === activePageId ? " active" : "";
      const ariaCurrent = item.id === activePageId ? ' aria-current="page"' : "";
      return (
        '<li class="nav-item">' +
          '<a class="nav-link' + activeClass + '" href="' + withRoot(item.href) + '"' + ariaCurrent + '>' +
            esc(item.label) +
          '</a>' +
        '</li>'
      );
    }).join("");
  }

  function renderMobileNav(activePageId) {
    const groups = ["Core", "Programs", "Campus", "Resources"];
    return groups.map(function (group) {
      const groupPages = cfg.pages.filter(function (p) { return p.category === group; });
      const links = groupPages.map(function (p) {
        const activeClass = p.id === activePageId ? " active" : "";
        return (
          '<a class="mobile-nav-link' + activeClass + '" href="' + withRoot(p.href) + '">' +
            '<i class="bi ' + esc(p.icon) + '" aria-hidden="true"></i>' +
            '<span>' + esc(p.title) + '</span>' +
          '</a>'
        );
      }).join("");
      return (
        '<div class="mobile-nav-group">' +
          '<div class="mobile-nav-group__label">' + esc(group) + '</div>' +
          links +
        '</div>'
      );
    }).join("");
  }

  function getPortalState() {
    let role = "student";
    try {
      if (AX.auth && typeof AX.auth.getDemoRole === "function") {
        role = AX.auth.getDemoRole();
      } else {
        const rKey = (cfg.storageKeys && cfg.storageKeys.role) || "antixor_edu_v1_role";
        if (window.localStorage && window.localStorage.getItem(rKey) === "admin") role = "admin";
      }
    } catch (_) {}
    const isAdmin = role === "admin";
    return {
      role: role,
      signedIn: isAdmin,
      href: withRoot(isAdmin ? (cfg.adminHref || "admin/index.html") : (cfg.portalHref || "portal/index.html")),
      icon: isAdmin ? "bi-speedometer2" : "bi-mortarboard",
      label: isAdmin ? "Admin View (Demo)" : "Student View (Demo)",
      shortLabel: isAdmin ? "Admin Demo" : "Student Demo"
    };
  }

  function renderHeader(target, activePageId) {
    const portal = getPortalState();
    target.classList.add("site-header");
    target.setAttribute("role", "banner");
    target.innerHTML =
      '<div class="container h-100">' +
        '<nav class="navbar navbar-expand-lg" aria-label="Primary Navigation">' +
          renderBrandLockup(false) +
          '<div class="collapse navbar-collapse justify-content-center" id="axPrimaryNav">' +
            '<ul class="navbar-nav site-nav align-items-lg-center gap-lg-1">' +
              renderDesktopNav(activePageId) +
            '</ul>' +
          '</div>' +
          '<div class="d-flex align-items-center gap-1 gap-sm-2 ms-auto ms-lg-0">' +
            '<button type="button" class="nav-icon-btn theme-toggle-btn" data-theme-toggle aria-label="Switch to dark mode" aria-pressed="false" title="Switch to dark mode">' +
              '<i class="bi bi-moon-stars" aria-hidden="true"></i>' +
            '</button>' +
            '<button type="button" class="nav-icon-btn" data-bs-toggle="modal" data-bs-target="#axSearchModal" aria-label="Search site (Ctrl+K)" title="Quick Search (Ctrl+K)">' +
              '<i class="bi bi-search" aria-hidden="true"></i>' +
            '</button>' +
            '<div class="dropdown nav-profile-dropdown">' +
              '<button type="button" class="nav-icon-btn nav-profile-toggle" data-bs-toggle="dropdown" data-bs-auto-close="true" aria-haspopup="true" aria-expanded="false" aria-label="Demo Role Switch" title="Demo Role Switch (Browser Only)">' +
                '<i class="bi bi-person-badge" aria-hidden="true"></i>' +
              '</button>' +
              '<ul class="dropdown-menu dropdown-menu-end nav-profile-menu" aria-label="Demo Role Switch">' +
                '<li class="dropdown-header small text-muted-ax">Demo Role Switch (Browser Only)</li>' +
                '<li><a class="dropdown-item' + (portal.role === "student" ? " active" : "") + '" href="' + withRoot(cfg.portalHref || "portal/index.html") + '" data-demo-role="student"><i class="bi bi-mortarboard" aria-hidden="true"></i><span>Student View</span></a></li>' +
                '<li><a class="dropdown-item' + (portal.role === "admin" ? " active" : "") + '" href="' + withRoot(cfg.adminHref || "admin/index.html") + '" data-demo-role="admin"><i class="bi bi-speedometer2" aria-hidden="true"></i><span>Admin View</span></a></li>' +
                '<li><hr class="dropdown-divider"></li>' +
                '<li><a class="dropdown-item" href="' + withRoot(cfg.loginHref || "portal/login.html") + '"><i class="bi bi-person-gear" aria-hidden="true"></i><span>Demo Student Profiles</span></a></li>' +
                '<li><button type="button" class="dropdown-item" data-reset-demo-state="true"><i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i><span>Reset Sample State</span></button></li>' +
              '</ul>' +
            '</div>' +
            '<a href="' + withRoot("admissions.html") + '" class="btn-ax btn-emerald btn-ax-sm btn-header-cta d-none d-sm-inline-flex">' +
              '<span>Apply Now</span>' +
              '<i class="bi bi-arrow-right btn-arrow" aria-hidden="true"></i>' +
            '</a>' +
            '<button type="button" class="nav-icon-btn d-lg-none" data-bs-toggle="offcanvas" data-bs-target="#axMobileNav" aria-controls="axMobileNav" aria-label="Open menu">' +
              '<i class="bi bi-list fs-4" aria-hidden="true"></i>' +
            '</button>' +
          '</div>' +
        '</nav>' +
      '</div>';

    /* Inject Mobile Offcanvas once */
    if (!document.getElementById("axMobileNav")) {
      const drawer = document.createElement("div");
      drawer.className = "offcanvas offcanvas-end ax-offcanvas";
      drawer.tabIndex = -1;
      drawer.id = "axMobileNav";
      drawer.setAttribute("aria-labelledby", "axMobileNavLabel");
      drawer.innerHTML =
        '<div class="offcanvas-header">' +
          '<div id="axMobileNavLabel">' + renderBrandLockup(false) + '</div>' +
          '<button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close navigation"></button>' +
        '</div>' +
        '<div class="offcanvas-body d-flex flex-column">' +
          '<div class="flex-grow-1">' + renderMobileNav(activePageId) + '</div>' +
          '<div class="pt-3 mt-3 border-top border-ax d-grid gap-2">' +
            '<a href="' + withRoot("admissions.html") + '" class="btn-ax btn-emerald w-100">' +
              '<span>Apply Now</span><i class="bi bi-arrow-right btn-arrow" aria-hidden="true"></i>' +
            '</a>' +
            '<a href="' + withRoot(cfg.portalHref || "portal/index.html") + '" data-demo-role="student" class="btn-ax btn-outline-emerald btn-ax-sm w-100">' +
              '<i class="bi bi-mortarboard" aria-hidden="true"></i><span>Student View (Demo)</span>' +
            '</a>' +
            '<a href="' + withRoot(cfg.adminHref || "admin/index.html") + '" data-demo-role="admin" class="btn-ax btn-outline-emerald btn-ax-sm w-100">' +
              '<i class="bi bi-speedometer2" aria-hidden="true"></i><span>Admin View (Demo)</span>' +
            '</a>' +
          '</div>' +
        '</div>';
      document.body.appendChild(drawer);
    }
  }

  function renderCtaBanner(target) {
    const bgSrc = target.getAttribute("data-bg") || "";
    const bgMarkup = bgSrc
      ? '<img src="' + withRoot(bgSrc) + '" alt="" class="cta-banner__bg" loading="lazy">'
      : "";
    target.classList.add("cta-banner");
    target.innerHTML =
      bgMarkup +
      '<div class="container position-relative">' +
        '<div class="row align-items-center g-4">' +
          '<div class="col-lg-7">' +
            '<h2 class="section-title section-title--inverse mb-2">Ready to Start Your Journey at ' + esc(cfg.brand.fullName) + '?</h2>' +
            '<p class="section-lead section-lead--inverse mb-4">Speak with our admissions mentors and take the next step toward an inspiring academic and coaching path.</p>' +
            '<div class="d-flex flex-wrap gap-3">' +
              '<a href="' + withRoot("admissions.html") + '" class="btn-ax btn-mint">' +
                '<span>Apply Now</span><i class="bi bi-arrow-right btn-arrow" aria-hidden="true"></i>' +
              '</a>' +
              '<a href="' + withRoot("contact.html") + '" class="btn-ax btn-outline-frosted">' +
                '<i class="bi bi-telephone" aria-hidden="true"></i><span>Request Callback</span>' +
              '</a>' +
            '</div>' +
          '</div>' +
          '<div class="col-lg-5 text-lg-end d-none d-lg-block">' +
            '<div class="cta-banner__brand">' +
              '<img src="' + withRoot(cfg.brand.logoInverse) + '" alt="" width="54" height="60" class="opacity-95">' +
              '<span class="brand-lockup__text text-center">' +
                '<span class="brand-lockup__name text-white" style="font-size:0.95rem;">' + esc(cfg.brand.name) + '</span>' +
                '<span class="brand-lockup__sub text-mint" style="font-size:0.55rem;">' + esc(cfg.brand.subtitle) + '</span>' +
              '</span>' +
              '<span class="cta-banner__script" aria-hidden="true">Your Future<br>Our Priority</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function renderFooter(target) {
    const portal = getPortalState();
    target.classList.add("site-footer");
    target.setAttribute("role", "contentinfo");

    const columnsHtml = cfg.footerColumns.map(function (col) {
      const links = col.links.map(function (l) {
        return '<li><a href="' + withRoot(l.href) + '">' + esc(l.label) + '</a></li>';
      }).join("");
      return (
        '<div class="col-6 col-md-4 col-lg-3">' +
          '<h3 class="site-footer__heading">' + esc(col.heading) + '</h3>' +
          '<ul class="site-footer__links">' + links + '</ul>' +
        '</div>'
      );
    }).join("");

    const socialsHtml = cfg.socials.map(function (s) {
      return (
        '<a href="' + esc(s.href) + '" class="social-circle" aria-label="' + esc(s.label) + '" data-demo-social="' + esc(s.label) + '">' +
          '<i class="bi ' + esc(s.icon) + '" aria-hidden="true"></i>' +
        '</a>'
      );
    }).join("");

    target.innerHTML =
      '<div class="site-footer__main">' +
        '<div class="container">' +
          '<div class="row g-4">' +
            '<div class="col-lg-3">' +
              renderBrandLockup(true) +
              '<p class="mt-3 mb-3 text-white-50" style="font-size:0.84rem;line-height:1.6;">' + esc(cfg.brand.tagline) + '. Empowering learners through structured academics, expert coaching, and mentorship.</p>' +
              '<div class="d-flex flex-wrap gap-2">' + socialsHtml + '</div>' +
              '<div class="mt-3 d-flex flex-column align-items-start gap-2">' +
                '<a href="' + portal.href + '" class="d-inline-flex align-items-center gap-2 text-mint fw-semibold" style="font-size:0.82rem;">' +
                  '<i class="bi ' + esc(portal.icon) + '" aria-hidden="true"></i><span>' + esc(portal.signedIn ? "Open My Dashboard" : "Student Login / Portal") + '</span>' +
                '</a>' +
                '<a href="' + withRoot(cfg.adminHref) + '" class="d-inline-flex align-items-center gap-2 text-white-50 fw-medium" style="font-size:0.8rem;">' +
                  '<i class="bi bi-speedometer2" aria-hidden="true"></i><span>Open Admin Dashboard</span>' +
                '</a>' +
              '</div>' +
            '</div>' +
            columnsHtml +
            '<div class="col-md-4 col-lg-3">' +
              '<h3 class="site-footer__heading">Contact Us</h3>' +
              '<div class="site-footer__contact-item"><i class="bi bi-telephone" aria-hidden="true"></i><a href="tel:' + esc(cfg.contact.phoneRaw || "+914428154490") + '" class="text-white-50 text-decoration-none">' + esc(cfg.contact.phone) + '</a></div>' +
              '<div class="site-footer__contact-item"><i class="bi bi-envelope" aria-hidden="true"></i><a href="mailto:' + esc(cfg.contact.email) + '" class="text-white-50 text-decoration-none">' + esc(cfg.contact.email) + '</a></div>' +
              '<div class="site-footer__contact-item"><i class="bi bi-geo-alt" aria-hidden="true"></i><span>' + esc(cfg.contact.address) + '</span></div>' +
              '<div class="site-footer__contact-item"><i class="bi bi-clock" aria-hidden="true"></i><span>' + esc(cfg.contact.hours) + '</span></div>' +
              '<div class="mt-3">' +
                '<a href="' + AX.whatsappUrl() + '" target="_blank" rel="noopener noreferrer" class="btn-ax btn-mint btn-ax-sm">' +
                  '<i class="bi bi-whatsapp" aria-hidden="true"></i><span>WhatsApp Enquiry</span>' +
                '</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="site-footer__bottom">' +
        '<div class="container">' +
          '<div class="d-flex flex-column flex-md-row align-items-center justify-content-between gap-2">' +
            '<div>&copy; ' + cfg.brand.year + ' ' + esc(cfg.brand.fullName) + '. Developed by <strong class="text-white">' + esc(cfg.brand.developer) + '</strong> · <strong class="text-white">' + esc(cfg.brand.company) + '</strong>.</div>' +
            '<div class="d-flex flex-wrap align-items-center justify-content-center gap-3">' +
              '<button type="button" class="btn btn-link p-0 text-decoration-none" style="color:var(--ax-text-inverse-subtle);font-size:0.79rem;" data-bs-toggle="modal" data-bs-target="#axPolicyModal" data-policy-type="privacy">Privacy Notice</button>' +
              '<button type="button" class="btn btn-link p-0 text-decoration-none" style="color:var(--ax-text-inverse-subtle);font-size:0.79rem;" data-bs-toggle="modal" data-bs-target="#axPolicyModal" data-policy-type="terms">Terms of Use</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    /* Bind social demo feedback so no button is ever dead */
    target.querySelectorAll("[data-demo-social]").forEach(function (link) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        if (AX.ui && AX.ui.toast) {
          AX.ui.toast(link.getAttribute("data-demo-social") + " profile link opened.");
        }
      });
    });
  }

  function injectSharedModals() {
    if (!document.getElementById("axSearchModal")) {
      const searchModal = document.createElement("div");
      searchModal.className = "modal fade";
      searchModal.id = "axSearchModal";
      searchModal.tabIndex = -1;
      searchModal.setAttribute("aria-labelledby", "axSearchModalLabel");
      searchModal.setAttribute("aria-hidden", "true");
      searchModal.innerHTML =
        '<div class="modal-dialog modal-dialog-centered modal-lg">' +
          '<div class="modal-content">' +
            '<div class="modal-header">' +
              '<div class="d-flex align-items-center gap-2">' +
                '<h2 class="h5 mb-0" id="axSearchModalLabel"><i class="bi bi-search text-emerald me-2"></i>Quick Search</h2>' +
                '<span class="ax-kbd d-none d-sm-inline-flex">Ctrl K</span>' +
              '</div>' +
              '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close search"></button>' +
            '</div>' +
            '<div class="modal-body p-4">' +
              '<div class="search-field mb-3">' +
                '<i class="bi bi-search search-field__icon" aria-hidden="true"></i>' +
                '<input type="search" id="axGlobalSearchInput" class="form-control form-control-lg" placeholder="Search pages, courses, coaching, events, faculty, FAQs..." autocomplete="off">' +
              '</div>' +
              '<div id="axGlobalSearchResults" class="d-grid gap-2" style="max-height:360px;overflow-y:auto;"></div>' +
            '</div>' +
            '<div class="modal-footer justify-content-between py-2 px-4 small text-muted-ax">' +
              '<span>Use <span class="ax-kbd">&uarr;</span> <span class="ax-kbd">&darr;</span> to navigate &middot; <span class="ax-kbd">Enter</span> to open</span>' +
              '<span><span class="ax-kbd">Esc</span> to close</span>' +
            '</div>' +
          '</div>' +
        '</div>';
      document.body.appendChild(searchModal);

      const input = searchModal.querySelector("#axGlobalSearchInput");
      const results = searchModal.querySelector("#axGlobalSearchResults");
      let selectedIndex = -1;

      function buildSearchPool() {
        const pool = cfg.pages.map(function (p) {
          return { group: "Pages", title: p.title, sub: p.category, icon: p.icon, href: withRoot(p.href), hay: (p.title + " " + p.category + " " + p.keywords).toLowerCase() };
        });
        if (AX.storage) {
          AX.storage.getAll("courses").forEach(function (c) {
            pool.push({ group: "Courses", title: c.title, sub: c.category + " · " + c.duration, icon: c.icon || "bi-book", href: withRoot("courses.html?category=" + encodeURIComponent(c.category)), hay: (c.title + " " + c.category + " " + c.summary).toLowerCase() });
          });
          AX.storage.getAll("events").forEach(function (ev) {
            pool.push({ group: "Events", title: ev.title, sub: ev.day + " " + ev.month + " · " + ev.venue, icon: "bi-calendar-event", href: withRoot("events.html?event=" + encodeURIComponent(ev.id)), hay: (ev.title + " " + ev.category + " " + ev.venue).toLowerCase() });
          });
          AX.storage.getAll("faculty").forEach(function (f) {
            pool.push({ group: "Faculty", title: f.name, sub: f.role, icon: "bi-person-badge", href: withRoot("faculty.html"), hay: (f.name + " " + f.role + " " + f.department).toLowerCase() });
          });
        }
        return pool;
      }

      function syncSelection(items) {
        items.forEach(function (el, idx) {
          el.classList.toggle("is-selected", idx === selectedIndex);
          if (idx === selectedIndex) el.scrollIntoView({ block: "nearest" });
        });
      }

      function updateSearchResults(query) {
        const q = (query || "").trim().toLowerCase();
        const pool = buildSearchPool();
        const matches = q
          ? pool.filter(function (item) { return item.hay.indexOf(q) !== -1; }).slice(0, 14)
          : pool.filter(function (item) { return item.group === "Pages"; });

        selectedIndex = matches.length ? 0 : -1;

        if (!matches.length) {
          results.innerHTML =
            '<div class="empty-state py-4">' +
              '<p class="mb-0 text-muted-ax">No matching pages, courses, or events found for "<strong>' + esc(query) + '</strong>".</p>' +
            '</div>';
          return;
        }

        let lastGroup = "";
        results.innerHTML = matches.map(function (m, idx) {
          const groupHdr = m.group !== lastGroup
            ? '<div class="search-group-title">' + esc(m.group) + '</div>'
            : "";
          lastGroup = m.group;
          return (
            groupHdr +
            '<a class="search-result-item' + (idx === 0 ? " is-selected" : "") + '" href="' + esc(m.href) + '">' +
              '<span class="d-flex align-items-center gap-3">' +
                '<span class="metric-item__icon" style="width:36px;height:36px;font-size:1rem;"><i class="bi ' + esc(m.icon) + '"></i></span>' +
                '<span><strong class="d-block" style="font-size:0.92rem;">' + esc(m.title) + '</strong>' +
                '<small class="text-muted-ax">' + esc(m.sub) + '</small></span>' +
              '</span>' +
              '<i class="bi bi-arrow-right text-emerald"></i>' +
            '</a>'
          );
        }).join("");
      }

      input.addEventListener("input", function () { updateSearchResults(input.value); });
      input.addEventListener("keydown", function (e) {
        const items = Array.from(results.querySelectorAll(".search-result-item"));
        if (!items.length) return;
        if (e.key === "ArrowDown") {
          e.preventDefault();
          selectedIndex = (selectedIndex + 1) % items.length;
          syncSelection(items);
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          selectedIndex = (selectedIndex - 1 + items.length) % items.length;
          syncSelection(items);
        } else if (e.key === "Enter" && selectedIndex >= 0 && items[selectedIndex]) {
          e.preventDefault();
          window.location.href = items[selectedIndex].getAttribute("href");
        }
      });

      searchModal.addEventListener("shown.bs.modal", function () {
        updateSearchResults(input.value);
        input.focus();
      });

      /* Global Ctrl+K / Cmd+K shortcut */
      document.addEventListener("keydown", function (e) {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
          e.preventDefault();
          if (window.bootstrap && window.bootstrap.Modal) {
            window.bootstrap.Modal.getOrCreateInstance(searchModal).toggle();
          }
        }
      });
    }

    if (!document.getElementById("axPolicyModal")) {
      const policyModal = document.createElement("div");
      policyModal.className = "modal fade";
      policyModal.id = "axPolicyModal";
      policyModal.tabIndex = -1;
      policyModal.setAttribute("aria-labelledby", "axPolicyModalLabel");
      policyModal.setAttribute("aria-hidden", "true");
      policyModal.innerHTML =
        '<div class="modal-dialog modal-dialog-centered">' +
          '<div class="modal-content">' +
            '<div class="modal-header">' +
              '<h2 class="h5 mb-0" id="axPolicyModalLabel">Demo &amp; Privacy Notice</h2>' +
              '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>' +
            '</div>' +
            '<div class="modal-body p-4" id="axPolicyModalBody">' +
              '<p class="mb-2">' + esc(cfg.demoNotice) + '</p>' +
              '<p class="mb-0 text-muted-ax small">No personal information is transmitted to external servers.</p>' +
            '</div>' +
            '<div class="modal-footer">' +
              '<button type="button" class="btn-ax btn-emerald btn-ax-sm" data-bs-dismiss="modal">Understood</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      document.body.appendChild(policyModal);

      policyModal.addEventListener("show.bs.modal", function (event) {
        const trigger = event.relatedTarget;
        const type = trigger ? trigger.getAttribute("data-policy-type") : "privacy";
        const titleEl = policyModal.querySelector("#axPolicyModalLabel");
        const bodyEl = policyModal.querySelector("#axPolicyModalBody");
        if (type === "terms") {
          titleEl.textContent = "Terms of Use";
          bodyEl.innerHTML =
            '<p class="mb-2">' + esc(cfg.demoNotice) + '</p>' +
            '<p class="mb-0 text-muted-ax small">Developed by <strong>' + esc(cfg.brand.developer) + '</strong> at <strong>' + esc(cfg.brand.company) + '</strong>.</p>';
        } else {
          titleEl.textContent = "Privacy Notice";
          bodyEl.innerHTML =
            '<p class="mb-2">Enquiry submissions, admission forms, and Admin Dashboard records are saved directly inside your browser storage (<code>localStorage</code>) on this static site.</p>' +
            '<p class="mb-0 text-muted-ax small">You can clear or reset saved records at any time from the Admin Dashboard.</p>';
        }
      });
    }
  }

  function injectScrollTop() {
    if (document.getElementById("axScrollTop")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "axScrollTop";
    btn.className = "scroll-top-btn";
    btn.setAttribute("aria-label", "Back to top");
    btn.innerHTML =
      '<svg class="scroll-top-btn__ring" viewBox="0 0 46 46" aria-hidden="true">' +
        '<circle class="scroll-top-btn__track" cx="23" cy="23" r="20"></circle>' +
        '<circle class="scroll-top-btn__bar" cx="23" cy="23" r="20" stroke-dasharray="125.66" stroke-dashoffset="125.66"></circle>' +
      '</svg>' +
      '<i class="bi bi-arrow-up position-relative" aria-hidden="true"></i>';
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    document.body.appendChild(btn);
  }

  AX.layout = {
    init: function () {
      const activePageId = document.body.getAttribute("data-page") || "";

      const headerHost = document.querySelector("[data-component='header']");
      if (headerHost) renderHeader(headerHost, activePageId);

      if (!document.body.hasAttribute("data-profile-auth-bound")) {
        document.body.setAttribute("data-profile-auth-bound", "1");
        document.addEventListener("click", function (e) {
          const roleLink = e.target.closest("[data-demo-role]");
          if (roleLink) {
            const role = roleLink.getAttribute("data-demo-role");
            if (AX.auth && typeof AX.auth.setDemoRole === "function") {
              AX.auth.setDemoRole(role);
            } else {
              try {
                const rKey = (cfg.storageKeys && cfg.storageKeys.role) || "antixor_edu_v1_role";
                window.localStorage.setItem(rKey, role === "admin" ? "admin" : "student");
              } catch (_) {}
            }
            return;
          }
          const resetBtn = e.target.closest("[data-reset-demo-state]");
          if (resetBtn) {
            e.preventDefault();
            if (AX.data && typeof AX.data.resetToDefaults === "function") AX.data.resetToDefaults();
            if (AX.auth && typeof AX.auth.resetDemoState === "function") AX.auth.resetDemoState();
            if (AX.ui && typeof AX.ui.toast === "function") AX.ui.toast("Sample demo state reset.");
            window.location.reload();
          }
        });
      }

      const ctaHost = document.querySelector("[data-component='cta-banner']");
      if (ctaHost) renderCtaBanner(ctaHost);

      const footerHost = document.querySelector("[data-component='footer']");
      if (footerHost) renderFooter(footerHost);

      injectSharedModals();
      injectScrollTop();
      if (AX.theme && AX.theme.syncUi) AX.theme.syncUi();
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    AX.layout.init();
  });
})(window, document);
