// Shree Cement initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
// Method and peer set match ULTRACEMCO.ctx.js (the cement set and method are set there): EV/EBITDA on Sep-28E; own
// one-year-forward EV/EBITDA median since Apr-2021 (weekly closes + the 30-Sep-2026 close; trough years out under the §4
// rule on EBITDA) × the cement set's EV/EBITDA move vs five-year medians. Set for Shree: the ULTRACEMCO set with Shree
// itself removed and UltraTech added (UltraTech is a usable listed peer with five years of history; it is used the same
// way in every non-UltraTech cement report). Excluded: Ambuja, ACC, Orient (Adani restructuring), India Cements
// (UltraTech's subsidiary), JSW Cement (listed Aug-2025). Regime break (GAM decision 1-Dec-2026): Shree traded at 25-40x
// forward EBITDA in 2021-22 and ~13-20x since; the base follows the rule as written, the post-break window (since
// Apr-2022, paired with the peers' move over the same window) is a sensitivity row, flagged in the report.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SHREECEM', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SHREECEM.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'SHREECEM', 'screener.json'), 'utf8'));
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', BREAK = '2022-04-01';
const SH = 3.6080748; // 3,60,80,748 shares (AR FY26 note 21.1); unchanged since the 2019 QIP
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, yr = fy => SA.find(a => a.fy === fy), A26 = yr('FY26'), QS = SG.quarterly, Q1 = QS[QS.length - 1];
const price = M.price.last, shares = F.shares, mcap = price * SH;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const ix = fy => F.years.indexOf(fy);

// 1) Build (volume × cement revenue per tonne + power sales; volume × EBITDA per tonne) vs the model
const CB = AS.cementBuild, bld = F.years.map((y, i) => ({ y, vol: CB.volume[i], nsr: CB.nsr[i], power: CB.power[i], ept: CB.ebitdaPerTonne[i], rev: CB.volume[i] * CB.nsr[i] / 10 + CB.power[i], ebitda: CB.volume[i] * CB.ebitdaPerTonne[i] / 10, mRev: F.seg.cement.revenue[i], mE: F.seg.cement.adjEbitda[i] }));
bld.forEach(r => { if (Math.abs(r.mRev / r.rev - 1) > 0.005 || Math.abs(r.mE / r.ebitda - 1) > 0.005 || Math.abs(F.sales[ix(r.y)] / r.rev - 1) > 0.005 || Math.abs(F.ebitda[ix(r.y)] / r.ebitda - 1) > 0.005) throw new Error(`SHREECEM build check failed ${r.y}: model rev ${n0(r.mRev)} vs ${n0(r.rev)}, EBITDA ${n0(r.mE)} vs ${n0(r.ebitda)}`); });
const EPT = Object.fromEntries(SA.filter(a => a.ebitdaPerT).map(a => [a.fy, a.ebitdaPerT]));
const SAEPT = Object.fromEntries(SA.map(a => [a.fy, a.saEbitdaPerT]));

