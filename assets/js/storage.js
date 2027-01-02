/* ============================================================================
   ANTIXOR ACADEMY — LOCALSTORAGE PERSISTENCE HELPER
   Phase 1: Project Setup & Design System
   Provides safe CRUD operations, schema versioning & change notifications.
   NOTE: Frontend demonstration persistence only (no backend database).
   ============================================================================ */

(function (window) {
  "use strict";

  const AX = (window.AX = window.AX || {});
  const KEYS = AX.config.storageKeys;

  function canUseStorage() {
    try {
      const testKey = "__ax_storage_probe__";
      window.localStorage.setItem(testKey, "1");
      window.localStorage.removeItem(testKey);
      return true;
    } catch (_) {
      return false;
    }
  }

  const STORAGE_OK = canUseStorage();

  function emitChange(collectionKey, action, payload) {
    window.dispatchEvent(
      new CustomEvent("ax:storage-change", {
        detail: { key: collectionKey, action: action, payload: payload }
      })
    );
  }

  function generateId(prefix) {
    return (prefix || "item") + "_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6);
  }

  function resolveKey(nameOrKey) {
    return KEYS[nameOrKey] || nameOrKey;
  }

  AX.storage = {
    isAvailable: STORAGE_OK,

    /* Read JSON value safely */
    read: function (nameOrKey, fallback) {
      if (!STORAGE_OK) return fallback;
      try {
        const raw = window.localStorage.getItem(resolveKey(nameOrKey));
        return raw ? JSON.parse(raw) : fallback;
      } catch (_) {
        return fallback;
      }
    },

    /* Write JSON value safely */
    write: function (nameOrKey, data) {
      const key = resolveKey(nameOrKey);
      if (!STORAGE_OK) return false;
      try {
        window.localStorage.setItem(key, JSON.stringify(data));
        emitChange(key, "write", data);
        return true;
      } catch (_) {
        return false;
      }
    },

    /* Ensure collection exists with default seed data */
    seedIfEmpty: function (nameOrKey, defaultValue) {
      const current = this.read(nameOrKey, null);
      if (current === null || current === undefined) {
        this.write(nameOrKey, defaultValue);
        return defaultValue;
      }
      return current;
    },

    /* List all records in an array collection */
    getAll: function (collection) {
      const data = this.read(collection, []);
      return Array.isArray(data) ? data : [];
    },

    /* Find one record by id */
    getById: function (collection, id) {
      return this.getAll(collection).find(function (item) {
        return String(item.id) === String(id);
      }) || null;
    },

    /* Create record with auto-generated id & createdAt */
    create: function (collection, record, idPrefix) {
      const list = this.getAll(collection);
      const entry = Object.assign(
        { id: generateId(idPrefix || collection), createdAt: new Date().toISOString() },
        record
      );
      list.unshift(entry);
      if (!this.write(collection, list)) {
        return null;
      }
      emitChange(resolveKey(collection), "create", entry);
      return entry;
    },

    /* Update existing record by id */
    update: function (collection, id, patch) {
      const list = this.getAll(collection);
      const index = list.findIndex(function (item) {
        return String(item.id) === String(id);
      });
      if (index === -1) return null;
      list[index] = Object.assign({}, list[index], patch, {
        id: list[index].id,
        updatedAt: new Date().toISOString()
      });
      this.write(collection, list);
      emitChange(resolveKey(collection), "update", list[index]);
      return list[index];
    },

    /* Remove record by id */
    remove: function (collection, id) {
      const list = this.getAll(collection);
      const next = list.filter(function (item) {
        return String(item.id) !== String(id);
      });
      if (next.length === list.length) return false;
      this.write(collection, next);
      emitChange(resolveKey(collection), "remove", { id: id });
      return true;
    },

    /* Clear all Antixor LocalStorage keys */
    clearAll: function () {
      if (!STORAGE_OK) return;
      Object.values(KEYS).forEach(function (k) {
        window.localStorage.removeItem(k);
      });
      emitChange("all", "clear", null);
    },

    /* Stamp current schema version */
    ensureVersion: function () {
      if (!STORAGE_OK) return;
      const saved = window.localStorage.getItem(KEYS.version);
      if (!saved) {
        window.localStorage.setItem(KEYS.version, AX.config.storageVersion);
      }
    }
  };

  AX.storage.ensureVersion();
})(window);
