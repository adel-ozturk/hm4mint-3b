"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function loadMath() {
  const code = fs.readFileSync(path.join(__dirname, "..", "js", "math.js"), "utf8");
  const context = { HM4MINT: {} };
  context.window = context;
  context.globalThis = context;
  vm.runInNewContext(code, context);
  return context.HM4MINT.math;
}

const math = loadMath();
const plain = (v) => JSON.parse(JSON.stringify(v));

test("analyzeMatrix handles identity and diagonal matrices", () => {
  const id = math.analyzeMatrix(1, 0, 0, 1);
  assert.equal(id.det, 1);
  assert.equal(id.trace, 2);
  assert.equal(id.rank, 2);
  assert.equal(id.isReal, true);
  assert.deepEqual(plain(id.eigenvalues), [1, 1]);

  const diag = math.analyzeMatrix(2, 0, 0, 3);
  assert.equal(diag.det, 6);
  assert.equal(diag.trace, 5);
  assert.equal(diag.rank, 2);
  assert.deepEqual(plain(diag.eigenvalues), [3, 2]);
  diag.eigenvectors.forEach((v, i) => {
    const lam = diag.eigenvalues[i];
    assert.ok(Math.abs(Math.hypot(v[0], v[1]) - 1) < 1e-9);
    assert.ok(Math.abs(2 * v[0] - lam * v[0]) < 1e-9);
    assert.ok(Math.abs(3 * v[1] - lam * v[1]) < 1e-9);
  });
});

test("analyzeMatrix computes real eigenvalues and normalized eigenvectors for symmetric matrix", () => {
  const res = math.analyzeMatrix(2, 1, 1, 2);
  assert.equal(res.det, 3);
  assert.equal(res.trace, 4);
  assert.equal(res.rank, 2);
  assert.equal(res.isReal, true);
  assert.ok(Math.abs(res.eigenvalues[0] - 3) < 1e-9);
  assert.ok(Math.abs(res.eigenvalues[1] - 1) < 1e-9);

  const [v1, v2] = res.eigenvectors;
  assert.ok(Math.abs(Math.hypot(v1[0], v1[1]) - 1) < 1e-9);
  assert.ok(Math.abs(Math.hypot(v2[0], v2[1]) - 1) < 1e-9);
  assert.ok(Math.abs(v1[0] * v2[0] + v1[1] * v2[1]) < 1e-9);
});

test("analyzeMatrix detects complex eigenvalues for 90-degree rotation", () => {
  const rot = math.analyzeMatrix(0, -1, 1, 0);
  assert.equal(rot.det, 1);
  assert.equal(rot.trace, 0);
  assert.equal(rot.rank, 2);
  assert.equal(rot.isReal, false);
  assert.equal(rot.eigenvalues[0].re, 0);
  assert.equal(rot.eigenvalues[0].im, 1);
  assert.equal(rot.eigenvalues[1].im, -1);
  assert.match(rot.eigenInfo, /komplex/);
});

test("analyzeMatrix computes rank 1 and rank 0 for singular matrices", () => {
  const r1 = math.analyzeMatrix(1, 2, 2, 4);
  assert.equal(r1.det, 0);
  assert.equal(r1.rank, 1);
  assert.deepEqual(plain(r1.eigenvalues), [5, 0]);

  const r0 = math.analyzeMatrix(0, 0, 0, 0);
  assert.equal(r0.det, 0);
  assert.equal(r0.rank, 0);
});

test("analyzeComplexRoots returns exact n-th roots of unity and -4", () => {
  const unity3 = math.analyzeComplexRoots(1, 0, 3);
  assert.equal(unity3.r, 1);
  assert.equal(unity3.roots.length, 3);
  unity3.roots.forEach((rt) => {
    // (re + i*im)^3 should equal 1 + 0i
    const r2re = rt.re * rt.re - rt.im * rt.im;
    const r2im = 2 * rt.re * rt.im;
    const r3re = r2re * rt.re - r2im * rt.im;
    const r3im = r2re * rt.im + r2im * rt.re;
    assert.ok(Math.abs(r3re - 1) < 1e-9);
    assert.ok(Math.abs(r3im) < 1e-9);
  });

  const neg4 = math.analyzeComplexRoots(-4, 0, 2);
  assert.equal(neg4.r, 4);
  assert.ok(Math.abs(neg4.rootRadius - 2) < 1e-9);
  assert.ok(Math.abs(neg4.roots[0].re) < 1e-9);
  assert.ok(Math.abs(neg4.roots[0].im - 2) < 1e-9);
  assert.ok(Math.abs(neg4.roots[1].im + 2) < 1e-9);
});

test("analyzeComplexRoots handles zero and clamps root degree", () => {
  const zero = math.analyzeComplexRoots(0, 0, 4);
  assert.equal(zero.rootRadius, 0);
  assert.deepEqual(plain(zero.roots), []);

  assert.equal(math.analyzeComplexRoots(1, 0, 1).n, 2);
  assert.equal(math.analyzeComplexRoots(1, 0, 15).n, 8);
});

test("gramSchmidt2D produces an orthonormal basis for independent vectors", () => {
  const gs = math.gramSchmidt2D(3, 4, 1, 0);
  assert.equal(gs.valid, true);
  assert.equal(gs.independent, true);
  assert.ok(Math.abs(Math.hypot(gs.q1.x, gs.q1.y) - 1) < 1e-9);
  assert.ok(Math.abs(Math.hypot(gs.q2.x, gs.q2.y) - 1) < 1e-9);
  assert.ok(Math.abs(gs.dot) < 1e-9);
  // v2 = proj + u2 reconstruction
  assert.ok(Math.abs(gs.proj.x + gs.u2.x - 1) < 1e-9);
  assert.ok(Math.abs(gs.proj.y + gs.u2.y - 0) < 1e-9);
});

test("gramSchmidt2D detects collinear vectors and zero v1", () => {
  const dep = math.gramSchmidt2D(2, 1, 4, 2);
  assert.equal(dep.valid, true);
  assert.equal(dep.independent, false);
  assert.equal(dep.q2, null);

  const zero = math.gramSchmidt2D(0, 0, 1, 2);
  assert.equal(zero.valid, false);
  assert.equal(zero.independent, false);
});

test("computeSeries calculates geometric, alternating, and p-series behavior", () => {
  const geomConv = math.computeSeries("geom", 0.5, 20);
  assert.equal(geomConv.convergent, true);
  assert.equal(geomConv.limitVal, 2);
  assert.ok(Math.abs(geomConv.partialSum - 2) < 1e-5);

  const geomDiv = math.computeSeries("geom", 1, 10);
  assert.equal(geomDiv.convergent, false);
  assert.equal(geomDiv.limitVal, null);
  assert.equal(geomDiv.partialSum, 10);

  const alt = math.computeSeries("alt", 0, 10);
  assert.equal(alt.convergent, true);
  assert.equal(alt.limitVal, Math.LN2);
  assert.equal(alt.sums[0], 1);
  assert.equal(alt.sums[1], 0.5);

  assert.equal(math.computeSeries("p", 2, 10).convergent, true);
  assert.equal(math.computeSeries("p", 0.8, 10).convergent, false);
});
