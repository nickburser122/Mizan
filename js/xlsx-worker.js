importScripts('../vendor/xlsx.full.min.js');

self.onmessage = function (event) {
  try {
    var workbook = XLSX.read(event.data, { type: 'array', dense: true, cellDates: true });
    var sheet = workbook.Sheets[workbook.SheetNames[0]];
    self.postMessage({ rows: XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '' }) });
  } catch (error) {
    self.postMessage({ error: true });
  }
};
