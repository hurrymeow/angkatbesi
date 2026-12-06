# Track waist and shoulder measurements

Status: approved by Hari 2026-12-06 ("lets just do the body measurement"). One PR.

## Goal

Log waist and shoulder circumference in Beban Book. Show the shoulder-to-waist ratio and its trend, so the V-taper shows up as a number.

## Decisions and why

- **Measurements only. Daily weight stays out.** Hari narrowed scope to body measurements. Weight sits better beside intake for the 20 Dec maintenance check. The Settings bodyweight field is unchanged.
- **New `state.measurements` array.** Entries look like `{ id, date: 'YYYY-MM-DD', waist: number|null, shoulder: number|null }`. Keeping it out of `history` means no workout loops need guards, as with `activities`.
- **Always cm.** The kg/lb setting is a weight label. Tape readings are cm.
- **One entry per date.** Saving on a date that already has an entry merges into it. Waist is weekly and shoulders every 2 weeks, so the same Sunday holds both.
- **Ratio = shoulder ÷ waist, 2 decimals.** The headline uses the latest waist and the latest shoulder, even if taken on different dates. Show each value's date. Row-level ratio only where both exist.
- **Lives in History as a third toggle: "Body".** It sits beside By Session and By Exercise and reuses the toggle and `sparkline()`. No new tab.
- **No storage migration needed.** `loadState()` and import spread over `defaultState()`, so old data gets `measurements: []`. Add an `Array.isArray` guard in `loadState()` like `activities`. Export already dumps the whole state. `clearAllData()` resets to defaults.

## Tasks

1. **State.** `app.js`: add `measurements: []` to `defaultState()`. Add the `Array.isArray` guard in `loadState()` and in `importDataFromFile()`. Add `'body'` as a valid `historyViewMode`.
   - Done-check: old backup without `measurements` imports and loads. `state.measurements` is `[]`.
2. **Body view.** `app.js` `renderHistoryTab()`: add the "Body" toggle button. Render it even when `history` and `activities` are empty (the early return currently hides the toggle). Show:
   - Headline card: latest waist, latest shoulder (each with date), ratio, change vs first entry.
   - Sparklines for ratio and waist.
   - List of entries, newest first, each with edit and delete.
   - Empty state: "No measurements yet." plus an "Add measurement" button, and one line on how to measure (tape at navel after a relaxed breath out; shoulders at the widest point of the delts, arms relaxed).
   - Done-check: with 0, 1 and 3 entries the view renders without errors. The ratio matches a hand calculation.
3. **Add/edit sheet.** `app.js`: new sheet case `'measure'` in the sheet switch. Fields: date (default today), waist cm, shoulder cm, both optional but at least one required. Edit reuses it. Delete asks to confirm.
   - Done-check: add, edit, merge-on-same-date and delete all persist after reload.
4. **Styles.** `app.css` only if needed. Use existing Mono Dark tokens.
5. **Ship.** Bump `CACHE_NAME` in `sw.js` (v32 → v33). `node --check app.js sw.js`. Serve locally and exercise the Body view. Add one line to README features.

## Not touching

Settings bodyweight, `health.js`, Google Health sync, the pet, PRs and volume stats.

## Open questions

- None blocking. Later option: a weight log with 7-day average, if Hari wants it here instead of beside intake.
