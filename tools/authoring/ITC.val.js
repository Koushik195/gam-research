// ITC: valuation derivations (house rule, PLAYBOOK §4 and §7c), shared by ITC.sync.js and the Part B files.
// SOTP segment multiples come from the closest listed peer set's one-year-forward P/E history (RELIANCE.val.js precedent,
// on P/E because the street's SOTPs for ITC are P/E-based):
//   Cigarettes        <- GODFRYPHLP, VSTIND (the two other listed cigarette makers)
//   FMCG-Others       <- the FMCG peer set (§7c, 1-Dec-2026) excluding ITC; its move is the -27.4% FMCG factor
//   Agri Business     <- LTFOODS, KRBL, AWL (listed agri-commodity processors / traders)
//   Paperboards       <- JKPAPER, WSTCSTPAPR, TNPL (listed paper and board makers)
//   Others (IT etc.)  <- the IT peer set (§7c): TCS, INFY, HCLTECH, WIPRO, LTM, PERSISTENT, COFORGE, MPHASIS, LTTS
// Level = median of the peers' own forward P/E medians (weekly closes Apr-2021 to Mar-2025, so every forward year FY22-FY26 is
// reported: no estimates needed, no look-ahead; trough years left out: forward EPS a loss or below half the best of the prior
// three years). Move = median of the peers' trailing P/E at the 30-Sep-2026 close vs their own five-year median (Screener
// 'Price to Earning', Oct-2021 to Sep-2026, positive points) - the same method as tools/authoring/sector-factor.js.
// Base = level x (1 + move), nearest half-turn; bull / bear = median of the peers' 75th / 25th percentiles x (1 + move) (the
// interquartile range after the same sector move; direction-neutral, because the paper and agri moves are positive).
// ITC's own whole-company forward P/E (cross-check) is in ITC.own.js.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..'), ASOF = '2026-09-30';
const scr = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const pct = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const medOf = a => { const s = a.filter(x => x != null && isFinite(x)).sort((x, y) => x - y), n = s.length; if (!n) return null; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const half = x => Math.round(x * 2) / 2;
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };

