/* ============================================================================
   ANTIXOR ACADEMY — STUDENT / USER DASHBOARD CONTROLLER
   7 Interactive Modules: Overview, My Courses, My Applications,
   Events & RSVPs, Saved Resources, Support & Enquiries, Profile & Settings.
   ============================================================================ */

(function (window, document) {
  "use strict";

  const AX = (window.AX = window.AX || {});
  const esc = AX.escapeHtml;

  let activeModule = "overview";
  let eventFilter = "all";
  let resourceFilter = "all";

  const NAV_GROUPS = [
    { group: "Learning", items: [
      { id: "overview",     label: "Overview",         icon: "bi-grid-1x2" },
      { id: "courses",      label: "My Courses",       icon: "bi-journal-bookmark" },
      { id: "applications", label: "My Applications",  icon: "bi-file-earmark-check" }
    ]},
    { group: "Campus & Guides", items: [
      { id: "events",       label: "Events & RSVPs",   icon: "bi-calendar-event" },
      { id: "resources",    label: "Saved Resources",  icon: "bi-bookmark-star" }
    ]},
    { group: "Account", items: [
      { id: "support",      label: "Support & Queries",icon: "bi-chat-dots" },
      { id: "profile",      label: "Profile & Settings",icon: "bi-person-gear" }
    ]}
  ];

  const TITLES = {
    overview:     "My Dashboard",
    courses:      "My Courses",
    applications: "My Applications",
    events:       "Events & RSVPs",
    resources:    "Saved Resources",
    support:      "Support & Enquiries",
    profile:      "Profile & Settings"
  };

  function getUser() {
    return AX.auth.getCurrentUser() || (AX.auth.ensureDemoStudent ? AX.auth.ensureDemoStudent() : null);
  }

  function requireAuth() {
    if (AX.auth && typeof AX.auth.setDemoRole === "function") {
      AX.auth.setDemoRole("student");
    }
    return getUser();
  }

  function statusPillClass(status) {
    if (status === "Approved" || status === "Open" || status === "Active" || status === "Responded" || status === "Scheduled") return "status-pill--ok";
    if (status === "Waitlisted" || status === "Pending" || status === "Under Review") return "status-pill--warn";
    if (status === "New") return "status-pill--info";
    if (status === "Rejected" || status === "Closed") return "status-pill--bad";
    return "status-pill--info";
  }

  function showInfo(title, bodyHtml, footerHtml) {
    const modal = document.getElementById("portalInfoModal");
    document.getElementById("portalInfoTitle").textContent = title;
    document.getElementById("portalInfoBody").innerHTML = bodyHtml;
    document.getElementById("portalInfoFooter").innerHTML =
      footerHtml || '<button type="button" class="btn-ax btn-emerald btn-ax-sm" data-bs-dismiss="modal">Close</button>';
    window.bootstrap.Modal.getOrCreateInstance(modal).show();
  }

  function getMyApplications(user) {
    return AX.storage.getAll("admissions").filter(function (a) {
      return (a.email || "").toLowerCase() === user.email.toLowerCase() ||
             (user.email === "student@antixoracademy.edu" && a.id === "adm_1001");
    });
  }

  function getMyEnquiries(user) {
    return AX.storage.getAll("enquiries").filter(function (q) {
      return (q.email || "").toLowerCase() === user.email.toLowerCase();
    });
  }

  function renderNav(hostId, user) {
    const host = document.getElementById(hostId);
    if (!host) return;
    const counts = {
      courses: (user.enrolledCourses || []).length,
      applications: getMyApplications(user).length,
      events: (user.rsvpEvents || []).length,
      resources: (user.savedResources || []).length
    };
    host.innerHTML = NAV_GROUPS.map(function (grp) {
      const btns = grp.items.map(function (it) {
        const active = it.id === activeModule ? " is-active" : "";
        const cnt = counts[it.id] !== undefined ? '<span class="admin-nav-count">' + counts[it.id] + '</span>' : "";
        return (
          '<button type="button" class="admin-nav-btn' + active + '" data-portal-module="' + it.id + '">' +
            '<i class="bi ' + it.icon + '" aria-hidden="true"></i>' +
            '<span>' + esc(it.label) + '</span>' +
            cnt +
          '</button>'
        );
      }).join("");
      return '<div class="admin-sidebar__label">' + esc(grp.group) + '</div>' + btns;
    }).join("");
  }

  function syncTopbar(user) {
    document.getElementById("adminTopbarTitle").textContent = TITLES[activeModule] || "My Dashboard";
    document.getElementById("topbarUserInitials").textContent = AX.auth.getInitials(user.name);
    document.getElementById("topbarUserName").textContent = user.name.split(" ")[0];
    renderNav("portalDesktopNav", user);
    renderNav("portalMobileNav", user);
  }

  /* --------------------------------------------------------------------------
     MODULE 1: OVERVIEW
     -------------------------------------------------------------------------- */
  function renderOverview(host, user) {
    const enrolled = user.enrolledCourses || [];
    const apps = getMyApplications(user);
    const rsvps = user.rsvpEvents || [];
    const saved = user.savedResources || [];
    const allCourses = AX.storage.getAll("courses");
    const avgProgress = enrolled.length
      ? Math.round(enrolled.reduce(function (s, c) { return s + (c.progress || 0); }, 0) / enrolled.length)
      : 0;

    const kpis = [
      { label: "Enrolled Courses", value: enrolled.length, sub: avgProgress + "% avg progress", icon: "bi-journal-bookmark", mod: "courses" },
      { label: "Applications",     value: apps.length,     sub: apps.length ? "Track status live" : "Ready to apply", icon: "bi-file-earmark-check", mod: "applications" },
      { label: "Event RSVPs",      value: rsvps.length,    sub: "Upcoming reserved seats", icon: "bi-calendar-event", mod: "events" },
      { label: "Saved Guides",     value: saved.length,    sub: "Bookmarked resources", icon: "bi-bookmark-star", mod: "resources" }
    ];

    const courseRows = enrolled.slice(0, 3).map(function (ec) {
      const meta = allCourses.find(function (c) { return c.id === ec.courseId; });
      if (!meta) return "";
      return (
        '<div class="p-3 rounded bg-surface-50 border border-ax mb-2">' +
          '<div class="d-flex justify-content-between align-items-center gap-2 mb-1">' +
            '<strong class="text-ink small">' + esc(meta.title) + '</strong>' +
            '<span class="small fw-bold text-emerald">' + ec.progress + '%</span>' +
          '</div>' +
          '<div class="portal-progress mb-1"><div class="portal-progress__fill" style="width:' + ec.progress + '%;"></div></div>' +
          '<small class="text-muted-ax">' + ec.completedLessons + ' of ' + ec.totalLessons + ' lessons completed</small>' +
        '</div>'
      );
    }).join("") || '<div class="empty-state py-4"><p class="small text-muted-ax mb-2">You have not enrolled in any course yet.</p><button type="button" class="btn-ax btn-emerald btn-ax-sm" id="ovEnrollBtn">Browse &amp; Enrol</button></div>';

    const activityRows = (user.activity || []).slice(0, 5).map(function (act) {
      return (
        '<div class="d-flex justify-content-between align-items-start gap-2 py-2 border-bottom border-ax small">' +
          '<span><i class="bi bi-check2-circle text-emerald me-2"></i>' + esc(act.text) + '</span>' +
          '<span class="text-muted-ax flex-shrink-0">' + esc(act.date) + '</span>' +
        '</div>'
      );
    }).join("") || '<p class="small text-muted-ax mb-0">No recent activity recorded yet.</p>';

    host.innerHTML =
      '<div class="portal-welcome mb-4">' +
        '<div class="d-flex flex-wrap align-items-center justify-content-between gap-3">' +
          '<div class="d-flex align-items-center gap-3">' +
            '<div class="portal-avatar-lg">' + esc(AX.auth.getInitials(user.name)) + '</div>' +
            '<div>' +
              '<div class="small" style="color:var(--ax-mint-300);font-weight:700;letter-spacing:0.1em;text-transform:uppercase;">' + esc(user.role || "Student") + ' Dashboard</div>' +
              '<h2 class="h4 text-white mb-1">Welcome back, ' + esc(user.name) + '!</h2>' +
              '<div class="small" style="color:rgba(255,255,255,0.82);">' + esc(user.qualification || "Antixor Academy Learner") + ' · ' + esc(user.email) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="d-flex flex-wrap gap-2">' +
            '<button type="button" class="btn-ax btn-mint btn-ax-sm" id="ovQuickEnroll"><i class="bi bi-plus-lg"></i><span>Enrol Course</span></button>' +
            '<a href="../admissions.html" class="btn-ax btn-outline-frosted btn-ax-sm"><i class="bi bi-file-earmark-plus"></i><span>New Application</span></a>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="row g-3 mb-4">' +
        kpis.map(function (k) {
          return (
            '<div class="col-sm-6 col-xl-3">' +
              '<div class="admin-kpi-card" style="cursor:pointer;" data-portal-module="' + k.mod + '">' +
                '<div>' +
                  '<div class="small text-muted-ax fw-semibold mb-1">' + esc(k.label) + '</div>' +
                  '<div class="h3 fw-bold text-ink mb-1 tabular-nums">' + k.value + '</div>' +
                  '<div class="small text-emerald fw-semibold">' + esc(k.sub) + '</div>' +
                '</div>' +
                '<div class="admin-kpi-card__icon"><i class="bi ' + k.icon + '"></i></div>' +
              '</div>' +
            '</div>'
          );
        }).join("") +
      '</div>' +

      '<div class="row g-3">' +
        '<div class="col-lg-7">' +
          '<div class="admin-panel h-100">' +
            '<div class="admin-panel__header">' +
              '<h3 class="h6 mb-0">Course Progress Snapshot</h3>' +
              '<button type="button" class="btn btn-link p-0 link-arrow small" data-portal-module="courses"><span>View All</span><i class="bi bi-arrow-right"></i></button>' +
            '</div>' +
            '<div class="p-3">' + courseRows + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="col-lg-5">' +
          '<div class="admin-panel h-100">' +
            '<div class="admin-panel__header">' +
              '<h3 class="h6 mb-0">Recent Activity</h3>' +
              '<button type="button" class="btn btn-link p-0 link-arrow small" data-portal-module="profile"><span>Profile</span><i class="bi bi-arrow-right"></i></button>' +
            '</div>' +
            '<div class="p-3">' + activityRows + '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    const quick = document.getElementById("ovQuickEnroll");
    if (quick) quick.addEventListener("click", openEnrollModal);
    const emptyBtn = document.getElementById("ovEnrollBtn");
    if (emptyBtn) emptyBtn.addEventListener("click", openEnrollModal);
  }

  /* --------------------------------------------------------------------------
     MODULE 2: MY COURSES
     -------------------------------------------------------------------------- */
  function openEnrollModal() {
    const user = getUser();
    if (!user) return;
    const enrolledIds = (user.enrolledCourses || []).map(function (c) { return c.courseId; });
    const catalog = AX.storage.getAll("courses");
    const host = document.getElementById("portalEnrollCatalog");
    host.innerHTML = catalog.map(function (c) {
      const done = enrolledIds.indexOf(c.id) !== -1;
      return (
        '<div class="col-md-6">' +
          '<div class="p-3 rounded border border-ax bg-surface-50 h-100 d-flex flex-column">' +
            '<div class="d-flex justify-content-between align-items-center mb-1">' +
              '<span class="ax-badge ax-badge--emerald">' + esc(c.category) + '</span>' +
              '<small class="text-muted-ax">' + esc(c.duration) + '</small>' +
            '</div>' +
            '<strong class="text-ink mb-1">' + esc(c.title) + '</strong>' +
            '<small class="text-muted-ax mb-3 flex-grow-1">' + esc(c.summary) + '</small>' +
            '<div class="d-flex justify-content-between align-items-center">' +
              '<span class="small fw-bold text-emerald">' + esc(c.fee) + '</span>' +
              (done
                ? '<span class="status-pill status-pill--ok">Enrolled</span>'
                : '<button type="button" class="btn-ax btn-emerald btn-ax-sm" data-do-enroll="' + esc(c.id) + '" data-enroll-title="' + esc(c.title) + '">Enrol Now</button>') +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join("");
    window.bootstrap.Modal.getOrCreateInstance(document.getElementById("portalEnrollModal")).show();
  }

  function renderCourses(host, user) {
    const enrolled = user.enrolledCourses || [];
    const allCourses = AX.storage.getAll("courses");

    const cards = enrolled.map(function (ec) {
      const c = allCourses.find(function (x) { return x.id === ec.courseId; });
      if (!c) return "";
      return (
        '<div class="col-md-6 col-xl-4">' +
          '<article class="portal-course-card">' +
            '<img src="../' + esc(c.image) + '" alt="' + esc(c.title) + '" class="portal-course-card__img" loading="lazy">' +
            '<div class="portal-course-card__body">' +
              '<div class="d-flex justify-content-between align-items-center mb-1">' +
                '<span class="program-card__meta mb-0">' + esc(c.category) + '</span>' +
                '<span class="ax-badge ax-badge--neutral">' + esc(c.difficulty || "Beginner") + '</span>' +
              '</div>' +
              '<h3 class="h6 mb-1">' + esc(c.title) + '</h3>' +
              '<div class="d-flex justify-content-between small mb-1 mt-2">' +
                '<span class="text-muted-ax">' + ec.completedLessons + '/' + ec.totalLessons + ' lessons</span>' +
                '<strong class="text-emerald">' + ec.progress + '%</strong>' +
              '</div>' +
              '<div class="portal-progress mb-3"><div class="portal-progress__fill" style="width:' + ec.progress + '%;"></div></div>' +
              '<div class="mt-auto d-flex flex-wrap gap-2">' +
                '<button type="button" class="btn-ax btn-emerald btn-ax-sm flex-grow-1" data-lesson-step="' + esc(c.id) + '" data-lesson-delta="1" data-lesson-title="' + esc(c.title) + '"' + (ec.completedLessons >= ec.totalLessons ? " disabled" : "") + '><i class="bi bi-check2"></i><span>Complete Lesson</span></button>' +
                '<button type="button" class="btn-ax btn-outline-emerald btn-ax-sm" data-view-my-course="' + esc(c.id) + '" title="Syllabus"><i class="bi bi-journal-text"></i></button>' +
              '</div>' +
            '</div>' +
          '</article>' +
        '</div>'
      );
    }).join("");

    host.innerHTML =
      '<div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">' +
        '<div><h2 class="h5 mb-0">Enrolled Courses (' + enrolled.length + ')</h2><small class="text-muted-ax">Track lessons completed and view course syllabi.</small></div>' +
        '<div class="d-flex gap-2">' +
          '<a href="../courses.html" class="btn-ax btn-outline-emerald btn-ax-sm">Full Catalog</a>' +
          '<button type="button" class="btn-ax btn-emerald btn-ax-sm" id="addCourseBtn"><i class="bi bi-plus-lg"></i><span>Enrol Course</span></button>' +
        '</div>' +
      '</div>' +
      (enrolled.length
        ? '<div class="row g-4">' + cards + '</div>'
        : '<div class="empty-state"><div class="empty-state__icon"><i class="bi bi-journal-bookmark"></i></div><h3 class="h5 mb-1">No enrolled courses yet</h3><p class="text-muted-ax mb-3">Choose a course from our catalog to begin tracking your progress.</p><button type="button" class="btn-ax btn-emerald btn-ax-sm" id="emptyEnrollBtn">Browse Courses</button></div>');

    const b1 = document.getElementById("addCourseBtn");
    if (b1) b1.addEventListener("click", openEnrollModal);
    const b2 = document.getElementById("emptyEnrollBtn");
    if (b2) b2.addEventListener("click", openEnrollModal);
  }

  /* --------------------------------------------------------------------------
     MODULE 3: MY APPLICATIONS
     -------------------------------------------------------------------------- */
  function renderApplications(host, user) {
    const apps = getMyApplications(user);
    const rows = apps.map(function (a) {
      return (
        '<tr>' +
          '<td><code>' + esc(a.id) + '</code></td>' +
          '<td><strong class="text-ink">' + esc(a.programme) + '</strong></td>' +
          '<td>' + esc(a.intake) + '</td>' +
          '<td>' + esc(a.submitted) + '</td>' +
          '<td><span class="status-pill ' + statusPillClass(a.status) + '">' + esc(a.status) + '</span></td>' +
        '</tr>'
      );
    }).join("");

    host.innerHTML =
      '<div class="admin-panel">' +
        '<div class="admin-panel__header">' +
          '<div><h2 class="h6 mb-0">My Admission Applications</h2><small class="text-muted-ax">Matched automatically by ' + esc(user.email) + '</small></div>' +
          '<a href="../admissions.html" class="btn-ax btn-emerald btn-ax-sm"><i class="bi bi-plus-lg"></i><span>New Application</span></a>' +
        '</div>' +
        (apps.length
          ? '<div class="table-responsive"><table class="table admin-table mb-0"><thead><tr><th>Ref ID</th><th>Programme</th><th>Intake</th><th>Submitted</th><th>Status</th></tr></thead><tbody>' + rows + '</tbody></table></div>'
          : '<div class="p-4"><div class="empty-state"><p class="text-muted-ax mb-3">No applications found for <strong>' + esc(user.email) + '</strong> yet.</p><a href="../admissions.html" class="btn-ax btn-emerald btn-ax-sm">Start Application</a></div></div>') +
      '</div>';
  }

  /* --------------------------------------------------------------------------
     MODULE 4: EVENTS & RSVPS
     -------------------------------------------------------------------------- */
  function renderEvents(host, user) {
    const rsvps = user.rsvpEvents || [];
    const events = AX.storage.getAll("events").filter(function (ev) {
      return eventFilter === "all" || rsvps.indexOf(ev.id) !== -1;
    });

    const cards = events.map(function (ev) {
      const joined = rsvps.indexOf(ev.id) !== -1;
      return (
        '<div class="col-md-6 col-xl-4">' +
          '<div class="portal-course-card">' +
            '<img src="../' + esc(ev.image) + '" alt="' + esc(ev.title) + '" class="portal-course-card__img" loading="lazy">' +
            '<div class="portal-course-card__body">' +
              '<div class="d-flex justify-content-between align-items-center mb-1">' +
                '<span class="ax-badge ax-badge--emerald">' + esc(ev.category) + '</span>' +
                '<span class="small fw-semibold text-ink">' + esc(ev.day + " " + ev.month) + '</span>' +
              '</div>' +
              '<h3 class="h6 mb-1">' + esc(ev.title) + '</h3>' +
              '<small class="text-muted-ax mb-3"><i class="bi bi-geo-alt me-1 text-emerald"></i>' + esc(ev.venue) + ' · ' + esc(ev.time) + '</small>' +
              '<button type="button" class="btn-ax ' + (joined ? "btn-outline-emerald" : "btn-emerald") + ' btn-ax-sm mt-auto" data-toggle-rsvp="' + esc(ev.id) + '" data-rsvp-title="' + esc(ev.title) + '">' +
                '<i class="bi ' + (joined ? "bi-check-circle-fill" : "bi-calendar-plus") + '"></i>' +
                '<span>' + (joined ? "Seat Reserved (Cancel)" : "Reserve Seat") + '</span>' +
              '</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    host.innerHTML =
      '<div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">' +
        '<div class="filter-tabs">' +
          '<button type="button" class="filter-tab' + (eventFilter === "all" ? " is-active" : "") + '" data-ev-filter="all">All Events</button>' +
          '<button type="button" class="filter-tab' + (eventFilter === "mine" ? " is-active" : "") + '" data-ev-filter="mine">My RSVPs (' + rsvps.length + ')</button>' +
        '</div>' +
        '<a href="../events.html" class="btn-ax btn-outline-emerald btn-ax-sm">Public Calendar</a>' +
      '</div>' +
      (events.length
        ? '<div class="row g-4">' + cards + '</div>'
        : '<div class="empty-state"><p class="text-muted-ax mb-0">No events reserved yet. Switch to All Events to book your seat.</p></div>');
  }

  /* --------------------------------------------------------------------------
     MODULE 5: SAVED RESOURCES
     -------------------------------------------------------------------------- */
  function renderResources(host, user) {
    const saved = user.savedResources || [];
    const posts = AX.data.static.blogPosts.filter(function (p) {
      return resourceFilter === "all" || saved.indexOf(p.id) !== -1;
    });

    const cards = posts.map(function (p) {
      const isSaved = saved.indexOf(p.id) !== -1;
      return (
        '<div class="col-md-6 col-xl-4">' +
          '<div class="portal-course-card">' +
            '<img src="../' + esc(p.image) + '" alt="' + esc(p.title) + '" class="portal-course-card__img" loading="lazy">' +
            '<div class="portal-course-card__body">' +
              '<div class="d-flex justify-content-between align-items-center mb-1">' +
                '<span class="ax-badge ax-badge--neutral">' + esc(p.category) + '</span>' +
                '<small class="text-muted-ax">' + esc(p.readTime) + '</small>' +
              '</div>' +
              '<h3 class="h6 mb-1">' + esc(p.title) + '</h3>' +
              '<small class="text-muted-ax mb-3 flex-grow-1">' + esc(p.excerpt) + '</small>' +
              '<div class="d-flex gap-2">' +
                '<button type="button" class="btn-ax btn-emerald btn-ax-sm flex-grow-1" data-read-res="' + esc(p.id) + '">Read Guide</button>' +
                '<button type="button" class="btn-ax btn-outline-emerald btn-ax-sm" data-save-res="' + esc(p.id) + '" data-res-title="' + esc(p.title) + '" title="' + (isSaved ? "Remove bookmark" : "Bookmark guide") + '">' +
                  '<i class="bi ' + (isSaved ? "bi-bookmark-fill" : "bi-bookmark") + '"></i>' +
                '</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    host.innerHTML =
      '<div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">' +
        '<div class="filter-tabs">' +
          '<button type="button" class="filter-tab' + (resourceFilter === "all" ? " is-active" : "") + '" data-res-filter="all">All Learning Guides</button>' +
          '<button type="button" class="filter-tab' + (resourceFilter === "saved" ? " is-active" : "") + '" data-res-filter="saved">Bookmarked (' + saved.length + ')</button>' +
        '</div>' +
      '</div>' +
      (posts.length
        ? '<div class="row g-4">' + cards + '</div>'
        : '<div class="empty-state"><p class="text-muted-ax mb-0">No bookmarked guides yet. Click the bookmark icon on any article to save it here.</p></div>');
  }

  /* --------------------------------------------------------------------------
     MODULE 6: SUPPORT & ENQUIRIES
     -------------------------------------------------------------------------- */
  function renderSupport(host, user) {
    const mine = getMyEnquiries(user);
    const rows = mine.map(function (q) {
      return (
        '<tr>' +
          '<td><code>' + esc(q.id) + '</code></td>' +
          '<td><strong class="text-ink">' + esc(q.subject) + '</strong><small class="d-block text-muted-ax">' + esc(q.message) + '</small></td>' +
          '<td>' + esc(q.date) + '</td>' +
          '<td><span class="status-pill ' + statusPillClass(q.status) + '">' + esc(q.status) + '</span></td>' +
        '</tr>'
      );
    }).join("");

    host.innerHTML =
      '<div class="row g-4">' +
        '<div class="col-lg-5">' +
          '<div class="ax-panel">' +
            '<h2 class="h6 mb-1">Send Support Enquiry</h2>' +
            '<p class="small text-muted-ax mb-3">Messages route straight to the Admissions &amp; Mentoring desk.</p>' +
            '<form id="portalEnquiryForm" class="needs-validation" novalidate>' +
              '<div class="mb-3"><label class="form-label" for="peSubj">Subject *</label><input id="peSubj" class="form-control" placeholder="e.g. Lab schedule or fee query" required></div>' +
              '<div class="mb-3"><label class="form-label" for="peMsg">Message *</label><textarea id="peMsg" class="form-control" rows="4" placeholder="How can our mentors help?" required></textarea></div>' +
              '<button type="submit" class="btn-ax btn-emerald w-100"><span>Submit Enquiry</span><i class="bi bi-arrow-right btn-arrow"></i></button>' +
            '</form>' +
            '<div class="d-flex flex-wrap gap-2 mt-3 pt-3 border-top border-ax">' +
              '<a href="' + AX.whatsappUrl("Hello Antixor Academy, I am " + user.name + " and need student portal assistance.") + '" target="_blank" rel="noopener noreferrer" class="btn-ax btn-outline-emerald btn-ax-sm flex-grow-1"><i class="bi bi-whatsapp"></i><span>WhatsApp</span></a>' +
              '<a href="tel:+914428154490" class="btn-ax btn-outline-emerald btn-ax-sm flex-grow-1"><i class="bi bi-telephone"></i><span>Call Desk</span></a>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="col-lg-7">' +
          '<div class="admin-panel h-100">' +
            '<div class="admin-panel__header"><h2 class="h6 mb-0">My Submitted Enquiries (' + mine.length + ')</h2></div>' +
            (mine.length
              ? '<div class="table-responsive"><table class="table admin-table mb-0"><thead><tr><th>Ticket</th><th>Subject</th><th>Date</th><th>Status</th></tr></thead><tbody>' + rows + '</tbody></table></div>'
              : '<div class="p-4"><div class="empty-state"><p class="small text-muted-ax mb-0">You have not sent any enquiries yet.</p></div></div>') +
          '</div>' +
        '</div>' +
      '</div>';

    AX.ui.bindValidation(document.getElementById("portalEnquiryForm"), function (f) {
      const entry = AX.storage.create("enquiries", {
        name: user.name,
        email: user.email,
        subject: f.querySelector("#peSubj").value.trim(),
        message: f.querySelector("#peMsg").value.trim(),
        status: "New",
        date: new Date().toISOString().slice(0, 10)
      }, "enq");
      AX.ui.toast("Enquiry sent! Ticket ID: " + entry.id);
      renderView();
    });
  }

  /* --------------------------------------------------------------------------
     MODULE 7: PROFILE & SETTINGS
     -------------------------------------------------------------------------- */
  function renderProfile(host, user) {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    host.innerHTML =
      '<div class="row g-4">' +
        '<div class="col-lg-7">' +
          '<div class="ax-panel">' +
            '<h2 class="h6 mb-3">Profile Details</h2>' +
            '<form id="portalProfileForm" class="needs-validation" novalidate>' +
              '<div class="row g-3">' +
                '<div class="col-md-6"><label class="form-label" for="pfName">Full Name *</label><input id="pfName" class="form-control" value="' + esc(user.name) + '" required></div>' +
                '<div class="col-md-6"><label class="form-label" for="pfEmail">Email Address</label><input id="pfEmail" class="form-control" value="' + esc(user.email) + '" disabled></div>' +
                '<div class="col-md-6"><label class="form-label" for="pfPhone">Phone Number</label><input id="pfPhone" class="form-control" value="' + esc(user.phone || "") + '"></div>' +
                '<div class="col-md-6"><label class="form-label" for="pfQual">Qualification / Track</label><input id="pfQual" class="form-control" value="' + esc(user.qualification || "") + '"></div>' +
                '<div class="col-12"><label class="form-label" for="pfBio">Short Bio</label><textarea id="pfBio" class="form-control" rows="3">' + esc(user.bio || "") + '</textarea></div>' +
                '<div class="col-12"><button type="submit" class="btn-ax btn-emerald"><i class="bi bi-check2"></i><span>Save Profile</span></button></div>' +
              '</div>' +
            '</form>' +
          '</div>' +
        '</div>' +
        '<div class="col-lg-5 d-flex flex-column gap-4">' +
          '<div class="ax-panel">' +
            '<h2 class="h6 mb-3">Change Password</h2>' +
            '<form id="portalPwForm" class="needs-validation" novalidate>' +
              '<div class="mb-2"><label class="form-label" for="cpOld">Current Password *</label><input type="password" id="cpOld" class="form-control" required></div>' +
              '<div class="mb-3"><label class="form-label" for="cpNew">New Password *</label><input type="password" id="cpNew" class="form-control" minlength="6" required></div>' +
              '<button type="submit" class="btn-ax btn-outline-emerald btn-ax-sm w-100">Update Password</button>' +
            '</form>' +
          '</div>' +
          '<div class="ax-panel">' +
            '<h2 class="h6 mb-2">Appearance &amp; Session</h2>' +
            '<div class="d-flex flex-wrap gap-2 mb-3">' +
              '<button type="button" class="btn-ax btn-outline-emerald btn-ax-sm flex-grow-1" data-theme-toggle><i class="bi ' + (isDark ? "bi-sun" : "bi-moon-stars") + '"></i><span>' + (isDark ? "Switch to Light Mode" : "Switch to Dark Mode") + '</span></button>' +
            '</div>' +
            '<button type="button" class="btn-ax btn-forest btn-ax-sm w-100" data-portal-logout><i class="bi bi-box-arrow-left"></i><span>Sign Out</span></button>' +
          '</div>' +
        '</div>' +
      '</div>';

    AX.ui.bindValidation(document.getElementById("portalProfileForm"), function (f) {
      AX.auth.updateProfile({
        name: f.querySelector("#pfName").value,
        phone: f.querySelector("#pfPhone").value,
        qualification: f.querySelector("#pfQual").value,
        bio: f.querySelector("#pfBio").value
      });
      AX.ui.toast("Profile updated successfully.");
      renderView();
    });

    AX.ui.bindValidation(document.getElementById("portalPwForm"), function (f) {
      const res = AX.auth.changePassword(f.querySelector("#cpOld").value, f.querySelector("#cpNew").value);
      if (!res.ok) {
        AX.ui.toast(res.error, "error");
        return;
      }
      AX.ui.toast("Password updated successfully.");
      f.reset();
      f.classList.remove("was-validated");
    });
  }

  function renderView() {
    const user = requireAuth();
    if (!user) return;
    syncTopbar(user);
    const host = document.getElementById("portalViewHost");
    if (!host) return;
    if (activeModule === "courses") renderCourses(host, user);
    else if (activeModule === "applications") renderApplications(host, user);
    else if (activeModule === "events") renderEvents(host, user);
    else if (activeModule === "resources") renderResources(host, user);
    else if (activeModule === "support") renderSupport(host, user);
    else if (activeModule === "profile") renderProfile(host, user);
    else renderOverview(host, user);
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (!requireAuth()) return;
    renderView();

    document.addEventListener("click", function (e) {
      const modBtn = e.target.closest("[data-portal-module]");
      if (modBtn) {
        activeModule = modBtn.getAttribute("data-portal-module");
        const drw = document.getElementById("portalDrawer");
        if (drw && window.bootstrap && window.bootstrap.Offcanvas) {
          const inst = window.bootstrap.Offcanvas.getInstance(drw);
          if (inst) inst.hide();
        }
        renderView();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const switchBtn = e.target.closest("[data-switch-role]");
      if (switchBtn) {
        if (AX.auth && typeof AX.auth.setDemoRole === "function") {
          AX.auth.setDemoRole(switchBtn.getAttribute("data-switch-role"));
        }
        return;
      }

      if (e.target.closest("#portalResetBtn")) {
        if (AX.data && typeof AX.data.resetToDefaults === "function") AX.data.resetToDefaults();
        if (AX.auth && typeof AX.auth.resetDemoState === "function") AX.auth.resetDemoState();
        if (AX.auth && typeof AX.auth.ensureDemoStudent === "function") AX.auth.ensureDemoStudent();
        AX.ui.toast("Sample student state restored to defaults.");
        renderView();
        return;
      }

      if (e.target.closest("[data-portal-logout]")) {
        AX.auth.logout();
        window.location.href = "login.html";
        return;
      }

      const enrollBtn = e.target.closest("[data-do-enroll]");
      if (enrollBtn) {
        AX.auth.enrollCourse(enrollBtn.getAttribute("data-do-enroll"), enrollBtn.getAttribute("data-enroll-title"));
        AX.ui.toast("Enrolled in " + enrollBtn.getAttribute("data-enroll-title") + "!");
        const m = document.getElementById("portalEnrollModal");
        if (m && window.bootstrap) window.bootstrap.Modal.getOrCreateInstance(m).hide();
        activeModule = "courses";
        renderView();
        return;
      }

      const stepBtn = e.target.closest("[data-lesson-step]");
      if (stepBtn) {
        AX.auth.advanceLesson(stepBtn.getAttribute("data-lesson-step"), parseInt(stepBtn.getAttribute("data-lesson-delta"), 10), stepBtn.getAttribute("data-lesson-title"));
        AX.ui.toast("Lesson progress updated!");
        renderView();
        return;
      }

      const viewCourse = e.target.closest("[data-view-my-course]");
      if (viewCourse) {
        const c = AX.storage.getById("courses", viewCourse.getAttribute("data-view-my-course"));
        if (!c) return;
        const syl = Array.isArray(c.syllabus) ? c.syllabus : [];
        showInfo(
          c.title,
          '<p>' + esc(c.summary) + '</p>' +
          '<h3 class="h6 mb-2">Syllabus Modules</h3>' +
          '<ul class="list-unstyled d-grid gap-2 small mb-0">' +
            syl.map(function (m, i) { return '<li class="d-flex gap-2"><i class="bi bi-check-circle-fill text-emerald"></i><span><strong>Module ' + (i + 1) + ':</strong> ' + esc(m) + '</span></li>'; }).join("") +
          '</ul>'
        );
        return;
      }

      const evFilt = e.target.closest("[data-ev-filter]");
      if (evFilt) {
        eventFilter = evFilt.getAttribute("data-ev-filter");
        renderView();
        return;
      }

      const rsvpBtn = e.target.closest("[data-toggle-rsvp]");
      if (rsvpBtn) {
        const res = AX.auth.toggleEventRsvp(rsvpBtn.getAttribute("data-toggle-rsvp"), rsvpBtn.getAttribute("data-rsvp-title"));
        AX.ui.toast(res.added ? "Seat reserved for " + rsvpBtn.getAttribute("data-rsvp-title") + "!" : "RSVP cancelled.");
        renderView();
        return;
      }

      const resFilt = e.target.closest("[data-res-filter]");
      if (resFilt) {
        resourceFilter = resFilt.getAttribute("data-res-filter");
        renderView();
        return;
      }

      const saveRes = e.target.closest("[data-save-res]");
      if (saveRes) {
        const res = AX.auth.toggleSavedResource(saveRes.getAttribute("data-save-res"), saveRes.getAttribute("data-res-title"));
        AX.ui.toast(res.saved ? "Saved to your bookmarked guides!" : "Removed from bookmarks.");
        renderView();
        return;
      }

      const readRes = e.target.closest("[data-read-res]");
      if (readRes) {
        const post = AX.data.static.blogPosts.find(function (p) { return p.id === readRes.getAttribute("data-read-res"); });
        if (!post) return;
        const body = Array.isArray(post.body) ? post.body.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") : "<p>" + esc(post.excerpt) + "</p>";
        showInfo(
          post.title,
          '<img src="../' + esc(post.image) + '" alt="" class="w-100 rounded-ax-md mb-3" style="max-height:220px;object-fit:cover;">' +
          '<div class="d-flex gap-2 mb-3"><span class="ax-badge ax-badge--emerald">' + esc(post.category) + '</span><span class="ax-badge ax-badge--neutral">' + esc(post.readTime) + '</span></div>' +
          body
        );
      }
    });

    window.addEventListener("ax:theme-change", function () {
      if (activeModule === "profile") renderView();
    });
  });
})(window, document);
