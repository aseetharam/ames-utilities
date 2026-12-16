const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const LS_KEYS = {
  URL: 'util_pwa_exec_url',
  TOKEN: 'util_pwa_api_token',
  CACHE: 'util_pwa_cached_records',
  SYNCED_AT: 'util_pwa_synced_at',
  THEME: 'util_pwa_theme'
};

// Synthetic fallback demo data (safe to host on public GitHub Pages)
const DEMO_RECORDS = [
  { year: 2024, month: 'Jan', monthNum: 1, electric: 720, water: 430, yardWater: 0, gasTh: 112, elecWaterCost: 138.50, gasCost: 110.20, internetCost: 85.00, totalUtilities: 333.70 },
  { year: 2024, month: 'Feb', monthNum: 2, electric: 680, water: 410, yardWater: 0, gasTh: 104, elecWaterCost: 131.00, gasCost: 101.80, internetCost: 85.00, totalUtilities: 317.80 },
  { year: 2024, month: 'Mar', monthNum: 3, electric: 590, water: 400, yardWater: 0, gasTh: 74, elecWaterCost: 120.40, gasCost: 79.10, internetCost: 85.00, totalUtilities: 284.50 },
  { year: 2024, month: 'Apr', monthNum: 4, electric: 610, water: 440, yardWater: 0, gasTh: 55, elecWaterCost: 126.20, gasCost: 58.40, internetCost: 85.00, totalUtilities: 269.60 },
  { year: 2024, month: 'May', monthNum: 5, electric: 540, water: 480, yardWater: 0, gasTh: 26, elecWaterCost: 121.00, gasCost: 39.20, internetCost: 85.00, totalUtilities: 245.20 },
  { year: 2024, month: 'Jun', monthNum: 6, electric: 630, water: 500, yardWater: 0, gasTh: 14, elecWaterCost: 132.50, gasCost: 26.00, internetCost: 85.00, totalUtilities: 243.50 },
  { year: 2024, month: 'Jul', monthNum: 7, electric: 860, water: 530, yardWater: 0, gasTh: 12, elecWaterCost: 168.00, gasCost: 24.50, internetCost: 85.00, totalUtilities: 277.50 },
  { year: 2024, month: 'Aug', monthNum: 8, electric: 910, water: 520, yardWater: 0, gasTh: 11, elecWaterCost: 175.40, gasCost: 23.80, internetCost: 85.00, totalUtilities: 284.20 },
  { year: 2024, month: 'Sep', monthNum: 9, electric: 760, water: 470, yardWater: 0, gasTh: 12, elecWaterCost: 152.10, gasCost: 24.10, internetCost: 85.00, totalUtilities: 261.20 },
  { year: 2024, month: 'Oct', monthNum: 10, electric: 580, water: 430, yardWater: 0, gasTh: 16, elecWaterCost: 128.00, gasCost: 27.50, internetCost: 85.00, totalUtilities: 240.50 },
  { year: 2024, month: 'Nov', monthNum: 11, electric: 560, water: 450, yardWater: 0, gasTh: 38, elecWaterCost: 126.80, gasCost: 44.00, internetCost: 85.00, totalUtilities: 255.80 },
  { year: 2024, month: 'Dec', monthNum: 12, electric: 650, water: 460, yardWater: 0, gasTh: 88, elecWaterCost: 136.00, gasCost: 89.60, internetCost: 85.00, totalUtilities: 310.60 },
  { year: 2025, month: 'Jan', monthNum: 1, electric: 840, water: 480, yardWater: 0, gasTh: 118, elecWaterCost: 160.20, gasCost: 126.40, internetCost: 85.00, totalUtilities: 371.60 },
  { year: 2025, month: 'Feb', monthNum: 2, electric: 790, water: 495, yardWater: 0, gasTh: 122, elecWaterCost: 152.00, gasCost: 132.10, internetCost: 85.00, totalUtilities: 369.10 },
  { year: 2025, month: 'Mar', monthNum: 3, electric: 730, water: 510, yardWater: 0, gasTh: 86, elecWaterCost: 147.80, gasCost: 88.50, internetCost: 85.00, totalUtilities: 321.30 },
  { year: 2025, month: 'Apr', monthNum: 4, electric: 670, water: 500, yardWater: 0, gasTh: 58, elecWaterCost: 140.10, gasCost: 62.90, internetCost: 85.00, totalUtilities: 288.00 },
  { year: 2025, month: 'May', monthNum: 5, electric: 620, water: 530, yardWater: 0, gasTh: 24, elecWaterCost: 137.40, gasCost: 36.10, internetCost: 85.00, totalUtilities: 258.50 },
  { year: 2025, month: 'Jun', monthNum: 6, electric: 690, water: 550, yardWater: 0, gasTh: 16, elecWaterCost: 148.20, gasCost: 29.80, internetCost: 70.00, totalUtilities: 248.00 },
  { year: 2025, month: 'Jul', monthNum: 7, electric: 980, water: 610, yardWater: 0, gasTh: 14, elecWaterCost: 196.50, gasCost: 27.40, internetCost: 70.00, totalUtilities: 293.90 },
  { year: 2025, month: 'Aug', monthNum: 8, electric: 1010, water: 590, yardWater: 0, gasTh: 11, elecWaterCost: 199.10, gasCost: 24.90, internetCost: 70.00, totalUtilities: 294.00 },
  { year: 2025, month: 'Sep', monthNum: 9, electric: 880, water: 560, yardWater: 0, gasTh: 13, elecWaterCost: 178.40, gasCost: 26.20, internetCost: 70.00, totalUtilities: 274.60 },
  { year: 2025, month: 'Oct', monthNum: 10, electric: 710, water: 520, yardWater: 0, gasTh: 14, elecWaterCost: 154.00, gasCost: 26.80, internetCost: 70.00, totalUtilities: 250.80 },
  { year: 2025, month: 'Nov', monthNum: 11, electric: 730, water: 540, yardWater: 0, gasTh: 36, elecWaterCost: 158.20, gasCost: 43.50, internetCost: 70.00, totalUtilities: 271.70 },
  { year: 2025, month: 'Dec', monthNum: 12, electric: 860, water: 570, yardWater: 0, gasTh: 92, elecWaterCost: 174.10, gasCost: 94.20, internetCost: 70.00, totalUtilities: 338.30 }
];

