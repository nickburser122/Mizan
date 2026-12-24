importScripts('engine.js');

var people = [];

self.onmessage = function (event) {
  var job = event.data;
  if (job.csv) {
    try { self.postMessage({ rows: Csv.parse(Csv.decode(job.csv)) }); }
    catch (error) { self.postMessage({ error: true }); }
    return;
  }
  if (job.people) people = job.people;
  if (job.changes) job.changes.forEach(function (change) { people[change[0]] = change[1]; });
  var result = Engine.runPipeline({ people: people, tiers: job.tiers, pools: job.pools, periodDays: job.periodDays, options: job.options });
  delete result.assignment;
  self.postMessage({ id: job.id, result: result });
};
