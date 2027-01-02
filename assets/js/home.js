/* ============================================================================
   ANTIXOR ACADEMY — HOMEPAGE INTERACTIONS & RENDERER
   Phase 2: Populates dynamic sections from LocalStorage (AX.data)
   ============================================================================ */

(function (window, document) {
  "use strict";

  const AX = (window.AX = window.AX || {});
  const esc = AX.escapeHtml;

  let activeCategory = "All";
  let currentSlide = 0;

  /* Hydrate Editable Site Content (supports Admin Dashboard Module 10 live edits) */
  function hydrateContent() {
    const content = AX.storage.read("content", AX.data.seeds.content);
    const map = {
      heroEyebrow: document.getElementById("homeHeroEyebrow"),
      heroTitlePrefix: document.getElementById("homeHeroTitlePrefix"),
      heroTitleHighlight: document.getElementById("homeHeroTitleHighlight"),
      heroSubtitle: document.getElementById("homeHeroSubtitle"),
      heroScript: document.getElementById("homeHeroScript"),
      bannerHeading: document.getElementById("homeBannerHeading"),
      bannerBody: document.getElementById("homeBannerBody"),
      aboutEyebrow: document.getElementById("homeAboutEyebrow"),
      aboutHeading: document.getElementById("homeAboutHeading"),
      aboutBody: document.getElementById("homeAboutBody"),
      spiritHeading: document.getElementById("homeSpiritHeading"),
      spiritSubtitle: document.getElementById("homeSpiritSubtitle")
    };
    Object.keys(map).forEach(function (key) {
      if (map[key] && content[key]) {
        map[key].textContent = content[key];
      }
    });
  }

  /* 5-Column Discipline Icon Cards */
  function renderDisciplines() {
    const host = document.getElementById("homeDisciplines");
    if (!host) return;
    host.innerHTML = AX.data.static.disciplines.map(function (item, idx) {
      return (
        '<a href="' + esc(item.href) + '" class="discipline-card ax-spotlight">' +
          '<div class="discipline-card__top">' +
            '<div class="discipline-card__icon"><i class="bi ' + esc(item.icon) + '" aria-hidden="true"></i></div>' +
            '<span class="discipline-card__num">0' + (idx + 1) + '</span>' +
          '</div>' +
          '<h3 class="discipline-card__title">' + esc(item.title) + '</h3>' +
          '<p class="discipline-card__desc">' + esc(item.desc) + '</p>' +
          '<span class="discipline-card__arrow"><span>Explore</span><i class="bi bi-arrow-right" aria-hidden="true"></i></span>' +
        '</a>'
      );
    }).join("");
  }

  /* Filterable 3x2 Programs Showcase */
  function renderPrograms(category) {
    const host = document.getElementById("homeProgramsGrid");
    if (!host) return;

    const allCourses = AX.storage.getAll("courses");
    let list;
    if (category === "All") {
      const featured = allCourses.filter(function (c) { return c.featured; });
      list = (featured.length ? featured : allCourses).slice(0, 6);
    } else {
      list = allCourses.filter(function (c) { return c.category === category; }).slice(0, 6);
    }

    if (!list.length) {
      host.innerHTML =
        '<div class="col-12"><div class="empty-state">' +
          '<div class="empty-state__icon"><i class="bi bi-journal-x"></i></div>' +
          '<h3 class="h5 mb-1">No programmes in this filter yet</h3>' +
          '<p class="text-muted-ax mb-3">Try selecting another track or browse the complete catalog.</p>' +
          '<a href="courses.html" class="btn-ax btn-emerald btn-ax-sm"><span>View All Courses</span><i class="bi bi-arrow-right btn-arrow"></i></a>' +
        '</div></div>';
      return;
    }

    host.innerHTML = list.map(function (c, idx) {
      const href = "courses.html?category=" + encodeURIComponent(c.category);
      return (
        '<div class="col-md-6 col-lg-4 fade-in-panel" style="--stagger-i:' + idx + ';">' +
          '<article class="program-card ax-spotlight">' +
            '<div class="program-card__media">' +
              '<img src="' + esc(c.image) + '" alt="' + esc(c.title) + '" loading="lazy">' +
            '</div>' +
            '<div class="program-card__body">' +
              '<span class="program-card__icon-chip" aria-hidden="true"><i class="bi ' + esc(c.icon || "bi-book") + '"></i></span>' +
              '<span class="program-card__meta">' + esc(c.category) + '</span>' +
              '<h3 class="program-card__title">' + esc(c.title) + '</h3>' +
              '<p class="program-card__desc">' + esc(c.summary) + '</p>' +
              '<div class="program-card__footer">' +
                '<a href="' + esc(href) + '" class="link-arrow"><span>Explore</span><i class="bi bi-arrow-right" aria-hidden="true"></i></a>' +
                '<span class="ax-badge ax-badge--neutral">' + esc(c.duration) + '</span>' +
              '</div>' +
            '</div>' +
          '</article>' +
        '</div>'
      );
    }).join("");
  }

  function bindProgramTabs() {
    const bar = document.getElementById("homeProgramTabs");
    if (!bar) return;
    bar.addEventListener("click", function (e) {
      const btn = e.target.closest(".filter-tab");
      if (!btn) return;
      activeCategory = btn.getAttribute("data-category") || "All";
      bar.querySelectorAll(".filter-tab").forEach(function (t) {
        const isCurrent = t === btn;
        t.classList.toggle("is-active", isCurrent);
        t.setAttribute("aria-selected", isCurrent ? "true" : "false");
      });
      renderPrograms(activeCategory);
    });
  }

  /* Testimonials Carousel (3 cards per slide on desktop) */
  function getPerSlide() {
    if (window.innerWidth < 768) return 1;
    if (window.innerWidth < 992) return 2;
    return 3;
  }

  function renderStars(count) {
    const total = Math.max(1, Math.min(5, parseInt(count || 5, 10)));
    let html = "";
    for (let i = 0; i < total; i++) {
      html += '<i class="bi bi-star-fill" aria-hidden="true"></i>';
    }
    return html;
  }

  function renderTestimonials() {
    const track = document.getElementById("homeTestimonialsTrack");
    const dotsHost = document.getElementById("homeTestimonialDots");
    if (!track || !dotsHost) return;

    const items = AX.storage.getAll("testimonials");
    if (!items.length) return;

    const perSlide = getPerSlide();
    const totalSlides = Math.max(1, Math.ceil(items.length / perSlide));
    if (currentSlide >= totalSlides) currentSlide = 0;

    const start = currentSlide * perSlide;
    const slice = items.slice(start, start + perSlide);
    const colClass = perSlide === 1 ? "col-12" : perSlide === 2 ? "col-md-6" : "col-lg-4";

    track.innerHTML = slice.map(function (t, idx) {
      return (
        '<div class="' + colClass + ' fade-in-panel" style="--stagger-i:' + idx + ';">' +
          '<article class="testimonial-card ax-spotlight">' +
            '<img src="' + esc(t.avatar) + '" alt="' + esc(t.name) + '" class="testimonial-card__avatar" width="52" height="52" loading="lazy">' +
            '<div>' +
              '<p class="testimonial-card__quote">&ldquo;' + esc(t.quote) + '&rdquo;</p>' +
              '<p class="testimonial-card__author">' + esc(t.name) + '</p>' +
              '<p class="testimonial-card__role">' + esc(t.role) + '</p>' +
              '<div class="star-rating" aria-label="' + esc(t.rating) + ' out of 5 stars">' + renderStars(t.rating) + '</div>' +
            '</div>' +
          '</article>' +
        '</div>'
      );
    }).join("");

    let dotsHtml = "";
    for (let i = 0; i < totalSlides; i++) {
      dotsHtml +=
        '<button type="button" class="carousel-dot' + (i === currentSlide ? " is-active" : "") + '" ' +
        'data-slide="' + i + '" aria-label="Show testimonial group ' + (i + 1) + '"></button>';
    }
    dotsHost.innerHTML = dotsHtml;
  }

  function bindTestimonialsControls() {
    const prev = document.getElementById("homeTestPrev");
    const next = document.getElementById("homeTestNext");
    const dots = document.getElementById("homeTestimonialDots");
    const track = document.getElementById("homeTestimonialsTrack");
    const carouselWrap = track ? track.closest(".testimonial-carousel") : null;
    let autoPlayTimer = null;
    let isPaused = false;

    function step(delta) {
      const total = AX.storage.getAll("testimonials").length;
      const pages = Math.max(1, Math.ceil(total / getPerSlide()));
      currentSlide = (currentSlide + delta + pages) % pages;
      renderTestimonials();
    }

    function startAutoPlay() {
      stopAutoPlay();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      autoPlayTimer = window.setInterval(function () {
        if (!isPaused) step(1);
      }, 6500);
    }

    function stopAutoPlay() {
      if (autoPlayTimer) {
        window.clearInterval(autoPlayTimer);
        autoPlayTimer = null;
      }
    }

    if (prev) prev.addEventListener("click", function () { step(-1); startAutoPlay(); });
    if (next) next.addEventListener("click", function () { step(1); startAutoPlay(); });
    if (dots) {
      dots.addEventListener("click", function (e) {
        const dot = e.target.closest("[data-slide]");
        if (!dot) return;
        currentSlide = parseInt(dot.getAttribute("data-slide"), 10) || 0;
        renderTestimonials();
        startAutoPlay();
      });
    }

    if (carouselWrap) {
      carouselWrap.addEventListener("mouseenter", function () { isPaused = true; });
      carouselWrap.addEventListener("mouseleave", function () { isPaused = false; });
      carouselWrap.addEventListener("focusin", function () { isPaused = true; });
      carouselWrap.addEventListener("focusout", function () { isPaused = false; });

      let touchStartX = 0;
      carouselWrap.addEventListener("touchstart", function (e) {
        if (e.changedTouches && e.changedTouches[0]) touchStartX = e.changedTouches[0].clientX;
        isPaused = true;
      }, { passive: true });
      carouselWrap.addEventListener("touchend", function (e) {
        if (e.changedTouches && e.changedTouches[0]) {
          const dx = e.changedTouches[0].clientX - touchStartX;
          if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1);
        }
        isPaused = false;
      }, { passive: true });
    }

    let resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(renderTestimonials, 180);
    });

    startAutoPlay();
  }

  /* Latest News & Updates (3 editorial cards) */
  function renderNews() {
    const host = document.getElementById("homeNewsGrid");
    if (!host) return;
    const posts = AX.data.static.blogPosts.slice(0, 3);
    host.innerHTML = posts.map(function (p, idx) {
      return (
        '<div class="col-md-6 col-lg-4 reveal delay-' + (idx + 1) + '">' +
          '<article class="news-card ax-spotlight">' +
            '<div class="news-card__media">' +
              '<img src="' + esc(p.image) + '" alt="' + esc(p.title) + '" loading="lazy">' +
            '</div>' +
            '<div class="news-card__body">' +
              '<span class="news-card__date">' + esc(p.date) + ' · ' + esc(p.category) + '</span>' +
              '<h3 class="news-card__title">' + esc(p.title) + '</h3>' +
              '<p class="news-card__excerpt">' + esc(p.excerpt) + '</p>' +
              '<a href="blog.html?post=' + encodeURIComponent(p.id) + '" class="link-arrow"><span>Read More</span><i class="bi bi-arrow-right" aria-hidden="true"></i></a>' +
            '</div>' +
          '</article>' +
        '</div>'
      );
    }).join("");
  }

  /* Upcoming Events List (3 compact stacked rows) */
  function renderEvents() {
    const host = document.getElementById("homeEventsList");
    if (!host) return;
    const events = AX.storage.getAll("events").slice(0, 3);
    host.innerHTML = events.map(function (ev) {
      return (
        '<a href="events.html?event=' + encodeURIComponent(ev.id) + '" class="event-row">' +
          '<div class="event-date-badge">' +
            '<span class="event-date-badge__day">' + esc(ev.day) + '</span>' +
            '<span class="event-date-badge__month">' + esc(ev.month) + '</span>' +
          '</div>' +
          '<div>' +
            '<div class="event-row__title">' + esc(ev.title) + '</div>' +
            '<div class="event-row__meta">' +
              '<span><i class="bi bi-geo-alt me-1" aria-hidden="true"></i>' + esc(ev.venue) + '</span>' +
              '<span><i class="bi bi-clock me-1" aria-hidden="true"></i>' + esc(ev.time) + '</span>' +
            '</div>' +
          '</div>' +
          '<i class="bi bi-chevron-right ms-auto text-muted-ax" aria-hidden="true"></i>' +
        '</a>'
      );
    }).join("");
  }

  /* Campus Video & Feature Modals */
  function bindVideoTriggers() {
    const heroBtn = document.getElementById("homeWatchTourBtn");
    const badgeBtn = document.getElementById("homeHandsOnPlayBtn");
    const eventsBtn = document.getElementById("homeEventsPlayBtn");

    if (heroBtn) {
      heroBtn.addEventListener("click", function () {
        AX.ui.openVideoModal(
          "Antixor Academy — Campus Tour",
          "Walk through our glass-and-brick academic wing, sunlit library, innovation labs, and shaded green courtyard.",
          [
            "Modern smart classrooms & prototyping bays",
            "Central digital library open until 9 PM",
            "Dedicated coaching mentor lounges & test centers"
          ],
          { videoSrc: "assets/video/campus-tour.mp4", poster: "assets/img/hero-campus-student.jpg" }
        );
      });
    }

    if (badgeBtn) {
      badgeBtn.addEventListener("click", function () {
        AX.ui.openVideoModal(
          "Hands-on Learning at Antixor",
          "Every academic and coaching pathway pairs structured theory with live labs, projects, and weekly mentor clinics.",
          [
            "Applied capstone studio in every semester",
            "Weekly mock test diagnostics & doubt sessions",
            "Direct portfolio reviews with industry mentors"
          ],
          { videoSrc: "assets/video/hands-on-learning.mp4", poster: "assets/img/course-dev-desk.jpg" }
        );
      });
    }

    if (eventsBtn) {
      eventsBtn.addEventListener("click", function () {
        AX.ui.openVideoModal(
          "Student Life, Workshops & Career Fairs",
          "Explore highlights from our annual career fairs, AI innovation sprints, cultural evenings, and international meet-ups.",
          [
            "45+ recruiters participating in Career Fair 2026",
            "Monthly hands-on technology & design workshops",
            "Active student clubs and global exchange network"
          ],
          { videoSrc: "assets/video/student-life.mp4", poster: "assets/img/event-career-fair.jpg" }
        );
      });
    }
  }

  /* Expert Faculty & Student Success Preview */
  function renderFacultyAndSuccess() {
    const facHost = document.getElementById("homeFacultyGrid");
    if (facHost) {
      const leaders = AX.storage.getAll("faculty").slice(0, 3);
      facHost.innerHTML = leaders.map(function (f) {
        return (
          '<div class="col-md-4">' +
            '<a href="faculty.html?faculty=' + encodeURIComponent(f.id) + '" class="ax-panel p-3 d-flex align-items-start gap-3 text-decoration-none h-100 ax-spotlight">' +
              '<img src="' + esc(f.image) + '" alt="' + esc(f.name) + '" class="testimonial-card__avatar" width="54" height="54" loading="lazy">' +
              '<div class="min-w-0">' +
                '<strong class="d-block text-ink">' + esc(f.name) + '</strong>' +
                '<div class="small text-emerald fw-semibold">' + esc(f.role) + '</div>' +
                '<small class="text-muted-ax">' + esc(f.qualification) + ' · ' + esc(f.experience) + '</small>' +
              '</div>' +
            '</a>' +
          '</div>'
        );
      }).join("");
    }

    const sucHost = document.getElementById("homeSuccessRow");
    if (sucHost) {
      const honors = AX.storage.getAll("achievements").slice(0, 3);
      sucHost.innerHTML = honors.map(function (a) {
        return (
          '<div class="col-md-4">' +
            '<div class="ax-panel h-100 p-3">' +
              '<div class="d-flex align-items-center justify-content-between gap-2 mb-2">' +
                '<span class="ax-badge ax-badge--emerald">' + esc(a.category) + '</span>' +
                '<span class="small fw-bold text-emerald">' + esc(a.highlight) + '</span>' +
              '</div>' +
              '<h3 class="h6 mb-1">' + esc(a.title) + '</h3>' +
              '<p class="small text-muted-ax mb-0">' + esc(a.student) + ' · Cohort ' + esc(a.year) + '</p>' +
            '</div>' +
          '</div>'
        );
      }).join("");
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    hydrateContent();
    renderDisciplines();
    renderPrograms("All");
    bindProgramTabs();
    renderFacultyAndSuccess();
    renderTestimonials();
    bindTestimonialsControls();
    renderNews();
    renderEvents();
    bindVideoTriggers();

    /* Re-trigger scroll reveal observer for dynamically injected cards */
    if (AX.ui && AX.ui.initReveals) {
      AX.ui.initReveals();
    }

    /* Live sync if LocalStorage changes from Admin tab */
    window.addEventListener("ax:storage-change", function () {
      hydrateContent();
      renderPrograms(activeCategory);
      renderFacultyAndSuccess();
      renderTestimonials();
      renderEvents();
    });
  });
})(window, document);