const state = {
  records: [],
  scope: 'all',
  seasonalYear: null,
  annualMode: 'stacked',
  usageMetric: 'electric',
  heatmapMetric: 'all',
  charts: {}
};

// --- Utilities ---
const fmtMoney = (v) => v == null || isNaN(v) ? '-' : '$' + Number(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtMoneyInt = (v) => v == null || isNaN(v) ? '-' : '$' + Math.round(v).toLocaleString('en-US');
const fmtNum = (v) => v == null || isNaN(v) ? '-' : Number(v).toLocaleString('en-US', { maximumFractionDigits: 1 });

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 3200);
}

function setStatus(text, cls) {
  const el = document.getElementById('syncStatus');
  el.textContent = text;
  el.className = 'status-pill ' + cls;
}

function quantile(arr, q) {
  if (!arr.length) return null;
  const sorted = [...arr].sort((a, b) => a - b);
  const pos = (sorted.length - 1) * q;
  const base = Math.floor(pos);
  const rest = pos - base;
  return sorted[base + 1] !== undefined ? sorted[base] + rest * (sorted[base + 1] - sorted[base]) : sorted[base];
}

function getCssVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function destroyChart(id) {
  if (state.charts[id]) {
    state.charts[id].destroy();
    delete state.charts[id];
  }
}

// --- Data Filtering ---
function getYears() {
  return [...new Set(state.records.map((r) => r.year))].sort((a, b) => a - b);
}

function getScopedRecords() {
  const years = getYears();
  if (!years.length) return [];
  const maxY = years[years.length - 1];
  if (state.scope === 'all') return state.records;
  if (state.scope === '5y') return state.records.filter((r) => r.year >= maxY - 4);
  if (state.scope === '3y') return state.records.filter((r) => r.year >= maxY - 2);
  const yr = parseInt(state.scope, 10);
  return state.records.filter((r) => r.year === yr);
}

function getAnnualSummary(fullYearsOnly = true) {
  const map = new Map();
  for (const r of state.records) {
    if (!map.has(r.year)) {
      map.set(r.year, { year: r.year, count: 0, total: 0, elecWater: 0, gas: 0, internet: 0, electric: 0, water: 0, gasTh: 0, gasThCount: 0 });
    }
    const a = map.get(r.year);
    a.count += 1;
    a.total += r.totalUtilities || 0;
    a.elecWater += r.elecWaterCost || 0;
    a.gas += r.gasCost || 0;
    a.internet += r.internetCost || 0;
    a.electric += r.electric || 0;
    a.water += r.water || 0;
    if (r.gasTh !== null && r.gasTh !== undefined) {
      a.gasTh += r.gasTh;
      a.gasThCount += 1;
    }
  }
  let arr = [...map.values()].sort((a, b) => a.year - b.year);
  if (fullYearsOnly) arr = arr.filter((a) => a.count === 12);
  return arr;
}

// --- Sync & Persistence ---
function loadLocalState() {
  const savedTheme = localStorage.getItem(LS_KEYS.THEME);
  if (savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);

  const cached = localStorage.getItem(LS_KEYS.CACHE);
  if (cached) {
    try {
      state.records = JSON.parse(cached);
      const ts = localStorage.getItem(LS_KEYS.SYNCED_AT);
      setStatus(ts ? 'Cached (' + ts + ')' : 'Local Data', 'live');
      return;
    } catch (_) {}
  }
  state.records = DEMO_RECORDS;
  setStatus('Demo Data (Configure Sheet)', 'demo');
}

async function syncFromSheet() {
  const url = localStorage.getItem(LS_KEYS.URL);
  const token = localStorage.getItem(LS_KEYS.TOKEN);
  if (!url || !token) {
    openModal('settingsModal');
    showToast('Enter your Apps Script /exec URL and Token first.');
    return;
  }
  setStatus('Syncing...', 'demo');
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ token, action: 'read' })
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || 'Sync failed');
    state.records = data.records;
    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    localStorage.setItem(LS_KEYS.CACHE, JSON.stringify(state.records));
    localStorage.setItem(LS_KEYS.SYNCED_AT, nowStr);
    setStatus('Live Synced (' + nowStr + ')', 'live');
    populateControls();
    renderAll();
    showToast('Synced ' + state.records.length + ' monthly records.');
  } catch (err) {
    setStatus('Sync Error', 'error');
    showToast('Sync error: ' + err.message);
  }
}