// One-year-forward P/E on weekly closes: price / EPS of the next full fiscal year (Screener, reported).
function fwdPe(sym, from = '2021-04-01', to = '2025-03-31') {
  const S = scr(sym), pl = S.tables['profit-loss'];
  const eps = Object.fromEntries(pl.periods.map((p, i) => [p, pl.rows['EPS in Rs'][i]]).filter(([p]) => /^Mar \d{4}$/.test(p)).map(([p, v]) => [+p.slice(-4), v]));
  const trough = fy => { const prev = [1, 2, 3].map(j => eps[fy - j]).filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(eps[fy] > 0) || (pk > 0 && eps[fy] < 0.5 * pk); };
  const ser = S.charts.price.Price.filter(([d]) => d >= from && d <= to).map(([d, px]) => [d, fyOf(d), px / eps[fyOf(d)]]).filter(([, fy]) => eps[fy] != null);
  const kept = ser.filter(([, fy]) => !trough(fy)), v = kept.map(x => x[2]);
  return { med: v.length ? pct(v, 0.5) : null, p25: v.length ? pct(v, 0.25) : null, p75: v.length ? pct(v, 0.75) : null, n: kept.length, first: ser[0]?.[0] || null,
    troughs: [...new Set(ser.filter(([, fy]) => trough(fy)).map(([, fy]) => `FY${String(fy).slice(2)}`))] };
}
// Trailing P/E at the 30-Sep close (asof-peers.js, scaled to the exchange close) vs the five-year median
function move(sym, P) {
  const S = scr(sym), v = (S.charts?.pe?.['Price to Earning'] || []).filter(([d, x]) => d <= ASOF && d >= '2021-09-30' && x > 0).map(x => x[1]);
  const s = [...v].sort((a, b) => a - b), i = (s.length - 1) / 2, lo = Math.floor(i), pe5 = s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo);
  return { pe: P.pe, pe5, peMove: P.pe && pe5 ? (P.pe / pe5 - 1) * 100 : null };
}
const FMCG = ['HINDUNILVR', 'BRITANNIA', 'DABUR', 'MARICO', 'GODREJCP', 'COLPAL', 'TATACONSUM', 'EMAMILTD', 'PGHH', 'GILLETTE'];
const SETS = {
  cig: { label: 'Cigarettes', syms: ['GODFRYPHLP', 'VSTIND'], excl: {} },
  fmcg: { label: 'FMCG peer set (excl. ITC)', syms: FMCG, excl: {}, factor: -27.4 },
  agri: { label: 'Agri-commodity processors', syms: ['LTFOODS', 'KRBL', 'AWL'], excl: { AWL: 'Listed Feb-2022: IPO-premium P/E (five-year median 75.7x) and a near-zero FY24 EPS (trough) inside its window; move -74% is distorted. Left out of level and move; shown as a sensitivity.' }, from: { AWL: '2022-06-01' } },
  paper: { label: 'Paper and board makers', syms: ['JKPAPER', 'WSTCSTPAPR', 'TNPL'], excl: {} },
  oth: { label: 'IT services (§7c set)', syms: ['TCS', 'INFY', 'HCLTECH', 'WIPRO', 'LTM', 'PERSISTENT', 'COFORGE', 'MPHASIS', 'LTTS'], excl: {} },
};
const NAMES = { GODFRYPHLP: 'Godfrey Phillips', VSTIND: 'VST Industries', HINDUNILVR: 'Hindustan Unilever', BRITANNIA: 'Britannia', DABUR: 'Dabur', MARICO: 'Marico', GODREJCP: 'Godrej Consumer', COLPAL: 'Colgate-Palmolive', TATACONSUM: 'Tata Consumer', EMAMILTD: 'Emami', PGHH: 'P&G Hygiene', GILLETTE: 'Gillette India', LTFOODS: 'LT Foods', KRBL: 'KRBL', AWL: 'AWL Agri Business', JKPAPER: 'JK Paper', WSTCSTPAPR: 'West Coast Paper', TNPL: 'TN Newsprint', TCS: 'TCS', INFY: 'Infosys', HCLTECH: 'HCL Tech', WIPRO: 'Wipro', LTM: 'LTIMindtree', PERSISTENT: 'Persistent', COFORGE: 'Coforge', MPHASIS: 'Mphasis', LTTS: 'L&T Technology', ITC: 'ITC' };
const ALL = Object.values(SETS).flatMap(s => s.syms);
const PEERS = peersAsOf(['ITC', ...ALL], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const D = {};
for (const [k, s] of Object.entries(SETS)) {
  const rows = s.syms.map(sym => ({ sym, name: NAMES[sym], ...fwdPe(sym, s.from?.[sym] || '2021-04-01'), ...move(sym, P[sym]), excluded: !!s.excl[sym] }));
  const used = rows.filter(r => !r.excluded);
  const lv = rows.filter(r => !r.excluded), level = medOf(lv.map(r => r.med)), p25 = medOf(lv.map(r => r.p25)), p75 = medOf(lv.map(r => r.p75));
  const mvCalc = medOf(used.map(r => r.peMove)), mv = s.factor ?? mvCalc;
  D[k] = { ...s, rows, level, p25, p75, move: mv, moveCalc: mvCalc, mult: { base: half(level * (1 + mv / 100)), bull: half(p75 * (1 + mv / 100)), bear: half(p25 * (1 + mv / 100)) } };
}
module.exports = { D, P, PEERS, NAMES, SETS, fwdPe, move, medOf, half, pct, fyOf, ASOF };

if (require.main === module) {
  for (const [k, d] of Object.entries(D)) {
    console.log(`\n${k}: ${d.label} level ${d.level?.toFixed(1)} p25 ${d.p25?.toFixed(1)} move ${d.move.toFixed(1)}% (calc ${d.moveCalc?.toFixed(1)}%) -> base ${d.mult.base} bull ${d.mult.bull} bear ${d.mult.bear}`);
    console.table(d.rows.map(r => ({ sym: r.sym, med: r.med?.toFixed(1), p25: r.p25?.toFixed(1), n: r.n, first: r.first, troughs: r.troughs.join(','), pe: r.pe, pe5: r.pe5?.toFixed(1), move: r.peMove?.toFixed(1) })));
  }
}
