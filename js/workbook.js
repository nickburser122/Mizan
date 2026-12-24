var Workbook = (function () {
  'use strict';

  function sheetName(name, used) {
    var cleaned = String(name == null ? '' : name).replace(/[\[\]:*?\/\\]/g, ' ').replace(/\s+/g, ' ').trim() || 'ورقة';
    if (cleaned.length > 31) cleaned = cleaned.slice(0, 31).trim();
    var candidate = cleaned, counter = 2;
    while (used.indexOf(candidate) >= 0) {
      var suffix = ' (' + counter + ')';
      candidate = cleaned.slice(0, 31 - suffix.length).trim() + suffix;
      counter++;
    }
    used.push(candidate);
    return candidate;
  }

  function sheetFrom(rows, options) {
    var ws = XLSX.utils.aoa_to_sheet(rows);
    ws['!cols'] = options.widths.map(function (w) { return { wch: w }; });
    if (!ws['!ref']) return ws;
    var range = XLSX.utils.decode_range(ws['!ref']);
    Object.keys(options.formats || {}).forEach(function (key) {
      for (var r = 1; r <= range.e.r; r++) {
        var c = ws[XLSX.utils.encode_cell({ r: r, c: Number(key) })];
        if (c && c.t === 'n') c.z = options.formats[key];
      }
    });
    if (options.autofilter) ws['!autofilter'] = { ref: XLSX.utils.encode_range(range) };
    return ws;
  }

  function build(sheets) {
    var wb = XLSX.utils.book_new(), used = [];
    wb.Workbook = { Views: [{ RTL: true }] };
    sheets.forEach(function (s) { XLSX.utils.book_append_sheet(wb, sheetFrom(s.rows, s.options), sheetName(s.name, used)); });
    return XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
  }

  return { build: build };
})();