async function saveRecordToSheet(record) {
  const url = localStorage.getItem(LS_KEYS.URL);
  const token = localStorage.getItem(LS_KEYS.TOKEN);

  // If no sheet configured, update local state so user can test
  if (!url || !token) {
    const idx = state.records.findIndex((r) => r.year === record.year && r.month === record.month);
    const total = Number(((record.elecWaterCost || 0) + (record.gasCost || 0) + (record.internetCost || 0)).toFixed(2));
    const localRec = { ...record, monthNum: MONTHS.indexOf(record.month) + 1, totalUtilities: total };
    if (idx >= 0) state.records[idx] = localRec;
    else state.records.push(localRec);
    state.records.sort((a, b) => (a.year - b.year) || (a.monthNum - b.monthNum));
    localStorage.setItem(LS_KEYS.CACHE, JSON.stringify(state.records));
    populateControls();
    renderAll();
    closeModal('entryModal');
    showToast('Saved locally (connect Google Sheet in Settings to sync).');
    return;
  }

  const btn = document.getElementById('btnSaveEntry');
  btn.disabled = true;
  btn.textContent = 'Saving...';
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ token, action: 'upsert', record })
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || 'Save failed');
    state.records = data.records;
    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    localStorage.setItem(LS_KEYS.CACHE, JSON.stringify(state.records));
    localStorage.setItem(LS_KEYS.SYNCED_AT, nowStr);
    setStatus('Live Synced (' + nowStr + ')', 'live');
    populateControls();
    renderAll();
    closeModal('entryModal');
    showToast('Updated ' + record.month + ' ' + record.year + ' in Google Sheet.');
  } catch (err) {
    showToast('Save error: ' + err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = 'Save to Google Sheet';
  }
}

// --- TSV Local Parser ---
function parseTsvText(text) {
  const lines = text.split(/\r?\n/);
  const recs = [];
  const cleanNum = (s) => {
    if (s === undefined || s === null) return null;
    const c = String(s).trim().replace(/[$,]/g, '');
    if (!c) return null;
    const n = Number(c);
    return isNaN(n) ? null : n;
  };
  for (const line of lines) {
    const parts = line.split('\t');
    if (parts.length < 3) continue;
    const yr = parseInt(parts[0], 10);
    const mo = String(parts[1] || '').trim();
    const mNum = MONTHS.indexOf(mo) + 1;
    if (!yr || mNum === 0) continue;
    const electric = cleanNum(parts[2]);
    const water = cleanNum(parts[3]);
    const yardWater = cleanNum(parts[4]);
    const gasTh = cleanNum(parts[5]);
    const elecWaterCost = cleanNum(parts[6]);
    const gasCost = cleanNum(parts[7]);
    const internetCost = cleanNum(parts[8]);
    let totalUtilities = cleanNum(parts[9]);
    if ([electric, water, yardWater, gasTh, elecWaterCost, gasCost, internetCost, totalUtilities].every((v) => v === null)) continue;
    if (totalUtilities === null) {
      totalUtilities = Number(((elecWaterCost || 0) + (gasCost || 0) + (internetCost || 0)).toFixed(2));
    }
    recs.push({ year: yr, month: mo, monthNum: mNum, electric, water, yardWater, gasTh, elecWaterCost, gasCost, internetCost, totalUtilities });
  }
  recs.sort((a, b) => (a.year - b.year) || (a.monthNum - b.monthNum));
  return recs;
}

// --- Controls Population ---
function populateControls() {
  const years = getYears();
  const scopeSel = document.getElementById('scopeSelect');
  const prevScope = state.scope;
  scopeSel.innerHTML = `
    <option value="all">All Time (${years[0] || ''} to ${years[years.length - 1] || ''})</option>
    <option value="5y">Last 5 Years</option>
    <option value="3y">Last 3 Years</option>
    <optgroup label="Single Year">
      ${[...years].reverse().map((y) => `<option value="${y}">${y}</option>`).join('')}
    </optgroup>
  `;
  if ([...scopeSel.options].some((o) => o.value === prevScope)) {
    scopeSel.value = prevScope;
  } else {
    state.scope = 'all';
    scopeSel.value = 'all';
  }

  const seasonSel = document.getElementById('seasonalYearSelect');
  const latestYear = years[years.length - 1];
  if (!state.seasonalYear || !years.includes(state.seasonalYear)) {
    state.seasonalYear = latestYear;
  }
  seasonSel.innerHTML = [...years].reverse().map((y) => `<option value="${y}">${y}</option>`).join('');
  seasonSel.value = String(state.seasonalYear);
}

// --- Rendering ---
function renderAll() {
  renderKpis();
  renderOverviewCharts();
  renderHeatmaps();
  renderSeasonalCharts();
  renderRatesCharts();
  renderLedger();
}

