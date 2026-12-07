// Ambuja Cements initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
// Method matches the house cement method set at the top of ULTRACEMCO.ctx.js: EV/EBITDA on Sep-28E (consolidated EBITDA,
// Screener basis) × one derived multiple, less net debt at Sep-27E and minorities at book.
// Multiple: own ONE-YEAR-FORWARD EV/EBITDA since Apr-2021 on every weekly close plus the 30-Sep-2026 close. EV = price ×
//   shares on that date + outstanding promoter warrants at intrinsic value (price − the ₹314.15 still to be paid, Oct-2022 to
//   Apr-2024) + borrowings incl. leases − cash (the company's figure incl. bank deposits from Mar-2023; Screener cash for the
//   Dec-2020/Dec-2021 balance sheets) − investments + minorities at book, at the latest published balance sheet. EBITDA = the
//   next full year's consolidated operating profit: CY2022 is the 15-month FY23 period × 12/15; FY25 is the company's
//   normalised ₹5,006 cr (ex a one-time ₹826 cr excise refund and ₹138 cr GST incentive; reported basis = sensitivity);
//   FY27E/FY28E our forecasts. Trough years (forward EBITDA below half the best of the previous three) left out: none.
// Regime break (GAM decision 1-Dec-2026): Adani took control on 15-Sep-2022 and Ambuja has since absorbed Sanghi, Penna and
//   Orient. Base = the rule as written (since Apr-2021); the post-break window (since 16-Sep-2022) × the peers' move over the
//   same window is a sensitivity row, and the report flags it.
// Sector move: the cement set of ULTRACEMCO.ctx.js, excluding Ambuja itself, ACC and Orient (its own subsidiaries being merged
//   into it, priced off Ambuja through the swap ratios) and India Cements; UltraTech is included (clean, five-year history).
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AMBUJACEM', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AMBUJACEM.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'AMBUJACEM', 'screener.json'), 'utf8'));
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', BREAK = '2022-09-16';
const SH_NOW = 248.4817186; // crore, after the Sanghi allotment (Apr-2026)
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, yr = fy => SA.find(a => a.fy === fy), A26 = yr('FY26'), QS = SG.quarterly, Q1 = QS[QS.length - 1];
const price = M.price.last, shares = F.shares, mcap = price * SH_NOW;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const ix = fy => F.years.indexOf(fy);

// 1) Cement build (volume × revenue per tonne; volume × EBITDA per tonne) vs the model
const CB = AS.cementBuild, bld = F.years.map((y, i) => ({ y, vol: CB.volume[i], nsr: CB.nsr[i], ept: CB.ebitdaPerTonne[i], rev: CB.volume[i] * CB.nsr[i] / 10, ebitda: CB.volume[i] * CB.ebitdaPerTonne[i] / 10, mRev: F.seg.cement.revenue[i], mE: F.seg.cement.adjEbitda[i] }));
bld.forEach(r => { if (Math.abs(r.mRev / r.rev - 1) > 0.005 || Math.abs(r.mE / r.ebitda - 1) > 0.005 || Math.abs(F.ebitda[ix(r.y)] / r.ebitda - 1) > 0.005) throw new Error(`AMBUJACEM build check failed ${r.y}: model rev ${n0(r.mRev)} vs ${n0(r.rev)}, EBITDA ${n0(r.mE)} vs ${n0(r.ebitda)}`); });
const EPT = Object.fromEntries(SA.map(a => [a.fy, a.ebitdaPerT]));

