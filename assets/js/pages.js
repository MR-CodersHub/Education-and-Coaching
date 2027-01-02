/* ============================================================================
   ANTIXOR ACADEMY — INNER PUBLIC PAGES CONTROLLERS
   Phase 3: Interactive search, filters, forms, accordions, modals & live sync
   Reads and writes LocalStorage via AX.storage / AX.data
   ============================================================================ */

(function (window, document) {
  "use strict";

  const AX = (window.AX = window.AX || {});
  const esc = AX.escapeHtml;

  function getParam(key) {
    try {
      return new URLSearchParams(window.location.search).get(key) || "";
    } catch (_) {
      return "";
    }
  }

  function renderStars(count) {
    const n = Math.max(1, Math.min(5, parseInt(count || 5, 10)));
    let out = "";
    for (let i = 0; i < n; i++) out += '<i class="bi bi-star-fill" aria-hidden="true"></i>';
    return out;
  }

  function showInfoModal(title, bodyHtml, footerHtml) {
    let modal = document.getElementById("axDetailModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.className = "modal fade";
      modal.id = "axDetailModal";
      modal.tabIndex = -1;
      modal.setAttribute("aria-hidden", "true");
      modal.innerHTML =
        '<div class="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable">' +
          '<div class="modal-content">' +
            '<div class="modal-header">' +
              '<h2 class="h5 mb-0" id="axDetailModalTitle"></h2>' +
              '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>' +
            '</div>' +
            '<div class="modal-body p-4" id="axDetailModalBody"></div>' +
            '<div class="modal-footer" id="axDetailModalFooter"></div>' +
          '</div>' +
        '</div>';
      document.body.appendChild(modal);
    }
    modal.querySelector("#axDetailModalTitle").textContent = title;
    modal.querySelector("#axDetailModalBody").innerHTML = bodyHtml;
    modal.querySelector("#axDetailModalFooter").innerHTML =
      footerHtml || '<button type="button" class="btn-ax btn-emerald btn-ax-sm" data-bs-dismiss="modal">Close</button>';
    if (window.bootstrap && window.bootstrap.Modal) {
      window.bootstrap.Modal.getOrCreateInstance(modal).show();
    }
  }

  /* --------------------------------------------------------------------------
     ABOUT US
     -------------------------------------------------------------------------- */
  function initAbout() {
    const host = document.getElementById("aboutLeadershipGrid");
    if (host) {
      const leaders = AX.storage.getAll("faculty").slice(0, 3);
      host.innerHTML = leaders.map(function (f) {
        return (
          '<div class="col-md-4">' +
            '<article class="faculty-card ax-spotlight">' +
              '<div class="faculty-card__media"><img src="' + esc(f.image) + '" alt="' + esc(f.name) + '" loading="lazy"></div>' +
              '<div class="faculty-card__body">' +
                '<span class="program-card__meta">' + esc(f.department) + '</span>' +
                '<h3 class="h5 mb-1">' + esc(f.name) + '</h3>' +
                '<p class="small text-muted-ax mb-2">' + esc(f.role) + '</p>' +
                '<p class="small mb-0 flex-grow-1">' + esc(f.bio) + '</p>' +
              '</div>' +
            '</article>' +
          '</div>'
        );
      }).join("");
    }
    const tourBtn = document.getElementById("aboutTourBtn");
    if (tourBtn) {
      tourBtn.addEventListener("click", function () {
        AX.ui.openVideoModal("Inside Antixor Academy", "Discover our history, mentoring philosophy, and green urban campus.", [
          "10+ years of academic & coaching leadership",
          "95% graduate placement & exam success outcome",
          "Diverse learner network spanning 20+ regions"
        ], { videoSrc: "assets/video/campus-tour.mp4", poster: "assets/img/hero-campus-student.jpg" });
      });
    }
  }

  /* --------------------------------------------------------------------------
     COURSES / PROGRAMMES
     -------------------------------------------------------------------------- */
  function initCourses() {
    const grid = document.getElementById("coursesGrid");
    const countEl = document.getElementById("coursesCount");
    const searchEl = document.getElementById("coursesSearch");
    const levelEl = document.getElementById("coursesLevelFilter");
    const tabsEl = document.getElementById("coursesTabs");
    if (!grid) return;

    let activeCat = getParam("category") || "All";
    if (tabsEl) {
      tabsEl.querySelectorAll(".filter-tab").forEach(function (t) {
        const match = t.getAttribute("data-category") === activeCat;
        t.classList.toggle("is-active", match);
        t.setAttribute("aria-selected", match ? "true" : "false");
      });
    }

    function openCourseDetail(item) {
      if (!item) return;
      const syllabusItems = Array.isArray(item.syllabus) && item.syllabus.length
        ? item.syllabus
        : [
            "Module 1: Core Foundations, Concept Mapping & Problem Frameworks",
            "Module 2: Applied Studio Labs, Weekly Simulations & Peer Reviews",
            "Module 3: Live Capstone Project & Faculty Portfolio Critique"
          ];
      const outcomeItems = Array.isArray(item.outcomes) && item.outcomes.length
        ? item.outcomes
        : [
            "95% placement & higher-studies progression within 6 months",
            "1-on-1 mock interviews & resume workshops with industry mentors",
            "Verified Antixor Academy credential & portfolio showcase"
          ];
      const eligText = item.eligibility || "Open to eligible high school graduates and motivated learners; contact admissions for prerequisite guidance.";
      const diffLabel = item.difficulty || "Beginner";
      const waHref = AX.whatsappUrl
        ? AX.whatsappUrl("Hello Antixor Academy, I would like syllabus and fee details for " + item.title + ".")
        : "https://wa.me/914428154490";

      showInfoModal(
        item.title,
        '<img src="' + esc(item.image) + '" alt="' + esc(item.title) + '" class="w-100 rounded-ax-md mb-3" style="max-height:220px;object-fit:cover;">' +
        '<div class="d-flex flex-wrap gap-2 mb-3">' +
          '<span class="ax-badge ax-badge--emerald">' + esc(item.category) + '</span>' +
          '<span class="ax-badge ax-badge--neutral">' + esc(diffLabel) + '</span>' +
          '<span class="ax-badge ax-badge--neutral">' + esc(item.level || item.duration) + '</span>' +
          '<span class="ax-badge ax-badge--forest">' + esc(item.fee) + '</span>' +
        '</div>' +
        '<div class="ax-modal-pills" role="tablist">' +
          '<button type="button" class="ax-modal-pill is-active" data-c-tab="overview">Overview</button>' +
          '<button type="button" class="ax-modal-pill" data-c-tab="curriculum">Syllabus</button>' +
          '<button type="button" class="ax-modal-pill" data-c-tab="outcomes">Outcomes</button>' +
          '<button type="button" class="ax-modal-pill" data-c-tab="eligibility">Eligibility &amp; Fees</button>' +
        '</div>' +
        '<div id="axCourseTabBody">' +
          '<p>' + esc(item.summary) + '</p>' +
          '<div class="row g-2 small mt-2">' +
            '<div class="col-6 col-md-4"><div class="bg-surface-50 p-2 rounded border border-ax"><strong class="d-block text-ink">Duration</strong>' + esc(item.duration) + '</div></div>' +
            '<div class="col-6 col-md-4"><div class="bg-surface-50 p-2 rounded border border-ax"><strong class="d-block text-ink">Intake Seats</strong>' + esc(item.seats) + ' seats</div></div>' +
            '<div class="col-12 col-md-4"><div class="bg-surface-50 p-2 rounded border border-ax"><strong class="d-block text-ink">Status</strong>' + esc(item.status) + '</div></div>' +
          '</div>' +
        '</div>',
        '<button type="button" class="btn-ax btn-outline-emerald btn-ax-sm" id="copyCourseLinkBtn"><i class="bi bi-link-45deg"></i><span>Copy Link</span></button>' +
        '<a href="' + waHref + '" target="_blank" rel="noopener noreferrer" class="btn-ax btn-outline-emerald btn-ax-sm"><i class="bi bi-whatsapp"></i><span>WhatsApp</span></a>' +
        '<a href="admissions.html?course=' + encodeURIComponent(item.title) + '" class="btn-ax btn-emerald btn-ax-sm"><span>Apply Now</span><i class="bi bi-arrow-right btn-arrow"></i></a>'
      );

      const copyBtn = document.getElementById("copyCourseLinkBtn");
      if (copyBtn) {
        copyBtn.addEventListener("click", function () {
          const deepUrl = window.location.origin + window.location.pathname + "?course=" + encodeURIComponent(item.id);
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(deepUrl).then(function () {
              AX.ui.toast("Course detail link copied!");
            }).catch(function () {
              AX.ui.toast("Share link ready: courses.html?course=" + item.id);
            });
          } else {
            AX.ui.toast("Share link ready: courses.html?course=" + item.id);
          }
        });
      }

      const tabBody = document.getElementById("axCourseTabBody");
      document.querySelectorAll("#axDetailModalBody [data-c-tab]").forEach(function (pill) {
        pill.addEventListener("click", function () {
          document.querySelectorAll("#axDetailModalBody [data-c-tab]").forEach(function (p) { p.classList.remove("is-active"); });
          pill.classList.add("is-active");
          const mode = pill.getAttribute("data-c-tab");
          if (mode === "curriculum") {
            tabBody.innerHTML =
              '<ul class="list-unstyled d-grid gap-2 small mb-0 fade-in-panel">' +
                syllabusItems.map(function (m, i) {
                  return '<li class="d-flex gap-2"><i class="bi bi-check-circle-fill text-emerald"></i><span><strong>Module ' + (i + 1) + ':</strong> ' + esc(m) + '</span></li>';
                }).join("") +
              '</ul>';
          } else if (mode === "outcomes") {
            tabBody.innerHTML =
              '<div class="d-grid gap-2 small fade-in-panel">' +
                outcomeItems.map(function (o) {
                  return '<div class="p-2 rounded bg-surface-50 border border-ax"><i class="bi bi-award text-emerald me-2"></i>' + esc(o) + '</div>';
                }).join("") +
              '</div>';
          } else if (mode === "eligibility") {
            tabBody.innerHTML =
              '<div class="d-grid gap-2 small fade-in-panel">' +
                '<div class="p-3 rounded bg-surface-50 border border-ax"><strong class="d-block text-ink mb-1">Eligibility Requirement</strong><span>' + esc(eligText) + '</span></div>' +
                '<div class="p-3 rounded bg-surface-50 border border-ax"><strong class="d-block text-ink mb-1">Fee &amp; Payment Options</strong><span>' + esc(item.fee) + ' · Annual, semester, or 0%-interest quarterly installments. Merit waivers up to 50% available.</span></div>' +
              '</div>';
          } else {
            tabBody.innerHTML =
              '<div class="fade-in-panel">' +
                '<p>' + esc(item.summary) + '</p>' +
                '<div class="row g-2 small mt-2">' +
                  '<div class="col-6 col-md-4"><div class="bg-surface-50 p-2 rounded border border-ax"><strong class="d-block text-ink">Duration</strong>' + esc(item.duration) + '</div></div>' +
                  '<div class="col-6 col-md-4"><div class="bg-surface-50 p-2 rounded border border-ax"><strong class="d-block text-ink">Intake Seats</strong>' + esc(item.seats) + ' seats</div></div>' +
                  '<div class="col-12 col-md-4"><div class="bg-surface-50 p-2 rounded border border-ax"><strong class="d-block text-ink">Status</strong>' + esc(item.status) + '</div></div>' +
                '</div>' +
              '</div>';
          }
        });
      });
    }

    function render() {
      const q = (searchEl ? searchEl.value : "").trim().toLowerCase();
      const lvl = levelEl ? levelEl.value : "All";
      const all = AX.storage.getAll("courses");
      const filtered = all.filter(function (c) {
        const catOk = activeCat === "All" || c.category === activeCat;
        const lvlOk = lvl === "All" || (c.difficulty || "Beginner") === lvl;
        const qOk = !q ||
          c.title.toLowerCase().indexOf(q) !== -1 ||
          c.summary.toLowerCase().indexOf(q) !== -1 ||
          c.category.toLowerCase().indexOf(q) !== -1 ||
          (c.difficulty || "").toLowerCase().indexOf(q) !== -1;
        return catOk && lvlOk && qOk;
      });

      if (countEl) countEl.textContent = filtered.length + " course" + (filtered.length === 1 ? "" : "s") + " found";

      if (!filtered.length) {
        grid.innerHTML =
          '<div class="col-12"><div class="empty-state">' +
            '<div class="empty-state__icon"><i class="bi bi-search"></i></div>' +
            '<h3 class="h5 mb-1">No matching courses found</h3>' +
            '<p class="text-muted-ax mb-3">Reset filters or try another search keyword.</p>' +
            '<button type="button" class="btn-ax btn-emerald btn-ax-sm" id="resetCourseFilters">Reset Filters</button>' +
          '</div></div>';
        const resetBtn = document.getElementById("resetCourseFilters");
        if (resetBtn) {
          resetBtn.addEventListener("click", function () {
            activeCat = "All";
            if (levelEl) levelEl.value = "All";
            if (searchEl) searchEl.value = "";
            if (tabsEl) tabsEl.querySelectorAll(".filter-tab").forEach(function (t) {
              t.classList.toggle("is-active", t.getAttribute("data-category") === "All");
            });
            render();
          });
        }
        return;
      }

      grid.innerHTML = filtered.map(function (c, idx) {
        const badgeCls = c.status === "Open" ? "ax-badge--emerald" : "ax-badge--warning";
        return (
          '<div class="col-md-6 col-lg-4 fade-in-panel" style="--stagger-i:' + (idx % 9) + ';">' +
            '<article class="program-card ax-spotlight">' +
              '<div class="program-card__media">' +
                '<img src="' + esc(c.image) + '" alt="' + esc(c.title) + '" loading="lazy">' +
              '</div>' +
              '<div class="program-card__body">' +
                '<span class="program-card__icon-chip" aria-hidden="true"><i class="bi ' + esc(c.icon || "bi-book") + '"></i></span>' +
                '<div class="d-flex align-items-center justify-content-between gap-2 mb-1">' +
                  '<span class="program-card__meta mb-0">' + esc(c.category) + '</span>' +
                  '<div class="d-flex gap-1">' +
                    '<span class="ax-badge ax-badge--neutral">' + esc(c.difficulty || "Beginner") + '</span>' +
                    '<span class="ax-badge ' + badgeCls + '">' + esc(c.status) + '</span>' +
                  '</div>' +
                '</div>' +
                '<h3 class="program-card__title">' + esc(c.title) + '</h3>' +
                '<p class="program-card__desc">' + esc(c.summary) + '</p>' +
                '<div class="d-flex flex-wrap gap-3 small text-muted-ax mb-3">' +
                  '<span><i class="bi bi-clock me-1 text-emerald"></i>' + esc(c.duration) + '</span>' +
                  '<span><i class="bi bi-tag me-1 text-emerald"></i>' + esc(c.fee) + '</span>' +
                '</div>' +
                '<div class="program-card__footer">' +
                  '<button type="button" class="btn btn-link p-0 link-arrow" data-view-course="' + esc(c.id) + '">' +
                    '<span>Quick View</span><i class="bi bi-arrow-right"></i>' +
                  '</button>' +
                  '<a href="admissions.html?course=' + encodeURIComponent(c.title) + '" class="btn-ax btn-emerald btn-ax-sm">Apply</a>' +
                '</div>' +
              '</div>' +
            '</article>' +
          '</div>'
        );
      }).join("");
    }

    grid.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-view-course]");
      if (!btn) return;
      openCourseDetail(AX.storage.getById("courses", btn.getAttribute("data-view-course")));
    });

    if (tabsEl) {
      tabsEl.addEventListener("click", function (e) {
        const btn = e.target.closest(".filter-tab");
        if (!btn) return;
        activeCat = btn.getAttribute("data-category") || "All";
        tabsEl.querySelectorAll(".filter-tab").forEach(function (t) {
          t.classList.toggle("is-active", t === btn);
          t.setAttribute("aria-selected", t === btn ? "true" : "false");
        });
        render();
      });
    }
    if (levelEl) levelEl.addEventListener("change", render);
    if (searchEl) searchEl.addEventListener("input", render);
    render();
    window.addEventListener("ax:storage-change", render);

    const deepCourse = getParam("course");
    if (deepCourse) {
      const found = AX.storage.getAll("courses").find(function (c) {
        return c.id === deepCourse || c.title.toLowerCase() === deepCourse.toLowerCase();
      });
      if (found) openCourseDetail(found);
    }
  }

  /* --------------------------------------------------------------------------
     ACADEMIC PROGRAMMES
     -------------------------------------------------------------------------- */
  function initAcademic() {
    const grid = document.getElementById("academicGrid");
    const tabsEl = document.getElementById("academicTabs");
    const searchEl = document.getElementById("academicSearch");
    if (!grid) return;

    let activeLevel = "All";

    function render() {
      const q = (searchEl ? searchEl.value : "").trim().toLowerCase();
      const list = AX.storage.getAll("programmes").filter(function (p) {
        const lOk = activeLevel === "All" || p.level === activeLevel;
        const qOk = !q || p.name.toLowerCase().indexOf(q) !== -1 || p.department.toLowerCase().indexOf(q) !== -1;
        return lOk && qOk;
      });

      if (!list.length) {
        grid.innerHTML = '<div class="col-12"><div class="empty-state"><p class="mb-0 text-muted-ax">No programmes match your search.</p></div></div>';
        return;
      }

      grid.innerHTML = list.map(function (p) {
        return (
          '<div class="col-md-6 col-lg-4 fade-in-panel">' +
            '<article class="programme-card ax-spotlight">' +
              '<div class="d-flex align-items-center justify-content-between gap-2 mb-2">' +
                '<span class="ax-badge ax-badge--emerald">' + esc(p.level) + '</span>' +
                '<span class="status-pill status-pill--ok">' + esc(p.status) + '</span>' +
              '</div>' +
              '<h3 class="h5 mb-1">' + esc(p.name) + '</h3>' +
              '<p class="small text-muted-ax mb-0"><i class="bi bi-building me-1 text-emerald"></i>' + esc(p.department) + '</p>' +
              '<div class="programme-card__specs">' +
                '<div><span class="text-muted-ax d-block">Duration</span><strong class="text-ink">' + esc(p.duration) + '</strong></div>' +
                '<div><span class="text-muted-ax d-block">Semesters</span><strong class="text-ink">' + esc(p.semesters) + ' Terms</strong></div>' +
                '<div><span class="text-muted-ax d-block">Next Intake</span><strong class="text-ink">' + esc(p.intake) + '</strong></div>' +
                '<div><span class="text-muted-ax d-block">Tuition Fee</span><strong class="text-emerald">' + esc(p.fee) + '</strong></div>' +
              '</div>' +
              '<div class="mt-auto d-flex align-items-center justify-content-between gap-2">' +
                '<button type="button" class="btn btn-link p-0 link-arrow" data-view-prg="' + esc(p.id) + '"><span>Syllabus Overview</span><i class="bi bi-arrow-right"></i></button>' +
                '<a href="admissions.html?course=' + encodeURIComponent(p.name) + '" class="btn-ax btn-emerald btn-ax-sm">Enrol</a>' +
              '</div>' +
            '</article>' +
          '</div>'
        );
      }).join("");
    }

    grid.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-view-prg]");
      if (!btn) return;
      const p = AX.storage.getById("programmes", btn.getAttribute("data-view-prg"));
      if (!p) return;
      showInfoModal(
        p.name,
        '<p class="mb-3">A structured ' + esc(p.level.toLowerCase()) + ' degree offered by the <strong>' + esc(p.department) + '</strong> faculty across <strong>' + esc(p.semesters) + ' semesters</strong>' + (p.credits ? ' (' + esc(p.credits) + ')' : '') + '.</p>' +
        '<div class="row g-2 small mb-3">' +
          '<div class="col-md-6"><div class="p-2 rounded bg-surface-50 border border-ax"><strong class="d-block text-ink">Schedule</strong>' + esc(p.schedule || "Mon – Fri · Daytime Campus Schedule") + '</div></div>' +
          '<div class="col-md-6"><div class="p-2 rounded bg-surface-50 border border-ax"><strong class="d-block text-ink">Eligibility</strong>' + esc(p.eligibility || "Academic qualification required for " + p.level + " entry.") + '</div></div>' +
        '</div>' +
        '<ul class="list-unstyled d-grid gap-2 mb-0">' +
          '<li class="d-flex gap-2"><i class="bi bi-check-circle-fill text-emerald"></i><span>Core foundations, applied laboratory studios, and industry electives</span></li>' +
          '<li class="d-flex gap-2"><i class="bi bi-check-circle-fill text-emerald"></i><span>Faculty-mentored research or live capstone project in final year</span></li>' +
          '<li class="d-flex gap-2"><i class="bi bi-check-circle-fill text-emerald"></i><span>Career readiness workshops, resume clinics, and placement support</span></li>' +
        '</ul>',
        '<button type="button" class="btn-ax btn-outline-emerald btn-ax-sm" data-bs-dismiss="modal">Close</button>' +
        '<a href="admissions.html?course=' + encodeURIComponent(p.name) + '" class="btn-ax btn-emerald btn-ax-sm">Apply for ' + esc(p.intake) + '</a>'
      );
    });

    if (tabsEl) {
      tabsEl.addEventListener("click", function (e) {
        const btn = e.target.closest(".filter-tab");
        if (!btn) return;
        activeLevel = btn.getAttribute("data-level") || "All";
        tabsEl.querySelectorAll(".filter-tab").forEach(function (t) { t.classList.toggle("is-active", t === btn); });
        render();
      });
    }
    if (searchEl) searchEl.addEventListener("input", render);
    render();
    window.addEventListener("ax:storage-change", render);
  }

  /* --------------------------------------------------------------------------
     COACHING CLASSES
     -------------------------------------------------------------------------- */
  function initCoaching() {
    const tableBody = document.getElementById("coachingScheduleBody");
    const tabsEl = document.getElementById("coachingTrackTabs");
    const batches = [
      { track: "Entrance Exams", name: "Engineering Entrance (JEE Track)",  days: "Mon – Fri", time: "6:00 AM – 8:30 AM", mode: "Campus + Live", seats: "14 Left", fee: "$1,400 / yr" },
      { track: "Entrance Exams", name: "Medical Entrance (NEET Track)",      days: "Mon – Sat", time: "4:30 PM – 7:00 PM", mode: "Campus",        seats: "9 Left",  fee: "$1,350 / yr" },
      { track: "Foundation",     name: "High School Science Foundation",     days: "Tue, Thu, Sat", time: "5:00 PM – 7:00 PM", mode: "Hybrid",    seats: "18 Left", fee: "$780 / yr" },
      { track: "Foundation",     name: "Mathematics & Olympiad Mastery",     days: "Sat – Sun", time: "9:30 AM – 12:30 PM", mode: "Campus",       seats: "12 Left", fee: "$640 / yr" },
      { track: "Global Tests",   name: "IELTS & Academic English Cohort",    days: "Mon, Wed, Fri", time: "6:30 PM – 8:30 PM", mode: "Live Online",seats: "20 Left", fee: "$420" },
      { track: "Global Tests",   name: "GRE / Quantitative Strategy Sprint", days: "Sat – Sun", time: "2:00 PM – 5:00 PM", mode: "Hybrid",       seats: "11 Left", fee: "$540" }
    ];
    let activeTrack = "All";

    function render() {
      if (!tableBody) return;
      const list = batches.filter(function (b) { return activeTrack === "All" || b.track === activeTrack; });
      tableBody.innerHTML = list.map(function (b) {
        return (
          '<tr>' +
            '<td><strong class="text-ink d-block">' + esc(b.name) + '</strong><small class="text-muted-ax">' + esc(b.track) + '</small></td>' +
            '<td>' + esc(b.days) + '</td>' +
            '<td>' + esc(b.time) + '</td>' +
            '<td><span class="ax-badge ax-badge--neutral">' + esc(b.mode) + '</span></td>' +
            '<td><span class="status-pill status-pill--ok">' + esc(b.seats) + '</span></td>' +
            '<td class="fw-bold text-emerald">' + esc(b.fee) + '</td>' +
            '<td class="text-end"><a href="admissions.html?course=' + encodeURIComponent(b.name) + '" class="btn-ax btn-emerald btn-ax-sm">Book Seat</a></td>' +
          '</tr>'
        );
      }).join("");
    }

    if (tabsEl) {
      tabsEl.addEventListener("click", function (e) {
        const btn = e.target.closest(".filter-tab");
        if (!btn) return;
        activeTrack = btn.getAttribute("data-track") || "All";
        tabsEl.querySelectorAll(".filter-tab").forEach(function (t) { t.classList.toggle("is-active", t === btn); });
        render();
      });
    }
    render();

    const subjGrid = document.getElementById("coachingSubjectsGrid");
    if (subjGrid && AX.data.static.coachingSubjects) {
      subjGrid.innerHTML = AX.data.static.coachingSubjects.map(function (s) {
        return (
          '<div class="col-md-6 col-lg-4">' +
            '<div class="info-icon-row h-100">' +
              '<div class="info-icon-row__icon"><i class="bi ' + esc(s.icon) + '"></i></div>' +
              '<div><strong class="d-block text-ink">' + esc(s.title) + '</strong><small class="text-muted-ax">' + esc(s.detail) + '</small></div>' +
            '</div>' +
          '</div>'
        );
      }).join("");
    }

    const demoForm = document.getElementById("coachingDemoForm");
    AX.ui.bindValidation(demoForm, function (form) {
      const name = form.querySelector("#coachName").value.trim();
      const email = form.querySelector("#coachEmail").value.trim();
      const track = form.querySelector("#coachTrack").value;
      AX.storage.create("enquiries", {
        name: name,
        email: email,
        subject: "Free Demo Class: " + track,
        message: "Requested a complimentary coaching demo session via Coaching Classes page.",
        status: "New",
        date: new Date().toISOString().slice(0, 10)
      }, "enq");
      AX.ui.toast("Demo class request saved! Our mentor team will reach out shortly.");
      form.reset();
      form.classList.remove("was-validated");
    });
  }

  /* --------------------------------------------------------------------------
     FACULTY / TRAINERS
     -------------------------------------------------------------------------- */
  function initFaculty() {
    const grid = document.getElementById("facultyGrid");
    const tabsEl = document.getElementById("facultyTabs");
    const searchEl = document.getElementById("facultySearch");
    if (!grid) return;

    let activeDept = "All";

    function render() {
      const q = (searchEl ? searchEl.value : "").trim().toLowerCase();
      const list = AX.storage.getAll("faculty").filter(function (f) {
        const dOk = activeDept === "All" || f.department === activeDept;
        const qOk = !q ||
          f.name.toLowerCase().indexOf(q) !== -1 ||
          f.role.toLowerCase().indexOf(q) !== -1 ||
          f.department.toLowerCase().indexOf(q) !== -1;
        return dOk && qOk;
      });
      if (!list.length) {
        grid.innerHTML = '<div class="col-12"><div class="empty-state"><p class="mb-0 text-muted-ax">No faculty members match your filter.</p></div></div>';
        return;
      }
      grid.innerHTML = list.map(function (f) {
        return (
          '<div class="col-md-6 col-lg-4 fade-in-panel">' +
            '<article class="faculty-card ax-spotlight">' +
              '<div class="faculty-card__media"><img src="' + esc(f.image) + '" alt="' + esc(f.name) + '" loading="lazy"></div>' +
              '<div class="faculty-card__body">' +
                '<div class="d-flex align-items-center justify-content-between gap-2 mb-1">' +
                  '<span class="program-card__meta mb-0">' + esc(f.department) + '</span>' +
                  '<span class="ax-badge ax-badge--neutral">' + esc(f.experience) + '</span>' +
                '</div>' +
                '<h3 class="h5 mb-1">' + esc(f.name) + '</h3>' +
                '<p class="small fw-semibold text-emerald mb-2">' + esc(f.role) + '</p>' +
                '<p class="small text-muted-ax mb-3 flex-grow-1">' + esc(f.bio) + '</p>' +
                '<div class="d-flex align-items-center justify-content-between pt-2 border-top border-ax">' +
                  '<small class="text-muted-ax">' + esc(f.qualification) + '</small>' +
                  '<button type="button" class="btn btn-link p-0 link-arrow" data-view-fac="' + esc(f.id) + '"><span>Profile</span><i class="bi bi-arrow-right"></i></button>' +
                '</div>' +
              '</div>' +
            '</article>' +
          '</div>'
        );
      }).join("");
    }

    function openFacultyProfile(f) {
      if (!f) return;
      showInfoModal(
        f.name,
        '<div class="row g-4 align-items-start">' +
          '<div class="col-sm-4"><img src="' + esc(f.image) + '" alt="' + esc(f.name) + '" class="w-100 rounded-ax-md" style="aspect-ratio:1/1;object-fit:cover;object-position:center 15%;"></div>' +
          '<div class="col-sm-8">' +
            '<span class="ax-badge ax-badge--emerald mb-2">' + esc(f.department) + '</span>' +
            '<h3 class="h4 mb-1">' + esc(f.name) + '</h3>' +
            '<p class="text-emerald fw-semibold mb-2">' + esc(f.role) + '</p>' +
            '<p class="mb-3">' + esc(f.bio) + '</p>' +
            '<div class="small text-muted-ax mb-3"><i class="bi bi-mortarboard me-1 text-emerald"></i>' + esc(f.qualification) + ' &nbsp;·&nbsp; <i class="bi bi-clock-history me-1 text-emerald"></i>' + esc(f.experience) + ' Experience</div>' +
            '<div class="d-grid gap-2 small">' +
              (f.approach ? '<div class="p-2 rounded bg-surface-50 border border-ax"><strong class="text-ink">Teaching Approach:</strong> ' + esc(f.approach) + '</div>' : '') +
              (f.achievements ? '<div class="p-2 rounded bg-surface-50 border border-ax"><strong class="text-ink">Key Achievements:</strong> ' + esc(f.achievements) + '</div>' : '') +
              (f.mentorship ? '<div class="p-2 rounded bg-surface-50 border border-ax"><strong class="text-ink">Mentorship Hours:</strong> ' + esc(f.mentorship) + '</div>' : '') +
            '</div>' +
          '</div>' +
        '</div>',
        '<button type="button" class="btn-ax btn-outline-emerald btn-ax-sm" data-bs-dismiss="modal">Close</button>' +
        '<a href="contact.html" class="btn-ax btn-emerald btn-ax-sm">Request Advising Session</a>'
      );
    }

    grid.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-view-fac]");
      if (!btn) return;
      openFacultyProfile(AX.storage.getById("faculty", btn.getAttribute("data-view-fac")));
    });

    if (tabsEl) {
      tabsEl.addEventListener("click", function (e) {
        const btn = e.target.closest(".filter-tab");
        if (!btn) return;
        activeDept = btn.getAttribute("data-dept") || "All";
        tabsEl.querySelectorAll(".filter-tab").forEach(function (t) { t.classList.toggle("is-active", t === btn); });
        render();
      });
    }
    if (searchEl) searchEl.addEventListener("input", render);
    render();
    window.addEventListener("ax:storage-change", render);

    const deepFac = getParam("faculty");
    if (deepFac) {
      openFacultyProfile(AX.storage.getById("faculty", deepFac));
    }
  }

  /* --------------------------------------------------------------------------
     ADMISSIONS / ENROLMENT
     -------------------------------------------------------------------------- */
  function initAdmissions() {
    const form = document.getElementById("admissionForm");
    const select = document.getElementById("admProgramme");
    const intakeSelect = document.getElementById("admIntake");
    const heroEyebrow = document.getElementById("admHeroEyebrow");
    const intakeTableBody = document.getElementById("admIntakeTableBody");
    const archivedNote = document.getElementById("admIntakeArchivedNote");
    const noticeBox = document.getElementById("admissionNoticeBox");
    const allowedById = Object.create(null);
    const allowedByValue = Object.create(null);
    const allowedIntakes = Object.create(null);

    const calendar = AX.getIntakeCalendar ? AX.getIntakeCalendar() : {
      headline: "Admissions Open",
      defaultIntake: "",
      open: [],
      archived: [],
      trackRows: []
    };

    if (heroEyebrow) {
      heroEyebrow.textContent = calendar.headline;
    }

    if (intakeSelect) {
      intakeSelect.innerHTML = '<option value="">Select an open intake...</option>';
      calendar.open.forEach(function (cohort) {
        allowedIntakes[cohort.label] = cohort;
        const opt = document.createElement("option");
        opt.value = cohort.label;
        opt.textContent = cohort.label;
        opt.setAttribute("data-intake-id", cohort.id);
        if (cohort.label === calendar.defaultIntake) {
          opt.selected = true;
        }
        intakeSelect.appendChild(opt);
      });

      intakeSelect.addEventListener("change", function () {
        if (!intakeSelect.value || allowedIntakes[intakeSelect.value]) {
          intakeSelect.setCustomValidity("");
        } else {
          intakeSelect.setCustomValidity("Please choose an open current or future intake.");
        }
      });
    }

    if (intakeTableBody) {
      intakeTableBody.innerHTML = calendar.trackRows.map(function (row) {
        const pillClass = row.status === "Open" ? "status-pill--ok" : "status-pill--warn";
        return (
          '<tr>' +
            '<td><strong class="text-ink">' + esc(row.name) + '</strong></td>' +
            '<td><span class="me-2">' + esc(row.nextIntake) + '</span><span class="status-pill ' + pillClass + '">' + esc(row.status) + '</span></td>' +
            '<td>' + esc(row.mode) + '</td>' +
            '<td class="fw-bold text-emerald">' + esc(row.tuition) + '</td>' +
          '</tr>'
        );
      }).join("");
    }

    if (archivedNote && calendar.archived.length) {
      archivedNote.classList.remove("d-none");
      archivedNote.innerHTML =
        '<span class="ax-badge ax-badge--neutral me-2">Archived (Closed)</span>' +
        '<span>Past cohorts no longer accepting applications: ' +
        calendar.archived.map(function (c) { return esc(c.shortLabel || c.label); }).join(", ") +
        '.</span>';
    }

    if (select) {
      const courses = AX.storage.getAll("courses") || [];
      const programmes = AX.storage.getAll("programmes") || [];
      const catalogue = [];

      courses.forEach(function (c) {
        if (!c || !c.id || !c.title) return;
        catalogue.push({
          id: String(c.id),
          value: String(c.title),
          label: c.title + " (" + c.category + ")"
        });
      });

      programmes.forEach(function (p) {
        if (!p || !p.id || !p.name) return;
        if (allowedByValue[String(p.name).toLowerCase()]) return;
        catalogue.push({
          id: String(p.id),
          value: String(p.name),
          label: p.name + " (" + p.level + ")"
        });
      });

      catalogue.forEach(function (item) {
        allowedById[item.id] = item;
        allowedByValue[item.value.toLowerCase()] = item;
        const opt = document.createElement("option");
        opt.value = item.value;
        opt.textContent = item.label;
        opt.setAttribute("data-programme-id", item.id);
        select.appendChild(opt);
      });

      const preRaw = getParam("course");
      const pre = preRaw ? preRaw.trim() : "";
      if (pre) {
        const matchedItem = allowedById[pre] || allowedByValue[pre.toLowerCase()] || null;
        if (matchedItem) {
          select.value = matchedItem.value;
        } else {
          select.value = "";
          if (noticeBox) {
            noticeBox.classList.remove("d-none");
            noticeBox.innerHTML =
              '<i class="bi bi-exclamation-triangle-fill me-2" aria-hidden="true"></i>' +
              '<span>The requested programme (<strong>' + esc(pre) + '</strong>) is not in our current catalogue. Please choose an approved programme or course below.</span>';
          }
        }
      }

      select.addEventListener("change", function () {
        const selectedOpt = select.options[select.selectedIndex];
        const pid = selectedOpt ? selectedOpt.getAttribute("data-programme-id") : "";
        if (!select.value) {
          select.setCustomValidity("");
          return;
        }
        if (pid && allowedById[pid] && allowedById[pid].value === select.value) {
          select.setCustomValidity("");
          if (noticeBox) noticeBox.classList.add("d-none");
        } else {
          select.setCustomValidity("Please select an approved programme or course from the catalogue.");
        }
      });
    }

    function getApprovedSelection() {
      if (!select) return null;
      const selectedOpt = select.options[select.selectedIndex];
      if (!selectedOpt || !selectedOpt.value) return null;
      const pid = selectedOpt.getAttribute("data-programme-id");
      if (!pid || !allowedById[pid]) return null;
      if (allowedById[pid].value !== selectedOpt.value) return null;
      return allowedById[pid];
    }

    AX.ui.bindValidation(form, function (el) {
      const approved = getApprovedSelection();
      if (!approved) {
        if (select) {
          select.setCustomValidity("Please select an approved programme or course from the catalogue.");
          el.classList.add("was-validated");
          select.focus();
        }
        AX.ui.toast("Please choose an approved programme or course from the catalogue.", "warning");
        return;
      }

      const selectedIntake = intakeSelect ? intakeSelect.value : "";
      if (!selectedIntake || !allowedIntakes[selectedIntake]) {
        if (intakeSelect) {
          intakeSelect.setCustomValidity("Please choose an open current or future intake.");
          el.classList.add("was-validated");
          intakeSelect.focus();
        }
        AX.ui.toast("Please choose an open current or future intake.", "warning");
        return;
      }

      const pNameEl = el.querySelector("#admParentName");
      const pPhoneEl = el.querySelector("#admParentPhone");
      const qualEl = el.querySelector("#admQualification");
      const entry = AX.storage.create("admissions", {
        applicant: el.querySelector("#admName").value.trim(),
        email: el.querySelector("#admEmail").value.trim(),
        phone: el.querySelector("#admPhone").value.trim(),
        parentName: pNameEl ? pNameEl.value.trim() : "",
        parentPhone: pPhoneEl ? pPhoneEl.value.trim() : "",
        qualification: qualEl ? qualEl.value.trim() : "",
        programme: approved.value,
        programmeId: approved.id,
        intake: selectedIntake,
        status: "Pending",
        submitted: new Date().toISOString().slice(0, 10)
      }, "adm");
      if (!entry) {
        AX.ui.toast("Unable to save sample application in this browser's storage.", "error");
        return;
      }
      const waConfirm = AX.whatsappUrl
        ? AX.whatsappUrl("Hello Antixor Academy, sample admission Ref " + entry.id + " for " + entry.programme + ".")
        : "";
      const box = document.getElementById("admissionSuccessBox");
      if (box) {
        box.classList.remove("d-none");
        box.classList.add("d-flex", "align-items-center", "justify-content-between", "flex-wrap", "gap-2");
        box.innerHTML =
          '<div class="d-flex align-items-center"><i class="bi bi-check-circle-fill text-emerald fs-4 me-2"></i>' +
          '<div><strong>Sample Application Saved Locally</strong> — Demo Ref: <code>' + esc(entry.id) + '</code>. Stored in this browser only (not sent to staff).</div></div>' +
          '<div class="d-flex flex-wrap gap-3 flex-shrink-0">' +
            (waConfirm ? '<a href="' + waConfirm + '" target="_blank" rel="noopener noreferrer" class="link-arrow small"><i class="bi bi-whatsapp"></i><span>WhatsApp Support</span></a>' : '') +
            '<a href="admin/index.html" class="link-arrow small"><span>View in Local Admin</span><i class="bi bi-box-arrow-up-right"></i></a>' +
          '</div>';
      }
      AX.ui.toast("Sample application saved in this browser (Ref: " + entry.id + ").");
      el.reset();
      el.classList.remove("was-validated");
    });

    /* Lookup Application Status in LocalStorage */
    const lookupBtn = document.getElementById("statusLookupBtn");
    const lookupInput = document.getElementById("statusLookupInput");
    const lookupResult = document.getElementById("statusLookupResult");
    if (lookupBtn && lookupInput && lookupResult) {
      lookupBtn.addEventListener("click", function () {
        const q = lookupInput.value.trim().toLowerCase();
        if (!q) {
          AX.ui.toast("Enter an application ID or email address.", "warning");
          return;
        }
        const match = AX.storage.getAll("admissions").find(function (a) {
          return a.id.toLowerCase() === q || a.email.toLowerCase() === q;
        });
        if (!match) {
          lookupResult.innerHTML = '<div class="alert alert-light border mt-3 mb-0 small">No matching application found. Try <code>adm_1001</code> or <code>kavin.raj@example.com</code>.</div>';
          return;
        }
        const cls = match.status === "Approved" ? "status-pill--ok" : match.status === "Waitlisted" ? "status-pill--warn" : "status-pill--info";
        lookupResult.innerHTML =
          '<div class="p-3 rounded-ax-md bg-surface-50 border border-ax mt-3 small">' +
            '<div class="d-flex justify-content-between align-items-center mb-1">' +
              '<strong>' + esc(match.applicant) + '</strong>' +
              '<span class="status-pill ' + cls + '">' + esc(match.status) + '</span>' +
            '</div>' +
            '<div class="text-muted-ax">' + esc(match.programme) + ' · ' + esc(match.intake) + '</div>' +
            '<div class="text-muted-ax mt-1">Ref: <code>' + esc(match.id) + '</code> · Submitted ' + esc(match.submitted) + '</div>' +
          '</div>';
      });
    }
  }

  /* --------------------------------------------------------------------------
     STUDENT ACHIEVEMENTS
     -------------------------------------------------------------------------- */
  function initAchievements() {
    const grid = document.getElementById("achievementsGrid");
    const tabsEl = document.getElementById("achievementsTabs");
    const yearEl = document.getElementById("achievementsYear");
    if (!grid) return;

    let activeCat = "All";

    function render() {
      const year = yearEl ? yearEl.value : "All";
      const list = AX.storage.getAll("achievements").filter(function (a) {
        return (activeCat === "All" || a.category === activeCat) && (year === "All" || String(a.year) === year);
      });
      if (!list.length) {
        grid.innerHTML = '<div class="col-12"><div class="empty-state"><p class="mb-0 text-muted-ax">No achievements match this filter.</p></div></div>';
        return;
      }
      grid.innerHTML = list.map(function (a) {
        return (
          '<div class="col-md-6 col-lg-4 fade-in-panel">' +
            '<article class="achievement-card ax-spotlight">' +
              '<div class="achievement-card__header">' +
                '<span class="d-inline-flex align-items-center gap-2 fw-bold"><i class="bi bi-trophy-fill text-mint"></i>' + esc(a.category) + '</span>' +
                '<span class="achievement-card__badge">' + esc(a.highlight) + '</span>' +
              '</div>' +
              '<div class="achievement-card__body">' +
                '<h3 class="h5 mb-2">' + esc(a.title) + '</h3>' +
                '<p class="mb-3 text-muted-ax small flex-grow-1">Awarded to <strong class="text-ink">' + esc(a.student) + '</strong> in recognition of standout performance and discipline.</p>' +
                '<div class="d-flex justify-content-between align-items-center pt-2 border-top border-ax small">' +
                  '<span class="text-muted-ax">Cohort ' + esc(a.year) + '</span>' +
                  '<span class="ax-badge ax-badge--emerald">Verified Honor</span>' +
                '</div>' +
              '</div>' +
            '</article>' +
          '</div>'
        );
      }).join("");
    }

    if (tabsEl) {
      tabsEl.addEventListener("click", function (e) {
        const btn = e.target.closest(".filter-tab");
        if (!btn) return;
        activeCat = btn.getAttribute("data-category") || "All";
        tabsEl.querySelectorAll(".filter-tab").forEach(function (t) { t.classList.toggle("is-active", t === btn); });
        render();
      });
    }
    if (yearEl) yearEl.addEventListener("change", render);
    render();
    window.addEventListener("ax:storage-change", render);
  }

  /* --------------------------------------------------------------------------
     CAMPUS / FACILITIES (Lightbox Gallery)
     -------------------------------------------------------------------------- */
  function initCampus() {
    const grid = document.getElementById("campusGalleryGrid");
    const tabsEl = document.getElementById("campusTabs");
    if (!grid) return;

    let activeCat = "All";

    function render() {
      const list = AX.data.static.facilities.filter(function (f) {
        return activeCat === "All" || f.category === activeCat;
      });
      grid.innerHTML = list.map(function (f, idx) {
        return (
          '<div class="col-md-6 col-lg-4 fade-in-panel" style="--stagger-i:' + (idx % 9) + ';">' +
            '<article class="gallery-card" data-lightbox-src="' + esc(f.image) + '" data-lightbox-title="' + esc(f.title) + '" data-lightbox-caption="' + esc(f.desc) + '" role="button" tabindex="0" aria-label="Open ' + esc(f.title) + ' preview">' +
              '<div class="gallery-card__media">' +
                '<img src="' + esc(f.image) + '" alt="' + esc(f.title) + '" loading="lazy">' +
                '<span class="gallery-card__zoom" aria-hidden="true"><i class="bi bi-arrows-fullscreen"></i></span>' +
              '</div>' +
              '<div class="gallery-card__body">' +
                '<span class="program-card__meta">' + esc(f.category) + '</span>' +
                '<h3 class="h5 mb-1">' + esc(f.title) + '</h3>' +
                '<p class="small text-muted-ax mb-0">' + esc(f.desc) + '</p>' +
              '</div>' +
            '</article>' +
          '</div>'
        );
      }).join("");
    }

    if (tabsEl) {
      tabsEl.addEventListener("click", function (e) {
        const btn = e.target.closest(".filter-tab");
        if (!btn) return;
        activeCat = btn.getAttribute("data-category") || "All";
        tabsEl.querySelectorAll(".filter-tab").forEach(function (t) { t.classList.toggle("is-active", t === btn); });
        render();
      });
    }
    const tourBtn = document.getElementById("campusTourBtn");
    if (tourBtn) {
      tourBtn.addEventListener("click", function () {
        AX.ui.openVideoModal("Virtual Campus Tour", "Step through our library bays, engineering labs, lecture studios, and lush green courtyard.", [
          "Click any facility card below to inspect full-size photography",
          "Library and computing suites open late on weekdays",
          "Private guided family visits available Monday through Saturday"
        ], { videoSrc: "assets/video/campus-tour.mp4", poster: "assets/img/hero-campus-student.jpg" });
      });
    }
    render();
  }

  /* --------------------------------------------------------------------------
     EVENTS & ACTIVITIES (RSVP Modal + Deep-link)
     -------------------------------------------------------------------------- */
  function initEvents() {
    const grid = document.getElementById("eventsGrid");
    const tabsEl = document.getElementById("eventsTabs");
    const searchEl = document.getElementById("eventsSearch");
    if (!grid) return;

    let activeCat = "All";

    function openEventModal(ev) {
      showInfoModal(
        ev.title,
        '<img src="' + esc(ev.image) + '" alt="' + esc(ev.title) + '" class="w-100 rounded-ax-md mb-3" style="max-height:230px;object-fit:cover;">' +
        '<div class="d-flex flex-wrap gap-2 mb-3">' +
          '<span class="ax-badge ax-badge--emerald">' + esc(ev.category) + '</span>' +
          '<span class="ax-badge ax-badge--forest">' + esc(ev.day + " " + ev.month) + '</span>' +
          '<span class="ax-badge ax-badge--neutral">' + esc(ev.time) + '</span>' +
        '</div>' +
        '<p class="mb-2">' + esc(ev.summary) + '</p>' +
        '<p class="small text-muted-ax mb-3"><i class="bi bi-geo-alt me-1 text-emerald"></i>Venue: <strong>' + esc(ev.venue) + '</strong></p>' +
        '<form id="eventRsvpForm" class="p-3 rounded-ax-md bg-surface-50 border border-ax needs-validation" novalidate>' +
          '<div class="fw-bold text-ink small mb-2">Quick RSVP</div>' +
          '<div class="row g-2">' +
            '<div class="col-sm-6"><input type="text" class="form-control form-control-sm" id="rsvpName" placeholder="Your Name" required></div>' +
            '<div class="col-sm-6"><input type="email" class="form-control form-control-sm" id="rsvpEmail" placeholder="Email Address" required></div>' +
          '</div>' +
          '<button type="submit" class="btn-ax btn-emerald btn-ax-sm mt-2">Confirm RSVP</button>' +
        '</form>',
        '<button type="button" class="btn-ax btn-outline-emerald btn-ax-sm" data-bs-dismiss="modal">Close</button>'
      );
      AX.ui.bindValidation(document.getElementById("eventRsvpForm"), function (f) {
        AX.storage.create("enquiries", {
          name: f.querySelector("#rsvpName").value.trim(),
          email: f.querySelector("#rsvpEmail").value.trim(),
          subject: "Event RSVP: " + ev.title,
          message: "Reserved a seat for " + ev.title + " on " + ev.date + " at " + ev.venue + ".",
          status: "Scheduled",
          date: new Date().toISOString().slice(0, 10)
        }, "enq");
        AX.ui.toast("Seat reserved for " + ev.title + "!");
        const m = document.getElementById("axDetailModal");
        if (m && window.bootstrap) window.bootstrap.Modal.getOrCreateInstance(m).hide();
      });
    }

    function render() {
      const q = (searchEl ? searchEl.value : "").trim().toLowerCase();
      const list = AX.storage.getAll("events").filter(function (ev) {
        const cOk = activeCat === "All" || ev.category === activeCat;
        const qOk = !q || ev.title.toLowerCase().indexOf(q) !== -1 || ev.venue.toLowerCase().indexOf(q) !== -1;
        return cOk && qOk;
      });
      if (!list.length) {
        grid.innerHTML = '<div class="col-12"><div class="empty-state"><p class="mb-0 text-muted-ax">No events match your search.</p></div></div>';
        return;
      }
      grid.innerHTML = list.map(function (ev) {
        return (
          '<div class="col-md-6 col-lg-4 fade-in-panel">' +
            '<article class="news-card">' +
              '<div class="news-card__media position-relative">' +
                '<img src="' + esc(ev.image) + '" alt="' + esc(ev.title) + '" loading="lazy">' +
                '<div class="event-date-badge position-absolute" style="top:12px;left:12px;box-shadow:var(--ax-shadow-sm);">' +
                  '<span class="event-date-badge__day">' + esc(ev.day) + '</span>' +
                  '<span class="event-date-badge__month">' + esc(ev.month) + '</span>' +
                '</div>' +
              '</div>' +
              '<div class="news-card__body">' +
                '<span class="news-card__date">' + esc(ev.category) + ' · ' + esc(ev.status) + '</span>' +
                '<h3 class="news-card__title">' + esc(ev.title) + '</h3>' +
                '<p class="news-card__excerpt">' + esc(ev.summary) + '</p>' +
                '<div class="small text-muted-ax mb-3">' +
                  '<div><i class="bi bi-geo-alt me-1 text-emerald"></i>' + esc(ev.venue) + '</div>' +
                  '<div><i class="bi bi-clock me-1 text-emerald"></i>' + esc(ev.time) + '</div>' +
                '</div>' +
                '<button type="button" class="btn-ax btn-emerald btn-ax-sm mt-auto" data-open-event="' + esc(ev.id) + '">' +
                  '<span>Details &amp; RSVP</span><i class="bi bi-arrow-right btn-arrow"></i>' +
                '</button>' +
              '</div>' +
            '</article>' +
          '</div>'
        );
      }).join("");
    }

    grid.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-open-event]");
      if (!btn) return;
      const ev = AX.storage.getById("events", btn.getAttribute("data-open-event"));
      if (ev) openEventModal(ev);
    });

    if (tabsEl) {
      tabsEl.addEventListener("click", function (e) {
        const btn = e.target.closest(".filter-tab");
        if (!btn) return;
        activeCat = btn.getAttribute("data-category") || "All";
        tabsEl.querySelectorAll(".filter-tab").forEach(function (t) { t.classList.toggle("is-active", t === btn); });
        render();
      });
    }
    if (searchEl) searchEl.addEventListener("input", render);
    render();
    window.addEventListener("ax:storage-change", render);

    const deepId = getParam("event");
    if (deepId) {
      const ev = AX.storage.getById("events", deepId);
      if (ev) openEventModal(ev);
    }
  }

  /* --------------------------------------------------------------------------
     BLOG / LEARNING RESOURCES (Article Reader Modal — No Extra Detail Pages)
     -------------------------------------------------------------------------- */
  function initBlog() {
    const grid = document.getElementById("blogGrid");
    const tabsEl = document.getElementById("blogTabs");
    const searchEl = document.getElementById("blogSearch");
    if (!grid) return;

    let activeCat = "All";

    function openArticle(post) {
      const bodyParagraphs = Array.isArray(post.body) && post.body.length
        ? post.body.map(function (para) { return '<p>' + esc(para) + '</p>'; }).join("")
        : '<p>At Antixor Academy, structured study systems turn consistent daily effort into measurable academic breakthroughs. Faculty mentors recommend pairing focused 45-minute deep work sessions with active self-testing and weekly doubt-clearing reviews.</p>';
      const mats = Array.isArray(post.materials) && post.materials.length
        ? '<div class="p-3 rounded bg-surface-50 border border-ax mb-3 small"><strong class="d-block text-ink mb-2"><i class="bi bi-folder2-open me-1 text-emerald"></i>Included Learning Materials</strong><ul class="list-unstyled d-grid gap-1 mb-0">' +
            post.materials.map(function (m) { return '<li><i class="bi bi-check2 text-emerald me-1"></i>' + esc(m) + '</li>'; }).join("") +
          '</ul></div>'
        : '';
      const related = AX.data.static.blogPosts.filter(function (p) { return p.id !== post.id; }).slice(0, 2);
      const relatedHtml =
        '<div class="pt-3 border-top border-ax">' +
          '<div class="small fw-bold text-ink mb-2">Related Articles</div>' +
          '<div class="row g-2">' +
            related.map(function (r) {
              return (
                '<div class="col-sm-6">' +
                  '<button type="button" class="btn btn-link p-2 text-start text-decoration-none w-100 rounded border border-ax bg-surface-50" data-related-post="' + esc(r.id) + '">' +
                    '<span class="d-block small text-emerald fw-semibold">' + esc(r.category) + '</span>' +
                    '<span class="d-block small fw-bold text-ink">' + esc(r.title) + '</span>' +
                  '</button>' +
                '</div>'
              );
            }).join("") +
          '</div>' +
        '</div>';

      showInfoModal(
        post.title,
        '<img src="' + esc(post.image) + '" alt="' + esc(post.title) + '" class="w-100 rounded-ax-md mb-3" style="max-height:250px;object-fit:cover;">' +
        '<div class="d-flex flex-wrap gap-2 mb-3">' +
          '<span class="ax-badge ax-badge--emerald">' + esc(post.category) + '</span>' +
          '<span class="ax-badge ax-badge--neutral">' + esc(post.date) + '</span>' +
          '<span class="ax-badge ax-badge--neutral">' + esc(post.readTime) + '</span>' +
        '</div>' +
        '<p class="lead" style="font-size:1.02rem;">' + esc(post.excerpt) + '</p>' +
        bodyParagraphs +
        mats +
        relatedHtml,
        '<button type="button" class="btn-ax btn-outline-emerald btn-ax-sm" data-bs-dismiss="modal">Close</button>' +
        '<a href="admissions.html" class="btn-ax btn-emerald btn-ax-sm">Explore Programmes</a>'
      );

      document.querySelectorAll("#axDetailModalBody [data-related-post]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const target = AX.data.static.blogPosts.find(function (p) { return p.id === btn.getAttribute("data-related-post"); });
          if (target) openArticle(target);
        });
      });
    }

    function render() {
      const q = (searchEl ? searchEl.value : "").trim().toLowerCase();
      const list = AX.data.static.blogPosts.filter(function (p) {
        const cOk = activeCat === "All" || p.category === activeCat;
        const qOk = !q || p.title.toLowerCase().indexOf(q) !== -1 || p.excerpt.toLowerCase().indexOf(q) !== -1;
        return cOk && qOk;
      });
      if (!list.length) {
        grid.innerHTML = '<div class="col-12"><div class="empty-state"><p class="mb-0 text-muted-ax">No articles match your search.</p></div></div>';
        return;
      }
      grid.innerHTML = list.map(function (p) {
        return (
          '<div class="col-md-6 col-lg-4 fade-in-panel">' +
            '<article class="news-card">' +
              '<div class="news-card__media"><img src="' + esc(p.image) + '" alt="' + esc(p.title) + '" loading="lazy"></div>' +
              '<div class="news-card__body">' +
                '<span class="news-card__date">' + esc(p.date) + ' · ' + esc(p.readTime) + '</span>' +
                '<h3 class="news-card__title">' + esc(p.title) + '</h3>' +
                '<p class="news-card__excerpt">' + esc(p.excerpt) + '</p>' +
                '<button type="button" class="btn btn-link p-0 link-arrow" data-open-post="' + esc(p.id) + '">' +
                  '<span>Read Article</span><i class="bi bi-arrow-right"></i>' +
                '</button>' +
              '</div>' +
            '</article>' +
          '</div>'
        );
      }).join("");
    }

    grid.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-open-post]");
      if (!btn) return;
      const post = AX.data.static.blogPosts.find(function (p) { return p.id === btn.getAttribute("data-open-post"); });
      if (post) openArticle(post);
    });

    document.querySelectorAll("[data-download-guide]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        AX.ui.toast(btn.getAttribute("data-download-guide") + " study guide is ready.");
      });
    });

    if (tabsEl) {
      tabsEl.addEventListener("click", function (e) {
        const btn = e.target.closest(".filter-tab");
        if (!btn) return;
        activeCat = btn.getAttribute("data-category") || "All";
        tabsEl.querySelectorAll(".filter-tab").forEach(function (t) { t.classList.toggle("is-active", t === btn); });
        render();
      });
    }
    if (searchEl) searchEl.addEventListener("input", render);
    render();

    const deepPost = getParam("post");
    if (deepPost) {
      const post = AX.data.static.blogPosts.find(function (p) { return p.id === deepPost; });
      if (post) openArticle(post);
    }
  }

  /* --------------------------------------------------------------------------
     TESTIMONIALS (Filter + Submit Live Review to LocalStorage)
     -------------------------------------------------------------------------- */
  function initTestimonials() {
    const grid = document.getElementById("testimonialsGrid");
    const tabsEl = document.getElementById("testimonialsTabs");
    const form = document.getElementById("submitTestimonialForm");
    if (!grid) return;

    let activeCat = "All";

    function render() {
      const list = AX.storage.getAll("testimonials").filter(function (t) {
        return activeCat === "All" || t.category === activeCat;
      });
      if (!list.length) {
        grid.innerHTML = '<div class="col-12"><div class="empty-state"><p class="mb-0 text-muted-ax">No reviews in this category yet.</p></div></div>';
        return;
      }
      grid.innerHTML = list.map(function (t) {
        return (
          '<div class="col-md-6 col-lg-4 fade-in-panel">' +
            '<article class="testimonial-card ax-spotlight">' +
              '<img src="' + esc(t.avatar || "assets/img/tst-avatar-1.jpg") + '" alt="' + esc(t.name) + '" class="testimonial-card__avatar" loading="lazy">' +
              '<div>' +
                '<p class="testimonial-card__quote">&ldquo;' + esc(t.quote) + '&rdquo;</p>' +
                '<p class="testimonial-card__author">' + esc(t.name) + '</p>' +
                '<p class="testimonial-card__role">' + esc(t.role) + '</p>' +
                '<div class="d-flex align-items-center justify-content-between gap-2">' +
                  '<div class="star-rating">' + renderStars(t.rating) + '</div>' +
                  '<span class="ax-badge ax-badge--neutral">' + esc(t.category || "Students") + '</span>' +
                '</div>' +
              '</div>' +
            '</article>' +
          '</div>'
        );
      }).join("");
    }

    if (tabsEl) {
      tabsEl.addEventListener("click", function (e) {
        const btn = e.target.closest(".filter-tab");
        if (!btn) return;
        activeCat = btn.getAttribute("data-category") || "All";
        tabsEl.querySelectorAll(".filter-tab").forEach(function (t) { t.classList.toggle("is-active", t === btn); });
        render();
      });
    }

    AX.ui.bindValidation(form, function (el) {
      AX.storage.create("testimonials", {
        name: el.querySelector("#tstName").value.trim(),
        role: el.querySelector("#tstRole").value.trim(),
        category: el.querySelector("#tstCategory").value,
        rating: parseInt(el.querySelector("#tstRating").value, 10) || 5,
        quote: el.querySelector("#tstQuote").value.trim(),
        avatar: "assets/img/tst-avatar-1.jpg",
        featured: true
      }, "tst");
      AX.ui.toast("Thank you! Your story is now live across the site.");
      el.reset();
      el.classList.remove("was-validated");
      render();
    });

    render();
    window.addEventListener("ax:storage-change", render);

    /* Animated Testimonial Carousel on Testimonials page */
    const carTrack = document.getElementById("tstCarouselTrack");
    const carDots = document.getElementById("tstCarouselDots");
    const carPrev = document.getElementById("tstCarouselPrev");
    const carNext = document.getElementById("tstCarouselNext");
    let carIdx = 0;

    function renderCarousel() {
      if (!carTrack || !carDots) return;
      const items = AX.storage.getAll("testimonials");
      if (!items.length) return;
      const per = window.innerWidth < 768 ? 1 : window.innerWidth < 992 ? 2 : 3;
      const total = Math.max(1, Math.ceil(items.length / per));
      if (carIdx >= total) carIdx = 0;
      const slice = items.slice(carIdx * per, carIdx * per + per);
      const col = per === 1 ? "col-12" : per === 2 ? "col-md-6" : "col-lg-4";
      carTrack.innerHTML = slice.map(function (t, i) {
        return (
          '<div class="' + col + ' fade-in-panel" style="--stagger-i:' + i + ';">' +
            '<article class="testimonial-card ax-spotlight">' +
              '<img src="' + esc(t.avatar || "assets/img/tst-avatar-1.jpg") + '" alt="' + esc(t.name) + '" class="testimonial-card__avatar" loading="lazy">' +
              '<div>' +
                '<p class="testimonial-card__quote">&ldquo;' + esc(t.quote) + '&rdquo;</p>' +
                '<p class="testimonial-card__author">' + esc(t.name) + '</p>' +
                '<p class="testimonial-card__role">' + esc(t.role) + '</p>' +
                '<div class="star-rating">' + renderStars(t.rating) + '</div>' +
              '</div>' +
            '</article>' +
          '</div>'
        );
      }).join("");
      carDots.innerHTML = Array.from({ length: total }).map(function (_, i) {
        return '<button type="button" class="carousel-dot' + (i === carIdx ? " is-active" : "") + '" data-t-slide="' + i + '" aria-label="Show testimonial slide ' + (i + 1) + '"></button>';
      }).join("");
    }

    if (carPrev) carPrev.addEventListener("click", function () {
      const per = window.innerWidth < 768 ? 1 : window.innerWidth < 992 ? 2 : 3;
      const total = Math.max(1, Math.ceil(AX.storage.getAll("testimonials").length / per));
      carIdx = (carIdx - 1 + total) % total;
      renderCarousel();
    });
    if (carNext) carNext.addEventListener("click", function () {
      const per = window.innerWidth < 768 ? 1 : window.innerWidth < 992 ? 2 : 3;
      const total = Math.max(1, Math.ceil(AX.storage.getAll("testimonials").length / per));
      carIdx = (carIdx + 1) % total;
      renderCarousel();
    });
    if (carDots) carDots.addEventListener("click", function (e) {
      const dot = e.target.closest("[data-t-slide]");
      if (!dot) return;
      carIdx = parseInt(dot.getAttribute("data-t-slide"), 10) || 0;
      renderCarousel();
    });
    renderCarousel();
    window.addEventListener("ax:storage-change", renderCarousel);

    /* Video Testimonials Grid */
    const vidGrid = document.getElementById("videoTestimonialsGrid");
    if (vidGrid && AX.data.static.videoTestimonials) {
      vidGrid.innerHTML = AX.data.static.videoTestimonials.map(function (v, i) {
        return (
          '<div class="col-md-4">' +
            '<div class="ax-panel h-100 d-flex flex-column">' +
              '<button type="button" class="vtest-video-card mb-3" data-play-vtest="' + i + '" aria-label="Play video story of ' + esc(v.name) + '">' +
                '<img src="' + esc(v.poster) + '" alt="' + esc(v.name) + '" loading="lazy">' +
                '<span class="vtest-video-card__play"><i class="bi bi-play-fill"></i></span>' +
                '<span class="vtest-video-card__time">' + esc(v.duration) + '</span>' +
              '</button>' +
              '<div class="d-flex align-items-center justify-content-between mb-2">' +
                '<span class="ax-badge ax-badge--emerald"><i class="bi bi-camera-video me-1"></i>Video Story</span>' +
                '<span class="small text-muted-ax"><i class="bi bi-volume-up me-1"></i>With Audio</span>' +
              '</div>' +
              '<h3 class="h6 mb-2">' + esc(v.title) + '</h3>' +
              '<p class="small text-muted-ax mb-3 flex-grow-1"><strong class="text-ink">' + esc(v.name) + '</strong><br>' + esc(v.role) + '</p>' +
              '<button type="button" class="btn-ax btn-outline-emerald btn-ax-sm w-100" data-play-vtest="' + i + '"><i class="bi bi-play-circle"></i><span>Watch Video Story</span></button>' +
            '</div>' +
          '</div>'
        );
      }).join("");
      vidGrid.addEventListener("click", function (e) {
        const btn = e.target.closest("[data-play-vtest]");
        if (!btn) return;
        const v = AX.data.static.videoTestimonials[parseInt(btn.getAttribute("data-play-vtest"), 10)];
        if (v) AX.ui.openVideoModal(v.name + " — " + v.title, v.role, v.points, { videoSrc: v.videoSrc, poster: v.poster });
      });
    }
  }

  /* --------------------------------------------------------------------------
     FAQs (Live Search + Category Accordion)
     -------------------------------------------------------------------------- */
  function initFaqs() {
    const host = document.getElementById("faqAccordion");
    const tabsEl = document.getElementById("faqTabs");
    const searchEl = document.getElementById("faqSearch");
    const toggleAllBtn = document.getElementById("faqToggleAllBtn");
    if (!host) return;

    let activeCat = "All";
    let allExpanded = false;

    function render() {
      const q = (searchEl ? searchEl.value : "").trim().toLowerCase();
      const list = AX.data.static.faqs.filter(function (f) {
        const cOk = activeCat === "All" || f.category === activeCat;
        const qOk = !q || f.q.toLowerCase().indexOf(q) !== -1 || f.a.toLowerCase().indexOf(q) !== -1;
        return cOk && qOk;
      });
      if (!list.length) {
        host.innerHTML = '<div class="empty-state"><p class="mb-0 text-muted-ax">No questions match your search. Feel free to contact our admissions team.</p></div>';
        return;
      }
      host.innerHTML = list.map(function (f, i) {
        const id = "faqItem" + i;
        const isOpen = allExpanded || i === 0;
        const parentAttr = allExpanded ? "" : ' data-bs-parent="#faqAccordion"';
        return (
          '<div class="accordion-item fade-in-panel" style="--stagger-i:' + Math.min(i, 8) + ';">' +
            '<h3 class="accordion-header">' +
              '<button class="accordion-button' + (isOpen ? "" : " collapsed") + '" type="button" data-bs-toggle="collapse" data-bs-target="#' + id + '" aria-expanded="' + (isOpen ? "true" : "false") + '">' +
                '<span class="me-2">' + esc(f.q) + '</span>' +
              '</button>' +
            '</h3>' +
            '<div id="' + id + '" class="accordion-collapse collapse' + (isOpen ? " show" : "") + '"' + parentAttr + '>' +
              '<div class="accordion-body">' +
                '<span class="ax-badge ax-badge--emerald mb-2">' + esc(f.category) + '</span>' +
                '<p class="mb-0">' + esc(f.a) + '</p>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }).join("");
    }

    if (toggleAllBtn) {
      toggleAllBtn.addEventListener("click", function () {
        allExpanded = !allExpanded;
        toggleAllBtn.innerHTML = allExpanded
          ? '<i class="bi bi-arrows-collapse me-1"></i><span>Collapse All</span>'
          : '<i class="bi bi-arrows-expand me-1"></i><span>Expand All</span>';
        render();
      });
    }

    if (tabsEl) {
      tabsEl.addEventListener("click", function (e) {
        const btn = e.target.closest(".filter-tab");
        if (!btn) return;
        activeCat = btn.getAttribute("data-category") || "All";
        tabsEl.querySelectorAll(".filter-tab").forEach(function (t) { t.classList.toggle("is-active", t === btn); });
        render();
      });
    }
    if (searchEl) searchEl.addEventListener("input", render);
    render();
  }

  /* --------------------------------------------------------------------------
     CONTACT US (Saves Enquiries to LocalStorage)
     -------------------------------------------------------------------------- */
  function initContact() {
    const form = document.getElementById("contactForm");
    AX.ui.bindValidation(form, function (el) {
      const entry = AX.storage.create("enquiries", {
        name: el.querySelector("#cntName").value.trim(),
        email: el.querySelector("#cntEmail").value.trim(),
        subject: el.querySelector("#cntSubject").value.trim(),
        message: el.querySelector("#cntMessage").value.trim(),
        status: "New",
        date: new Date().toISOString().slice(0, 10)
      }, "enq");
      if (!entry) {
        AX.ui.toast("Unable to save sample enquiry in this browser's storage.", "error");
        return;
      }
      const box = document.getElementById("contactSuccessBox");
      if (box) {
        box.classList.remove("d-none");
        box.classList.add("d-flex", "align-items-center", "justify-content-between", "flex-wrap", "gap-2");
        box.innerHTML =
          '<div class="d-flex align-items-center"><i class="bi bi-check-circle-fill text-emerald fs-4 me-2"></i>' +
          '<div><strong>Sample Enquiry Saved Locally</strong> — Demo Ticket <code>' + esc(entry.id) + '</code>. Stored in this browser only (not sent to staff).</div></div>' +
          '<a href="admin/index.html" class="link-arrow small flex-shrink-0"><span>View in Local Admin</span><i class="bi bi-box-arrow-up-right"></i></a>';
      }
      AX.ui.toast("Sample enquiry saved in this browser (Ticket: " + entry.id + ").");
      el.reset();
      el.classList.remove("was-validated");
    });

    const dirBtn = document.getElementById("copyAddressBtn");
    if (dirBtn) {
      dirBtn.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(AX.config.contact.address).then(function () {
            AX.ui.toast("Campus address copied to clipboard!");
          }).catch(function () {
            AX.ui.toast(AX.config.contact.address);
          });
        } else {
          AX.ui.toast(AX.config.contact.address);
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    const page = document.body.getAttribute("data-page");
    switch (page) {
      case "about":        initAbout(); break;
      case "courses":      initCourses(); break;
      case "academic":     initAcademic(); break;
      case "coaching":     initCoaching(); break;
      case "faculty":      initFaculty(); break;
      case "admissions":   initAdmissions(); break;
      case "achievements": initAchievements(); break;
      case "campus":       initCampus(); break;
      case "events":       initEvents(); break;
      case "blog":         initBlog(); break;
      case "testimonials": initTestimonials(); break;
      case "faqs":         initFaqs(); break;
      case "contact":      initContact(); break;
    }
  });
})(window, document);
