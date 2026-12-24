// Live market numbers for the two list pages: the home page (initiating coverage) and the coverage library.
// Reports never use these: each report stays at the price and numbers of its own date.
//
// CMP = the latest official exchange close. NSE's daily bhavcopy (one file with every stock's closing
//   price, published each trading evening); BSE's bhavcopy for BSE-only companies (numeric symbols).
// Per-company inputs come from data/raw/<SYM>/screener.json (refreshed with each data fetch):
//   shares (crore)        = Screener market cap ÷ Screener price, both on the day of that fetch
//   TTM EPS (₹)           = EPS of the last four reported quarters added together
//   book value/share (₹)  = Screener 'Book Value' (latest balance sheet)
// Formulas:
//   Market cap (₹ cr) = CMP × shares
//   P/E = CMP ÷ TTM EPS                (n.m. when TTM EPS is zero or negative)
//   P/B = CMP ÷ book value per share   (shown for lenders: banks, NBFCs, housing finance)
//   Upside = (target ÷ CMP − 1) × 100; rating at today's price: BUY ≥ +15%, HOLD −5% to +15%, SELL < −5%
// Usage: node src/live-market.js   (fetch the latest closes now and print checks)
const fs = require('fs');
const path = require('path');
const JSZip = require('jszip');
const { UA } = require('./http-identity');
const { ratingFor } = require('./ratings');

const DATA = path.join(__dirname, '..', 'data');
const CLOSE_FILE = path.join(DATA, 'market', 'latest-close.json');
const FUND_FILE = path.join(DATA, 'market', 'fundamentals.json');
const SHARE_FILE = path.join(DATA, 'market', 'share-changes.json');
const FUND_VERSION = 4;                                       // bump when buildFund changes
const NSE_URL = d => `https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_${d}_F_0000.csv.zip`;
const BSE_URL = d => `https://www.bseindia.com/download/BhavCopy/Equity/BhavCopy_BSE_CM_0_0_0_${d}_F_0000.CSV`;
const NSE_SERIES = ['EQ', 'BE', 'BZ', 'SM', 'ST', 'RR', 'IV'];   // equity series, then REIT (RR) and InvIT (IV) units; EQ wins when a stock has two
const readJson = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return null; } };
const isNum = v => typeof v === 'number' && Number.isFinite(v);
const r1 = v => (isNum(v) ? Math.round(v * 10) / 10 : null);
const r2 = v => (isNum(v) ? Math.round(v * 100) / 100 : null);

// ---- closing prices ----
function splitCsv(line) {
  const out = []; let cur = '', q = false;
  for (const ch of line) {
    if (ch === '"') q = !q; else if (ch === ',' && !q) { out.push(cur); cur = ''; } else cur += ch;
  }
  out.push(cur); return out;
}
// Bhavcopy (UDiFF format, same columns on both exchanges) -> { date, closes: { key: close } }
function parseBhav(text, keyOf) {
  const lines = text.split(/\r?\n/).filter(Boolean);
  const head = splitCsv(lines[0]), col = n => head.indexOf(n);
  const [iDate, iTp, iId, iSym, iSer, iCls] = ['TradDt', 'FinInstrmTp', 'FinInstrmId', 'TckrSymb', 'SctySrs', 'ClsPric'].map(col);
  if (iCls < 0 || iSym < 0) throw new Error('not a bhavcopy');
  const closes = {}, rank = {}; let date = null;
  for (const l of lines.slice(1)) {
    const c = splitCsv(l), px = Number(c[iCls]);
    if (c[iTp] !== 'STK' || !(px > 0)) continue;
    const k = keyOf({ sym: c[iSym], id: c[iId], series: c[iSer] });
    if (k == null) continue;
    date ||= c[iDate];
    const rk = NSE_SERIES.indexOf(c[iSer]);
    if (closes[k] == null || (rk >= 0 && rk < (rank[k] ?? 99))) { closes[k] = px; rank[k] = rk >= 0 ? rk : 99; }
  }
  return { date, closes };
}
async function get(url) {
  const r = await fetch(url, { headers: { 'User-Agent': UA } });
  return r.ok ? r : null;
}
async function fetchNse(day) {
  const r = await get(NSE_URL(day.replace(/-/g, '')));
  if (!r) return null;
  const zip = await JSZip.loadAsync(Buffer.from(await r.arrayBuffer()));
  const f = Object.values(zip.files).find(x => /\.csv$/i.test(x.name));
  if (!f) return null;
  const b = parseBhav(await f.async('string'), x => (NSE_SERIES.includes(x.series) ? x.sym : null));
  return b.date === day ? { ...b, source: NSE_URL(day.replace(/-/g, '')) } : null;
}
async function fetchBse(day) {
  const r = await get(BSE_URL(day.replace(/-/g, '')));
  if (!r) return null;
  const text = await r.text();
  if (!text.startsWith('TradDt')) return null;                 // an error page, not the file
  const b = parseBhav(text, x => x.id);
  return b.date === day ? { ...b, source: BSE_URL(day.replace(/-/g, '')) } : null;
}