function renderKpis() {
  const rows = getScopedRecords();
  const grid = document.getElementById('kpiGrid');
  if (!rows.length) {
    grid.innerHTML = '<div class="kpi-card"><div class="kpi-label">No Data</div><div class="kpi-value">-</div></div>';
    return;
  }

  const totalSpend = rows.reduce((s, r) => s + (r.totalUtilities || 0), 0);
  const avgMonth = totalSpend / rows.length;
  const totalElec = rows.reduce((s, r) => s + (r.electric || 0), 0);
  const totalWater = rows.reduce((s, r) => s + (r.water || 0), 0);
  const totalGas = rows.reduce((s, r) => s + (r.gasTh || 0), 0);
  const peakRow = rows.reduce((best, r) => (r.totalUtilities > best.totalUtilities ? r : best), rows[0]);

  let yoyHtml = rows.length + ' months in view';
  if (/^\d{4}$/.test(state.scope)) {
    const yr = parseInt(state.scope, 10);
    const prevRows = state.records.filter((r) => r.year === yr - 1);
    if (prevRows.length === rows.length && prevRows.length > 0) {
      const prevTotal = prevRows.reduce((s, r) => s + (r.totalUtilities || 0), 0);
      const pct = ((totalSpend - prevTotal) / prevTotal) * 100;
      yoyHtml = `${pct >= 0 ? '+' : ''}${pct.toFixed(1)}% vs ${yr - 1} (${fmtMoneyInt(prevTotal)})`;
    }
  }

  grid.innerHTML = `
    <div class="kpi-card">
      <div class="kpi-label">Total Utility Spend</div>
      <div class="kpi-value">${fmtMoney(totalSpend)}</div>
      <div class="kpi-sub">${yoyHtml}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Average Monthly Bill</div>
      <div class="kpi-value">${fmtMoney(avgMonth)}</div>
      <div class="kpi-sub">Peak: ${fmtMoney(peakRow.totalUtilities)} (${peakRow.month} ${peakRow.year})</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Electric Consumption</div>
      <div class="kpi-value">${fmtNum(totalElec)} kWh</div>
      <div class="kpi-sub">${fmtNum(totalElec / rows.length)} kWh / month avg</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Water &amp; Gas Volume</div>
      <div class="kpi-value">${fmtNum(totalWater)} W / ${fmtNum(totalGas)} TH</div>
      <div class="kpi-sub">${fmtNum(totalWater / rows.length)} W avg &middot; ${fmtNum(totalGas / rows.length)} TH avg</div>
    </div>
  `;
}

function commonChartOptions() {
  const textColor = getCssVar('--text-muted') || '#475569';
  const gridColor = getCssVar('--border') || '#e2e8f0';
  return {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: { labels: { color: textColor, boxWidth: 12, usePointStyle: true } }
    },
    scales: {
      x: { ticks: { color: textColor, maxRotation: 0, autoSkip: true }, grid: { display: false } },
      y: { ticks: { color: textColor }, grid: { color: gridColor } }
    }
  };
}

function renderOverviewCharts() {
  const rows = getScopedRecords();
  const opts = commonChartOptions();

  // 1. Monthly Stacked Area + 12M Rolling Avg
  destroyChart('chartMonthlyStack');
  // Compute 12M rolling on full sorted dataset first, then align to scoped rows
  const rollingMap = new Map();
  for (let i = 0; i < state.records.length; i++) {
    const key = state.records[i].year + '-' + state.records[i].month;
    if (i >= 11) {
      let sum = 0;
      for (let j = i - 11; j <= i; j++) sum += state.records[j].totalUtilities || 0;
      rollingMap.set(key, Number((sum / 12).toFixed(2)));
    } else {
      rollingMap.set(key, null);
    }
  }

  const labels = rows.map((r) => `${r.month} ${r.year}`);
  state.charts.chartMonthlyStack = new Chart(document.getElementById('chartMonthlyStack'), {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Electric + Water',
          data: rows.map((r) => r.elecWaterCost || 0),
          backgroundColor: 'rgba(37, 99, 235, 0.65)',
          borderColor: '#2563eb',
          borderWidth: 1,
          fill: true,
          stack: 'cost',
          pointRadius: rows.length > 36 ? 0 : 2.5
        },
        {
          label: 'Gas',
          data: rows.map((r) => r.gasCost || 0),
          backgroundColor: 'rgba(234, 88, 12, 0.70)',
          borderColor: '#ea580c',
          borderWidth: 1,
          fill: true,
          stack: 'cost',
          pointRadius: rows.length > 36 ? 0 : 2.5
        },
        {
          label: 'Internet',
          data: rows.map((r) => r.internetCost || 0),
          backgroundColor: 'rgba(100, 116, 139, 0.65)',
          borderColor: '#64748b',
          borderWidth: 1,
          fill: true,
          stack: 'cost',
          pointRadius: rows.length > 36 ? 0 : 2.5
        },
        {
          label: '12-Month Rolling Avg',
          data: rows.map((r) => rollingMap.get(r.year + '-' + r.month)),
          borderColor: getCssVar('--text') || '#0f172a',
          backgroundColor: 'transparent',
          borderWidth: 2.5,
          fill: false,
          pointRadius: 0,
          tension: 0.25,
          order: -1
        }
      ]
    },
    options: {
      ...opts,
      scales: {
        x: opts.scales.x,
        y: {
          ...opts.scales.y,
          stacked: true,
          ticks: { ...opts.scales.y.ticks, callback: (v) => '$' + v }
        }
      }
    }
  });

  // 2. Annual Spending (Full Years)
  destroyChart('chartAnnualSpend');
  const ann = getAnnualSummary(true);
  const annLabels = ann.map((a) => String(a.year));
  const isStacked = state.annualMode === 'stacked';

  const annDatasets = isStacked
    ? [
        { label: 'Electric + Water', data: ann.map((a) => Number(a.elecWater.toFixed(2))), backgroundColor: '#2563eb', stack: 's' },
        { label: 'Gas', data: ann.map((a) => Number(a.gas.toFixed(2))), backgroundColor: '#ea580c', stack: 's' },
        { label: 'Internet', data: ann.map((a) => Number(a.internet.toFixed(2))), backgroundColor: '#64748b', stack: 's' }
      ]
    : [
        { label: 'Total Utilities', data: ann.map((a) => Number(a.total.toFixed(2))), borderColor: '#059669', backgroundColor: '#059669', borderWidth: 2.6, tension: 0.2 },
        { label: 'Electric + Water', data: ann.map((a) => Number(a.elecWater.toFixed(2))), borderColor: '#2563eb', backgroundColor: '#2563eb', borderWidth: 2, tension: 0.2 },
        { label: 'Gas', data: ann.map((a) => Number(a.gas.toFixed(2))), borderColor: '#ea580c', backgroundColor: '#ea580c', borderWidth: 2, tension: 0.2 },
        { label: 'Internet', data: ann.map((a) => Number(a.internet.toFixed(2))), borderColor: '#64748b', backgroundColor: '#64748b', borderWidth: 2, tension: 0.2 }
      ];

  state.charts.chartAnnualSpend = new Chart(document.getElementById('chartAnnualSpend'), {
    type: isStacked ? 'bar' : 'line',
    data: { labels: annLabels, datasets: annDatasets },
    options: {
      ...opts,
      scales: {
        x: { ...opts.scales.x, stacked: isStacked },
        y: { ...opts.scales.y, stacked: isStacked, ticks: { ...opts.scales.y.ticks, callback: (v) => '$' + v.toLocaleString() } }
      }
    }
  });

  // 3. Annual Physical Usage
  destroyChart('chartAnnualUsage');
  const m = state.usageMetric;
  const metaMap = {
    electric: { label: 'Electric (kWh)', color: '#d97706' },
    water: { label: 'Water (Units)', color: '#0284c7' },
    gasTh: { label: 'Gas (Therms)', color: '#7c3aed' }
  };
  const filteredAnn = m === 'gasTh' ? ann.filter((a) => a.gasThCount === 12) : ann;
  state.charts.chartAnnualUsage = new Chart(document.getElementById('chartAnnualUsage'), {
    type: 'bar',
    data: {
      labels: filteredAnn.map((a) => String(a.year)),
      datasets: [{
        label: metaMap[m].label,
        data: filteredAnn.map((a) => Number(a[m].toFixed(1))),
        backgroundColor: metaMap[m].color,
        borderRadius: 6
      }]
    },
    options: opts
  });
}

