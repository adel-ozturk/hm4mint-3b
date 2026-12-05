"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ROOT = path.join(__dirname, "..");

function loadCourseData() {
  const context = { HM4MINT: {} };
  context.window = context;
  context.globalThis = context;
  for (const file of ["part1.js", "part2.js", "part3b.js", "cheatsheet.js"]) {
    const code = fs.readFileSync(path.join(ROOT, "data", file), "utf8");
    vm.runInNewContext(code, context);
  }
  return context.HM4MINT;
}

test("course data has expected totals and globally unique task/video IDs", () => {
  const data = loadCourseData();
  const partKeys = ["part1", "part2", "part3b"];
  let zpCount = 0;
  let countedTaskCount = 0;
  let extraTaskCount = 0;
  let videoCount = 0;
  const taskIds = new Set();
  const videoIds = new Set();

  for (const key of partKeys) {
    const part = data.parts[key];
    assert.ok(part, `Missing part: ${key}`);
    assert.ok(Array.isArray(part.zps) && part.zps.length > 0);
    for (const zp of part.zps) {
      zpCount += 1;
      for (const task of zp.tasks) {
        if (task.isExtra) {
          extraTaskCount += 1;
        } else {
          countedTaskCount += 1;
        }
        assert.ok(task.id && !taskIds.has(task.id), `Duplicate or missing task id: ${task.id}`);
        taskIds.add(task.id);
        for (const vid of task.videos || []) {
          videoCount += 1;
          assert.ok(vid.id && !videoIds.has(vid.id), `Duplicate or missing video id: ${vid.id}`);
          videoIds.add(vid.id);
        }
      }
    }
  }

  assert.equal(zpCount, 14);
  assert.equal(countedTaskCount, 92);
  assert.equal(extraTaskCount, 4);
  assert.equal(videoCount, 269);

  assert.ok(Array.isArray(data.cheatsheet) && data.cheatsheet.length === 16);
  const boxIds = new Set();
  for (const box of data.cheatsheet) {
    assert.ok(box.id && !boxIds.has(box.id), `Duplicate cheatsheet id: ${box.id}`);
    boxIds.add(box.id);
  }
});

test("service worker ASSETS all exist on disk and match index.html scripts", () => {
  const swCode = fs.readFileSync(path.join(ROOT, "sw.js"), "utf8");
  const match = swCode.match(/const ASSETS\s*=\s*(\[[\s\S]*?\]);/);
  assert.ok(match, "ASSETS array not found in sw.js");
  const assets = JSON.parse(match[1]);

  for (const asset of assets) {
    if (asset === "./") continue;
    const rel = asset.replace(/^\.\//, "");
    assert.ok(fs.existsSync(path.join(ROOT, rel)), `Missing cached asset: ${rel}`);
  }

  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const scriptSrcs = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(scriptSrcs.length > 0);
  for (const src of scriptSrcs) {
    assert.ok(assets.includes("./" + src), `Script ${src} missing from sw.js ASSETS`);
  }
});
