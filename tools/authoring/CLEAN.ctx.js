// Clean Science initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// Peer set (brief, "Specialty chemicals (B50)"): base = the usable names among SRF, NAVINFLUOR, PIIND, AARTIIND, DEEPAKNTR, ATUL,
//     VINATIORGA, FLUOROCHEM (CLEAN excluded as itself). Excluded as trough-distorted: AARTIIND (FY23 EPS Rs15.0 < half FY22's Rs32.7;
//     its median P/E formed on collapsed earnings) and FLUOROCHEM (FY24 EPS Rs39.6 < half FY23's Rs121; negative P/E weeks in the
//     window). Base set = SRF, NAVINFLUOR, PIIND, DEEPAKNTR, ATUL, VINATIORGA (six names). No closer broker sub-set has three usable
//     names (Vinati is the only listed MEHQ/anisole/BHA rival), so Vinati alone and all eight are sensitivity rows.
// Own multiple (PLAYBOOK §4, §7c recently-listed rule): listed 19-Jul-2021 at a ~98% premium to the Rs900 IPO price and ran to 75-139x
//     trailing by Jan-2022. We skip the six post-listing months (EMCURE precedent) and start the own window on 1-Jan-2022: house
//     forwardMedian (every 5th weekly close, reported EPS, trough rule: no trough years). The window is 4.75 years, so it pairs with
//     the peers' P/E move against their medians over the SAME window (from 1-Jan-2022). The full five-year rule (from listing, peers
//     from 30-Sep-2021) is shown as a sensitivity: it gives almost the same multiple.
// Regime break (GAM Research decision 1-Dec-2026): forward P/E yearly medians 57-75x in FY22-FY25, 44x in FY26, ~28x in FY27 so far,
//     after Chinese HQ-route MEHQ pricing, new Indian rivals, the lost 4-MAP account and the promoters' Sep-2025 block sale. We publish
//     on the rule and show the post-break window (from BREAK, with the peers' move over the same window) as a sensitivity row, flagged.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CLEAN', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CLEAN.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'CLEAN', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LIST = '2021-07-19', FROM = '2022-01-01', FROM5 = '2021-09-30', BREAK = D.peers.breakDate;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q);
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26, G = C.guidance;

// 1) Segment build check (legacy + CFCL = consolidated) and other-income build
const SEG = F.seg, segM = k => SEG[k].adjEbitda.map((e, i) => e / SEG[k].revenue[i] * 100);
const treas0 = (A.cash[b] || 0) + (A.investments[b] || 0) - (A.borrowings[b] || 0);
F.years.forEach((y, i) => {
  const rev = SEG.leg.revenue[i] + SEG.cfcl.revenue[i], e = SEG.leg.adjEbitda[i] + SEG.cfcl.adjEbitda[i];
  if (Math.abs(rev - F.sales[i]) > 1 || Math.abs(e - F.ebitda[i]) > 1) throw new Error(`CLEAN segment build ${y}`);
  const built = AS.treasuryYield[i] / 100 * Math.max(i ? F.treasury[i - 1] : treas0, 0) + AS.otherIncome[i];
  if (Math.abs(built - F.otherIncome[i]) > 0.6) throw new Error(`CLEAN other-income build ${y}: ${built} vs ${F.otherIncome[i]}`);
});
const qOI = M.quarterly.otherIncome.slice(-4), ttmOI = qOI.reduce((s, x) => s + x, 0);

// 2) Own one-year-forward P/E: house forwardMedian from 1-Jan-2022 (IPO months skipped) and from listing (five-year sensitivity)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const pl = S.tables['profit-loss'], epsRep = {};
pl.periods.forEach((p, i) => { if (/Mar/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const pxAll = S.charts.price.Price.filter(([d]) => d <= ASOF);
const fwdW = pxAll.map(([d, p]) => [d, Math.round(p / epsRep[fyOf(d)] * 10) / 10]); // every weekly close, from listing
const vals = s => s.map(x => x[1]);
const FM = forwardMedian('CLEAN', M, { from: FROM }), FML = forwardMedian('CLEAN', M); // house function (from Apr-2021 = listing)
const PE = { med: FM.median, p25: pct(vals(FM.series), 0.25), p75: pct(vals(FM.series), 0.75), min: Math.min(...vals(FM.series)), max: Math.max(...vals(FM.series)), n: FM.series.length, medWeekly: medOf(vals(fwdW.filter(x => x[0] >= FROM))) };
const byYear = Object.entries(fwdW.reduce((o, [d, v]) => { const k = `FY${String(fyOf(d) - 2001).padStart(2, '0')}`; (o[k] = o[k] || []).push(v); return o; }, {})).map(([k, v]) => [k, medOf(v), v.length]);
const ipoMed = medOf(vals(fwdW.filter(x => x[0] < FROM)));
const PEB = medOf(vals(fwdW.filter(x => x[0] >= BREAK))); // post-break window (weekly)
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), fwd27 = price / F.eps[0];
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

module.exports = { fs, path, peersAsOf, buyAt, sellAt, ratingFor, ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, LIST, FROM, FROM5, BREAK,
  n0, n1, n2, pc, pc1, half, medOf, pct, SA, SQ, QL, b, price, shares, mcap, sep, Q1, FY26, G, SEG, segM, treas0, qOI, ttmOI,
  fyOf, epsRep, fwdW, FM, FML, PE, byYear, ipoMed, PEB, fwdNow, sepNow, fwd27, trailEps, trailPe };
Object.assign(module.exports, require('./CLEAN.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('seg margins', ['leg', 'cfcl'].map(s => segM(s).map(n1).join('/')).join(' | '), 'treas0', treas0, 'ttmOI', ttmOI);
  console.log('PE', PE, 'FML', FML.median, FM.troughYears, 'ipoMed', ipoMed, 'PEB', PEB, 'byYear', byYear.map(x => `${x[0]} ${n1(x[1])}`).join(', '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), n1(trailPe));
  console.log('move own-window', Object.entries(X.drO).map(([s, v]) => `${s} ${v?.toFixed(1)}`).join(', '), '| base', X.sectorO.toFixed(2), 'five-year', X.sector5.toFixed(2), 'all8', X.sectorOAll.toFixed(2), 'break', X.sectorB.toFixed(2));
  console.log('MULT', X.MULT, 'ALT', X.ALT, 'ev', n1(X.evMed), n1(X.kev), X.evMULT, 'epsSep', X.epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp, 'buy<', X.buyBelow, 'sell>', X.sellAbove);
}