// --- Heatmaps ---
function colorScale(val, min, max, palette) {
  if (val === null || val === undefined || isNaN(val)) return null;
  const t = max === min ? 0.5 : Math.max(0, Math.min(1, (val - min) / (max - min)));
  const palettes = {
    elec: [[254, 249, 195], [251, 146, 60], [185, 28, 28]],
    gas: [[241, 245, 249], [96, 165, 250], [30, 58, 138]],
    water: [[224, 242, 254], [56, 189, 248], [3, 105, 161]],
    cost: [[220, 252, 231], [45, 212, 191], [67, 56, 202]]
  };
  const stops = palettes[palette];
  const scaled = t * (stops.length - 1);
  const idx = Math.min(stops.length - 2, Math.floor(scaled));
  const f = scaled - idx;
  const rgb = [0, 1, 2].map((c) => Math.round(stops[idx][c] + f * (stops[idx + 1][c] - stops[idx][c])));
  const lum = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;
  return { bg: `rgb(${rgb[0]},${rgb[1]},${rgb[2]})`, fg: lum > 0.58 ? '#0f172a' : '#ffffff' };
}

function buildHeatmapHtml(field, title, palette, isMoney) {
  const years = getYears();
  const lookup = new Map();
  const vals = [];
  for (const r of state.records) {
    const v = r[field];
    lookup.set(`${r.year}-${r.monthNum}`, v);
    if (v !== null && v !== undefined && !isNaN(v)) vals.push(v);
  }
  const min = vals.length ? Math.min(...vals) : 0;
  const max = vals.length ? Math.max(...vals) : 1;

  let html = `<div style="margin-bottom: 1.4rem;"><h3 style="margin: 0 0 0.5rem; font-size: 0.95rem;">${title}</h3><div class="heatmap-wrap"><div class="heatmap-grid">`;
  html += `<div class="hm-header">Year</div>` + MONTHS.map((m) => `<div class="hm-header">${m}</div>`).join('');

  for (const y of years) {
    html += `<div class="hm-year">${y}</div>`;
    for (let m = 1; m <= 12; m++) {
      const v = lookup.get(`${y}-${m}`);
      if (v === null || v === undefined) {
        html += `<div class="hm-cell hm-empty" data-edit-y="${y}" data-edit-m="${MONTHS[m - 1]}" title="${MONTHS[m - 1]} ${y}: Unrecorded">-</div>`;
      } else {
        const c = colorScale(v, min, max, palette);
        const txt = isMoney ? '$' + Math.round(v) : Math.round(v);
        html += `<div class="hm-cell" style="background:${c.bg};color:${c.fg};" data-edit-y="${y}" data-edit-m="${MONTHS[m - 1]}" title="${MONTHS[m - 1]} ${y}: ${isMoney ? fmtMoney(v) : fmtNum(v)}">${txt}</div>`;
      }
    }
  }
  html += `</div></div></div>`;
  return html;
}

function renderHeatmaps() {
  const container = document.getElementById('heatmapContainer');
  const sel = state.heatmapMetric;
  const defs = [
    { key: 'electric', title: 'Electric Usage (kWh)', pal: 'elec', money: false },
    { key: 'gasTh', title: 'Gas Usage (Therms)', pal: 'gas', money: false },
    { key: 'totalUtilities', title: 'Total Monthly Utilities ($)', pal: 'cost', money: true },
    { key: 'water', title: 'Water Usage (Units)', pal: 'water', money: false }
  ];
  const toRender = sel === 'all' ? defs.slice(0, 3) : defs.filter((d) => d.key === sel);
  container.innerHTML = toRender.map((d) => buildHeatmapHtml(d.key, d.title, d.pal, d.money)).join('');

  container.querySelectorAll('.hm-cell').forEach((cell) => {
    cell.addEventListener('click', () => {
      openEntryModal(parseInt(cell.dataset.editY, 10), cell.dataset.editM);
    });
  });
}

