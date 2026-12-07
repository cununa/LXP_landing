/* LXP 블루 글래스 3D 아이콘 · 장면 (SVG 생성) — data-g3d="hero|parcel|units|diag|money|doc|export" */
(function () {
  var DEFS = '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>' +
    '<linearGradient id="g3Wt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#f2f5fc"/></linearGradient>' +
    '<linearGradient id="g3Wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9eef8"/><stop offset="1" stop-color="#d8e0ef"/></linearGradient>' +
    '<linearGradient id="g3Wr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6deee"/><stop offset="1" stop-color="#c0cbe2"/></linearGradient>' +
    '<linearGradient id="g3Bt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"/><stop offset=".45" stop-color="#cddcff" stop-opacity=".88"/><stop offset=".8" stop-color="#e5dcff" stop-opacity=".82"/><stop offset="1" stop-color="#d2f0ff" stop-opacity=".88"/></linearGradient>' +
    '<linearGradient id="g3Bl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7ea6ff" stop-opacity=".9"/><stop offset=".6" stop-color="#3a70f6" stop-opacity=".88"/><stop offset="1" stop-color="#1f5af0" stop-opacity=".9"/></linearGradient>' +
    '<linearGradient id="g3Br" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2459e6" stop-opacity=".95"/><stop offset=".7" stop-color="#163fb8" stop-opacity=".95"/><stop offset="1" stop-color="#7fd4ff" stop-opacity=".75"/></linearGradient>' +
    '<radialGradient id="g3Bs" cx=".32" cy=".28" r=".85"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"/><stop offset=".35" stop-color="#9cbcff" stop-opacity=".9"/><stop offset=".8" stop-color="#1f5af0" stop-opacity=".92"/><stop offset="1" stop-color="#6fd0ff" stop-opacity=".9"/></radialGradient>' +
    '<filter id="g3blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>' +
    '<filter id="g3blurL" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>' +
    '</defs></svg>';

  var R = 0.866;
  function P(o, x, y, z) { return [o.cx + (x - y) * R, o.cy + (x + y) * 0.5 - z]; }
  function pts(a) { return a.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); }
  function poly(a, f, st) { return '<polygon points="' + pts(a) + '" fill="' + f + '" ' + (st || '') + '/>'; }
  function ln(a, b, st) { return '<line x1="' + a[0].toFixed(1) + '" y1="' + a[1].toFixed(1) + '" x2="' + b[0].toFixed(1) + '" y2="' + b[1].toFixed(1) + '" ' + st + '/>'; }

  var W = { t: 'url(#g3Wt)', l: 'url(#g3Wl)', r: 'url(#g3Wr)', st: 'stroke="#fff" stroke-width=".8" stroke-linejoin="round"' };
  var B = { t: 'url(#g3Bt)', l: 'url(#g3Bl)', r: 'url(#g3Br)', st: 'stroke="#fff" stroke-opacity=".85" stroke-width="1" stroke-linejoin="round"', hl: true };
  var GRID = '#e3e8f3', FLOOR = 'rgba(255,255,255,.55)';

  function box(o, x, y, z, w, d, h, m) {
    var t = [P(o, x, y, z + h), P(o, x + w, y, z + h), P(o, x + w, y + d, z + h), P(o, x, y + d, z + h)];
    var l = [P(o, x, y + d, z), P(o, x + w, y + d, z), P(o, x + w, y + d, z + h), P(o, x, y + d, z + h)];
    var r = [P(o, x + w, y, z), P(o, x + w, y + d, z), P(o, x + w, y + d, z + h), P(o, x + w, y, z + h)];
    var s = poly(l, m.l, m.st) + poly(r, m.r, m.st) + poly(t, m.t, m.st);
    if (m.hl) {
      s += ln(P(o, x, y + d, z + h), P(o, x + w, y + d, z + h), 'stroke="#fff" stroke-opacity=".95" stroke-width="1.6"');
      s += ln(P(o, x + w, y + d, z), P(o, x + w, y + d, z + h), 'stroke="#fff" stroke-opacity=".9" stroke-width="1.4"');
    }
    return s;
  }
  function floors(o, x, y, z, w, d, h, step, c) {
    var s = '';
    for (var k = z + step; k < z + h - 2; k += step) {
      s += ln(P(o, x, y + d, k), P(o, x + w, y + d, k), 'stroke="' + c + '" stroke-width="1"');
      s += ln(P(o, x + w, y, k), P(o, x + w, y + d, k), 'stroke="' + c + '" stroke-width="1"');
    }
    return s;
  }
  function shadow(cx, cy, rx, ry, op, big) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry * 0.7 + '" fill="#192840" opacity="' + op + '" filter="url(#' + (big ? 'g3blurL' : 'g3blur') + ')"/>';
  }
  function pin(x, y, s) {
    var d = 'M' + x + ',' + (y + 30 * s) + ' C' + (x - 4 * s) + ',' + (y + 20 * s) + ' ' + (x - 16 * s) + ',' + (y + 12 * s) + ' ' + (x - 16 * s) + ',' + y +
      ' A' + 16 * s + ',' + 16 * s + ' 0 1 1 ' + (x + 16 * s) + ',' + y + ' C' + (x + 16 * s) + ',' + (y + 12 * s) + ' ' + (x + 4 * s) + ',' + (y + 20 * s) + ' ' + x + ',' + (y + 30 * s) + 'Z';
    return '<path d="' + d + '" fill="url(#g3Bs)" stroke="#fff" stroke-opacity=".9" stroke-width="1.4"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + 6 * s + '" fill="#fff" opacity=".92"/>' +
      '<ellipse cx="' + (x - 6 * s) + '" cy="' + (y - 7 * s) + '" rx="' + 4 * s + '" ry="' + 2.4 * s + '" fill="#fff" opacity=".8" transform="rotate(-30 ' + (x - 6 * s) + ' ' + (y - 7 * s) + ')"/>';
  }
  function coin(cx, cy, r, h, top, side, edge) {
    return '<path d="M' + (cx - r) + ',' + cy + ' v' + h + ' a' + r + ',' + r / 2 + ' 0 0 0 ' + 2 * r + ',0 v' + -h + 'Z" fill="' + side + '" stroke="#fff" stroke-opacity=".7"/>' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + r + '" ry="' + r / 2 + '" fill="' + top + '" stroke="' + edge + '" stroke-width="1"/>';
  }
  var VB = 'viewBox="34 12 132 140"';
  function wrap(s, vb) { return '<svg ' + (vb || VB) + ' aria-hidden="true" focusable="false">' + s + '</svg>'; }

  var IC = {
    parcel: function () {
      var o = { cx: 100, cy: 70 }, s = shadow(100, 138, 62, 14, 0.16);
      s += box(o, 0, 0, 0, 70, 70, 8, W);
      for (var i = 14; i < 70; i += 14) { s += ln(P(o, i, 0, 8), P(o, i, 70, 8), 'stroke="' + GRID + '" stroke-width="1"'); s += ln(P(o, 0, i, 8), P(o, 70, i, 8), 'stroke="' + GRID + '" stroke-width="1"'); }
      s += box(o, 28, 14, 8, 28, 28, 5, B);
      var c = P(o, 42, 28, 13);
      s += '<ellipse cx="' + c[0] + '" cy="' + (c[1] + 2) + '" rx="9" ry="4" fill="#0b1a3a" opacity=".18"/>' + pin(c[0], c[1] - 46, 1.15);
      return wrap(s);
    },
    units: function () {
      var o = { cx: 92, cy: 62 }, s = shadow(96, 136, 62, 14, 0.16);
      s += box(o, 0, 0, 0, 80, 60, 4, W);
      s += box(o, 6, 30, 4, 20, 22, 38, W) + floors(o, 6, 30, 4, 20, 22, 38, 9, GRID);
      s += box(o, 30, 26, 4, 22, 24, 72, B) + floors(o, 30, 26, 4, 22, 24, 72, 9, FLOOR);
      s += box(o, 56, 30, 4, 18, 22, 50, W) + floors(o, 56, 30, 4, 18, 22, 50, 9, GRID);
      return wrap(s);
    },
    diag: function () {
      var o = { cx: 100, cy: 66 }, s = shadow(100, 128, 60, 14, 0.16);
      s += box(o, 0, 0, 0, 72, 52, 4, W);
      s += box(o, 6, 18, 4, 14, 14, 20, W) + box(o, 24, 18, 4, 14, 14, 34, W) + box(o, 42, 18, 4, 14, 14, 26, W) + box(o, 60, 18, 4, 10, 14, 52, B);
      var a = P(o, 13, 25, 30), b = P(o, 31, 25, 44), c = P(o, 49, 25, 36), d = P(o, 65, 25, 62);
      s += '<polyline points="' + pts([a, b, c, d]) + '" fill="none" stroke="#1f5af0" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>';
      [a, b, c, d].forEach(function (p) { s += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3" fill="#fff" stroke="#1f5af0" stroke-width="1.6"/>'; });
      return wrap(s);
    },
    money: function () {
      var o = { cx: 108, cy: 70 }, s = shadow(104, 114, 56, 14, 0.16);
      s += box(o, 0, 0, 0, 72, 40, 4, W);
      s += box(o, 8, 10, 4, 14, 14, 22, W) + box(o, 30, 10, 4, 14, 14, 38, W) + box(o, 52, 10, 4, 14, 14, 60, B);
      var cp = P(o, 20, 32, 4), cx = cp[0], base = cp[1];
      for (var k = 0; k < 4; k++) { var hero = k === 3; s += coin(cx, base - 6 - k * 6, 15, 6, hero ? 'url(#g3Bt)' : 'url(#g3Wt)', hero ? 'url(#g3Br)' : 'url(#g3Wr)', '#fff'); }
      var ty = base - 24;
      s += '<text x="' + cx + '" y="' + (ty + 4) + '" text-anchor="middle" font-family="Pretendard,sans-serif" font-weight="800" font-size="12" fill="#1f5af0" transform="matrix(1 0 0 .55 0 ' + ty * 0.45 + ')">₩</text>';
      return wrap(s);
    },
    doc: function () {
      var o = { cx: 96, cy: 52 }, s = shadow(100, 128, 58, 14, 0.16);
      s += box(o, 12, -10, 0, 52, 68, 3, W);
      s += box(o, 0, 0, 4, 52, 68, 4, W);
      for (var i = 0; i < 5; i++) { var y = 14 + i * 9, len = i === 0 ? 26 : (i === 4 ? 20 : 34); s += ln(P(o, 8, y, 8), P(o, 8 + len, y, 8), 'stroke="' + (i === 0 ? '#1f5af0' : GRID) + '" stroke-width="' + (i === 0 ? 3 : 2.2) + '" stroke-linecap="round"'); }
      var c = P(o, 38, 54, 8);
      s += '<ellipse cx="' + c[0] + '" cy="' + (c[1] + 3) + '" rx="15" ry="7.5" fill="url(#g3Br)"/><ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="15" ry="7.5" fill="url(#g3Bt)" stroke="#fff"/>';
      s += '<path d="M' + (c[0] - 6) + ',' + c[1] + ' l4,2.5 l8,-5" fill="none" stroke="#1f5af0" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>';
      return wrap(s);
    },
    'export': function () {
      var o = { cx: 100, cy: 66 }, s = shadow(100, 130, 60, 14, 0.16);
      s += box(o, 0, 0, 0, 70, 56, 4, W);
      s += box(o, 6, 8, 4, 22, 40, 30, W) + floors(o, 6, 8, 4, 22, 40, 30, 9, GRID);
      s += box(o, 38, 14, 4, 26, 26, 26, B);
      // 위면 화살표(+x 방향, CL2D 로 넘김)
      var z = 30, A = [[42, 24], [52, 24], [52, 20], [60, 27], [52, 34], [52, 30], [42, 30]].map(function (q) { return P(o, q[0], q[1], z); });
      s += poly(A, '#ffffff', 'opacity=".95"');
      return wrap(s);
    },
    hero: function () {
      var o = { cx: 250, cy: 120 }, s = shadow(255, 300, 190, 30, 0.19, true);
      s += box(o, 0, 0, 0, 200, 170, 10, W);
      var H = [[18, 30, 12, 24], [26, 14, 40, 20], [22, 36, 16, 28], [30, 18, 24, 12]], parts = [];
      for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) {
        var x = 10 + i * 48, y = 8 + j * 40;
        if (i === 2 && j === 1) parts.push({ k: x + y, s: box(o, x, y, 10, 40, 32, 4, B) + box(o, x + 6, y + 5, 14, 28, 22, 86, B) + floors(o, x + 6, y + 5, 14, 28, 22, 86, 10, FLOOR) });
        else parts.push({ k: x + y, s: box(o, x, y, 10, 40, 32, H[j][i], W) });
      }
      parts.sort(function (a, b) { return a.k - b.k; }).forEach(function (p) { s += p.s; });
      var t = P(o, 120, 58, 100);
      s += pin(t[0], t[1] - 30, 1.3);
      return wrap(s, 'viewBox="40 0 430 345"');
    }
  };

  function run() {
    document.body.insertAdjacentHTML('afterbegin', DEFS);
    var els = document.querySelectorAll('[data-g3d]');
    for (var n = 0; n < els.length; n++) { var f = IC[els[n].getAttribute('data-g3d')]; if (f) els[n].innerHTML = f(); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
