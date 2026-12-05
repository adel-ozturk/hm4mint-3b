(function (global) {
  "use strict";

  var NS = (global.HM4MINT = global.HM4MINT || {});
  var M = NS.math;
  var fmt = M.fmt;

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

    var info = M.analyzeMatrix(params.a, params.b, params.c, params.d);
    var a = info.a;
    var b = info.b;
    var c = info.c;
    var d = info.d;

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

    if (info.isReal) {
      info.eigenvectors.forEach(function (vec, idx) {
        if (!vec) return;
        var vx = vec[0];
        var vy = vec[1];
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
      });
    }

    return {
      det: fmt(info.det),
      trace: fmt(info.trace),
      rank: info.rank,
      eigenInfo: info.eigenInfo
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

    var info = M.analyzeComplexRoots(params.re, params.im, params.n);
    var re = info.re;
    var im = info.im;
    var r = info.r;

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
      ctx.strokeStyle = colors.ok;
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.arc(cx, cy, info.rootRadius * scale, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    if (info.roots.length > 0) {
      ctx.save();
      ctx.strokeStyle = colors.ok;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      info.roots.forEach(function (rt, k) {
        var pt = toPx(rt.re, rt.im);
        if (k === 0) ctx.moveTo(pt[0], pt[1]);
        else ctx.lineTo(pt[0], pt[1]);
      });
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      info.roots.forEach(function (rt) {
        var px2 = toPx(rt.re, rt.im);
        drawArrow(ctx, cx, cy, px2[0], px2[1], colors.ok, 1.7, "w" + rt.k, colors);
      });
    }

    var zPt = toPx(re, im);
    drawArrow(ctx, cx, cy, zPt[0], zPt[1], colors.accent, 2.4, "z", colors);

    return {
      r: fmt(r),
      phiRad: fmt(info.phi),
      phiDeg: info.deg.toFixed(1) + "°",
      rootRadius: info.roots.length > 0 ? fmt(info.rootRadius) : "0.00"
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
    var gs = M.gramSchmidt2D(v1x, v1y, v2x, v2y);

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

    var pV1 = toPx(v1x, v1y);
    var pV2 = toPx(v2x, v2y);

    drawArrow(ctx, cx, cy, pV1[0], pV1[1], colors.secondary, 1.8, "v₁", colors);
    drawArrow(ctx, cx, cy, pV2[0], pV2[1], colors.secondary, 1.8, "v₂", colors);

    if (!gs.valid) {
      return { status: gs.status, dot: "0.00", independent: false };
    }

    var pProj = toPx(gs.proj.x, gs.proj.y);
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

    var pQ1 = toPx(gs.q1.x, gs.q1.y);
    drawArrow(ctx, cx, cy, pQ1[0], pQ1[1], colors.accent, 2.3, "q₁", colors);

    if (gs.independent) {
      var pQ2 = toPx(gs.q2.x, gs.q2.y);
      drawArrow(ctx, cx, cy, pQ2[0], pQ2[1], colors.ok, 2.3, "q₂", colors);
      return {
        status: gs.status,
        dot: fmt(gs.dot),
        independent: true,
        q1: "(" + fmt(gs.q1.x) + ", " + fmt(gs.q1.y) + ")",
        q2: "(" + fmt(gs.q2.x) + ", " + fmt(gs.q2.y) + ")"
      };
    }

    return {
      status: gs.status,
      dot: "0.00",
      independent: false,
      q1: "(" + fmt(gs.q1.x) + ", " + fmt(gs.q1.y) + ")",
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

    var series = M.computeSeries(params.mode, params.q, params.n);
    var N = series.n;

    ctx.fillStyle = colors.bg;
    ctx.fillRect(0, 0, w, h);

    var padL = 48;
    var padR = 18;
    var padT = 22;
    var padB = 30;
    var plotW = w - padL - padR;
    var plotH = h - padT - padB;

    var sums = series.sums;
    var minY = 0;
    var maxY = 1;
    sums.forEach(function (v) {
      if (v < minY) minY = v;
      if (v > maxY) maxY = v;
    });
    var limitVal = series.limitVal;
    if (limitVal !== null && isFinite(limitVal)) {
      if (limitVal < minY) minY = limitVal;
      if (limitVal > maxY) maxY = limitVal;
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

    return {
      partialSum: fmt(series.partialSum),
      limitText: series.limitText
    };
  }

  NS.visualizers = {
    renderMatrixLab: renderMatrixLab,
    renderComplexLab: renderComplexLab,
    renderGramSchmidtLab: renderGramSchmidtLab,
    renderSeriesLab: renderSeriesLab
  };
})(window);
