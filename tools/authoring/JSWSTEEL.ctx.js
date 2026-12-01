// JSW Steel initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
//
// ===== STEEL PEER SET AND METHOD (set here first; TATASTEEL, JINDALSTEL, SAIL, JSL, LLOYDSME should match) ==========
// Primary method: sum of the parts on EV/EBITDA, the way the street values Indian steel (EV/EBITDA on FY28E):
//   consolidated adjusted EBITDA on Sep-28E (½ FY28E + ½ FY29E) × one derived multiple, less FX/other items × the same
//   multiple, less net debt at Sep-27E (investments at book inside), plus unconsolidated JV stakes (JSW: its 41.3% look-through of JSW JFE
//   Steel at JFE's Jun-2026 price less 20%, the §7c holding discount), less minorities at book.
// Multiple: own ONE-YEAR-FORWARD EV/EBITDA since Apr-2021 on every weekly close. EV = price × shares + borrowings incl.
//   leases − cash − investments at the latest published book (FY results public by ~end-May) − (after the JV closed on
//   27-Mar-2026) the JV stake at JFE's price (look-through 41.3%), which we add separately; EBITDA = next full year's consolidated operating profit
//   (Screener basis, before other income; our FY27E/FY28E for recent dates). Before 27-Mar-2026 BPSL was consolidated, so
//   for those dates the forward FY27E EBITDA adds back BPSL's FY26 EBITDA (₹3,158 cr: reported less pro forma).
//   Trough years left out: forward EBITDA below half the highest of the previous three years (the §4 rule on EBITDA;
//   FY23 is one for JSW).
// Sector move: EV/EBITDA analogue of the house factor (as IOC and pharma names on EV/EBITDA do): peers' trailing
//   EV/EBITDA at the 30-Sep-2026 close vs their own five-year medians (Screener, from 30-Sep-2021, positive values;
//   tools/authoring/sector-factor.js --metric ev), median of the steel set TATASTEEL, JINDALSTEL, SAIL, JSL, LLOYDSME,
//   EXCLUDING the company itself and distorted peers: JINDALSTEL (trailing EBITDA flat at ~₹9,500-10,000 cr since FY23
//   while debt-funded Angul expansion sits in EV: 14x vs a 9.5x median) and LLOYDSME (iron-ore miner whose EBITDA rose
//   ~5x in two years; its five-year median, 23.6x, prices a small company's growth). Three usable names (TATASTEEL,
//   SAIL, JSL) = the minimum, so no widening; the full five-name set gives the same median (+2.9%). Sensitivity rows:
//   the full set, the set with each distorted name, the widened metals set (HINDALCO, VEDL, NATIONALUM, HINDZINC, NMDC)
//   and the P/E-based move. Base = own median × (1 + move); bull = own median (or base if the move is a re-rating);
//   bear = own 25th percentile × (1 + move); nearest half-turn. P/E cross-check: same construction on P/E.
// =================================================================================================================
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'JSWSTEEL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'JSWSTEEL.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'JSWSTEEL', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', JV_DATE = '2026-03-27';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, yr = fy => SA.find(a => a.fy === fy), A26 = yr('FY26'), PF = yr('FY26PF'), Q1 = SG.quarterly[SG.quarterly.length - 1];
const b = A.labels.length - 1, price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const ix = fy => F.years.indexOf(fy);

// 1) Steel build (volume × revenue per tonne; volume × adjusted EBITDA per tonne) vs the model's segment
const SB = AS.steelBuild, bld = F.years.map((y, i) => ({ y, vol: SB.volume[i], nsr: SB.nsr[i], ept: SB.ebitdaPerTonne[i], rev: SB.volume[i] * SB.nsr[i] / 10, ebitda: SB.volume[i] * SB.ebitdaPerTonne[i] / 10, mRev: F.seg.steel.revenue[i], mE: F.seg.steel.adjEbitda[i] }));
bld.forEach(r => { if (Math.abs(r.mRev / r.rev - 1) > 0.005 || Math.abs(r.mE / r.ebitda - 1) > 0.005) throw new Error(`JSWSTEEL build check failed ${r.y}: model rev ${n0(r.mRev)} vs ${n0(r.rev)}, EBITDA ${n0(r.mE)} vs ${n0(r.ebitda)}`); });
const EPT = Object.fromEntries(SA.filter(a => /^FY2\d$/.test(a.fy)).map(a => [a.fy, a.adjEbitdaPerT]));
const eptAvg = k => { const v = Object.entries(EPT).filter(([f]) => k.includes(f)).map(x => x[1]); return v.reduce((s, x) => s + x, 0) / v.length; };
const BPSL_EB = A26.repEbitda - PF.repEbitda; // BPSL's FY26 reported EBITDA (reported less pro forma)