// --- Seasonal Profiles ---
function renderSeasonalCharts() {
  const targetYear = state.seasonalYear;
  const hist = state.records.filter((r) => r.year !== targetYear);
  const curr = state.records.filter((r) => r.year === targetYear);
  const opts = commonChartOptions();

  const panels = [
    { id: 'chartSeasonElec', field: 'electric', color: '#ea580c', money: false },
    { id: 'chartSeasonWater', field: 'water', color: '#0284c7', money: false },
    { id: 'chartSeasonGas', field: 'gasTh', color: '#7c3aed', money: false },
    { id: 'chartSeasonTotal', field: 'totalUtilities', color: '#059669', money: true }
  ];

  for (const p of panels) {
    destroyChart(p.id);
    const p10 = [], p25 = [], med = [], p75 = [], p90 = [], actual = [];
    for (let m = 1; m <= 12; m++) {
      const hVals = hist.filter((r) => r.monthNum === m && r[p.field] !== null && r[p.field] !== undefined).map((r) => r[p.field]);
      p10.push(quantile(hVals, 0.10));
      p25.push(quantile(hVals, 0.25));
      med.push(quantile(hVals, 0.50));
      p75.push(quantile(hVals, 0.75));
      p90.push(quantile(hVals, 0.90));
      const cRow = curr.find((r) => r.monthNum === m);
      actual.push(cRow && cRow[p.field] !== null ? cRow[p.field] : null);
    }

    state.charts[p.id] = new Chart(document.getElementById(p.id), {
      type: 'line',
      data: {
        labels: MONTHS,
        datasets: [
          { label: '90th Pct', data: p90, borderColor: 'transparent', backgroundColor: p.color + '1c', fill: '+4', pointRadius: 0 },
          { label: '75th Pct', data: p75, borderColor: 'transparent', backgroundColor: p.color + '33', fill: '+2', pointRadius: 0 },
          { label: 'Historical Median', data: med, borderColor: '#64748b', borderDash: [5, 5], borderWidth: 1.8, fill: false, pointRadius: 0 },
          { label: '25th Pct', data: p25, borderColor: 'transparent', backgroundColor: 'transparent', fill: false, pointRadius: 0 },
          { label: '10th Pct', data: p10, borderColor: 'transparent', backgroundColor: 'transparent', fill: false, pointRadius: 0 },
          { label: String(targetYear) + ' Actual', data: actual, borderColor: p.color, backgroundColor: p.color, borderWidth: 2.8, fill: false, pointRadius: 4, tension: 0.15 }
        ]
      },
      options: {
        ...opts,
        plugins: {
          legend: {
            labels: {
              color: getCssVar('--text-muted'),
              filter: (item) => item.text.includes('Actual') || item.text.includes('Median')
            }
          }
        },
        scales: {
          x: opts.scales.x,
          y: {
            ...opts.scales.y,
            ticks: { ...opts.scales.y.ticks, callback: (v) => p.money ? '$' + v : v }
          }
        }
      }
    });
  }
}

