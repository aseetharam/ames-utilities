/**
 * Ames utility bills: Google Sheet backend for the PWA.
 * Apps Script (V8 runtime). Bound to the spreadsheet that holds the bills.
 *
 * Tabs: Bills (one row per city bill) and History (one row per month: gas, internet, older years).
 * One-time: run setup(), copy the TOKEN from the execution log, then
 * Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
 * After editing this file: Deploy > Manage deployments > Edit > New version.
 */
const SHEET_NAME = 'Bills';
const KEY = 'Bill Date';
const HEADERS = ['Bill Date', 'Due Date', 'Rate Plan', 'Season', 'Electric Read Date', 'Electric Days', 'Electric Meter', 'Electric kWh', 'Avg kWh/Day', 'On-Peak kWh', 'Off-Peak kWh', 'Super Off-Peak kWh', 'Elec Service Charge $', 'Elec Energy (Flat Rate) $', 'On-Peak $', 'Off-Peak $', 'Super Off-Peak $', 'Energy Cost Adj $', 'Prime Time Power Credit $', 'Elec Local Option Tax $', 'Electric Total $', 'Electric $/kWh (all-in)', 'Water Read Date', 'Water Days', 'Water Usage (units)', 'Water Service Charge $', 'Water Usage $', 'Water Excise Tax $', 'Water Total $', 'Sewer Service Charge $', 'Sewer Usage $', 'Sewer Total $', 'Storm Water $', 'Recycling $', 'Bill Amount $', 'Sum of Line Items $', 'Check', 'Prior Payment Date', 'Prior Payment $', 'Electric Rate Group', 'Notes'];

const HIST_NAME = 'History';
const HIST_HEADERS = ['Year', 'Month', 'Electric', 'Water', 'Yard Water', 'Gas (TH)', 'Electric+Water', 'Gas', 'Internet', 'Total', 'Notes'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Run once from the editor. Creates the Bills tab and the access token. */
function setup() {
  sheet_();
  histSheet_();
  const props = PropertiesService.getScriptProperties();
  let token = props.getProperty('TOKEN');
  if (!token) {
    token = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '');
    props.setProperty('TOKEN', token);
  }
  Logger.log('TOKEN: ' + token);
}

/** Run if a device is lost. Every device then needs the new token. */
function resetToken() {
  PropertiesService.getScriptProperties().deleteProperty('TOKEN');
  setup();
}

function doGet() {
  return json_({ ok: true, service: 'ames-utility-bills' });
}

function doPost(e) {
  let out;
  try {
    const req = JSON.parse(e.postData.contents);
    const token = PropertiesService.getScriptProperties().getProperty('TOKEN');
    if (!token || req.token !== token) {
      out = { ok: false, error: 'wrong token' };
    } else {
      const lock = LockService.getScriptLock();
      lock.waitLock(20000);
      try {
        out = handle_(req);
      } finally {
        lock.releaseLock();
      }
    }
  } catch (err) {
    out = { ok: false, error: String(err && err.message || err) };
  }
  return json_(out);
}

function handle_(req) {
  const sh = sheet_();
  const tz = SpreadsheetApp.getActiveSpreadsheet().getSpreadsheetTimeZone();
  if (req.action === 'ping') return { ok: true };
  if (req.action === 'list') return { ok: true, rows: read_(sh, tz).rows, history: readHist_(histSheet_()).rows };
  if (req.action === 'putHistory') return { ok: true, written: putHist_(histSheet_(), req.rows || []) };
  if (req.action === 'put') return { ok: true, written: put_(sh, tz, req.rows || []) };
  if (req.action === 'delete') return { ok: true, deleted: delete_(sh, tz, req.billDate) };
  return { ok: false, error: 'unknown action' };
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sh.setFrozenRows(1);
  }
  return sh;
}

/** Any date cell or date text as yyyy-MM-dd, or '' if it is not a date. */
function iso_(v, tz) {
  if (v instanceof Date) return Utilities.formatDate(v, tz, 'yyyy-MM-dd');
  const s = String(v == null ? '' : v).trim();
  let m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (m) return m[3] + '-' + ('0' + m[1]).slice(-2) + '-' + ('0' + m[2]).slice(-2);
  m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? m[1] + '-' + m[2] + '-' + m[3] : '';
}

