// Tata Steel initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
//
// ===== METHOD (steel set and construction as in JSWSTEEL.ctx.js; Europe treated as in the TMPV multi-geography SOTP) =====
// Primary: sum of the parts on EV/EBITDA (the street values Indian steel on EV/EBITDA, FY28E). Ex-Europe EBITDA on Sep-28E
//   (India + Others − Screener's unallocated bridge; ½ FY28E + ½ FY29E) × one derived multiple; Tata Steel Netherlands at
//   nil and Tata Steel UK at the present value of its losses to breakeven (PLAYBOOK §7c start-up-loss rule); less net debt at
//   Sep-27E (investments at book inside) and minorities at book.
// Multiple: own ONE-YEAR-FORWARD EV/EBITDA since Apr-2021 on every weekly close (plus the 30-Sep-2026 close), measured on
//   EX-EUROPE EBITDA: EV = price × shares + borrowings incl. leases − cash − investments at the latest published book;
//   EBITDA = next full year's Screener operating profit less Netherlands + UK EBITDA (segment note; our FY27E-FY28E for
//   recent dates). Europe's EBITDA swung from +₹12,164 cr (FY22) to −₹7,612 cr (FY24), so the market's price per rupee of
//   ex-Europe EBITDA already carries whatever it paid (or charged) for Europe: valuing the Netherlands separately as well
//   would count it twice. Consolidated forward EV/EBITDA (FY24, FY25 out as troughs) is shown as a sensitivity row.
//   Trough years: forward EBITDA below half the highest of the previous three years (§4 on EBITDA); none on ex-Europe.
// Sector move: as JSWSTEEL: peers' trailing EV/EBITDA at the 30-Sep-2026 close vs their five-year medians (Screener,
//   from 30-Sep-2021, positive values), median of the steel set EXCLUDING Tata Steel itself and the distorted JINDALSTEL and
//   LLOYDSME: JSWSTEEL, SAIL, JSL (three names = the minimum; no widening). Base = own median × (1 + move); bull = own median
//   or base if the move is a re-rating; bear = own 25th percentile × move; nearest half-turn. P/E cross-check: same on P/E.
// ======================================================================================================================
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TATASTEEL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TATASTEEL.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'TATASTEEL', 'screener.json'), 'utf8'));
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, SQ = SG.quarterly, yr = fy => SA.find(a => a.fy === fy), A26 = yr('FY26'), Q1 = SQ[SQ.length - 1];
const b = A.labels.length - 1, price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const ix = fy => F.years.indexOf(fy);
const seg = k => F.seg[k];

// 1) India build (deliveries × revenue per tonne; deliveries × EBITDA per tonne + other Indian operations) vs the model
const IB = AS.indiaBuild, bld = F.years.map((y, i) => ({ y, vol: IB.volume[i], rpt: IB.revPerT[i], ept: IB.ebitdaPerT[i], oth: IB.otherIndia[i], rev: IB.volume[i] * IB.revPerT[i] / 10, ebitda: IB.volume[i] * IB.ebitdaPerT[i] / 10 + IB.otherIndia[i], mRev: seg('india').revenue[i], mE: seg('india').adjEbitda[i] }));
bld.forEach(r => { if (Math.abs(r.mRev / r.rev - 1) > 0.005 || Math.abs(r.mE / r.ebitda - 1) > 0.005) throw new Error(`TATASTEEL India build ${r.y}: model rev ${n0(r.mRev)} vs ${n0(r.rev)}, EBITDA ${n0(r.mE)} vs ${n0(r.ebitda)}`); });
const segSum = F.years.map((_, i) => ['india', 'nl', 'uk', 'oth'].reduce((s, k) => s + seg(k).adjEbitda[i], 0));
F.years.forEach((y, i) => { if (Math.abs(segSum[i] - AS.unallocated[i] - F.ebitda[i]) > 1) throw new Error(`TATASTEEL EBITDA bridge ${y}`); });
const euF = F.years.map((_, i) => seg('nl').adjEbitda[i] + seg('uk').adjEbitda[i]);
const exEuF = F.years.map((_, i) => F.ebitda[i] - euF[i]); // ex-Europe EBITDA on Screener's basis