// 2) Own one-year-forward EV/EBITDA since Apr-2021 (every weekly close + the 30-Sep close)
const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], sbs = S.schedules['balance-sheet'];
const fyKey = p => { const [m, y] = p.split(' '); return m === 'Dec' ? +y + 1 : +y; }; // CY2021 → 2022 (the year ending in it)
const opBy = {}; pl.periods.forEach((p, i) => { if (p !== 'TTM') opBy[fyKey(p)] = pl.rows['Operating Profit'][i] * (/15m/.test(p) ? 12 / 15 : 1); });
F.years.forEach((y, i) => { opBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const NORM = { 2025: SG.annual.find(a => a.fy === 'FY25').normEbitda }; // ₹5,006 cr (company-normalised)
const ebOf = (fy, rep) => (!rep && NORM[fy]) || opBy[fy];
const BSL = [['2021-02-15', 'Dec 2020', null], ['2022-02-15', 'Dec 2021', null], ['2023-05-30', 'Mar 2023', 11530], ['2024-05-30', 'Mar 2024', 15999], ['2025-05-30', 'Mar 2025', 10125], ['2026-05-30', 'Mar 2026', 1770]]
  .map(([from, p, co]) => { const i = bs.periods.indexOf(p); return { from, p, debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: co ?? sbs['Other Assets']['Cash Equivalents'][p], nci: sbs['Other Liabilities']['Non controlling int'][p] || 0 }; });
const bsAt = d => [...BSL].reverse().find(b => d >= b.from);
const shAt = d => (d >= '2026-04-08' ? SH_NOW : d >= '2025-07-25' ? 247.1823478 : d >= '2024-04-17' ? 246.3123478 : d >= '2024-03-28' ? 219.7675987 : 198.5645229);
const warrAt = d => (d >= '2024-04-17' ? 0 : d >= '2024-03-28' ? 26.5447491 : d >= '2022-10-18' ? 47.7478249 : 0);
const cashAdj = d => { const b = bsAt(d); return (d >= '2022-10-18' && b.p === 'Dec 2021' ? 5000.03 : 0) + (d >= '2024-04-17' && b.p === 'Mar 2024' ? 8339.09 : 0); };
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const troughEb = fy => { const pk = Math.max(ebOf(fy - 1), ebOf(fy - 2), ebOf(fy - 3)); return !(ebOf(fy) > 0) || ebOf(fy) < 0.5 * pk; };
const weekly = S.charts.price.Price.filter(([d]) => d >= FROM && d < ASOF).concat([[ASOF, CL.AMBUJACEM]]);
const evRows = weekly.map(([d, p]) => { const q = bsAt(d), fy = fyOf(d), ev = p * shAt(d) + warrAt(d) * Math.max(p - 314.15, 0) + q.debt - q.cash - cashAdj(d) - q.inv + q.nci; return { d, fy, p, ev, m: ev / ebOf(fy), mRep: ev / ebOf(fy, true), t: troughEb(fy) }; });
const evKept = evRows.filter(r => !r.t), evVals = evKept.map(r => r.m);
const OWN = { med: pct(evVals, 0.5), p25: pct(evVals, 0.25), p75: pct(evVals, 0.75), n: evKept.length, rep: pct(evKept.map(r => r.mRep), 0.5) };
const OWN_POST = pct(evKept.filter(r => r.d >= BREAK).map(r => r.m), 0.5), OWN_PRE = pct(evKept.filter(r => r.d < BREAK).map(r => r.m), 0.5);
const evTroughFy = [...new Set(evRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const lab = fy => (fy === 2023 ? 'CY22 (15m FY23 annualised)' : `FY${String(fy).slice(2)}`);
const evByFy = Object.fromEntries([...new Set(evRows.map(r => r.fy))].map(fy => [lab(fy), { med: medOf(evRows.filter(r => r.fy === fy).map(r => r.m)), eb: ebOf(fy), n: evRows.filter(r => r.fy === fy).length, trough: troughEb(fy) }]));
const evNow = evRows[evRows.length - 1];
const q26 = bsAt(ASOF), netDebt26 = q26.debt - q26.cash - q26.inv;
const evCoreNow = mcap + netDebt26 + q26.nci;
const fwdEvNow = evCoreNow / F.ebitda[1], fwdEv27 = evCoreNow / F.ebitda[0], fwdEvSep = evCoreNow / sep(F.ebitda);

// 3) Sector move (EV/EBITDA and P/E) vs five-year medians at the 30-Sep-2026 close; same-window move for the post-break row
const SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = SET.filter(s => !EXCL.includes(s));
const PE_EXCL = Object.keys(D.peers.pe.excluded), USED_PE = USED.filter(s => !PE_EXCL.includes(s));
const PEERS = peersAsOf(SET, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
const medFrom = (sym, ch, k, from) => medOf(ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
const EVMED5 = Object.fromEntries(SET.map(s => [s, medFrom(s, 'evEbitda', 'EV Multiple', '2021-09-30')]));
const PEMED5 = Object.fromEntries(SET.map(s => [s, medFrom(s, 'pe', 'Price to Earning', '2021-09-30')]));
const EVMEDPOST = Object.fromEntries(SET.map(s => [s, medFrom(s, 'evEbitda', 'EV Multiple', BREAK)]));
const mvBy = (cur, base) => Object.fromEntries(SET.map(s => [s, P[s]?.[cur] && base[s] ? (P[s][cur] / base[s] - 1) * 100 : null]));
const evMove = mvBy('evEbitda', EVMED5), peMove = mvBy('pe', PEMED5), evMovePost = mvBy('evEbitda', EVMEDPOST);
const mvOf = (list, mv = evMove) => medOf(list.map(s => mv[s]).filter(v => v != null));
const sectorMv = mvOf(USED), k = 1 + sectorMv / 100;
const BIG = ['ULTRACEMCO', 'SHREECEM', 'DALBHARAT', 'JKCEMENT', 'RAMCOCEM'];
const SENSMV = { exUltra: mvOf(USED.filter(s => s !== 'ULTRACEMCO')), withSubs: mvOf([...USED, 'ACC', 'ORIENTCEM']), big: mvOf(BIG), pe: mvOf(USED_PE, peMove), peAll: mvOf(USED, peMove), post: mvOf(USED, evMovePost) };
const shortName = s => ({ ULTRACEMCO: 'UltraTech', AMBUJACEM: 'Ambuja', ACC: 'ACC', SHREECEM: 'Shree Cement', DALBHARAT: 'Dalmia Bharat', JKCEMENT: 'JK Cement', RAMCOCEM: 'Ramco', NUVOCO: 'Nuvoco', JKLAKSHMI: 'JK Lakshmi', BIRLACORPN: 'Birla Corp', HEIDELBERG: 'Heidelberg', STARCEMENT: 'Star Cement', ORIENTCEM: 'Orient Cement', INDIACEM: 'India Cements' }[s] || s);

// 4) Multiples (nearest half-turn)
const MULT = { base: half(OWN.med * k), bull: Math.max(half(OWN.med * k), half(OWN.med)), bear: half(OWN.p25 * k) };
const POSTMULT = half(OWN_POST * (1 + SENSMV.post / 100));
// P/E cross-check: EPS to owners before one-offs (MOFSL adjusted EPS, 28-Jul-2026: CY20 12.8, CY21 14.5, 15m FY23 14.2, FY24 13.9,
// FY25 8.2, FY26 7.9; FY23 annualised × 12/15), then our FY27E-FY28E EPS. Reported-EPS median = sensitivity.
const ADJ_EPS = { 2021: 12.8, 2022: 14.5, 2023: 14.2 * 12 / 15, 2024: 13.9, 2025: 8.2, 2026: 7.9 };
F.years.forEach((y, i) => { ADJ_EPS[2000 + +y.slice(2, 4)] = F.eps[i]; });
const repEps = {}; pl.periods.forEach((p, i) => { if (p !== 'TTM') repEps[fyKey(p)] = pl.rows['EPS in Rs'][i] * (/15m/.test(p) ? 12 / 15 : 1); });
F.years.forEach((y, i) => { repEps[2000 + +y.slice(2, 4)] = F.eps[i]; });
const troughEps = (E, fy) => { const pk = Math.max(E[fy - 1], E[fy - 2], E[fy - 3]); return !(E[fy] > 0) || E[fy] < 0.5 * pk; };
const peRows = weekly.map(([d, p]) => ({ d, fy: fyOf(d), m: p / ADJ_EPS[fyOf(d)], mRep: p / repEps[fyOf(d)], t: troughEps(ADJ_EPS, fyOf(d)) }));
const peKept = peRows.filter(r => !r.t), PEOWN = { med: pct(peKept.map(r => r.m), 0.5), p25: pct(peKept.map(r => r.m), 0.25), n: peKept.length, rep: pct(peRows.map(r => r.mRep), 0.5) };
const peTroughFy = [...new Set(peRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const kPe = 1 + SENSMV.pe / 100, PEMULT = { base: half(PEOWN.med * kPe), bull: Math.max(half(PEOWN.med * kPe), half(PEOWN.med)), bear: half(PEOWN.p25 * kPe) };
const FM = forwardMedian('AMBUJACEM', M); // house function on Screener's reported EPS: reference only

// 5) Minorities and the pending mergers (sensitivity)
const NCI = q26.nci, NCI_ACC = C.balanceSheet.nciAcc;
const MERGE = { accPublic: 18.78 * 0.4995, orientPublic: 20.547 - 14.9292730, accRatio: 3.28, orientRatio: 0.33 };
MERGE.newShares = MERGE.accPublic * MERGE.accRatio + MERGE.orientPublic * MERGE.orientRatio;
MERGE.mktNci = MERGE.accPublic * CL.ACC + MERGE.orientPublic * CL.ORIENTCEM;

// Valuation outputs, street
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
const ebSep = sep(F.ebitda), epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const ndPart = SP.find(p => /net debt/.test(p.name)), nd27 = ndPart ? -ndPart.metric : 0;
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp)), POSTQ1 = ST.filter(s => s.date >= '2026-07-28'), medPost = POSTQ1.length ? medOf(POSTQ1.map(s => s.tp)) : null;
const fwdPe = price / F.eps[1];
const perShare = cr => cr / shares;
const wcPart = () => (SP.find(p => /working-capital/.test(p.name)) || { value: 0 }).value;
const atMult = (m, eb = ebSep, nci = NCI, sh = shares) => Math.round((eb * m - nd27 - nci + wcPart()) / sh / 5) * 5;
const owcArtifact = F.owcChange.reduce((s, x) => s + x, 0); // working-capital "inflow" partly from minorities inside Screener's other liabilities
// Screener files minorities (₹12,499 cr) inside "other liabilities", so the engine's working capital (held at a % of revenue)
// is −22% of revenue instead of ~+8.5%, and every ₹100 cr of extra revenue releases ~₹31 cr of fake cash. Correction at
// Sep-27E = NCI ÷ FY26 revenue × ½ (ΔRevenue to Mar-27E + ΔRevenue to Mar-28E); same in all scenarios (revenue is).
const S26 = A.sales[A.sales.length - 1], NCI_PCT = NCI / S26;
const WC_FIX = Math.round(NCI_PCT * ((F.sales[0] - S26) + (F.sales[1] - S26)) / 2);
const owcPctTrue = (F.owcPct + NCI_PCT * 100);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, BREAK, SH_NOW, n0, n1, pc, pc1, half, medOf, pct, SA, yr, A26, QS, Q1, price, shares, mcap, sep, ix,
  CB, bld, EPT, evRows, evKept, OWN, OWN_POST, OWN_PRE, evTroughFy, evByFy, evNow, netDebt26, evCoreNow, fwdEvNow, fwdEv27, fwdEvSep, q26, CL,
  SET, EXCL, USED, USED_PE, PE_EXCL, BIG, PEERS, P, EVMED5, PEMED5, evMove, peMove, evMovePost, sectorMv, k, SENSMV, shortName, MULT, POSTMULT,
  ADJ_EPS, peRows, PEOWN, peTroughFy, kPe, PEMULT, FM, NCI, NCI_ACC, MERGE, BM, mv, SP, ebSep, epsSep, nd27, rating, buyBelow, sellAbove, ST, medTp, POSTQ1, medPost, fwdPe, perShare, atMult, owcArtifact, WC_FIX, NCI_PCT, owcPctTrue };
