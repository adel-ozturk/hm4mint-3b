(function (global) {
  "use strict";

  var NS = (global.HM4MINT = global.HM4MINT || {});

  function fmt(n) {
    if (Math.abs(n) < 1e-6) return "0.00";
    return n.toFixed(2);
  }

  function analyzeMatrix(aIn, bIn, cIn, dIn) {
    var a = Number(aIn);
    var b = Number(bIn);
    var c = Number(cIn);
    var d = Number(dIn);
    var tr = a + d;
    var det = a * d - b * c;
    var disc = tr * tr - 4 * det;
    var rank =
      Math.abs(det) > 1e-6
        ? 2
        : Math.abs(a) + Math.abs(b) + Math.abs(c) + Math.abs(d) > 1e-6
          ? 1
          : 0;

    if (disc >= -1e-7) {
      var s = Math.sqrt(Math.max(0, disc));
      var l1 = (tr + s) / 2;
      var l2 = (tr - s) / 2;
      var eigenvectors = [l1, l2].map(function (lam, idx) {
        var vx, vy;
        if (Math.abs(b) > 1e-5 || Math.abs(a - lam) > 1e-5) {
          vx = b;
          vy = lam - a;
          if (Math.hypot(vx, vy) < 1e-5) {
            vx = lam - d;
            vy = c;
          }
        } else if (Math.abs(c) > 1e-5 || Math.abs(d - lam) > 1e-5) {
          vx = lam - d;
          vy = c;
        } else {
          vx = idx === 0 ? 1 : 0;
          vy = idx === 0 ? 0 : 1;
        }
        var norm = Math.hypot(vx, vy);
        if (norm > 1e-6) {
          return [vx / norm, vy / norm];
        }
        return null;
      });

      return {
        a: a,
        b: b,
        c: c,
        d: d,
        trace: tr,
        det: det,
        disc: disc,
        rank: rank,
        isReal: true,
        eigenvalues: [l1, l2],
        eigenvectors: eigenvectors,
        eigenInfo: "λ₁ = " + fmt(l1) + ", λ₂ = " + fmt(l2) + " (reell)"
      };
    }

    var re = tr / 2;
    var im = Math.sqrt(-disc) / 2;
    return {
      a: a,
      b: b,
      c: c,
      d: d,
      trace: tr,
      det: det,
      disc: disc,
      rank: rank,
      isReal: false,
      eigenvalues: [
        { re: re, im: im },
        { re: re, im: -im }
      ],
      eigenvectors: [],
      eigenInfo: "λ₁,₂ = " + fmt(re) + " ± " + fmt(im) + "i (komplex)"
    };
  }

  function analyzeComplexRoots(reIn, imIn, nIn) {
    var re = Number(reIn);
    var im = Number(imIn);
    var n = Math.max(2, Math.min(8, Math.round(Number(nIn) || 3)));
    var r = Math.hypot(re, im);
    var phi = Math.atan2(im, re);
    var deg = ((phi * 180) / Math.PI + 360) % 360;
    var rootRadius = r > 0.02 ? Math.pow(r, 1 / n) : 0;
    var roots = [];

    if (r > 0.02) {
      for (var k = 0; k < n; k++) {
        var angle = (phi + 2 * Math.PI * k) / n;
        roots.push({
          k: k,
          angle: angle,
          re: rootRadius * Math.cos(angle),
          im: rootRadius * Math.sin(angle)
        });
      }
    }

    return {
      re: re,
      im: im,
      n: n,
      r: r,
      phi: phi,
      deg: deg,
      rootRadius: rootRadius,
      roots: roots
    };
  }

  function gramSchmidt2D(v1xIn, v1yIn, v2xIn, v2yIn) {
    var v1x = Number(v1xIn);
    var v1y = Number(v1yIn);
    var v2x = Number(v2xIn);
    var v2y = Number(v2yIn);
    var n1 = Math.hypot(v1x, v1y);

    if (n1 < 1e-5) {
      return {
        valid: false,
        independent: false,
        status: "v₁ darf nicht der Nullvektor sein.",
        dot: 0,
        q1: null,
        q2: null,
        proj: null,
        u2: null
      };
    }

    var dot = v1x * v2x + v1y * v2y;
    var coeff = dot / (n1 * n1);
    var proj = { x: coeff * v1x, y: coeff * v1y };
    var u2 = { x: v2x - proj.x, y: v2y - proj.y };
    var n2 = Math.hypot(u2.x, u2.y);
    var q1 = { x: v1x / n1, y: v1y / n1 };

    if (n2 > 1e-5) {
      var q2 = { x: u2.x / n2, y: u2.y / n2 };
      return {
        valid: true,
        independent: true,
        status: "Linear unabhängig (ONB erzeugt)",
        dot: q1.x * q2.x + q1.y * q2.y,
        q1: q1,
        q2: q2,
        proj: proj,
        u2: u2
      };
    }

    return {
      valid: true,
      independent: false,
      status: "Linear abhängig (u₂ = 0)",
      dot: 0,
      q1: q1,
      q2: null,
      proj: proj,
      u2: u2
    };
  }

  function computeSeries(modeIn, qIn, nIn) {
    var mode = modeIn || "geom";
    var q = Number(qIn);
    var N = Math.max(4, Math.min(40, Math.round(Number(nIn) || 18)));
    var sums = [];
    var acc = 0;

    for (var k = 1; k <= N; k++) {
      var term = 0;
      if (mode === "geom") {
        term = Math.pow(q, k - 1);
      } else if (mode === "alt") {
        term = (k % 2 === 1 ? 1 : -1) / k;
      } else {
        term = 1 / Math.pow(k, Math.max(0.3, q));
      }
      acc += term;
      sums.push(acc);
    }

    var limitVal = null;
    var convergent = false;
    var limitText = "";
    if (mode === "geom") {
      if (Math.abs(q) < 1) {
        limitVal = 1 / (1 - q);
        convergent = true;
        limitText = "Konvergent gegen " + fmt(limitVal);
      } else {
        limitText = "Divergent (|q| ≥ 1)";
      }
    } else if (mode === "alt") {
      limitVal = Math.LN2;
      convergent = true;
      limitText = "Konvergent gegen ln(2) ≈ 0.69";
    } else {
      convergent = q > 1;
      limitText = convergent
        ? "Konvergent (p = " + fmt(q) + " > 1)"
        : "Divergent (p = " + fmt(q) + " ≤ 1)";
    }

    return {
      mode: mode,
      q: q,
      n: N,
      sums: sums,
      partialSum: sums[sums.length - 1],
      limitVal: limitVal,
      convergent: convergent,
      limitText: limitText
    };
  }

  NS.math = {
    fmt: fmt,
    analyzeMatrix: analyzeMatrix,
    analyzeComplexRoots: analyzeComplexRoots,
    gramSchmidt2D: gramSchmidt2D,
    computeSeries: computeSeries
  };
})(typeof globalThis !== "undefined" ? globalThis : window);
