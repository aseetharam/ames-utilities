/**
 * Google Apps Script backend for Private Utilities PWA
 *
 * Setup:
 * 1. Open your Google Sheet -> Extensions -> Apps Script.
 * 2. Paste this file into Code.gs.
 * 3. Go to Project Settings -> Script Properties and add:
 *      API_TOKEN  = <your-long-random-secret-token>
 *      SHEET_NAME = <exact tab name, e.g. Utilities or Sheet1>
 * 4. Deploy -> New deployment -> Web app:
 *      Execute as: Me
 *      Who has access: Anyone
 * 5. Copy the /exec URL and paste it + your API_TOKEN into the PWA Settings.
 */

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function getConfig_() {
  const props = PropertiesService.getScriptProperties();
  const token = props.getProperty('API_TOKEN');
  const sheetName = props.getProperty('SHEET_NAME');
  if (!token) {
    throw new Error('API_TOKEN is not configured in Script Properties.');
  }
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = sheetName ? ss.getSheetByName(sheetName) : ss.getSheets()[0];
  if (!sheet) {
    throw new Error('Target sheet not found: ' + sheetName);
  }
  return { token, sheet };
}

function jsonOut_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function parseNum_(val) {
  if (val === '' || val === null || val === undefined) return null;
  if (typeof val === 'number') return isNaN(val) ? null : val;
  const cleaned = String(val).replace(/[$,\s]/g, '');
  if (cleaned === '') return null;
  const n = Number(cleaned);
  return isNaN(n) ? null : n;
}

function doGet() {
  return jsonOut_({ ok: true, message: 'Utilities API active. Use POST with token in body.' });
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonOut_({ ok: false, error: 'Missing request payload.' });
    }
    const body = JSON.parse(e.postData.contents);
    const { token, sheet } = getConfig_();

    if (!body.token || body.token !== token) {
      return jsonOut_({ ok: false, error: 'Unauthorized: invalid token.' });
    }

    const action = body.action || 'read';
    if (action === 'read') {
      return jsonOut_({ ok: true, records: readRecords_(sheet) });
    }
    if (action === 'upsert') {
      const lock = LockService.getScriptLock();
      lock.waitLock(15000);
      try {
        const result = upsertRecord_(sheet, body.record);
        return jsonOut_({ ok: true, updated: result, records: readRecords_(sheet) });
      } finally {
        lock.releaseLock();
      }
    }
    return jsonOut_({ ok: false, error: 'Unknown action: ' + action });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}

function readRecords_(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 1) return [];
  const values = sheet.getRange(1, 1, lastRow, 10).getValues();
  const records = [];

  for (let i = 0; i < values.length; i++) {
    const row = values[i];
    const yr = parseInt(row[0], 10);
    const mo = String(row[1] || '').trim();
    if (!yr || yr < 1990 || yr > 2100) continue;
    const monthNum = MONTHS.indexOf(mo) + 1;
    if (monthNum === 0) continue;

    const elec = parseNum_(row[2]);
    const water = parseNum_(row[3]);
    const yardWater = parseNum_(row[4]);
    const gasTh = parseNum_(row[5]);
    const elecWaterCost = parseNum_(row[6]);
    const gasCost = parseNum_(row[7]);
    const internetCost = parseNum_(row[8]);
    let totalCost = parseNum_(row[9]);

    const hasAnyData = [elec, water, yardWater, gasTh, elecWaterCost, gasCost, internetCost, totalCost]
      .some((v) => v !== null);
    if (!hasAnyData) continue;

    if (totalCost === null) {
      totalCost = Number(((elecWaterCost || 0) + (gasCost || 0) + (internetCost || 0)).toFixed(2));
    }

    records.push({
      rowIndex: i + 1,
      year: yr,
      month: mo,
      monthNum: monthNum,
      electric: elec,
      water: water,
      yardWater: yardWater,
      gasTh: gasTh,
      elecWaterCost: elecWaterCost,
      gasCost: gasCost,
      internetCost: internetCost,
      totalUtilities: totalCost
    });
  }
  records.sort((a, b) => (a.year - b.year) || (a.monthNum - b.monthNum));
  return records;
}

function upsertRecord_(sheet, rec) {
  if (!rec) throw new Error('Missing record object.');
  const yr = parseInt(rec.year, 10);
  const mo = String(rec.month || '').trim();
  if (!yr || MONTHS.indexOf(mo) === -1) {
    throw new Error('Invalid year or month.');
  }

  const lastRow = sheet.getLastRow();
  let targetRow = -1;

  if (lastRow > 0) {
    const ymCols = sheet.getRange(1, 1, lastRow, 2).getValues();
    for (let i = 0; i < ymCols.length; i++) {
      if (parseInt(ymCols[i][0], 10) === yr && String(ymCols[i][1] || '').trim() === mo) {
        targetRow = i + 1;
        break;
      }
    }
  }

  // If the year/month does not exist yet, create a clean 12-month block matching existing layout
  if (targetRow === -1) {
    const startRow = lastRow > 0 ? lastRow + 2 : 1;
    const header = ['', 'Billing Date', 'Electric', 'Water', 'Yard Water', 'Gas (TH)', 'Electric+Water', 'Gas', 'Internet', 'Utilities'];
    const block = [header];
    for (let m = 0; m < MONTHS.length; m++) {
      const rNum = startRow + 1 + m;
      block.push([yr, MONTHS[m], '', '', '', '', '', '', '', '=IF(COUNTA(G' + rNum + ':I' + rNum + ')=0,"",SUM(G' + rNum + ':I' + rNum + '))']);
    }
    sheet.getRange(startRow, 1, block.length, 10).setValues(block);
    sheet.getRange(startRow + 1, 7, 12, 4).setNumberFormat('$#,##0.00');
    targetRow = startRow + 1 + MONTHS.indexOf(mo);
  }

  const cellVal = (v) => (v === '' || v === null || v === undefined || isNaN(Number(v))) ? '' : Number(v);
  const rowData = [
    cellVal(rec.electric),
    cellVal(rec.water),
    cellVal(rec.yardWater),
    cellVal(rec.gasTh),
    cellVal(rec.elecWaterCost),
    cellVal(rec.gasCost),
    cellVal(rec.internetCost)
  ];

  sheet.getRange(targetRow, 3, 1, 7).setValues([rowData]);
  sheet.getRange(targetRow, 7, 1, 3).setNumberFormat('$#,##0.00');

  // Preserve existing formula in Column J if present; otherwise set dynamic SUM formula
  const totalCell = sheet.getRange(targetRow, 10);
  if (!totalCell.getFormula()) {
    totalCell.setFormula('=SUM(G' + targetRow + ':I' + targetRow + ')');
  }
  totalCell.setNumberFormat('$#,##0.00');

  return { row: targetRow, year: yr, month: mo };
}
