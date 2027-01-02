/* ============================================================================
   ANTIXOR ACADEMY — SHARED UI INTERACTIONS & HELPERS
   Phase 1: Project Setup & Design System
   Provides scroll reveals, animated stat counters, toast alerts,
   lightbox/video modals, sticky header state, scroll-top toggle & validation.
   ============================================================================ */

(function (window, document) {
  "use strict";

  const AX = (window.AX = window.AX || {});
  const esc = AX.escapeHtml;

  /* --------------------------------------------------------------------------
     Toast Notifications
     -------------------------------------------------------------------------- */
  function ensureToastContainer() {
    let box = document.getElementById("axToastContainer");
    if (!box) {
      box = document.createElement("div");
      box.id = "axToastContainer";
      box.className = "ax-toast-container";
      box.setAttribute("aria-live", "polite");
      box.setAttribute("aria-atomic", "true");
      document.body.appendChild(box);
    }
    return box;
  }

  function toast(message, variant, durationMs) {
    const box = ensureToastContainer();
    const type = variant || "success";
    const icon =
      type === "error" ? "bi-exclamation-circle" :
      type === "warning" ? "bi-exclamation-triangle" :
      "bi-check-circle";

    const el = document.createElement("div");
    el.className = "ax-toast" + (type !== "success" ? " ax-toast--" + type : "");
    el.setAttribute("role", "status");
    el.innerHTML =
      '<i class="bi ' + icon + ' mt-1 flex-shrink-0" style="color:var(--ax-mint-300);" aria-hidden="true"></i>' +
      '<span>' + esc(message) + '</span>' +
      '<button type="button" class="ax-toast__close" aria-label="Dismiss">&times;</button>';

    if (type === "error") el.querySelector("i").style.color = "#f06d5e";
    if (type === "warning") el.querySelector("i").style.color = "var(--ax-star)";

    function removeToast() {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      el.style.transition = "opacity 180ms ease, transform 180ms ease";
      window.setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 190);
    }

    el.querySelector(".ax-toast__close").addEventListener("click", removeToast);
    box.appendChild(el);
    window.setTimeout(removeToast, durationMs || 3400);
  }

  /* --------------------------------------------------------------------------
     Scroll Reveal Observer
     -------------------------------------------------------------------------- */
  function initReveals() {
    const nodes = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale");
    if (!nodes.length) return;

    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      nodes.forEach(function (n) { n.classList.add("is-visible"); });
      return;
    }

    const observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: "0px 0px -12px 0px" });

    nodes.forEach(function (node) { observer.observe(node); });
  }

  /* --------------------------------------------------------------------------
     Animated Number Counters
     Usage: <span data-count-to="10000" data-count-suffix="+">0</span>
     -------------------------------------------------------------------------- */
  function animateSingleCounter(el) {
    const target = parseFloat(el.getAttribute("data-count-to") || "0");
    const suffix = el.getAttribute("data-count-suffix") || "";
    const prefix = el.getAttribute("data-count-prefix") || "";
    const decimals = parseInt(el.getAttribute("data-count-decimals") || "0", 10);
    const duration = 1200;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = prefix + target.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
      return;
    }

    const startTime = performance.now();
    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      el.textContent = prefix + value.toLocaleString(undefined, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      }) + suffix;
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = prefix + target.toLocaleString(undefined, {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals
        }) + suffix;
      }
    }
    requestAnimationFrame(tick);
  }

  function initCounters() {
    const counters = document.querySelectorAll("[data-count-to]");
    if (!counters.length) return;

    if (!("IntersectionObserver" in window)) {
      counters.forEach(animateSingleCounter);
      return;
    }

    const obs = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateSingleCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });

    counters.forEach(function (c) { obs.observe(c); });
  }

  /* --------------------------------------------------------------------------
     Reusable Lightbox / Media Preview Modal
     -------------------------------------------------------------------------- */
  function ensureMediaModal() {
    let modal = document.getElementById("axMediaModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.className = "modal fade";
      modal.id = "axMediaModal";
      modal.tabIndex = -1;
      modal.setAttribute("aria-hidden", "true");
      modal.innerHTML =
        '<div class="modal-dialog modal-dialog-centered modal-lg">' +
          '<div class="modal-content bg-forest-950 text-white border-0">' +
            '<div class="modal-header border-secondary border-opacity-25">' +
              '<h2 class="h6 mb-0 text-white" id="axMediaModalTitle">Preview</h2>' +
              '<button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>' +
            '</div>' +
            '<div class="modal-body p-0" id="axMediaModalBody"></div>' +
            '<div class="modal-footer border-secondary border-opacity-25 justify-content-between" id="axMediaModalCaptionWrap">' +
              '<small class="text-white-50" id="axMediaModalCaption"></small>' +
              '<button type="button" class="btn-ax btn-mint btn-ax-sm" data-bs-dismiss="modal">Close</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      document.body.appendChild(modal);
    }
    return modal;
  }

  let lightboxItems = [];
  let lightboxIdx = 0;

  function renderLightboxSlide() {
    const modal = ensureMediaModal();
    const item = lightboxItems[lightboxIdx];
    if (!item) return;
    const hasMulti = lightboxItems.length > 1;
    modal.querySelector("#axMediaModalTitle").textContent = item.title || "Campus Gallery";
    modal.querySelector("#axMediaModalBody").innerHTML =
      '<div class="ax-lightbox-stage">' +
        '<img src="' + esc(item.src) + '" alt="' + esc(item.title || "Preview") + '" class="w-100 fade-in-panel" style="max-height:72vh;object-fit:contain;background:#031510;">' +
        (hasMulti
          ? '<button type="button" class="ax-lightbox-nav ax-lightbox-nav--prev" id="axLbPrev" aria-label="Previous image"><i class="bi bi-chevron-left"></i></button>' +
            '<button type="button" class="ax-lightbox-nav ax-lightbox-nav--next" id="axLbNext" aria-label="Next image"><i class="bi bi-chevron-right"></i></button>'
          : "") +
      '</div>';
    const counter = hasMulti ? " (" + (lightboxIdx + 1) + " / " + lightboxItems.length + ")" : "";
    modal.querySelector("#axMediaModalCaption").textContent = (item.caption || "") + counter;

    const prevBtn = modal.querySelector("#axLbPrev");
    const nextBtn = modal.querySelector("#axLbNext");
    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        lightboxIdx = (lightboxIdx - 1 + lightboxItems.length) % lightboxItems.length;
        renderLightboxSlide();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        lightboxIdx = (lightboxIdx + 1) % lightboxItems.length;
        renderLightboxSlide();
      });
    }
  }

  function openLightbox(src, title, caption, gallery, startIdx) {
    stopReelPlayback();
    const modal = ensureMediaModal();
    if (Array.isArray(gallery) && gallery.length) {
      lightboxItems = gallery;
      lightboxIdx = Math.max(0, Math.min(gallery.length - 1, startIdx || 0));
    } else {
      lightboxItems = [{ src: src, title: title, caption: caption }];
      lightboxIdx = 0;
    }
    renderLightboxSlide();

    function onKeyNav(e) {
      if (lightboxItems.length <= 1) return;
      if (e.key === "ArrowLeft") {
        lightboxIdx = (lightboxIdx - 1 + lightboxItems.length) % lightboxItems.length;
        renderLightboxSlide();
      } else if (e.key === "ArrowRight") {
        lightboxIdx = (lightboxIdx + 1) % lightboxItems.length;
        renderLightboxSlide();
      }
    }
    document.addEventListener("keydown", onKeyNav);
    modal.addEventListener("hidden.bs.modal", function () {
      document.removeEventListener("keydown", onKeyNav);
    }, { once: true });

    if (window.bootstrap && window.bootstrap.Modal) {
      window.bootstrap.Modal.getOrCreateInstance(modal).show();
    }
  }

  function stopReelPlayback() {
    document.querySelectorAll("#axMediaModal video, #axMediaModal audio").forEach(function (el) {
      if (!el.paused) el.pause();
    });
  }

  function resolveAsset(path, prefix) {
    return /^(https?:|\/)/.test(path) ? path : prefix + path;
  }

  function openVideoModal(title, description, highlights, options) {
    stopReelPlayback();
    const modal = ensureMediaModal();
    const opts = options || {};
    const prefix = document.body.getAttribute("data-root") || "";
    const mediaBody = modal.querySelector("#axMediaModalBody");
    const captionEl = modal.querySelector("#axMediaModalCaption");
    const src = resolveAsset(opts.videoSrc || "assets/video/campus-tour.mp4", prefix);
    const poster = opts.poster ? ' poster="' + esc(resolveAsset(opts.poster, prefix)) + '"' : "";

    modal.querySelector("#axMediaModalTitle").textContent = title || "Antixor Academy Video";
    mediaBody.innerHTML =
      '<video controls autoplay playsinline preload="metadata" class="w-100 d-block bg-black" style="max-height:72vh;"' + poster + '>' +
        '<source src="' + esc(src) + '" type="video/mp4">' +
        'Your browser does not support embedded HTML5 video.' +
      '</video>';
    captionEl.textContent = description || "";

    const vid = mediaBody.querySelector("video");
    if (vid) {
      vid.play().catch(function () {});
    }
    modal.addEventListener("hidden.bs.modal", stopReelPlayback, { once: true });
    if (window.bootstrap && window.bootstrap.Modal) {
      window.bootstrap.Modal.getOrCreateInstance(modal).show();
    }
  }

  /* --------------------------------------------------------------------------
     Scroll Effects (Top Progress Bar + SVG Back-to-Top Ring + Parallax-Lite)
     -------------------------------------------------------------------------- */
  function initScrollEffects() {
    let progressBar = document.getElementById("axScrollProgress");
    if (!progressBar && document.body && document.body.getAttribute("data-page") !== "admin") {
      progressBar = document.createElement("div");
      progressBar.id = "axScrollProgress";
      progressBar.className = "ax-scroll-progress";
      document.body.appendChild(progressBar);
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ticking = false;

    function update() {
      ticking = false;
      const y = window.scrollY || window.pageYOffset;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.max(0, Math.min(1, y / maxScroll));

      const header = document.querySelector(".site-header");
      if (header) header.classList.toggle("is-scrolled", y > 18);

      if (progressBar) {
        progressBar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
      }

      const topBtn = document.getElementById("axScrollTop");
      if (topBtn) {
        topBtn.classList.toggle("is-visible", y > 320);
        const ringBar = topBtn.querySelector(".scroll-top-btn__bar");
        if (ringBar) {
          const c = 125.66;
          ringBar.style.strokeDashoffset = (c * (1 - ratio)).toFixed(2);
        }
      }

      if (!reduceMotion && window.innerWidth >= 992) {
        const spiritBg = document.querySelector(".spirit-banner__bg");
        if (spiritBg) {
          const rect = spiritBg.parentElement.getBoundingClientRect();
          if (rect.bottom > 0 && rect.top < window.innerHeight) {
            const shift = ((rect.top / window.innerHeight) - 0.5) * -28;
            spiritBg.style.transform = "scale(1.08) translate3d(0, " + shift.toFixed(1) + "px, 0)";
          }
        }
      }
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
  }

  /* --------------------------------------------------------------------------
     Form Validation Helper (Auto-focus first invalid control)
     -------------------------------------------------------------------------- */
  function bindValidation(formEl, onValidSubmit) {
    if (!formEl) return;
    formEl.addEventListener("submit", function (event) {
      event.preventDefault();
      event.stopPropagation();
      if (!formEl.checkValidity()) {
        formEl.classList.add("was-validated");
        const firstInvalid = formEl.querySelector(":invalid");
        if (firstInvalid) {
          firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
          firstInvalid.focus({ preventScroll: true });
        }
        toast("Please review the highlighted fields and try again.", "warning");
        return;
      }
      formEl.classList.add("was-validated");
      if (typeof onValidSubmit === "function") onValidSubmit(formEl);
    });
  }

  /* --------------------------------------------------------------------------
     Theme Switcher (Light Forest & White <-> Deep Forest Dark)
     -------------------------------------------------------------------------- */
  const THEME_KEY = (AX.config && AX.config.themeStorageKey) || "antixor_edu_v1_theme";

  function getStoredTheme() {
    try {
      return window.localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
    } catch (_) {
      return "light";
    }
  }

  function syncThemeUi(theme) {
    const isDark = theme === "dark";
    const prefix = document.body ? (document.body.getAttribute("data-root") || "") : "";

    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", isDark ? "true" : "false");
      btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      btn.setAttribute("title", isDark ? "Switch to light mode" : "Switch to dark mode");
      const icon = btn.querySelector("i");
      if (icon) {
        icon.className = isDark ? "bi bi-sun" : "bi bi-moon-stars";
      }
    });

    document.querySelectorAll("[data-theme-logo]").forEach(function (img) {
      const targetPath = isDark ? AX.config.brand.logoInverse : AX.config.brand.logoLight;
      img.setAttribute("src", prefix + targetPath);
    });
  }

  function applyTheme(theme, persist) {
    const next = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    if (persist !== false) {
      try { window.localStorage.setItem(THEME_KEY, next); } catch (_) {}
    }
    syncThemeUi(next);
    window.dispatchEvent(new CustomEvent("ax:theme-change", { detail: { theme: next } }));
    return next;
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    return applyTheme(current === "dark" ? "light" : "dark", true);
  }

  /* Apply immediately on script load */
  applyTheme(getStoredTheme(), false);

  AX.theme = {
    get: function () { return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light"; },
    set: function (t) { return applyTheme(t, true); },
    toggle: toggleTheme,
    syncUi: function () { syncThemeUi(AX.theme.get()); }
  };

  AX.ui = {
    toast: toast,
    openLightbox: openLightbox,
    openVideoModal: openVideoModal,
    bindValidation: bindValidation,
    initReveals: initReveals,
    initCounters: initCounters
  };

  /* --------------------------------------------------------------------------
     GPU Cursor Spotlight Tracker (.ax-spotlight cards)
     -------------------------------------------------------------------------- */
  function initSpotlights() {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let activeCard = null;
    let rafPending = false;
    let lastX = 0;
    let lastY = 0;

    function updateGlow() {
      rafPending = false;
      if (!activeCard) return;
      const rect = activeCard.getBoundingClientRect();
      activeCard.style.setProperty("--mx", (lastX - rect.left).toFixed(1) + "px");
      activeCard.style.setProperty("--my", (lastY - rect.top).toFixed(1) + "px");
    }

    document.addEventListener("mousemove", function (e) {
      const card = e.target.closest(".ax-spotlight");
      activeCard = card;
      if (!card) return;
      lastX = e.clientX;
      lastY = e.clientY;
      if (!rafPending) {
        rafPending = true;
        window.requestAnimationFrame(updateGlow);
      }
    }, { passive: true });
  }

  document.addEventListener("DOMContentLoaded", function () {
    syncThemeUi(getStoredTheme());
    initReveals();
    initCounters();
    initScrollEffects();
    initSpotlights();

    /* Delegate theme toggle clicks across header, drawer & admin topbar */
    document.addEventListener("click", function (e) {
      const themeBtn = e.target.closest("[data-theme-toggle]");
      if (themeBtn) {
        e.preventDefault();
        toggleTheme();
        return;
      }
      const trigger = e.target.closest("[data-lightbox-src]");
      if (trigger) {
        e.preventDefault();
        const allTriggers = Array.from(document.querySelectorAll("[data-lightbox-src]"));
        const gallery = allTriggers.map(function (el) {
          return {
            src: el.getAttribute("data-lightbox-src"),
            title: el.getAttribute("data-lightbox-title"),
            caption: el.getAttribute("data-lightbox-caption")
          };
        });
        const idx = Math.max(0, allTriggers.indexOf(trigger));
        openLightbox(
          trigger.getAttribute("data-lightbox-src"),
          trigger.getAttribute("data-lightbox-title"),
          trigger.getAttribute("data-lightbox-caption"),
          gallery,
          idx
        );
      }
    });
  });
})(window, document);
