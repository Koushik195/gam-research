// Central Mine Planning & Design Institute (CMPDI) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27).
// BASIS: STANDALONE (CMPDI has no subsidiaries; Screener's consolidated page stopped at Mar-2025 and is kept in
// research/screener-consolidated.json). CMPDI.patch.js re-aligns Tax % and replaces Dividend Payout %.
// ===================== PEER SET (read before changing) =====================================================================
// BASE = government-owned engineering consultants and project companies: ENGINERSIN, RITES, IRCON, RVNL, NBCC. The batch guidance
// names Engineers India and RITES; two names are fewer than three, so under the thin-peer rule the set is widened to the group
// NBCC.ctx.js and RITES.ctx.js already use as "government-owned consultants" (there without the report's own name). CMPDI
// itself is excluded (a stock is not its own sector). No listed Indian mining consultant exists.
// Sensitivities: Engineers India + RITES only (the two consultants), and the mining set (COALINDIA, NMDC, GMDCLTD): Coal India is
// the parent and main client, but miners are valued on the commodity cycle.
// WINDOW (recently-listed rule, PLAYBOOK 7c; TATACAP / LGEINDIA precedent): listed 30-Mar-2026 at Rs160 against a Rs172 issue
// price, so there was no IPO premium to skip; the two listing-month sessions (30-31 Mar) are left out as TATACAP left out its
// listing month, and the window is 1-Apr-2026 to 30-Sep-2026, six months of daily closes (125). Every date in it has FY28E as
// its forward year (our estimate), so no trough test applies (FY28E is far above half of FY25-27). Twelve months do not exist.
// The peers' move is measured over the SAME window (their 30-Sep P/E vs their own median since 1-Apr-2026). Since-listing and
// since-1-May windows and the five-year move are sensitivity rows. Bull = own median, no move; bear = own 25th percentile x
// the move (LGEINDIA precedent).
// ===========================================================================================================================
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CMPDI', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CMPDI.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'CMPDI', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2026-03-30', WIN = '2026-04-01', W5 = '2026-05-01', FIVE = '2021-09-30', ISSUE = 172;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const half = x => Math.round(x * 2) / 2; // PLAYBOOK 7c: nearest half-turn
const medOf = arr => { const s = [...arr].filter(x => x != null).sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const sd = d => { const [y, m, dd] = d.split('-'); return `${dd ? +dd + '-' : ''}${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, yr = fy => SA.find(a => a.fy === fy), qq = k => SQ.find(x => x.q === k);
const FY26 = C.fy26, Q1 = C.q1fy27, BAL = FY26.balance;
const b = A.labels.length - 1;
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = half FY28E + half FY29E
if (A.labels[b] !== 'FY26' || Math.abs(shares - C.profile.shares) > 0.1) throw new Error(`CMPDI: last year ${A.labels[b]}, shares ${shares}`);

// 1) Service-line build must sum to model revenue; segment profit + depreciation must give the model EBITDA margin
const BL = AS.businessLines, SB = AS.segmentBuild, YRS = ['FY27E', 'FY28E', 'FY29E'], LINES = BL._lines, LAB = BL._labels;
const blSum = y => LINES.reduce((s, k) => s + BL[y][k], 0);
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`CMPDI businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 1 || Math.abs(blSum('FY25') - A.sales[b - 1]) > 1) throw new Error('CMPDI FY25/FY26 lines');
const segProfit = (y, k) => BL[y][k] * SB.margins[y][k] / 100;
const segEbit = y => LINES.reduce((s, k) => s + segProfit(y, k), 0);
const segEbitda = YRS.map((y, i) => segEbit(y) + F.dep[i]);
YRS.forEach((y, i) => { if (Math.abs(segEbitda[i] / F.sales[i] * 100 - F.ebitdaMargin[i]) > 0.15) throw new Error(`CMPDI margin build ${y}: ${(segEbitda[i] / F.sales[i] * 100).toFixed(2)} vs ${F.ebitdaMargin[i]}`); });
const segM = (fy, k, x) => { const a = yr(fy); return a[k + (x ? 'ProfitX' : 'Profit')] / a[k] * 100; };

// 2) Treasury and other income: opening treasury = cash and deposits less government funds held less leases
const TRE0 = (A.cash[b] || 0) + (A.investments[b] || 0) + AS.otherTreasury.base - (A.borrowings[b] || 0);
const treStart = [TRE0, F.treasury[0], F.treasury[1]];
const oiTreasury = YRS.map((_, i) => F.otherIncome[i] - AS.otherIncome[i]);
YRS.forEach((y, i) => { const built = AS.treasuryYield[i] / 100 * Math.max(treStart[i], 0); if (Math.abs(built - oiTreasury[i]) > 1) throw new Error(`CMPDI other income ${y}: ${built} vs ${oiTreasury[i]}`); });
const ttm = k => M.quarterly[k].slice(-4).reduce((s, x) => s + x, 0);
const oneOffAT = FY26.oneOff.payRevisionArrears * (1 - AS.taxRate[0] / 100), epsX26 = (A.pat[b] + oneOffAT) / shares; // FY26 EPS before the arrears

// 3) Own one-year-forward P/E on every daily close (forwardSeries keeps every 5th point: too few for six months)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsBy = {}; A.labels.forEach((l, i) => { if (A.eps[i]) epsBy[2000 + +l.slice(2)] = A.eps[i]; }); F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const px = S.charts.price.Price.filter(([d]) => d >= LISTED && d <= ASOF);
if (px.at(-1)[0] !== ASOF || Math.abs(px.at(-1)[1] - price) > 0.01) throw new Error(`CMPDI price series end ${px.at(-1)} vs ${price}`);
const fwdPe = px.map(([d, p]) => [d, Math.round(p / epsBy[fyOf(d)] * 10) / 10]);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: medOf(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const PEW = stat(fwdPe, WIN), PEL = stat(fwdPe, LISTED), PE5 = stat(fwdPe, W5), PEJ = stat(fwdPe, '2026-07-01');
const FM = forwardMedian('CMPDI', M, { from: WIN }); // house function (every 5th point), shown as a check
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), fwd27 = price / F.eps[0], trailEps = ttm('eps'), trailPe = price / trailEps;
const avgPx = (from, to) => { const v = px.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]); return v.reduce((s, x) => s + x, 0) / v.length; };
const hiPx = px.reduce((m, x) => (x[1] > m[1] ? x : m)), loPx = px.filter(x => x[0] >= WIN).reduce((m, x) => (x[1] < m[1] ? x : m));
const monthly = ['04', '05', '06', '07', '08', '09'].map(m => { const s = stat(fwdPe, `2026-${m}-01`, `2026-${m}-31`); return [m, s.med, Math.round(avgPx(`2026-${m}-01`, `2026-${m}-31`))]; });

