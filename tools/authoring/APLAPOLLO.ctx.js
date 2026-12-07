// APL Apollo Tubes initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// ===================== PEER SET: the steel-pipes set written at the top of WELCORP.ctx.js (published 07-Dec) ===============
// Set: MAHSEAMLES, RATNAMANI, APLAPOLLO, MANINDS, SURYAROSNI, HITECH, WELCORP, JINDALSAW.
// Excluded here: APLAPOLLO (the company itself); JINDALSAW (trough-distorted: trailing EPS to Jun-2026 below half its FY24-25
//   peak, so its P/E vs median is falling profit, not a re-rating; WELCORP.ctx.js).
// WELCORP: kept in the base, as WELCORP.ctx.js prescribes for a report on one of the other six ("WELCORP's own +78%
//   re-rating is a genuine re-rating, not distortion"). Evidence: its EPS before one-offs rose (FY26 Rs61) and the US order
//   book doubled; its trailing P/E even understates the re-rating because trailing EPS includes the Rs548 cr EPIC gain.
//   The set without WELCORP is a sensitivity row (with/without shown), as are the closest sub-set (steel tubes: HITECH,
//   SURYAROSNI), line pipe (MANINDS, WELCORP), seamless/stainless (MAHSEAMLES, RATNAMANI) and all seven incl. JINDALSAW.
// Base sector move = median over the six of trailing P/E at the 30-Sep-2026 close vs five-year medians (sector-factor.js).
// =========================================================================================================================
// OWN MULTIPLE: house forwardMedian since Apr-2021 (every 5th weekly close) on reported EPS. Trough rule: no year left out
// (EPS 24.7 / 23.1 / 26.4 / 27.3 / 43.3 FY22-26; none below half the prior three-year peak). One-offs: exceptional items are
// small (+Rs26 cr FY25, -Rs5 cr FY26 after tax, under 4% of profit), so reported EPS is used. Regime-break check (1-Dec):
// none. The forward P/E ran 28-49x in FY22-24, spiked to 42-63x on FY24 dates (Apr-2023 to Mar-2024, priced on FY25 EPS that stalled at Rs27), and is
// back at 31-47x since; that is EPS catching up, not a lasting re-rating or de-rating. Last-12-month window shown anyway.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'APLAPOLLO', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'APLAPOLLO.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'APLAPOLLO', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', L12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].filter(v => v != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q);
const b = A.labels.length - 1; // FY26
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26;

// 1) Model checks: the volume build sums to model volume; EBITDA per tonne in the model = our EBITDA/t; other income built
const VB = AS.volumeBuild.lines;
F.years.forEach((y, i) => {
  const s = VB.reduce((t, l) => t + l.values[i], 0);
  if (Math.abs(s * 1000 / F.volume[i] - 1) > 0.001) throw new Error(`APLAPOLLO volume build ${y}: ${s} kt vs model ${F.volume[i]}`);
  const et = F.ebitda[i] * 1e7 / F.volume[i];
  if (Math.abs(et - AS.ebitdaPerT[i]) > 15) throw new Error(`APLAPOLLO EBITDA/t ${y}: model ${Math.round(et)} vs ${AS.ebitdaPerT[i]}; set ebitdaMargin = ebitdaPerT / revPerUnit`);
});
if (Math.abs(VB.reduce((t, l) => t + l.fy26, 0) - 3491) > 1) throw new Error('APLAPOLLO FY26 volume build');
const ebitdaT = F.ebitda.map((e, i) => e * 1e7 / F.volume[i]);
const treas0 = (A.cash[b] || 0) + (A.investments[b] || 0) + AS.otherTreasury.base - (A.borrowings[b] || 0);
F.years.forEach((y, i) => { const built = AS.treasuryYield[i] / 100 * Math.max(i ? F.treasury[i - 1] : treas0, 0) + AS.otherIncome[i]; if (Math.abs(built - F.otherIncome[i]) > 0.6) throw new Error(`APLAPOLLO other income ${y}`); });
const ttmOI = M.quarterly.otherIncome.slice(-4).reduce((s, x) => s + x, 0);