// --- Rates & Mix ---
function renderRatesCharts() {
  const rows = getScopedRecords();
  const opts = commonChartOptions();

  // 1. Gas Volume vs Winter Effective Rate ($/TH)
  destroyChart('chartGasRate');
  const years = getYears().filter((y) => {
    const yrRows = state.records.filter((r) => r.year === y && r.gasTh !== null);
    return yrRows.length === 12;
  });
  const gasVols = [];
  const gasRates = [];
  for (const y of years) {
    const yrRows = state.records.filter((r) => r.year === y);
    gasVols.push(Number(yrRows.reduce((s, r) => s + (r.gasTh || 0), 0).toFixed(1)));
    const winter = yrRows.filter((r) => (r.gasTh || 0) >= 50 && r.gasCost > 0);
    const avgRate = winter.length ? winter.reduce((s, r) => s + (r.gasCost / r.gasTh), 0) / winter.length : null;
    gasRates.push(avgRate ? Number(avgRate.toFixed(2)) : null);
  }

  state.charts.chartGasRate = new Chart(document.getElementById('chartGasRate'), {
    type: 'bar',
    data: {
      labels: years.map(String),
      datasets: [
        { label: 'Annual Gas Volume (TH)', data: gasVols, backgroundColor: 'rgba(148, 163, 184, 0.55)', borderRadius: 5, yAxisID: 'y' },
        { label: 'Winter Effective Rate ($/TH)', data: gasRates, type: 'line', borderColor: '#dc2626', backgroundColor: '#dc2626', borderWidth: 2.5, pointRadius: 4, yAxisID: 'y1' }
      ]
    },
    options: {
      ...opts,
      scales: {
        x: opts.scales.x,
        y: { ...opts.scales.y, position: 'left', title: { display: true, text: 'Therms', color: getCssVar('--text-muted') } },
        y1: {
          position: 'right',
          grid: { drawOnChartArea: false },
          ticks: { color: '#dc2626', callback: (v) => '$' + Number(v).toFixed(2) },
          title: { display: true, text: '$/TH', color: '#dc2626' }
        }
      }
    }
  });

  // 2. Internet Step Chart
  destroyChart('chartInternetStep');
  state.charts.chartInternetStep = new Chart(document.getElementById('chartInternetStep'), {
    type: 'line',
    data: {
      labels: rows.map((r) => `${r.month} ${r.year}`),
      datasets: [{
        label: 'Internet ($/mo)',
        data: rows.map((r) => r.internetCost || 0),
        borderColor: '#2563eb',
        backgroundColor: 'rgba(37, 99, 235, 0.14)',
        fill: true,
        stepped: true,
        borderWidth: 2.2,
        pointRadius: 0
      }]
    },
    options: {
      ...opts,
      scales: {
        x: opts.scales.x,
        y: { ...opts.scales.y, beginAtZero: true, ticks: { ...opts.scales.y.ticks, callback: (v) => '$' + v } }
      }
    }
  });

  // 3. Cost Share Donut
  destroyChart('chartCostShare');
  const ewSum = rows.reduce((s, r) => s + (r.elecWaterCost || 0), 0);
  const gSum = rows.reduce((s, r) => s + (r.gasCost || 0), 0);
  const iSum = rows.reduce((s, r) => s + (r.internetCost || 0), 0);
  state.charts.chartCostShare = new Chart(document.getElementById('chartCostShare'), {
    type: 'doughnut',
    data: {
      labels: ['Electric + Water', 'Gas', 'Internet'],
      datasets: [{
        data: [Number(ewSum.toFixed(2)), Number(gSum.toFixed(2)), Number(iSum.toFixed(2))],
        backgroundColor: ['#2563eb', '#ea580c', '#64748b'],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom', labels: { color: getCssVar('--text-muted') } }
      }
    }
  });

  // 4. Average Monthly Bill by Calendar Month
  destroyChart('chartMonthAvg');
  const mAvgs = MONTHS.map((_, idx) => {
    const mRows = rows.filter((r) => r.monthNum === idx + 1);
    return mRows.length ? Number((mRows.reduce((s, r) => s + (r.totalUtilities || 0), 0) / mRows.length).toFixed(2)) : 0;
  });
  state.charts.chartMonthAvg = new Chart(document.getElementById('chartMonthAvg'), {
    type: 'bar',
    data: {
      labels: MONTHS,
      datasets: [{ label: 'Avg Total Bill ($)', data: mAvgs, backgroundColor: '#059669', borderRadius: 5 }]
    },
    options: {
      ...opts,
      scales: {
        x: opts.scales.x,
        y: { ...opts.scales.y, ticks: { ...opts.scales.y.ticks, callback: (v) => '$' + v } }
      }
    }
  });
}

// --- Ledger ---
function renderLedger() {
  const rows = [...getScopedRecords()].reverse();
  const tbody = document.getElementById('ledgerBody');
  tbody.innerHTML = rows.map((r) => `
    <tr>
      <td><strong>${r.year}</strong></td>
      <td>${r.month}</td>
      <td>${fmtNum(r.electric)}</td>
      <td>${fmtNum(r.water)}</td>
      <td>${fmtNum(r.yardWater)}</td>
      <td>${fmtNum(r.gasTh)}</td>
      <td>${fmtMoney(r.elecWaterCost)}</td>
      <td>${fmtMoney(r.gasCost)}</td>
      <td>${fmtMoney(r.internetCost)}</td>
      <td><strong>${fmtMoney(r.totalUtilities)}</strong></td>
      <td><button class="btn" style="padding:0.25rem 0.55rem;font-size:0.76rem;" data-edit-y="${r.year}" data-edit-m="${r.month}">Edit</button></td>
    </tr>
  `).join('');

  tbody.querySelectorAll('button[data-edit-y]').forEach((btn) => {
    btn.addEventListener('click', () => openEntryModal(parseInt(btn.dataset.editY, 10), btn.dataset.editM));
  });
}

// --- Modals & Form Helpers ---
function openModal(id) {
  document.getElementById(id).classList.add('open');
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

function prefillEntryFields(year, month) {
  const existing = state.records.find((r) => r.year === year && r.month === month);
  document.getElementById('inElectric').value = existing && existing.electric !== null ? existing.electric : '';
  document.getElementById('inWater').value = existing && existing.water !== null ? existing.water : '';
  document.getElementById('inYardWater').value = existing && existing.yardWater !== null ? existing.yardWater : 0;
  document.getElementById('inGasTh').value = existing && existing.gasTh !== null ? existing.gasTh : '';
  document.getElementById('inElecWaterCost').value = existing && existing.elecWaterCost !== null ? existing.elecWaterCost : '';
  document.getElementById('inGasCost').value = existing && existing.gasCost !== null ? existing.gasCost : '';
  document.getElementById('inInternetCost').value = existing && existing.internetCost !== null ? existing.internetCost : '';
  updateTotalPreview();
}

function openEntryModal(year, month) {
  const now = new Date();
  const y = year || now.getFullYear();
  const m = month || MONTHS[now.getMonth()];
  document.getElementById('inYear').value = y;
  document.getElementById('inMonth').value = m;
  prefillEntryFields(y, m);
  openModal('entryModal');
}

function updateTotalPreview() {
  const ew = parseFloat(document.getElementById('inElecWaterCost').value) || 0;
  const g = parseFloat(document.getElementById('inGasCost').value) || 0;
  const i = parseFloat(document.getElementById('inInternetCost').value) || 0;
  document.getElementById('calcTotalPreview').textContent = fmtMoney(ew + g + i);
}

function exportCsv() {
  const headers = ['Year', 'Month', 'Electric', 'Water', 'Yard Water', 'Gas (TH)', 'Electric+Water', 'Gas', 'Internet', 'Utilities'];
  const lines = [headers.join(',')];
  for (const r of getScopedRecords()) {
    lines.push([
      r.year, r.month, r.electric ?? '', r.water ?? '', r.yardWater ?? '',
      r.gasTh ?? '', r.elecWaterCost ?? '', r.gasCost ?? '', r.internetCost ?? '', r.totalUtilities ?? ''
    ].join(','));
  }
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `utilities_${state.scope}.csv`;
  a.click();
}

// --- Event Listeners ---
function initEvents() {
  // Tabs
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.panel').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
    });
  });

  document.getElementById('scopeSelect').addEventListener('change', (e) => {
    state.scope = e.target.value;
    renderKpis();
    renderOverviewCharts();
    renderRatesCharts();
    renderLedger();
  });

  document.getElementById('annualModeSelect').addEventListener('change', (e) => {
    state.annualMode = e.target.value;
    renderOverviewCharts();
  });

  document.getElementById('usageMetricSelect').addEventListener('change', (e) => {
    state.usageMetric = e.target.value;
    renderOverviewCharts();
  });

  document.getElementById('heatmapMetricSelect').addEventListener('change', (e) => {
    state.heatmapMetric = e.target.value;
    renderHeatmaps();
  });

  document.getElementById('seasonalYearSelect').addEventListener('change', (e) => {
    state.seasonalYear = parseInt(e.target.value, 10);
    renderSeasonalCharts();
  });

  document.getElementById('btnAddEntry').addEventListener('click', () => openEntryModal());
  document.getElementById('btnSync').addEventListener('click', syncFromSheet);
  document.getElementById('btnExportCsv').addEventListener('click', exportCsv);

  document.getElementById('btnSettings').addEventListener('click', () => {
    document.getElementById('cfgUrl').value = localStorage.getItem(LS_KEYS.URL) || '';
    document.getElementById('cfgToken').value = localStorage.getItem(LS_KEYS.TOKEN) || '';
    openModal('settingsModal');
  });

  document.getElementById('btnTheme').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(LS_KEYS.THEME, next);
    renderAll();
  });

  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.close));
  });

  // Auto-prefill when Year or Month changes inside entry modal
  const onYmChange = () => {
    const y = parseInt(document.getElementById('inYear').value, 10);
    const m = document.getElementById('inMonth').value;
    if (y && m) prefillEntryFields(y, m);
  };
  document.getElementById('inYear').addEventListener('change', onYmChange);
  document.getElementById('inMonth').addEventListener('change', onYmChange);
  ['inElecWaterCost', 'inGasCost', 'inInternetCost'].forEach((id) => {
    document.getElementById(id).addEventListener('input', updateTotalPreview);
  });

  document.getElementById('entryForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const numOrNull = (id) => {
      const v = document.getElementById(id).value;
      return v === '' ? null : Number(v);
    };
    saveRecordToSheet({
      year: parseInt(document.getElementById('inYear').value, 10),
      month: document.getElementById('inMonth').value,
      electric: numOrNull('inElectric'),
      water: numOrNull('inWater'),
      yardWater: numOrNull('inYardWater'),
      gasTh: numOrNull('inGasTh'),
      elecWaterCost: numOrNull('inElecWaterCost'),
      gasCost: numOrNull('inGasCost'),
      internetCost: numOrNull('inInternetCost')
    });
  });

  document.getElementById('settingsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const url = document.getElementById('cfgUrl').value.trim();
    const token = document.getElementById('cfgToken').value.trim();
    if (!url || !token) {
      showToast('Both URL and Token are required.');
      return;
    }
    localStorage.setItem(LS_KEYS.URL, url);
    localStorage.setItem(LS_KEYS.TOKEN, token);
    closeModal('settingsModal');
    syncFromSheet();
  });

  document.getElementById('btnClearConfig').addEventListener('click', () => {
    localStorage.removeItem(LS_KEYS.URL);
    localStorage.removeItem(LS_KEYS.TOKEN);
    localStorage.removeItem(LS_KEYS.CACHE);
    localStorage.removeItem(LS_KEYS.SYNCED_AT);
    state.records = DEMO_RECORDS;
    setStatus('Demo Data', 'demo');
    populateControls();
    renderAll();
    closeModal('settingsModal');
    showToast('Cleared credentials and local cache.');
  });

  document.getElementById('btnImportTsv').addEventListener('click', () => {
    const raw = document.getElementById('tsvPaste').value;
    const parsed = parseTsvText(raw);
    if (!parsed.length) {
      showToast('No valid utility rows found in pasted TSV.');
      return;
    }
    state.records = parsed;
    localStorage.setItem(LS_KEYS.CACHE, JSON.stringify(parsed));
    setStatus('Local TSV (' + parsed.length + ' mos)', 'live');
    populateControls();
    renderAll();
    closeModal('settingsModal');
    showToast('Loaded ' + parsed.length + ' rows locally.');
  });
}

// --- Bootstrap ---
window.addEventListener('DOMContentLoaded', () => {
  loadLocalState();
  populateControls();
  initEvents();
  renderAll();

  if (localStorage.getItem(LS_KEYS.URL) && localStorage.getItem(LS_KEYS.TOKEN)) {
    syncFromSheet();
  }

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
});