module.exports = { fs, path, ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, WIN, W5, FIVE, ISSUE, n0, n1, n2, pc, pc1, rup, half, medOf, qmed, pct, sd, SA, SQ, yr, qq, FY26, Q1, BAL, b, price, shares, mcap, sep,
  BL, SB, YRS, LINES, LAB, blSum, segProfit, segEbit, segEbitda, segM, TRE0, treStart, oiTreasury, ttm, oneOffAT, epsX26, fyOf, epsBy, px, fwdPe, stat, PEW, PEL, PE5, PEJ, FM,
  fwdNow, sepNow, fwd27, trailEps, trailPe, avgPx, hiPx, loPx, monthly, peersAsOf };
Object.assign(module.exports, require('./CMPDI.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('TRE0', n0(TRE0), 'oi', oiTreasury.map(n1), 'epsX26', n2(epsX26), 'segEbitda', segEbitda.map(n0));
  console.log('PEW', PEW, 'PEL', PEL.med, 'PE5', PE5.med, 'PEJ', PEJ.med, 'FM', FM.median, 'now', n1(fwdNow), n1(sepNow), 'trail', n1(trailPe), 'hi', hiPx, 'lo', loPx, 'monthly', JSON.stringify(monthly));
  console.log('drW', JSON.stringify(X.drW), 'sectorW', X.sectorW, 'ev', X.sectorEvW, 'subsets', JSON.stringify(X.subsets));
  console.log('MULT', X.MULT, 'evMULT', X.evMULT, 'EVW', JSON.stringify(X.EVW), 'ALT', JSON.stringify(X.ALT), 'altTp', JSON.stringify(X.altTp));
  console.log('tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'bull', SC.bull.tp, 'bear', SC.bear.tp, 'medTp', X.medTp, X.medTpAll, 'methods', JSON.stringify(V.blend.methods.map(m => [m.key, m.multiple, Math.round(m.value)])));
}