// 2) Own one-year-forward P/E since Apr-2021: house forwardMedian (every 5th weekly close), plus every weekly close
const FM = forwardMedian('APLAPOLLO', M);
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsR = {};
const pl = S.tables['profit-loss'];
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsR[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsR[2000 + +y.slice(2, 4)] = F.eps[i]; });
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF);
const fwd = FM.series.map(([d, v]) => [d, v]);
const fwdW = weekly.filter(([d]) => d >= FROM).map(([d, p]) => [d, Math.round(p / epsR[fyOf(d)] * 10) / 10]);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, FROM), OWNW = stat(fwdW, FROM), OWN12 = stat(fwdW, L12), OWNX24 = stat(fwd.filter(([d]) => fyOf(d) !== 2025 /* FY24 dates */), FROM);
if (Math.abs(OWN.med - FM.median) > 0.05) throw new Error(`APLAPOLLO own median ${OWN.med} vs house ${FM.median}`);
const byFY = fy => stat(fwdW, `${fy - 1}-04-01`, `${fy}-03-31`); // dates in fiscal year FY{fy} (priced on FY{fy+1} EPS)
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), fwd27 = price / F.eps[0];
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0);

// 3) Sector move: peers' trailing P/E (and EV/EBITDA) at the 30-Sep close vs their own five-year medians
const SET = D.peers.set, USED = D.peers.used, EXCL = Object.keys(D.peers.excluded);
const PEERS = peersAsOf(['APLAPOLLO', ...SET], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || []);
const medFrom = (sym, from, ch = 'pe', k = 'Price to Earning') => qmed(ser(sym, ch, k).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const mvF = (from, ev) => Object.fromEntries(['APLAPOLLO', ...SET].map(s => { const cur = ev ? P[s]?.evEbitda : P[s]?.pe, m = ev ? medFrom(s, from, 'evEbitda', 'EV Multiple') : medFrom(s, from); return [s, cur && m ? (cur / m - 1) * 100 : null]; }));
const dr5 = mvF(FIVE), dr12 = mvF(L12), ev5 = mvF(FIVE, true);
const med5 = Object.fromEntries(['APLAPOLLO', ...SET].map(s => [s, medFrom(s, FIVE)]));
const sector = qmed(USED.map(s => dr5[s])), evSector = qmed(USED.map(s => ev5[s]));
const subsets = {
  noWelcorp: qmed(USED.filter(s => s !== 'WELCORP').map(s => dr5[s])), tubes: qmed(['HITECH', 'SURYAROSNI'].map(s => dr5[s])),
  linePipe: qmed(['MANINDS', 'WELCORP'].map(s => dr5[s])), seamless: qmed(['MAHSEAMLES', 'RATNAMANI'].map(s => dr5[s])),
  all7: qmed(SET.map(s => dr5[s])), used12: qmed(USED.map(s => dr12[s])),
};
const k = 1 + sector / 100;
const shortName = s => ({ APLAPOLLO: 'APL Apollo Tubes', WELCORP: 'Welspun Corp', JINDALSAW: 'Jindal Saw', MAHSEAMLES: 'Maharashtra Seamless', RATNAMANI: 'Ratnamani Metals', MANINDS: 'Man Industries', SURYAROSNI: 'Surya Roshni', HITECH: 'Hi-Tech Pipes' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, L12, n0, n1, n2, pc, pc1, half, medOf, qmed, SA, SQ, QL, b, price, shares, mcap, sep, Q1, FY26,
  VB, ebitdaT, treas0, ttmOI, FM, fyOf, epsR, weekly, fwd, fwdW, stat, OWN, OWNW, OWN12, OWNX24, byFY, fwdNow, sepNow, fwd27, trailEps,
  SET, USED, EXCL, PEERS, P, dr5, dr12, ev5, med5, sector, evSector, subsets, k, shortName };
Object.assign(module.exports, require('./APLAPOLLO.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('ebitda/t', ebitdaT.map(Math.round), 'OI', F.otherIncome.map(Math.round), 'ttmOI', ttmOI, 'eps', F.eps.map(n2), 'sepEps', n2(sep(F.eps)));
  console.log('OWN', OWN, 'weekly', OWNW.med, '12m', OWN12.med, 'exFY24dates', OWNX24.med, 'house', FM.median, FM.troughYears, 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(price / trailEps));
  console.log('byFY', [2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000}:${byFY(y).med}(${byFY(y).min}-${byFY(y).max})`).join(' '));
  console.log('dr5', Object.entries(dr5).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '), '| sector', sector.toFixed(2), 'ev', evSector.toFixed(2), JSON.stringify(Object.fromEntries(Object.entries(subsets).map(([a, v]) => [a, v == null ? null : +v.toFixed(1)]))));
  console.log('MULT', X.MULT, 'ALT', X.ALT, 'EV', X.EVS.med, X.EVS.p25, X.evMULT, 'epsSep', X.epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp);
}
