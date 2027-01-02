/* ============================================================================
   ANTIXOR ACADEMY — CENTRAL SITE CONFIGURATION
   Phase 1: Project Setup & Design System
   Defines brand details, exact 14 public pages, menus, footer & storage keys.
   ============================================================================ */

(function (window) {
  "use strict";

  const AX = (window.AX = window.AX || {});

  AX.config = {
    brand: {
      name: "ANTIXOR",
      subtitle: "ACADEMY",
      fullName: "Antixor Academy",
      tagline: "Knowledge · Discipline · Real-World Excellence",
      heroEyebrow: "Learn · Grow · Build Your Future",
      developer: "RAJA D",
      company: "MR CODERS HUB",
      year: 2026,
      logoLight: "assets/img/logo-shield.svg",
      logoInverse: "assets/img/logo-shield-white.svg",
      favicon: "assets/img/favicon.svg"
    },

    contact: {
      verified: false,
      phone: "+91 44 2815 4490",
      phoneRaw: "+914428154490",
      whatsapp: "914428154490",
      email: "admissions@antixoracademy.edu",
      address: "42 Greenway Boulevard, Adyar, Chennai, India",
      mapQuery: "Adyar, Chennai, India",
      hours: "Mon – Sat · 8:30 AM – 6:30 PM"
    },

    socials: [
      { label: "Facebook",  icon: "bi-facebook",  href: "#social-facebook" },
      { label: "Instagram", icon: "bi-instagram", href: "#social-instagram" },
      { label: "LinkedIn",  icon: "bi-linkedin",  href: "#social-linkedin" },
      { label: "YouTube",   icon: "bi-youtube",   href: "#social-youtube" }
    ],

    /* Exact 14 Public Pages — Do not add extra public or detail pages */
    pages: [
      { id: "home",        title: "Home",                      short: "Home",       href: "index.html",               icon: "bi-house-door",     category: "Core",      keywords: "overview campus hero programs admissions" },
      { id: "about",       title: "About Us",                  short: "About",      href: "about.html",               icon: "bi-building",       category: "Core",      keywords: "mission vision history accreditation leadership" },
      { id: "courses",     title: "Courses / Programmes",      short: "Courses",    href: "courses.html",             icon: "bi-grid",           category: "Programs",  keywords: "catalog courses diploma certificate undergraduate postgraduate online" },
      { id: "academic",    title: "Academic Programmes",       short: "Academic",   href: "academic-programmes.html", icon: "bi-mortarboard",    category: "Programs",  keywords: "degree bsc btech mba msc curriculum semesters" },
      { id: "coaching",    title: "Coaching Classes",          short: "Coaching",   href: "coaching-classes.html",    icon: "bi-bullseye",       category: "Programs",  keywords: "competitive exams mentoring test series neet jee ielts foundation" },
      { id: "faculty",     title: "Faculty / Trainers",        short: "Faculty",    href: "faculty.html",             icon: "bi-person-badge",   category: "Campus",    keywords: "professors mentors educators teachers experts" },
      { id: "admissions",  title: "Admissions / Enrolment",    short: "Admissions", href: "admissions.html",          icon: "bi-file-earmark-check", category: "Core",  keywords: "apply enroll scholarship eligibility dates application form" },
      { id: "achievements",title: "Student Achievements",      short: "Achievements",href: "achievements.html",       icon: "bi-trophy",         category: "Campus",    keywords: "ranks awards placements scholarships honors toppers" },
      { id: "campus",      title: "Campus / Facilities",       short: "Campus",     href: "campus.html",              icon: "bi-bank",           category: "Campus",    keywords: "library labs hostel sports smart classrooms gallery" },
      { id: "events",      title: "Events & Activities",       short: "Events",     href: "events.html",              icon: "bi-calendar-event", category: "Campus",    keywords: "workshops seminars career fair hackathon cultural" },
      { id: "blog",        title: "Blog / Learning Resources", short: "Resources",  href: "blog.html",                icon: "bi-journal-richtext",category: "Resources",keywords: "articles guides study tips downloads videos news" },
      { id: "testimonials",title: "Testimonials",              short: "Testimonials",href: "testimonials.html",       icon: "bi-chat-quote",     category: "Resources", keywords: "reviews student stories alumni parents feedback" },
      { id: "faqs",        title: "FAQs",                      short: "FAQs",       href: "faqs.html",                icon: "bi-question-circle",category: "Resources", keywords: "help questions fees hostel timings refund" },
      { id: "contact",     title: "Contact Us",                short: "Contact",    href: "contact.html",             icon: "bi-envelope",       category: "Core",      keywords: "enquiry map phone email directions visit" }
    ],

    adminHref: "admin/index.html",
    portalHref: "portal/index.html",
    loginHref: "portal/login.html",

    /* Compact Desktop Navigation (keeps single-line header faithful to reference) */
    navMenu: [
      { id: "home", label: "Home", href: "index.html" },
      {
        id: "programs-group",
        label: "Programs",
        match: ["courses", "academic", "coaching"],
        children: [
          { id: "courses",  label: "Courses / Programmes", href: "courses.html",             icon: "bi-grid" },
          { id: "academic", label: "Academic Programmes",  href: "academic-programmes.html", icon: "bi-mortarboard" },
          { id: "coaching", label: "Coaching Classes",     href: "coaching-classes.html",    icon: "bi-bullseye" }
        ]
      },
      { id: "admissions", label: "Admissions", href: "admissions.html" },
      {
        id: "campus-group",
        label: "Campus",
        match: ["campus", "faculty", "achievements", "events"],
        children: [
          { id: "campus",       label: "Campus / Facilities",  href: "campus.html",       icon: "bi-bank" },
          { id: "faculty",      label: "Faculty / Trainers",   href: "faculty.html",      icon: "bi-person-badge" },
          { id: "achievements", label: "Student Achievements", href: "achievements.html", icon: "bi-trophy" },
          { id: "events",       label: "Events & Activities",  href: "events.html",       icon: "bi-calendar-event" }
        ]
      },
      { id: "about", label: "About", href: "about.html" },
      {
        id: "resources-group",
        label: "Resources",
        match: ["blog", "testimonials", "faqs"],
        children: [
          { id: "blog",         label: "Blog & Learning Hub", href: "blog.html",         icon: "bi-journal-richtext" },
          { id: "testimonials", label: "Testimonials",        href: "testimonials.html", icon: "bi-chat-quote" },
          { id: "faqs",         label: "FAQs",                href: "faqs.html",         icon: "bi-question-circle" }
        ]
      },
      { id: "contact", label: "Contact", href: "contact.html" }
    ],

    /* Footer Navigation Groups (every one of the 14 public pages linked) */
    footerColumns: [
      {
        heading: "Explore",
        links: [
          { label: "Home", href: "index.html" },
          { label: "About Us", href: "about.html" },
          { label: "Courses / Programmes", href: "courses.html" },
          { label: "Academic Programmes", href: "academic-programmes.html" },
          { label: "Coaching Classes", href: "coaching-classes.html" },
          { label: "Admissions / Enrolment", href: "admissions.html" },
          { label: "Contact Us", href: "contact.html" }
        ]
      },
      {
        heading: "Campus & Resources",
        links: [
          { label: "Faculty / Trainers", href: "faculty.html" },
          { label: "Student Achievements", href: "achievements.html" },
          { label: "Campus / Facilities", href: "campus.html" },
          { label: "Events & Activities", href: "events.html" },
          { label: "Blog & Resources", href: "blog.html" },
          { label: "Testimonials", href: "testimonials.html" },
          { label: "FAQs", href: "faqs.html" }
        ]
      }
    ],

    /* LocalStorage Namespace (used in Phases 2–4) */
    storageVersion: "2.1.0",
    themeStorageKey: "antixor_edu_v1_theme",
    storageKeys: {
      version:      "antixor_edu_v1_version",
      courses:      "antixor_edu_v1_courses",
      programmes:   "antixor_edu_v1_programmes",
      admissions:   "antixor_edu_v1_admissions",
      enquiries:    "antixor_edu_v1_enquiries",
      faculty:      "antixor_edu_v1_faculty",
      events:       "antixor_edu_v1_events",
      testimonials: "antixor_edu_v1_testimonials",
      achievements: "antixor_edu_v1_achievements",
      content:      "antixor_edu_v1_content",
      users:        "antixor_edu_v1_users",
      session:      "antixor_edu_v1_session",
      role:         "antixor_edu_v1_role"
    },

    demoNotice: "Antixor Academy website and Management Console operate in a static browser environment — records and form submissions are saved locally in your browser.",

    /* Configurable Intake Calendar (used by Admissions headline, dropdown & table) */
    intakeCalendar: {
      referenceDate: null, // Optional "YYYY-MM-DD" override for testing; null uses current local date
      cohorts: [
        { id: "2026-07", label: "July 2026",      shortLabel: "Jul 2026", closesOn: "2026-07-31", tracks: ["coaching"] },
        { id: "2026-08", label: "August 2026",    shortLabel: "Aug 2026", closesOn: "2026-08-31", tracks: ["undergraduate"] },
        { id: "2026-09", label: "September 2026", shortLabel: "Sep 2026", closesOn: "2026-09-30", tracks: ["postgraduate"] },
        { id: "2027-01", label: "January 2027",   shortLabel: "Jan 2027", closesOn: "2027-01-31", tracks: ["undergraduate", "postgraduate", "coaching"] },
        { id: "2027-05", label: "May 2027",       shortLabel: "May 2027", closesOn: "2027-05-31", tracks: ["coaching"] },
        { id: "2027-07", label: "July 2027",      shortLabel: "Jul 2027", closesOn: "2027-07-31", tracks: ["coaching"] },
        { id: "2027-08", label: "August 2027",    shortLabel: "Aug 2027", closesOn: "2027-08-31", tracks: ["undergraduate"] },
        { id: "2027-09", label: "September 2027", shortLabel: "Sep 2027", closesOn: "2027-09-30", tracks: ["postgraduate"] },
        { id: "2028-01", label: "January 2028",   shortLabel: "Jan 2028", closesOn: "2028-01-31", tracks: ["undergraduate", "postgraduate", "coaching"] }
      ],
      tracks: [
        { key: "undergraduate", name: "Undergraduate Degrees",          mode: "Campus",          tuition: "$2,400 – $3,400 / yr" },
        { key: "postgraduate",  name: "Postgraduate Degrees",           mode: "Campus / Hybrid", tuition: "$3,050 – $3,900 / yr" },
        { key: "coaching",      name: "Entrance Coaching (JEE / NEET)", mode: "Campus + Live",   tuition: "$1,350 – $1,400 / yr" },
        { key: "online",        name: "Online Certs & IELTS",           mode: "Live Online",     tuition: "$420 – $890", rolling: true }
      ]
    }
  };

  /* Resolve open & archived cohorts relative to today (or an optional reference date) */
  AX.getIntakeCalendar = function (referenceDate) {
    const cal = (AX.config && AX.config.intakeCalendar) || { cohorts: [], tracks: [] };
    let todayIso = "";
    if (typeof referenceDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(referenceDate)) {
      todayIso = referenceDate;
    } else if (referenceDate instanceof Date && !isNaN(referenceDate.getTime())) {
      const y = referenceDate.getFullYear();
      const m = String(referenceDate.getMonth() + 1).padStart(2, "0");
      const d = String(referenceDate.getDate()).padStart(2, "0");
      todayIso = y + "-" + m + "-" + d;
    } else if (cal.referenceDate && /^\d{4}-\d{2}-\d{2}$/.test(cal.referenceDate)) {
      todayIso = cal.referenceDate;
    } else {
      const now = new Date();
      todayIso = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
    }

    const open = [];
    const archived = [];
    (cal.cohorts || []).forEach(function (c) {
      if (!c || !c.label || !c.closesOn) return;
      if (c.closesOn >= todayIso) {
        open.push(c);
      } else {
        archived.push(c);
      }
    });

    const primaryYear = open.length ? open[0].closesOn.slice(0, 4) : todayIso.slice(0, 4);
    const headline = open.length ? primaryYear + " Intake Open" : "Admissions Waitlist";

    const trackRows = (cal.tracks || []).map(function (t) {
      if (t.rolling) {
        return {
          name: t.name,
          nextIntake: "Rolling",
          status: "Open",
          mode: t.mode,
          tuition: t.tuition
        };
      }
      const nextCohort = open.find(function (c) {
        return Array.isArray(c.tracks) && c.tracks.indexOf(t.key) !== -1;
      }) || open[0] || null;
      return {
        name: t.name,
        nextIntake: nextCohort ? nextCohort.shortLabel : "TBA",
        status: nextCohort ? "Open" : "Closed",
        mode: t.mode,
        tuition: t.tuition
      };
    });

    return {
      todayIso: todayIso,
      headline: headline,
      defaultIntake: open.length ? open[0].label : "",
      open: open,
      archived: archived,
      trackRows: trackRows
    };
  };

  /* Build a pre-filled WhatsApp enquiry URL only when contact endpoints are verified */
  AX.whatsappUrl = function (message) {
    const contact = AX.config && AX.config.contact;
    if (!contact || !contact.verified || !contact.whatsapp) return "";
    const text = message || "Hello Antixor Academy, I would like to enquire about programmes and admissions.";
    return "https://wa.me/" + contact.whatsapp + "?text=" + encodeURIComponent(text);
  };

  /* Small XSS-safe HTML escape utility shared across modules */
  AX.escapeHtml = function (value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  };
})(window);
