/**
 * Rep Room leaderboard — Google Apps Script backend.
 * Paste this into a Google Sheet (Extensions > Apps Script), then
 * Deploy > New deployment > Web app: Execute as "Me", Who has access "Anyone".
 * The Sheet keeps one row per person per group with their weekly totals.
 */
const SHEET = 'Leaderboard';
const COLS = ['id', 'group', 'name', 'week', 'workouts', 'sets', 'volume', 'unit', 'streak', 'total', 'updated'];

/** Works both inside a Sheet and as a standalone script (it then creates its own Sheet). */
function book_() {
  let ss = null;
  try { ss = SpreadsheetApp.getActiveSpreadsheet(); } catch (e) {}
  if (ss) return ss;
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('SHEET_ID');
  if (id) return SpreadsheetApp.openById(id);
  ss = SpreadsheetApp.create('Rep Room Leaderboard');
  props.setProperty('SHEET_ID', ss.getId());
  return ss;
}

/** Run this once (Run button) before deploying: it asks for permission and makes the sheet. */
function setup() {
  const ss = book_();
  sheet_();
  Logger.log('Leaderboard sheet ready: ' + ss.getUrl());
}

function sheet_() {
  const ss = book_();
  let sh = ss.getSheetByName(SHEET);
  if (!sh) {
    sh = ss.insertSheet(SHEET);
    sh.appendRow(COLS);
    sh.setFrozenRows(1);
  }
  return sh;
}
const clean_ = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, n);
const num_ = (v, max) => { const n = Number(v); return isFinite(n) ? Math.max(0, Math.min(max, Math.round(n))) : 0; };
const out_ = obj => ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);

/** GET ?group=CODE  ->  { ok, rows: [...] } for that group */
function doGet(e) {
  const group = clean_(e && e.parameter && e.parameter.group, 30).toUpperCase();
  if (!group) return out_({ ok: false, error: 'group required' });
  const values = sheet_().getDataRange().getValues();
  const rows = values.slice(1).filter(r => String(r[1]).toUpperCase() === group).map(r => ({
    id: r[0], name: r[2], week: String(r[3]), workouts: r[4], sets: r[5], volume: r[6], unit: r[7], streak: r[8], total: r[9], updated: r[10]
  }));
  return out_({ ok: true, rows });
}

/** POST (text/plain JSON body) -> saves or updates this person's row */
function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out_({ ok: false, error: 'bad json' }); }
  const id = clean_(d.id, 40), group = clean_(d.group, 30).toUpperCase(), name = clean_(d.name, 30);
  if (!id || !group || !name) return out_({ ok: false, error: 'id, group and name required' });
  const row = [id, group, name, clean_(d.week, 10), num_(d.workouts, 50), num_(d.sets, 2000), num_(d.volume, 10000000),
    clean_(d.unit, 3) || 'kg', num_(d.streak, 520), num_(d.total, 100000), new Date()];
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sh = sheet_();
    const ids = sh.getRange(1, 1, sh.getLastRow(), 2).getValues();
    let at = -1;
    for (let i = 1; i < ids.length; i++) if (ids[i][0] === id && String(ids[i][1]).toUpperCase() === group) { at = i + 1; break; }
    if (at > 0) sh.getRange(at, 1, 1, row.length).setValues([row]); else sh.appendRow(row);
  } finally { lock.releaseLock(); }
  return out_({ ok: true });
}
