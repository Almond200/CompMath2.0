// Interactive, draggable geometry widgets. Each registers into window.MATH_WIDGETS
// keyed by formula id; app.js mounts it on that formula's detail page.
(function () {
  "use strict";
  var W = window.MATH_WIDGETS = window.MATH_WIDGETS || {};

  // ---- vector helpers (screen coords, y down) ----
  var sub = function (a, b) { return [a[0] - b[0], a[1] - b[1]]; };
  var add = function (a, b) { return [a[0] + b[0], a[1] + b[1]]; };
  var mul = function (a, k) { return [a[0] * k, a[1] * k]; };
  var dot = function (a, b) { return a[0] * b[0] + a[1] * b[1]; };
  var len = function (a) { return Math.hypot(a[0], a[1]); };
  var dist = function (a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  var norm = function (a) { var l = len(a) || 1; return [a[0] / l, a[1] / l]; };
  var perp = function (a) { return [-a[1], a[0]]; };
  var mid = function (a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
  function lineInt(p1, p2, p3, p4) {
    var x1 = p1[0], y1 = p1[1], x2 = p2[0], y2 = p2[1], x3 = p3[0], y3 = p3[1], x4 = p4[0], y4 = p4[1];
    var den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
    if (!den) return [(x1 + x2) / 2, (y1 + y2) / 2];
    var a = x1 * y2 - y1 * x2, b = x3 * y4 - y3 * x4;
    return [(a * (x3 - x4) - (x1 - x2) * b) / den, (a * (y3 - y4) - (y1 - y2) * b) / den];
  }
  function foot(p, a, b) { var ab = sub(b, a); var t = dot(sub(p, a), ab) / (dot(ab, ab) || 1); return add(a, mul(ab, t)); }
  function circum(A, B, C) { var m1 = mid(A, B), m2 = mid(B, C); return lineInt(m1, add(m1, perp(sub(B, A))), m2, add(m2, perp(sub(C, B)))); }
  function ortho(A, B, C) { return lineInt(A, foot(A, B, C), B, foot(B, A, C)); }
  function centroid(A, B, C) { return [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3]; }
  function circleLine(cen, r, p, q) {
    var d = sub(q, p), f = sub(p, cen);
    var a = dot(d, d), b = 2 * dot(f, d), c = dot(f, f) - r * r, disc = b * b - 4 * a * c;
    if (disc < 0 || a === 0) return null;
    var s = Math.sqrt(disc);
    return [add(p, mul(d, (-b - s) / (2 * a))), add(p, mul(d, (-b + s) / (2 * a)))];
  }
  // A point dragged onto the center has no direction to the circle, so it goes to the top of the
  // circle instead of collapsing onto the center.
  function projectToCircle(p, cen, r) { var d = sub(p, cen), L = len(d); if (!(L > 1e-9)) { d = [0, -1]; L = 1; } return add(cen, mul(d, r / L)); }
  // How far a point can travel from A along the unit direction d before it reaches the
  // drag margin of a w by h frame, so ray handles run to the edge of the box.
  function rayMax(A, d, w, h, pad) { if (pad == null) pad = 10; var t = 1e9;
    if (d[0] > 1e-9) t = Math.min(t, (w - pad - A[0]) / d[0]); if (d[0] < -1e-9) t = Math.min(t, (pad - A[0]) / d[0]);
    if (d[1] > 1e-9) t = Math.min(t, (h - pad - A[1]) / d[1]); if (d[1] < -1e-9) t = Math.min(t, (pad - A[1]) / d[1]);
    return t; }

  // Whether points on a circle follow one another in this order, clockwise on the screen, at least
  // gap radians apart.
  function inOrder(list, cen, gap) {
    var turn = 0;
    for (var i = 0; i < list.length; i++) {
      var P = sub(list[i], cen), Q = sub(list[(i + 1) % list.length], cen), d = Math.atan2(Q[1], Q[0]) - Math.atan2(P[1], P[0]);
      while (d < 0) d += 2 * Math.PI;
      if (d < (gap || 0.12)) return false;
      turn += d;
    }
    return turn < 2 * Math.PI + 1e-6;
  }
  // Whether P lies inside triangle ABC, and not right at a side.
  function inTri(P, A, B, C) {
    var w = function (X, Y, Z) { return (Y[0] - X[0]) * (Z[1] - X[1]) - (Y[1] - X[1]) * (Z[0] - X[0]); }, all = w(A, B, C);
    return !!all && Math.min(w(P, B, C) / all, w(P, C, A) / all, w(P, A, B) / all) > 0.03;
  }

  // ---- svg string builders ----
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  function seg(a, b, cls) { return '<line x1="' + r1(a[0]) + '" y1="' + r1(a[1]) + '" x2="' + r1(b[0]) + '" y2="' + r1(b[1]) + '" class="' + (cls || "gl") + '"/>'; }
  function circ(c, r, cls) { return '<circle cx="' + r1(c[0]) + '" cy="' + r1(c[1]) + '" r="' + r1(r) + '" class="' + (cls || "gc") + '"/>'; }
  function dotS(p, cls, rr) { return '<circle cx="' + r1(p[0]) + '" cy="' + r1(p[1]) + '" r="' + (rr || 4) + '" class="' + (cls || "gd") + '"/>'; }
  // Right-angle bracket at F, arms pointing toward q and r. Marks a perpendicular the way a
  // figure should, rather than leaving the reader to infer it from the picture.
  function rAngle(F, q, r, size) {
    var k = size || 8, u = mul(norm(sub(q, F)), k), v = mul(norm(sub(r, F)), k);
    var a = add(F, u), b = add(add(F, u), v), c = add(F, v);
    return '<polyline points="' + r1(a[0]) + ',' + r1(a[1]) + ' ' + r1(b[0]) + ',' + r1(b[1]) +
           ' ' + r1(c[0]) + ',' + r1(c[1]) + '" fill="none" class="gl"/>';
  }
  function polyS(pts, cls) { return '<polygon points="' + pts.map(function (p) { return r1(p[0]) + "," + r1(p[1]); }).join(" ") + '" class="' + (cls || "gtri") + '"/>'; }
  function txt(p, s, cls) { return '<text x="' + r1(p[0]) + '" y="' + r1(p[1]) + '" class="' + (cls || "gt") + '">' + s + "</text>"; }
  function lbl(p, from, s, cls) { var d = norm(sub(p, from)); return txt(add(p, mul(d, 15)), s, cls); }

  // The full line through a and b, clipped to the widget frame (Liang-Barsky).
  // Extending a segment by a guessed number of pixels leaves the line stopping
  // short whenever a point of interest sits outside it — Menelaus' F, the
  // secant's external point, the foot of a perpendicular — which reads as the
  // line partly vanishing. Clipping to the frame always spans the whole view.
  function lineSpan(a, b, w, h, pad) {
    if (pad == null) pad = 4;
    var d = sub(b, a), L = len(d);
    if (L < 1e-6) return [a, b];
    d = mul(d, 1 / L);
    var t0 = -1e9, t1 = 1e9;
    var P = [-d[0], d[0], -d[1], d[1]];
    var Q = [a[0] - pad, (w - pad) - a[0], a[1] - pad, (h - pad) - a[1]];
    for (var i = 0; i < 4; i++) {
      if (Math.abs(P[i]) < 1e-9) { if (Q[i] < 0) return [a, b]; continue; }
      var t = Q[i] / P[i];
      if (P[i] < 0) { if (t > t0) t0 = t; } else { if (t < t1) t1 = t; }
    }
    if (t0 >= t1) return [a, b];
    return [add(a, mul(d, t0)), add(a, mul(d, t1))];
  }
  function fmt(x) { return (Math.round(x * 100) / 100).toString(); }

  // ---- generic draggable canvas ----
  function mountGeo(host, cfg) {
    if (!host) return;
    // Frames default to origin 0,0 but may start negative, giving figures that
    // expand as you drag (Pythagoras' squares) somewhere to expand into.
    var vx = cfg.vx || 0, vy = cfg.vy || 0;
    var wrap = document.createElement("div");
    wrap.className = "geo-widget";
    wrap.innerHTML =
      '<div class="geo-title">' + (cfg.title || "Play with it") + "</div>" +
      '<svg viewBox="' + vx + " " + vy + " " + cfg.w + " " + cfg.h + '" class="geo-svg" role="img"></svg>' +
      '<div class="geo-cap"></div>' +
      // The default hint names the points that can be dragged, so the reader knows which dots move.
      '<div class="geo-hint">' + (cfg.hint || ("Drag " + (function (k) { return k.length > 1 ? k.slice(0, -1).join(", ") + " or " + k[k.length - 1] : k[0] || "the highlighted points"; })(Object.keys(cfg.drag || {})) + "; the caption updates as you go.")) + "</div>";
    host.appendChild(wrap);
    var svg = wrap.querySelector("svg"), cap = wrap.querySelector(".geo-cap");
    var pts = {};
    Object.keys(cfg.init).forEach(function (k) { pts[k] = cfg.init[k].slice(); });
    // A triangle whose vertices move freely is kept from collapsing: a drag that would put A, B
    // and C (nearly) in a line, or two of them on top of each other, stops at the last real
    // triangle, since circumcenters, sine ratios and the like don't exist for a flat one.
    // A widget about the collapse itself (the triangle inequality) sets triangle: null.
    var free = function (k) { return cfg.drag && cfg.drag[k] && !cfg.drag[k].constrain; };
    var tri = cfg.triangle !== undefined ? cfg.triangle : (free("A") && free("B") && free("C") && !free("D") ? ["A", "B", "C"] : null);
    function flat(P) {
      var A = P[tri[0]], B = P[tri[1]], C = P[tri[2]], ab = dist(A, B), bc = dist(B, C), ca = dist(C, A), m = Math.max(ab, bc, ca);
      return Math.min(ab, bc, ca) < 14 || Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0])) < 0.05 * m * m;
    }

    function redraw() {
      var res = cfg.render(pts);
      var handles = "";
      Object.keys(cfg.drag || {}).forEach(function (name) {
        if (!pts[name]) return;
        handles += '<circle cx="' + r1(pts[name][0]) + '" cy="' + r1(pts[name][1]) + '" r="11" class="geo-handle" data-pt="' + name + '"/>';
      });
      svg.innerHTML = res.body + handles;
      cap.innerHTML = res.caption || "";
    }
    redraw();
    var dragging = null;
    function toSvg(e) {
      var pt = svg.createSVGPoint(), t = (e.touches && e.touches[0]) || e;
      pt.x = t.clientX; pt.y = t.clientY;
      var m = svg.getScreenCTM(); if (!m) return null;
      var l = pt.matrixTransform(m.inverse()); return [l.x, l.y];
    }
    svg.addEventListener("pointerdown", function (e) {
      var h = e.target.closest && e.target.closest(".geo-handle"); if (!h) return;
      dragging = h.getAttribute("data-pt"); try { svg.setPointerCapture(e.pointerId); } catch (_) {} e.preventDefault();
    });
    svg.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var xy = toSvg(e); if (!xy) return;
      var d = cfg.drag[dragging];
      xy = [Math.max(vx + 10, Math.min(vx + cfg.w - 10, xy[0])),
            Math.max(vy + 10, Math.min(vy + cfg.h - 10, xy[1]))];
      if (d && d.constrain) xy = d.constrain(xy, pts);
      if (tri && tri.indexOf(dragging) >= 0) { var next = {}; tri.forEach(function (k) { next[k] = pts[k]; }); next[dragging] = xy; if (flat(next)) return; }
      // A drag that would leave the case the widget is about (corners in order around a circle, a point
      // inside its triangle) stops at the last position where what the caption says is true.
      if (cfg.valid) { var moved = {}; Object.keys(pts).forEach(function (k) { moved[k] = pts[k]; }); moved[dragging] = xy; if (!cfg.valid(moved)) return; }
      pts[dragging] = xy; redraw();
    });
    function end(e) { if (dragging) { try { svg.releasePointerCapture(e.pointerId); } catch (_) {} dragging = null; } }
    svg.addEventListener("pointerup", end);
    svg.addEventListener("pointercancel", end);
    svg.addEventListener("lostpointercapture", end);
  }

  // ---------- Simson line ----------
  W["simson-line"] = { mount: function (host) {
    var A = [130, 70], B = [70, 275], C = [355, 255];
    var cen = circum(A, B, C), r = dist(cen, A);
    mountGeo(host, {
      title: "Simson line",
      hint: "Drag P around the circle, or move the triangle.",
      w: 430, h: 340,
      init: { A: A, B: B, C: C, P: projectToCircle([400, 120], cen, r) },
      drag: {
        A: {}, B: {}, C: {},
        P: { constrain: function (xy, p) { var c = circum(p.A, p.B, p.C); return projectToCircle(xy, c, dist(c, p.A)); } }
      },
      render: function (p) {
        var c = circum(p.A, p.B, p.C), rr = dist(c, p.A);
        p.P = projectToCircle(p.P, c, rr);
        var fa = foot(p.P, p.B, p.C), fb = foot(p.P, p.C, p.A), fc = foot(p.P, p.A, p.B);
        var e = lineSpan(fa, fb, 430, 340);
        var body =
          circ(c, rr, "gc") + polyS([p.A, p.B, p.C], "gtri") +
          seg(p.P, fa, "gl-dash") + seg(p.P, fb, "gl-dash") + seg(p.P, fc, "gl-dash") +
          seg(e[0], e[1], "gl-acc") +
          dotS(fa, "gd-gold", 3.5) + dotS(fb, "gd-gold", 3.5) + dotS(fc, "gd-gold", 3.5) +
          dotS(p.A, "gd") + dotS(p.B, "gd") + dotS(p.C, "gd") + dotS(p.P, "gd-acc", 5) +
          lbl(p.A, c, "A") + lbl(p.B, c, "B") + lbl(p.C, c, "C") + lbl(p.P, c, "P", "gt-acc");
        return { body: body, caption: "The three feet (gold) of the perpendiculars from P to the sides are always collinear, on the <b>Simson line</b> of P." };
      }
    });
  } };

  // ---------- Nine-point circle ----------
  W["nine-point-circle"] = { mount: function (host) {
    mountGeo(host, {
      title: "Nine-point circle",
      hint: "Drag the vertices.",
      w: 430, h: 350,
      init: { A: [150, 65], B: [70, 285], C: [365, 250] },
      drag: { A: {}, B: {}, C: {} },
      render: function (p) {
        var O = circum(p.A, p.B, p.C), H = ortho(p.A, p.B, p.C), N = mid(O, H), R = dist(O, p.A) / 2;
        var Ma = mid(p.B, p.C), Mb = mid(p.C, p.A), Mc = mid(p.A, p.B);
        var Fa = foot(p.A, p.B, p.C), Fb = foot(p.B, p.C, p.A), Fc = foot(p.C, p.A, p.B);
        var Ea = mid(p.A, H), Eb = mid(p.B, H), Ec = mid(p.C, H);
        var body =
          circ(N, R, "gc-acc") + polyS([p.A, p.B, p.C], "gtri") +
          seg(p.A, Fa, "gl-dash") + seg(p.B, Fb, "gl-dash") + seg(p.C, Fc, "gl-dash") +
          [Ma, Mb, Mc].map(function (q) { return dotS(q, "gd-acc", 3.5); }).join("") +
          [Fa, Fb, Fc].map(function (q) { return dotS(q, "gd-gold", 3.5); }).join("") +
          [Ea, Eb, Ec].map(function (q) { return dotS(q, "gd-grn", 3.5); }).join("") +
          dotS(p.A, "gd") + dotS(p.B, "gd") + dotS(p.C, "gd") +
          lbl(p.A, N, "A") + lbl(p.B, N, "B") + lbl(p.C, N, "C");
        return { body: body, caption: "Side midpoints (blue), altitude feet (gold) and Euler points (green): all <b>nine</b> lie on one circle of radius R/2 = " + fmt(R) + "." };
      }
    });
  } };

  // ---------- Euler line ----------
  W["euler-line-ratio"] = { mount: function (host) {
    mountGeo(host, {
      title: "Euler line",
      hint: "Drag the vertices.",
      w: 430, h: 350,
      init: { A: [160, 60], B: [70, 285], C: [370, 250] },
      drag: { A: {}, B: {}, C: {} },
      render: function (p) {
        var O = circum(p.A, p.B, p.C), G = centroid(p.A, p.B, p.C), H = ortho(p.A, p.B, p.C);
        var e = lineSpan(O, H, 430, 350);
        var og = dist(O, G), gh = dist(G, H);
        var body =
          polyS([p.A, p.B, p.C], "gtri") + seg(e[0], e[1], "gl-acc") +
          dotS(O, "gd-acc", 4.5) + dotS(G, "gd-gold", 4.5) + dotS(H, "gd-grn", 4.5) +
          dotS(p.A, "gd") + dotS(p.B, "gd") + dotS(p.C, "gd") +
          lbl(O, G, "O", "gt-acc") + lbl(H, G, "H", "gt-grn") + txt(add(G, [8, -8]), "G", "gt-gold");
        return { body: body, caption: "Circumcenter O, centroid G, orthocenter H are collinear, with OG : GH = 1 : 2 (here " + fmt(og) + " : " + fmt(gh) + " ≈ 1 : " + fmt(gh / (og || 1)) + ")." };
      }
    });
  } };

  // ---------- Symmedians & the Lemoine point ----------
  W["lemoine-point"] = { mount: function (host) {
    mountGeo(host, {
      title: "Symmedians and the Lemoine point",
      hint: "Drag the vertices. Watch the two ratios stay locked together.",
      w: 430, h: 350,
      init: { A: [175, 58], B: [62, 288], C: [372, 268] },
      drag: { A: {}, B: {}, C: {} },
      render: function (p) {
        var a = dist(p.B, p.C), b = dist(p.A, p.C), c = dist(p.A, p.B);
        var w = a * a + b * b + c * c;
        var K = [(a * a * p.A[0] + b * b * p.B[0] + c * c * p.C[0]) / w,
                 (a * a * p.A[1] + b * b * p.B[1] + c * c * p.C[1]) / w];
        var Sa = add(p.B, mul(sub(p.C, p.B), (c * c) / (b * b + c * c)));
        var Sb = add(p.C, mul(sub(p.A, p.C), (a * a) / (c * c + a * a)));
        var Sc = add(p.A, mul(sub(p.B, p.A), (b * b) / (a * a + b * b)));
        var M = mid(p.B, p.C);
        var Fa = foot(K, p.B, p.C), Fb = foot(K, p.C, p.A), Fc = foot(K, p.A, p.B);
        var da = dist(K, Fa), db = dist(K, Fb), dc = dist(K, Fc);
        var body =
          polyS([p.A, p.B, p.C], "gtri") +
          seg(p.A, M, "gl-gold") +
          seg(p.A, Sa, "gl-acc") + seg(p.B, Sb, "gl-acc") + seg(p.C, Sc, "gl-acc") +
          seg(K, Fa, "gl-dash") + seg(K, Fb, "gl-dash") + seg(K, Fc, "gl-dash") +
          dotS(M, "gd-gold", 3.5) + dotS(Sa, "gd-acc", 3.5) +
          dotS(Fa, "gd", 2.5) + dotS(Fb, "gd", 2.5) + dotS(Fc, "gd", 2.5) +
          dotS(p.A, "gd") + dotS(p.B, "gd") + dotS(p.C, "gd") + dotS(K, "gd-gold", 5) +
          lbl(p.A, K, "A") + lbl(p.B, K, "B") + lbl(p.C, K, "C") +
          txt(add(K, [9, -9]), "K", "gt-gold") + txt(add(M, [2, 18]), "M", "gt-gold");
        var tri = function (x, y, z) { return "1 : " + fmt(y / x) + " : " + fmt(z / x); };
        return { body: body, caption:
          "K's distances to the sides are in ratio " + tri(da, db, dc) +
          ", and the sides a : b : c are in ratio " + tri(a, b, c) +
          ". The A-symmedian splits BC as 1 : " + fmt((b * b) / (c * c)) +
          ", the square of the side ratio 1 : " + fmt(b / c) +
          "; the median M splits it 1 : 1." };
      }
    });
  } };

  // ---------- Power of a point ----------
  // The whole point of the card is that the power belongs to P, not to any line, so
  // the widget has to make that visible while standing still, not only while dragging.
  // Three changes carry that: D is constrained to the circle so it reads as rotating
  // the secant rather than wandering; OP and r are drawn so the |PO| minus r squared
  // half of the caption has a picture; and a fan of ghost secants through P is drawn
  // at rest, every one of them landing on the same product.
  W["power-of-a-point"] = { mount: function (host) {
    var cen = [215, 175], r = 115;
    mountGeo(host, {
      title: "Power of a point",
      hint: "Drag P to move the point; drag D to swing the secant around it.",
      w: 430, h: 350,
      init: { P: [372, 296], D: [120, 90] },
      drag: {
        P: {},
        // Keeping D on the circle turns a wandering dot into a rotation handle.
        D: { constrain: function (xy) { return projectToCircle(xy, cen, r); } }
      },
      render: function (p) {
        var d = dist(p.P, cen);
        var power = Math.abs(d * d - r * r);
        var inside = d < r;
        var body = circ(cen, r, "gc");

        // Ghost secants: the invariance, visible at rest. Each spoke is a chord of the
        // circle through P, so every one of them realizes the same product.
        for (var k = 0; k < 6; k++) {
          var ang = Math.PI * k / 6 + 0.22;
          var gi = circleLine(cen, r, p.P, add(p.P, [Math.cos(ang) * 40, Math.sin(ang) * 40]));
          if (gi) { var ge = lineSpan(gi[0], gi[1], 430, 350); body += seg(ge[0], ge[1], "gl"); }
        }

        // OP and the radius, so the OP^2 - r^2 side of the caption is drawn, not asserted.
        body += seg(cen, p.P, "gl-dash");
        var rEnd = add(cen, mul(norm(sub(p.P, cen)), r));
        body += seg(cen, rEnd, "gl-gold") + txt(mid(cen, rEnd), "r", "gt-gold");
        body += dotS(cen, "gd", 2.5) + txt(add(cen, [-2, -10]), "O");

        var cap;
        var ints = circleLine(cen, r, p.P, p.D);
        if (ints) {
          var X = ints[0], Y = ints[1], e = lineSpan(X, Y, 430, 350);
          var pxpy = dist(p.P, X) * dist(p.P, Y);
          body += seg(e[0], e[1], "gl-acc") + dotS(X, "gd-gold", 4) + dotS(Y, "gd-gold", 4) +
            txt(add(X, [7, -7]), "X", "gt-gold") + txt(add(Y, [7, -7]), "Y", "gt-gold");
          cap = "PX · PY = <b>" + fmt(pxpy) + "</b> &nbsp;=&nbsp; |OP² − r²| = <b>" + fmt(power) + "</b>. " +
            "Swing the secant with D: the two lengths trade off, the product does not move.";
        } else {
          cap = "The secant missed the circle. Drag D back around the rim.";
        }

        // Outside the circle the tangent is real, and PT^2 is the power directly, which
        // is the form the write-up calls the most used. Inside, say so instead of hiding it.
        if (!inside) {
          var tl = Math.sqrt(power);
          var half = Math.acos(Math.min(1, r / d));
          var base = Math.atan2(p.P[1] - cen[1], p.P[0] - cen[0]);
          var T = [cen[0] + r * Math.cos(base + half), cen[1] + r * Math.sin(base + half)];
          body += seg(p.P, T, "gl-grn") + dotS(T, "gd-grn", 4) + txt(add(T, [8, 6]), "T", "gt");
          cap += " Tangent: PT = <b>" + fmt(tl) + "</b>, and PT² = <b>" + fmt(tl * tl) + "</b> is the power itself.";
        } else {
          cap += " With P inside, the signed power OP² − r² = <b>−" + fmt(power) + "</b> is negative and no tangent exists.";
        }

        body += dotS(p.P, "gd-acc", 5) + txt(add(p.P, [11, 5]), "P", "gt-acc") +
          dotS(p.D, "gd", 3.5) + txt(add(p.D, [9, -7]), "D", "gt");
        return { body: body, caption: cap };
      }
    });
  } };

  // ---------- Inscribed angle ----------
  W["inscribed-angle-theorem"] = { mount: function (host) {
    var cen = [215, 185], r = 130;
    function onC(a) { return [cen[0] + r * Math.cos(a), cen[1] + r * Math.sin(a)]; }
    function angAt(V, X, Y) { var a = sub(X, V), b = sub(Y, V); var c = dot(a, b) / ((len(a) * len(b)) || 1); return Math.acos(Math.max(-1, Math.min(1, c))) * 180 / Math.PI; }
    mountGeo(host, {
      title: "Inscribed angle",
      hint: "Drag P around the arc.",
      w: 430, h: 360,
      init: { A: onC(Math.PI * 0.86), B: onC(Math.PI * 0.14), P: onC(-Math.PI * 0.5) },
      drag: {
        A: { constrain: function (xy) { return projectToCircle(xy, cen, r); } },
        B: { constrain: function (xy) { return projectToCircle(xy, cen, r); } },
        P: { constrain: function (xy) { return projectToCircle(xy, cen, r); } }
      },
      render: function (p) {
        p.A = projectToCircle(p.A, cen, r); p.B = projectToCircle(p.B, cen, r); p.P = projectToCircle(p.P, cen, r);
        var insc = angAt(p.P, p.A, p.B), centr = angAt(cen, p.A, p.B);
        // P sees the arc AB that doesn't contain it. When P and O are on opposite sides of chord AB,
        // that is the major arc, whose central angle is the reflex one, 360° − ∠AOB.
        var side = function (X) { return (p.B[0] - p.A[0]) * (X[1] - p.A[1]) - (p.B[1] - p.A[1]) * (X[0] - p.A[0]); };
        var major = side(p.P) * side(cen) < 0, arc = major ? 360 - centr : centr;
        var degenerate = dist(p.A, p.B) < 12 || dist(p.P, p.A) < 12 || dist(p.P, p.B) < 12;
        var body = circ(cen, r, "gc") +
          seg(p.P, p.A, "gl-acc") + seg(p.P, p.B, "gl-acc") +
          seg(cen, p.A, "gl-dash") + seg(cen, p.B, "gl-dash") + seg(p.A, p.B, "gl") +
          dotS(cen, "gd", 2.5) + dotS(p.A, "gd-gold", 4) + dotS(p.B, "gd-gold", 4) + dotS(p.P, "gd-acc", 5) +
          lbl(p.A, cen, "A") + lbl(p.B, cen, "B") + lbl(p.P, cen, "P", "gt-acc") + txt(add(cen, [8, 4]), "O");
        var caption = degenerate ? "P, A and B need to be three different points on the circle for ∠APB to be an inscribed angle. Drag them apart."
          : "∠APB = <b>" + fmt(insc) + "°</b> = ½ · " + (major ? "(360° − ∠AOB) = ½ · (360° − " + fmt(centr) + "°) = ½ · " + fmt(arc) + "°, half the arc AB on the far side from P." : "∠AOB = ½ · " + fmt(centr) + "°.") +
            " Move P along its arc and the inscribed angle stays put; cross A or B and it becomes " + fmt(180 - insc) + "°.";
        return { body: body, caption: caption };
      }
    });
  } };

  // ---------- Shoelace area (draggable polygon) ----------
  W["shoelace-formula"] = { mount: function (host) {
    function area(v) { var s = 0; for (var i = 0; i < v.length; i++) { var j = (i + 1) % v.length; s += v[i][0] * v[j][1] - v[j][0] * v[i][1]; } return Math.abs(s) / 2; }
    var init = { P0: [90, 90], P1: [330, 70], P2: [370, 250], P3: [210, 300], P4: [80, 240] };
    var drag = {}; Object.keys(init).forEach(function (k) { drag[k] = {}; });
    mountGeo(host, {
      title: "Shoelace area",
      hint: "Drag any vertex.",
      w: 440, h: 340,
      init: init, drag: drag,
      render: function (p) {
        var v = ["P0", "P1", "P2", "P3", "P4"].map(function (k) { return p[k]; });
        var body = polyS(v, "gtri-fill") + v.map(function (q) { return dotS(q, "gd-acc", 4.5); }).join("");
        // The formula gives the area only for a simple polygon. Once two edges cross, lobes traced in
        // opposite directions cancel, so the caption says what the number then is.
        var cross = function (a, b, c) { return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); };
        var meets = function (a, b, c, d) { return cross(a, b, c) * cross(a, b, d) < 0 && cross(c, d, a) * cross(c, d, b) < 0; };
        var crossed = false;
        for (var i = 0; i < 5; i++) for (var j = i + 2; j < 5; j++) if (!(i === 0 && j === 4) && meets(v[i], v[(i + 1) % 5], v[j], v[(j + 1) % 5])) crossed = true;
        return { body: body, caption: crossed
          ? "Two edges cross, so this is not a simple polygon. ½ |Σ (xᵢyᵢ₊₁ − xᵢ₊₁yᵢ)| = <b>" + fmt(area(v)) + "</b> px² is now a signed total: lobes traced in opposite directions subtract, so it is not the shaded area. Drag a vertex back to uncross the edges."
          : "Area = ½ |Σ (xᵢyᵢ₊₁ − xᵢ₊₁yᵢ)| = <b>" + fmt(area(v) / 1) + "</b> px² (drag to reshape)." };
      }
    });
  } };

  // ===== shared helpers for the batch below =====
  var U = 44;                                              // px per "unit" for readable numbers
  function uL(px) { return Math.round(px / U * 100) / 100; }
  function uA(px2) { return Math.round(px2 / (U * U) * 100) / 100; }
  function angleDeg(V, X, Y) { var u = sub(X, V), w = sub(Y, V); var c = dot(u, w) / ((len(u) * len(w)) || 1); return Math.acos(Math.max(-1, Math.min(1, c))) * 180 / Math.PI; }
  function sarea(v) { var s = 0; for (var i = 0; i < v.length; i++) { var j = (i + 1) % v.length; s += v[i][0] * v[j][1] - v[j][0] * v[i][1]; } return s / 2; }
  function incenter(A, B, C) { var a = dist(B, C), b = dist(C, A), c = dist(A, B), s = a + b + c || 1; return [(a * A[0] + b * B[0] + c * C[0]) / s, (a * A[1] + b * B[1] + c * C[1]) / s]; }
  function squareOn(P, Q, away) { var d = sub(Q, P), L = len(d), n = norm(perp(d)), m = mid(P, Q); if (dist(add(m, n), away) < dist(sub(m, n), away)) n = mul(n, -1); return [P, Q, add(Q, mul(n, L)), add(P, mul(n, L))]; }
  function arrowAcc(a, b, cls) { var d = norm(sub(b, a)), n = perp(d), bk = sub(b, mul(d, 11)); return seg(a, b, cls || "gl-acc") + '<polygon points="' + r1(b[0]) + "," + r1(b[1]) + " " + r1(bk[0] + n[0] * 5) + "," + r1(bk[1] + n[1] * 5) + " " + r1(bk[0] - n[0] * 5) + "," + r1(bk[1] - n[1] * 5) + '" class="gd-acc"/>'; }

  // ---------- Pythagorean theorem (squares on the sides) ----------
  // The label of a square drawn on segment PQ: just inside the square, beside PQ's midpoint.
  function sqLabel(sq, P, Q, s, cls) {
    var m = mid(P, Q), far = mid(sq[2], sq[3]), d = sub(far, m), n = len(d) || 1, k = Math.min(20, n / 2);
    return txt(add(add(m, [d[0] / n * k, d[1] / n * k]), [0, 4]), s, cls);
  }
  W["pythagorean-theorem"] = { mount: function (host) {
    var C = [165, 250];
    mountGeo(host, {
      title: "Pythagoras",
      hint: "Drag A along the bottom leg and B along the side leg. The squares may run past the edge of the frame; the sums stay exact.",
      vx: -15, vy: -90, w: 520, h: 525,
      init: { A: [280, 250], B: [165, 145] },
      // Each vertex slides along its own leg anywhere inside the frame, not only where all three
      // squares still fit: the frame clips the squares, and the caption carries the numbers.
      drag: { A: { constrain: function (xy) { return [Math.max(195, xy[0]), 250]; } }, B: { constrain: function (xy) { return [165, Math.min(220, xy[1])]; } } },
      render: function (p) {
        var a = len(sub(p.A, C)), b = len(sub(p.B, C)), c = len(sub(p.A, p.B));
        var sqA = squareOn(C, p.A, p.B), sqB = squareOn(C, p.B, p.A), sqC = squareOn(p.A, p.B, C);
        var body = polyS(sqA, "gtri-fill") + polyS(sqB, "gfill-grn") + polyS(sqC, "gfill-gold") +
          polyS([C, p.A, p.B], "gtri") +
          // Each square's label sits just inside it, beside its side of the triangle, so it stays
          // in view when the square runs past the frame.
          sqLabel(sqA, C, p.A, "a²", "gt-acc") + sqLabel(sqB, C, p.B, "b²", "gt-grn") + sqLabel(sqC, p.A, p.B, "c²", "gt-gold") +
          dotS(C, "gd") + dotS(p.A, "gd-acc") + dotS(p.B, "gd-acc") + txt(add(C, [-16, 6]), "C") +
          txt(add(p.A, [-6, -15]), "A") + txt(add(p.B, [-16, -8]), "B");
        return { body: body, caption: "a² + b² = " + uA(a * a) + " + " + uA(b * b) + " = <b>" + uA(a * a + b * b) + "</b> &nbsp;=&nbsp; c² = <b>" + uA(c * c) + "</b> (blue + green = gold)." };
      }
    });
  } };

  // ---------- Triangle inequality ----------
  W["triangle-inequality"] = { mount: function (host) {
    mountGeo(host, {
      title: "Triangle inequality",
      hint: "Flatten it and watch.",
      w: 420, h: 320,
      init: { A: [210, 60], B: [80, 250], C: [340, 250] },
      drag: { A: {}, B: {}, C: {} }, triangle: null,
      render: function (p) {
        var a = dist(p.B, p.C), b = dist(p.C, p.A), c = dist(p.A, p.B);
        var sides = [["a", a], ["b", b], ["c", c]].sort(function (x, y) { return y[1] - x[1]; });
        var longest = sides[0], other = uL(sides[1][1]) + uL(sides[2][1]);
        var ok = sides[1][1] + sides[2][1] > sides[0][1] + 1e-9;
        var body = polyS([p.A, p.B, p.C], ok ? "gtri-fill" : "gfill-none") +
          txt(add(mid(p.B, p.C), [0, 18]), "a", "gt") + txt(add(mid(p.C, p.A), [10, 0]), "b", "gt") + txt(add(mid(p.A, p.B), [-14, 0]), "c", "gt") +
          dotS(p.A, "gd-acc") + dotS(p.B, "gd-acc") + dotS(p.C, "gd-acc");
        return { body: body, caption: "Longest side " + longest[0] + " = <b>" + uL(longest[1]) + "</b>; the other two sum to <b>" + Math.round(other * 100) / 100 + "</b>. " + (ok ? "Since the two shorter sides still out-reach the longest, they close up into a triangle." : "They can no longer reach across: the triangle collapses.") };
      }
    });
  } };

  // ---------- Law of sines ----------
  W["law-of-sines"] = { mount: function (host) {
    mountGeo(host, {
      title: "Law of sines",
      w: 420, h: 360,
      init: { A: [220, 70], B: [110, 280], C: [330, 250] },
      drag: { A: {}, B: {}, C: {} },
      render: function (p) {
        var O = circum(p.A, p.B, p.C), R = dist(O, p.A);
        var a = dist(p.B, p.C);
        var Ang = angleDeg(p.A, p.B, p.C);
        var ratio = a / Math.sin(Ang * Math.PI / 180);
        var body = circ(O, R, "gc") + polyS([p.A, p.B, p.C], "gtri") +
          dotS(O, "gd", 2.5) + dotS(p.A, "gd-acc") + dotS(p.B, "gd-acc") + dotS(p.C, "gd-acc") +
          lbl(p.A, O, "A") + lbl(p.B, O, "B") + lbl(p.C, O, "C") + txt(add(O, [7, 4]), "O");
        return { body: body, caption: "a / sin A = " + uL(a) + " / sin " + fmt(Ang) + "° = <b>" + uL(ratio) + "</b> &nbsp;=&nbsp; 2R = <b>" + uL(2 * R) + "</b>, and the same holds for b and c." };
      }
    });
  } };

  // ---------- Law of cosines ----------
  W["law-of-cosines"] = { mount: function (host) {
    mountGeo(host, {
      title: "Law of cosines",
      w: 420, h: 340,
      init: { A: [110, 90], B: [330, 110], C: [180, 280] },
      drag: { A: {}, B: {}, C: {} },
      render: function (p) {
        var a = dist(p.C, p.B), b = dist(p.C, p.A), c = dist(p.A, p.B);
        var Cang = angleDeg(p.C, p.A, p.B);
        var rhs = a * a + b * b - 2 * a * b * Math.cos(Cang * Math.PI / 180);
        var body = polyS([p.A, p.B, p.C], "gtri") + seg(p.C, p.A, "gl-acc") + seg(p.C, p.B, "gl-acc") +
          dotS(p.A, "gd-acc") + dotS(p.B, "gd-acc") + dotS(p.C, "gd-gold", 5) +
          lbl(p.A, p.C, "A") + lbl(p.B, p.C, "B") + lbl(p.C, mid(p.A, p.B), "C", "gt-gold");
        return { body: body, caption: "c² = a² + b² − 2ab·cos C = " + uA(a * a) + " + " + uA(b * b) + " − 2ab·cos " + fmt(Cang) + "° = <b>" + uA(rhs) + "</b> &nbsp;=&nbsp; c² = <b>" + uA(c * c) + "</b>." };
      }
    });
  } };

  // ---------- Heron's formula ----------
  W["herons-formula"] = { mount: function (host) {
    mountGeo(host, {
      title: "Heron's formula",
      hint: "Drag the vertices.",
      w: 420, h: 320,
      init: { A: [200, 70], B: [90, 260], C: [340, 240] },
      drag: { A: {}, B: {}, C: {} },
      render: function (p) {
        var a = dist(p.B, p.C), b = dist(p.C, p.A), c = dist(p.A, p.B), s = (a + b + c) / 2;
        var area = Math.sqrt(Math.max(0, s * (s - a) * (s - b) * (s - c)));
        var shoe = Math.abs(sarea([p.A, p.B, p.C]));
        var body = polyS([p.A, p.B, p.C], "gtri-fill") +
          dotS(p.A, "gd-acc") + dotS(p.B, "gd-acc") + dotS(p.C, "gd-acc") +
          txt(add(mid(p.B, p.C), [0, 18]), "a") + txt(add(mid(p.C, p.A), [10, 0]), "b") + txt(add(mid(p.A, p.B), [-14, 0]), "c");
        return { body: body, caption: "s = (a+b+c)/2 = <b>" + uL(s) + "</b>. Area = √(s(s−a)(s−b)(s−c)) = <b>" + uA(area) + "</b>, matching the shoelace area " + uA(shoe) + "." };
      }
    });
  } };

  // ---------- Area = ½ base × height (shear invariance) ----------
  W["triangle-area-standard"] = { mount: function (host) {
    var B = [90, 280], C = [350, 280];
    mountGeo(host, {
      title: "Area = ½ · base · height",
      hint: "Slide the apex.",
      w: 440, h: 320,
      init: { A: [180, 110] },
      drag: { A: {} },
      render: function (p) {
        var f = foot(p.A, B, C), base = dist(B, C), h = dist(p.A, f);
        var body = seg([20, p.A[1]], [420, p.A[1]], "gl-dash") +   // "slide along here" guide
          polyS([p.A, B, C], "gtri-fill") + seg(p.A, f, "gl-acc") +
          seg(B, C, "gl") + dotS(f, "gd", 3) + dotS(B, "gd") + dotS(C, "gd") + dotS(p.A, "gd-acc", 5) +
          txt(add(mid(p.A, f), [8, 0]), "h", "gt-acc") + txt(add(mid(B, C), [0, 18]), "base") + lbl(p.A, f, "A", "gt-acc");
        return { body: body, caption: "Area = ½ · " + uL(base) + " · " + uL(h) + " = <b>" + uA(base * h) + "</b>. Slide A along the dashed line: height (and area) never change." };
      }
    });
  } };

  // ---------- Centroid divides medians 2:1 ----------
  W["centroid-division"] = { mount: function (host) {
    mountGeo(host, {
      title: "Centroid",
      w: 420, h: 340,
      init: { A: [210, 70], B: [90, 280], C: [340, 270] },
      drag: { A: {}, B: {}, C: {} },
      render: function (p) {
        var G = centroid(p.A, p.B, p.C), Ma = mid(p.B, p.C), Mb = mid(p.C, p.A), Mc = mid(p.A, p.B);
        var ag = dist(p.A, G), gm = dist(G, Ma);
        var body = polyS([p.A, p.B, p.C], "gtri") +
          seg(p.A, Ma, "gl-acc") + seg(p.B, Mb, "gl-dash") + seg(p.C, Mc, "gl-dash") +
          dotS(Ma, "gd-gold", 3.5) + dotS(Mb, "gd", 3) + dotS(Mc, "gd", 3) +
          dotS(p.A, "gd-acc") + dotS(p.B, "gd-acc") + dotS(p.C, "gd-acc") + dotS(G, "gd-grn", 5) +
          lbl(p.A, G, "A") + txt(add(G, [8, -8]), "G", "gt-grn") + lbl(Ma, p.A, "M", "gt-gold");
        return { body: body, caption: "On median AM: AG = <b>" + uL(ag) + "</b>, GM = <b>" + uL(gm) + "</b>, a 2 : 1 ratio (AG / GM ≈ " + fmt(ag / (gm || 1)) + "). The centroid cuts every median the same way." };
      }
    });
  } };

  // ---------- Angle bisector theorem ----------
  W["angle-bisector-theorem"] = { mount: function (host) {
    mountGeo(host, {
      title: "Angle bisector",
      w: 420, h: 330,
      init: { A: [210, 60], B: [90, 270], C: [350, 270] },
      drag: { A: {}, B: {}, C: {} },
      render: function (p) {
        var c = dist(p.A, p.B), b = dist(p.A, p.C);
        var D = add(p.B, mul(sub(p.C, p.B), c / (b + c)));
        var bd = dist(p.B, D), dc = dist(D, p.C);
        var body = polyS([p.A, p.B, p.C], "gtri") + seg(p.A, D, "gl-acc") +
          dotS(p.A, "gd-acc") + dotS(p.B, "gd-acc") + dotS(p.C, "gd-acc") + dotS(D, "gd-gold", 4.5) +
          lbl(p.A, D, "A") + lbl(p.B, p.C, "B") + lbl(p.C, p.B, "C") + txt(add(D, [-4, 20]), "D", "gt-gold");
        return { body: body, caption: "BD / DC = " + uL(bd) + " / " + uL(dc) + " = <b>" + fmt(bd / (dc || 1)) + "</b> &nbsp;=&nbsp; AB / AC = " + uL(c) + " / " + uL(b) + " = <b>" + fmt(c / (b || 1)) + "</b>." };
      }
    });
  } };

  // ---------- Ceva's theorem ----------
  W["cevas-theorem"] = { mount: function (host) {
    mountGeo(host, {
      title: "Ceva",
      hint: "Drag P inside the triangle, or a vertex.",
      w: 420, h: 340, valid: function (q) { return inTri(q.P, q.A, q.B, q.C); },
      init: { A: [210, 60], B: [80, 285], C: [355, 275], P: [215, 200] },
      drag: { A: {}, B: {}, C: {}, P: {} },
      render: function (p) {
        var D = lineInt(p.A, p.P, p.B, p.C), E = lineInt(p.B, p.P, p.C, p.A), F = lineInt(p.C, p.P, p.A, p.B);
        var prod = (dist(p.B, D) / (dist(D, p.C) || 1)) * (dist(p.C, E) / (dist(E, p.A) || 1)) * (dist(p.A, F) / (dist(F, p.B) || 1));
        var body = polyS([p.A, p.B, p.C], "gtri") +
          seg(p.A, D, "gl-acc") + seg(p.B, E, "gl-acc") + seg(p.C, F, "gl-acc") +
          dotS(D, "gd-gold", 3.5) + dotS(E, "gd-gold", 3.5) + dotS(F, "gd-gold", 3.5) +
          dotS(p.A, "gd") + dotS(p.B, "gd") + dotS(p.C, "gd") + dotS(p.P, "gd-grn", 5) +
          lbl(p.A, p.P, "A") + lbl(p.B, p.P, "B") + lbl(p.C, p.P, "C") + txt(add(p.P, [8, -6]), "P", "gt-grn");
        return { body: body, caption: "(BD/DC)(CE/EA)(AF/FB) = <b>" + fmt(prod) + "</b> for every point P inside the triangle: the product is 1 exactly when the three cevians concur." };
      }
    });
  } };

  // ---------- Circumcircle ----------
  W["circumradius-area"] = { mount: function (host) {
    mountGeo(host, {
      title: "Circumcircle",
      w: 420, h: 380,
      init: { A: [210, 90], B: [110, 290], C: [330, 260] },
      drag: { A: {}, B: {}, C: {} },
      render: function (p) {
        var O = circum(p.A, p.B, p.C), R = dist(O, p.A);
        var a = dist(p.B, p.C), b = dist(p.C, p.A), c = dist(p.A, p.B), K = Math.abs(sarea([p.A, p.B, p.C]));
        var Rformula = a * b * c / (4 * K || 1);            // = R, in px
        var body = circ(O, R, "gc-acc") + polyS([p.A, p.B, p.C], "gtri") +
          seg(O, p.A, "gl-dash") + dotS(O, "gd-gold", 4.5) +
          dotS(p.A, "gd-acc") + dotS(p.B, "gd-acc") + dotS(p.C, "gd-acc") +
          lbl(p.A, O, "A") + lbl(p.B, O, "B") + lbl(p.C, O, "C") + txt(add(mid(O, p.A), [0, -6]), "R", "gt-gold");
        return { body: body, caption: "R = abc / 4K = <b>" + uL(Rformula) + "</b>, matching the distance from O to each vertex (" + uL(R) + ")." };
      }
    });
  } };

  // ---------- Incircle ----------
  W["inradius-area"] = { mount: function (host) {
    mountGeo(host, {
      title: "Incircle",
      w: 420, h: 360,
      init: { A: [210, 70], B: [100, 290], C: [340, 275] },
      drag: { A: {}, B: {}, C: {} },
      render: function (p) {
        var I = incenter(p.A, p.B, p.C), s = (dist(p.B, p.C) + dist(p.C, p.A) + dist(p.A, p.B)) / 2;
        var K = Math.abs(sarea([p.A, p.B, p.C])), r = K / (s || 1);
        var fa = foot(I, p.B, p.C);
        var body = polyS([p.A, p.B, p.C], "gtri") + circ(I, r, "gc-acc") +
          seg(I, fa, "gl-dash") + dotS(I, "gd-gold", 4.5) + dotS(fa, "gd", 3) +
          dotS(p.A, "gd-acc") + dotS(p.B, "gd-acc") + dotS(p.C, "gd-acc") +
          lbl(p.A, I, "A") + lbl(p.B, I, "B") + lbl(p.C, I, "C") + txt(add(I, [7, 4]), "I", "gt-gold");
        return { body: body, caption: "r = Area / s = " + uA(K) + " / " + uL(s) + " = <b>" + uL(r) + "</b>: the incircle touches all three sides." };
      }
    });
  } };

  // ---------- Orthocenter ----------
  W["orthocenter-properties"] = { mount: function (host) {
    mountGeo(host, {
      title: "Orthocenter",
      w: 420, h: 360,
      init: { A: [200, 80], B: [110, 285], C: [335, 250] },
      drag: { A: {}, B: {}, C: {} },
      render: function (p) {
        var H = ortho(p.A, p.B, p.C), fa = foot(p.A, p.B, p.C), fb = foot(p.B, p.C, p.A), fc = foot(p.C, p.A, p.B);
        var body = polyS([p.A, p.B, p.C], "gtri") +
          seg(p.A, fa, "gl-acc") + seg(p.B, fb, "gl-acc") + seg(p.C, fc, "gl-acc") +
          dotS(fa, "gd", 3) + dotS(fb, "gd", 3) + dotS(fc, "gd", 3) +
          dotS(p.A, "gd-acc") + dotS(p.B, "gd-acc") + dotS(p.C, "gd-acc") + dotS(H, "gd-gold", 5) +
          lbl(p.A, H, "A") + lbl(p.B, H, "B") + lbl(p.C, H, "C") + txt(add(H, [8, -6]), "H", "gt-gold");
        return { body: body, caption: "Each altitude runs from a vertex perpendicular to the opposite side; all three cross at the orthocenter H (which leaves the triangle when it turns obtuse)." };
      }
    });
  } };

  // ---------- Viviani's theorem ----------
  W["vivianis-theorem"] = { mount: function (host) {
    var side = 170, h = side * Math.sqrt(3) / 2;
    var A = [210, 78], B = [210 - side / 2, 78 + h], C = [210 + side / 2, 78 + h];
    // Signed distance to a side: positive on the same side of that line as the opposite vertex,
    // negative beyond it. With that sign the three distances sum to the altitude for EVERY point
    // of the plane, because [PAB] + [PBC] + [PCA] = [ABC] holds as signed areas. That is the half
    // of the theorem this widget used to hide: it clamped P back inside, so the outside cases
    // were unreachable and the constant sum looked like a property of interior points only.
    function signed(P, U, V, opp) {
      var d = dist(P, foot(P, U, V)), sp = sarea([U, V, P]), so = sarea([U, V, opp]);
      return sp === 0 ? 0 : ((sp > 0) === (so > 0) ? d : -d);
    }
    mountGeo(host, {
      title: "Viviani",
      hint: "Drag P anywhere, inside or outside.",
      w: 420, h: 320,
      init: { P: [210, 170] },
      drag: { P: { constrain: function (xy) {
        // keep P on the canvas, but no longer inside the triangle
        return [Math.max(14, Math.min(406, xy[0])), Math.max(14, Math.min(306, xy[1]))];
      } } },
      render: function (p) {
        var legs = [[A, B, C], [B, C, A], [C, A, B]].map(function (t) {
          var F = foot(p.P, t[0], t[1]), ab = sub(t[1], t[0]);
          // where the foot falls along the side: t in [0,1] means on the segment itself
          var u = dot(sub(F, t[0]), ab) / (dot(ab, ab) || 1);
          return { U: t[0], V: t[1], foot: F, along: u, d: signed(p.P, t[0], t[1], t[2]) };
        });
        var body = polyS([A, B, C], "gtri-fill");
        legs.forEach(function (L) {
          // When P is outside, the perpendicular meets the side's EXTENSION, not the side. Draw
          // that extension dashed and overshoot the foot slightly, so the figure shows what the
          // distance is actually measured to -- without it a red leg appears to end in mid-air.
          if (L.along < 0 || L.along > 1) {
            var near = L.along < 0 ? L.U : L.V;
            var out = add(L.foot, mul(norm(sub(L.foot, near)), 12));
            body += seg(near, out, "gl-dash");
          }
          // right-angle bracket at the foot: one arm to P, the other along the side line toward
          // its farther end, which keeps the arm on the drawn part whether the foot is on the
          // segment or out on the extension
          var far = dist(L.foot, L.U) > dist(L.foot, L.V) ? L.U : L.V;
          body += rAngle(L.foot, p.P, far, 7) +
                  seg(p.P, L.foot, L.d < 0 ? "gl-red" : "gl-acc") +
                  dotS(L.foot, L.d < 0 ? "gd" : "gd-acc", 2.6);
        });
        body += dotS(p.P, "gd-gold", 5) + txt(add(p.P, [8, -6]), "P", "gt-gold") +
                txt(add(A, [-4, -10]), "A", "gt") + txt(add(B, [-14, 14]), "B", "gt") +
                txt(add(C, [8, 14]), "C", "gt");
        var neg = legs.filter(function (L) { return L.d < 0; }).length;
        var term = function (d) { return d < 0 ? "(" + uL(d) + ")" : "" + uL(d); };
        var note = neg === 0 ? "P is inside, so all three count positive"
                 : neg === 1 ? "P is across one side, so that distance counts negative"
                 : "P is past a vertex, so two distances count negative";
        return { body: body,
          caption: "d\u2081 + d\u2082 + d\u2083 = " + term(legs[0].d) + " + " + term(legs[1].d) +
                   " + " + term(legs[2].d) + " = <b>" + uL(legs[0].d + legs[1].d + legs[2].d) +
                   "</b> = the triangle&rsquo;s height. " + note + "." };
      }
    });
  } };

  // ---------- Vector dot product ----------
  W["vector-dot-product"] = { mount: function (host) {
    var O = [210, 210];
    mountGeo(host, {
      title: "Dot product",
      w: 420, h: 380,
      init: { A: [340, 130], B: [150, 90] },
      drag: { A: {}, B: {} },
      render: function (p) {
        var a = sub(p.A, O), b = sub(p.B, O);
        var d = dot(a, b), th = angleDeg(O, p.A, p.B);
        var body = seg([20, 210], [400, 210], "gl-ax") + seg([210, 30], [210, 370], "gl-ax") +
          arrowAcc(O, p.A) + arrowAcc(O, p.B, "gl-acc") +
          txt(add(p.A, [8, 0]), "a", "gt-acc") + txt(add(p.B, [8, 0]), "b", "gt-acc") + dotS(O, "gd", 3);
        return { body: body, caption: "a · b = <b>" + uA(d) + "</b> &nbsp;=&nbsp; |a||b| cos θ = " + uL(len(a)) + " · " + uL(len(b)) + " · cos " + fmt(th) + "° = <b>" + uA(len(a) * len(b) * Math.cos(th * Math.PI / 180)) + "</b>. " + (th < 87 ? "Positive → the angle is acute." : th > 93 ? "Negative → the angle is obtuse." : "≈ 0 → the vectors are (nearly) perpendicular.") };
      }
    });
  } };

  // ---------- Reflection / shortest path ----------
  W["reflect-across-the-line"] = { mount: function (host) {
    var my = 300;
    mountGeo(host, {
      title: "Shortest reflected path",
      hint: "Drag A and B; both stay on the same side of the mirror line.",
      w: 440, h: 360,
      init: { A: [110, 120], B: [340, 180] },
      drag: { A: { constrain: function (xy) { return [xy[0], Math.min(xy[1], my - 20)]; } }, B: { constrain: function (xy) { return [xy[0], Math.min(xy[1], my - 20)]; } } },
      render: function (p) {
        var Bp = [p.B[0], 2 * my - p.B[1]];
        var X = lineInt(p.A, Bp, [0, my], [440, my]);
        var body = seg([20, my], [420, my], "gl") +
          seg(p.A, X, "gl-acc") + seg(X, p.B, "gl-acc") + seg(X, Bp, "gl-dash") +
          dotS(p.A, "gd-acc", 5) + dotS(p.B, "gd-acc", 5) + dotS(Bp, "gd-gold", 4) + dotS(X, "gd-grn", 4.5) +
          txt(add(p.A, [-6, -12]), "A", "gt-acc") + txt(add(p.B, [8, -8]), "B", "gt-acc") + txt(add(Bp, [8, 6]), "B′", "gt-gold") + txt(add(X, [0, 22]), "X", "gt-grn") + txt([360, my - 8], "mirror");
        return { body: body, caption: "Reflect B to B′ across the line. The straight segment A→B′ crosses at X, and AX + XB = AB′ = <b>" + uL(dist(p.A, Bp)) + "</b>, the shortest path that touches the mirror." };
      }
    });
  } };

  // ---------- British flag theorem ----------
  W["british-flag-theorem"] = { mount: function (host) {
    var A = [90, 90], B = [350, 90], C = [350, 290], D = [90, 290];
    mountGeo(host, {
      title: "British flag theorem",
      hint: "Drag P anywhere.",
      w: 440, h: 380,
      init: { P: [250, 170] },
      drag: { P: {} },
      render: function (p) {
        var pa = dist(p.P, A), pb = dist(p.P, B), pc = dist(p.P, C), pd = dist(p.P, D);
        var body = polyS([A, B, C, D], "gfill-none") +
          seg(p.P, A, "gl-acc") + seg(p.P, C, "gl-acc") + seg(p.P, B, "gl-dash") + seg(p.P, D, "gl-dash") +
          dotS(A, "gd", 3) + dotS(B, "gd", 3) + dotS(C, "gd", 3) + dotS(D, "gd", 3) + dotS(p.P, "gd-gold", 5) +
          txt(add(A, [-16, 0]), "A") + txt(add(B, [8, 0]), "B") + txt(add(C, [8, 0]), "C") + txt(add(D, [-16, 0]), "D") + txt(add(p.P, [8, -6]), "P", "gt-gold");
        return { body: body, caption: "PA² + PC² = " + uA(pa * pa) + " + " + uA(pc * pc) + " = <b>" + uA(pa * pa + pc * pc) + "</b> &nbsp;=&nbsp; PB² + PD² = " + uA(pb * pb) + " + " + uA(pd * pd) + " = <b>" + uA(pb * pb + pd * pd) + "</b> (opposite corners of a rectangle)." };
      }
    });
  } };

  // ---------- Ptolemy's theorem ----------
  W["ptolemys-theorem"] = { mount: function (host) {
    var cen = [215, 200], r = 140;
    mountGeo(host, {
      title: "Ptolemy",
      hint: "Drag the corners; they stay on the circle, in the order A, B, C, D around it.",
      w: 430, h: 400, valid: function (q) { return inOrder([q.A, q.B, q.C, q.D], cen); },
      init: { A: projectToCircle([90, 90], cen, r), B: projectToCircle([340, 90], cen, r), C: projectToCircle([350, 320], cen, r), D: projectToCircle([90, 320], cen, r) },
      drag: {
        A: { constrain: function (xy) { return projectToCircle(xy, cen, r); } },
        B: { constrain: function (xy) { return projectToCircle(xy, cen, r); } },
        C: { constrain: function (xy) { return projectToCircle(xy, cen, r); } },
        D: { constrain: function (xy) { return projectToCircle(xy, cen, r); } }
      },
      render: function (p) {
        p.A = projectToCircle(p.A, cen, r); p.B = projectToCircle(p.B, cen, r); p.C = projectToCircle(p.C, cen, r); p.D = projectToCircle(p.D, cen, r);
        var ac = dist(p.A, p.C), bd = dist(p.B, p.D), ab = dist(p.A, p.B), cd = dist(p.C, p.D), ad = dist(p.A, p.D), bc = dist(p.B, p.C);
        var body = circ(cen, r, "gc") + polyS([p.A, p.B, p.C, p.D], "gtri") +
          seg(p.A, p.C, "gl-acc") + seg(p.B, p.D, "gl-acc") +
          dotS(p.A, "gd-acc") + dotS(p.B, "gd-acc") + dotS(p.C, "gd-acc") + dotS(p.D, "gd-acc") +
          lbl(p.A, cen, "A") + lbl(p.B, cen, "B") + lbl(p.C, cen, "C") + lbl(p.D, cen, "D");
        return { body: body, caption: "AC · BD = " + uL(ac) + " · " + uL(bd) + " = <b>" + uA(ac * bd) + "</b> &nbsp;=&nbsp; AB·CD + AD·BC = <b>" + uA(ab * cd + ad * bc) + "</b> (diagonals vs. opposite sides)." };
      }
    });
  } };

  // ---------- Pick's theorem (lattice) ----------
  W["picks-theorem"] = { mount: function (host) {
    var G = 34, ox = 40, oy = 30, cols = 10, rows = 8;
    function toScreen(l) { return [ox + l[0] * G, oy + l[1] * G]; }
    function toLat(s) { return [Math.round((s[0] - ox) / G), Math.round((s[1] - oy) / G)]; }
    function onSeg(px, py, a, b) { var cr = (b[0] - a[0]) * (py - a[1]) - (b[1] - a[1]) * (px - a[0]); if (cr !== 0) return false; return Math.min(a[0], b[0]) <= px && px <= Math.max(a[0], b[0]) && Math.min(a[1], b[1]) <= py && py <= Math.max(a[1], b[1]); }
    function inPoly(px, py, poly) { var inside = false; for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) { var xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1]; if (((yi > py) !== (yj > py)) && (px < (xj - xi) * (py - yi) / (yj - yi) + xi)) inside = !inside; } return inside; }
    mountGeo(host, {
      title: "Pick's theorem",
      hint: "Drag the corners onto lattice points.",
      w: 420, h: 330,
      init: { P0: toScreen([1, 1]), P1: toScreen([7, 2]), P2: toScreen([8, 5]), P3: toScreen([4, 7]), P4: toScreen([1, 5]) },
      drag: (function () { var d = {}; ["P0", "P1", "P2", "P3", "P4"].forEach(function (k) { d[k] = { constrain: function (xy) { var l = [Math.max(0, Math.min(cols, Math.round((xy[0] - ox) / G))), Math.max(0, Math.min(rows, Math.round((xy[1] - oy) / G)))]; return toScreen(l); } }; }); return d; })(),
      render: function (p) {
        var keys = ["P0", "P1", "P2", "P3", "P4"], poly = keys.map(function (k) { return toLat(p[k]); });
        var grid = "";
        for (var i = 0; i <= cols; i++) for (var j = 0; j <= rows; j++) grid += dotS(toScreen([i, j]), "gd", 1.4);
        var B = 0, I = 0, marks = "";
        for (var x = 0; x <= cols; x++) for (var y = 0; y <= rows; y++) {
          var onB = false;
          for (var e = 0; e < poly.length; e++) { if (onSeg(x, y, poly[e], poly[(e + 1) % poly.length])) { onB = true; break; } }
          if (onB) { B++; marks += dotS(toScreen([x, y]), "gd-gold", 4); }
          else if (inPoly(x, y, poly)) { I++; marks += dotS(toScreen([x, y]), "gd-grn", 4); }
        }
        // The theorem is about a simple polygon: no two edges may cross, touch or run back over each other.
        var turn = function (a, b, c) { return Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])); };
        var simple = true, n = poly.length;
        for (var s = 0; s < n; s++) {
          var a0 = poly[s], a1 = poly[(s + 1) % n], a2 = poly[(s + 2) % n];
          if (!turn(a0, a1, a2) && dot(sub(a0, a1), sub(a2, a1)) >= 0) simple = false;
          for (var t = s + 2; t < n; t++) {
            if (s === 0 && t === n - 1) continue;
            var b0 = poly[t], b1 = poly[(t + 1) % n];
            if (onSeg(b0[0], b0[1], a0, a1) || onSeg(b1[0], b1[1], a0, a1) || onSeg(a0[0], a0[1], b0, b1) || onSeg(a1[0], a1[1], b0, b1) ||
                (turn(a0, a1, b0) * turn(a0, a1, b1) < 0 && turn(b0, b1, a0) * turn(b0, b1, a1) < 0)) simple = false;
          }
        }
        var area = Math.abs(sarea(keys.map(function (k) { return p[k]; }))) / (G * G);
        var body = grid + polyS(keys.map(function (k) { return p[k]; }), "gtri-fill") + marks +
          keys.map(function (k) { return dotS(p[k], "gd-acc", 5); }).join("");
        if (!simple) return { body: body, caption: "Two edges cross or touch, so this is not a simple polygon and Pick&rsquo;s theorem says nothing about it. Drag a corner back to separate them." };
        return { body: body, caption: "Interior I = <b>" + I + "</b> (green), Boundary B = <b>" + B + "</b> (gold). &nbsp; I + B/2 − 1 = <b>" + (I + B / 2 - 1) + "</b> &nbsp;=&nbsp; Area = <b>" + Math.round(area * 100) / 100 + "</b>." };
      }
    });
  } };

  // ===== helpers for the second geometry batch =====
  function rotAbout(c, p, ang) { var d = sub(p, c), cs = Math.cos(ang), sn = Math.sin(ang); return [c[0] + d[0] * cs - d[1] * sn, c[1] + d[0] * sn + d[1] * cs]; }
  function equiApex(P, Q, away) { var a1 = rotAbout(P, Q, Math.PI / 3), a2 = rotAbout(P, Q, -Math.PI / 3); return dist(a1, away) >= dist(a2, away) ? a1 : a2; }

  // ---------- Menelaus' theorem ----------
  W["menelaus-theorem"] = { mount: function (host) {
    var A = [210, 70], B = [80, 285], C = [360, 270];
    mountGeo(host, {
      title: "Menelaus",
      hint: "Drag D and E.",
      w: 430, h: 340,
      init: { D: foot([250, 300], B, C), E: foot([300, 150], C, A) },
      drag: { D: { constrain: function (xy) { return foot(xy, B, C); } }, E: { constrain: function (xy) { return foot(xy, C, A); } } },
      render: function (p) {
        var F = lineInt(p.D, p.E, A, B);
        var e = lineSpan(p.D, p.E, 430, 340);
        var prod = (dist(B, p.D) / (dist(p.D, C) || 1)) * (dist(C, p.E) / (dist(p.E, A) || 1)) * (dist(A, F) / (dist(F, B) || 1));
        var body = polyS([A, B, C], "gtri") + seg(A, B, "gl-dash") +
          seg(e[0], e[1], "gl-acc") +
          dotS(p.D, "gd-gold", 4.5) + dotS(p.E, "gd-gold", 4.5) + dotS(F, "gd-gold", 4.5) +
          dotS(A, "gd") + dotS(B, "gd") + dotS(C, "gd") +
          lbl(A, [210, 200], "A") + lbl(B, [210, 200], "B") + lbl(C, [210, 200], "C") +
          txt(add(p.D, [0, 18]), "D", "gt-gold") + txt(add(p.E, [10, 0]), "E", "gt-gold") + txt(add(F, [-16, 0]), "F", "gt-gold");
        return { body: body, caption: "A line cuts the three sides (extended) at D, E, F: (BD/DC)(CE/EA)(AF/FB) = <b>" + fmt(prod) + "</b> ≈ 1, the transversal companion to Ceva." };
      }
    });
  } };

  // ---------- Varignon's theorem ----------
  W["varignons-theorem"] = { mount: function (host) {
    mountGeo(host, {
      title: "Varignon",
      w: 420, h: 340,
      init: { A: [110, 80], B: [330, 110], C: [360, 280], D: [120, 300] },
      drag: { A: {}, B: {}, C: {}, D: {} },
      render: function (p) {
        var M = [mid(p.A, p.B), mid(p.B, p.C), mid(p.C, p.D), mid(p.D, p.A)];
        var body = polyS([p.A, p.B, p.C, p.D], "gtri") +
          seg(p.A, p.C, "gl-dash") + seg(p.B, p.D, "gl-dash") +
          polyS(M, "gtri-fill") + M.map(function (q) { return dotS(q, "gd-gold", 4); }).join("") +
          [p.A, p.B, p.C, p.D].map(function (q) { return dotS(q, "gd-acc"); }).join("") +
          lbl(p.A, [230, 190], "A") + lbl(p.B, [230, 190], "B") + lbl(p.C, [230, 190], "C") + lbl(p.D, [230, 190], "D");
        var s1 = dist(M[0], M[1]), s3 = dist(M[2], M[3]);
        return { body: body, caption: "Joining the side midpoints of <i>any</i> quadrilateral gives a parallelogram: each side runs parallel to a diagonal and is half its length (opposite sides " + uL(s1) + " = " + uL(s3) + ")." };
      }
    });
  } };

  // ---------- Fermat point ----------
  W["fermat-point"] = { mount: function (host) {
    mountGeo(host, {
      title: "Fermat point",
      hint: "Drag P to minimize PA + PB + PC.",
      w: 420, h: 360,
      init: { A: [200, 70], B: [90, 300], C: [340, 285], P: [200, 210] },
      drag: { A: {}, B: {}, C: {}, P: {} },
      render: function (p) {
        var apexBC = equiApex(p.B, p.C, p.A), apexCA = equiApex(p.C, p.A, p.B);
        var Fp = lineInt(p.A, apexBC, p.B, apexCA), minSum = dist(p.A, apexBC);
        // With an angle of 120° or more, the best point is that vertex itself.
        var wide = [["A", "B", "C"], ["B", "C", "A"], ["C", "A", "B"]].filter(function (v) { return angleDeg(p[v[0]], p[v[1]], p[v[2]]) >= 120; })[0];
        if (wide) { Fp = p[wide[0]]; minSum = dist(Fp, p[wide[1]]) + dist(Fp, p[wide[2]]); }
        var sum = dist(p.P, p.A) + dist(p.P, p.B) + dist(p.P, p.C);
        var body = polyS([p.A, p.B, p.C], "gtri") +
          seg(p.P, p.A, "gl-acc") + seg(p.P, p.B, "gl-acc") + seg(p.P, p.C, "gl-acc") +
          dotS(Fp, "gd-gold", 6) + dotS(p.A, "gd") + dotS(p.B, "gd") + dotS(p.C, "gd") + dotS(p.P, "gd-grn", 5) +
          ["A", "B", "C"].map(function (k) { return lbl(p[k], centroid(p.A, p.B, p.C), k); }).join("") + txt(add(Fp, wide ? [10, 16] : [8, -6]), "F", "gt-gold") + txt(add(p.P, [8, 12]), "P", "gt-grn");
        return { body: body, caption: "PA + PB + PC = <b>" + uL(sum) + "</b>. The minimum is <b>" + uL(minSum) + "</b>, reached at the Fermat point F (gold), " + (wide
          ? "which is the vertex " + wide[0] + " here, because the angle there is 120° or more."
          : "where the three sides subtend 120° each, since every angle of the triangle is under 120°.") };
      }
    });
  } };

  // ---------- Apollonius / median length ----------
  W["apollonius-theorem"] = { mount: function (host) {
    mountGeo(host, {
      title: "Median length",
      w: 420, h: 330,
      init: { A: [210, 70], B: [90, 275], C: [350, 270] },
      drag: { A: {}, B: {}, C: {} },
      render: function (p) {
        var M = mid(p.B, p.C), lhs = dist(p.A, p.B) * dist(p.A, p.B) + dist(p.A, p.C) * dist(p.A, p.C), rhs = 2 * (dist(p.A, M) * dist(p.A, M) + dist(p.B, M) * dist(p.B, M));
        var body = polyS([p.A, p.B, p.C], "gtri") + seg(p.A, M, "gl-acc") +
          dotS(M, "gd-gold", 4) + dotS(p.A, "gd-acc") + dotS(p.B, "gd-acc") + dotS(p.C, "gd-acc") +
          lbl(p.A, M, "A") + lbl(p.B, M, "B") + lbl(p.C, M, "C") + txt(add(M, [0, 18]), "M", "gt-gold");
        return { body: body, caption: "AB² + AC² = <b>" + uA(lhs) + "</b> &nbsp;=&nbsp; 2(AM² + BM²) = <b>" + uA(rhs) + "</b>, where M is the midpoint of BC (median AM)." };
      }
    });
  } };

  // ---------- Stewart's theorem ----------
  W["stewarts-theorem"] = { mount: function (host) {
    var A = [210, 70], B = [80, 285], C = [360, 275];
    mountGeo(host, {
      title: "Stewart's theorem",
      hint: "Drag D along BC.",
      w: 430, h: 340,
      init: { D: add(B, mul(sub(C, B), 0.4)) },
      drag: { D: { constrain: function (xy) { var t = dot(sub(xy, B), sub(C, B)) / (dot(sub(C, B), sub(C, B)) || 1); t = Math.max(0.08, Math.min(0.92, t)); return add(B, mul(sub(C, B), t)); } } },
      render: function (p) {
        var m = dist(B, p.D) / U, n = dist(p.D, C) / U, a = dist(B, C) / U, d = dist(A, p.D) / U, b = dist(C, A) / U, c = dist(A, B) / U;
        var lhs = b * b * m + c * c * n, rhs = a * (d * d + m * n);
        var body = polyS([A, B, C], "gtri") + seg(A, p.D, "gl-acc") +
          dotS(A, "gd") + dotS(B, "gd") + dotS(C, "gd") + dotS(p.D, "gd-gold", 4.5) +
          lbl(A, p.D, "A") + lbl(B, C, "B") + lbl(C, B, "C") + txt(add(p.D, [-4, 20]), "D", "gt-gold") +
          txt(add(mid(B, p.D), [0, 16]), "m") + txt(add(mid(p.D, C), [0, 16]), "n") + txt(add(mid(A, p.D), [8, 0]), "d", "gt-acc");
        return { body: body, caption: "b²m + c²n = <b>" + fmt(lhs) + "</b> &nbsp;=&nbsp; a(d² + mn) = <b>" + fmt(rhs) + "</b> &nbsp;(&ldquo;man + dad = bmb + cnc&rdquo;), giving the cevian length d." };
      }
    });
  } };

  // ---------- Cyclic quadrilateral: opposite angles ----------
  W["cyclic-opposite-angles"] = { mount: function (host) {
    var cen = [215, 195], r = 140;
    mountGeo(host, {
      title: "Cyclic quadrilateral",
      hint: "Drag the corners; they stay on the circle, in the order A, B, C, D around it.",
      w: 430, h: 390, valid: function (q) { return inOrder([q.A, q.B, q.C, q.D], cen); },
      init: { A: projectToCircle([100, 90], cen, r), B: projectToCircle([340, 110], cen, r), C: projectToCircle([350, 300], cen, r), D: projectToCircle([95, 300], cen, r) },
      drag: (function () { var d = {}; ["A", "B", "C", "D"].forEach(function (k) { d[k] = { constrain: function (xy) { return projectToCircle(xy, cen, r); } }; }); return d; })(),
      render: function (p) {
        ["A", "B", "C", "D"].forEach(function (k) { p[k] = projectToCircle(p[k], cen, r); });
        var angA = angleDeg(p.A, p.D, p.B), angB = angleDeg(p.B, p.A, p.C), angC = angleDeg(p.C, p.B, p.D), angD = angleDeg(p.D, p.C, p.A);
        var body = circ(cen, r, "gc") + polyS([p.A, p.B, p.C, p.D], "gtri-fill") +
          ["A", "B", "C", "D"].map(function (k) { return dotS(p[k], "gd-acc"); }).join("") +
          lbl(p.A, cen, "A") + lbl(p.B, cen, "B") + lbl(p.C, cen, "C") + lbl(p.D, cen, "D");
        return { body: body, caption: "∠A + ∠C = " + fmt(angA) + "° + " + fmt(angC) + "° = <b>" + fmt(angA + angC) + "°</b>, and ∠B + ∠D = <b>" + fmt(angB + angD) + "°</b>: opposite angles are supplementary." };
      }
    });
  } };

  // ---------- Brahmagupta's formula ----------
  W["brahmaguptas-formula"] = { mount: function (host) {
    var cen = [215, 195], r = 135;
    mountGeo(host, {
      title: "Brahmagupta",
      hint: "Drag the corners; they stay on the circle, in the order A, B, C, D around it.",
      w: 430, h: 390, valid: function (q) { return inOrder([q.A, q.B, q.C, q.D], cen); },
      init: { A: projectToCircle([110, 100], cen, r), B: projectToCircle([335, 110], cen, r), C: projectToCircle([350, 300], cen, r), D: projectToCircle([100, 300], cen, r) },
      drag: (function () { var d = {}; ["A", "B", "C", "D"].forEach(function (k) { d[k] = { constrain: function (xy) { return projectToCircle(xy, cen, r); } }; }); return d; })(),
      render: function (p) {
        ["A", "B", "C", "D"].forEach(function (k) { p[k] = projectToCircle(p[k], cen, r); });
        var a = dist(p.A, p.B) / U, b = dist(p.B, p.C) / U, c = dist(p.C, p.D) / U, dd = dist(p.D, p.A) / U, s = (a + b + c + dd) / 2;
        var area = Math.sqrt(Math.max(0, (s - a) * (s - b) * (s - c) * (s - dd)));
        var shoe = Math.abs(sarea([p.A, p.B, p.C, p.D])) / (U * U);
        var body = circ(cen, r, "gc") + polyS([p.A, p.B, p.C, p.D], "gtri-fill") +
          ["A", "B", "C", "D"].map(function (k) { return dotS(p[k], "gd-acc"); }).join("") +
          lbl(p.A, cen, "A") + lbl(p.B, cen, "B") + lbl(p.C, cen, "C") + lbl(p.D, cen, "D");
        return { body: body, caption: "Area = √((s−a)(s−b)(s−c)(s−d)) = <b>" + fmt(area) + "</b>, matching the shoelace area " + fmt(shoe) + " (s = semiperimeter " + fmt(s) + ")." };
      }
    });
  } };

  // ---------- Section formula ----------
  W["section-formula"] = { mount: function (host) {
    mountGeo(host, {
      title: "Section formula",
      hint: "Drag P along AB.",
      w: 430, h: 260,
      init: { A: [70, 130], B: [370, 150], P: [200, 138] },
      drag: {
        A: {}, B: {},
        P: { constrain: function (xy, pts) { var t = dot(sub(xy, pts.A), sub(pts.B, pts.A)) / (dot(sub(pts.B, pts.A), sub(pts.B, pts.A)) || 1); t = Math.max(0.05, Math.min(0.95, t)); return add(pts.A, mul(sub(pts.B, pts.A), t)); } }
      },
      render: function (p) {
        var m = dist(p.A, p.P), n = dist(p.P, p.B);
        var body = seg(p.A, p.B, "gl") + seg(p.A, p.P, "gl-acc") +
          dotS(p.A, "gd-acc", 5) + dotS(p.B, "gd-acc", 5) + dotS(p.P, "gd-gold", 5.5) +
          txt(add(p.A, [-6, -12]), "A") + txt(add(p.B, [6, -12]), "B") + txt(add(p.P, [-2, -14]), "P", "gt-gold") +
          txt(add(mid(p.A, p.P), [0, 20]), "m") + txt(add(mid(p.P, p.B), [0, 20]), "n");
        return { body: body, caption: "AP : PB = " + uL(m) + " : " + uL(n) + " ≈ <b>" + fmt(m / (n || 1)) + " : 1</b>. Then P = (n·A + m·B)/(m + n), a weighted average of the endpoints." };
      }
    });
  } };

  // ---------- Two tangents from a point ----------
  W["two-tangents-angle"] = { mount: function (host) {
    var O = [180, 190], r = 85;
    mountGeo(host, {
      title: "Two tangents",
      hint: "Drag P.",
      w: 420, h: 360,
      init: { P: [360, 120] },
      drag: { P: { constrain: function (xy) { var d = dist(xy, O); return d < r + 25 ? add(O, mul(norm(sub(xy, O)), r + 25)) : xy; } } },
      render: function (p) {
        var d = dist(p.P, O), a = r * r / d, h = r * Math.sqrt(Math.max(0, d * d - r * r)) / d;
        var base = add(O, mul(norm(sub(p.P, O)), a)), nrm = norm(perp(sub(p.P, O)));
        var T1 = add(base, mul(nrm, h)), T2 = sub(base, mul(nrm, h)), L = Math.sqrt(Math.max(0, d * d - r * r));
        var body = circ(O, r, "gc") + seg(p.P, T1, "gl-acc") + seg(p.P, T2, "gl-acc") +
          seg(O, T1, "gl-dash") + seg(O, T2, "gl-dash") +
          dotS(O, "gd", 2.5) + dotS(T1, "gd-gold", 4) + dotS(T2, "gd-gold", 4) + dotS(p.P, "gd-acc", 5) +
          txt(add(O, [6, 4]), "O") + txt(add(p.P, [8, 0]), "P", "gt-acc") + txt(add(T1, [6, -4]), "T₁", "gt-gold") + txt(add(T2, [6, 10]), "T₂", "gt-gold");
        return { body: body, caption: "The two tangent segments are equal: PT₁ = PT₂ = √(PO² − r²) = <b>" + uL(L) + "</b>, and each radius meets its tangent at a right angle." };
      }
    });
  } };

  // ---------- Napoleon's theorem ----------
  W["napoleons-theorem"] = { mount: function (host) {
    mountGeo(host, {
      title: "Napoleon",
      w: 430, h: 380,
      init: { A: [215, 90], B: [120, 250], C: [320, 240] },
      drag: { A: {}, B: {}, C: {} },
      render: function (p) {
        var xa = equiApex(p.B, p.C, p.A), xb = equiApex(p.C, p.A, p.B), xc = equiApex(p.A, p.B, p.C);
        var na = centroid(p.B, p.C, xa), nb = centroid(p.C, p.A, xb), nc = centroid(p.A, p.B, xc);
        var body =
          polyS([p.B, p.C, xa], "gfill-none") + polyS([p.C, p.A, xb], "gfill-none") + polyS([p.A, p.B, xc], "gfill-none") +
          polyS([p.A, p.B, p.C], "gtri") + polyS([na, nb, nc], "gtri-fill") +
          [na, nb, nc].map(function (q) { return dotS(q, "gd-gold", 4.5); }).join("") +
          dotS(p.A, "gd-acc") + dotS(p.B, "gd-acc") + dotS(p.C, "gd-acc");
        var e1 = dist(na, nb), e2 = dist(nb, nc), e3 = dist(nc, na);
        return { body: body, caption: "Build an equilateral triangle outward on each side; their centers (gold) are always equidistant: " + uL(e1) + ", " + uL(e2) + ", " + uL(e3) + ", so they form an equilateral triangle." };
      }
    });
  } };

  // ---------- Cross product / parallelogram area ----------
  W["cross-product-area"] = { mount: function (host) {
    var O = [130, 250];
    mountGeo(host, {
      title: "Cross product",
      w: 420, h: 320,
      init: { A: [320, 210], B: [210, 90] },
      drag: { A: {}, B: {} },
      render: function (p) {
        var a = sub(p.A, O), b = sub(p.B, O), cross = Math.abs(a[0] * b[1] - a[1] * b[0]), th = angleDeg(O, p.A, p.B);
        var body = polyS([O, p.A, add(p.A, b), p.B], "gtri-fill") +
          arrowAcc(O, p.A) + arrowAcc(O, p.B) +
          dotS(O, "gd", 3) + txt(add(p.A, [8, 4]), "a", "gt-acc") + txt(add(p.B, [-4, -8]), "b", "gt-acc");
        return { body: body, caption: "Area = |a × b| = |aₓbᵧ − aᵧbₓ| = <b>" + uA(cross) + "</b> = |a||b| sin θ = " + uL(len(a)) + " · " + uL(len(b)) + " · sin " + fmt(th) + "°." };
      }
    });
  } };

  // ---------- Midsegment theorem ----------
  W["midsegment-theorem"] = { mount: function (host) {
    mountGeo(host, {
      title: "Midsegment",
      w: 420, h: 320,
      init: { A: [210, 70], B: [90, 275], C: [350, 270] },
      drag: { A: {}, B: {}, C: {} },
      render: function (p) {
        var M = mid(p.A, p.B), N = mid(p.A, p.C);
        var body = polyS([p.A, p.B, p.C], "gtri") + seg(M, N, "gl-acc") +
          dotS(M, "gd-gold", 4) + dotS(N, "gd-gold", 4) +
          dotS(p.A, "gd-acc") + dotS(p.B, "gd-acc") + dotS(p.C, "gd-acc") +
          lbl(p.A, mid(p.B, p.C), "A") + lbl(p.B, p.C, "B") + lbl(p.C, p.B, "C") +
          txt(add(M, [-14, 0]), "M", "gt-gold") + txt(add(N, [8, 0]), "N", "gt-gold");
        return { body: body, caption: "MN joins two midpoints: it is parallel to BC and exactly half its length — MN = " + uL(dist(M, N)) + ", BC = " + uL(dist(p.B, p.C)) + "." };
      }
    });
  } };

  // ---------- Euler's distance theorem ----------
  W["euler-distance-theorem"] = { mount: function (host) {
    mountGeo(host, {
      title: "Euler's distance",
      hint: "Drag A, B, or C. O (gold) is the circumcenter and I (green) the incenter; they meet only when the triangle is equilateral.",
      w: 420, h: 380,
      init: { A: [150, 80], B: [90, 290], C: [350, 280] },
      drag: { A: {}, B: {}, C: {} },
      render: function (p) {
        var O = circum(p.A, p.B, p.C), I = incenter(p.A, p.B, p.C), R = dist(O, p.A) / U;
        var s = (dist(p.B, p.C) + dist(p.C, p.A) + dist(p.A, p.B)) / 2, K = Math.abs(sarea([p.A, p.B, p.C])), r = (K / (s || 1)) / U;
        var OI2 = dist(O, I) / U * (dist(O, I) / U);
        var body = circ(O, R * U, "gc") + circ(I, r * U, "gc-acc") + polyS([p.A, p.B, p.C], "gtri") +
          seg(O, I, "gl-acc") + dotS(O, "gd-gold", 4.5) + dotS(I, "gd-grn", 4.5) +
          dotS(p.A, "gd-acc") + dotS(p.B, "gd-acc") + dotS(p.C, "gd-acc") +
          txt(add(O, [8, -6]), "O", "gt-gold") + txt(add(I, [-14, 14]), "I", "gt-grn") +
          lbl(p.A, centroid(p.A, p.B, p.C), "A") + lbl(p.B, centroid(p.A, p.B, p.C), "B") + lbl(p.C, centroid(p.A, p.B, p.C), "C");
        return { body: body, caption: "OI² = <b>" + fmt(OI2) + "</b> &nbsp;=&nbsp; R² − 2Rr = " + fmt(R) + "² − 2·" + fmt(R) + "·" + fmt(r) + " = <b>" + fmt(R * R - 2 * R * r) + "</b> (Euler). Since OI² ≥ 0, R ≥ 2r." };
      }
    });
  } };

  // ---------- Point-to-line distance ----------
  W["point-line-distance"] = { mount: function (host) {
    mountGeo(host, {
      title: "Distance from a point to a line",
      w: 430, h: 300,
      init: { L1: [70, 210], L2: [370, 150], P: [220, 70] },
      drag: { L1: {}, L2: {}, P: {} },
      render: function (p) {
        var e = lineSpan(p.L1, p.L2, 430, 300), F = foot(p.P, p.L1, p.L2), dpx = dist(p.P, F);
        var body = seg(e[0], e[1], "gl") + seg(p.P, F, "gl-acc") +
          dotS(F, "gd-gold", 4) + dotS(p.L1, "gd-acc", 4.5) + dotS(p.L2, "gd-acc", 4.5) + dotS(p.P, "gd-grn", 5) +
          txt(add(p.P, [8, -6]), "P", "gt-grn") + txt(add(mid(p.P, F), [8, 0]), "d", "gt-acc");
        return { body: body, caption: "The shortest distance from P to the line is the perpendicular segment: d = <b>" + uL(dpx) + "</b> (foot in gold). Any slanted path to the line is longer." };
      }
    });
  } };

  // ---------- Chord length ----------
  W["chord-length"] = { mount: function (host) {
    var O = [210, 190], R = 140;
    mountGeo(host, {
      title: "Chord length",
      hint: "Drag A and B; they stay on the circle.",
      w: 420, h: 380,
      init: { A: projectToCircle([100, 110], O, R), B: projectToCircle([330, 140], O, R) },
      drag: { A: { constrain: function (xy) { return projectToCircle(xy, O, R); } }, B: { constrain: function (xy) { return projectToCircle(xy, O, R); } } },
      render: function (p) {
        p.A = projectToCircle(p.A, O, R); p.B = projectToCircle(p.B, O, R);
        var F = foot(O, p.A, p.B), dc = dist(O, F), chord = dist(p.A, p.B);
        var body = circ(O, R, "gc") + seg(p.A, p.B, "gl-acc") + seg(O, F, "gl-dash") + seg(O, p.A, "gl-dash") +
          dotS(O, "gd", 2.5) + dotS(F, "gd-gold", 3.5) + dotS(p.A, "gd-acc") + dotS(p.B, "gd-acc") +
          txt(add(O, [6, 4]), "O") + txt(add(mid(O, F), [8, 0]), "d", "gt-gold") + lbl(p.A, O, "A") + lbl(p.B, O, "B");
        return { body: body, caption: "Chord AB = 2√(R² − d²) = 2√(" + uL(R) + "² − " + uL(dc) + "²) = <b>" + uL(2 * Math.sqrt(Math.max(0, R * R - dc * dc))) + "</b>, matching the measured " + uL(chord) + " (d = distance from center)." };
      }
    });
  } };

  // ===== helpers for the third geometry batch =====
  function gridAxes(w, h, ox, oy, step) {
    var s = "", x, y;
    for (x = ox % step; x <= w; x += step) s += seg([x, 0], [x, h], "gl-grid");
    for (y = oy % step; y <= h; y += step) s += seg([0, y], [w, y], "gl-grid");
    return s + seg([0, oy], [w, oy], "gl-ax") + seg([ox, 0], [ox, h], "gl-ax");
  }
  function otherInt(cen, r, A, thru) { var pr = circleLine(cen, r, A, thru); if (!pr) return thru; return dist(pr[0], A) > dist(pr[1], A) ? pr[0] : pr[1]; }

  // ---------- Altitude to the hypotenuse (geometric mean) ----------
  W["altitude-hypotenuse"] = { mount: function (host) {
    mountGeo(host, {
      title: "Altitude to the hypotenuse",
      hint: "Drag A, B, or C.",
      w: 430, h: 320,
      init: { A: [80, 240], B: [360, 240], C: [230, 90] },
      drag: {
        A: {}, B: {},
        C: { constrain: function (xy, p) { var m = mid(p.A, p.B); return projectToCircle(xy, m, dist(p.A, p.B) / 2); } }
      },
      render: function (p) {
        var m = mid(p.A, p.B); p.C = projectToCircle(p.C, m, dist(p.A, p.B) / 2);   // Thales → right angle at C
        var H = foot(p.C, p.A, p.B), pp = dist(p.A, H), q = dist(H, p.B), h = dist(p.C, H);
        var body = circ(m, dist(p.A, p.B) / 2, "gl-dash") + polyS([p.A, p.B, p.C], "gtri") +
          seg(p.C, H, "gl-acc") + dotS(H, "gd-gold", 3.5) +
          dotS(p.A, "gd-acc") + dotS(p.B, "gd-acc") + dotS(p.C, "gd-acc") +
          lbl(p.A, p.B, "A") + lbl(p.B, p.A, "B") + lbl(p.C, H, "C") + txt(add(H, [0, 18]), "H", "gt-gold") + txt(add(mid(p.C, H), [8, 0]), "h", "gt-acc");
        return { body: body, caption: "The right-angle altitude is the geometric mean of the two pieces: h² = <b>" + uA(h * h) + "</b> = p·q = " + uL(pp) + " · " + uL(q) + " = <b>" + uA(pp * q) + "</b>." };
      }
    });
  } };

  // ---------- Intercept (basic proportionality) theorem ----------
  W["intercept-theorem"] = { mount: function (host) {
    var A = [215, 70], B = [90, 285], C = [355, 285];
    mountGeo(host, {
      title: "Basic proportionality",
      hint: "Drag D.",
      w: 430, h: 330,
      init: { D: add(A, mul(sub(B, A), 0.45)) },
      drag: { D: { constrain: function (xy) { var t = dot(sub(xy, A), sub(B, A)) / (dot(sub(B, A), sub(B, A)) || 1); t = Math.max(0.12, Math.min(0.88, t)); return add(A, mul(sub(B, A), t)); } } },
      render: function (p) {
        var t = dist(A, p.D) / dist(A, B), E = add(A, mul(sub(C, A), t));
        var body = polyS([A, B, C], "gtri") + seg(p.D, E, "gl-acc") +
          dotS(p.D, "gd-gold", 4.5) + dotS(E, "gd-gold", 4.5) + dotS(A, "gd") + dotS(B, "gd") + dotS(C, "gd") +
          lbl(A, mid(B, C), "A") + lbl(B, C, "B") + lbl(C, B, "C") + txt(add(p.D, [-16, 0]), "D", "gt-gold") + txt(add(E, [8, 0]), "E", "gt-gold");
        return { body: body, caption: "A line parallel to BC cuts the sides in equal ratios: AD/DB = " + fmt(dist(A, p.D) / dist(p.D, B)) + " = AE/EC = " + fmt(dist(A, E) / dist(E, C)) + "." };
      }
    });
  } };

  // ---------- Area = ½ ab sin C ----------
  W["trig-area"] = { mount: function (host) {
    mountGeo(host, {
      title: "Area = ½ · a · b · sin C",
      w: 420, h: 320,
      init: { A: [110, 90], B: [340, 130], C: [180, 275] },
      drag: { A: {}, B: {}, C: {} },
      render: function (p) {
        var a = dist(p.C, p.B), b = dist(p.C, p.A), Cang = angleDeg(p.C, p.A, p.B);
        var area = 0.5 * a * b * Math.sin(Cang * Math.PI / 180);
        var body = polyS([p.A, p.B, p.C], "gtri-fill") + seg(p.C, p.A, "gl-acc") + seg(p.C, p.B, "gl-acc") +
          dotS(p.A, "gd-acc") + dotS(p.B, "gd-acc") + dotS(p.C, "gd-gold", 5) +
          lbl(p.A, p.C, "A") + lbl(p.B, p.C, "B") + lbl(p.C, mid(p.A, p.B), "C", "gt-gold");
        return { body: body, caption: "Area = ½ · a · b · sin C = ½ · " + uL(a) + " · " + uL(b) + " · sin " + fmt(Cang) + "° = <b>" + uA(area) + "</b> (matches the shoelace area " + uA(Math.abs(sarea([p.A, p.B, p.C]))) + ")." };
      }
    });
  } };

  // ---------- Projection formula ----------
  W["projection-formula"] = { mount: function (host) {
    mountGeo(host, {
      title: "Projection formula",
      w: 430, h: 320,
      init: { A: [215, 80], B: [90, 265], C: [360, 265] },
      drag: { A: {}, B: {}, C: {} },
      render: function (p) {
        var H = foot(p.A, p.B, p.C), c = dist(p.A, p.B), b = dist(p.A, p.C), Bang = angleDeg(p.B, p.A, p.C), Cang = angleDeg(p.C, p.A, p.B);
        var body = polyS([p.A, p.B, p.C], "gtri") + seg(p.A, H, "gl-dash") +
          seg(p.B, H, "gl-acc") + seg(H, p.C, "gl-acc") + dotS(H, "gd-gold", 3.5) +
          dotS(p.A, "gd-acc") + dotS(p.B, "gd-acc") + dotS(p.C, "gd-acc") +
          lbl(p.A, H, "A") + lbl(p.B, p.C, "B") + lbl(p.C, p.B, "C") +
          txt(add(mid(p.B, H), [0, 16]), "c cos B") + txt(add(mid(H, p.C), [0, 16]), "b cos C");
        return { body: body, caption: "Foot of the altitude splits BC: a = c·cos B + b·cos C = " + uL(c * Math.cos(Bang * Math.PI / 180)) + " + " + uL(b * Math.cos(Cang * Math.PI / 180)) + " = <b>" + uL(c * Math.cos(Bang * Math.PI / 180) + b * Math.cos(Cang * Math.PI / 180)) + "</b> = BC (" + uL(dist(p.B, p.C)) + ")." };
      }
    });
  } };

  // ---------- Incircle tangent lengths ----------
  W["incircle-tangent-lengths"] = { mount: function (host) {
    mountGeo(host, {
      title: "Incircle tangent lengths",
      w: 420, h: 360,
      init: { A: [210, 70], B: [95, 290], C: [345, 280] },
      drag: { A: {}, B: {}, C: {} },
      render: function (p) {
        var I = incenter(p.A, p.B, p.C), a = dist(p.B, p.C), b = dist(p.C, p.A), c = dist(p.A, p.B), s = (a + b + c) / 2, r = Math.abs(sarea([p.A, p.B, p.C])) / (s || 1);
        var Ta = foot(I, p.B, p.C), Tb = foot(I, p.C, p.A), Tc = foot(I, p.A, p.B);
        var body = polyS([p.A, p.B, p.C], "gtri") + circ(I, r, "gc-acc") +
          [Ta, Tb, Tc].map(function (q) { return dotS(q, "gd-gold", 3.5); }).join("") + dotS(I, "gd", 2.5) +
          dotS(p.A, "gd-acc") + dotS(p.B, "gd-acc") + dotS(p.C, "gd-acc") +
          lbl(p.A, I, "A") + lbl(p.B, I, "B") + lbl(p.C, I, "C");
        return { body: body, caption: "From each vertex the two tangent segments are equal: from A they are s − a = <b>" + uL(s - a) + "</b>, from B: s − b = <b>" + uL(s - b) + "</b>, from C: s − c = <b>" + uL(s - c) + "</b>." };
      }
    });
  } };

  // ---------- Angle bisector length ----------
  W["angle-bisector-length"] = { mount: function (host) {
    mountGeo(host, {
      title: "Angle bisector length",
      w: 430, h: 330,
      init: { A: [95, 100], B: [345, 110], C: [210, 285] },
      drag: { A: {}, B: {}, C: {} },
      render: function (p) {
        var a = dist(p.C, p.B), b = dist(p.C, p.A);                 // CB = a, CA = b (sides at C)
        var D = add(p.A, mul(sub(p.B, p.A), b / (a + b)));          // bisector foot: AD/DB = CA/CB = b/a
        var d = dist(p.C, D), da = dist(p.A, D), db = dist(D, p.B);
        var body = polyS([p.A, p.B, p.C], "gtri") + seg(p.C, D, "gl-acc") +
          dotS(D, "gd-gold", 4.5) + dotS(p.A, "gd-acc") + dotS(p.B, "gd-acc") + dotS(p.C, "gd-acc") +
          lbl(p.A, p.B, "A") + lbl(p.B, p.A, "B") + lbl(p.C, D, "C") + txt(add(D, [-2, 20]), "D", "gt-gold");
        return { body: body, caption: "Bisector CD² = CA·CB − AD·DB = " + uL(b) + "·" + uL(a) + " − " + uL(da) + "·" + uL(db) + " = <b>" + uA(b * a - da * db) + "</b> = CD² (" + uA(d * d) + ")." };
      }
    });
  } };

  // ---------- Tangent-chord angle ----------
  W["tangent-chord-angle"] = { mount: function (host) {
    var O = [210, 200], R = 135;
    mountGeo(host, {
      title: "Tangent-chord angle = inscribed angle in the alternate segment",
      hint: "Drag T, A, and B; all three stay on the circle. The angle is measured to the gold half of the tangent, on the other side of TA from B.",
      w: 420, h: 390, valid: function (q) { return Math.min(dist(q.T, q.A), dist(q.A, q.B), dist(q.B, q.T)) > 16; },
      init: { T: projectToCircle([210, 65], O, R), A: projectToCircle([345, 260], O, R), B: projectToCircle([80, 250], O, R) },
      drag: (function () { var d = {}; ["T", "A", "B"].forEach(function (k) { d[k] = { constrain: function (xy) { return projectToCircle(xy, O, R); } }; }); return d; })(),
      render: function (p) {
        ["T", "A", "B"].forEach(function (k) { p[k] = projectToCircle(p[k], O, R); });
        var tanDir = perp(sub(p.T, O)), tp1 = add(p.T, mul(norm(tanDir), 120)), tp2 = sub(p.T, mul(norm(tanDir), 120));
        // The equal angle opens away from B, so it is obtuse when B sits on the shorter arc TA.
        var side = function (X) { return (p.A[0] - p.T[0]) * (X[1] - p.T[1]) - (p.A[1] - p.T[1]) * (X[0] - p.T[0]); };
        var away = side(tp1) * side(p.B) < 0 ? tp1 : tp2, tcAngle = angleDeg(p.T, away, p.A);
        var insc = angleDeg(p.B, p.T, p.A);
        var body = circ(O, R, "gc") + seg(tp1, tp2, "gl") + seg(p.T, away, "gl-gold") + seg(p.T, p.A, "gl-acc") + seg(p.B, p.T, "gl-dash") + seg(p.B, p.A, "gl-dash") +
          dotS(O, "gd", 2) + dotS(p.T, "gd-gold", 5) + dotS(p.A, "gd-acc") + dotS(p.B, "gd-acc") +
          txt(add(p.T, [0, -12]), "T", "gt-gold") + lbl(p.A, O, "A", "gt-acc") + lbl(p.B, O, "B");
        return { body: body, caption: "The angle between the tangent at T (its gold half) and chord TA is <b>" + fmt(tcAngle) + "°</b>, equal to the inscribed angle ∠TBA = <b>" + fmt(insc) + "°</b> in the alternate segment." };
      }
    });
  } };

  // ---------- Apollonius circle ----------
  W["apollonius-circle"] = { mount: function (host) {
    var A = [130, 210], B = [330, 210];
    mountGeo(host, {
      title: "Apollonius circle",
      hint: "Drag P.",
      w: 430, h: 360,
      init: { A: A, B: B, P: [250, 110] },
      drag: { A: {}, B: {}, P: {} },
      render: function (p) {
        var lam = dist(p.P, p.A) / (dist(p.P, p.B) || 1);
        var body = seg(p.A, p.B, "gl-dash") + seg(p.A, p.P, "gl-acc") + seg(p.B, p.P, "gl-acc");
        if (Math.abs(lam - 1) < 0.04) {
          var mm = mid(p.A, p.B), nrm = norm(perp(sub(p.B, p.A)));
          body += seg(sub(mm, mul(nrm, 150)), add(mm, mul(nrm, 150)), "gc-acc");
          body += dotS(p.A, "gd") + dotS(p.B, "gd") + dotS(p.P, "gd-gold", 5) + txt(add(p.A, [-16, 0]), "A") + txt(add(p.B, [8, 0]), "B") + txt(add(p.P, [8, -6]), "P", "gt-gold");
          return { body: body, caption: "PA/PB = <b>" + fmt(lam) + "</b> ≈ 1, so the locus is the perpendicular bisector of AB (the limiting Apollonius &ldquo;circle&rdquo;)." };
        }
        var X1 = add(p.A, mul(sub(p.B, p.A), lam / (1 + lam))), X2 = add(p.A, mul(sub(p.B, p.A), lam / (lam - 1)));
        var cen = mid(X1, X2), rad = dist(X1, X2) / 2;
        body += circ(cen, rad, "gc-acc") + dotS(p.A, "gd") + dotS(p.B, "gd") + dotS(p.P, "gd-gold", 5) +
          txt(add(p.A, [-16, 0]), "A") + txt(add(p.B, [8, 0]), "B") + txt(add(p.P, [8, -6]), "P", "gt-gold");
        return { body: body, caption: "PA/PB = <b>" + fmt(lam) + "</b>. Every point on the drawn circle keeps this same ratio to A and B: it is the Apollonius circle." };
      }
    });
  } };

  // ---------- Butterfly theorem ----------
  W["butterfly-theorem"] = { mount: function (host) {
    var O = [215, 195], R = 150;
    mountGeo(host, {
      title: "Butterfly theorem",
      hint: "Drag P, Q, A or C; they stay on the circle, in the order P, A, C, Q around it.",
      // A and C stay on the same side of PQ, which is the theorem's figure: then X and Y are on the chord.
      w: 430, h: 390, valid: function (q) { return inOrder([q.P, q.A, q.C, q.Q], O, 0.2); },
      init: { P: projectToCircle([75, 250], O, R), Q: projectToCircle([355, 250], O, R), A: projectToCircle([130, 75], O, R), C: projectToCircle([275, 50], O, R) },
      drag: (function () { var d = {}; ["P", "Q", "A", "C"].forEach(function (k) { d[k] = { constrain: function (xy) { return projectToCircle(xy, O, R); } }; }); return d; })(),
      render: function (p) {
        ["P", "Q", "A", "C"].forEach(function (k) { p[k] = projectToCircle(p[k], O, R); });
        var M = mid(p.P, p.Q);
        var B = otherInt(O, R, p.A, M), D = otherInt(O, R, p.C, M);
        var X = lineInt(p.A, D, p.P, p.Q), Y = lineInt(B, p.C, p.P, p.Q);
        var body = circ(O, R, "gc") + seg(p.P, p.Q, "gl") +
          seg(p.A, B, "gl-dash") + seg(p.C, D, "gl-dash") + seg(p.A, D, "gl-acc") + seg(B, p.C, "gl-acc") +
          dotS(M, "gd", 3) + dotS(X, "gd-gold", 4.5) + dotS(Y, "gd-gold", 4.5) +
          [p.A, B, p.C, D].map(function (q) { return dotS(q, "gd-acc", 3.5); }).join("") + dotS(p.P, "gd", 3) + dotS(p.Q, "gd", 3) +
          lbl(p.P, O, "P") + lbl(p.Q, O, "Q") + lbl(p.A, O, "A") + lbl(B, O, "B") + lbl(p.C, O, "C") + lbl(D, O, "D") +
          txt(add(M, [0, 16]), "M") + txt(add(X, [0, -10]), "X", "gt-gold") + txt(add(Y, [0, -10]), "Y", "gt-gold");
        return { body: body, caption: "M is the midpoint of chord PQ. Two chords AB and CD through M make the &ldquo;wings&rdquo; AD and BC, which meet PQ at X and Y with MX = <b>" + uL(dist(M, X)) + "</b> = MY = <b>" + uL(dist(M, Y)) + "</b>." };
      }
    });
  } };

  // ---------- Radical axis ----------
  // The old version's caption was a fixed string, so dragging changed the picture and
  // taught nothing. What the card is for is the equality, so the equality is now drawn
  // and measured: Q rides the axis carrying its two tangent segments, and the two
  // tangent lengths are printed side by side so they can be watched staying equal.
  W["radical-axis"] = { mount: function (host) {
    mountGeo(host, {
      title: "Radical axis",
      hint: "Drag a center to move the circles, or slide Q along the axis.",
      w: 430, h: 340,
      init: { O1: [140, 175], O2: [300, 195], Q: [230, 70] },
      drag: {
        O1: {}, O2: {},
        // Q is only meaningful on the axis, so it is snapped there rather than
        // left free: its whole job is to show the equality holding everywhere along it.
        Q: { constrain: function (xy, pts) {
          var d = dist(pts.O1, pts.O2) || 1;
          var a = (d * d + 90 * 90 - 70 * 70) / (2 * d);
          var u = norm(sub(pts.O2, pts.O1));
          var foot = add(pts.O1, mul(u, a));
          var n = norm(perp(sub(pts.O2, pts.O1)));
          var t = dot(sub(xy, foot), n);
          return add(foot, mul(n, t));
        } }
      },
      render: function (p) {
        var r1r = 90, r2r = 70, d = dist(p.O1, p.O2) || 1;
        var a = (d * d + r1r * r1r - r2r * r2r) / (2 * d);
        var u = norm(sub(p.O2, p.O1));
        var foot0 = add(p.O1, mul(u, a)), nrm = norm(perp(sub(p.O2, p.O1)));
        // Q has to sit ON the axis for the whole demonstration to be true, and `constrain`
        // alone cannot guarantee it: it runs only while Q itself is dragged, so Q starts
        // off-axis and, worse, dragging a CENTER slides the axis out from under a
        // stationary Q. Re-projecting here covers both. mountGeo calls render before it
        // places the handles from the same object, so writing back keeps the grab target
        // on the dot the reader sees.
        p.Q = add(foot0, mul(nrm, dot(sub(p.Q, foot0), nrm)));
        var ends = lineSpan(sub(foot0, mul(nrm, 10)), add(foot0, mul(nrm, 10)), 430, 340);
        var body = circ(p.O1, r1r, "gc") + circ(p.O2, r2r, "gc") +
          seg(p.O1, p.O2, "gl-dash") + seg(ends[0], ends[1], "gl-acc") +
          rAngle(foot0, p.O2, add(foot0, mul(nrm, 30)), 11);

        // The two tangent lengths from Q. Equal by definition of the axis, so printing
        // both is the demonstration; the segments make it geometry rather than arithmetic.
        var d1 = dist(p.Q, p.O1), d2 = dist(p.Q, p.O2);
        var pw1 = d1 * d1 - r1r * r1r, pw2 = d2 * d2 - r2r * r2r;
        var cap;
        if (pw1 > 0 && pw2 > 0) {
          var t1 = Math.sqrt(pw1), t2 = Math.sqrt(pw2);
          var h1 = Math.acos(Math.min(1, r1r / d1)), b1 = Math.atan2(p.Q[1] - p.O1[1], p.Q[0] - p.O1[0]);
          var T1 = [p.O1[0] + r1r * Math.cos(b1 - h1), p.O1[1] + r1r * Math.sin(b1 - h1)];
          var h2 = Math.acos(Math.min(1, r2r / d2)), b2 = Math.atan2(p.Q[1] - p.O2[1], p.Q[0] - p.O2[0]);
          var T2 = [p.O2[0] + r2r * Math.cos(b2 + h2), p.O2[1] + r2r * Math.sin(b2 + h2)];
          body += seg(p.Q, T1, "gl-gold") + seg(p.Q, T2, "gl-grn") +
            dotS(T1, "gd-gold", 3.5) + dotS(T2, "gd-grn", 3.5);
          cap = "From Q the tangent lengths are <b>" + fmt(t1) + "</b> and <b>" + fmt(t2) + "</b>. " +
            "Slide Q anywhere along the axis, or move a circle: they stay equal, because equal power is what the line means.";
        } else {
          cap = "Q has slid inside a circle, where no tangent exists. The powers are still equal, both negative. Slide Q outward.";
        }
        // txt() has no text-anchor, so a label always runs to the RIGHT of its x. At [-8, 5]
        // the O₁ label therefore started just left of the centre and ran straight back over
        // its own dot, with the dashed centre line through it as well — the dot was there but
        // unreadable. Below the centre clears both, and O₂ keeps running outward as before.
        body += dotS(p.O1, "gd-acc", 4.5) + dotS(p.O2, "gd-acc", 4.5) +
          txt(add(p.O1, [-7, 21]), "O₁") + txt(add(p.O2, [8, 5]), "O₂") +
          dotS(p.Q, "gd-acc", 5) + txt(add(p.Q, [10, -6]), "Q", "gt-acc");
        return { body: body, caption: cap };
      }
    });
  } };

  // ---------- Distance & midpoint ----------
  W["distance-midpoint"] = { mount: function (host) {
    var ox = 215, oy = 160, step = 30;
    function S2M(s) { return [(s[0] - ox) / step, (oy - s[1]) / step]; }
    function M2S(m) { return [ox + m[0] * step, oy - m[1] * step]; }
    function snap(s) { var m = S2M(s); return M2S([Math.round(m[0]), Math.round(m[1])]); }
    mountGeo(host, {
      title: "Distance & midpoint",
      hint: "Drag the two points.",
      w: 430, h: 320,
      init: { A: M2S([-3, -2]), B: M2S([4, 3]) },
      drag: { A: { constrain: snap }, B: { constrain: snap } },
      render: function (p) {
        var a = S2M(p.A), b = S2M(p.B), M = mid(p.A, p.B), d = Math.hypot(a[0] - b[0], a[1] - b[1]);
        var body = gridAxes(430, 320, ox, oy, step) + seg(p.A, p.B, "gl-acc") +
          dotS(p.A, "gd-acc", 5) + dotS(p.B, "gd-acc", 5) + dotS(M, "gd-gold", 4.5) +
          txt(add(p.A, [-8, -10]), "A", "gt-acc") + txt(add(p.B, [8, -8]), "B", "gt-acc") + txt(add(M, [8, 12]), "M", "gt-gold");
        return { body: body, caption: "A(" + a[0] + ", " + a[1] + "), B(" + b[0] + ", " + b[1] + "). Distance = √((Δx)² + (Δy)²) = <b>" + (Math.round(d * 100) / 100) + "</b>; midpoint = (" + ((a[0] + b[0]) / 2) + ", " + ((a[1] + b[1]) / 2) + ")." };
      }
    });
  } };

  // ---------- Reflections across the axes and y = x ----------
  W["reflection-coordinates"] = { mount: function (host) {
    var ox = 215, oy = 160, step = 30;
    function S2M(s) { return [(s[0] - ox) / step, (oy - s[1]) / step]; }
    function M2S(m) { return [ox + m[0] * step, oy - m[1] * step]; }
    function snap(s) { var m = S2M(s); return M2S([Math.round(m[0]), Math.round(m[1])]); }
    mountGeo(host, {
      title: "Reflections",
      hint: "Drag P.",
      w: 430, h: 320,
      init: { P: M2S([3, 2]) },
      drag: { P: { constrain: snap } },
      render: function (p) {
        var m = S2M(p.P);
        var Rx = M2S([m[0], -m[1]]), Ry = M2S([-m[0], m[1]]), Rl = M2S([m[1], m[0]]);
        var body = gridAxes(430, 320, ox, oy, step) + seg([ox - 200, oy + 200], [ox + 200, oy - 200], "gl-dash") +
          dotS(Rx, "gd-grn", 4.5) + dotS(Ry, "gd-acc", 4.5) + dotS(Rl, "gd-gold", 4.5) + dotS(p.P, "gd-acc", 5.5) +
          txt(add(p.P, [8, -6]), "P", "gt-acc") + txt(add(Rx, [8, 12]), "x-axis", "gt-grn") + txt(add(Ry, [-10, -8]), "y-axis", "gt-acc") + txt(add(Rl, [8, 4]), "y=x", "gt-gold");
        return { body: body, caption: "P(" + m[0] + ", " + m[1] + ") → across x-axis (" + m[0] + ", " + (-m[1]) + "), across y-axis (" + (-m[0]) + ", " + m[1] + "), across y = x (" + m[1] + ", " + m[0] + ")." };
      }
    });
  } };

  // ---------- 90° rotations about the origin ----------
  W["rotation-90"] = { mount: function (host) {
    var ox = 215, oy = 160, step = 30;
    function S2M(s) { return [(s[0] - ox) / step, (oy - s[1]) / step]; }
    function M2S(m) { return [ox + m[0] * step, oy - m[1] * step]; }
    function snap(s) { var m = S2M(s); return M2S([Math.round(m[0]), Math.round(m[1])]); }
    mountGeo(host, {
      title: "Rotations about the origin",
      hint: "Drag P.",
      w: 430, h: 320,
      init: { P: M2S([3, 1]) },
      drag: { P: { constrain: snap } },
      render: function (p) {
        var m = S2M(p.P), Origin = M2S([0, 0]);
        var r90 = M2S([-m[1], m[0]]), r180 = M2S([-m[0], -m[1]]), r270 = M2S([m[1], -m[0]]);
        var body = gridAxes(430, 320, ox, oy, step) +
          seg(Origin, p.P, "gl-acc") + seg(Origin, r90, "gl-dash") + seg(Origin, r180, "gl-dash") + seg(Origin, r270, "gl-dash") +
          dotS(r90, "gd-gold", 4.5) + dotS(r180, "gd-grn", 4.5) + dotS(r270, "gd-gold", 4.5) + dotS(p.P, "gd-acc", 5.5) +
          txt(add(p.P, [8, -6]), "P", "gt-acc") + txt(add(r90, [8, -6]), "90°", "gt-gold") + txt(add(r180, [-6, -8]), "180°", "gt-grn") + txt(add(r270, [8, 12]), "270°", "gt-gold");
        return { body: body, caption: "P(" + m[0] + ", " + m[1] + ") rotates (counter-clockwise): 90° → (" + (-m[1]) + ", " + m[0] + "), 180° → (" + (-m[0]) + ", " + (-m[1]) + "), 270° → (" + m[1] + ", " + (-m[0]) + ")." };
      }
    });
  } };

  // ---------- Circle equation ----------
  W["circle-equation"] = { mount: function (host) {
    var ox = 215, oy = 175, step = 26;
    function S2M(s) { return [(s[0] - ox) / step, (oy - s[1]) / step]; }
    function M2S(m) { return [ox + m[0] * step, oy - m[1] * step]; }
    function snapC(s) { var m = S2M(s); return M2S([Math.round(m[0]), Math.round(m[1])]); }
    mountGeo(host, {
      title: "Circle equation",
      hint: "Drag the center and the radius handle.",
      w: 430, h: 350,
      init: { C: M2S([1, 0]), Rh: M2S([4, 0]) },
      drag: { C: { constrain: snapC }, Rh: {} },
      render: function (p) {
        var c = S2M(p.C), r = dist(p.C, p.Rh), rU = Math.round(r / step * 100) / 100;
        var body = gridAxes(430, 350, ox, oy, step) + circ(p.C, r, "gc-acc") +
          seg(p.C, p.Rh, "gl-dash") + dotS(p.C, "gd-acc", 5) + dotS(p.Rh, "gd-gold", 4.5) +
          txt(add(p.C, [8, -6]), "(h,k)", "gt-acc") + txt(add(mid(p.C, p.Rh), [0, -6]), "r", "gt-gold");
        return { body: body, caption: "(x − " + c[0] + ")² + (y − " + c[1] + ")² = " + rU + "² &nbsp;→&nbsp; center (h, k) = (" + c[0] + ", " + c[1] + "), radius r = <b>" + rU + "</b>." };
      }
    });
  } };

  // ---------- Circle inversion ----------
  W["inversion-properties"] = { mount: function (host) {
    var O = [215, 185], k = 95;
    mountGeo(host, {
      title: "Inversion in a circle",
      hint: "Drag P.",
      w: 430, h: 370,
      init: { P: [320, 130] },
      drag: { P: { constrain: function (xy) { return dist(xy, O) < 14 ? add(O, [14, 0]) : xy; } } },
      render: function (p) {
        var d = dist(p.P, O), Pstar = add(O, mul(norm(sub(p.P, O)), k * k / d));
        var body = circ(O, k, "gc-acc") + seg(O, Pstar, "gl-dash") +
          dotS(O, "gd", 3) + dotS(p.P, "gd-acc", 5) + dotS(Pstar, "gd-gold", 5) +
          txt(add(O, [6, 14]), "O") + txt(add(p.P, [8, -6]), "P", "gt-acc") + txt(add(Pstar, [8, -6]), "P*", "gt-gold");
        return { body: body, caption: "P* lies on ray OP with OP · OP* = " + uL(d) + " · " + uL(dist(O, Pstar)) + " = <b>" + uA(d * dist(O, Pstar)) + "</b> = r² (" + uA(k * k) + "). Points inside map outside and vice-versa." };
      }
    });
  } };

  // ---------- Golden ratio in the pentagon ----------
  W["golden-ratio-pentagon"] = { mount: function (host) {
    var cen = [210, 200];
    mountGeo(host, {
      title: "Regular pentagon",
      hint: "Drag a vertex.",
      w: 420, h: 400,
      init: { V: [210, 60] },
      drag: { V: {} },
      render: function (p) {
        var R = dist(p.V, cen), a0 = Math.atan2(p.V[1] - cen[1], p.V[0] - cen[0]);
        var v = []; for (var k = 0; k < 5; k++) { var a = a0 + k * 2 * Math.PI / 5; v.push([cen[0] + R * Math.cos(a), cen[1] + R * Math.sin(a)]); }
        var side = dist(v[0], v[1]), diag = dist(v[0], v[2]);
        var body = polyS(v, "gtri") + seg(v[0], v[1], "gl-gold") + seg(v[0], v[2], "gl-acc") +
          v.map(function (q, i) { return dotS(q, i === 0 ? "gd-acc" : "gd", i === 0 ? 5 : 3.5); }).join("") +
          txt(add(mid(v[0], v[1]), [0, -6]), "side", "gt-gold") + txt(add(mid(v[0], v[2]), [6, 0]), "diagonal", "gt-acc");
        return { body: body, caption: "diagonal / side = " + uL(diag) + " / " + uL(side) + " = <b>" + fmt(diag / (side || 1)) + "</b> ≈ φ = 1.618…: the golden ratio lives in every regular pentagon." };
      }
    });
  } };

  // ---------- Same-base area ratio (diagonal split) ----------
  W["same-base-area-ratio"] = { mount: function (host) {
    mountGeo(host, {
      title: "Same-base area ratio",
      hint: "Drag any vertex.",
      w: 430, h: 390,
      init: { A: [130, 120], B: [90, 330], C: [365, 300], D: [330, 70] },
      drag: { A: {}, B: {}, C: {}, D: {} },
      render: function (p) {
        var P = lineInt(p.A, p.C, p.B, p.D);
        var area1 = Math.abs(sarea([p.A, p.B, p.D])), area2 = Math.abs(sarea([p.C, p.B, p.D]));
        var ap = dist(p.A, P), pc = dist(P, p.C);
        var body =
          polyS([p.A, p.B, p.D], "gtri-fill") + polyS([p.C, p.B, p.D], "gfill-red") +
          seg(p.A, p.D, "gl") + seg(p.D, p.C, "gl") + seg(p.C, p.B, "gl") + seg(p.B, p.A, "gl") +
          seg(p.B, p.D, "gl-dash") + seg(p.A, P, "gl-acc") + seg(P, p.C, "gl-red") +
          txt(add(mid(mid(p.A, p.B), P), [-6, 0]), "Area₁", "gt-acc") + txt(add(mid(mid(p.C, p.D), P), [6, 6]), "Area₂", "gt-red") +
          dotS(P, "gd", 4) + dotS(p.A, "gd-acc") + dotS(p.B, "gd-acc") + dotS(p.C, "gd-acc") + dotS(p.D, "gd-acc") +
          lbl(p.A, P, "A") + lbl(p.B, P, "B") + lbl(p.C, P, "C") + lbl(p.D, P, "D") + txt(add(P, [8, -6]), "P");
        return { body: body, caption: "[ABD] / [CBD] = " + uA(area1) + " / " + uA(area2) + " = <b>" + fmt(area1 / (area2 || 1)) + "</b> &nbsp;=&nbsp; AP / PC = " + uL(ap) + " / " + uL(pc) + " = <b>" + fmt(ap / (pc || 1)) + "</b>, because both triangles share base BD." };
      }
    });
  } };


  // ---------- median to the hypotenuse ----------
  W["median-to-hypotenuse"] = { mount: function (host) {
    var A = [80, 300], B = [370, 300];
    mountGeo(host, {
      title: "Median to the hypotenuse",
      hint: "Drag C around the circle.",
      w: 450, h: 360,
      init: { A: A, B: B, C: [180, 120] },
      drag: {
        A: { constrain: function (xy, p) { return [Math.min(xy[0], p.B[0] - 60), p.B[1]]; } },
        B: { constrain: function (xy, p) { return [Math.max(xy[0], p.A[0] + 60), p.A[1]]; } },
        C: { constrain: function (xy, p) { var m = mid(p.A, p.B); return projectToCircle(xy[1] > m[1] - 8 ? [xy[0], m[1] - 8] : xy, m, dist(p.A, p.B) / 2); } }
      },
      render: function (p) {
        var M = mid(p.A, p.B), R = dist(p.A, p.B) / 2;
        p.C = projectToCircle(p.C, M, R);
        var med = dist(p.C, M), hyp = dist(p.A, p.B), ang = angleDeg(p.C, p.A, p.B);
        var body = circ(M, R, "gc-dash") + polyS([p.A, p.B, p.C], "gtri") +
          seg(p.C, M, "gl-acc") + seg(p.A, p.B, "gl-gold") +
          dotS(M, "gd-gold", 4.5) + dotS(p.A, "gd") + dotS(p.B, "gd") + dotS(p.C, "gd-acc", 5) +
          txt(add(mid(p.C, M), [8, -4]), "m", "gt-acc") + txt(add(M, [-4, 20]), "M", "gt-gold") +
          lbl(p.A, M, "A") + lbl(p.B, M, "B") + lbl(p.C, M, "C", "gt-acc");
        return { body: body, caption: "Angle C = <b>" + fmt(ang) + "°</b>, and the median CM = <b>" + uL(med) + "</b> = half the hypotenuse AB/2 = " + uL(hyp) + "/2 = <b>" + uL(hyp / 2) + "</b>. C is right precisely because M is equidistant from all three vertices, so M is the circumcenter." };
      }
    });
  } };

  // ---------- cevian area ratio ----------
  W["cevian-area-ratio"] = { mount: function (host) {
    mountGeo(host, {
      title: "Cevian area ratio",
      hint: "Drag D along BC.",
      w: 440, h: 350,
      init: { A: [210, 55], B: [70, 295], C: [390, 295], D: [270, 295] },
      drag: {
        A: {}, B: {}, C: {},
        D: { constrain: function (xy, p) { var f = foot(xy, p.B, p.C), t = dot(sub(f, p.B), sub(p.C, p.B)) / (dot(sub(p.C, p.B), sub(p.C, p.B)) || 1); t = Math.max(0.08, Math.min(0.92, t)); return add(p.B, mul(sub(p.C, p.B), t)); } }
      },
      render: function (p) {
        p.D = (function () { var t = dot(sub(p.D, p.B), sub(p.C, p.B)) / (dot(sub(p.C, p.B), sub(p.C, p.B)) || 1); return add(p.B, mul(sub(p.C, p.B), Math.max(0.08, Math.min(0.92, t)))); })();
        var bd = dist(p.B, p.D), dc = dist(p.D, p.C);
        var a1 = Math.abs(sarea([p.A, p.B, p.D])), a2 = Math.abs(sarea([p.A, p.D, p.C]));
        var H = foot(p.A, p.B, p.C);
        var body = polyS([p.A, p.B, p.D], "gtri-fill") + polyS([p.A, p.D, p.C], "gtri") +
          seg(p.A, p.D, "gl-acc") + seg(p.B, p.D, "gl-gold") + seg(p.D, p.C, "gl-grn") +
          seg(p.A, H, "gl-dash") +
          dotS(p.A, "gd") + dotS(p.B, "gd") + dotS(p.C, "gd") + dotS(p.D, "gd-acc", 5) +
          txt(add(mid(p.B, p.D), [0, 18]), "BD", "gt-gold") + txt(add(mid(p.D, p.C), [0, 18]), "DC", "gt-grn") +
          txt(add(mid(p.A, H), [-16, 0]), "h", "gt") +
          lbl(p.A, p.D, "A") + lbl(p.B, p.C, "B") + lbl(p.C, p.B, "C") + txt(add(p.D, [-4, 20]), "D", "gt-acc");
        return { body: body, caption: "[ABD] : [ADC] = " + uA(a1) + " : " + uA(a2) + " = <b>" + fmt(a1 / (a2 || 1)) + "</b>, exactly BD : DC = " + uL(bd) + " : " + uL(dc) + " = <b>" + fmt(bd / (dc || 1)) + "</b>. Both triangles have the same height h from A, so only the bases matter." };
      }
    });
  } };

  // ---------- similar figure ratios ----------
  W["similar-figures-ratios"] = { mount: function (host) {
    // The handle is the image of the apex under the homothety, so dragging it is
    // the scaling. An earlier version used a free point whose distance alone set
    // k, which meant sideways drags changed the figure for no visible reason.
    var O = [95, 300], A = [95, 300], B = [215, 300], C = [140, 196];
    var ray = norm(sub(C, O)), baseLen = dist(C, O);
    mountGeo(host, {
      title: "Similar figures",
      hint: "Drag the apex of the larger triangle.",
      w: 450, h: 350,
      init: { P: add(O, mul(ray, baseLen * 1.7)) },
      drag: { P: { constrain: function (xy) {
        var t = dot(sub(xy, O), ray);
        return add(O, mul(ray, Math.max(baseLen * 0.45, Math.min(baseLen * 2.62, t))));
      } } },
      render: function (p) {
        var k = dist(p.P, O) / baseLen;
        function sc(Q) { return add(O, mul(sub(Q, O), k)); }
        var B2 = sc(B), C2 = p.P;
        var a1 = Math.abs(sarea([A, B, C])), a2 = Math.abs(sarea([A, B2, C2]));
        var big = k >= 1;
        var body =
          seg(O, add(O, mul(norm(sub(B2, O)), Math.max(dist(B2, O), dist(B, O)) + 26)), "gl-dash") +
          seg(O, add(O, mul(ray, Math.max(dist(C2, O), baseLen) + 26)), "gl-dash") +
          polyS(big ? [A, B2, C2] : [A, B, C], "gtri") +
          polyS(big ? [A, B, C] : [A, B2, C2], "gtri-fill") +
          dotS(O, "gd", 4) + dotS(C2, "gd-acc", 5.5) +
          txt(add(mid(A, B), [0, 19]), "1", "gt-gold") +
          txt(add(mid(A, B2), [0, big ? 19 : -9]), "k", "gt-acc") +
          txt(add(O, [-16, 8]), "O");
        return {
          body: body,
          caption: "Scale factor k = <b>" + fmt(k) + "</b>, measured from the centre O. Lengths scale by k, areas by k² = <b>" + fmt(k * k) +
            "</b> (the two triangles here measure " + fmt(a2 / (a1 || 1)) + "), and the volume of a matching solid by k³ = <b>" + fmt(k * k * k) + "</b>."
        };
      }
    });
  } };

  W["circular-segment"] = { mount: function (host) {
    var O = [220, 200], R = 140;
    mountGeo(host, {
      title: "Circular segment",
      hint: "Drag the chord ends.",
      w: 440, h: 400,
      init: { A: projectToCircle([120, 90], O, R), B: projectToCircle([340, 130], O, R) },
      drag: { A: { constrain: function (xy) { return projectToCircle(xy, O, R); } }, B: { constrain: function (xy) { return projectToCircle(xy, O, R); } } },
      render: function (p) {
        p.A = projectToCircle(p.A, O, R); p.B = projectToCircle(p.B, O, R);
        var th = angleDeg(O, p.A, p.B) * Math.PI / 180;
        var aA = Math.atan2(p.A[1] - O[1], p.A[0] - O[0]), aB = Math.atan2(p.B[1] - O[1], p.B[0] - O[0]);
        var d = aB - aA; while (d < 0) d += 2 * Math.PI; while (d > 2 * Math.PI) d -= 2 * Math.PI;
        var big = d > Math.PI ? 1 : 0;
        var segArea = R * R / 2 * (th - Math.sin(th)), secArea = R * R * th / 2, triArea = R * R * Math.sin(th) / 2;
        var body = circ(O, R, "gc") +
          '<path d="M ' + r1(p.A[0]) + " " + r1(p.A[1]) + " A " + R + " " + R + " 0 " + big + " 1 " + r1(p.B[0]) + " " + r1(p.B[1]) + ' Z" class="gtri-fill"/>' +
          seg(O, p.A, "gl-dash") + seg(O, p.B, "gl-dash") + seg(p.A, p.B, "gl-acc") +
          dotS(O, "gd", 2.5) + dotS(p.A, "gd-acc") + dotS(p.B, "gd-acc") +
          txt(add(O, [6, 4]), "O") + txt(add(O, [-4, -18]), "θ", "gt-gold") +
          lbl(p.A, O, "A") + lbl(p.B, O, "B");
        return { body: body, caption: "θ = <b>" + fmt(th * 180 / Math.PI) + "°</b> = " + fmt(th) + " rad. Sector " + uA(secArea) + " − triangle " + uA(triArea) + " = segment <b>" + uA(segArea) + "</b> = ½R²(θ − sin θ). Chord = " + uL(dist(p.A, p.B)) + " = 2R sin(θ/2)." };
      }
    });
  } };

  // ---------- angles from chords / secants / tangents ----------
  W["angle-chord-secant"] = { mount: function (host) {
    var O = [200, 195], R = 135;
    mountGeo(host, {
      title: "Chord angle",
      hint: "Drag the four endpoints.",
      w: 440, h: 390, valid: function (q) { return dist(q.A, q.B) > 16 && dist(q.C, q.D) > 16; },
      init: {
        A: projectToCircle([90, 100], O, R), B: projectToCircle([320, 300], O, R),
        C: projectToCircle([330, 100], O, R), D: projectToCircle([100, 300], O, R)
      },
      drag: ["A", "B", "C", "D"].reduce(function (o, k) { o[k] = { constrain: function (xy) { return projectToCircle(xy, O, R); } }; return o; }, {}),
      render: function (p) {
        ["A", "B", "C", "D"].forEach(function (k) { p[k] = projectToCircle(p[k], O, R); });
        var P = lineInt(p.A, p.B, p.C, p.D);
        function arcDeg(X, Y) { var d = Math.atan2(Y[1] - O[1], Y[0] - O[0]) - Math.atan2(X[1] - O[1], X[0] - O[0]); while (d < 0) d += 2 * Math.PI; return d * 180 / Math.PI; }
        // The arcs that count are the ones with no other endpoint on them: AC and BD when the chords
        // cross, and otherwise the two arcs between the chords, which are BC and DA if the order is A, B, C, D.
        function arcClear(X, Y, Z) { return arcDeg(X, Z) < arcDeg(X, Y) ? arcDeg(Y, X) : arcDeg(X, Y); }
        var inside = (arcDeg(p.A, p.C) < arcDeg(p.A, p.B)) !== (arcDeg(p.A, p.D) < arcDeg(p.A, p.B));
        var swap = !inside && (arcDeg(p.A, p.C) < arcDeg(p.A, p.D)) === (arcDeg(p.A, p.B) < arcDeg(p.A, p.D));
        var n1 = swap ? "BC" : "AC", n2 = swap ? "AD" : "BD";
        var arc1 = swap ? arcClear(p.B, p.C, p.A) : arcClear(p.A, p.C, p.B), arc2 = swap ? arcClear(p.A, p.D, p.B) : arcClear(p.B, p.D, p.A);
        var body = circ(O, R, "gc") + seg(p.A, p.B, "gl-acc") + seg(p.C, p.D, "gl-gold") +
          dotS(O, "gd", 2.5) + dotS(P, "gd-grn", 5) +
          dotS(p.A, "gd-acc", 4) + dotS(p.B, "gd-acc", 4) + dotS(p.C, "gd-gold", 4) + dotS(p.D, "gd-gold", 4) +
          lbl(p.A, O, "A", "gt-acc") + lbl(p.B, O, "B", "gt-acc") + lbl(p.C, O, "C", "gt-gold") + lbl(p.D, O, "D", "gt-gold") + txt(add(P, [8, -8]), "P", "gt-grn");
        var arcs = fmt(arc1) + "° " + (inside ? "+" : "−") + " " + fmt(arc2) + "°";
        var cap = inside
          ? "The chords meet inside: the angle at P is <b>half the sum</b> of the two intercepted arcs, " + n1 + " and " + n2 + ": ½(" + arcs + ") = <b>" + fmt((arc1 + arc2) / 2) + "°</b>."
          : Math.abs(arc1 - arc2) < 0.5 ? "The chords are parallel, so the lines never meet: the arcs " + n1 + " and " + n2 + " between them are equal."
          : "The lines meet outside: the angle at P is <b>half the difference</b> of the two arcs between them, " + n1 + " and " + n2 + ": ½|" + arcs + "| = <b>" + fmt(Math.abs(arc1 - arc2) / 2) + "°</b>.";
        return { body: body, caption: cap + " Drag an endpoint until P crosses the circle to switch between the two rules." };
      }
    });
  } };

  W["equilateral-triangle-facts"] = { mount: function (host) {
    var Cn = [220, 200];
    mountGeo(host, {
      title: "Equilateral triangle",
      hint: "Drag a vertex to resize.",
      w: 440, h: 400,
      init: { A: [220, 65] },
      drag: { A: { constrain: function (xy) { var d = Math.max(55, Math.min(185, dist(xy, Cn))); return add(Cn, mul(norm(sub(xy, Cn)), d)); } } },
      render: function (p) {
        var R = dist(p.A, Cn), th = Math.atan2(p.A[1] - Cn[1], p.A[0] - Cn[0]);
        function vert(k) { var a = th + 2 * Math.PI * k / 3; return [Cn[0] + R * Math.cos(a), Cn[1] + R * Math.sin(a)]; }
        var A = vert(0), B = vert(1), C = vert(2);
        var s = dist(A, B), h = s * Math.sqrt(3) / 2, r = R / 2, area = s * s * Math.sqrt(3) / 4;
        var M = mid(B, C);
        var body = circ(Cn, R, "gc-dash") + circ(Cn, r, "gc-grn") + polyS([A, B, C], "gtri") +
          seg(A, M, "gl-acc") + seg(Cn, A, "gl-gold") + seg(Cn, M, "gl-grn") +
          dotS(Cn, "gd", 3) + dotS(A, "gd-acc", 5) + dotS(B, "gd") + dotS(C, "gd") +
          txt(add(mid(A, M), [10, 0]), "h", "gt-acc") + txt(add(mid(Cn, A), [-14, 0]), "R", "gt-gold") + txt(add(mid(Cn, M), [10, 6]), "r", "gt-grn") +
          txt(add(mid(B, C), [-6, 20]), "s", "gt");
        return { body: body, caption: "s = <b>" + uL(s) + "</b> → h = s√3/2 = <b>" + uL(h) + "</b>, area = s²√3/4 = <b>" + uA(area) + "</b>, R = s/√3 = <b>" + uL(R) + "</b>, r = s/(2√3) = <b>" + uL(r) + "</b>. Note R = 2r and h = R + r: the center is the same point for all four triangle centers." };
      }
    });
  } };

  // ---------- trapezoid / parallelogram areas ----------
  W["trapezoid-parallelogram-areas"] = { mount: function (host) {
    mountGeo(host, {
      title: "Trapezoid area",
      hint: "Drag the top side.",
      w: 450, h: 350,
      init: { P: [150, 120], Q: [300, 120], B: [370, 290] },
      drag: {
        P: { constrain: function (xy, p) { return [Math.min(xy[0], p.Q[0] - 30), Math.max(26, Math.min(250, xy[1]))]; } },
        Q: { constrain: function (xy, p) { return [Math.max(xy[0], p.P[0] + 30), p.P[1]]; } },
        B: { constrain: function (xy) { return [Math.max(180, xy[0]), 290]; } }
      },
      render: function (p) {
        p.Q = [Math.max(p.Q[0], p.P[0] + 30), p.P[1]];
        var A = [80, 290], Bv = p.B, D = p.P, C = p.Q;
        var b1 = dist(D, C), b2 = dist(A, Bv), h = Math.abs(290 - p.P[1]);
        var area = Math.abs(sarea([A, Bv, C, D]));
        var Mm = [ (A[0] + D[0]) / 2, (A[1] + D[1]) / 2 ], Mn = [ (Bv[0] + C[0]) / 2, (Bv[1] + C[1]) / 2 ];
        var body = polyS([A, Bv, C, D], "gtri") +
          seg(D, C, "gl-gold") + seg(A, Bv, "gl-grn") + seg(Mm, Mn, "gl-acc") +
          seg(D, [D[0], 290], "gl-dash") +
          dotS(p.P, "gd-acc", 5) + dotS(p.Q, "gd-acc", 5) + dotS(p.B, "gd-acc", 5) + dotS(A, "gd") +
          txt(add(mid(D, C), [-6, -8]), "b₁", "gt-gold") + txt(add(mid(A, Bv), [-6, 20]), "b₂", "gt-grn") +
          txt(add(mid(Mm, Mn), [-6, -8]), "m", "gt-acc") + txt(add(mid(D, [D[0], 290]), [-16, 4]), "h", "gt");
        return { body: body, caption: "b₁ = " + uL(b1) + ", b₂ = " + uL(b2) + ", h = " + uL(h) + " → area = ½(b₁+b₂)h = <b>" + uA(area) + "</b>. The midsegment m = <b>" + uL(dist(Mm, Mn)) + "</b> is the average ½(b₁+b₂), so area = m·h. Drag until b₁ = b₂ and it becomes a parallelogram (area = bh)." };
      }
    });
  } };

  // ---------- shared-angle area ratio ----------
  W["shared-angle-area-ratio"] = { mount: function (host) {
    var A = [90, 300], RAY = norm(sub([250, 90], A)), TMAX = rayMax(A, RAY, 450, 360, 24);
    mountGeo(host, {
      title: "Shared angle",
      hint: "Drag the four points along the two rays.",
      w: 450, h: 360,
      init: { B: [370, 300], C: [250, 90], D: [250, 300], E: [190, 175] },
      drag: {
        B: { constrain: function (xy) { return [Math.max(A[0] + 90, xy[0]), 300]; } },
        D: { constrain: function (xy) { return [Math.max(A[0] + 40, xy[0]), 300]; } },
        C: { constrain: function (xy, p) { var t = Math.max(120, Math.min(TMAX, dot(sub(xy, A), RAY))); return add(A, mul(RAY, t)); } },
        E: { constrain: function (xy, p) { var t = Math.max(50, Math.min(TMAX, dot(sub(xy, A), RAY))); return add(A, mul(RAY, t)); } }
      },
      render: function (p) {
        p.C = add(A, mul(RAY, Math.max(120, Math.min(TMAX, dot(sub(p.C, A), RAY)))));
        p.E = add(A, mul(RAY, Math.max(50, Math.min(TMAX, dot(sub(p.E, A), RAY)))));
        p.B = [p.B[0], 300]; p.D = [p.D[0], 300];
        var big = Math.abs(sarea([A, p.B, p.C])), small = Math.abs(sarea([A, p.D, p.E]));
        var ab = dist(A, p.B), ac = dist(A, p.C), ad = dist(A, p.D), ae = dist(A, p.E);
        var body = polyS([A, p.B, p.C], "gtri") + polyS([A, p.D, p.E], "gtri-fill") +
          seg(A, p.B, "gl-gold") + seg(A, p.C, "gl-grn") + seg(p.B, p.C, "gl") + seg(p.D, p.E, "gl-acc") +
          dotS(A, "gd", 4) + dotS(p.B, "gd-gold", 5) + dotS(p.C, "gd-grn", 5) + dotS(p.D, "gd-acc", 5) + dotS(p.E, "gd-acc", 5) +
          txt(add(A, [-18, 6]), "A") + lbl(p.B, A, "B", "gt-gold") + lbl(p.C, A, "C", "gt-grn") +
          txt(add(p.D, [-4, 22]), "D", "gt-acc") + txt(add(p.E, [-20, 0]), "E", "gt-acc");
        return { body: body, caption: "[ADE] / [ABC] = " + uA(small) + " / " + uA(big) + " = <b>" + fmt(small / (big || 1)) + "</b>, exactly (AD/AB)(AE/AC) = (" + uL(ad) + "/" + uL(ab) + ")(" + uL(ae) + "/" + uL(ac) + ") = <b>" + fmt((ad / (ab || 1)) * (ae / (ac || 1))) + "</b>. The shared angle A cancels out of ½·(side)(side)·sin A." };
      }
    });
  } };

  // ---------- Angle chasing: a puzzle ----------
  // A random cyclic quadrilateral with both diagonals; every arc is an even number of degrees,
  // so every angle in the figure is a whole number. One angle is given; the reader marks every
  // angle equal to it and presses Check, and each correct angle shows the reason it is equal:
  // inscribed angles on the same chord, on equal chords, or vertical angles. Half the puzzles
  // make A the midpoint of arc BD, so AB = AD and the isosceles triangle adds equalities.
  W["angle-chasing"] = { mount: function (host) {
    if (!host) return;
    var wrap = document.createElement("div");
    wrap.className = "geo-widget ac-game";
    wrap.innerHTML = '<div class="geo-title">Angle-chasing puzzle</div>' +
      '<p class="ac-intro">Four points on a circle, joined around and across; sides with the same tick marks are equal, and a line touching the circle at one point is a tangent. The blue angle is given. Click every other angle equal to it, then press Check. Each small wedge is one angle; on Hard, the thin band around a vertex is the whole angle of the quadrilateral there, and one side runs on past a vertex to X. Solve a puzzle perfectly to build a streak.</p>' +
      '<div class="ac-bar ac-top"><span class="ac-levels" role="radiogroup" aria-label="Difficulty"><button type="button" role="radio" class="ac-btn" data-lv="easy" aria-checked="false">Easy</button><button type="button" role="radio" class="ac-btn" data-lv="medium" aria-checked="true">Medium</button><button type="button" role="radio" class="ac-btn" data-lv="hard" aria-checked="false">Hard</button></span></div>' +
      '<svg viewBox="0 0 400 340" class="geo-svg" role="img" aria-label="Angle-chasing puzzle"></svg>' +
      '<div class="ac-bar"><button type="button" class="ac-btn" data-ac="check">Check</button><button type="button" class="ac-btn" data-ac="new">New puzzle</button><span class="ac-score"></span></div>' +
      '<div class="geo-cap ac-out"></div>';
    host.appendChild(wrap);
    var svg = wrap.querySelector("svg"), out = wrap.querySelector(".ac-out"), score = wrap.querySelector(".ac-score");
    var O = [200, 172], R = 132, st = null, level = "medium", streak = 0;
    var deg = function (x) { return x * 180 / Math.PI; };
    function angleAt(V, X, Y) { var a = sub(X, V), b = sub(Y, V); return deg(Math.acos(Math.max(-1, Math.min(1, dot(a, b) / (len(a) * len(b)))))); }
    function randInt(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
    function puzzle() {
      for (var tries = 0; tries < 60; tries++) {
        var st2 = build();
        if (st2) return st2;
      }
      return build(true);
    }
    // One random configuration. Arcs AB, BC, CD, DA are even numbers of degrees, so every angle
    // is a whole number. Features drawn at random: equal sides (AB = AD, and sometimes also
    // CB = CD, which makes AC a diameter), and a tangent at one vertex with its two
    // tangent-chord angles.
    function build(force) {
      // Easy: a plain cyclic quadrilateral. Medium: one feature, equal sides or a tangent.
      // Hard: equal sides (AB = AD, or three equal sides AB = BC = DA) and a tangent together, one side extended past a vertex (its exterior
      // angle), and the whole interior angle at each vertex as a ring, so the equalities chain
      // through several theorems.
      var pairs, withTan, withExt = false, withRings = false, arcs;
      if (level === "easy") { pairs = 0; withTan = false; }
      else if (level === "medium") { withTan = Math.random() < 0.5; pairs = withTan ? 0 : 1; }
      else { pairs = Math.random() < 0.5 ? 1 : 2; withTan = true; withExt = true; withRings = true; }
      for (;;) {
        if (pairs === 2) { var x = 2 * randInt(22, 50); arcs = [x, x, 360 - 3 * x, x]; if (Math.abs(arcs[2] - x) < 12 || arcs[2] === 180) continue; }   // AB = BC = DA
        else if (pairs === 1) { var ab = 2 * randInt(22, 55), bc = 2 * randInt(20, 70); arcs = [ab, bc, 360 - 2 * ab - bc, ab]; }
        else { var a1 = 2 * randInt(20, 80), a2 = 2 * randInt(20, 80), a3 = 2 * randInt(20, 80); arcs = [a1, a2, a3, 360 - a1 - a2 - a3]; }
        if (arcs.every(function (q) { return q >= 40 && q <= 150; })) break;   // no arc over 150°, so no corner of the figure is cramped
      }
      var start = -90 - arcs[3] / 2 + randInt(-25, 25), th = [start], i;
      for (i = 0; i < 3; i++) th.push(th[i] + arcs[i]);
      var names = ["A", "B", "C", "D"], pts = {};
      th.forEach(function (t, k) { pts[names[k]] = [O[0] + R * Math.cos(t * Math.PI / 180), O[1] + R * Math.sin(t * Math.PI / 180)]; });
      pts.P = lineInt(pts.A, pts.C, pts.B, pts.D);
      // Each angle records the chord it stands on, which is what makes two angles equal.
      var spec = [["A", "B", "C"], ["A", "C", "D"], ["B", "C", "D"], ["B", "D", "A"], ["C", "D", "A"], ["C", "A", "B"], ["D", "A", "B"], ["D", "B", "C"],
                  ["P", "A", "B"], ["P", "B", "C"], ["P", "C", "D"], ["P", "D", "A"]];
      var angles = spec.map(function (t) { return { v: t[0], x: t[1], y: t[2], kind: t[0] === "P" ? "P" : "ins", chord: t[0] === "P" ? null : [t[1], t[2]] }; });
      var tan = null, st_ext = null;
      if (withTan) {
        var ti = randInt(0, 3), T = names[ti], N1 = names[(ti + 1) % 4], N2 = names[(ti + 3) % 4];
        var d = norm(perp(sub(pts[T], O)));
        if (dot(d, sub(pts[N1], pts[T])) < 0) d = mul(d, -1);
        var reach = function (dir) { for (var L = 90; L > 30; L -= 10) { var q = add(pts[T], mul(dir, L)); if (q[0] > 14 && q[0] < 386 && q[1] > 14 && q[1] < 326) return q; } return add(pts[T], mul(dir, 30)); };
        pts.E = reach(d); pts.F = reach(mul(d, -1));
        tan = { T: T };
        angles.push({ v: T, x: "E", y: N1, kind: "tan", chord: [T, N1] }, { v: T, x: "F", y: N2, kind: "tan", chord: [T, N2] });
      }
      if (withExt) {
        // Extend side WV past V to X; the exterior angle at V lies between VX and V's other side VU.
        var vi = randInt(0, 3), V = names[vi], W = names[(vi + 3) % 4], U2 = names[(vi + 1) % 4];
        if (tan && tan.T === V) { vi = (vi + 1) % 4; V = names[vi]; W = names[(vi + 3) % 4]; U2 = names[(vi + 1) % 4]; }
        var dir = norm(sub(pts[V], pts[W])), L = 80;
        while (L > 30) { var qx = add(pts[V], mul(dir, L)); if (qx[0] > 14 && qx[0] < 386 && qx[1] > 14 && qx[1] < 326) break; L -= 10; }
        pts.X = add(pts[V], mul(dir, L));
        angles.push({ v: V, x: "X", y: U2, kind: "ext", chord: [W, U2] });
        st_ext = { V: V, W: W };
      }
      if (withRings) names.forEach(function (n, k) { angles.push({ v: n, x: names[(k + 3) % 4], y: names[(k + 1) % 4], kind: "int", chord: [names[(k + 3) % 4], names[(k + 1) % 4]] }); });
      angles.forEach(function (a, k) { a.k = k; a.sel = false; a.m = Math.round(angleAt(pts[a.v], pts[a.x], pts[a.y])); });
      var minPartners = level === "hard" ? 3 : 1;
      // A right angle is never the given one: its partners would be right angles for unrelated reasons.
      var pool = angles.filter(function (a) { return a.kind !== "P" && a.m !== 90 && angles.filter(function (b) { return b !== a && b.m === a.m; }).length >= minPartners; });
      if (!pool.length && !force) return null;
      if (!pool.length) pool = angles.filter(function (a) { return a.kind !== "P"; });
      // Prefer a given angle with several partners: those make the better puzzles.
      pool.sort(function (a, b) { return Math.random() - 0.5; });
      // Score a candidate by its partners, and on Hard also by how many kinds of angle (inscribed,
      // tangent-chord, exterior, whole interior) its equal set mixes: those chains are the fun ones.
      var score = function (a) {
        var set = angles.filter(function (b) { return b.m === a.m; }), kinds = {};
        set.forEach(function (b) { kinds[b.kind] = 1; });
        return set.length + (level === "hard" ? 3 * Object.keys(kinds).length : 0);
      };
      var given = pool.reduce(function (best, a) { var n = score(a); return !best || n > best.n ? { a: a, n: n } : best; }, null).a;
      return { pts: pts, angles: angles, given: given, arcs: arcs, pairs: pairs, tan: tan, ext: st_ext, checked: false };
    }
    function chordLen(c) { return dist(st.pts[c[0]], st.pts[c[1]]); }
    function chordName(c) { return c.slice().sort().join(""); }
    function reason(a) {
      var g = st.given;
      if (a.kind === "P") return "an angle between the diagonals is half the sum of the arcs cut off by it and by its vertical angle, and here that half-sum equals the given angle";
      var notes = [];
      if (a.kind === "tan" || g.kind === "tan") notes.push("an angle between a tangent and a chord equals the inscribed angle on that chord from the other side");
      if (a.kind === "ext" || g.kind === "ext") notes.push("an exterior angle of a cyclic quadrilateral equals the interior angle at the opposite vertex");
      var cg = chordName(g.chord), ca = chordName(a.chord), tanNote = notes.length ? " (" + notes.join("; ") + ")" : "";
      if (cg === ca) return "both stand on the chord " + cg + tanNote;
      if (Math.abs(chordLen(g.chord) - chordLen(a.chord)) < 1e-6) return "they stand on the equal chords " + cg + " and " + ca + ", marked with the same ticks" + tanNote;
      return "the arcs they stand on are equal";
    }
    function wedge(a, r) {
      var V = st.pts[a.v], X = st.pts[a.x], Y = st.pts[a.y];
      var u = norm(sub(X, V)), w = norm(sub(Y, V)), p1 = add(V, mul(u, r)), p2 = add(V, mul(w, r));
      var cross = u[0] * w[1] - u[1] * w[0];
      return "M" + r1(V[0]) + "," + r1(V[1]) + " L" + r1(p1[0]) + "," + r1(p1[1]) + " A" + r + "," + r + " 0 0 " + (cross > 0 ? 1 : 0) + " " + r1(p2[0]) + "," + r1(p2[1]) + " Z";
    }
    // The whole interior angle at a vertex, drawn as a thin band outside the small wedges.
    function ring(a, r0, r1_) {
      var V = st.pts[a.v], u = norm(sub(st.pts[a.x], V)), w = norm(sub(st.pts[a.y], V)), cross = u[0] * w[1] - u[1] * w[0], sw = cross > 0 ? 1 : 0;
      var P1 = add(V, mul(u, r1_)), P2 = add(V, mul(w, r1_)), Q2 = add(V, mul(w, r0)), Q1 = add(V, mul(u, r0));
      var f = function (q) { return r1(q[0]) + "," + r1(q[1]); };
      return "M" + f(Q1) + " L" + f(P1) + " A" + r1_ + "," + r1_ + " 0 0 " + sw + " " + f(P2) + " L" + f(Q2) + " A" + r0 + "," + r0 + " 0 0 " + (1 - sw) + " " + f(Q1) + " Z";
    }
    function ticks(X, Y, n) {
      var m = mid(X, Y), u = norm(sub(Y, X)), v = perp(u), out = "";
      for (var i = 0; i < n; i++) { var c = add(m, mul(u, (i - (n - 1) / 2) * 6)); out += seg(add(c, mul(v, 7)), add(c, mul(v, -7)), "gl-acc"); }
      return out;
    }
    function draw() {
      var p = st.pts, body = circ(O, R, "gc");
      if (st.tan) { var tl = lineSpan(p.E, p.F, 400, 340); body += seg(tl[0], tl[1], "gl"); }
      body += polyS([p.A, p.B, p.C, p.D], "gtri") + seg(p.A, p.C, "gl") + seg(p.B, p.D, "gl");
      if (st.ext) body += seg(p[st.ext.V], p.X, "gtri");
      // Every set of equal chords gets its own number of ticks, whether the puzzle built it
      // (AB = AD) or the random arcs made it by chance: the check treats both as equal, so the
      // figure must show both (a chance pair once went unmarked).
      var chords = [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ["A", "C"], ["B", "D"]], groups = [];
      chords.forEach(function (c) {
        var L = dist(p[c[0]], p[c[1]]), g = null;
        groups.forEach(function (h) { if (Math.abs(h.L - L) < 1e-6) g = h; });
        if (g) g.cs.push(c); else groups.push({ L: L, cs: [c] });
      });
      groups.filter(function (g) { return g.cs.length > 1; }).forEach(function (g, k) {
        g.cs.forEach(function (c) { body += ticks(p[c[0]], p[c[1]], k + 1); });
      });
      // Neighbouring wedges at one point alternate between two radii, so they never overlap.
      // Order the wedges at each point by direction, so the alternation is between true neighbours.
      var dirOf = function (a) { var V = st.pts[a.v], b = add(norm(sub(st.pts[a.x], V)), norm(sub(st.pts[a.y], V))); return Math.atan2(b[1], b[0]); };
      var seen = {};
      st.angles.slice().sort(function (a, b) { return a.v < b.v ? -1 : a.v > b.v ? 1 : dirOf(a) - dirOf(b); }).forEach(function (a) {
        var cls = "ac-w" + (a.kind === "int" ? " ac-ring" : "");
        var rr;
        if (a.kind === "int") rr = 44;
        else { var n = seen[a.v] = (seen[a.v] || 0) + 1; rr = (a.v === "P" ? 18 : 24) + ((n % 2) ? 0 : 9); }
        if (a === st.given) cls += " ac-given";
        else if (st.checked) { var eq = a.m === st.given.m; cls += eq && a.sel ? " ac-ok" : eq ? " ac-miss" : a.sel ? " ac-wrong" : ""; }
        else if (a.sel) cls += " ac-sel";
        a.r = rr;
        body += '<path d="' + (a.kind === "int" ? ring(a, 40, 47) : wedge(a, rr)) + '" class="' + cls + '" data-k="' + a.k + '"/>';
      });
      ["A", "B", "C", "D"].forEach(function (n) { body += dotS(p[n], "gd") + lbl(p[n], O, n); });
      if (st.ext) body += txt(add(p.X, mul(norm(sub(p.X, p[st.ext.V])), 12)), "X", "gt");
      if (st.tan) body += txt(add(p.E, mul(norm(sub(p.E, p[st.tan.T])), 12)), "E", "gt") + txt(add(p.F, mul(norm(sub(p.F, p[st.tan.T])), 12)), "F", "gt");
      body += dotS(p.P, "gd", 3) + txt(add(p.P, [24, 22]), "P", "gt");
      var g = st.given, bis = norm(add(norm(sub(st.pts[g.x], st.pts[g.v])), norm(sub(st.pts[g.y], st.pts[g.v]))));
      body += txt(add(st.pts[g.v], mul(bis, (g.r || 24) + 18)), g.m + "°", "gt-acc");
      svg.innerHTML = body;
    }
    function fresh() { st = puzzle(); out.innerHTML = "The given angle is ∠" + st.given.x + st.given.v + st.given.y + " = " + st.given.m + "°."; score.textContent = ""; draw(); }
    svg.addEventListener("click", function (e) {
      var w = e.target.closest && e.target.closest(".ac-w"); if (!w || st.checked) return;
      var a = st.angles[+w.getAttribute("data-k")]; if (a === st.given) return;
      a.sel = !a.sel; draw();
    });
    wrap.addEventListener("click", function (e) {
      var lv = e.target.closest && e.target.closest("[data-lv]");
      if (lv) { level = lv.getAttribute("data-lv"); wrap.querySelectorAll("[data-lv]").forEach(function (x) { x.setAttribute("aria-checked", x === lv ? "true" : "false"); }); fresh(); return; }
      var b = e.target.closest && e.target.closest("[data-ac]"); if (!b) return;
      if (b.getAttribute("data-ac") === "new") { fresh(); return; }
      if (st.checked) return;
      st.checked = true;
      var eq = st.angles.filter(function (a) { return a !== st.given && a.m === st.given.m; });
      var hit = eq.filter(function (a) { return a.sel; }).length, wrong = st.angles.filter(function (a) { return a.sel && a.m !== st.given.m; }).length;
      streak = hit === eq.length && !wrong ? streak + 1 : 0;
      score.textContent = hit + " of " + eq.length + " found" + (wrong ? ", " + wrong + " marked wrongly" : "") + "." + (streak ? "  Streak: " + streak + (streak >= 3 ? " \u2605" : "") : "");
      out.innerHTML = "The given angle is ∠" + st.given.x + st.given.v + st.given.y + " = " + st.given.m + "°." +
        (eq.length ? "<ul class=\"ac-reasons\">" + eq.map(function (a) { return "<li><b>∠" + a.x + a.v + a.y + "</b>" + (a.sel ? "" : " (missed)") + ": " + reason(a) + ".</li>"; }).join("") + "</ul>" : " No other angle in this figure equals it; press New puzzle.") +
        "<span class=\"ac-key\">Green: found. Dashed red: missed. Red: not equal.</span>";
      draw();
    });
    fresh();
  } };
  // ---------- Olympiad lemmas with a draggable triangle (2026-10-16) ----------
  // Each recomputes its configuration as the triangle moves, and the caption carries the
  // invariant as numbers, so the reader sees the fact hold for every shape.
  function ccLabelABC(p) { var G = centroid(p.A, p.B, p.C); return lbl(p.A, G, "A") + lbl(p.B, G, "B") + lbl(p.C, G, "C"); }
  function farInt(O, R, from, through) { var q = circleLine(O, R, from, through); if (!q) return through; return dist(q[0], from) > dist(q[1], from) ? q[0] : q[1]; }
  function onSeg(xy, P, Q, lo, hi) { var d = sub(Q, P), t = dot(sub(xy, P), d) / (dot(d, d) || 1); t = Math.max(lo || 0.08, Math.min(hi || 0.92, t)); return add(P, mul(d, t)); }
  function angDeg(V, X, Y) { var a = sub(X, V), b = sub(Y, V); return Math.acos(Math.max(-1, Math.min(1, dot(a, b) / ((len(a) * len(b)) || 1)))) * 180 / Math.PI; }
  function u(x) { return fmt(x / U); }
  var TRI = { A: [170, 75], B: [80, 300], C: [345, 290] };

  W["incenter-excenter-lemma"] = { mount: function (host) {
    mountGeo(host, {
      title: "Incenter–Excenter Lemma",
      hint: "Drag A, B, or C. M is where the bisector AI meets the circumcircle again; the dashed circle centered at M passes through B, C, I, and the excenter Iₐ.",
      w: 420, h: 440, init: TRI, drag: { A: {}, B: {}, C: {} },
      render: function (p) {
        var O = circum(p.A, p.B, p.C), R = dist(O, p.A), I = incenter(p.A, p.B, p.C), M = farInt(O, R, p.A, I), IA = sub(mul(M, 2), I);
        var body = circ(O, R, "gc") + circ(M, dist(M, p.B), "gl-dash") + polyS([p.A, p.B, p.C], "gtri") + seg(p.A, IA, "gl-acc") +
          seg(M, p.B, "gl-gold") + seg(M, p.C, "gl-gold") +
          dotS(I, "gd-grn", 4.5) + dotS(IA, "gd-grn", 4.5) + dotS(M, "gd-gold", 4.5) + dotS(p.A, "gd-acc") + dotS(p.B, "gd-acc") + dotS(p.C, "gd-acc") +
          ccLabelABC(p) + txt(add(I, [10, -6]), "I", "gt-grn") + txt(add(IA, [10, 4]), "Iₐ", "gt-grn") + txt(add(M, [12, 4]), "M", "gt-gold");
        return { body: body, caption: "MB = <b>" + u(dist(M, p.B)) + "</b>, MC = <b>" + u(dist(M, p.C)) + "</b>, MI = <b>" + u(dist(M, I)) + "</b>, MIₐ = <b>" + u(dist(M, IA)) + "</b>: all four are equal, so B, C, I, Iₐ lie on one circle centered at M." };
      }
    });
  } };

  W["iran-lemma"] = { mount: function (host) {
    mountGeo(host, {
      title: "Iran Lemma",
      hint: "Drag A, B, or C. K is where the bisector BI meets the line EF through two touch points of the incircle; CK stays perpendicular to BI, and K stays on the dashed midline parallel to AB.",
      w: 420, h: 400, init: { A: [150, 70], B: [70, 320], C: [360, 320] }, drag: { A: {}, B: {}, C: {} },
      render: function (p) {
        var I = incenter(p.A, p.B, p.C), D = foot(I, p.B, p.C), E = foot(I, p.C, p.A), F = foot(I, p.A, p.B), r = dist(I, D);
        var K = lineInt(p.B, I, E, F), Ma = mid(p.B, p.C), Mb = mid(p.C, p.A);
        var ml = lineSpan(Ma, Mb, 420, 400), ef = lineSpan(E, F, 420, 400);
        var offMid = Math.abs((Mb[0] - Ma[0]) * (K[1] - Ma[1]) - (Mb[1] - Ma[1]) * (K[0] - Ma[0])) / (dist(Ma, Mb) || 1);
        var body = circ(I, r, "gc-acc") + polyS([p.A, p.B, p.C], "gtri") + seg(ml[0], ml[1], "gl-dash") + seg(ef[0], ef[1], "gl") +
          seg(p.B, K, "gl-acc") + seg(p.C, K, "gl-gold") + rAngle(K, p.B, p.C, 9) +
          dotS(E, "gd") + dotS(F, "gd") + dotS(I, "gd-grn", 4) + dotS(K, "gd-gold", 5) + dotS(p.A, "gd-acc") + dotS(p.B, "gd-acc") + dotS(p.C, "gd-acc") +
          ccLabelABC(p) + txt(add(E, [10, -2]), "E", "gt") + txt(add(F, [-14, -2]), "F", "gt") + txt(add(I, [8, 14]), "I", "gt-grn") + txt(add(K, [10, -8]), "K", "gt-gold");
        return { body: body, caption: "∠BKC = <b>" + fmt(angDeg(K, p.B, p.C)) + "°</b> and the distance from K to the midline is <b>" + u(offMid) + "</b>, for every triangle." };
      }
    });
  } };

  W["humpty-queue-points"] = { mount: function (host) {
    mountGeo(host, {
      title: "The Humpty point",
      hint: "Drag A, B, or C. X is the foot of the perpendicular from the orthocenter H to the median AM; it stays on the dashed circle through B, H, C.",
      w: 420, h: 420, init: TRI, drag: { A: {}, B: {}, C: {} },
      render: function (p) {
        var H = ortho(p.A, p.B, p.C), M = mid(p.B, p.C), X = foot(H, p.A, M), Oc = circum(p.B, H, p.C), rc = dist(Oc, p.B);
        var body = circ(Oc, rc, "gl-dash") + polyS([p.A, p.B, p.C], "gtri") + seg(p.A, M, "gl-acc") + seg(H, X, "gl-gold") + rAngle(X, H, M, 8) +
          dotS(H, "gd", 4) + dotS(M, "gd", 3.5) + dotS(X, "gd-gold", 5) + dotS(p.A, "gd-acc") + dotS(p.B, "gd-acc") + dotS(p.C, "gd-acc") +
          ccLabelABC(p) + txt(add(H, [10, -6]), "H", "gt") + txt(add(M, [0, 16]), "M", "gt") + txt(add(X, [12, 4]), "X", "gt-gold");
        return { body: body, caption: "MX · MA = <b>" + fmt(dist(M, X) * dist(M, p.A) / (U * U)) + "</b> = MB² = <b>" + fmt(dist(M, p.B) * dist(M, p.B) / (U * U)) + "</b>, and X is <b>" + u(Math.abs(dist(Oc, X) - rc)) + "</b> from the circle BHC: it lies on it." };
      }
    });
  } };

  W["dumpty-point"] = { mount: function (host) {
    mountGeo(host, {
      title: "The Dumpty point",
      hint: "Drag A, B, or C. The symmedian from A meets the circumcircle again at K, and D is the midpoint of AK; D stays on the dashed circle through B, O, C.",
      w: 420, h: 420, init: TRI, drag: { A: {}, B: {}, C: {} },
      render: function (p) {
        var O = circum(p.A, p.B, p.C), R = dist(O, p.A);
        var T = lineInt(p.B, add(p.B, perp(sub(p.B, O))), p.C, add(p.C, perp(sub(p.C, O))));
        var K = farInt(O, R, p.A, T), D = mid(p.A, K), Oc = circum(p.B, O, p.C), rc = dist(Oc, p.B);
        var body = circ(O, R, "gc") + circ(Oc, rc, "gl-dash") + polyS([p.A, p.B, p.C], "gtri") + seg(p.A, K, "gl-acc") + seg(D, p.B, "gl-gold") + seg(D, p.C, "gl-gold") +
          dotS(O, "gd", 3.5) + dotS(K, "gd-acc", 4) + dotS(D, "gd-gold", 5) + dotS(p.A, "gd-acc") + dotS(p.B, "gd-acc") + dotS(p.C, "gd-acc") +
          ccLabelABC(p) + txt(add(O, [10, -6]), "O", "gt") + txt(add(K, [10, 12]), "K", "gt-acc") + txt(add(D, [12, 4]), "D", "gt-gold");
        return { body: body, caption: "DA² = <b>" + fmt(dist(D, p.A) * dist(D, p.A) / (U * U)) + "</b> = DB · DC = <b>" + fmt(dist(D, p.B) * dist(D, p.C) / (U * U)) + "</b>, and D is <b>" + u(Math.abs(dist(Oc, D) - rc)) + "</b> from the circle BOC." };
      }
    });
  } };

  W["shooting-lemma"] = { mount: function (host) {
    var O = [210, 205], R = 150;
    mountGeo(host, {
      title: "Shooting Lemma",
      hint: "Drag B or C around the circle, or D along the chord BC. The small circle touches BC at D and the big circle at T; the line TD always passes through M, the midpoint of the arc BC on the other side.",
      w: 420, h: 420, init: { B: [O[0] - 140, O[1] + 54], C: [O[0] + 140, O[1] + 54], D: [O[0] - 30, O[1] + 54] },
      drag: { B: { constrain: function (xy) { return projectToCircle(xy, O, R); } }, C: { constrain: function (xy) { return projectToCircle(xy, O, R); } },
              D: { constrain: function (xy, pts) { return onSeg(xy, pts.B, pts.C); } } },
      render: function (p) {
        p.B = projectToCircle(p.B, O, R); p.C = projectToCircle(p.C, O, R); p.D = onSeg(p.D, p.B, p.C);
        var bc = sub(p.C, p.B), n = norm(perp(bc));
        if (dot(sub(O, p.D), n) < 0) n = mul(n, -1);                    // n points from BC toward the center
        var od = sub(O, p.D), rho = (R * R - dot(od, od)) / (2 * R - 2 * dot(od, n)), Q = add(p.D, mul(n, rho));
        var T = add(O, mul(norm(sub(Q, O)), R)), M = add(O, mul(n, -R));
        var body = circ(O, R, "gc") + circ(Q, rho, "gc-acc") + seg(p.B, p.C, "gtri") + seg(T, M, "gl-gold") + seg(M, p.B, "gl-dash") + seg(M, p.C, "gl-dash") +
          dotS(T, "gd-gold", 4.5) + dotS(M, "gd-gold", 4.5) + dotS(p.B, "gd-acc") + dotS(p.C, "gd-acc") + dotS(p.D, "gd-acc") +
          lbl(p.B, O, "B") + lbl(p.C, O, "C") + txt(add(p.D, [0, -10]), "D", "gt") + lbl(T, O, "T", "gt-gold") + lbl(M, O, "M", "gt-gold");
        return { body: body, caption: "∠TDM = <b>" + fmt(angDeg(p.D, T, M)) + "°</b> (T, D, M collinear), and MD · MT = <b>" + fmt(dist(M, p.D) * dist(M, T) / (U * U)) + "</b> = MB² = <b>" + fmt(dist(M, p.B) * dist(M, p.B) / (U * U)) + "</b>." };
      }
    });
  } };

  W["archimedes-broken-chord"] = { mount: function (host) {
    var O = [210, 200], R = 150;
    var on = { constrain: function (xy) { return projectToCircle(xy, O, R); } };
    mountGeo(host, {
      title: "Archimedes' Broken Chord",
      hint: "Drag A, B, or C around the circle. M is the midpoint of the arc AC through B, and F is the foot from M to the longer of the chords BA and BC; F always splits the broken chord ABC in half.",
      w: 420, h: 400, init: { A: [O[0] - 145, O[1] + 40], B: [O[0] - 120, O[1] - 90], C: [O[0] + 140, O[1] + 55] }, drag: { A: on, B: on, C: on },
      render: function (p) {
        p.A = projectToCircle(p.A, O, R); p.B = projectToCircle(p.B, O, R); p.C = projectToCircle(p.C, O, R);
        var n = norm(perp(sub(p.C, p.A))), m1 = add(O, mul(n, R)), m2 = add(O, mul(n, -R));
        var side = function (X) { return (p.C[0] - p.A[0]) * (X[1] - p.A[1]) - (p.C[1] - p.A[1]) * (X[0] - p.A[0]); };
        var M = side(m1) * side(p.B) > 0 ? m1 : m2;
        var ab = dist(p.A, p.B), cb = dist(p.C, p.B), longEnd = ab < cb ? p.C : p.A, shortLen = Math.min(ab, cb);
        var F = foot(M, p.B, longEnd);
        var body = circ(O, R, "gc") + seg(p.A, p.B, "gtri") + seg(p.B, p.C, "gtri") + seg(M, F, "gl-gold") + rAngle(F, M, longEnd, 8) +
          seg(M, p.A, "gl-dash") + seg(M, p.C, "gl-dash") +
          dotS(M, "gd-gold", 4.5) + dotS(F, "gd-gold", 4.5) + dotS(p.A, "gd-acc") + dotS(p.B, "gd-acc") + dotS(p.C, "gd-acc") +
          lbl(p.A, O, "A") + lbl(p.B, O, "B") + lbl(p.C, O, "C") + lbl(M, O, "M", "gt-gold") + txt(add(F, [10, 12]), "F", "gt-gold");
        return { body: body, caption: "Shorter chord + BF = <b>" + u(shortLen + dist(p.B, F)) + "</b> = F to the far end = <b>" + u(dist(F, longEnd)) + "</b>: F is the midpoint of the broken chord." };
      }
    });
  } };

  W["perpendicularity-lemma"] = { mount: function (host) {
    mountGeo(host, {
      title: "Perpendicularity Lemma",
      hint: "Drag any of A, B, C, D. The two differences of squares agree exactly when AB is perpendicular to CD; turn CD until the angle reads 90° and watch them meet.",
      w: 420, h: 380, init: { A: [90, 300], B: [320, 90], C: [110, 110], D: [330, 290] }, drag: { A: {}, B: {}, C: {}, D: {} },
      render: function (p) {
        var sq = function (X, Y) { var d = dist(X, Y) / U; return d * d; };
        var ang = angDeg([0, 0], sub(p.B, p.A), sub(p.D, p.C)); if (ang > 90) ang = 180 - ang;
        var body = seg(p.A, p.C, "gl-dash") + seg(p.A, p.D, "gl-dash") + seg(p.B, p.C, "gl-dash") + seg(p.B, p.D, "gl-dash") +
          seg(p.A, p.B, "gl-acc") + seg(p.C, p.D, "gl-gold") +
          dotS(p.A, "gd-acc") + dotS(p.B, "gd-acc") + dotS(p.C, "gd-acc") + dotS(p.D, "gd-acc") +
          txt(add(p.A, [-12, 14]), "A") + txt(add(p.B, [10, -6]), "B") + txt(add(p.C, [-12, -6]), "C") + txt(add(p.D, [10, 14]), "D");
        return { body: body, caption: "AC² − AD² = <b>" + fmt(sq(p.A, p.C) - sq(p.A, p.D)) + "</b>, BC² − BD² = <b>" + fmt(sq(p.B, p.C) - sq(p.B, p.D)) + "</b>; the angle between AB and CD is <b>" + fmt(ang) + "°</b>." };
      }
    });
  } };

  W["isogonal-conjugate"] = { mount: function (host) {
    mountGeo(host, {
      title: "Isogonal conjugate",
      hint: "Drag P inside the triangle, or the vertices. Reflecting AP, BP, CP in the angle bisectors at A, B, C gives three gold lines, and they always meet at one point P*.",
      w: 420, h: 400, valid: function (q) { return inTri(q.P, q.A, q.B, q.C); }, init: { A: [170, 70], B: [70, 320], C: [360, 310], P: [125, 262] }, drag: { A: {}, B: {}, C: {}, P: {} },
      render: function (p) {
        var A = p.A, B = p.B, C = p.C, a = dist(B, C), b = dist(C, A), c = dist(A, B);
        var x = Math.abs(sarea([p.P, B, C])), y = Math.abs(sarea([p.P, C, A])), z = Math.abs(sarea([p.P, A, B]));
        var wa = a * a / (x || 1e-9), wb = b * b / (y || 1e-9), wc = c * c / (z || 1e-9), ws = wa + wb + wc;
        var Q = [(wa * A[0] + wb * B[0] + wc * C[0]) / ws, (wa * A[1] + wb * B[1] + wc * C[1]) / ws];
        var body = polyS([A, B, C], "gtri") + seg(A, p.P, "gl-acc") + seg(B, p.P, "gl-acc") + seg(C, p.P, "gl-acc") +
          seg(A, Q, "gl-gold") + seg(B, Q, "gl-gold") + seg(C, Q, "gl-gold") +
          dotS(Q, "gd-gold", 5) + dotS(p.P, "gd-acc") + dotS(A, "gd-acc") + dotS(B, "gd-acc") + dotS(C, "gd-acc") +
          ccLabelABC(p) + txt(add(p.P, [10, -8]), "P", "gt-acc") + txt(add(Q, [10, 14]), "P*", "gt-gold");
        return { body: body, caption: "At A: ∠BAP = <b>" + fmt(angDeg(A, B, p.P)) + "°</b> and ∠CAP* = <b>" + fmt(angDeg(A, C, Q)) + "°</b>; at B: <b>" + fmt(angDeg(B, C, p.P)) + "°</b> and <b>" + fmt(angDeg(B, A, Q)) + "°</b>. Each pair is equal, and the gold lines meet at P*." };
      }
    });
  } };

  W["miquels-theorem"] = { mount: function (host) {
    mountGeo(host, {
      title: "Miquel's Theorem",
      hint: "Drag D, E, F along the sides, or the vertices. The circles through A, E, F, through B, F, D, and through C, D, E always share one point M.",
      w: 420, h: 420, init: { A: [175, 80], B: [70, 320], C: [360, 310], D: [230, 314], E: [270, 200], F: [120, 205] },
      drag: { A: {}, B: {}, C: {}, D: { constrain: function (xy, q) { return onSeg(xy, q.B, q.C); } }, E: { constrain: function (xy, q) { return onSeg(xy, q.C, q.A); } }, F: { constrain: function (xy, q) { return onSeg(xy, q.A, q.B); } } },
      render: function (p) {
        p.D = onSeg(p.D, p.B, p.C); p.E = onSeg(p.E, p.C, p.A); p.F = onSeg(p.F, p.A, p.B);
        var O1 = circum(p.A, p.E, p.F), O2 = circum(p.B, p.F, p.D), O3 = circum(p.C, p.D, p.E);
        var r1_ = dist(O1, p.A), r2_ = dist(O2, p.B), r3_ = dist(O3, p.C);
        var Mq = sub(mul(foot(p.F, O1, O2), 2), p.F);                     // the second meeting point of circles 1 and 2
        var body = circ(O1, r1_, "gc-acc") + circ(O2, r2_, "gc") + circ(O3, r3_, "gl-dash") + polyS([p.A, p.B, p.C], "gtri") +
          dotS(Mq, "gd-gold", 5) + dotS(p.D, "gd-acc") + dotS(p.E, "gd-acc") + dotS(p.F, "gd-acc") + dotS(p.A, "gd-acc") + dotS(p.B, "gd-acc") + dotS(p.C, "gd-acc") +
          ccLabelABC(p) + txt(add(p.D, [0, 16]), "D") + txt(add(p.E, [12, 0]), "E") + txt(add(p.F, [-14, 0]), "F") + txt(add(Mq, [10, -8]), "M", "gt-gold");
        return { body: body, caption: "M lies on the first two circles by construction; its distance from the third circle is <b>" + u(Math.abs(dist(O3, Mq) - r3_)) + "</b>, so all three circles pass through M." };
      }
    });
  } };
})();
