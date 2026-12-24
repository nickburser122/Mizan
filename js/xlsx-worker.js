importScripts('../vendor/xlsx.full.min.js', 'workbook.js');

self.onmessage = function (event) {
  try {
    if (event.data.sheets) {
      self.postMessage({ file: Workbook.build(event.data.sheets) });
      return;
    }
    var workbook = XLSX.read(event.data.file, { type: 'array', dense: true, cellDates: true });
    var sheet = workbook.Sheets[workbook.SheetNames[0]];
    self.postMessage({ rows: XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '' }) });
  } catch (error) {
    self.postMessage({ error: true });
  }
};
