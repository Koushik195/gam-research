// Alok Industries initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
//
// TEXTILE PEER SET (set by this report, the first textile report in the library; 16-Dec-2026):
//   Base set: KPRMILL, WELSPUNLIV, VTL, TRIDENT, ARVIND, FILATEX (one set for EV/Sales, EV/EBITDA and P/E).
//   Excluded as distorted (pharma rule, PLAYBOOK §7c: loss years inside the window): RSWM (losses FY24, FY25),
//     INDORAMA (losses FY23, FY24). PAGEIND: innerwear brand in the retail set (MANYAVAR.ctx.js); sensitivity only.
//   Alok itself is outside the set (losses every year), so it takes the median of all six.
//
// METHOD CHANGED 22-Dec-2026 (GAM Research decision): the target is now the peers' EV/EBITDA (PEERMULT below) on
// Sep-28E EBITDA less all claims, which is below zero, floored at a token ₹1 a share (ALOKINDS.val.js); bull = all
// promoter claims waived + best margin since the rescue, floored; bear = floor. The EV/Sales house rule described in
// the next paragraph is still computed here (MULT, RULE) and shown as a flagged sensitivity row (₹30, BUY by the rule).
// Method (as first built, 16-Dec). No broker covers Alok (searches recorded in deep.json), so there is no street method. P/E (losses) and P/B
// (negative net worth) cannot be used; EBITDA is too close to zero for EV/EBITDA (forward EV/EBITDA has been 60x to
// over 1,000x). We use EV/Sales on Sep-28E: the stock's own one-year-forward EV/Sales median since Apr-2021 × the
// textile set's EV/Sales move against five-year medians, less net debt at Sep-27E and the unpaid preference dividend.
// EV definition, the same for every date: price × 496.524 cr shares + ALL borrowings at book from the latest 31-March
//   consolidated balance sheet (bank loans, the ₹17,384 cr of assigned debt owed to JM Financial ARC and Reliance at
//   cost, Reliance's preference shares, other loans) + the cumulative preference dividend and interest owed to the two
//   controlling shareholders but unpaid (computed from the terms: 9% on ₹250 cr from 28-Feb-2020 and on ₹3,300 cr from
//   2-Jan-2024, plus the JM demand-loan interest; ties to ₹804.27 cr + ₹99.59 cr at Mar-2026) − cash.
//   Dated event between balance sheets: 2-Jan-2024, ₹3,300 cr of preference shares issued (borrowings +₹1,852 cr net).
//   Forward sales = the next full year's consolidated revenue (Screener; our FY27E/FY28E for recent dates).
// Regime break (flag): from March 2024 polyester revenue is a job-work fee, not gross sales, so forward sales fell
//   by a third with no change in the business. We publish on the rule (since Apr-2021) and show the window on the
//   new revenue basis (dates from 1-Apr-2023, whose forward year is FY25 or later) as a sensitivity row.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const TEXTILE_SET = { set: ['KPRMILL', 'WELSPUNLIV', 'VTL', 'TRIDENT', 'ARVIND', 'FILATEX'], excluded: { RSWM: 'Losses in FY24 and FY25', INDORAMA: 'Losses in FY23 and FY24' }, sensitivityOnly: { PAGEIND: 'Innerwear brand; retail set' } };
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ALOKINDS', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const raw = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ALOKINDS.json'), 'utf8'));
const S = raw('ALOKINDS');
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', BREAK = '2023-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rs = v => (v < 0 ? '−₹' : '₹') + n2(Math.abs(v));
const r1 = x => Math.round(x * 10) / 10; // EV/Sales rounded to 0.1x (a sales multiple; as P/B in §7c)
const half = x => Math.round(x * 2) / 2;
const medI = a => { const s = [...a].sort((x, y) => x - y); const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const price = M.price.last, shares = F.shares, SH_OUT = C.shares.outstanding, mcap = price * SH_OUT;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const QS = SG.quarterly, Q1 = QS[QS.length - 1], Q1Y = QS[QS.length - 5];

// 1) Division build vs the model
const DB = AS.divisionBuild.rows, bld = F.years.map((y, i) => {
  const rows = DB.map(r => ({ key: r.key, v: r.levels ? r.levels[i] : r.growth.slice(0, i + 1).reduce((s, g) => s * (1 + g / 100), r.fy26) }));
  return { y, rows, rev: rows.reduce((s, r) => s + r.v, 0), mRev: F.sales[i] };
});
bld.forEach(r => { if (Math.abs(r.mRev / r.rev - 1) > 0.005) throw new Error(`ALOKINDS build check failed ${r.y}: model revenue ${n0(r.mRev)} vs build ${n0(r.rev)}`); });

// 2) Own one-year-forward EV/Sales since Apr-2021 on every weekly close
const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], cashS = S.schedules['balance-sheet']['Other Assets']['Cash Equivalents'];
const salesBy = {}, bsBy = {};
pl.periods.forEach((p, i) => { const m = p.match(/^Mar (\d{4})/); if (m) salesBy[+m[1]] = pl.rows.Sales[i]; });
F.years.forEach((y, i) => { salesBy[2000 + +y.slice(2, 4)] = F.sales[i]; });
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) bsBy[+p.slice(-4)] = { debt: bs.rows.Borrowings[i], cash: cashS[p] }; });
const yrs = (a, b) => (new Date(b) - new Date(a)) / 864e5 / 365.25;
const D0 = C.debt;
const accrued = d => 22.5 * Math.max(0, yrs('2020-02-28', d)) + 297 * Math.max(0, yrs('2024-01-02', d)) + Math.max(0, D0.interestAccruedDue + 12.58 * yrs('2026-03-31', d)); // unpaid preference dividend + JM loan interest
const accChk = accrued('2026-03-31') - D0.interestAccruedDue;
if (Math.abs(accChk / D0.prefDividendUnpaid - 1) > 0.01) throw new Error(`ALOKINDS: accrued preference dividend formula ${n1(accChk)} vs reported ${D0.prefDividendUnpaid}`);
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; }; // the next full fiscal year
const bsAt = d => bsBy[d.slice(5) >= '03-31' ? +d.slice(0, 4) : +d.slice(0, 4) - 1];
const evAt = (d, p) => { const q = bsAt(d); let debt = q.debt; if (d >= '2024-01-02' && d < '2024-03-31') debt += bsBy[2024].debt - bsBy[2023].debt; const acc = accrued(d); return { debt, cash: q.cash, acc, ev: p * SH_OUT + debt + acc - q.cash }; };
const weekly = S.charts.price.Price.filter(([d]) => d >= FROM && d <= ASOF);
if (weekly[weekly.length - 1][0] < ASOF) weekly.push([ASOF, price]);
const evRows = weekly.map(([d, p]) => { const e = evAt(d, p), fy = fyOf(d); return { d, fy, p, ...e, sales: salesBy[fy], m: e.ev / salesBy[fy], debtShare: 1 - p * SH_OUT / e.ev }; });
const evVals = evRows.map(r => r.m);
const OWN = { med: pct(evVals, 0.5), p25: pct(evVals, 0.25), p75: pct(evVals, 0.75), n: evRows.length };
const evByFy = Object.fromEntries([...new Set(evRows.map(r => r.fy))].map(fy => [`FY${String(fy).slice(2)}`, { med: medI(evRows.filter(r => r.fy === fy).map(r => r.m)), sales: salesBy[fy], mcap: medI(evRows.filter(r => r.fy === fy).map(r => r.p * SH_OUT)) }]));
const evNow = evRows[evRows.length - 1];
const postVals = evRows.filter(r => r.d >= BREAK).map(r => r.m);
const OWN_POST = { from: BREAK, med: pct(postVals, 0.5), n: postVals.length };
const mcapMed = medI(evRows.map(r => r.p * SH_OUT));

