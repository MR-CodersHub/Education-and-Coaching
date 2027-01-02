/* ============================================================================
   ANTIXOR ACADEMY — ADMIN DASHBOARD CONTROLLER
   Phase 4: Interactive Frontend Demonstration (10 Modules + LocalStorage CRUD)
   NOTE: No backend server or authentication — browser LocalStorage demo only.
   ============================================================================ */

(function (window, document) {
  "use strict";

  const AX = (window.AX = window.AX || {});
  const esc = AX.escapeHtml;

  let activeModule = "overview";
  let searchQuery = "";
  let filterValue = "All";
  let editingId = null;
  let pendingDelete = null;
  const chartInstances = {};

  /* --------------------------------------------------------------------------
     Data-Driven Schema Definitions for All 8 CRUD Modules + Overview + Content
     -------------------------------------------------------------------------- */
  const NAV_ITEMS = [
    { group: "Analytics", items: [
      { id: "overview", label: "Overview & Analytics", icon: "bi-grid-1x2" }
    ]},
    { group: "Academics", items: [
      { id: "courses",    label: "Courses",     icon: "bi-book",         collection: "courses" },
      { id: "programmes", label: "Programmes",  icon: "bi-mortarboard",  collection: "programmes" },
      { id: "faculty",    label: "Faculty",     icon: "bi-person-badge", collection: "faculty" }
    ]},
    { group: "Admissions & Leads", items: [
      { id: "admissions", label: "Admissions",  icon: "bi-file-earmark-check", collection: "admissions" },
      { id: "enquiries",  label: "Enquiries",   icon: "bi-envelope",           collection: "enquiries" }
    ]},
    { group: "Campus & Brand", items: [
      { id: "events",       label: "Events",       icon: "bi-calendar-event", collection: "events" },
      { id: "testimonials", label: "Testimonials", icon: "bi-chat-quote",     collection: "testimonials" },
      { id: "achievements", label: "Achievements", icon: "bi-trophy",         collection: "achievements" },
      { id: "content",      label: "Website Content", icon: "bi-sliders" }
    ]}
  ];

  const MODULES = {
    courses: {
      title: "Courses Management",
      singular: "Course",
      collection: "courses",
      filterField: "category",
      filterOptions: ["All", "Undergraduate", "Postgraduate", "Diploma & Certificate", "Online Learning"],
      columns: ["Course", "Category", "Duration", "Fee", "Seats", "Status"],
      fields: [
        { name: "title",    label: "Course Title", type: "text", required: true, placeholder: "e.g. Cybersecurity Essentials" },
        { name: "category",    label: "Category",       type: "select", required: true, options: ["Undergraduate", "Postgraduate", "Diploma & Certificate", "Online Learning"] },
        { name: "difficulty",  label: "Skill Level",    type: "select", required: true, options: ["Beginner", "Intermediate", "Advanced"] },
        { name: "level",       label: "Level Label",    type: "text", placeholder: "e.g. Certificate · 6 Months" },
        { name: "eligibility", label: "Eligibility",    type: "text", placeholder: "e.g. 10+2 or bachelor's degree" },
        { name: "duration", label: "Duration",     type: "text", required: true, placeholder: "e.g. 6 Months" },
        { name: "fee",      label: "Fee",          type: "text", required: true, placeholder: "e.g. $950" },
        { name: "seats",    label: "Seats",        type: "number", required: true, min: 1 },
        { name: "status",   label: "Status",       type: "select", required: true, options: ["Open", "Waitlist", "Closed"] },
        { name: "summary",  label: "Summary",      type: "textarea", required: true, placeholder: "Short course description..." }
      ],
      defaults: { icon: "bi-book", image: "assets/img/course-dev-desk.jpg", featured: false, difficulty: "Beginner" }
    },

    programmes: {
      title: "Programmes Management",
      singular: "Programme",
      collection: "programmes",
      filterField: "level",
      filterOptions: ["All", "Undergraduate", "Postgraduate"],
      columns: ["Programme", "Department", "Level", "Duration", "Intake", "Fee", "Status"],
      fields: [
        { name: "name",       label: "Programme Name", type: "text", required: true, placeholder: "e.g. M.Sc. Cloud Systems" },
        { name: "department", label: "Department",     type: "text", required: true, placeholder: "e.g. Computing & AI" },
        { name: "level",      label: "Level",          type: "select", required: true, options: ["Undergraduate", "Postgraduate"] },
        { name: "duration",   label: "Duration",       type: "text", required: true, placeholder: "e.g. 2 Years" },
        { name: "semesters",  label: "Semesters",      type: "number", required: true, min: 1 },
        { name: "intake",      label: "Next Intake",  type: "text", required: true, placeholder: "e.g. September 2026" },
        { name: "schedule",    label: "Schedule",     type: "text", placeholder: "e.g. Mon – Fri · 9:00 AM – 3:00 PM" },
        { name: "eligibility", label: "Eligibility",  type: "text", placeholder: "e.g. 10+2 with Math (60%+)" },
        { name: "fee",         label: "Tuition Fee",  type: "text", required: true, placeholder: "e.g. $3,200 / yr" },
        { name: "status",     label: "Status",         type: "select", required: true, options: ["Active", "Upcoming", "Archived"] }
      ],
      defaults: {}
    },

    admissions: {
      title: "Admissions Management",
      singular: "Application",
      collection: "admissions",
      filterField: "status",
      filterOptions: ["All", "Pending", "Under Review", "Approved", "Waitlisted", "Rejected"],
      inlineStatusOptions: ["Pending", "Under Review", "Approved", "Waitlisted", "Rejected"],
      columns: ["Applicant", "Programme", "Intake", "Submitted", "Status"],
      fields: [
        { name: "applicant",     label: "Applicant Name", type: "text", required: true },
        { name: "parentName",    label: "Parent / Guardian", type: "text", placeholder: "Optional parent/guardian name" },
        { name: "email",         label: "Email",          type: "email", required: true },
        { name: "phone",         label: "Student Phone",  type: "text", required: true },
        { name: "parentPhone",   label: "Parent Phone",   type: "text", placeholder: "Optional parent phone" },
        { name: "qualification", label: "Qualification",  type: "text", placeholder: "e.g. Grade 12 / B.Sc." },
        { name: "programme", label: "Programme",      type: "text", required: true },
        { name: "intake",    label: "Intake",         type: "text", required: true, placeholder: "August 2026" },
        { name: "submitted", label: "Submitted Date", type: "date", required: true },
        { name: "status",    label: "Status",         type: "select", required: true, options: ["Pending", "Under Review", "Approved", "Waitlisted", "Rejected"] }
      ],
      defaults: { submitted: function () { return new Date().toISOString().slice(0, 10); } }
    },

    enquiries: {
      title: "Enquiries Management",
      singular: "Enquiry",
      collection: "enquiries",
      filterField: "status",
      filterOptions: ["All", "New", "Responded", "Scheduled", "Closed"],
      inlineStatusOptions: ["New", "Responded", "Scheduled", "Closed"],
      columns: ["Sender", "Subject", "Date", "Status"],
      fields: [
        { name: "name",    label: "Sender Name", type: "text", required: true },
        { name: "email",   label: "Email",       type: "email", required: true },
        { name: "subject", label: "Subject",     type: "text", required: true },
        { name: "date",    label: "Date",        type: "date", required: true },
        { name: "status",  label: "Status",      type: "select", required: true, options: ["New", "Responded", "Scheduled", "Closed"] },
        { name: "message", label: "Message",     type: "textarea", required: true }
      ],
      defaults: { date: function () { return new Date().toISOString().slice(0, 10); } }
    },

    faculty: {
      title: "Faculty Management",
      singular: "Faculty Member",
      collection: "faculty",
      filterField: "department",
      filterOptions: ["All", "Computing & AI", "Business School", "Engineering", "Coaching", "Arts & Design", "Life Sciences"],
      columns: ["Faculty Member", "Department", "Qualification", "Experience"],
      fields: [
        { name: "name",          label: "Full Name",     type: "text", required: true },
        { name: "role",          label: "Role / Title",  type: "text", required: true },
        { name: "department",    label: "Department",    type: "select", required: true, options: ["Computing & AI", "Business School", "Engineering", "Coaching", "Arts & Design", "Life Sciences"] },
        { name: "qualification", label: "Qualification", type: "text", required: true, placeholder: "e.g. Ph.D., Data Science" },
        { name: "experience",    label: "Experience",    type: "text", required: true, placeholder: "e.g. 12 Years" },
        { name: "bio",           label: "Short Bio",     type: "textarea", required: true }
      ],
      defaults: { image: "assets/img/avatar-2.jpg" }
    },

    events: {
      title: "Events & Announcements Management",
      singular: "Event",
      collection: "events",
      filterField: "category",
      filterOptions: ["All", "Career", "Workshop", "Coaching", "Community", "Admissions"],
      columns: ["Event", "Date", "Venue", "Category", "Status"],
      fields: [
        { name: "title",    label: "Event Title", type: "text", required: true },
        { name: "date",     label: "Date",        type: "date", required: true },
        { name: "time",     label: "Time Window", type: "text", required: true, placeholder: "10:00 AM – 2:00 PM" },
        { name: "venue",    label: "Venue",       type: "text", required: true },
        { name: "category", label: "Category",    type: "select", required: true, options: ["Career", "Workshop", "Coaching", "Community", "Admissions"] },
        { name: "status",   label: "Status",      type: "select", required: true, options: ["Upcoming", "Open", "Completed"] },
        { name: "summary",  label: "Summary",     type: "textarea", required: true }
      ],
      defaults: { image: "assets/img/event-seminar.jpg" }
    },

    testimonials: {
      title: "Testimonials Management",
      singular: "Testimonial",
      collection: "testimonials",
      filterField: "category",
      filterOptions: ["All", "Students", "Alumni", "Coaching", "Parents"],
      columns: ["Reviewer", "Category", "Rating", "Quote"],
      fields: [
        { name: "name",     label: "Reviewer Name", type: "text", required: true },
        { name: "role",     label: "Role / Cohort", type: "text", required: true, placeholder: "e.g. BBA · Class of 2026" },
        { name: "category", label: "Category",      type: "select", required: true, options: ["Students", "Alumni", "Coaching", "Parents"] },
        { name: "rating",   label: "Rating (1–5)",  type: "select", required: true, options: ["5", "4", "3", "2", "1"] },
        { name: "quote",    label: "Quote",         type: "textarea", required: true }
      ],
      defaults: { avatar: "assets/img/tst-avatar-1.jpg", featured: true }
    },

    achievements: {
      title: "Achievements Management",
      singular: "Achievement",
      collection: "achievements",
      filterField: "category",
      filterOptions: ["All", "Ranks", "Awards", "Scholarships", "Placements"],
      columns: ["Achievement", "Student", "Category", "Year", "Highlight"],
      fields: [
        { name: "title",     label: "Achievement Title", type: "text", required: true },
        { name: "student",   label: "Student Name",      type: "text", required: true },
        { name: "category",  label: "Category",          type: "select", required: true, options: ["Ranks", "Awards", "Scholarships", "Placements"] },
        { name: "year",      label: "Year",              type: "text", required: true, placeholder: "2026" },
        { name: "highlight", label: "Highlight Badge",   type: "text", required: true, placeholder: "e.g. AIR 12 or Gold Honor" }
      ],
      defaults: {}
    }
  };

  function statusClass(status) {
    const s = String(status || "").toLowerCase();
    if (["open", "active", "approved", "upcoming", "closed", "responded", "completed"].indexOf(s) !== -1) return "status-pill--ok";
    if (["waitlist", "waitlisted", "pending", "under review", "scheduled"].indexOf(s) !== -1) return "status-pill--warn";
    if (["new"].indexOf(s) !== -1) return "status-pill--info";
    if (["rejected"].indexOf(s) !== -1) return "status-pill--bad";
    return "status-pill--ok";
  }

  function renderBadge(text) {
    return '<span class="status-pill ' + statusClass(text) + '">' + esc(text) + '</span>';
  }

  function assetUrl(relPath) {
    if (!relPath || /^(https?:|\/)/.test(relPath)) return relPath;
    return "../" + relPath;
  }

  /* --------------------------------------------------------------------------
     Sidebar & Navigation
     -------------------------------------------------------------------------- */
  function buildSidebarMarkup() {
    return NAV_ITEMS.map(function (group) {
      const buttons = group.items.map(function (item) {
        const count = item.collection ? AX.storage.getAll(item.collection).length : null;
        const countBadge = count !== null ? '<span class="admin-nav-count">' + count + '</span>' : "";
        return (
          '<button type="button" class="admin-nav-btn' + (activeModule === item.id ? " is-active" : "") + '" data-nav-module="' + esc(item.id) + '">' +
            '<span class="admin-nav-btn__left"><i class="bi ' + esc(item.icon) + '"></i><span>' + esc(item.label) + '</span></span>' +
            countBadge +
          '</button>'
        );
      }).join("");
      return '<div class="admin-sidebar__label">' + esc(group.group) + '</div>' + buttons;
    }).join("");
  }

  function renderSidebars() {
    const html = buildSidebarMarkup();
    const desk = document.getElementById("adminDesktopNav");
    const mob = document.getElementById("adminMobileNav");
    if (desk) desk.innerHTML = html;
    if (mob) mob.innerHTML = html;
  }

  function switchModule(modId) {
    activeModule = modId;
    searchQuery = "";
    filterValue = "All";
    renderSidebars();
    const titleEl = document.getElementById("adminTopbarTitle");
    if (titleEl) {
      if (modId === "overview") titleEl.textContent = "Overview & Analytics";
      else if (modId === "content") titleEl.textContent = "Website Content Management";
      else titleEl.textContent = MODULES[modId].title;
    }
    const drawer = document.getElementById("adminDrawer");
    if (drawer && window.bootstrap) {
      const inst = window.bootstrap.Offcanvas.getInstance(drawer);
      if (inst) inst.hide();
    }
    renderActiveView();
  }

  /* --------------------------------------------------------------------------
     Destroy Existing Charts Before Re-render
     -------------------------------------------------------------------------- */
  function destroyCharts() {
    Object.keys(chartInstances).forEach(function (k) {
      if (chartInstances[k] && chartInstances[k].destroy) {
        chartInstances[k].destroy();
      }
      delete chartInstances[k];
    });
  }

  /* --------------------------------------------------------------------------
     MODULE 1: OVERVIEW & ANALYTICS (Chart.js)
     -------------------------------------------------------------------------- */
  function renderOverview(host) {
    destroyCharts();
    const courses = AX.storage.getAll("courses");
    const programmes = AX.storage.getAll("programmes");
    const admissions = AX.storage.getAll("admissions");
    const enquiries = AX.storage.getAll("enquiries");
    const faculty = AX.storage.getAll("faculty");
    const events = AX.storage.getAll("events");
    const testimonials = AX.storage.getAll("testimonials");
    const achievements = AX.storage.getAll("achievements");

    const openEnq = enquiries.filter(function (e) { return e.status === "New"; }).length;
    const pendingAdm = admissions.filter(function (a) { return a.status === "Pending" || a.status === "Under Review"; }).length;

    const kpis = [
      { label: "Total Courses", value: courses.length, sub: "Active catalog tracks", icon: "bi-book", mod: "courses" },
      { label: "Admissions", value: admissions.length, sub: pendingAdm + " pending review", icon: "bi-file-earmark-check", mod: "admissions" },
      { label: "Enquiries", value: enquiries.length, sub: openEnq + " new unread", icon: "bi-envelope", mod: "enquiries" },
      { label: "Faculty & Events", value: faculty.length + events.length, sub: faculty.length + " faculty · " + events.length + " events", icon: "bi-people", mod: "faculty" }
    ];

    const recentAdmRows = admissions.slice(0, 4).map(function (a) {
      return (
        '<tr>' +
          '<td><strong class="text-ink d-block">' + esc(a.applicant) + '</strong><small class="text-muted-ax">' + esc(a.email) + '</small></td>' +
          '<td>' + esc(a.programme) + '</td>' +
          '<td>' + renderBadge(a.status) + '</td>' +
        '</tr>'
      );
    }).join("") || '<tr><td colspan="3" class="text-center text-muted-ax py-3">No applications yet.</td></tr>';

    const recentEnqRows = enquiries.slice(0, 4).map(function (e) {
      return (
        '<tr>' +
          '<td><strong class="text-ink d-block">' + esc(e.name) + '</strong><small class="text-muted-ax">' + esc(e.date) + '</small></td>' +
          '<td>' + esc(e.subject) + '</td>' +
          '<td>' + renderBadge(e.status) + '</td>' +
        '</tr>'
      );
    }).join("") || '<tr><td colspan="3" class="text-center text-muted-ax py-3">No enquiries yet.</td></tr>';

    host.innerHTML =
      '<div class="row g-3 mb-4">' +
        kpis.map(function (k) {
          return (
            '<div class="col-sm-6 col-xl-3">' +
              '<div class="admin-kpi-card" style="cursor:pointer;" data-nav-module="' + esc(k.mod) + '">' +
                '<div>' +
                  '<div class="small text-muted-ax fw-semibold mb-1">' + esc(k.label) + '</div>' +
                  '<div class="h3 fw-bold text-ink mb-1 tabular-nums">' + k.value + '</div>' +
                  '<div class="small text-emerald fw-semibold">' + esc(k.sub) + '</div>' +
                '</div>' +
                '<div class="admin-kpi-card__icon"><i class="bi ' + esc(k.icon) + '"></i></div>' +
              '</div>' +
            '</div>'
          );
        }).join("") +
      '</div>' +

      '<div class="row g-3 mb-4">' +
        '<div class="col-lg-8">' +
          '<div class="admin-chart-card">' +
            '<div class="d-flex justify-content-between align-items-center mb-3">' +
              '<div><h2 class="h6 mb-0">Applications &amp; Enquiries Trend</h2><small class="text-muted-ax">Monthly admissions &amp; enquiry volume</small></div>' +
              '<span class="ax-badge ax-badge--emerald">2026</span>' +
            '</div>' +
            '<div class="admin-chart-wrap"><canvas id="chartTrend"></canvas></div>' +
          '</div>' +
        '</div>' +
        '<div class="col-lg-4">' +
          '<div class="admin-chart-card">' +
            '<div class="mb-3"><h2 class="h6 mb-0">Courses by Category</h2><small class="text-muted-ax">Live catalog distribution</small></div>' +
            '<div class="admin-chart-wrap"><canvas id="chartCategories"></canvas></div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="row g-3 mb-4">' +
        '<div class="col-lg-5">' +
          '<div class="admin-chart-card">' +
            '<div class="mb-3"><h2 class="h6 mb-0">Admissions Pipeline</h2><small class="text-muted-ax">Current status breakdown</small></div>' +
            '<div class="admin-chart-wrap"><canvas id="chartStatus"></canvas></div>' +
          '</div>' +
        '</div>' +
        '<div class="col-lg-7">' +
          '<div class="admin-panel h-100">' +
            '<div class="admin-panel__header">' +
              '<h2 class="h6 mb-0">Quick Module Snapshot</h2>' +
              '<button type="button" class="btn-ax btn-emerald btn-ax-sm" data-nav-module="content"><i class="bi bi-sliders"></i><span>Edit Site Content</span></button>' +
            '</div>' +
            '<div class="p-3">' +
              '<div class="row g-2 small">' +
                '<div class="col-6 col-md-4"><div class="p-3 rounded bg-surface-50 border border-ax"><span class="text-muted-ax d-block">Degree Programmes</span><strong class="h5 text-ink mb-0">' + programmes.length + '</strong></div></div>' +
                '<div class="col-6 col-md-4"><div class="p-3 rounded bg-surface-50 border border-ax"><span class="text-muted-ax d-block">Faculty Members</span><strong class="h5 text-ink mb-0">' + faculty.length + '</strong></div></div>' +
                '<div class="col-6 col-md-4"><div class="p-3 rounded bg-surface-50 border border-ax"><span class="text-muted-ax d-block">Upcoming Events</span><strong class="h5 text-ink mb-0">' + events.length + '</strong></div></div>' +
                '<div class="col-6 col-md-4"><div class="p-3 rounded bg-surface-50 border border-ax"><span class="text-muted-ax d-block">Testimonials</span><strong class="h5 text-ink mb-0">' + testimonials.length + '</strong></div></div>' +
                '<div class="col-6 col-md-4"><div class="p-3 rounded bg-surface-50 border border-ax"><span class="text-muted-ax d-block">Achievements</span><strong class="h5 text-ink mb-0">' + achievements.length + '</strong></div></div>' +
                '<div class="col-6 col-md-4"><div class="p-3 rounded bg-mint-50 border border-ax"><span class="text-emerald d-block fw-semibold">System Status</span><strong class="h6 text-forest mb-0">Active &amp; Synced</strong></div></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="row g-3">' +
        '<div class="col-lg-6">' +
          '<div class="admin-panel">' +
            '<div class="admin-panel__header"><h2 class="h6 mb-0">Recent Admissions</h2><button type="button" class="btn btn-link p-0 link-arrow small" data-nav-module="admissions"><span>Manage</span><i class="bi bi-arrow-right"></i></button></div>' +
            '<div class="table-responsive"><table class="table admin-table mb-0"><thead><tr><th>Applicant</th><th>Programme</th><th>Status</th></tr></thead><tbody>' + recentAdmRows + '</tbody></table></div>' +
          '</div>' +
        '</div>' +
        '<div class="col-lg-6">' +
          '<div class="admin-panel">' +
            '<div class="admin-panel__header"><h2 class="h6 mb-0">Recent Enquiries</h2><button type="button" class="btn btn-link p-0 link-arrow small" data-nav-module="enquiries"><span>Manage</span><i class="bi bi-arrow-right"></i></button></div>' +
            '<div class="table-responsive"><table class="table admin-table mb-0"><thead><tr><th>Sender</th><th>Subject</th><th>Status</th></tr></thead><tbody>' + recentEnqRows + '</tbody></table></div>' +
          '</div>' +
        '</div>' +
      '</div>';

    if (typeof window.Chart === "undefined") return;

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const chartInk = isDark ? "#c4e3d6" : "#445a52";
    const chartGrid = isDark ? "rgba(148, 219, 190, 0.14)" : "#eef2f0";
    const palette = isDark
      ? ["#1aa375", "#34d399", "#15805d", "#6ee7b7", "#22bd81"]
      : ["#0f6a4f", "#16a36d", "#1e6e58", "#56dba6", "#22bd81"];

    /* Trend Chart */
    chartInstances.trend = new window.Chart(document.getElementById("chartTrend"), {
      type: "bar",
      data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [
          { label: "Applications", data: [24, 32, 41, 38, 52, Math.max(58, admissions.length * 10)], backgroundColor: isDark ? "#19946b" : "#0f6a4f", borderRadius: 6 },
          { label: "Enquiries",    data: [42, 49, 55, 47, 68, Math.max(72, enquiries.length * 12)],  backgroundColor: isDark ? "#6ee7b7" : "#56dba6", borderRadius: 6 }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: "bottom", labels: { boxWidth: 12, usePointStyle: true, color: chartInk } } },
        scales: { y: { beginAtZero: true, ticks: { color: chartInk }, grid: { color: chartGrid } }, x: { ticks: { color: chartInk }, grid: { display: false } } }
      }
    });

    /* Categories Doughnut */
    const catCounts = {};
    courses.forEach(function (c) { catCounts[c.category] = (catCounts[c.category] || 0) + 1; });
    chartInstances.cats = new window.Chart(document.getElementById("chartCategories"), {
      type: "doughnut",
      data: {
        labels: Object.keys(catCounts),
        datasets: [{ data: Object.values(catCounts), backgroundColor: palette, borderWidth: 2, borderColor: isDark ? "#0b2820" : "#ffffff" }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "64%",
        plugins: { legend: { position: "bottom", labels: { boxWidth: 10, font: { size: 11 }, color: chartInk } } }
      }
    });

    /* Status Breakdown */
    const statusLabels = ["Pending", "Under Review", "Approved", "Waitlisted", "Rejected"];
    const statusCounts = statusLabels.map(function (st) {
      return admissions.filter(function (a) { return a.status === st; }).length;
    });
    chartInstances.status = new window.Chart(document.getElementById("chartStatus"), {
      type: "bar",
      data: {
        labels: statusLabels,
        datasets: [{ label: "Applicants", data: statusCounts, backgroundColor: isDark ? ["#6ee7b7", "#34d399", "#19946b", "#fbbf24", "#f87171"] : ["#56dba6", "#22bd81", "#0f6a4f", "#f2b01e", "#c0392b"], borderRadius: 6 }]
      },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { x: { beginAtZero: true, ticks: { stepSize: 1, color: chartInk }, grid: { color: chartGrid } }, y: { ticks: { color: chartInk }, grid: { display: false } } }
      }
    });
  }

  /* --------------------------------------------------------------------------
     MODULES 2–9: GENERIC DATA-DRIVEN CRUD VIEWS
     -------------------------------------------------------------------------- */
  function buildRowCells(modId, item, mod) {
    if (modId === "courses") {
      return (
        '<td><div class="d-flex align-items-center gap-2"><img src="' + esc(assetUrl(item.image || "assets/img/course-dev-desk.jpg")) + '" class="admin-thumb" alt=""><div><strong class="text-ink d-block">' + esc(item.title) + '</strong><small class="text-muted-ax">' + esc(item.level || "") + '</small></div></div></td>' +
        '<td>' + esc(item.category) + '</td>' +
        '<td>' + esc(item.duration) + '</td>' +
        '<td class="fw-semibold text-emerald">' + esc(item.fee) + '</td>' +
        '<td class="tabular-nums">' + esc(item.seats) + '</td>' +
        '<td>' + renderBadge(item.status) + '</td>'
      );
    }
    if (modId === "programmes") {
      return (
        '<td><strong class="text-ink">' + esc(item.name) + '</strong></td>' +
        '<td>' + esc(item.department) + '</td>' +
        '<td>' + esc(item.level) + '</td>' +
        '<td>' + esc(item.duration) + ' (' + esc(item.semesters) + ' sem)</td>' +
        '<td>' + esc(item.intake) + '</td>' +
        '<td class="fw-semibold text-emerald">' + esc(item.fee) + '</td>' +
        '<td>' + renderBadge(item.status) + '</td>'
      );
    }
    if (modId === "admissions") {
      return (
        '<td><strong class="text-ink d-block">' + esc(item.applicant) + '</strong><small class="text-muted-ax">' + esc(item.email) + ' · <code>' + esc(item.id) + '</code></small></td>' +
        '<td>' + esc(item.programme) + '</td>' +
        '<td>' + esc(item.intake) + '</td>' +
        '<td class="text-muted-ax">' + esc(item.submitted) + '</td>' +
        '<td><select class="form-select form-select-sm admin-inline-select" data-inline-status="' + esc(item.id) + '">' +
          mod.inlineStatusOptions.map(function (o) { return '<option value="' + esc(o) + '"' + (item.status === o ? " selected" : "") + '>' + esc(o) + '</option>'; }).join("") +
        '</select></td>'
      );
    }
    if (modId === "enquiries") {
      return (
        '<td><strong class="text-ink d-block">' + esc(item.name) + '</strong><small class="text-muted-ax">' + esc(item.email) + '</small></td>' +
        '<td><strong class="text-ink d-block">' + esc(item.subject) + '</strong><small class="text-muted-ax d-inline-block text-truncate" style="max-width:260px;">' + esc(item.message) + '</small></td>' +
        '<td class="text-muted-ax">' + esc(item.date) + '</td>' +
        '<td><select class="form-select form-select-sm admin-inline-select" data-inline-status="' + esc(item.id) + '">' +
          mod.inlineStatusOptions.map(function (o) { return '<option value="' + esc(o) + '"' + (item.status === o ? " selected" : "") + '>' + esc(o) + '</option>'; }).join("") +
        '</select></td>'
      );
    }
    if (modId === "faculty") {
      return (
        '<td><div class="d-flex align-items-center gap-2"><img src="' + esc(assetUrl(item.image || "assets/img/avatar-2.jpg")) + '" class="admin-avatar" alt=""><div><strong class="text-ink d-block">' + esc(item.name) + '</strong><small class="text-muted-ax">' + esc(item.role) + '</small></div></div></td>' +
        '<td>' + esc(item.department) + '</td>' +
        '<td>' + esc(item.qualification) + '</td>' +
        '<td>' + esc(item.experience) + '</td>'
      );
    }
    if (modId === "events") {
      return (
        '<td><div class="d-flex align-items-center gap-2"><img src="' + esc(assetUrl(item.image || "assets/img/event-seminar.jpg")) + '" class="admin-thumb" alt=""><div><strong class="text-ink d-block">' + esc(item.title) + '</strong><small class="text-muted-ax">' + esc(item.time) + '</small></div></div></td>' +
        '<td class="tabular-nums">' + esc(item.date) + '</td>' +
        '<td>' + esc(item.venue) + '</td>' +
        '<td>' + esc(item.category) + '</td>' +
        '<td>' + renderBadge(item.status) + '</td>'
      );
    }
    if (modId === "testimonials") {
      return (
        '<td><div class="d-flex align-items-center gap-2"><img src="' + esc(assetUrl(item.avatar || "assets/img/tst-avatar-1.jpg")) + '" class="admin-avatar" alt=""><div><strong class="text-ink d-block">' + esc(item.name) + '</strong><small class="text-muted-ax">' + esc(item.role) + '</small></div></div></td>' +
        '<td>' + esc(item.category) + '</td>' +
        '<td class="text-warning fw-bold">' + esc(item.rating) + ' / 5 <i class="bi bi-star-fill"></i></td>' +
        '<td><span class="small text-muted-ax d-inline-block text-truncate" style="max-width:280px;">' + esc(item.quote) + '</span></td>'
      );
    }
    if (modId === "achievements") {
      return (
        '<td><strong class="text-ink">' + esc(item.title) + '</strong></td>' +
        '<td>' + esc(item.student) + '</td>' +
        '<td>' + esc(item.category) + '</td>' +
        '<td class="tabular-nums">' + esc(item.year) + '</td>' +
        '<td><span class="ax-badge ax-badge--emerald">' + esc(item.highlight) + '</span></td>'
      );
    }
    return "";
  }

  function renderCrudView(host, modId) {
    destroyCharts();
    const mod = MODULES[modId];
    const all = AX.storage.getAll(mod.collection);
    const q = searchQuery.trim().toLowerCase();

    const filtered = all.filter(function (item) {
      const fOk = filterValue === "All" || String(item[mod.filterField]) === filterValue;
      const hay = JSON.stringify(item).toLowerCase();
      const qOk = !q || hay.indexOf(q) !== -1;
      return fOk && qOk;
    });

    const rowsHtml = filtered.map(function (item) {
      return (
        '<tr>' +
          buildRowCells(modId, item, mod) +
          '<td class="text-end text-nowrap">' +
            '<button type="button" class="admin-action-btn me-1" data-edit-id="' + esc(item.id) + '" title="Edit"><i class="bi bi-pencil"></i></button>' +
            '<button type="button" class="admin-action-btn admin-action-btn--danger" data-delete-id="' + esc(item.id) + '" title="Delete"><i class="bi bi-trash"></i></button>' +
          '</td>' +
        '</tr>'
      );
    }).join("") || '<tr><td colspan="' + (mod.columns.length + 1) + '" class="text-center py-5 text-muted-ax">No matching records found. Try clearing filters or add a new ' + esc(mod.singular.toLowerCase()) + '.</td></tr>';

    host.innerHTML =
      '<div class="admin-panel fade-in-panel">' +
        '<div class="admin-panel__header">' +
          '<div class="d-flex flex-wrap align-items-center gap-2 flex-grow-1">' +
            '<div class="search-field" style="min-width:210px;max-width:300px;flex:1;">' +
              '<i class="bi bi-search search-field__icon"></i>' +
              '<input type="search" id="adminTableSearch" class="form-control form-control-sm" placeholder="Search ' + esc(mod.collection) + '..." value="' + esc(searchQuery) + '">' +
            '</div>' +
            '<select id="adminTableFilter" class="form-select form-select-sm" style="width:auto;min-width:150px;">' +
              mod.filterOptions.map(function (opt) {
                var allLabel = mod.filterField === "category" ? "All Categories" : (mod.filterField === "status" ? "All Statuses" : (mod.filterField === "level" ? "All Levels" : "All Departments"));
                return '<option value="' + esc(opt) + '"' + (filterValue === opt ? " selected" : "") + '>' + esc(opt === "All" ? allLabel : opt) + '</option>';
              }).join("") +
            '</select>' +
            '<span class="small text-muted-ax ms-1">' + filtered.length + ' of ' + all.length + ' records</span>' +
          '</div>' +
          '<div class="d-flex align-items-center gap-2">' +
            '<button type="button" class="btn-ax btn-outline-emerald btn-ax-sm" id="adminCsvBtn" title="Export filtered table to CSV">' +
              '<i class="bi bi-filetype-csv"></i><span class="d-none d-sm-inline">CSV</span>' +
            '</button>' +
            '<button type="button" class="btn-ax btn-emerald btn-ax-sm" id="adminAddBtn">' +
              '<i class="bi bi-plus-lg"></i><span>Add ' + esc(mod.singular) + '</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="table-responsive">' +
          '<table class="table admin-table mb-0">' +
            '<thead><tr>' +
              mod.columns.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join("") +
              '<th class="text-end">Actions</th>' +
            '</tr></thead>' +
            '<tbody id="adminTableBody">' + rowsHtml + '</tbody>' +
          '</table>' +
        '</div>' +
      '</div>';

    document.getElementById("adminTableSearch").addEventListener("input", function (e) {
      searchQuery = e.target.value;
      renderCrudRowsOnly(modId);
    });
    document.getElementById("adminTableFilter").addEventListener("change", function (e) {
      filterValue = e.target.value;
      renderActiveView();
    });
    document.getElementById("adminAddBtn").addEventListener("click", function () {
      openCrudModal(modId, null);
    });
    document.getElementById("adminCsvBtn").addEventListener("click", function () {
      if (!filtered.length) {
        AX.ui.toast("No rows available to export.", "warning");
        return;
      }
      const keys = Object.keys(filtered[0]).filter(function (k) { return k !== "image" && k !== "avatar"; });
      const csvRows = [keys.join(",")].concat(filtered.map(function (row) {
        return keys.map(function (k) {
          return '"' + String(row[k] == null ? "" : row[k]).replace(/"/g, '""') + '"';
        }).join(",");
      }));
      const blob = new Blob([csvRows.join("\n")], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "antixor-" + mod.collection + ".csv";
      a.click();
      URL.revokeObjectURL(url);
      AX.ui.toast("Exported " + filtered.length + " " + mod.collection + " to CSV.");
    });
  }

  function renderCrudRowsOnly(modId) {
    const body = document.getElementById("adminTableBody");
    if (!body) return;
    const mod = MODULES[modId];
    const q = searchQuery.trim().toLowerCase();
    const filtered = AX.storage.getAll(mod.collection).filter(function (item) {
      return (filterValue === "All" || String(item[mod.filterField]) === filterValue) &&
             (!q || JSON.stringify(item).toLowerCase().indexOf(q) !== -1);
    });
    body.innerHTML = filtered.map(function (item) {
      return (
        '<tr>' +
          buildRowCells(modId, item, mod) +
          '<td class="text-end text-nowrap">' +
            '<button type="button" class="admin-action-btn me-1" data-edit-id="' + esc(item.id) + '" title="Edit"><i class="bi bi-pencil"></i></button>' +
            '<button type="button" class="admin-action-btn admin-action-btn--danger" data-delete-id="' + esc(item.id) + '" title="Delete"><i class="bi bi-trash"></i></button>' +
          '</td>' +
        '</tr>'
      );
    }).join("") || '<tr><td colspan="' + (mod.columns.length + 1) + '" class="text-center py-5 text-muted-ax">No matching records found.</td></tr>';
  }

  function openCrudModal(modId, id) {
    const mod = MODULES[modId];
    const existing = id ? AX.storage.getById(mod.collection, id) : null;
    editingId = id || null;

    const modalEl = document.getElementById("adminCrudModal");
    document.getElementById("adminCrudModalTitle").textContent = (existing ? "Edit " : "Add ") + mod.singular;

    const fieldsHtml = mod.fields.map(function (f) {
      let val = existing ? (existing[f.name] != null ? existing[f.name] : "") : "";
      if (!existing && mod.defaults && mod.defaults[f.name]) {
        val = typeof mod.defaults[f.name] === "function" ? mod.defaults[f.name]() : mod.defaults[f.name];
      }
      const req = f.required ? " required" : "";
      if (f.type === "select") {
        return (
          '<div class="col-md-6">' +
            '<label class="form-label" for="fld_' + f.name + '">' + esc(f.label) + (f.required ? " *" : "") + '</label>' +
            '<select class="form-select" id="fld_' + f.name + '" name="' + f.name + '"' + req + '>' +
              f.options.map(function (o) {
                return '<option value="' + esc(o) + '"' + (String(val) === String(o) ? " selected" : "") + '>' + esc(o) + '</option>';
              }).join("") +
            '</select>' +
          '</div>'
        );
      }
      if (f.type === "textarea") {
        return (
          '<div class="col-12">' +
            '<label class="form-label" for="fld_' + f.name + '">' + esc(f.label) + (f.required ? " *" : "") + '</label>' +
            '<textarea class="form-control" id="fld_' + f.name + '" name="' + f.name + '" rows="3" placeholder="' + esc(f.placeholder || "") + '"' + req + '>' + esc(val) + '</textarea>' +
          '</div>'
        );
      }
      return (
        '<div class="col-md-6">' +
          '<label class="form-label" for="fld_' + f.name + '">' + esc(f.label) + (f.required ? " *" : "") + '</label>' +
          '<input type="' + f.type + '" class="form-control" id="fld_' + f.name + '" name="' + f.name + '" value="' + esc(val) + '" placeholder="' + esc(f.placeholder || "") + '"' + (f.min ? ' min="' + f.min + '"' : "") + req + '>' +
        '</div>'
      );
    }).join("");

    const form = document.getElementById("adminCrudForm");
    form.classList.remove("was-validated");
    document.getElementById("adminCrudFields").innerHTML = fieldsHtml;
    window.bootstrap.Modal.getOrCreateInstance(modalEl).show();
  }

  function handleCrudSave(e) {
    e.preventDefault();
    const form = e.target;
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      AX.ui.toast("Please fill all required fields.", "warning");
      return;
    }
    const mod = MODULES[activeModule];
    const record = {};
    mod.fields.forEach(function (f) {
      const el = form.elements[f.name];
      if (!el) return;
      record[f.name] = f.type === "number" ? Number(el.value) : el.value.trim();
    });

    /* Auto-derive day/month badge for Events */
    if (activeModule === "events" && record.date) {
      const d = new Date(record.date + "T00:00:00");
      if (!isNaN(d.getTime())) {
        record.day = String(d.getDate()).padStart(2, "0");
        record.month = d.toLocaleString("en-US", { month: "short" }).toUpperCase();
      }
    }

    if (editingId) {
      AX.storage.update(mod.collection, editingId, record);
      AX.ui.toast(mod.singular + " updated successfully.");
    } else {
      const resolvedDefaults = {};
      Object.keys(mod.defaults || {}).forEach(function (k) {
        resolvedDefaults[k] = typeof mod.defaults[k] === "function" ? mod.defaults[k]() : mod.defaults[k];
      });
      AX.storage.create(mod.collection, Object.assign({}, resolvedDefaults, record), mod.collection.slice(0, 3));
      AX.ui.toast(mod.singular + " created and saved.");
    }

    window.bootstrap.Modal.getOrCreateInstance(document.getElementById("adminCrudModal")).hide();
    renderSidebars();
    renderActiveView();
  }

  /* --------------------------------------------------------------------------
     MODULE 10: WEBSITE CONTENT MANAGEMENT
     -------------------------------------------------------------------------- */
  function renderContentManager(host) {
    destroyCharts();
    const c = AX.storage.read("content", AX.data.seeds.content);
    host.innerHTML =
      '<div class="row g-4">' +
        '<div class="col-lg-8">' +
          '<div class="admin-panel">' +
            '<div class="admin-panel__header">' +
              '<div><h2 class="h6 mb-0">Homepage Live Copy Editor</h2><small class="text-muted-ax">Changes publish immediately to <code>index.html</code></small></div>' +
              '<a href="../index.html" target="_blank" rel="noopener" class="btn-ax btn-outline-emerald btn-ax-sm">Preview Site <i class="bi bi-box-arrow-up-right"></i></a>' +
            '</div>' +
            '<form id="contentEditForm" class="p-4 needs-validation" novalidate>' +
              '<div class="row g-3">' +
                '<div class="col-md-6"><label class="form-label" for="cntHeroEyebrow">Hero Eyebrow</label><input class="form-control" id="cntHeroEyebrow" name="heroEyebrow" value="' + esc(c.heroEyebrow) + '" required></div>' +
                '<div class="col-md-6"><label class="form-label" for="cntHeroScript">Hero Script Note</label><input class="form-control" id="cntHeroScript" name="heroScript" value="' + esc(c.heroScript) + '" required></div>' +
                '<div class="col-md-8"><label class="form-label" for="cntHeroTitle">Hero Headline Prefix</label><input class="form-control" id="cntHeroTitle" name="heroTitlePrefix" value="' + esc(c.heroTitlePrefix) + '" required></div>' +
                '<div class="col-md-4"><label class="form-label" for="cntHeroHL">Italic Highlight Word</label><input class="form-control" id="cntHeroHL" name="heroTitleHighlight" value="' + esc(c.heroTitleHighlight) + '" required></div>' +
                '<div class="col-12"><label class="form-label" for="cntHeroSub">Hero Subtitle</label><textarea class="form-control" id="cntHeroSub" name="heroSubtitle" rows="2" required>' + esc(c.heroSubtitle) + '</textarea></div>' +
                '<div class="col-md-6"><label class="form-label" for="cntBannerH">Path Banner Heading</label><input class="form-control" id="cntBannerH" name="bannerHeading" value="' + esc(c.bannerHeading) + '" required></div>' +
                '<div class="col-md-6"><label class="form-label" for="cntAboutH">About Split Heading</label><input class="form-control" id="cntAboutH" name="aboutHeading" value="' + esc(c.aboutHeading) + '" required></div>' +
                '<div class="col-12"><label class="form-label" for="cntBannerB">Path Banner Copy</label><textarea class="form-control" id="cntBannerB" name="bannerBody" rows="2" required>' + esc(c.bannerBody) + '</textarea></div>' +
                '<div class="col-12"><label class="form-label" for="cntAboutB">About Split Body</label><textarea class="form-control" id="cntAboutB" name="aboutBody" rows="3" required>' + esc(c.aboutBody) + '</textarea></div>' +
                '<div class="col-md-6"><label class="form-label" for="cntSpiritH">Bottom Lawn Banner Title</label><input class="form-control" id="cntSpiritH" name="spiritHeading" value="' + esc(c.spiritHeading) + '" required></div>' +
                '<div class="col-md-6"><label class="form-label" for="cntSpiritS">Bottom Lawn Banner Subtitle</label><input class="form-control" id="cntSpiritS" name="spiritSubtitle" value="' + esc(c.spiritSubtitle) + '" required></div>' +
                '<div class="col-12 pt-2 d-flex flex-wrap gap-2">' +
                  '<button type="submit" class="btn-ax btn-emerald"><i class="bi bi-check2-circle"></i><span>Save Content Changes</span></button>' +
                  '<button type="button" class="btn-ax btn-outline-emerald" id="exportJsonBtn"><i class="bi bi-download"></i><span>Export Backup JSON</span></button>' +
                '</div>' +
              '</div>' +
            '</form>' +
          '</div>' +
        '</div>' +
        '<div class="col-lg-4">' +
          '<div class="ax-panel bg-forest-900 text-white border-0 mb-3">' +
            '<span class="eyebrow eyebrow--inverse">Data Management</span>' +
            '<h3 class="h5 text-white mb-2">Backup &amp; Restore Control</h3>' +
            '<p class="small text-white-50 mb-3">Export a JSON snapshot of all 10 dashboard modules or restore default seed records whenever needed.</p>' +
            '<button type="button" class="btn-ax btn-mint w-100" id="contentResetBtn"><i class="bi bi-arrow-counterclockwise"></i><span>Reset All Data</span></button>' +
          '</div>' +
          '<div class="ax-panel">' +
            '<h3 class="h6 mb-2">Project Credits</h3>' +
            '<p class="small text-muted-ax mb-1"><strong>Developer:</strong> RAJA D</p>' +
            '<p class="small text-muted-ax mb-1"><strong>Company:</strong> MR CODERS HUB</p>' +
            '<p class="small text-muted-ax mb-0"><strong>Public Pages:</strong> 14 Pages (exact scope)</p>' +
          '</div>' +
        '</div>' +
      '</div>';

    AX.ui.bindValidation(document.getElementById("contentEditForm"), function (form) {
      const updated = Object.assign({}, c);
      Array.from(form.elements).forEach(function (el) {
        if (el.name) updated[el.name] = el.value.trim();
      });
      AX.storage.write("content", updated);
      AX.ui.toast("Homepage content updated! Open index.html to see live changes.");
    });

    document.getElementById("exportJsonBtn").addEventListener("click", function () {
      const snapshot = {};
      Object.keys(AX.config.storageKeys).forEach(function (k) {
        if (k !== "version") snapshot[k] = AX.storage.read(k, null);
      });
      const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "antixor-academy-backup.json";
      a.click();
      URL.revokeObjectURL(url);
      AX.ui.toast("Exported backup snapshot JSON.");
    });

    document.getElementById("contentResetBtn").addEventListener("click", openResetConfirm);
  }

  function openResetConfirm() {
    pendingDelete = { type: "reset" };
    document.getElementById("adminConfirmTitle").textContent = "Reset All Data?";
    document.getElementById("adminConfirmText").textContent = "This restores all 10 Admin modules and website copy back to the default dataset.";
    document.getElementById("adminConfirmBtn").textContent = "Reset Everything";
    window.bootstrap.Modal.getOrCreateInstance(document.getElementById("adminConfirmModal")).show();
  }

  function renderActiveView() {
    const host = document.getElementById("adminViewHost");
    if (!host) return;
    if (activeModule === "overview") renderOverview(host);
    else if (activeModule === "content") renderContentManager(host);
    else renderCrudView(host, activeModule);
  }

  /* --------------------------------------------------------------------------
     Global Delegated Event Wiring
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    if (AX.auth && typeof AX.auth.setDemoRole === "function") {
      AX.auth.setDemoRole("admin");
    }
    renderSidebars();
    renderActiveView();

    document.addEventListener("click", function (e) {
      const switchBtn = e.target.closest("[data-switch-role]");
      if (switchBtn) {
        if (AX.auth && typeof AX.auth.setDemoRole === "function") {
          AX.auth.setDemoRole(switchBtn.getAttribute("data-switch-role"));
        }
        return;
      }
      const navBtn = e.target.closest("[data-nav-module]");
      if (navBtn) {
        switchModule(navBtn.getAttribute("data-nav-module"));
        return;
      }
      const editBtn = e.target.closest("[data-edit-id]");
      if (editBtn) {
        openCrudModal(activeModule, editBtn.getAttribute("data-edit-id"));
        return;
      }
      const delBtn = e.target.closest("[data-delete-id]");
      if (delBtn) {
        const id = delBtn.getAttribute("data-delete-id");
        const mod = MODULES[activeModule];
        pendingDelete = { type: "item", collection: mod.collection, id: id, singular: mod.singular };
        document.getElementById("adminConfirmTitle").textContent = "Delete " + mod.singular + "?";
        document.getElementById("adminConfirmText").textContent = "This removes the selected record permanently. You can restore default records anytime via Reset Data.";
        document.getElementById("adminConfirmBtn").textContent = "Delete Record";
        window.bootstrap.Modal.getOrCreateInstance(document.getElementById("adminConfirmModal")).show();
      }
    });

    document.addEventListener("change", function (e) {
      const sel = e.target.closest("[data-inline-status]");
      if (!sel) return;
      const mod = MODULES[activeModule];
      const id = sel.getAttribute("data-inline-status");
      AX.storage.update(mod.collection, id, { status: sel.value });
      AX.ui.toast("Status updated to \"" + sel.value + "\".");
    });

    document.getElementById("adminCrudForm").addEventListener("submit", handleCrudSave);
    document.getElementById("adminTopResetBtn").addEventListener("click", openResetConfirm);
    document.getElementById("adminConfirmBtn").addEventListener("click", function () {
      if (!pendingDelete) return;
      if (pendingDelete.type === "reset") {
        AX.data.resetToDefaults();
        AX.ui.toast("Records restored to default state.");
      } else if (pendingDelete.type === "item") {
        AX.storage.remove(pendingDelete.collection, pendingDelete.id);
        AX.ui.toast(pendingDelete.singular + " deleted.");
      }
      pendingDelete = null;
      window.bootstrap.Modal.getOrCreateInstance(document.getElementById("adminConfirmModal")).hide();
      renderSidebars();
      renderActiveView();
    });

    window.addEventListener("ax:theme-change", function () {
      if (activeModule === "overview") {
        renderOverview(document.getElementById("adminViewHost"));
      }
    });
  });
})(window, document);