// 2) Own one-year-forward EV/EBITDA since Apr-2021 (every weekly close + the as-of close); ex-Europe and consolidated
const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], cashS = S.schedules['balance-sheet']['Other Assets']['Cash Equivalents'];
const opBy = {}, euBy = {}, bsBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && p <= 'Mar 2026') opBy[+p.slice(-4)] = pl.rows['Operating Profit'][i]; });
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && p <= 'Mar 2026') bsBy[+p.slice(-4)] = { debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: cashS[p], sh: bs.rows['Equity Capital'][i] }; }); // shares (cr) = equity capital at ₹1 face value (split-adjusted)
SA.forEach(a => { euBy[2000 + +a.fy.slice(2)] = a.europeEbitda; });
F.years.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); opBy[fy] = F.ebitda[i]; euBy[fy] = euF[i]; });
const exBy = fy => opBy[fy] - (euBy[fy] ?? 0);
// Street ratio: Europe's multiple as a share of India's in the brokers that show both (median); Europe counted at R in the own multiple
const RAT = (D.street?.brokers || []).filter(x => x.indiaMult && x.europeMult).map(x => ({ broker: x.broker, r: x.europeMult / x.indiaMult })), R = medOf(RAT.map(x => x.r));
const compBy = fy => exBy(fy) + R * (euBy[fy] ?? 0); // India-equivalent EBITDA: ex-Europe + R × Europe
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const bsAt = d => bsBy[d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1];
const trough = (f, fy) => { const pk = Math.max(f(fy - 1), f(fy - 2), f(fy - 3)); return !(f(fy) > 0) || f(fy) < 0.5 * pk; };
const weekly = S.charts.price.Price.filter(([d]) => d >= FROM && d <= ASOF);
if (weekly[weekly.length - 1][0] < ASOF) weekly.push([ASOF, CL.TATASTEEL]);
const evRows = weekly.map(([d, p]) => { const q = bsAt(d), fy = fyOf(d), ev = p * q.sh + q.debt - q.cash - q.inv; return { d, fy, p, ev, m: ev / compBy(fy), mx: ev / exBy(fy), mc: ev / opBy[fy], t: trough(compBy, fy), tx: trough(exBy, fy), tc: trough(fy => opBy[fy], fy) }; });
const evKept = evRows.filter(r => !r.t), evVals = evKept.map(r => r.m);
const OWN = { med: pct(evVals, 0.5), p25: pct(evVals, 0.25), p75: pct(evVals, 0.75), n: evKept.length, all: pct(evRows.map(r => r.m), 0.5) };
const evTroughFy = [...new Set(evRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const exKept = evRows.filter(r => !r.tx), EXEU = { med: pct(exKept.map(r => r.mx), 0.5), p25: pct(exKept.map(r => r.mx), 0.25), n: exKept.length };
const consKept = evRows.filter(r => !r.tc), CONS = { med: pct(consKept.map(r => r.mc), 0.5), p25: pct(consKept.map(r => r.mc), 0.25), n: consKept.length, all: pct(evRows.map(r => r.mc), 0.5) };
const consTroughFy = [...new Set(evRows.filter(r => r.tc).map(r => `FY${String(r.fy).slice(2)}`))];
const evByFy = Object.fromEntries([...new Set(evRows.map(r => r.fy))].map(fy => { const R_ = evRows.filter(r => r.fy === fy); return [`FY${String(fy).slice(2)}`, { med: medOf(R_.map(r => r.m)), medX: medOf(R_.map(r => r.mx)), medC: medOf(R_.map(r => r.mc)), comp: compBy(fy), ex: exBy(fy), op: opBy[fy], eu: euBy[fy], n: R_.length, trough: trough(compBy, fy), troughC: trough(fy => opBy[fy], fy) }]; }));
const evNow = evRows[evRows.length - 1];
const q26 = bsBy[2026], netDebt26 = q26.debt - q26.cash - q26.inv, NCI = 1613;
const compF = F.years.map((_, i) => exEuF[i] + R * euF[i]);
const fwdEvNow = (mcap + netDebt26 + NCI) / compF[1], fwdEvSep = (mcap + netDebt26 + NCI) / sep(compF), fwdEvCons = (mcap + netDebt26 + NCI) / F.ebitda[1];

// 3) Sector move (EV/EBITDA and P/E) vs five-year medians, at the 30-Sep-2026 close
const SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = SET.filter(s => !EXCL.includes(s)), WIDE = D.peers.widened;
const ALL = ['TATASTEEL', ...SET, ...WIDE];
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

// 4) Multiples (nearest half-turn)
const MULT = { base: half(OWN.med * k), bull: Math.max(half(OWN.med * k), half(OWN.med)), bear: half(OWN.p25 * k) };
const MULTC = { base: half(CONS.med * k), bear: half(CONS.p25 * k) }, MULTX = { base: half(EXEU.med * k) }; // consolidated- and ex-Europe-basis sensitivities
const NLMULT = { base: half(MULT.base * R), bull: half(MULT.bull * R), bear: half(MULT.bear * R) }; // Netherlands at the street's Europe/India ratio

// 5) UK: present value of losses to breakeven from the valuation date (Sep-27E), discounted at the DCF rate
const wacc = V.wacc || V.ke, disc = t => 1 / Math.pow(1 + wacc / 100, t);
const ukE = seg('uk').adjEbitda, ukDelta = AS.scenarios;
const ukPath = d => [(ukE[1] + d * 250) / 2, ukE[2] + d * 260, ukE[2] + d * 260].map(x => Math.min(0, x)); // H2 FY28E, FY29E, FY30E (until the EAF)
const ukPv = d => ukPath(d).reduce((s, x, j) => s + x * disc(j === 0 ? 0.25 : j - 0.25 + 0.5), 0);
const UKADJ = { base: Math.round(ukPv(0) * (ukE[2] < 0 ? 1 : 1)), bull: 0, bear: Math.round(ukPv(AS.scenarios.bear.segments.uk.marginDelta)) };

// 6) P/E cross-check on EPS to owners (every weekly close), with the P/E-based move
const epsBy = {}; pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && p <= 'Mar 2026') epsBy[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const troughEps = fy => trough(f => epsBy[f], fy);
const peRows = weekly.map(([d, p]) => ({ d, fy: fyOf(d), m: p / epsBy[fyOf(d)], t: troughEps(fyOf(d)) }));
const peKept = peRows.filter(r => !r.t), PEOWN = { med: pct(peKept.map(r => r.m), 0.5), p25: pct(peKept.map(r => r.m), 0.25), n: peKept.length };
const peTroughFy = [...new Set(peRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const kPe = 1 + SENSMV.pe / 100, PEMULT = { base: half(PEOWN.med * kPe), bull: Math.max(half(PEOWN.med * kPe), half(PEOWN.med)), bear: half(PEOWN.p25 * kPe) };
const FM = forwardMedian('TATASTEEL', M); // house function on Screener's reported EPS: reference only

// Valuation outputs, street
const BM = V.blend?.methods || [], mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
const ebSep = sep(F.ebitda), exSep = sep(exEuF), indSep = sep(seg('india').adjEbitda), nlSep = sep(seg('nl').adjEbitda), ukSep = sep(seg('uk').adjEbitda), epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street?.brokers || [], medTp = ST.length ? medOf(ST.map(s => s.tp)) : null, POSTQ1 = ST.filter(s => s.date >= '2026-07-30'), medPost = POSTQ1.length ? medOf(POSTQ1.map(s => s.tp)) : null;
const fwdPe = price / F.eps[1];

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, CL, ASOF, ASOF_TXT, FROM, n0, n1, pc, pc1, half, medOf, pct, SA, SQ, yr, A26, Q1, b, price, shares, mcap, sep, ix, seg,
  IB, bld, segSum, euF, exEuF, compF, RAT, R, evRows, evKept, OWN, evTroughFy, EXEU, CONS, MULTX, NLMULT, fwdEvCons, consTroughFy, evByFy, evNow, netDebt26, NCI, fwdEvNow, fwdEvSep,
  SET, EXCL, USED, WIDE, PEERS, P, EVMED5, PEMED5, evMove, peMove, sectorMv, k, SENSMV, shortName, MULT, MULTC, wacc, ukPath, UKADJ,
  epsBy, peRows, PEOWN, peTroughFy, kPe, PEMULT, FM, BM, mv, SP, ebSep, exSep, indSep, nlSep, ukSep, epsSep, rating, buyBelow, sellAbove, ST, medTp, POSTQ1, medPost, fwdPe };
