var Art = (function () {
  'use strict';

  function r1(n) { return Math.round(n * 10) / 10; }
  function nuqta(x, y, h, cls) {
    return '<path class="' + cls + '" d="M' + r1(x) + ' ' + r1(y - h) + 'l' + h + ' ' + h + '-' + h + ' ' + h + '-' + h + '-' + h + 'z"/>';
  }
  function coin(x, y, w) { return '<rect class="a-coin" x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="6.4" rx="3.2"/>'; }
  function vignette(body) { return '<svg class="vignette" viewBox="0 0 132 84" width="132" height="84" fill="none" aria-hidden="true">' + body + '</svg>'; }

  var mark = '<svg viewBox="0 0 100 100" role="img" aria-label="ميزان"><defs><linearGradient id="mz-tile" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E28460"/><stop offset="1" stop-color="#B94F30"/></linearGradient></defs>' +
    '<rect width="100" height="100" rx="26" fill="url(#mz-tile)"/>' +
    '<path d="M21 50 50 17l29 33" fill="none" stroke="#FFF6EC" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M19 48c0 24 13 37 31 37s31-13 31-37c-6 14-17 21-31 21S25 62 19 48z" fill="#FFF6EC"/>' +
    '<path class="mark-point" d="M50 37l12 12-12 12-12-12z" fill="#FFD58A"/></svg>';

  function scale() {
    var points = [[53, 118], [70, 118], [87, 118], [61.5, 109.5], [78.5, 109.5], [70, 101]].map(function (p) { return nuqta(p[0], p[1], 8, 'a-point'); }).join('');
    var coins = [105, 112, 119].map(function (y) { return coin(270, y, 21); }).join('') + [112, 119].map(function (y) { return coin(292, y, 19); }).join('');
    return '<svg class="scale-art" viewBox="0 0 360 188" width="300" height="157" fill="none" aria-hidden="true">' +
      '<circle class="a-disc" cx="180" cy="96" r="84"/>' +
      '<path class="a-dial" d="M150 31a46 46 0 0 1 60 0"/>' +
      '<path class="a-line" d="M180 66v106"/>' +
      '<path class="a-solid" d="M150 180c2-11 13-16 30-16s28 5 30 16z"/>' +
      '<g class="sa-beam"><path class="a-needle" d="M180 66V28"/><path class="a-beam" d="M70 66Q180 54 290 66"/>' +
      '<g class="sa-pan sa-left"><path class="a-line" d="M38 126 70 66l32 60"/>' + points + '<path class="a-bowl" d="M32 126h76c0 17-16 26-38 26s-38-9-38-26z"/></g>' +
      '<g class="sa-pan sa-right"><path class="a-line" d="M258 126l32-60 32 60"/>' + coins + '<path class="a-bowl" d="M252 126h76c0 17-16 26-38 26s-38-9-38-26z"/></g>' +
      '</g>' + nuqta(180, 62, 9, 'a-point') + '</svg>';
  }

  function threads(links, columns) {
    var body = '';
    var step = 72 / Math.max(1, links.length - 1);
    var colStep = 72 / Math.max(1, columns - 1);
    links.forEach(function (source, i) {
      var y = 6 + i * step;
      if (source >= 0) {
        var from = 6 + source * colStep;
        body += '<path class="a-thread" d="M122 ' + r1(from) + 'C78 ' + r1(from) + ' 54 ' + r1(y) + ' 12 ' + r1(y) + '"/><circle class="a-dot" cx="124" cy="' + r1(from) + '" r="2"/>';
      }
      body += nuqta(8, y, 3.2, source >= 0 ? 'a-point' : 'a-empty');
    });
    return vignette(body);
  }

  function coins(values) {
    var shown = values.slice(0, 4), max = Math.max.apply(null, shown.concat([1]));
    var slot = 132 / Math.max(1, shown.length), width = Math.min(30, slot - 8), body = '';
    shown.forEach(function (v, i) {
      var x = 132 - slot * (i + 0.5) - width / 2;
      var n = v > 0 ? Math.max(1, Math.round(v / max * 9)) : 0;
      for (var c = 0; c < n; c++) body += coin(x, 69 - c * 7.6, width);
    });
    return vignette(body + '<path class="a-line" d="M4 79h124"/>');
  }

  function points(weights) {
    var shown = weights.slice(0, 4), total = shown.reduce(function (s, v) { return s + v; }, 0) || 1;
    var slot = 132 / Math.max(1, shown.length), body = '';
    shown.forEach(function (v, i) {
      var n = v > 0 ? Math.max(1, Math.round(v / total * 60)) : 0;
      var center = 132 - slot * (i + 0.5);
      for (var c = 0; c < n; c++) {
        var row = Math.floor(c / 4);
        if (row > 9) break;
        body += nuqta(center + ((c % 4) - 1.5) * 7.4, 72 - row * 7.4, 3, i % 2 ? 'a-coin' : 'a-point');
      }
    });
    return vignette(body + '<path class="a-line" d="M4 79h124"/>');
  }

  function curve(values) {
    var sorted = values.slice().sort(function (a, b) { return b - a; });
    var n = Math.min(22, sorted.length), max = sorted[0] || 1, body = '';
    for (var i = 0; i < n; i++) {
      var v = sorted[Math.floor(i * (sorted.length - 1) / Math.max(1, n - 1))];
      var h = Math.max(2, v / max * 68);
      body += '<rect class="a-bar" x="' + r1(124 - i * 5.6) + '" y="' + r1(76 - h) + '" width="3.4" height="' + r1(h) + '" rx="1.7"/>';
    }
    return vignette(body + '<path class="a-line" d="M4 79h124"/>');
  }

  function seal(ok) {
    return vignette('<path class="a-sheet" d="M40 5h50l16 16v58H40z"/><path class="a-line" d="M90 5v16h16M52 30h42M52 40h42M52 50h26"/>' +
      '<g class="a-seal' + (ok ? ' is-ok' : '') + '"><circle cx="44" cy="58" r="20"/><circle class="a-ring" cx="44" cy="58" r="15.5"/><path d="' + (ok ? 'M37 58.5l5 5 9.5-10.5' : 'M37 58h14') + '"/></g>');
  }

  return { mark: mark, scale: scale, threads: threads, coins: coins, points: points, curve: curve, seal: seal };
})();