function read_(sh, tz) {
  const values = sh.getDataRange().getValues();
  const head = values[0].map(function (h) { return String(h).trim(); });
  const keyCol = head.indexOf(KEY);
  if (keyCol < 0) throw new Error('The ' + SHEET_NAME + ' tab has no "' + KEY + '" column in row 1');
  const rows = [], index = {};
  for (let r = 1; r < values.length; r++) {
    const id = iso_(values[r][keyCol], tz);
    if (!id) continue;
    const o = {};
    for (let c = 0; c < head.length; c++) {
      const v = values[r][c];
      if (!head[c] || v === '' || v == null) continue;
      o[head[c]] = v instanceof Date ? Utilities.formatDate(v, tz, 'yyyy-MM-dd') : v;
    }
    rows.push(o);
    index[id] = r + 1; // sheet row number
  }
  return { head: head, rows: rows, index: index, keyCol: keyCol };
}

function put_(sh, tz, rows) {
  const cur = read_(sh, tz);
  let next = sh.getLastRow() + 1, n = 0;
  rows.forEach(function (row) {
    const id = iso_(row[KEY], tz);
    if (!id) return;
    const line = cur.head.map(function (h) {
      const v = row[h];
      if (v == null || v === '') return '';
      if (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v)) return Utilities.parseDate(v, tz, 'yyyy-MM-dd');
      return v;
    });
    let at = cur.index[id];
    if (!at) { at = next++; cur.index[id] = at; }
    sh.getRange(at, 1, 1, line.length).setValues([line]);
    n++;
  });
  const last = sh.getLastRow();
  if (last > 2) sh.getRange(2, 1, last - 1, sh.getLastColumn()).sort({ column: cur.keyCol + 1, ascending: true });
  cur.head.forEach(function (h, c) {
    if (/Date$/.test(h) && last > 1) sh.getRange(2, c + 1, last - 1, 1).setNumberFormat('mm/dd/yyyy');
  });
  return n;
}

function delete_(sh, tz, billDate) {
  const cur = read_(sh, tz);
  const at = cur.index[iso_(billDate, tz)];
  if (!at) return 0;
  sh.deleteRow(at);
  return 1;
}

/* ---- History tab: one row per bill month (Year + Month), for gas, internet and the years before detailed bills ---- */
function histSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(HIST_NAME);
  if (!sh) sh = ss.insertSheet(HIST_NAME);
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, HIST_HEADERS.length).setValues([HIST_HEADERS]);
    sh.setFrozenRows(1);
  }
  return sh;
}

/** Year and month cells as a sortable number, or 0 if they are not a month. */
function ym_(y, m) {
  const year = parseInt(y, 10);
  const txt = String(m == null ? '' : m).trim();
  const mi = /^\d+$/.test(txt) ? parseInt(txt, 10) - 1 : MONTHS.map(function (x) { return x.toLowerCase(); }).indexOf(txt.slice(0, 3).toLowerCase());
  return year && mi >= 0 && mi < 12 ? year * 100 + mi + 1 : 0;
}

function readHist_(sh) {
  const values = sh.getDataRange().getValues();
  const head = values[0].map(function (h) { return String(h).trim(); });
  const yc = head.indexOf('Year'), mc = head.indexOf('Month');
  if (yc < 0 || mc < 0) throw new Error('The ' + HIST_NAME + ' tab needs "Year" and "Month" columns in row 1');
  const rows = [], index = {};
  for (let r = 1; r < values.length; r++) {
    const id = ym_(values[r][yc], values[r][mc]);
    if (!id) continue;
    const o = {};
    for (let c = 0; c < head.length; c++) {
      const v = values[r][c];
      if (head[c] && v !== '' && v != null) o[head[c]] = v;
    }
    rows.push(o);
    index[id] = r + 1;
  }
  return { head: head, rows: rows, index: index };
}

function putHist_(sh, rows) {
  const cur = readHist_(sh);
  let next = sh.getLastRow() + 1, n = 0;
  rows.forEach(function (row) {
    const id = ym_(row['Year'], row['Month']);
    if (!id) return;
    const line = cur.head.map(function (h) { return row[h] == null ? '' : row[h]; });
    let at = cur.index[id];
    if (!at) { at = next++; cur.index[id] = at; }
    sh.getRange(at, 1, 1, line.length).setValues([line]);
    n++;
  });
  // keep the tab in date order: rewrite the body sorted by year then month
  const last = sh.getLastRow();
  if (last > 2) {
    const width = sh.getLastColumn();
    const rng = sh.getRange(2, 1, last - 1, width);
    const yc = cur.head.indexOf('Year'), mc = cur.head.indexOf('Month');
    const body = rng.getValues();
    body.sort(function (a, b) { return ym_(a[yc], a[mc]) - ym_(b[yc], b[mc]); });
    rng.setValues(body);
  }
  return n;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
