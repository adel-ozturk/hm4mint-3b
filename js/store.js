(function (global) {
  "use strict";

  var NS = (global.HM4MINT = global.HM4MINT || {});

  var STORE_KEY = "hm4mint_3b_webapp_v1";
  var LEGACY_PROGRESS_KEY = "hm4mint_teil1_progress_v1";
  var LEGACY_THEME_KEY = "hm4mint_teil1_theme_v1";

  var DEFAULT_SETTINGS = {
    theme: "light",
    registrationDeadline: "2027-01-31",
    examDate: "2027-03-20",
    activePart: "part1",
    activeTab: "workspace"
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function safeGet(key) {
    try {
      return global.localStorage ? global.localStorage.getItem(key) : null;
    } catch (e) {
      return null;
    }
  }

  function safeSet(key, val) {
    try {
      if (global.localStorage) {
        global.localStorage.setItem(key, val);
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  function createEmptyState() {
    return {
      version: 2,
      tasks: {},
      videos: {},
      flags: {},
      notes: {},
      cheatsheetCopied: {},
      settings: clone(DEFAULT_SETTINGS),
      updatedAt: new Date().toISOString()
    };
  }

  function seedDefaultTasks(state) {
    var parts = NS.parts || {};
    Object.keys(parts).forEach(function (partKey) {
      var part = parts[partKey];
      if (!part || !Array.isArray(part.zps)) return;
      part.zps.forEach(function (zp) {
        if (!Array.isArray(zp.tasks)) return;
        zp.tasks.forEach(function (task) {
          if (task.defaultDone && typeof state.tasks[task.id] !== "boolean") {
            state.tasks[task.id] = true;
          }
        });
      });
    });
  }

  function migrateLegacy(state) {
    var rawLegacy = safeGet(LEGACY_PROGRESS_KEY);
    if (rawLegacy) {
      try {
        var parsed = JSON.parse(rawLegacy);
        if (parsed && typeof parsed === "object") {
          if (parsed.tasks && typeof parsed.tasks === "object") {
            Object.keys(parsed.tasks).forEach(function (k) {
              if (typeof parsed.tasks[k] === "boolean") {
                state.tasks[k] = parsed.tasks[k];
              }
            });
          }
          if (parsed.videos && typeof parsed.videos === "object") {
            Object.keys(parsed.videos).forEach(function (k) {
              if (typeof parsed.videos[k] === "boolean") {
                state.videos[k] = parsed.videos[k];
              }
            });
          }
        }
      } catch (e) {
        // skip corrupted v1 data
      }
    }

    var legacyTheme = safeGet(LEGACY_THEME_KEY);
    if (legacyTheme === "light" || legacyTheme === "dark") {
      state.settings.theme = legacyTheme;
    }
  }

  function sanitizeState(raw) {
    var base = createEmptyState();
    if (!raw || typeof raw !== "object") return base;

    if (raw.tasks && typeof raw.tasks === "object") {
      Object.keys(raw.tasks).forEach(function (k) {
        if (typeof raw.tasks[k] === "boolean") base.tasks[k] = raw.tasks[k];
      });
    }
    if (raw.videos && typeof raw.videos === "object") {
      Object.keys(raw.videos).forEach(function (k) {
        if (typeof raw.videos[k] === "boolean") base.videos[k] = raw.videos[k];
      });
    }
    if (raw.flags && typeof raw.flags === "object") {
      Object.keys(raw.flags).forEach(function (k) {
        if (typeof raw.flags[k] === "boolean") base.flags[k] = raw.flags[k];
      });
    }
    if (raw.notes && typeof raw.notes === "object") {
      Object.keys(raw.notes).forEach(function (k) {
        if (typeof raw.notes[k] === "string" && raw.notes[k].trim() !== "") {
          base.notes[k] = raw.notes[k];
        }
      });
    }
    if (raw.cheatsheetCopied && typeof raw.cheatsheetCopied === "object") {
      Object.keys(raw.cheatsheetCopied).forEach(function (k) {
        if (typeof raw.cheatsheetCopied[k] === "boolean") {
          base.cheatsheetCopied[k] = raw.cheatsheetCopied[k];
        }
      });
    }
    if (raw.settings && typeof raw.settings === "object") {
      if (raw.version >= 2 && (raw.settings.theme === "light" || raw.settings.theme === "dark")) {
        base.settings.theme = raw.settings.theme;
      }
      if (typeof raw.settings.registrationDeadline === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.settings.registrationDeadline)) {
        base.settings.registrationDeadline = raw.settings.registrationDeadline;
      }
      if (typeof raw.settings.examDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.settings.examDate)) {
        base.settings.examDate = raw.settings.examDate;
      }
      if (raw.settings.activePart === "part1" || raw.settings.activePart === "part2" || raw.settings.activePart === "part3b") {
        base.settings.activePart = raw.settings.activePart;
      }
      if (
        raw.settings.activeTab === "workspace" ||
        raw.settings.activeTab === "plan" ||
        raw.settings.activeTab === "cheatsheet" ||
        raw.settings.activeTab === "lab" ||
        raw.settings.activeTab === "sync"
      ) {
        base.settings.activeTab = raw.settings.activeTab;
      }
    }
    if (typeof raw.updatedAt === "string") {
      base.updatedAt = raw.updatedAt;
    }
    return base;
  }

  function loadInitialState() {
    var raw = safeGet(STORE_KEY);
    var state;
    if (raw) {
      try {
        state = sanitizeState(JSON.parse(raw));
      } catch (e) {
        state = createEmptyState();
      }
    } else {
      state = createEmptyState();
      migrateLegacy(state);
    }
    seedDefaultTasks(state);
    saveState(state);
    return state;
  }

  function saveState(state) {
    state.version = 2;
    state.updatedAt = new Date().toISOString();
    safeSet(STORE_KEY, JSON.stringify(state));
  }

  var state = loadInitialState();
  var listeners = [];

  function notify() {
    var snapshot = clone(state);
    listeners.forEach(function (fn) {
      try {
        fn(snapshot);
      } catch (e) {
        // one failing listener should not block the rest
      }
    });
  }

  NS.store = {
    KEY: STORE_KEY,

    getState: function () {
      return clone(state);
    },

    subscribe: function (fn) {
      if (typeof fn === "function") listeners.push(fn);
      return function () {
        listeners = listeners.filter(function (f) {
          return f !== fn;
        });
      };
    },

    toggleTask: function (taskId, value) {
      var next = typeof value === "boolean" ? value : !state.tasks[taskId];
      if (next) {
        state.tasks[taskId] = true;
      } else {
        delete state.tasks[taskId];
      }
      saveState(state);
      notify();
      return !!state.tasks[taskId];
    },

    toggleVideo: function (videoId, value) {
      var next = typeof value === "boolean" ? value : !state.videos[videoId];
      if (next) {
        state.videos[videoId] = true;
      } else {
        delete state.videos[videoId];
      }
      saveState(state);
      notify();
      return !!state.videos[videoId];
    },

    markTaskVideos: function (videoIds, value) {
      if (!Array.isArray(videoIds)) return;
      videoIds.forEach(function (id) {
        if (value) {
          state.videos[id] = true;
        } else {
          delete state.videos[id];
        }
      });
      saveState(state);
      notify();
    },

    toggleFlag: function (taskId) {
      if (state.flags[taskId]) {
        delete state.flags[taskId];
      } else {
        state.flags[taskId] = true;
      }
      saveState(state);
      notify();
      return !!state.flags[taskId];
    },

    setNote: function (taskId, text) {
      var cleaned = typeof text === "string" ? text.trim() : "";
      if (cleaned) {
        state.notes[taskId] = text;
      } else {
        delete state.notes[taskId];
      }
      saveState(state);
      notify();
    },

    toggleCheatsheetBox: function (boxId) {
      if (state.cheatsheetCopied[boxId]) {
        delete state.cheatsheetCopied[boxId];
      } else {
        state.cheatsheetCopied[boxId] = true;
      }
      saveState(state);
      notify();
      return !!state.cheatsheetCopied[boxId];
    },

    updateSettings: function (patch) {
      if (!patch || typeof patch !== "object") return;
      var candidate = clone(state);
      Object.keys(patch).forEach(function (k) {
        if (k in candidate.settings) {
          candidate.settings[k] = patch[k];
        }
      });
      var next = sanitizeState(candidate);
      Object.keys(patch).forEach(function (k) {
        if (k in state.settings && candidate.settings[k] !== next.settings[k]) {
          next.settings[k] = state.settings[k];
        }
      });
      state = next;
      saveState(state);
      notify();
    },

    exportJSON: function () {
      return JSON.stringify(state, null, 2);
    },

    importJSON: function (jsonText) {
      var parsed;
      try {
        parsed = JSON.parse(jsonText);
      } catch (e) {
        return { ok: false, error: "Ungültiges JSON-Format." };
      }
      if (!parsed || typeof parsed !== "object" || (!parsed.tasks && !parsed.videos && !parsed.settings)) {
        return { ok: false, error: "Datei enthält keinen gültigen HM4mint-Lernstand." };
      }
      parsed.version = 2;
      state = sanitizeState(parsed);
      seedDefaultTasks(state);
      saveState(state);
      notify();
      return { ok: true };
    },

    resetProgress: function (preserveSettings) {
      var prevSettings = preserveSettings ? clone(state.settings) : clone(DEFAULT_SETTINGS);
      state = createEmptyState();
      state.settings = prevSettings;
      seedDefaultTasks(state);
      saveState(state);
      notify();
    }
  };
})(window);