// 2) Own one-year-forward EV/EBITDA since Apr-2021 (every weekly close + the 30-Sep close), trough years left out
const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], sbs = S.schedules['balance-sheet'];
const cashS = sbs['Other Assets']['Cash Equivalents'], nciS = sbs['Other Liabilities']['Non controlling int'];
const opBy = {}, bsBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) opBy[+p.slice(-4)] = pl.rows['Operating Profit'][i]; });
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && p <= 'Mar 2026') bsBy[+p.slice(-4)] = { debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: cashS[p] || 0, nci: nciS[p] || 0 }; });
F.years.forEach((y, i) => { opBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const bsAt = d => bsBy[d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1];
const troughEb = fy => { const pk = Math.max(opBy[fy - 1], opBy[fy - 2], opBy[fy - 3]); return !(opBy[fy] > 0) || opBy[fy] < 0.5 * pk; };
const weekly = S.charts.price.Price.filter(([d]) => d >= FROM && d < ASOF).concat([[ASOF, CL.SHREECEM]]);
const evRows = weekly.map(([d, p]) => { const q = bsAt(d), fy = fyOf(d), ev = p * SH + q.debt - q.cash - q.inv + q.nci; return { d, fy, p, ev, m: ev / opBy[fy], t: troughEb(fy) }; });
const evKept = evRows.filter(r => !r.t), evVals = evKept.map(r => r.m);
const OWN = { med: pct(evVals, 0.5), p25: pct(evVals, 0.25), p75: pct(evVals, 0.75), n: evKept.length, all: pct(evRows.map(r => r.m), 0.5), max: Math.max(...evVals), min: Math.min(...evVals) };
const OWN_POST = pct(evKept.filter(r => r.d >= BREAK).map(r => r.m), 0.5); // regime-break sensitivity (since Apr-2022)
const OWN_PRE = pct(evKept.filter(r => r.d < BREAK).map(r => r.m), 0.5);
const OWN_12M = pct(evKept.filter(r => r.d >= '2025-10-01').map(r => r.m), 0.5);
const evTroughFy = [...new Set(evRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const evByFy = Object.fromEntries([...new Set(evRows.map(r => r.fy))].map(fy => [`FY${String(fy).slice(2)}`, { med: medOf(evRows.filter(r => r.fy === fy).map(r => r.m)), eb: opBy[fy], n: evRows.filter(r => r.fy === fy).length, trough: troughEb(fy) }]));
const evNow = evRows[evRows.length - 1];
const q26 = bsBy[2026], netCash26 = q26.cash + q26.inv - q26.debt;
const evCoreNow = mcap - netCash26 + q26.nci;
const fwdEvNow = evCoreNow / F.ebitda[1], fwdEv27 = evCoreNow / F.ebitda[0], fwdEvSep = evCoreNow / sep(F.ebitda);

// 3) Sector move (EV/EBITDA and P/E) vs five-year medians at the 30-Sep-2026 close; also over the post-break window
const SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = SET.filter(s => !EXCL.includes(s));
const PE_EXCL = Object.keys(D.peers.pe.excluded), USED_PE = USED.filter(s => !PE_EXCL.includes(s));
const ALL = ['SHREECEM', ...SET];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
const medW = (sym, ch, k, from) => medOf(ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
const EVMED5 = Object.fromEntries(ALL.map(s => [s, medW(s, 'evEbitda', 'EV Multiple', '2021-09-30')]));
const PEMED5 = Object.fromEntries(ALL.map(s => [s, medW(s, 'pe', 'Price to Earning', '2021-09-30')]));
const EVMEDB = Object.fromEntries(ALL.map(s => [s, medW(s, 'evEbitda', 'EV Multiple', BREAK)]));
const EVMED12 = Object.fromEntries(ALL.map(s => [s, medW(s, 'evEbitda', 'EV Multiple', '2025-10-01')]));
const mvf = MED => Object.fromEntries(ALL.map(s => [s, P[s]?.evEbitda && MED[s] ? (P[s].evEbitda / MED[s] - 1) * 100 : null]));
const evMove = mvf(EVMED5), evMoveB = mvf(EVMEDB), evMove12 = mvf(EVMED12);
const peMove = Object.fromEntries(ALL.map(s => [s, P[s]?.pe && PEMED5[s] ? (P[s].pe / PEMED5[s] - 1) * 100 : null]));
const mvOf = (list, mv = evMove) => medOf(list.map(s => mv[s]).filter(v => v != null));
const sectorMv = mvOf(USED), k = 1 + sectorMv / 100;
const BIG = ['ULTRACEMCO', 'DALBHARAT', 'JKCEMENT', 'RAMCOCEM'];
const SENSMV = { exUltra: mvOf(USED.filter(s => s !== 'ULTRACEMCO')), withAdani: mvOf([...USED, 'AMBUJACEM', 'ACC']), big: mvOf(BIG), pe: mvOf(USED_PE, peMove), peAll: mvOf(USED, peMove), post: mvOf(USED, evMoveB), m12: mvOf(USED, evMove12) };
const shortName = s => ({ SHREECEM: 'Shree Cement', ULTRACEMCO: 'UltraTech', AMBUJACEM: 'Ambuja', ACC: 'ACC', DALBHARAT: 'Dalmia Bharat', JKCEMENT: 'JK Cement', RAMCOCEM: 'Ramco', NUVOCO: 'Nuvoco', JKLAKSHMI: 'JK Lakshmi', BIRLACORPN: 'Birla Corp', HEIDELBERG: 'Heidelberg', STARCEMENT: 'Star Cement', ORIENTCEM: 'Orient Cement', INDIACEM: 'India Cements' }[s] || s);

// 4) Multiples (nearest half-turn); P/E cross-check on EPS to owners (every weekly close) with the P/E move
const MULT = { base: half(OWN.med * k), bull: Math.max(half(OWN.med * k), half(OWN.med)), bear: half(OWN.p25 * k) };
const MULT_POST = half(OWN_POST * (1 + SENSMV.post / 100)), MULT_12 = half(OWN_12M * (1 + SENSMV.m12 / 100));
const epsBy = {}; pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsBy[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const troughEps = fy => { const pk = Math.max(epsBy[fy - 1], epsBy[fy - 2], epsBy[fy - 3]); return !(epsBy[fy] > 0) || epsBy[fy] < 0.5 * pk; };
const peRows = weekly.map(([d, p]) => ({ d, fy: fyOf(d), m: p / epsBy[fyOf(d)], t: troughEps(fyOf(d)) }));
const peKept = peRows.filter(r => !r.t), PEOWN = { med: pct(peKept.map(r => r.m), 0.5), p25: pct(peKept.map(r => r.m), 0.25), n: peKept.length, all: pct(peRows.map(r => r.m), 0.5) };
const peTroughFy = [...new Set(peRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const kPe = 1 + SENSMV.pe / 100, PEMULT = { base: half(PEOWN.med * kPe), bull: Math.max(half(PEOWN.med * kPe), half(PEOWN.med)), bear: half(PEOWN.p25 * kPe) };
const FM = forwardMedian('SHREECEM', M); // house function on Screener's reported EPS: reference
const NCI = 47;

// Valuation outputs, street
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
const ebSep = sep(F.ebitda), epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const ncPart = SP.find(p => /net cash/.test(p.name)), nc27 = ncPart ? ncPart.metric : 0;
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp));
const fwdPe = price / F.eps[1];
const atMult = (m, eb = ebSep) => Math.round((eb * m + nc27 - NCI) / shares / 10) * 10;

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, BREAK, SH, n0, n1, pc, pc1, half, medOf, pct, SA, yr, A26, QS, Q1, price, shares, mcap, sep, ix,
  CB, bld, EPT, SAEPT, evRows, evKept, OWN, OWN_POST, OWN_PRE, OWN_12M, evTroughFy, evByFy, evNow, netCash26, evCoreNow, fwdEvNow, fwdEv27, fwdEvSep, q26, opBy,
  SET, EXCL, USED, USED_PE, PE_EXCL, BIG, PEERS, P, EVMED5, PEMED5, evMove, evMoveB, evMove12, peMove, sectorMv, k, SENSMV, shortName, MULT, MULT_POST, MULT_12,
  epsBy, peRows, PEOWN, peTroughFy, kPe, PEMULT, FM, NCI, BM, mv, SP, ebSep, epsSep, nc27, rating, buyBelow, sellAbove, ST, medTp, fwdPe, atMult };