const istNow = () => new Date(Date.now() + 5.5 * 36e5);       // read with getUTC* = Indian time
const ymd = d => d.toISOString().slice(0, 10);
const missed = new Map();                                       // day -> time of the last failed try
let busy = null;
// Look for a bhavcopy newer than the one on file: weekdays only, today's only after 17:30 IST.
// At most one try per day every 30 minutes, newest first; stops at the first file found.
function refreshCloses() {
  if (busy) return busy;
  busy = (async () => {
    const cur = readJson(CLOSE_FILE), now = istNow(), today = ymd(now);
    const afterClose = now.getUTCHours() * 60 + now.getUTCMinutes() >= 17 * 60 + 30;
    for (let i = 0; i < 10; i++) {
      const d = new Date(now.getTime() - i * 864e5), day = ymd(d);
      if (cur && day <= cur.date) break;
      if (d.getUTCDay() === 0 || d.getUTCDay() === 6 || (day === today && !afterClose)) continue;
      if (Date.now() - (missed.get(day) || 0) < 30 * 6e4) continue;
      const nse = await fetchNse(day).catch(() => null);
      if (!nse) { missed.set(day, Date.now()); continue; }
      const bse = (await fetchBse(day).catch(() => null)) || cur?.bse || null;
      const out = { date: day, fetchedAt: new Date().toISOString(), nse, bse };
      fs.mkdirSync(path.dirname(CLOSE_FILE), { recursive: true });
      fs.writeFileSync(CLOSE_FILE, JSON.stringify(out));
      return { updated: true, date: day, bseDate: bse?.date || null };
    }
    return { updated: false, date: cur?.date || null };
  })().finally(() => { busy = null; });
  return busy;
}
let closeCache = { mtime: 0, data: null };
function closes() {
  const m = fs.existsSync(CLOSE_FILE) ? fs.statSync(CLOSE_FILE).mtimeMs : 0;
  if (m !== closeCache.mtime) closeCache = { mtime: m, data: readJson(CLOSE_FILE) };
  return closeCache.data;
}