// 3) Sector move: textile set's EV/Sales (also EV/EBITDA, P/E) at the 30-Sep-2026 close vs five-year medians
const SET = TEXTILE_SET.set, ALLP = [...SET, 'RSWM', 'INDORAMA', 'PAGEIND'];
const PEERS = peersAsOf(ALLP, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const num = s => Number(String(s).replace(/[^0-9.\-]/g, ''));
const lastLE = (ser, d) => { let v = null; for (const x of ser) { if (x[0] > d) break; if (x[1] != null) v = x[1]; } return v; };
const evsOf = sym => {
  const R = raw(sym), ev = R.charts.evEbitda['EV Multiple'], eb = R.charts.evEbitda.EBITDA, sl = R.charts.mcapSales.Sales, px = R.charts.price.Price;
  const ser = ev.filter(([d, v]) => d <= ASOF && v > 0).map(([d, v]) => [d, v * lastLE(eb, d) / lastLE(sl, d)]).filter(x => x[1] > 0);
  const wk = ser[ser.length - 1], sh = num(R.topRatios['Market Cap']) / num(R.topRatios['Current Price']);
  const now = wk[1] + ((closes[sym] ?? lastLE(px, ASOF)) - lastLE(px, wk[0])) * sh / lastLE(sl, ASOF);
  const med = from => medI(ser.filter(x => x[0] >= from).map(x => x[1]));
  return { now, med5: med('2021-09-30'), medPost: med(BREAK), mv: (now / med('2021-09-30') - 1) * 100, mvPost: (now / med(BREAK) - 1) * 100 };
};
const EVS = Object.fromEntries(ALLP.map(s => [s, evsOf(s)]));
const medFrom = (sym, ch, k, from) => { const v = (raw(sym).charts?.[ch]?.[k] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? medI(v) : null; };
const moveOf = (sym, metric) => { const [ch, k, cur] = metric === 'ev' ? ['evEbitda', 'EV Multiple', 'evEbitda'] : ['pe', 'Price to Earning', 'pe']; const m = medFrom(sym, ch, k, '2021-09-30'), c = P[sym]?.[cur]; return c && m ? (c / m - 1) * 100 : null; };
const evMove = Object.fromEntries(ALLP.map(s => [s, moveOf(s, 'ev')])), peMove = Object.fromEntries(ALLP.map(s => [s, moveOf(s, 'pe')]));
const sectorMv = medI(SET.map(s => EVS[s].mv)), k = 1 + sectorMv / 100;
const SENSMV = { evEbitda: medI(SET.map(s => evMove[s])), pe: medI(SET.map(s => peMove[s])), all8: medI([...SET, 'RSWM', 'INDORAMA'].map(s => EVS[s].mv)), withPage: medI([...SET, 'PAGEIND'].map(s => EVS[s].mv)), post: medI(SET.map(s => EVS[s].mvPost)) };
const shortName = s => ({ KPRMILL: 'KPR Mill', WELSPUNLIV: 'Welspun Living', VTL: 'Vardhman Textiles', TRIDENT: 'Trident', ARVIND: 'Arvind', FILATEX: 'Filatex India', RSWM: 'RSWM', INDORAMA: 'Indo Rama Synthetics', PAGEIND: 'Page Industries', ALOKINDS: 'Alok Industries' }[s] || s);
const peerEvEb = medI(SET.map(s => P[s].evEbitda)), peerEvS = medI(SET.map(s => EVS[s].now));

// 4) Multiples: EV/Sales to 0.1x; the peers' EV/EBITDA cross-check to the nearest half-turn
const MULT = { base: r1(OWN.med * k), bull: Math.max(r1(OWN.med * k), r1(OWN.med)), bear: r1(OWN.p25 * k) };
const POSTMULT = r1(OWN_POST.med * (1 + SENSMV.post / 100));
const PEERMULT = half(peerEvEb);

// Valuation outputs
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
const salesSep = sep(F.sales), ebSep = sep(F.ebitda);
const rating = ratingFor(V.upside), buyBelow = buyAt(V.tp), sellAbove = sellAt(V.tp);
const ndPart = SP.find(p => p.name.startsWith('Less: net debt')), adjPart = SP.find(p => p.name.startsWith('Less: preference'));
const claims = ndPart && adjPart ? -(ndPart.value + adjPart.value) : null; // everything ranking ahead of equity at Sep-27E
const perShareAt = (m, sales = salesSep) => (sales * m - claims) / shares;
const THIRD = D0.bankTermLoans + D0.workingCapital + D0.triumphantLoan + D0.triumphantDebentures + D0.triumphantCurrent; // lenders outside the two controlling shareholders, Mar-2026
const PROMO = D0.assignedTotal + D0.jmDemandLoan + D0.ocps + D0.ncrps + D0.prefDividendUnpaid + D0.interestAccruedDue; // owed to Reliance and JM Financial ARC, Mar-2026
const need = { evAtPrice: mcap + claims, evSales: (mcap + claims) / salesSep, evEbitda: (mcap + claims) / ebSep, ebitdaAllClaims: (mcap + claims) / PEERMULT, ebitdaNoPromo: (mcap + claims - PROMO) / PEERMULT, fundEv: ebSep * PEERMULT };
// 22-Dec-2026 decision: peers' EV/EBITDA primary, floored (ALOKINDS.val.js). PRE = pre-floor values per share by case.
const PRE = AS.valuation._preFloor || {}, FLOOR = PRE.floor ?? 1;
const RULE = { mult: MULT.base, value: perShareAt(MULT.base), tp: Math.round(perShareAt(MULT.base) * 2) / 2 };
RULE.upside = (RULE.tp / price - 1) * 100; RULE.rating = ratingFor(RULE.upside);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, BREAK, n0, n1, n2, pc, pc1, rs, r1, half, medI, pct, price, shares, SH_OUT, mcap, sep, QS, Q1, Q1Y,
  DB, bld, salesBy, bsBy, accrued, evRows, OWN, OWN_POST, evByFy, evNow, mcapMed, SET, PEERS, P, EVS, evMove, peMove, sectorMv, k, SENSMV, shortName, peerEvEb, peerEvS,
  MULT, POSTMULT, PEERMULT, BM, mv, SP, salesSep, ebSep, rating, buyBelow, sellAbove, claims, perShareAt, THIRD, PROMO, need, D0, TEXTILE_SET, PRE, FLOOR, RULE };
