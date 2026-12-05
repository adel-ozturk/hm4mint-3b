(function (global) {
  "use strict";

  var NS = (global.HM4MINT = global.HM4MINT || {});

  function getThemeColors() {
    var cs = global.getComputedStyle(document.documentElement);
    function pick(name, fallback) {
      var v = cs.getPropertyValue(name);
      return v ? v.trim() || fallback : fallback;
    }
    return {
      bg: pick("--canvas-bg", pick("--content", pick("--card", "#FFFFFF"))),
      grid: pick("--border", "#E4E7EC"),
      axis: pick("--text-muted", pick("--muted-foreground", "#667085")),
      text: pick("--text", pick("--foreground", "#101828")),
      accent: pick("--accent", pick("--primary", "#00549F")),
      secondary: pick("--text-secondary", pick("--muted-foreground", "#475467")),
      ok: pick("--ok", pick("--success", "#067647")),
      warn: pick("--warn", pick("--warning", "#B54708")),
      danger: pick("--danger", pick("--error", "#B42318"))
    };
  }

  function setupHiDPI(canvas) {
    if (!canvas) return null;
    var rect = canvas.getBoundingClientRect();
    var w = Math.max(280, Math.round(rect.width || canvas.width || 520));
    var h = Math.max(240, Math.round(rect.height || canvas.height || 360));
    var dpr = Math.min(global.devicePixelRatio || 1, 2);
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    var ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, w: w, h: h };
  }

  function drawCoordinatePlane(ctx, w, h, scale, colors, xLabel, yLabel) {
    var cx = Math.round(w / 2) + 0.5;
    var cy = Math.round(h / 2) + 0.5;

    ctx.fillStyle = colors.bg;
    ctx.fillRect(0, 0, w, h);

    // Fine coordinate grid
    ctx.lineWidth = 1;
    ctx.strokeStyle = colors.grid;
    ctx.beginPath();
    var maxUnitsX = Math.ceil(w / (2 * scale));
    var maxUnitsY = Math.ceil(h / (2 * scale));
    for (var ix = -maxUnitsX; ix <= maxUnitsX; ix++) {
      var gx = Math.round(cx + ix * scale) + 0.5;
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, h);
    }
    for (var iy = -maxUnitsY; iy <= maxUnitsY; iy++) {
      var gy = Math.round(cy - iy * scale) + 0.5;
      ctx.moveTo(0, gy);
      ctx.lineTo(w, gy);
    }
    ctx.stroke();

    // Principal axes
    ctx.strokeStyle = colors.axis;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(0, cy);
    ctx.lineTo(w, cy);
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx, h);
    ctx.stroke();

    // Tick labels
    ctx.fillStyle = colors.axis;
    ctx.font = "11px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
    for (var tx = -3; tx <= 3; tx++) {
      if (tx === 0) continue;
      var px = cx + tx * scale;
      if (px > 18 && px < w - 18) {
        ctx.fillText(String(tx), px - (tx < 0 ? 7 : 3), cy + 14);
      }
    }
    for (var ty = -3; ty <= 3; ty++) {
      if (ty === 0) continue;
      var py = cy - ty * scale;
      if (py > 16 && py < h - 12) {
        ctx.fillText(String(ty), cx + 6, py + 4);
      }
    }

    // Axis titles
    ctx.font = "500 11px ui-sans-serif, system-ui, -apple-system, sans-serif";
    ctx.fillText(xLabel || "x", w - 22, cy - 8);
    ctx.fillText(yLabel || "y", cx + 8, 15);

    return { cx: cx, cy: cy };
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, width, label, colors) {
    var dx = x2 - x1;
    var dy = y2 - y1;
    var len = Math.hypot(dx, dy);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width || 2;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    if (len > 8) {
      var ang = Math.atan2(dy, dx);
      var head = 8;
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - head * Math.cos(ang - Math.PI / 7), y2 - head * Math.sin(ang - Math.PI / 7));
      ctx.lineTo(x2 - head * Math.cos(ang + Math.PI / 7), y2 - head * Math.sin(ang + Math.PI / 7));
      ctx.closePath();
      ctx.fill();
    }

    if (label) {
      ctx.font = "600 12px ui-sans-serif, system-ui, -apple-system, sans-serif";
      ctx.fillStyle = colors ? colors.text : color;
      var ox = dx >= 0 ? 7 : -26;
      var oy = dy <= 0 ? -7 : 14;
      ctx.fillText(label, x2 + ox, y2 + oy);
    }
  }

  function fmt(n) {
    if (Math.abs(n) < 1e-6) return "0.00";
    return n.toFixed(2);
  }

  function renderMatrixLab(canvas, params) {
    var setup = setupHiDPI(canvas);
    if (!setup) return null;
    var ctx = setup.ctx;
    var w = setup.w;
    var h = setup.h;
    var colors = getThemeColors();
    var scale = Math.min(w, h) / 6.8;
    var origin = drawCoordinatePlane(ctx, w, h, scale, colors, "x₁", "x₂");
    var cx = origin.cx;
    var cy = origin.cy;

    var a = Number(params.a);
    var b = Number(params.b);
    var c = Number(params.c);
    var d = Number(params.d);

    function toPx(x, y) {
      return [cx + x * scale, cy - y * scale];
    }

    // Reference unit square
    var p0 = toPx(0, 0);
    var p1 = toPx(1, 0);
    var p2 = toPx(1, 1);
    var p3 = toPx(0, 1);
    ctx.save();
    ctx.strokeStyle = colors.axis;
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(p0[0], p0[1]);
    ctx.lineTo(p1[0], p1[1]);
    ctx.lineTo(p2[0], p2[1]);
    ctx.lineTo(p3[0], p3[1]);
    ctx.closePath();
    ctx.stroke();
    ctx.restore();

    // Transformed parallelogram
    var t1 = toPx(a, c);
    var t2 = toPx(a + b, c + d);
    var t3 = toPx(b, d);
    ctx.save();
    ctx.fillStyle = colors.accent;
    ctx.globalAlpha = 0.12;
    ctx.beginPath();
    ctx.moveTo(p0[0], p0[1]);
    ctx.lineTo(t1[0], t1[1]);
    ctx.lineTo(t2[0], t2[1]);
    ctx.lineTo(t3[0], t3[1]);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 0.7;
    ctx.strokeStyle = colors.accent;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.restore();

    drawArrow(ctx, cx, cy, t1[0], t1[1], colors.accent, 2.2, "A·e₁", colors);
    drawArrow(ctx, cx, cy, t3[0], t3[1], colors.warn, 2.2, "A·e₂", colors);

    var tr = a + d;
    var det = a * d - b * c;
    var disc = tr * tr - 4 * det;
    var rank = Math.abs(det) > 1e-6 ? 2 : (Math.abs(a) + Math.abs(b) + Math.abs(c) + Math.abs(d) > 1e-6 ? 1 : 0);

    var eigenInfo = "";
    if (disc >= -1e-7) {
      var s = Math.sqrt(Math.max(0, disc));
      var l1 = (tr + s) / 2;
      var l2 = (tr - s) / 2;
      eigenInfo = "λ₁ = " + fmt(l1) + ", λ₂ = " + fmt(l2) + " (reell)";

      [l1, l2].forEach(function (lam, idx) {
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
          vx /= norm;
          vy /= norm;
          var eStart = toPx(-2.6 * vx, -2.6 * vy);
          var eEnd = toPx(2.6 * vx, 2.6 * vy);
          ctx.save();
          ctx.strokeStyle = colors.ok;
          ctx.setLineDash([5, 4]);
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.moveTo(eStart[0], eStart[1]);
          ctx.lineTo(eEnd[0], eEnd[1]);
          ctx.stroke();
          ctx.restore();
          var evTip = toPx(1.25 * vx, 1.25 * vy);
          drawArrow(ctx, cx, cy, evTip[0], evTip[1], colors.ok, 1.8, "v" + (idx === 0 ? "₁" : "₂"), colors);
        }
      });
    } else {
      var re = tr / 2;
      var im = Math.sqrt(-disc) / 2;
      eigenInfo = "λ₁,₂ = " + fmt(re) + " ± " + fmt(im) + "i (komplex)";
    }

    return {
      det: fmt(det),
      trace: fmt(tr),
      rank: rank,
      eigenInfo: eigenInfo
    };
  }

  function renderComplexLab(canvas, params) {
    var setup = setupHiDPI(canvas);
    if (!setup) return null;
    var ctx = setup.ctx;
    var w = setup.w;
    var h = setup.h;
    var colors = getThemeColors();
    var scale = Math.min(w, h) / 6.8;
    var origin = drawCoordinatePlane(ctx, w, h, scale, colors, "Re", "Im");
    var cx = origin.cx;
    var cy = origin.cy;

    var re = Number(params.re);
    var im = Number(params.im);
    var n = Math.max(2, Math.min(8, Math.round(Number(params.n) || 3)));
    var r = Math.hypot(re, im);
    var phi = Math.atan2(im, re);

    function toPx(x, y) {
      return [cx + x * scale, cy - y * scale];
    }

    ctx.save();
    ctx.strokeStyle = colors.grid;
    ctx.setLineDash([3, 3]);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(cx, cy, scale, 0, Math.PI * 2);
    ctx.stroke();

    if (r > 0.05) {
      var rootR = Math.pow(r, 1 / n);
      ctx.strokeStyle = colors.ok;
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.arc(cx, cy, rootR * scale, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    if (r > 0.02) {
      var rootRad = Math.pow(r, 1 / n);
      ctx.save();
      ctx.strokeStyle = colors.ok;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      for (var k = 0; k < n; k++) {
        var ang = (phi + 2 * Math.PI * k) / n;
        var pt = toPx(rootRad * Math.cos(ang), rootRad * Math.sin(ang));
        if (k === 0) ctx.moveTo(pt[0], pt[1]);
        else ctx.lineTo(pt[0], pt[1]);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      for (var j = 0; j < n; j++) {
        var a2 = (phi + 2 * Math.PI * j) / n;
        var px2 = toPx(rootRad * Math.cos(a2), rootRad * Math.sin(a2));
        drawArrow(ctx, cx, cy, px2[0], px2[1], colors.ok, 1.7, "w" + j, colors);
      }
    }

    var zPt = toPx(re, im);
    drawArrow(ctx, cx, cy, zPt[0], zPt[1], colors.accent, 2.4, "z", colors);

    var deg = ((phi * 180) / Math.PI + 360) % 360;
    return {
      r: fmt(r),
      phiRad: fmt(phi),
      phiDeg: deg.toFixed(1) + "°",
      rootRadius: r > 0.02 ? fmt(Math.pow(r, 1 / n)) : "0.00"
    };
  }

  function renderGramSchmidtLab(canvas, params) {
    var setup = setupHiDPI(canvas);
    if (!setup) return null;
    var ctx = setup.ctx;
    var w = setup.w;
    var h = setup.h;
    var colors = getThemeColors();
    var scale = Math.min(w, h) / 6.8;
    var origin = drawCoordinatePlane(ctx, w, h, scale, colors, "x₁", "x₂");
    var cx = origin.cx;
    var cy = origin.cy;

    var v1x = Number(params.v1x);
    var v1y = Number(params.v1y);
    var v2x = Number(params.v2x);
    var v2y = Number(params.v2y);

    function toPx(x, y) {
      return [cx + x * scale, cy - y * scale];
    }

    ctx.save();
    ctx.strokeStyle = colors.grid;
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(cx, cy, scale, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    var n1 = Math.hypot(v1x, v1y);
    var pV1 = toPx(v1x, v1y);
    var pV2 = toPx(v2x, v2y);

    drawArrow(ctx, cx, cy, pV1[0], pV1[1], colors.secondary, 1.8, "v₁", colors);
    drawArrow(ctx, cx, cy, pV2[0], pV2[1], colors.secondary, 1.8, "v₂", colors);

    if (n1 < 1e-5) {
      return { status: "v₁ darf nicht der Nullvektor sein.", dot: "0.00", independent: false };
    }

    var dot = v1x * v2x + v1y * v2y;
    var coeff = dot / (n1 * n1);
    var projx = coeff * v1x;
    var projy = coeff * v1y;
    var u2x = v2x - projx;
    var u2y = v2y - projy;
    var n2 = Math.hypot(u2x, u2y);

    var pProj = toPx(projx, projy);
    ctx.save();
    ctx.strokeStyle = colors.warn;
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(pV2[0], pV2[1]);
    ctx.lineTo(pProj[0], pProj[1]);
    ctx.stroke();
    ctx.restore();

    drawArrow(ctx, cx, cy, pProj[0], pProj[1], colors.warn, 1.8, "proj", colors);

    var q1x = v1x / n1;
    var q1y = v1y / n1;
    var pQ1 = toPx(q1x, q1y);
    drawArrow(ctx, cx, cy, pQ1[0], pQ1[1], colors.accent, 2.3, "q₁", colors);

    if (n2 > 1e-5) {
      var q2x = u2x / n2;
      var q2y = u2y / n2;
      var pQ2 = toPx(q2x, q2y);
      drawArrow(ctx, cx, cy, pQ2[0], pQ2[1], colors.ok, 2.3, "q₂", colors);
      return {
        status: "Linear unabhängig (ONB erzeugt)",
        dot: fmt(q1x * q2x + q1y * q2y),
        independent: true,
        q1: "(" + fmt(q1x) + ", " + fmt(q1y) + ")",
        q2: "(" + fmt(q2x) + ", " + fmt(q2y) + ")"
      };
    }

    return {
      status: "Linear abhängig (u₂ = 0)",
      dot: "0.00",
      independent: false,
      q1: "(" + fmt(q1x) + ", " + fmt(q1y) + ")",
      q2: "–"
    };
  }

  function renderSeriesLab(canvas, params) {
    var setup = setupHiDPI(canvas);
    if (!setup) return null;
    var ctx = setup.ctx;
    var w = setup.w;
    var h = setup.h;
    var colors = getThemeColors();

    var mode = params.mode || "geom";
    var q = Number(params.q);
    var N = Math.max(4, Math.min(40, Math.round(Number(params.n) || 18)));

    ctx.fillStyle = colors.bg;
    ctx.fillRect(0, 0, w, h);

    var padL = 48;
    var padR = 18;
    var padT = 22;
    var padB = 30;
    var plotW = w - padL - padR;
    var plotH = h - padT - padB;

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

    var minY = 0;
    var maxY = 1;
    sums.forEach(function (v) {
      if (v < minY) minY = v;
      if (v > maxY) maxY = v;
    });
    var limitVal = null;
    if (mode === "geom" && Math.abs(q) < 1) {
      limitVal = 1 / (1 - q);
      if (limitVal < minY) minY = limitVal;
      if (limitVal > maxY) maxY = limitVal;
    } else if (mode === "alt") {
      limitVal = Math.LN2;
    }

    var span = Math.max(0.5, maxY - minY);
    minY -= span * 0.12;
    maxY += span * 0.12;

    function toX(idx) {
      return padL + (idx / Math.max(1, N - 1)) * plotW;
    }
    function toY(val) {
      return padT + ((maxY - val) / (maxY - minY)) * plotH;
    }

    ctx.strokeStyle = colors.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (var g = 0; g <= 4; g++) {
      var gy = Math.round(padT + (g / 4) * plotH) + 0.5;
      ctx.moveTo(padL, gy);
      ctx.lineTo(w - padR, gy);
    }
    ctx.stroke();

    // Axes frame
    ctx.strokeStyle = colors.axis;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, h - padB);
    ctx.lineTo(w - padR, h - padB);
    ctx.stroke();

    if (limitVal !== null && isFinite(limitVal)) {
      var ly = toY(limitVal);
      ctx.save();
      ctx.strokeStyle = colors.ok;
      ctx.setLineDash([5, 4]);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(padL, ly);
      ctx.lineTo(w - padR, ly);
      ctx.stroke();
      ctx.restore();
    }

    ctx.strokeStyle = colors.accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    sums.forEach(function (val, idx) {
      var x = toX(idx);
      var y = toY(val);
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    ctx.fillStyle = colors.accent;
    sums.forEach(function (val, idx) {
      ctx.beginPath();
      ctx.arc(toX(idx), toY(val), 2.8, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = colors.axis;
    ctx.font = "11px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
    ctx.fillText(maxY.toFixed(2), 4, padT + 6);
    ctx.fillText(((maxY + minY) / 2).toFixed(2), 4, padT + plotH / 2 + 4);
    ctx.fillText(minY.toFixed(2), 4, h - padB + 4);
    ctx.fillText("1", padL, h - 10);
    ctx.fillText("N = " + N, w - padR - 42, h - 10);

    var convText = "";
    if (mode === "geom") {
      convText = Math.abs(q) < 1 ? "Konvergent gegen " + fmt(1 / (1 - q)) : "Divergent (|q| ≥ 1)";
    } else if (mode === "alt") {
      convText = "Konvergent gegen ln(2) ≈ 0.69";
    } else {
      convText = q > 1 ? "Konvergent (p = " + fmt(q) + " > 1)" : "Divergent (p = " + fmt(q) + " ≤ 1)";
    }

    return {
      partialSum: fmt(sums[sums.length - 1]),
      limitText: convText
    };
  }

  NS.visualizers = {
    renderMatrixLab: renderMatrixLab,
    renderComplexLab: renderComplexLab,
    renderGramSchmidtLab: renderGramSchmidtLab,
    renderSeriesLab: renderSeriesLab
  };
})(window);
