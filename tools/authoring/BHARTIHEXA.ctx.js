// Bharti Hexacom initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
// Street: EV/EBITDA on FY28E / Sep-28E (MOSL 13.9x Sep-28E, Emkay 13x Jun-28E TTM, Elara 15x FY28E), Screener-basis EBITDA
// (revenue − operating expenses, post Ind AS 116) and net debt INCLUDING leases. Listed 12-Apr-2024 (TCIL OFS), so the
// recently-listed rule applies (PLAYBOOK §7c; HYUNDAI, HDBFS, JSWCEMENT): own one-year-forward EV/EBITDA median from
// 1-Oct-2024 to 30-Sep-2026 (the six IPO re-rating months Apr-Sep 2024 skipped: ₹813 → ₹1,504), computed on EVERY weekly
// close plus the 30-Sep-2026 NSE close (forwardSeries would keep only every 5th point), × the telecom set's trailing EV/EBITDA
// move against the peers' own medians over the SAME window. Telecom set fixed at the top of BHARTIARTL.ctx.js (3-Dec-2026):
// BHARTIARTL, INDUSTOWER, TATACOMM, RAILTEL (IDEA excluded as distorted; Hexacom itself is the subject).
// EV = price × 50 cr shares + net debt incl. leases (DPL + leases − cash − investments) at the latest quarter-end published by
// that date. Forward EBITDA = the next full fiscal year (FY26 actual for Oct-24 to Mar-25 dates, our FY27E for Apr-25 to
// Mar-26, FY28E for Apr-26 to Sep-26).
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
// Telecom set copied from BHARTIARTL.ctx.js (3-Dec-2026); a warning prints if that file's set later differs.
const TELECOM_SET = { set: ['BHARTIARTL', 'INDUSTOWER', 'TATACOMM', 'RAILTEL'], excluded: { IDEA: 'Distorted: losses except a one-off Q4FY26 AGR write-back gain; EV moved by government dues relief/equity conversion' } };
try { const b = fs.readFileSync(path.join(__dirname, 'BHARTIARTL.ctx.js'), 'utf8').match(/set:\s*\[([^\]]*)\]/); if (b && b[1].replace(/[\s']/g, '') !== TELECOM_SET.set.join(',')) console.warn('BHARTIHEXA: telecom set in BHARTIARTL.ctx.js differs: ' + b[1]); } catch (e) { /* file absent: keep the copy */ }
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BHARTIHEXA', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BHARTIHEXA.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'BHARTIHEXA', 'screener.json'), 'utf8'));
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2024-04-12', R24 = '2024-10-01', R12 = '2025-10-01', WIN_TXT = '1-Oct-2024 to 30-Sep-2026';
const SH = 50; // crore shares (500 mn, IR pack)
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, yr = fy => SA.find(a => a.fy === fy), A26 = yr('FY26'), QS = SG.quarterly, Q1 = QS[QS.length - 1];
const price = M.price.last, shares = F.shares, mcap = price * SH;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const ix = fy => F.years.indexOf(fy);

// 1) Business-line build vs the model (mobile: customers × ARPU × 12 + other; homes: customers × ARPU × 12)
const MB = AS.mobileBuild, HB = AS.homesBuild;
const bld = F.years.map((y, i) => {
  const mob = MB.avgSubsM[i] * MB.arpu[i] * 1.2 + MB.other[i], hom = HB.avgSubsK[i] * HB.arpu[i] * 12 / 1e4;
  return { y, subs: MB.avgSubsM[i], arpu: MB.arpu[i], other: MB.other[i], hSubs: HB.avgSubsK[i], hArpu: HB.arpu[i], mob, hom, mRev: F.seg.mobile.revenue[i], hRev: F.seg.homes.revenue[i], mE: F.seg.mobile.adjEbitda[i], hE: F.seg.homes.adjEbitda[i] };
});
bld.forEach(r => { if (Math.abs(r.mRev / r.mob - 1) > 0.005 || Math.abs(r.hRev / r.hom - 1) > 0.005) throw new Error(`BHARTIHEXA build check failed ${r.y}: mobile ${n0(r.mRev)} vs ${n0(r.mob)}, homes ${n0(r.hRev)} vs ${n0(r.hom)}`); });
const segSum = i => F.seg.mobile.revenue[i] + F.seg.homes.revenue[i] + F.seg.elim.revenue[i];
F.years.forEach((y, i) => { if (Math.abs(segSum(i) / F.sales[i] - 1) > 0.001) throw new Error(`BHARTIHEXA segments do not sum to revenue in ${y}`); });

// 2) Own one-year-forward EV/EBITDA on every weekly close + the 30-Sep close
const ND = Object.fromEntries(QS.map(q => [q.q, q.netDebt]));
const PUB = C.resultDates;
const QK = ['Q1FY27', 'Q4FY26', 'Q3FY26', 'Q2FY26', 'Q1FY26', 'Q4FY25', 'Q3FY25', 'Q2FY25', 'Q1FY25'];
const ND_MAR24 = 782.73 * 10; // ₹7,827 cr at Mar-24 (Q4FY25 IR pack), used for the first weeks after listing
const ndAt = d => { const k = QK.find(q => d >= PUB[q]); return k ? { q: k, nd: ND[k] } : { q: 'Q4FY24', nd: ND_MAR24 }; };
const pl = S.tables['profit-loss'], opBy = {}, epsBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) { opBy[+p.slice(-4)] = pl.rows['Operating Profit'][i]; epsBy[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; } });
F.years.forEach((y, i) => { opBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const weekly = S.charts.price.Price.filter(([d]) => d >= LISTED && d < ASOF).concat([[ASOF, CL.BHARTIHEXA]]);
const evRows = weekly.map(([d, p]) => { const q = ndAt(d), fy = fyOf(d), ev = p * SH + q.nd; return { d, fy, p, ev, nd: q.nd, ndq: q.q, m: ev / opBy[fy], pe: p / epsBy[fy] }; });
const inWin = (from, to = '9999') => evRows.filter(r => r.d >= from && r.d <= to);
const statOf = rows => { const v = rows.map(r => r.m); return { med: pct(v, 0.5), p25: pct(v, 0.25), p75: pct(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const OWN = statOf(inWin(R24)), OWN_L = statOf(inWin(LISTED)), OWN_12 = statOf(inWin(R12));
const evNow = evRows[evRows.length - 1];
const fwdEvNow = evNow.m, evCoreNow = evNow.ev, fwdEv27 = evCoreNow / F.ebitda[0], fwdEvSep = evCoreNow / sep(F.ebitda);
const peWin = rows => { const v = rows.map(r => r.pe); return { med: pct(v, 0.5), p25: pct(v, 0.25), n: v.length }; };
const PEOWN = peWin(inWin(R24)), PEOWN_12 = peWin(inWin(R12));
const FM = forwardMedian('BHARTIHEXA', M, { from: R24 }); // house function (every 5th week): reference only

// 3) Sector move: telecom set's trailing EV/EBITDA (and P/E) at the 30-Sep close vs their own medians over the same window
const SET = TELECOM_SET.set, USED = SET.filter(s => s !== 'BHARTIHEXA');
const ALL = ['BHARTIHEXA', ...SET, 'IDEA'];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
const medFrom = (sym, ch, k, from) => medOf(ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
const mk = (ch, k, from, key) => Object.fromEntries(ALL.map(s => { const m = medFrom(s, ch, k, from); return [s, P[s]?.[key] && m ? (P[s][key] / m - 1) * 100 : null]; }));
const evMove = mk('evEbitda', 'EV Multiple', R24, 'evEbitda'), evMove12 = mk('evEbitda', 'EV Multiple', R12, 'evEbitda'), evMove5 = mk('evEbitda', 'EV Multiple', '2021-09-30', 'evEbitda');
const peMove = mk('pe', 'Price to Earning', R24, 'pe');
const EVMED = Object.fromEntries(ALL.map(s => [s, medFrom(s, 'evEbitda', 'EV Multiple', R24)]));
const mvOf = (list, mv = evMove) => medOf(list.map(s => mv[s]).filter(v => v != null));
const sectorMv = mvOf(USED), k = 1 + sectorMv / 100;
const SENSMV = { m12: mvOf(USED, evMove12), five: mvOf(USED, evMove5), exBharti: mvOf(USED.filter(s => s !== 'BHARTIARTL')), withIdea: mvOf([...USED, 'IDEA']), pe: mvOf(USED, peMove) };
const shortName = s => ({ BHARTIARTL: 'Bharti Airtel', INDUSTOWER: 'Indus Towers', TATACOMM: 'Tata Comm.', RAILTEL: 'RailTel', IDEA: 'Vodafone Idea', BHARTIHEXA: 'Bharti Hexacom' }[s] || s);

// 4) Multiples (nearest half-turn)
const MULT = { base: half(OWN.med * k), bull: Math.max(half(OWN.med * k), half(OWN.med)), bear: half(OWN.p25 * k) };
const kPe = 1 + SENSMV.pe / 100, PEMULT = { base: half(PEOWN.med * kPe), bull: Math.max(half(PEOWN.med * kPe), half(PEOWN.med)), bear: half(PEOWN.p25 * kPe) };

// Valuation outputs, street
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
const ebSep = sep(F.ebitda), epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const ndPart = SP.find(p => /net debt/.test(p.name)), nd27 = ndPart ? -ndPart.metric : 0;
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp));
const fwdPe = price / F.eps[1];
const atMult = (m, eb = ebSep) => Math.round((eb * m - nd27) / shares);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, R24, R12, WIN_TXT, SH, n0, n1, n2, pc, pc1, half, medOf, pct, SA, yr, A26, QS, Q1, price, shares, mcap, sep, ix,
  MB, HB, bld, evRows, OWN, OWN_L, OWN_12, evNow, fwdEvNow, evCoreNow, fwdEv27, fwdEvSep, PEOWN, PEOWN_12, FM, ndAt, opBy, epsBy,
  SET, USED, PEERS, P, EVMED, evMove, evMove12, evMove5, peMove, sectorMv, k, SENSMV, shortName, MULT, kPe, PEMULT,
  BM, mv, SP, ebSep, epsSep, nd27, rating, buyBelow, sellAbove, ST, medTp, fwdPe, atMult };