// 2) JV stake (50% of JSW JFE Kalinga / JSW JFE Steel) at JFE's price; NCI at book
// The 50% is held by Piombino Steel, 82.65% owned by JSW (17.35% by promoter entity JSW Shipping & Logistics) until the
// Piombino merger (shareholders approved 21-Aug-2026; NCLT sanction pending on 30-Sep-2026), so JSW's look-through is 41.3%.
const JV = { price100: 31500, stake: 0.5, piombino: 0.8265, disc: { base: 20, bull: 0 }, bookNet: 15774 };
JV.value = JV.price100 * JV.stake; // ₹15,750 cr: what JFE paid for 50%
JV.look = JV.stake * JV.piombino; JV.ours = JV.price100 * JV.look; // ₹13,017 cr: JSW shareholders' look-through at JFE's price
const JVADJ = { base: Math.round(JV.ours * (1 - JV.disc.base / 100)), bull: Math.round(JV.ours), bear: Math.round(JV.bookNet * JV.look) };
const NCI = 5422;

// 3) Own one-year-forward EV/EBITDA since Apr-2021 (every weekly close), trough years left out
const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], cashS = S.schedules['balance-sheet']['Other Assets']['Cash Equivalents'];
const opBy = {}, bsBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) opBy[+p.slice(-4)] = pl.rows['Operating Profit'][i]; });
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && p <= 'Mar 2026') bsBy[+p.slice(-4)] = { debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: cashS[p], sh: bs.rows['Equity Capital'][i] >= 303 ? 244.545 : 241.72 }; }); // shares: 241.72 cr to Mar-23, 244.55 cr after (Screener EPS)
bsBy[2026].other = 7875; // JFE CCD receivable (cashed 30-Jun-2026): treasury, as in the model
F.years.forEach((y, i) => { opBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const bsAt = d => bsBy[d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1];
const troughEb = fy => { const pk = Math.max(opBy[fy - 1], opBy[fy - 2], opBy[fy - 3]); return !(opBy[fy] > 0) || opBy[fy] < 0.5 * pk; };
const fwdEb = (d, fy) => opBy[fy] + (fy === 2027 && d < JV_DATE ? BPSL_EB : 0);
const weekly = S.charts.price.Price.filter(([d]) => d >= FROM && d <= ASOF);
const evRows = weekly.map(([d, p]) => { const q = bsAt(d), fy = fyOf(d), jv = d >= JV_DATE ? JV.ours : 0, ev = p * q.sh + q.debt - q.cash - q.inv - (q.other || 0) - jv; return { d, fy, p, ev, m: ev / fwdEb(d, fy), t: troughEb(fy) }; });
const evKept = evRows.filter(r => !r.t), evVals = evKept.map(r => r.m);
const OWN = { med: pct(evVals, 0.5), p25: pct(evVals, 0.25), p75: pct(evVals, 0.75), n: evKept.length, all: pct(evRows.map(r => r.m), 0.5) };
const evTroughFy = [...new Set(evRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const evByFy = Object.fromEntries([...new Set(evRows.map(r => r.fy))].map(fy => [`FY${String(fy).slice(2)}`, { med: medOf(evRows.filter(r => r.fy === fy).map(r => r.m)), eb: opBy[fy], n: evRows.filter(r => r.fy === fy).length, trough: troughEb(fy) }]));
const evNow = evRows[evRows.length - 1];
const q26 = bsBy[2026], netDebt26 = q26.debt - q26.cash - q26.inv - q26.other;
const evCoreNow = mcap + netDebt26 - JV.ours + NCI;
const fwdEvNow = evCoreNow / F.ebitda[1], fwdEv27 = evCoreNow / F.ebitda[0], fwdEvSep = evCoreNow / sep(F.ebitda);

// 4) Sector move (EV/EBITDA and P/E) vs five-year medians, at the 30-Sep-2026 close
const SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = SET.filter(s => !EXCL.includes(s)), WIDE = D.peers.widened;
const ALL = ['JSWSTEEL', ...SET, ...WIDE];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
const med5 = (sym, ch, k) => medOf(ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= '2021-09-30' && x > 0).map(x => x[1]));
const EVMED5 = Object.fromEntries(ALL.map(s => [s, med5(s, 'evEbitda', 'EV Multiple')]));
const PEMED5 = Object.fromEntries(ALL.map(s => [s, med5(s, 'pe', 'Price to Earning')]));
const evMove = Object.fromEntries(ALL.map(s => [s, P[s]?.evEbitda && EVMED5[s] ? (P[s].evEbitda / EVMED5[s] - 1) * 100 : null]));
const peMove = Object.fromEntries(ALL.map(s => [s, P[s]?.pe && PEMED5[s] ? (P[s].pe / PEMED5[s] - 1) * 100 : null]));
const mvOf = (list, mv = evMove) => medOf(list.map(s => mv[s]).filter(v => v != null));
const sectorMv = mvOf(USED), k = 1 + sectorMv / 100;
const SENSMV = { all: mvOf(SET), withJspl: mvOf([...USED, 'JINDALSTEL']), withLloyds: mvOf([...USED, 'LLOYDSME']), wide: mvOf([...USED, ...WIDE]), pe: mvOf(USED, peMove) };
const shortName = s => ({ JSWSTEEL: 'JSW Steel', TATASTEEL: 'Tata Steel', JINDALSTEL: 'Jindal Steel', SAIL: 'SAIL', JSL: 'Jindal Stainless', LLOYDSME: 'Lloyds Metals', HINDALCO: 'Hindalco', VEDL: 'Vedanta', NATIONALUM: 'NALCO', HINDZINC: 'Hindustan Zinc', NMDC: 'NMDC' }[s] || s);

// 5) Multiples (nearest half-turn); P/E cross-check on EPS to owners (every weekly close) with the P/E-based move
const MULT = { base: half(OWN.med * k), bull: Math.max(half(OWN.med * k), half(OWN.med)), bear: half(OWN.p25 * k) };
const epsBy = {}; pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsBy[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
const EXC26 = 15002 - 2873; // FY26 exceptional items after tax (Screener) less the minorities' share of the BPSL gain (Q4FY26)
epsBy[2026] = (S.schedules['profit-loss']['Net Profit']['Profit for EPS']['Mar 2026'] - EXC26) / shares; // ex the BPSL gain
F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const troughEps = fy => { const pk = Math.max(epsBy[fy - 1], epsBy[fy - 2], epsBy[fy - 3]); return !(epsBy[fy] > 0) || epsBy[fy] < 0.5 * pk; };
const peRows = weekly.map(([d, p]) => ({ d, fy: fyOf(d), m: p / epsBy[fyOf(d)], t: troughEps(fyOf(d)) }));
const peKept = peRows.filter(r => !r.t), PEOWN = { med: pct(peKept.map(r => r.m), 0.5), p25: pct(peKept.map(r => r.m), 0.25), n: peKept.length, all: pct(peRows.map(r => r.m), 0.5) };
const peTroughFy = [...new Set(peRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const kPe = 1 + SENSMV.pe / 100, PEMULT = { base: half(PEOWN.med * kPe), bull: Math.max(half(PEOWN.med * kPe), half(PEOWN.med)), bear: half(PEOWN.p25 * kPe) };
const FM = forwardMedian('JSWSTEEL', M); // house function on Screener's reported EPS (incl. the FY26 gain): reference only

// Valuation outputs, street
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
const ebSep = sep(F.ebitda), adjSep = sep(F.seg.steel.adjEbitda), opsSep = adjSep + sep(F.unalloc), epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp)), POSTQ1 = ST.filter(s => s.date >= '2026-07-17'), medPost = POSTQ1.length ? medOf(POSTQ1.map(s => s.tp)) : null;
const fwdPe = price / F.eps[1];

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, JV_DATE, n0, n1, pc, pc1, half, medOf, pct, SA, yr, A26, PF, Q1, b, price, shares, mcap, sep, ix,
  SB, bld, EPT, eptAvg, BPSL_EB, JV, JVADJ, NCI, evRows, evKept, OWN, evTroughFy, evByFy, evNow, netDebt26, evCoreNow, fwdEvNow, fwdEv27, fwdEvSep,
  SET, EXCL, USED, WIDE, PEERS, P, EVMED5, PEMED5, evMove, peMove, sectorMv, k, SENSMV, shortName, MULT,
  epsBy, EXC26, peRows, PEOWN, peTroughFy, kPe, PEMULT, FM, BM, mv, SP, ebSep, adjSep, opsSep, epsSep, rating, buyBelow, sellAbove, ST, medTp, POSTQ1, medPost, fwdPe };
