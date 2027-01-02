/* ============================================================================
   ANTIXOR ACADEMY — CLIENT-SIDE AUTH & STUDENT PORTAL DATA STORE
   Manages registration, login, session, profile updates, enrolled courses,
   lesson progress, saved resources & event RSVPs in LocalStorage.
   Works consistently on both http:// and file:// origins.
   ============================================================================ */

(function (window) {
  "use strict";

  const AX = (window.AX = window.AX || {});
  const USERS_KEY = (AX.config && AX.config.storageKeys && AX.config.storageKeys.users) || "antixor_edu_v1_users";
  const SESSION_KEY = (AX.config && AX.config.storageKeys && AX.config.storageKeys.session) || "antixor_edu_v1_session";
  const ROLE_KEY = (AX.config && AX.config.storageKeys && AX.config.storageKeys.role) || "antixor_edu_v1_role";
  const SALT = "ax_edu_v1::";

  /* Compact deterministic hash so passwords are never stored in plain text
     and works identically on both http:// and file:// origins. */
  function hashPassword(password) {
    const input = SALT + String(password || "");
    let h1 = 0xdeadbeef ^ input.length;
    let h2 = 0x41c6ce57 ^ input.length;
    for (let i = 0; i < input.length; i++) {
      const ch = input.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return ("00000000" + (h2 >>> 0).toString(16)).slice(-8) +
           ("00000000" + (h1 >>> 0).toString(16)).slice(-8) +
           ("00000000" + ((h1 ^ h2) >>> 0).toString(16)).slice(-8);
  }

  function readFrom(storage, key, fallback) {
    try {
      if (!storage) return fallback;
      const raw = storage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function writeTo(storage, key, val) {
    try {
      if (!storage) return false;
      storage.setItem(key, JSON.stringify(val));
      return true;
    } catch (_) {
      return false;
    }
  }

  function readJson(key, fallback) {
    return readFrom(window.localStorage, key, fallback);
  }

  function writeJson(key, val) {
    return writeTo(window.localStorage, key, val);
  }

  function clearSession() {
    try { if (window.sessionStorage) window.sessionStorage.removeItem(SESSION_KEY); } catch (_) {}
    try { if (window.localStorage) window.localStorage.removeItem(SESSION_KEY); } catch (_) {}
  }

  function writeSession(sessionObj, remember) {
    clearSession();
    const target = remember ? window.localStorage : window.sessionStorage;
    return writeTo(target, SESSION_KEY, sessionObj);
  }

  function emitAuthChange(user) {
    try {
      window.dispatchEvent(new CustomEvent("ax:auth-change", { detail: { user: user } }));
    } catch (_) {}
  }

  function buildSeedUsers() {
    return [
      {
        id: "usr_1001",
        name: "Kavin Raj",
        email: "student@antixoracademy.edu",
        phone: "+91 98401 11220",
        qualification: "B.Sc. Computer Science · Year 2",
        role: "Student",
        bio: "Passionate about AI systems, full-stack web engineering, and collaborative capstone labs.",
        passwordHash: hashPassword("Student@2026"),
        joined: "2026-06-02",
        enrolledCourses: [
          { courseId: "crs_cs_it", progress: 62, completedLessons: 15, totalLessons: 24, enrolledOn: "2026-06-05" },
          { courseId: "crs_cloud_web", progress: 35, completedLessons: 7, totalLessons: 20, enrolledOn: "2026-06-11" }
        ],
        rsvpEvents: ["evt_01", "evt_02"],
        savedResources: ["blg_01", "blg_04"],
        activity: [
          { text: "Enrolled in Computer Science & IT", date: "2026-06-05" },
          { text: "Reserved seat for Career Fair 2026", date: "2026-06-09" },
          { text: "Completed Module 2 in Full-Stack Web Engineering", date: "2026-06-14" }
        ]
      }
    ];
  }

  function getUsers() {
    const existing = readJson(USERS_KEY, null);
    if (Array.isArray(existing) && existing.length > 0) return existing;
    const seed = buildSeedUsers();
    writeJson(USERS_KEY, seed);
    return seed;
  }

  function saveUsers(users) {
    writeJson(USERS_KEY, users);
  }

  function safePublicUser(u) {
    if (!u) return null;
    const copy = Object.assign({}, u);
    delete copy.passwordHash;
    return copy;
  }

  function getSession() {
    const sess = readFrom(window.sessionStorage, SESSION_KEY, null);
    if (sess && sess.userId) return sess;
    const pers = readFrom(window.localStorage, SESSION_KEY, null);
    if (pers && pers.userId) {
      if (pers.remember === false) {
        try { window.localStorage.removeItem(SESSION_KEY); } catch (_) {}
        return null;
      }
      return pers;
    }
    return null;
  }

  function getCurrentUser() {
    const s = getSession();
    if (!s) return null;
    const found = getUsers().find(function (u) { return u.id === s.userId; });
    return safePublicUser(found || null);
  }

  function register(payload) {
    const name = String(payload.name || "").trim();
    const email = String(payload.email || "").trim().toLowerCase();
    const phone = String(payload.phone || "").trim();
    const qualification = String(payload.qualification || "").trim() || "Prospective Learner";
    const password = String(payload.password || "");

    if (name.length < 2) return { ok: false, error: "Please enter your full name (at least 2 characters)." };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: "Please enter a valid email address." };
    if (password.length < 6) return { ok: false, error: "Password must be at least 6 characters long." };

    const users = getUsers();
    if (users.some(function (u) { return u.email.toLowerCase() === email; })) {
      return { ok: false, error: "An account with this email already exists. Please sign in instead." };
    }

    const today = new Date().toISOString().slice(0, 10);
    const newUser = {
      id: "usr_" + Date.now().toString(36),
      name: name,
      email: email,
      phone: phone,
      qualification: qualification,
      role: "Student",
      bio: "",
      passwordHash: hashPassword(password),
      joined: today,
      enrolledCourses: [],
      rsvpEvents: [],
      savedResources: [],
      activity: [{ text: "Created Antixor Academy student account", date: today }]
    };

    users.push(newUser);
    saveUsers(users);
    writeSession({ userId: newUser.id, remember: true, signedInAt: new Date().toISOString() }, true);
    const pub = safePublicUser(newUser);
    emitAuthChange(pub);
    return { ok: true, user: pub };
  }

  function login(emailRaw, passwordRaw, remember) {
    const email = String(emailRaw || "").trim().toLowerCase();
    const password = String(passwordRaw || "");
    if (!email || !password) return { ok: false, error: "Please enter both email and password." };

    const found = getUsers().find(function (u) { return u.email.toLowerCase() === email; });
    if (!found || found.passwordHash !== hashPassword(password)) {
      return { ok: false, error: "Invalid email or password. Please try again." };
    }

    writeSession({ userId: found.id, remember: !!remember, signedInAt: new Date().toISOString() }, !!remember);
    const pub = safePublicUser(found);
    emitAuthChange(pub);
    return { ok: true, user: pub };
  }

  const SOCIAL_PROFILES = {
    google: {
      name: "Google Learner",
      email: "google.learner@gmail.com",
      label: "Google",
      qualification: "Google Social Sign-In"
    },
    facebook: {
      name: "Facebook Learner",
      email: "facebook.learner@facebook.com",
      label: "Facebook",
      qualification: "Facebook Social Sign-In"
    }
  };

  function loginWithProvider(providerRaw, remember) {
    const provider = String(providerRaw || "").toLowerCase();
    const preset = SOCIAL_PROFILES[provider];
    if (!preset) return { ok: false, error: "Unsupported social sign-in provider." };

    const users = getUsers();
    let user = users.find(function (u) {
      return u.provider === provider || (u.email || "").toLowerCase() === preset.email;
    });

    const today = new Date().toISOString().slice(0, 10);
    if (!user) {
      user = {
        id: "usr_" + provider + "_" + Date.now().toString(36),
        name: preset.name,
        email: preset.email,
        phone: "",
        qualification: preset.qualification,
        role: "Student",
        bio: "",
        provider: provider,
        passwordHash: null,
        joined: today,
        enrolledCourses: [],
        rsvpEvents: [],
        savedResources: [],
        activity: [{ text: "Signed in with " + preset.label, date: today }]
      };
      users.push(user);
    } else {
      user.provider = user.provider || provider;
      pushActivity(user, "Signed in with " + preset.label);
    }

    saveUsers(users);
    const keep = remember !== false;
    writeSession({ userId: user.id, remember: keep, signedInAt: new Date().toISOString(), provider: provider }, keep);
    const pub = safePublicUser(user);
    emitAuthChange(pub);
    return { ok: true, user: pub };
  }

  function logout() {
    clearSession();
    emitAuthChange(null);
  }

  function mutateCurrent(fn) {
    const s = getSession();
    if (!s) return null;
    const users = getUsers();
    const idx = users.findIndex(function (u) { return u.id === s.userId; });
    if (idx === -1) return null;
    fn(users[idx]);
    saveUsers(users);
    const pub = safePublicUser(users[idx]);
    emitAuthChange(pub);
    return pub;
  }

  function pushActivity(u, text) {
    u.activity = u.activity || [];
    u.activity.unshift({ text: text, date: new Date().toISOString().slice(0, 10) });
    u.activity = u.activity.slice(0, 10);
  }

  function updateProfile(fields) {
    return mutateCurrent(function (u) {
      if (fields.name !== undefined) u.name = String(fields.name).trim() || u.name;
      if (fields.phone !== undefined) u.phone = String(fields.phone).trim();
      if (fields.qualification !== undefined) u.qualification = String(fields.qualification).trim();
      if (fields.bio !== undefined) u.bio = String(fields.bio).trim();
      pushActivity(u, "Updated profile details");
    });
  }

  function changePassword(currentPw, nextPw) {
    const s = getSession();
    if (!s) return { ok: false, error: "Please sign in first." };
    const users = getUsers();
    const idx = users.findIndex(function (u) { return u.id === s.userId; });
    if (idx === -1) return { ok: false, error: "Account not found." };
    if (users[idx].passwordHash !== hashPassword(currentPw)) {
      return { ok: false, error: "Current password is incorrect." };
    }
    if (String(nextPw || "").length < 6) {
      return { ok: false, error: "New password must be at least 6 characters." };
    }
    users[idx].passwordHash = hashPassword(nextPw);
    pushActivity(users[idx], "Updated account password");
    saveUsers(users);
    return { ok: true };
  }

  function resetPasswordByEmail(emailRaw, newPw) {
    const email = String(emailRaw || "").trim().toLowerCase();
    if (String(newPw || "").length < 6) {
      return { ok: false, error: "New password must be at least 6 characters." };
    }
    const users = getUsers();
    const idx = users.findIndex(function (u) { return u.email.toLowerCase() === email; });
    if (idx === -1) return { ok: false, error: "No account found for that email address." };
    users[idx].passwordHash = hashPassword(newPw);
    pushActivity(users[idx], "Reset account password");
    saveUsers(users);
    return { ok: true };
  }

  function enrollCourse(courseId, titleLabel) {
    return mutateCurrent(function (u) {
      u.enrolledCourses = u.enrolledCourses || [];
      if (u.enrolledCourses.some(function (c) { return c.courseId === courseId; })) return;
      u.enrolledCourses.push({
        courseId: courseId,
        progress: 0,
        completedLessons: 0,
        totalLessons: 20,
        enrolledOn: new Date().toISOString().slice(0, 10)
      });
      pushActivity(u, "Enrolled in " + (titleLabel || "a new course"));
    });
  }

  function advanceLesson(courseId, delta, titleLabel) {
    return mutateCurrent(function (u) {
      const item = (u.enrolledCourses || []).find(function (c) { return c.courseId === courseId; });
      if (!item) return;
      item.completedLessons = Math.max(0, Math.min(item.totalLessons, item.completedLessons + delta));
      item.progress = Math.round((item.completedLessons / item.totalLessons) * 100);
      if (delta > 0) {
        pushActivity(u, "Completed lesson " + item.completedLessons + " in " + (titleLabel || "course"));
      }
    });
  }

  function toggleEventRsvp(eventId, titleLabel) {
    let added = false;
    const user = mutateCurrent(function (u) {
      u.rsvpEvents = u.rsvpEvents || [];
      const i = u.rsvpEvents.indexOf(eventId);
      if (i === -1) {
        u.rsvpEvents.push(eventId);
        added = true;
        pushActivity(u, "Confirmed RSVP for " + (titleLabel || "event"));
      } else {
        u.rsvpEvents.splice(i, 1);
        pushActivity(u, "Cancelled RSVP for " + (titleLabel || "event"));
      }
    });
    return { user: user, added: added };
  }

  function toggleSavedResource(postId, titleLabel) {
    let saved = false;
    const user = mutateCurrent(function (u) {
      u.savedResources = u.savedResources || [];
      const i = u.savedResources.indexOf(postId);
      if (i === -1) {
        u.savedResources.push(postId);
        saved = true;
        pushActivity(u, "Bookmarked guide: " + (titleLabel || "resource"));
      } else {
        u.savedResources.splice(i, 1);
      }
    });
    return { user: user, saved: saved };
  }

  function getInitials(name) {
    const parts = String(name || "U").trim().split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return parts[0].slice(0, 2).toUpperCase();
  }

  function getDemoRole() {
    try {
      const r = window.localStorage.getItem(ROLE_KEY);
      return r === "admin" ? "admin" : "student";
    } catch (_) {
      return "student";
    }
  }

  function setDemoRole(role) {
    const normalized = role === "admin" ? "admin" : "student";
    try { window.localStorage.setItem(ROLE_KEY, normalized); } catch (_) {}
    try { window.dispatchEvent(new CustomEvent("ax:role-change", { detail: { role: normalized } })); } catch (_) {}
    return normalized;
  }

  function ensureDemoStudent() {
    const existing = getCurrentUser();
    if (existing) return existing;
    const users = getUsers();
    const demo = users[0];
    if (!demo) return null;
    writeSession({ userId: demo.id, remember: false, signedInAt: new Date().toISOString(), demo: true }, false);
    const pub = safePublicUser(demo);
    emitAuthChange(pub);
    return pub;
  }

  function resetDemoState() {
    clearSession();
    setDemoRole("student");
    const seed = buildSeedUsers();
    saveUsers(seed);
    emitAuthChange(null);
    return true;
  }

  /* Ensure seed student account exists immediately on load */
  getUsers();

  AX.auth = {
    getCurrentUser: getCurrentUser,
    isAuthenticated: function () { return !!getCurrentUser(); },
    getDemoRole: getDemoRole,
    setDemoRole: setDemoRole,
    ensureDemoStudent: ensureDemoStudent,
    resetDemoState: resetDemoState,
    register: register,
    login: login,
    loginWithProvider: loginWithProvider,
    logout: logout,
    updateProfile: updateProfile,
    changePassword: changePassword,
    resetPasswordByEmail: resetPasswordByEmail,
    enrollCourse: enrollCourse,
    advanceLesson: advanceLesson,
    toggleEventRsvp: toggleEventRsvp,
    toggleSavedResource: toggleSavedResource,
    getInitials: getInitials
  };
})(window);
