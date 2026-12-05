"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const plain = (v) => JSON.parse(JSON.stringify(v));

function createStoreEnv(initialStorage, partsFixture) {
  const storage = Object.assign({}, initialStorage || {});
  const localStorage = {
    getItem(k) {
      return Object.prototype.hasOwnProperty.call(storage, k) ? storage[k] : null;
    },
    setItem(k, v) {
      storage[k] = String(v);
    }
  };
  const parts = partsFixture || {
    part1: {
      zps: [
        {
          id: "zp1_1",
          tasks: [
            { id: "p1_t1", defaultDone: true, videos: ["v1"] },
            { id: "p1_t2", videos: ["v2", "v3"] }
          ]
        }
      ]
    }
  };

  const context = {
    HM4MINT: { parts },
    localStorage
  };
  context.window = context;
  context.globalThis = context;

  const code = fs.readFileSync(path.join(__dirname, "..", "js", "store.js"), "utf8");
  vm.runInNewContext(code, context);
  return { store: context.HM4MINT.store, storage };
}

test("store seeds defaultDone tasks and persists toggles", () => {
  const { store, storage } = createStoreEnv();
  const initial = store.getState();
  assert.equal(initial.tasks.p1_t1, true);
  assert.equal(initial.tasks.p1_t2, undefined);
  assert.ok(storage[store.KEY]);

  assert.equal(store.toggleTask("p1_t2"), true);
  assert.equal(store.getState().tasks.p1_t2, true);
  assert.equal(store.toggleTask("p1_t2"), false);
  assert.equal(store.getState().tasks.p1_t2, undefined);

  store.markTaskVideos(["v2", "v3"], true);
  assert.deepEqual(plain(store.getState().videos), { v2: true, v3: true });
  store.markTaskVideos(["v2"], false);
  assert.deepEqual(plain(store.getState().videos), { v3: true });
});

test("store manages flags, trimmed notes, cheatsheet boxes, and validated settings", () => {
  const { store } = createStoreEnv();

  assert.equal(store.toggleFlag("p1_t2"), true);
  assert.equal(store.toggleFlag("p1_t2"), false);

  store.setNote("p1_t2", "  Wichtige Formel  ");
  assert.equal(store.getState().notes.p1_t2, "  Wichtige Formel  ");
  store.setNote("p1_t2", "   ");
  assert.equal(store.getState().notes.p1_t2, undefined);

  assert.equal(store.toggleCheatsheetBox("cs_1"), true);
  assert.equal(store.getState().cheatsheetCopied.cs_1, true);

  store.updateSettings({
    theme: "dark",
    activePart: "part3b",
    activeTab: "lab",
    examDate: "2027-04-01"
  });
  const s = store.getState().settings;
  assert.equal(s.theme, "dark");
  assert.equal(s.activePart, "part3b");
  assert.equal(s.activeTab, "lab");
  assert.equal(s.examDate, "2027-04-01");

  // Invalid setting values are ignored by sanitizeState
  store.updateSettings({
    theme: "neon",
    activePart: "part99",
    activeTab: "unknown",
    examDate: "not-a-date"
  });
  const sAfter = store.getState().settings;
  assert.equal(sAfter.theme, "dark");
  assert.equal(sAfter.activePart, "part3b");
  assert.equal(sAfter.activeTab, "lab");
  assert.equal(sAfter.examDate, "2027-04-01");
});

test("store notifies subscribers and supports unsubscribe", () => {
  const { store } = createStoreEnv();
  const seen = [];
  const unsub = store.subscribe((snapshot) => {
    seen.push(snapshot.tasks.p1_t2 || false);
  });

  store.toggleTask("p1_t2", true);
  unsub();
  store.toggleTask("p1_t2", false);

  assert.deepEqual(seen, [true]);
});

test("store exportJSON, importJSON, and resetProgress handle valid and invalid payloads", () => {
  const { store } = createStoreEnv();
  store.toggleTask("p1_t2", true);
  store.updateSettings({ theme: "dark" });
  const exported = store.exportJSON();

  store.resetProgress(true);
  assert.equal(store.getState().tasks.p1_t2, undefined);
  assert.equal(store.getState().tasks.p1_t1, true);
  assert.equal(store.getState().settings.theme, "dark");

  assert.equal(store.importJSON("{bad json").ok, false);
  assert.equal(store.importJSON('{"hello":"world"}').ok, false);

  const imported = store.importJSON(exported);
  assert.equal(imported.ok, true);
  assert.equal(store.getState().tasks.p1_t2, true);
  assert.equal(store.getState().settings.theme, "dark");
});

test("store migrates legacy part1 progress and theme keys on fresh load", () => {
  const { store } = createStoreEnv({
    hm4mint_teil1_progress_v1: JSON.stringify({
      tasks: { p1_t2: true, bad: "nope" },
      videos: { v2: true }
    }),
    hm4mint_teil1_theme_v1: "dark"
  });

  const s = store.getState();
  assert.equal(s.tasks.p1_t2, true);
  assert.equal(s.tasks.bad, undefined);
  assert.equal(s.videos.v2, true);
  assert.equal(s.settings.theme, "dark");
});