// ---- per-company inputs (cached in data/market/fundamentals.json; rebuilt when screener.json changes) ----
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const numIn = s => { const t = String(s ?? '').replace(/[^0-9.\-]/g, ''); const n = Number(t); return /\d/.test(t) && Number.isFinite(n) ? n : null; };
const rel = (a, b) => (isNum(a) && isNum(b) && b !== 0 ? ((a - b) / Math.abs(b)) * 100 : null);
const mtimeOf = f => { try { return fs.statSync(f).mtimeMs; } catch { return 0; } };
let fund = null, fundDirty = false;
function buildFund(sym) {
  const dir = path.join(DATA, 'raw', sym), R = readJson(path.join(dir, 'screener.json'));
  if (!R) return null;
  const top = R.topRatios || {}, q = R.tables?.quarters, rows = q?.rows || {};
  const mcap = numIn(top['Market Cap']), px = numIn(top['Current Price']), shares = mcap > 0 && px > 0 ? mcap / px : null;
  // TTM needs the last four quarters back to back (some recent listings report half-years), and EPS that fits
  // the profit (a few pre-listing quarters carry EPS on a tiny share count).
  const per = q?.periods || [], mi = p => { const m = /^(\w{3}) (\d{4})/.exec(p || ''); const k = m ? MON.indexOf(m[1]) : -1; return k >= 0 ? +m[2] * 12 + k : null; };
  const gap = (a, b) => (mi(per.at(a)) != null && mi(per.at(b)) != null ? mi(per.at(b)) - mi(per.at(a)) : null);
  const eps = (rows['EPS in Rs'] || []).slice(-4), np = (rows['Net Profit'] || []).slice(-4);
  const backToBack = per.length >= 4 && gap(-4, -3) === 3 && gap(-3, -2) === 3 && gap(-2, -1) === 3;
  const fits = shares ? eps.every((e, i) => !isNum(np[i]) || Math.abs(e * shares) <= 20 * Math.abs(np[i]) + 100) : true;
  const yoy = a => (Array.isArray(a) && a.length >= 5 && gap(-5, -1) === 12 ? rel(a.at(-1), a.at(-5)) : null);
  // A quarter missing from the chain (common for recent listings): bridge from the last fiscal year instead,
  // TTM = FY EPS + this year's reported quarters − the same quarters a year earlier (all reported EPS).
  const ttmChain = backToBack && fits && eps.length === 4 && eps.every(isNum) ? r2(eps.reduce((s, v) => s + v, 0)) : null;
  let ttmBridge = null;
  if (ttmChain == null && mi(per.at(-1)) != null) {
    const lastM = mi(per.at(-1)), fyEnd = lastM - ((lastM % 12) - 2 + 12) % 12;       // the latest March at or before the last quarter
    const an = R.tables?.['profit-loss'], aIdx = (an?.periods || []).findIndex(p => mi(p) === fyEnd && !/TTM/.test(p));
    const aEps = aIdx >= 0 ? (an.rows['EPS in Rs'] || [])[aIdx] : null;
    const qAt = m => { const i = per.findIndex(p => mi(p) === m); return i < 0 ? null : { e: (rows['EPS in Rs'] || [])[i], n: (rows['Net Profit'] || [])[i] }; };
    const cur = [], prev = [];
    for (let m = fyEnd + 3; m <= lastM; m += 3) { cur.push(qAt(m)); prev.push(qAt(m - 12)); }
    const ok = q => q && isNum(q.e) && (!shares || !isNum(q.n) || Math.abs(q.e * shares) <= 20 * Math.abs(q.n) + 100);
    if (isNum(aEps) && cur.every(ok) && prev.every(ok)) ttmBridge = r2(aEps + cur.reduce((t, q) => t + q.e, 0) - prev.reduce((t, q) => t + q.e, 0));
  }
  const A = readJson(path.join(dir, 'research', 'assumptions.json'));
  return {
    shares, fetchPrice: px, fetchDate: (R.fetchedAt || '').slice(0, 10), basis: R.basis || null,
    ttmEps: ttmChain ?? ttmBridge, ttmBasis: ttmChain != null ? 'four quarters' : ttmBridge != null ? 'fiscal-year bridge' : null,
    quarter: q?.periods?.at(-1) || null, bvps: numIn(top['Book Value']), roce: numIn(top.ROCE), screenerPe: numIn(top['Stock P/E']),
    salesYoY: r1(yoy(rows.Sales || rows.Revenue)), profitYoY: r1(yoy(rows['Net Profit'])),
    lender: A?.type === 'lender',
  };
}
function fundFor(sym) {
  if (!fund) fund = readJson(FUND_FILE)?.companies || {};
  const dir = path.join(DATA, 'raw', sym);
  const key = `${FUND_VERSION}|${mtimeOf(path.join(dir, 'screener.json'))}|${mtimeOf(path.join(dir, 'research', 'assumptions.json'))}`;
  if (fund[sym]?.key !== key) { fund[sym] = { key, ...buildFund(sym) }; fundDirty = true; }
  return fund[sym];
}
function saveFund() {
  if (!fundDirty) return;
  fs.writeFileSync(FUND_FILE, JSON.stringify({ builtAt: new Date().toISOString(), companies: fund }));
  fundDirty = false;
}

// Bonus issues and splits (data/market/share-changes.json): the factor for those with from < ex-date <= to.
let shareCache = { mtime: -1, list: [] };
function shareChanges(sym, from, to) {
  const m = mtimeOf(SHARE_FILE);
  if (m !== shareCache.mtime) shareCache = { mtime: m, list: readJson(SHARE_FILE)?.changes || [] };
  const hits = shareCache.list.filter(c => c.symbol === sym && from && to && c.exDate > from && c.exDate <= to && c.factor > 0);
  return { factor: hits.reduce((p, c) => p * c.factor, 1), hits };
}

// Today's numbers for one company. Falls back to Screener's price on its fetch day when the stock is
// missing from the exchange file (suspended, or not traded).
function quote(sym) {
  const F = fundFor(sym), C = closes(), bse = /^\d+$/.test(sym), book = bse ? C?.bse : C?.nse;
  let price = book?.closes?.[sym] ?? null, date = price != null ? book.date : null, source = price != null ? (bse ? 'BSE' : 'NSE') : null;
  if (price == null && F?.fetchPrice) { price = F.fetchPrice; date = F.fetchDate; source = 'Screener'; }
  if (price == null) return null;
  // Screener data fetched before a bonus or split is still on the old share count: restate it.
  const k = shareChanges(sym, F?.fetchDate, date).factor;
  const shares = F?.shares ? F.shares * k : null, ttmEps = isNum(F?.ttmEps) ? r2(F.ttmEps / k) : null, bvps = isNum(F?.bvps) ? r2(F.bvps / k) : null;
  // A close far from Screener's price on its fetch day, with no share change on file, needs a look.
  const move = F?.fetchPrice ? (price * k) / F.fetchPrice : null;
  return {
    price, date, source, shares: shares ? r2(shares) : null, mcap: shares ? Math.round(price * shares) : null,
    ttmEps, pe: ttmEps > 0 ? r1(price / ttmEps) : null, peLoss: isNum(ttmEps) && ttmEps <= 0,
    bvps, pb: bvps > 0 ? r2(price / bvps) : null, lender: !!F?.lender, quarter: F?.quarter ?? null,
    roce: F?.roce ?? null, salesYoY: F?.salesYoY ?? null, profitYoY: F?.profitYoY ?? null,
    check: move && (move < 0.6 || move > 1.67) ? `close ₹${price} vs ₹${F.fetchPrice} on ${F.fetchDate}: check for a split or bonus` : null,
  };
}

