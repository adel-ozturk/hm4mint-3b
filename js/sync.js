(function (global) {
  "use strict";

  var NS = (global.HM4MINT = global.HM4MINT || {});
  var SYNC_KEY = "hm4mint_3b_gist_sync_v1";
  var GIST_FILE = "hm4mint_3b_sync.json";
  var API_BASE = "https://api.github.com";

  var pushTimer = null;
  var listeners = [];
  var runtime = {
    busy: false,
    error: "",
    info: ""
  };

  function safeGet(key) {
    try {
      return global.localStorage ? global.localStorage.getItem(key) : null;
    } catch (e) {
      return null;
    }
  }

  function safeSet(key, val) {
    try {
      if (global.localStorage) global.localStorage.setItem(key, val);
    } catch (e) {
      // Ignore storage errors
    }
  }

  function loadConfig() {
    var raw = safeGet(SYNC_KEY);
    if (!raw) return { token: "", gistId: "", lastSyncAt: "" };
    try {
      var parsed = JSON.parse(raw);
      return {
        token: typeof parsed.token === "string" ? parsed.token.trim() : "",
        gistId: typeof parsed.gistId === "string" ? parsed.gistId.trim() : "",
        lastSyncAt: typeof parsed.lastSyncAt === "string" ? parsed.lastSyncAt : ""
      };
    } catch (e) {
      return { token: "", gistId: "", lastSyncAt: "" };
    }
  }

  var cfg = loadConfig();

  function saveConfig() {
    safeSet(SYNC_KEY, JSON.stringify(cfg));
  }

  function notify() {
    var snap = getStatus();
    listeners.forEach(function (fn) {
      try {
        fn(snap);
      } catch (e) {
        // Ignore listener errors
      }
    });
  }

  function getStatus() {
    return {
      connected: !!(cfg.token && cfg.gistId),
      hasToken: !!cfg.token,
      gistId: cfg.gistId,
      lastSyncAt: cfg.lastSyncAt,
      busy: runtime.busy,
      error: runtime.error,
      info: runtime.info
    };
  }

  function ghHeaders(token) {
    return {
      Accept: "application/vnd.github+json",
      Authorization: "Bearer " + token,
      "Content-Type": "application/json"
    };
  }

  function mergeStates(localState, remoteState) {
    if (!remoteState || typeof remoteState !== "object") return localState;
    var localTime = Date.parse(localState.updatedAt || "") || 0;
    var remoteTime = Date.parse(remoteState.updatedAt || "") || 0;
    var newer = remoteTime >= localTime ? remoteState : localState;
    var older = remoteTime >= localTime ? localState : remoteState;

    function mergeMap(a, b) {
      var out = {};
      Object.keys(a || {}).forEach(function (k) {
        if (a[k]) out[k] = true;
      });
      Object.keys(b || {}).forEach(function (k) {
        if (b[k]) out[k] = true;
      });
      return out;
    }

    function mergeNotes(oldMap, newMap) {
      var out = {};
      Object.keys(oldMap || {}).forEach(function (k) {
        if (oldMap[k]) out[k] = oldMap[k];
      });
      Object.keys(newMap || {}).forEach(function (k) {
        if (newMap[k]) out[k] = newMap[k];
      });
      return out;
    }

    return {
      version: 2,
      tasks: mergeMap(older.tasks, newer.tasks),
      videos: mergeMap(older.videos, newer.videos),
      flags: Object.assign({}, older.flags || {}, newer.flags || {}),
      notes: mergeNotes(older.notes, newer.notes),
      cheatsheetCopied: mergeMap(older.cheatsheetCopied, newer.cheatsheetCopied),
      settings: Object.assign({}, older.settings || {}, newer.settings || {}),
      updatedAt: new Date().toISOString()
    };
  }

  function findExistingGist(token) {
    return fetch(API_BASE + "/gists?per_page=50", {
      method: "GET",
      headers: ghHeaders(token),
      cache: "no-store"
    }).then(function (res) {
      if (res.status === 401 || res.status === 403) {
        throw new Error("Token ungültig oder fehlendes 'gist'-Recht.");
      }
      if (!res.ok) {
        throw new Error("GitHub-API Fehler (" + res.status + ").");
      }
      return res.json();
    }).then(function (list) {
      if (!Array.isArray(list)) return null;
      for (var i = 0; i < list.length; i++) {
        if (list[i] && list[i].files && list[i].files[GIST_FILE]) {
          return list[i].id;
        }
      }
      return null;
    });
  }

  function fetchGistContent(token, gistId) {
    return fetch(API_BASE + "/gists/" + encodeURIComponent(gistId), {
      method: "GET",
      headers: ghHeaders(token),
      cache: "no-store"
    }).then(function (res) {
      if (res.status === 401 || res.status === 403) {
        throw new Error("Token ungültig oder abgelaufen.");
      }
      if (!res.ok) {
        throw new Error("Gist konnte nicht geladen werden (" + res.status + ").");
      }
      return res.json();
    }).then(function (gist) {
      var fileObj = gist && gist.files && gist.files[GIST_FILE];
      if (!fileObj || !fileObj.content) return null;
      try {
        return JSON.parse(fileObj.content);
      } catch (e) {
        return null;
      }
    });
  }

  function createSecretGist(token, stateObj) {
    var files = {};
    files[GIST_FILE] = { content: JSON.stringify(stateObj, null, 2) };
    return fetch(API_BASE + "/gists", {
      method: "POST",
      headers: ghHeaders(token),
      body: JSON.stringify({
        description: "HM4mint 3b Lernstand (privat)",
        public: false,
        files: files
      })
    }).then(function (res) {
      if (!res.ok) {
        throw new Error("Privates Gist konnte nicht erstellt werden (" + res.status + ").");
      }
      return res.json();
    }).then(function (gist) {
      return gist.id;
    });
  }

  function patchSecretGist(token, gistId, stateObj) {
    var files = {};
    files[GIST_FILE] = { content: JSON.stringify(stateObj, null, 2) };
    return fetch(API_BASE + "/gists/" + encodeURIComponent(gistId), {
      method: "PATCH",
      headers: ghHeaders(token),
      body: JSON.stringify({ files: files })
    }).then(function (res) {
      if (!res.ok) {
        throw new Error("Synchronisierung fehlgeschlagen (" + res.status + ").");
      }
      return res.json();
    });
  }

  function connect(rawToken) {
    var token = String(rawToken || "").trim();
    if (!token) {
      runtime.error = "Bitte zuerst ein GitHub-Token eingeben.";
      runtime.info = "";
      notify();
      return Promise.resolve({ ok: false });
    }

    runtime.busy = true;
    runtime.error = "";
    runtime.info = "Verbinde mit GitHub…";
    notify();

    var localState = NS.store.getState();

    return findExistingGist(token)
      .then(function (existingId) {
        if (existingId) {
          return fetchGistContent(token, existingId).then(function (remoteState) {
            var merged = mergeStates(localState, remoteState);
            NS.store.importJSON(JSON.stringify(merged));
            return patchSecretGist(token, existingId, merged).then(function () {
              return { id: existingId, msg: "Mit bestehendem Gist verbunden und zusammengeführt." };
            });
          });
        }
        return createSecretGist(token, localState).then(function (newId) {
          return { id: newId, msg: "Privates Gist angelegt und Lernstand gesichert." };
        });
      })
      .then(function (res) {
        cfg.token = token;
        cfg.gistId = res.id;
        cfg.lastSyncAt = new Date().toISOString();
        saveConfig();
        runtime.busy = false;
        runtime.error = "";
        runtime.info = res.msg;
        notify();
        return { ok: true };
      })
      .catch(function (err) {
        runtime.busy = false;
        runtime.error = err && err.message ? err.message : "Verbindung fehlgeschlagen.";
        runtime.info = "";
        notify();
        return { ok: false };
      });
  }

  function syncNow() {
    if (!cfg.token || !cfg.gistId) return Promise.resolve({ ok: false });
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      runtime.info = "Offline – Änderungen werden lokal gespeichert.";
      runtime.error = "";
      notify();
      return Promise.resolve({ ok: false });
    }

    runtime.busy = true;
    runtime.error = "";
    runtime.info = "Synchronisiere…";
    notify();

    var localState = NS.store.getState();

    return fetchGistContent(cfg.token, cfg.gistId)
      .then(function (remoteState) {
        var merged = mergeStates(localState, remoteState);
        NS.store.importJSON(JSON.stringify(merged));
        return patchSecretGist(cfg.token, cfg.gistId, merged);
      })
      .then(function () {
        cfg.lastSyncAt = new Date().toISOString();
        saveConfig();
        runtime.busy = false;
        runtime.error = "";
        runtime.info = "Synchronisiert.";
        notify();
        return { ok: true };
      })
      .catch(function (err) {
        runtime.busy = false;
        runtime.error = err && err.message ? err.message : "Sync fehlgeschlagen.";
        runtime.info = "";
        notify();
        return { ok: false };
      });
  }

  function schedulePush() {
    if (!cfg.token || !cfg.gistId) return;
    if (runtime.busy) return;
    if (pushTimer) global.clearTimeout(pushTimer);
    pushTimer = global.setTimeout(function () {
      if (!cfg.token || !cfg.gistId) return;
      if (typeof navigator !== "undefined" && navigator.onLine === false) return;
      var localState = NS.store.getState();
      patchSecretGist(cfg.token, cfg.gistId, localState)
        .then(function () {
          cfg.lastSyncAt = new Date().toISOString();
          saveConfig();
          runtime.error = "";
          runtime.info = "Automatisch gespeichert.";
          notify();
        })
        .catch(function () {
          // Keep local edits intact; user can manually retry when back online
        });
    }, 1500);
  }

  function disconnect() {
    if (pushTimer) global.clearTimeout(pushTimer);
    cfg = { token: "", gistId: "", lastSyncAt: "" };
    saveConfig();
    runtime.busy = false;
    runtime.error = "";
    runtime.info = "Synchronisierung getrennt (lokaler Stand bleibt erhalten).";
    notify();
  }

  NS.sync = {
    getStatus: getStatus,
    connect: connect,
    syncNow: syncNow,
    disconnect: disconnect,
    schedulePush: schedulePush,
    subscribe: function (fn) {
      if (typeof fn === "function") listeners.push(fn);
      return function () {
        listeners = listeners.filter(function (f) {
          return f !== fn;
        });
      };
    }
  };
})(window);
