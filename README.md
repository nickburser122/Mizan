# Mizan
A client-side app that splits incentive pools fairly across employees, so the numbers can be audited. It runs as a static site with no backend.

## Structure
```
index.html        design system (CSS) + shell
js/engine.js      calculation engine, CSV reader, icons, demo data (pure logic)
js/engine-worker.js runs the engine and large CSV reads off the main thread
js/workbook.js    builds the Excel report
js/art.js         brand mark and data-driven SVG illustrations
js/app.js         UI, state, import/export
js/xlsx-worker.js reads and writes Excel files off the main thread
js/selftest.js    22 self-tests, loaded only with ?selftest=1
fonts/            Amiri and IBM Plex Sans Arabic (woff2)
vendor/           SheetJS 0.20.3, loaded on demand
favicon.svg       app icon
```

## Entry points
- `/` or `index.html` runs the app. It picks up your last session automatically.
- `index.html?selftest=1` runs the engine self-test report (22/22 pass).

## Flow
1. **الملف**: upload an XLSX/XLS/CSV file, load demo data, download the template or open a saved JSON project.
2. **ربط الأعمدة**: map columns and see sample values. Unknown tier values get mapped once, and the mapping is remembered. Unmatched pin values show a warning.
3. **المبالغ**: pool amounts accept Arabic digits and separators. Point value updates live as you type.
4. **التوزيع**: pin a pool, set days, penalty, custom value and exclusion per person. Undo (Ctrl+Z) and pagination are available.
5. **النتائج**: KPIs, pool balance, bar charts, filters, sortable table and pagination.
6. **التصدير**: Excel workbook (RTL, formatted), CSV, save/open the project, conservation check.

## What changed in v1.4
- **First paint.** The first screen is static HTML in `index.html`, and startup no longer waits for fonts. If you change the text of the first screen in `buildUpload` or `buildRail`, change it in `index.html` too.
- **Large files.** From 1,500 employees up, the calculation runs in a worker and only edited rows are sent to it. CSV files over 256 KB and the Excel report are also handled in workers. Each falls back to the page if workers are unavailable.
- **Design.** The black cards (point value) now use the light terracotta tint, in both themes.
- **Fix.** The currency unit no longer overlaps the number in the pool amount fields.

## What changed in v1.3
- **Allocation engine.** Pools are balanced by exchanging one or two people at a time between pools, measured by how far each pool's point value is from the shared one. No time limit is involved, so the same data gives the same result on any device. When pinning overfills one pool, the others share the gap evenly. A funded pool is no longer left empty when someone can fill it.
- **Money.** Half-piastre rounding is consistent, and pool net figures equal the sum of what people are paid.
- **Import.** Windows-1256 and UTF-16 CSV files are read correctly. A penalty of `1` means 1% when the column uses whole percentages.
- **Export.** CSV text that starts with a formula character is neutralised.
- **Design.** New icon (scale, bowl and nuqta), an animated scale on the first screen, and an illustration per step drawn from the current data. New point-value ruler on the results screen.
- **Speed.** All fonts and libraries are local. The shell stays mounted between updates and the field being typed in is never replaced.

## What changed in v1.2
- **New shell, no tab bar.** The pill stepper at the top is gone. A vertical **route rail** on the side replaces it:
  - Arabic-Indic station numerals on a connecting line that fills in terracotta as you progress.
  - Each station shows a live one-line summary (file name, row count, net total, special cases…).
  - A live **balance instrument** at the bottom: a line-drawn scale whose beam tilts with the worst pool deviation, plus the point value k, eligible count and net total.
- **Editorial typography.** Amiri (naskh serif) is used for the brand, headings and a large folio numeral (١…٦) on each screen with an accent rule. All money and figures stay in IBM Plex Sans Arabic so they're easy to read.
- **Details.** Floating action-bar card with the step folio. Corner-mark upload frame. Joined "ledger" KPI and start grids. Diamond card-title markers. Underline tabs in settings. Dashed ledger dividers.
- **Mobile.** The rail folds into a sticky header with a horizontal station ruler and a "current step · ٣ / ٦" caption.
- **Fixes.**
  - Fixed a crash on the allocation and results screens when there was only one page: a null pager was being appended.
  - Duplicate or missing ids in loaded projects are now made unique, so edits don't hit the wrong person.
  - Ctrl+S with no data gives feedback instead of doing nothing.
  - Added an error handler when reading project files.
  - Guarded the drop handler.

## What changed in v1.1
- **UI:** full redesign. Sticky glass top bar with a pill stepper, bottom action bar, calmer surfaces, dark "hero" KPI cards, CSS bar charts in place of SVG, bottom-sheet modals on mobile, and refined dark mode.
- **Favicon:** a proper balance scale (pivot, beam, hanging pans) on a gradient tile.
- **Logic fixes:**
  - Steps can't be skipped before validation passes.
  - Rows with an unknown tier but a custom value are no longer blocked.
  - Blank rows are filtered out on import.
  - Duplicate headers are de-duplicated.
  - Auto-mapping never assigns the same column twice.
  - CSV reading handles BOM and `;` or tab delimiters.
  - Excel files are read as native numbers.
  - "Everyone excluded" now gives a clear error.
  - Undo history is reset when data is rebuilt.
  - Saved JSON projects are checked and cleaned on load.
  - The settings reset keeps your entered pool amounts.
  - The penalty column accepts both `15` and `15%`.
  - Days are clamped to the period.
  - The methodology example uses a person who actually has a payout.
- **Gaps filled:**
  - The session is saved to localStorage automatically.
  - You can open a project from the first screen.
  - "New project" asks for confirmation.
  - CSV export is also available when Excel works.
  - Tables are paginated (50 rows per page).
  - Ctrl+S saves the project.
  - Search matches job titles too.
  - A filter summary chip shows active filters, with a one-tap clear.
  - Sorting cycles through ascending, descending and off.

## Storage
localStorage only. Keys: `mizan.session.v1`, `incentiveSettings`, `tierMappings`, `themePreference`. No tables or APIs are used.

## Not included / next ideas
- Adding or renaming pools and tiers from the UI.
- Printable PDF summary.