// A published call at today's close: same rating; same target, restated per share after a bonus or split;
// new price, upside and rule-now rating.
function atPrice(st, L, sym) {
  if (!st || !(L?.price > 0)) return st;
  const { factor, hits } = shareChanges(sym, st.date, L.date);
  const per = v => (isNum(v) ? r2(v / factor) : v);
  const tp = per(st.tp), upside = (tp / L.price - 1) * 100, ruleRating = ratingFor(upside);
  const flags = (st.flags || []).filter(f => f.k !== 'band');
  if (ruleRating !== st.rating) flags.push({ k: 'band', t: `Upside now ${r1(upside)}%: the rule says ${ruleRating}` });
  const restated = factor !== 1 ? { publishedTp: st.tp, factor, why: hits.map(h => `${h.what}, ex ${h.exDate}`).join('; ') } : null;
  return { ...st, tp, bull: per(st.bull), bear: per(st.bear), restated, price: L.price, priceDate: L.date, priceSource: L.source, upside: r1(upside), ruleRating, flags };
}

function info() {
  const C = closes();
  return C ? { date: C.date, nse: C.nse?.date || null, bse: C.bse?.date || null, fetchedAt: C.fetchedAt } : null;
}
// Home-page rows: replace the old snapshot's price, market cap, P/E, ROCE and quarter growth with today's.
function applyUniverse(u) {
  for (const c of u.companies) {
    const L = quote(c.symbol);
    if (!L) continue;
    Object.assign(c, {
      'CMP Rs.': L.price, 'Mar Cap Rs.Cr.': L.mcap, 'P/E': L.pe, peLoss: L.peLoss, 'P/B': L.lender ? L.pb : null, lender: L.lender,
      'ROCE %': L.roce, 'Qtr Sales Var %': L.salesYoY, 'Qtr Profit Var %': L.profitYoY, quarter: L.quarter, priceDate: L.date, priceSource: L.source,
    });
  }
  saveFund();
  u.prices = info();
  return u;
}

module.exports = { refreshCloses, closes, quote, atPrice, applyUniverse, saveFund, info };

if (require.main === module) (async () => {
  console.log('closes:', await refreshCloses());
  const u = readJson(path.join(DATA, 'universe.json'));
  const L = Object.fromEntries(u.companies.map(c => [c.symbol, quote(c.symbol)]));
  saveFund();
  const by = src => Object.entries(L).filter(([, q]) => q?.source === src).map(([k]) => k);
  console.log(`prices: NSE ${by('NSE').length}, BSE ${by('BSE').length}, Screener fallback ${by('Screener').length} ${by('Screener').join(' ')}`);
  for (const [sym, q] of Object.entries(L)) if (q?.check) console.log('CHECK', sym, q.check);
  // Published prices that Screener's (bonus-adjusted) price history no longer matches: a bonus or split since we published.
  for (const sym of fs.readdirSync(path.join(DATA, 'raw'))) {
    const e = (readJson(path.join(DATA, 'raw', sym, 'research', 'history.json'))?.events || []).filter(x => x.rating).at(-1);
    if (!e?.price) continue;
    const F = fundFor(sym), R = readJson(path.join(DATA, 'raw', sym, 'screener.json'));
    let best = null;
    for (const [d, v] of R?.charts?.price?.Price || []) { const dd = Math.abs(new Date(d) - new Date(e.date)) / 864e5; if (!best || dd < best.dd) best = { d, v, dd }; }
    if (!best || best.dd > 8) continue;
    const ratio = e.price / best.v / shareChanges(sym, e.date, F?.fetchDate).factor;
    if (ratio < 0.85 || ratio > 1.18) console.log(`CHECK ${sym}: published at ₹${e.price} on ${e.date}, Screener shows ₹${best.v} on ${best.d} (x${ratio.toFixed(2)}): split or bonus not on file?`);
  }
  const old = Object.entries(L).filter(([, q]) => q && !/^Sep 2026/.test(q.quarter || '')).map(([sym, q]) => `${sym}(${q.quarter})`);
  console.log('latest quarter not Sep 2026:', old.join(' ') || 'none');
  const miss = Object.entries(L).filter(([, q]) => q && q.ttmEps == null).map(([sym]) => sym);
  console.log('no TTM EPS (P/E blank):', miss.join(' ') || 'none', '| loss-making (P/E n.m.):', Object.values(L).filter(q => q?.peLoss).length);
})();
